import type { Response } from "express";
import type { AuthRequest } from "../middleware/authMiddleware";
import { Meal } from "../models/Meal";
import { sumMealTotals } from "../utils/nutritionCalculator";
import { serializeMealEntry } from "../utils/serializers";

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function parseQuantityInput(q: string | number): { quantity: number; unit: string } {
  if (typeof q === "number") return { quantity: q, unit: "serving" };
  const m = q.trim().match(/^([\d.]+)\s*(.*)$/);
  if (m) return { quantity: parseFloat(m[1]) || 1, unit: (m[2] || "unit").trim() || "unit" };
  return { quantity: 1, unit: q.trim() || "serving" };
}

export async function addMeal(req: AuthRequest, res: Response): Promise<void> {
  const userId = req.userId!;
  const body = req.body as {
    mealType: string;
    date?: string;
    foods: Array<{
      name: string;
      quantity: string | number;
      calories: number;
      macros: { proteinG: number; carbsG: number; fatG: number; sugarG?: number };
    }>;
    inputMethod?: string;
    imageUrl?: string;
  };
  const date = body.date ?? todayISO();
  const dbFoods = body.foods.map((f) => {
    const { quantity, unit } = parseQuantityInput(f.quantity);
    return {
      name: f.name,
      quantity,
      unit,
      calories: f.calories,
      protein: f.macros.proteinG,
      carbs: f.macros.carbsG,
      fats: f.macros.fatG,
      sugar: f.macros.sugarG ?? 0,
      fiber: 0,
    };
  });
  const totals = sumMealTotals(
    dbFoods.map((f) => ({
      calories: f.calories,
      protein: f.protein,
      carbs: f.carbs,
      fats: f.fats,
      sugar: f.sugar,
    })),
  );
  const meal = await Meal.create({
    userId,
    mealType: body.mealType,
    foods: dbFoods,
    totalCalories: totals.totalCalories,
    totalProtein: totals.totalProtein,
    totalCarbs: totals.totalCarbs,
    totalFats: totals.totalFats,
    totalSugar: totals.totalSugar,
    imageUrl: body.imageUrl,
    inputMethod: body.inputMethod ?? "text",
    date,
  });
  res.status(201).json({
    success: true,
    ok: true,
    message: "Meal logged successfully.",
    meal: serializeMealEntry(meal.toObject() as never),
  });
}

export async function listMeals(req: AuthRequest, res: Response): Promise<void> {
  const q = (req as AuthRequest & { validatedQuery?: { date: string } }).validatedQuery as {
    date: string;
  };
  const meals = await Meal.find({ userId: req.userId, date: q.date }).sort({ loggedAt: 1 });
  res.json({
    success: true,
    meals: meals.map((m) => serializeMealEntry(m.toObject() as never)),
  });
}

export async function mealHistory(req: AuthRequest, res: Response): Promise<void> {
  const q = (req as AuthRequest & { validatedQuery?: { start: string; end: string } }).validatedQuery as {
    start: string;
    end: string;
  };
  const meals = await Meal.find({
    userId: req.userId,
    date: { $gte: q.start, $lte: q.end },
  }).sort({ date: 1, loggedAt: 1 });
  res.json({
    success: true,
    meals: meals.map((m) => serializeMealEntry(m.toObject() as never)),
  });
}

export async function deleteMeal(req: AuthRequest, res: Response): Promise<void> {
  const meal = await Meal.findOne({ _id: req.params.id, userId: req.userId });
  if (!meal) {
    res.status(404).json({ success: false, error: "Meal not found" });
    return;
  }
  await meal.deleteOne();
  res.json({ success: true, ok: true, message: "Meal deleted" });
}

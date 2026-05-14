import type { Response } from "express";
import mongoose from "mongoose";
import type { AuthRequest } from "../middleware/authMiddleware";
import { User } from "../models/User";
import { Meal } from "../models/Meal";
import { WaterLog } from "../models/WaterLog";
import { WeightLog } from "../models/WeightLog";
import { serializeUserProfile } from "../utils/serializers";

const TIME_HINTS: Record<string, string> = {
  breakfast: "7:00 – 9:30",
  lunch: "12:00 – 2:30",
  snack: "4:00 – 6:00",
  dinner: "7:30 – 9:30",
};

const LABELS: Record<string, string> = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  snack: "Snack",
  dinner: "Dinner",
};

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function dashboardSummary(req: AuthRequest, res: Response): Promise<void> {
  const user = await User.findById(req.userId);
  if (!user) {
    res.status(404).json({ success: false, error: "User not found" });
    return;
  }
  const date = todayISO();
  const meals = await Meal.find({ userId: req.userId, date });
  let consumed = 0;
  let protein = 0;
  let carbs = 0;
  let fat = 0;
  for (const m of meals) {
    consumed += m.totalCalories;
    protein += m.totalProtein;
    carbs += m.totalCarbs;
    fat += m.totalFats;
  }
  const byType = new Map(meals.map((m) => [m.mealType, m]));
  const mealTimeline = (["breakfast", "lunch", "snack", "dinner"] as const).map((mealType) => {
    const m = byType.get(mealType);
    const foods = m?.foods.map((f) => `${f.quantity} ${f.unit} ${f.name}`.trim()).join(", ");
    return {
      mealType,
      label: LABELS[mealType],
      logged: !!m,
      foodSummary: m ? foods : undefined,
      calories: m?.totalCalories,
      timeHint: TIME_HINTS[mealType],
    };
  });
  const waterAgg = await WaterLog.aggregate([
    { $match: { userId: new mongoose.Types.ObjectId(req.userId), date } },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);
  const consumedMl = waterAgg[0]?.total ?? 0;
  const targetMl = user.waterTarget ?? 2500;
  const lastWeight = await WeightLog.findOne({ userId: req.userId }).sort({ date: -1 });

  res.json({
    success: true,
    user: serializeUserProfile(user.toObject() as never),
    todayCaloriesConsumed: consumed,
    todayMacros: { proteinG: protein, carbsG: carbs, fatG: fat },
    mealTimeline,
    water: { consumedMl, targetMl },
    weight: lastWeight
      ? { date: lastWeight.date, weightKg: lastWeight.weight, goalWeightKg: user.goalWeight ?? 0 }
      : null,
  });
}

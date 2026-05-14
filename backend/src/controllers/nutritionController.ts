import type { Response } from "express";
import mongoose from "mongoose";
import type { AuthRequest } from "../middleware/authMiddleware";
import { User } from "../models/User";
import { Meal } from "../models/Meal";

const MACRO_COLORS: Record<string, string> = {
  Protein: "#7c3aed",
  Carbs: "#f59e0b",
  Fat: "#fb7185",
  Sugar: "#dc2626",
};

function addDays(iso: string, delta: number): string {
  const d = new Date(iso + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + delta);
  return d.toISOString().slice(0, 10);
}

export async function nutritionProgress(req: AuthRequest, res: Response): Promise<void> {
  const q = (req as AuthRequest & { validatedQuery?: { days: number } }).validatedQuery as {
    days: number;
  };
  const user = await User.findById(req.userId);
  const target = user?.dailyCalorieTarget ?? 2000;
  const end = new Date().toISOString().slice(0, 10);
  const start = addDays(end, -(q.days - 1));
  const uid = new mongoose.Types.ObjectId(req.userId!);
  const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const agg = await Meal.aggregate<{
    _id: string;
    consumed: number;
  }>([
    { $match: { userId: uid, date: { $gte: start, $lte: end } } },
    { $group: { _id: "$date", consumed: { $sum: "$totalCalories" } } },
    { $sort: { _id: 1 } },
  ]);
  const map = new Map(agg.map((a) => [a._id, a.consumed]));
  const daily: { date: string; consumed: number; target: number }[] = [];
  for (let i = 0; i < q.days; i++) {
    const ds = addDays(start, i);
    const dow = new Date(ds + "T12:00:00Z").getUTCDay();
    daily.push({ date: dayLabels[dow], consumed: map.get(ds) ?? 0, target });
  }
  const meals = await Meal.find({ userId: req.userId, date: { $gte: start, $lte: end } });
  let p = 0;
  let c = 0;
  let f = 0;
  let s = 0;
  for (const m of meals) {
    for (const food of m.foods) {
      p += food.protein;
      c += food.carbs;
      f += food.fats;
      s += food.sugar ?? 0;
    }
  }
  const totalM = p + c + f + s || 1;
  const macroBreakdown = [
    { name: "Protein", value: Math.round((p / totalM) * 100), color: MACRO_COLORS.Protein },
    { name: "Carbs", value: Math.round((c / totalM) * 100), color: MACRO_COLORS.Carbs },
    { name: "Fat", value: Math.round((f / totalM) * 100), color: MACRO_COLORS.Fat },
    { name: "Sugar", value: Math.max(1, Math.round((s / totalM) * 100)), color: MACRO_COLORS.Sugar },
  ];
  res.json({
    success: true,
    weeklyCalories: daily.map((d) => ({ date: d.date, consumed: d.consumed, target: d.target })),
    macroBreakdown,
    insights: [
      {
        id: "1",
        icon: "💡",
        text: "Macro mix is computed from meals logged in the selected window.",
      },
    ],
  });
}

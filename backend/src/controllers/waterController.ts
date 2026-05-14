import type { Response } from "express";
import mongoose from "mongoose";
import type { AuthRequest } from "../middleware/authMiddleware";
import { WaterLog } from "../models/WaterLog";
import { User } from "../models/User";

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function logWater(req: AuthRequest, res: Response): Promise<void> {
  const { amount, date } = req.body as { amount: number; date?: string };
  const d = date ?? todayISO();
  await WaterLog.create({ userId: req.userId, amount, date: d });
  res.json({
    success: true,
    ok: true,
    message: `Water logged (+${amount} ml).`,
  });
}

export async function waterToday(req: AuthRequest, res: Response): Promise<void> {
  const date = todayISO();
  const agg = await WaterLog.aggregate([
    { $match: { userId: new mongoose.Types.ObjectId(req.userId!), date } },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);
  const user = await User.findById(req.userId);
  const consumedMl = agg[0]?.total ?? 0;
  const targetMl = user?.waterTarget ?? 2500;
  res.json({ success: true, consumedMl, targetMl, date });
}

import type { Response } from "express";
import type { AuthRequest } from "../middleware/authMiddleware";
import { WeightLog } from "../models/WeightLog";
import { serializeWeightEntry } from "../utils/serializers";

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function logWeight(req: AuthRequest, res: Response): Promise<void> {
  const { weight, date, note } = req.body as { weight: number; date?: string; note?: string };
  const d = date ?? todayISO();
  await WeightLog.findOneAndUpdate(
    { userId: req.userId, date: d },
    { userId: req.userId, date: d, weight, note, loggedAt: new Date() },
    { upsert: true, new: true },
  );
  res.json({ success: true, ok: true, message: "Weight saved." });
}

export async function weightHistory(req: AuthRequest, res: Response): Promise<void> {
  const q = (req as AuthRequest & { validatedQuery?: { days: number } }).validatedQuery as {
    days: number;
  };
  const start = new Date();
  start.setDate(start.getDate() - q.days);
  const startStr = start.toISOString().slice(0, 10);
  const logs = await WeightLog.find({
    userId: req.userId,
    date: { $gte: startStr },
  }).sort({ date: 1 });
  res.json({
    success: true,
    history: logs.map((w) => serializeWeightEntry({ date: w.date, weight: w.weight })),
  });
}

import type { Response } from "express";
import type { AuthRequest } from "../middleware/authMiddleware";
import { User } from "../models/User";
import { serializeUserProfile, mapGoalToDb, mapFoodPrefToDb } from "../utils/serializers";
import { calculateDailyCalories, defaultMacroTargets } from "../utils/calorieTargetCalculator";

export async function getProfile(req: AuthRequest, res: Response): Promise<void> {
  const user = await User.findById(req.userId);
  if (!user) {
    res.status(404).json({ success: false, error: "User not found" });
    return;
  }
  const o = user.toObject() as Record<string, unknown>;
  res.json({
    success: true,
    user: serializeUserProfile(user.toObject() as never),
    avatar: o.avatar,
    isProfileComplete: o.isProfileComplete,
    waterTargetMl: o.waterTarget ?? 2500,
  });
}

export async function updateProfile(req: AuthRequest, res: Response): Promise<void> {
  const body = req.body as Record<string, unknown>;
  const user = await User.findById(req.userId);
  if (!user) {
    res.status(404).json({ success: false, error: "User not found" });
    return;
  }
  if (typeof body.name === "string") user.name = body.name;
  if (typeof body.age === "number") user.age = body.age;
  if (body.gender) user.gender = body.gender as "male" | "female" | "other";
  if (typeof body.heightCm === "number") user.height = body.heightCm;
  if (typeof body.currentWeightKg === "number") user.weight = body.currentWeightKg;
  if (typeof body.goalWeightKg === "number") user.goalWeight = body.goalWeightKg;
  if (typeof body.goal === "string") user.goal = mapGoalToDb(body.goal);
  if (typeof body.activity === "string") user.activityLevel = body.activity as "sedentary" | "moderate" | "active";
  if (typeof body.foodPreference === "string") user.foodPreference = mapFoodPrefToDb(body.foodPreference);
  if (Array.isArray(body.healthConditions)) user.healthConditions = body.healthConditions as string[];
  if (typeof body.allergies === "string") user.allergies = body.allergies;
  await user.save();
  await recalcTargetsIfPossible(user._id.toString());
  const fresh = await User.findById(req.userId);
  res.json({ success: true, user: serializeUserProfile(fresh!.toObject() as never) });
}

export async function completeProfile(req: AuthRequest, res: Response): Promise<void> {
  const body = req.body as Record<string, unknown>;
  const user = await User.findById(req.userId);
  if (!user) {
    res.status(404).json({ success: false, error: "User not found" });
    return;
  }
  user.name = body.name as string;
  user.age = body.age as number;
  user.gender = body.gender as "male" | "female" | "other";
  user.height = body.heightCm as number;
  user.weight = body.currentWeightKg as number;
  user.goalWeight = body.goalWeightKg as number;
  user.goal = mapGoalToDb(body.goal as string);
  user.activityLevel = body.activity as "sedentary" | "moderate" | "active";
  user.foodPreference = mapFoodPrefToDb(body.foodPreference as string);
  user.healthConditions = (body.healthConditions as string[]) ?? [];
  user.allergies = (body.allergies as string) ?? "";
  user.isProfileComplete = true;
  const cals = calculateDailyCalories({
    age: user.age,
    gender: user.gender,
    heightCm: user.height,
    weightKg: user.weight,
    activity: user.activityLevel ?? "moderate",
  });
  const macros = defaultMacroTargets(cals);
  user.dailyCalorieTarget = cals;
  user.proteinTarget = macros.proteinTarget;
  user.carbTarget = macros.carbTarget;
  user.fatTarget = macros.fatTarget;
  user.sugarTarget = macros.sugarTarget;
  await user.save();
  const fresh = await User.findById(req.userId);
  res.json({ success: true, user: serializeUserProfile(fresh!.toObject() as never) });
}

async function recalcTargetsIfPossible(userId: string): Promise<void> {
  const user = await User.findById(userId);
  if (!user?.age || !user.gender || !user.height || !user.weight || !user.activityLevel) return;
  const cals = calculateDailyCalories({
    age: user.age,
    gender: user.gender,
    heightCm: user.height,
    weightKg: user.weight,
    activity: user.activityLevel,
  });
  const macros = defaultMacroTargets(cals);
  user.dailyCalorieTarget = cals;
  user.proteinTarget = macros.proteinTarget;
  user.carbTarget = macros.carbTarget;
  user.fatTarget = macros.fatTarget;
  user.sugarTarget = macros.sugarTarget;
  await user.save();
}

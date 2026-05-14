import type { Types } from "mongoose";

type UserLean = {
  _id: Types.ObjectId;
  name: string;
  email: string;
  age?: number;
  gender?: "male" | "female" | "other";
  height?: number;
  weight?: number;
  goalWeight?: number;
  goal?: "lose_weight" | "gain_muscle" | "maintain";
  activityLevel?: "sedentary" | "moderate" | "active";
  foodPreference?: "veg" | "non_veg" | "both";
  healthConditions?: string[];
  allergies?: string;
  dailyCalorieTarget?: number;
  proteinTarget?: number;
  carbTarget?: number;
  fatTarget?: number;
  sugarTarget?: number;
  waterTarget?: number;
  avatar?: string;
  isProfileComplete?: boolean;
};

function mapGoalToFrontend(g?: string): "lose_weight" | "build_muscle" | "maintain_weight" {
  if (g === "gain_muscle") return "build_muscle";
  if (g === "maintain") return "maintain_weight";
  return "lose_weight";
}

export function mapGoalToDb(g: string): "lose_weight" | "gain_muscle" | "maintain" {
  if (g === "build_muscle") return "gain_muscle";
  if (g === "maintain_weight") return "maintain";
  if (g === "lose_weight") return "lose_weight";
  return "maintain";
}

function mapFoodPrefToFrontend(p?: string): "vegetarian" | "non_vegetarian" | "both" {
  if (p === "veg") return "vegetarian";
  if (p === "non_veg") return "non_vegetarian";
  return "both";
}

export function mapFoodPrefToDb(p: string): "veg" | "non_veg" | "both" {
  if (p === "vegetarian") return "veg";
  if (p === "non_vegetarian") return "non_veg";
  return "both";
}

export function serializeUserProfile(user: UserLean) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    age: user.age ?? 0,
    gender: (user.gender ?? "other") as "male" | "female" | "other",
    heightCm: user.height ?? 0,
    currentWeightKg: user.weight ?? 0,
    goalWeightKg: user.goalWeight ?? 0,
    goal: mapGoalToFrontend(user.goal),
    activity: (user.activityLevel ?? "moderate") as "sedentary" | "moderate" | "active",
    foodPreference: mapFoodPrefToFrontend(user.foodPreference),
    healthConditions: user.healthConditions ?? [],
    allergies: user.allergies,
    dailyCalorieTarget: user.dailyCalorieTarget ?? 2000,
    dailyMacroTargets: {
      proteinG: user.proteinTarget ?? 0,
      carbsG: user.carbTarget ?? 0,
      fatG: user.fatTarget ?? 0,
      sugarG: user.sugarTarget,
    },
  };
}

const MEAL_LABELS: Record<string, "Lunch" | "Snack" | "Dinner"> = {
  lunch: "Lunch",
  snack: "Snack",
  dinner: "Dinner",
};

export function serializeMealEntry(m: {
  _id: Types.ObjectId;
  date: string;
  mealType: string;
  foods: Array<{
    _id: Types.ObjectId;
    name: string;
    quantity: number;
    unit: string;
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
    sugar?: number;
  }>;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFats: number;
}) {
  return {
    id: m._id.toString(),
    date: m.date,
    mealType: m.mealType,
    foods: m.foods.map((f) => ({
      id: f._id.toString(),
      name: f.name,
      quantity: `${f.quantity} ${f.unit}`.trim(),
      calories: f.calories,
      macros: {
        proteinG: f.protein,
        carbsG: f.carbs,
        fatG: f.fats,
        sugarG: f.sugar,
      },
    })),
    totalCalories: m.totalCalories,
    totalMacros: {
      proteinG: m.totalProtein,
      carbsG: m.totalCarbs,
      fatG: m.totalFats,
    },
  };
}

export function serializeRecommendation(r: {
  _id: Types.ObjectId;
  mealType: string;
  mealName: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  ingredients: string[];
  reason: string;
  cuisine?: string;
}) {
  const label = MEAL_LABELS[r.mealType] ?? "Lunch";
  const tags = [r.cuisine, r.mealName.toLowerCase().includes("protein") ? "High protein" : undefined].filter(
    Boolean,
  ) as string[];
  return {
    id: r._id.toString(),
    mealLabel: label,
    mealName: r.mealName,
    cuisineTags: tags.length ? tags : ["Balanced"],
    calories: r.calories,
    macros: {
      proteinG: r.protein,
      carbsG: r.carbs,
      fatG: r.fats,
    },
    ingredients: r.ingredients,
    reasoning: r.reason,
  };
}

export function serializeWeightEntry(w: { date: string; weight: number }) {
  return { date: w.date, weightKg: w.weight };
}

export function serializeChatMessage(m: {
  _id: Types.ObjectId;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}) {
  return {
    id: m._id.toString(),
    role: m.role,
    content: m.content,
    createdAt: m.timestamp.toISOString(),
  };
}

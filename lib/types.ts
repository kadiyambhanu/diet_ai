export type MealType = "breakfast" | "lunch" | "snack" | "dinner";

export type Gender = "male" | "female" | "other";

export type FitnessGoal = "lose_weight" | "build_muscle" | "maintain_weight";

export type ActivityLevel = "sedentary" | "moderate" | "active";

export type FoodPreference = "vegetarian" | "non_vegetarian" | "both";

export interface Macros {
  proteinG: number;
  carbsG: number;
  fatG: number;
  sugarG?: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  age: number;
  gender: Gender;
  heightCm: number;
  currentWeightKg: number;
  goalWeightKg: number;
  goal: FitnessGoal;
  activity: ActivityLevel;
  foodPreference: FoodPreference;
  healthConditions: string[];
  allergies?: string;
  dailyCalorieTarget: number;
  dailyMacroTargets: Macros;
}

export interface FoodItem {
  id: string;
  name: string;
  quantity: string;
  calories: number;
  macros: Macros;
}

export interface MealLogEntry {
  id: string;
  date: string;
  mealType: MealType;
  foods: FoodItem[];
  totalCalories: number;
  totalMacros: Macros;
}

export interface DayCalorieSummary {
  date: string;
  consumed: number;
  target: number;
}

export interface MacroBreakdownSlice {
  name: string;
  value: number;
  color: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

export interface WeightEntry {
  date: string;
  weightKg: number;
}

export interface AIMealRecommendation {
  id: string;
  mealLabel: "Lunch" | "Snack" | "Dinner";
  mealName: string;
  cuisineTags: string[];
  calories: number;
  macros: Macros;
  ingredients: string[];
  reasoning: string;
}

export interface NutritionInsight {
  id: string;
  icon: string;
  text: string;
}

export interface MetricTrend {
  id: string;
  label: string;
  icon: string;
  todayValue: string;
  sparkline: { day: string; value: number }[];
  status: "on_track" | "low" | "high";
}

export interface MealTimelineSlot {
  mealType: MealType;
  label: string;
  logged: boolean;
  foodSummary?: string;
  calories?: number;
  timeHint: string;
}

export interface WaterLogState {
  consumedMl: number;
  targetMl: number;
}

export interface ApiSuccessResponse {
  ok: true;
  message: string;
}

export interface ApiErrorResponse {
  ok: false;
  error: string;
}

export type ApiResponse = ApiSuccessResponse | ApiErrorResponse;

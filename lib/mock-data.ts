import type {
  AIMealRecommendation,
  ChatMessage,
  DayCalorieSummary,
  MealLogEntry,
  MealTimelineSlot,
  MetricTrend,
  NutritionInsight,
  UserProfile,
  WeightEntry,
  MacroBreakdownSlice,
} from "./types";

export const mockUser: UserProfile = {
  id: "user_1",
  name: "Ravi Krishnan",
  email: "ravi.krishnan@example.com",
  age: 32,
  gender: "male",
  heightCm: 172,
  currentWeightKg: 74.5,
  goalWeightKg: 68,
  goal: "lose_weight",
  activity: "moderate",
  foodPreference: "vegetarian",
  healthConditions: [],
  allergies: "Cashews",
  dailyCalorieTarget: 2000,
  dailyMacroTargets: { proteinG: 120, carbsG: 220, fatG: 60, sugarG: 40 },
};

export const mockTodayCaloriesConsumed = 1240;
export const mockTodayMacros = { proteinG: 45, carbsG: 120, fatG: 32 };

export const mockMealTimeline: MealTimelineSlot[] = [
  {
    mealType: "breakfast",
    label: "Breakfast",
    logged: true,
    foodSummary: "2 idly, sambar, coconut chutney",
    calories: 420,
    timeHint: "7:00 – 9:30",
  },
  {
    mealType: "lunch",
    label: "Lunch",
    logged: false,
    timeHint: "12:00 – 2:30",
  },
  {
    mealType: "snack",
    label: "Snack",
    logged: false,
    timeHint: "4:00 – 6:00",
  },
  {
    mealType: "dinner",
    label: "Dinner",
    logged: false,
    timeHint: "7:30 – 9:30",
  },
];

export const mockWeeklyCalories: DayCalorieSummary[] = [
  { date: "Mon", consumed: 1850, target: 2000 },
  { date: "Tue", consumed: 2100, target: 2000 },
  { date: "Wed", consumed: 1780, target: 2000 },
  { date: "Thu", consumed: 1950, target: 2000 },
  { date: "Fri", consumed: 2200, target: 2000 },
  { date: "Sat", consumed: 1650, target: 2000 },
  { date: "Sun", consumed: 1240, target: 2000 },
];

export const mockMacroBreakdown: MacroBreakdownSlice[] = [
  { name: "Protein", value: 32, color: "#7c3aed" },
  { name: "Carbs", value: 48, color: "#f59e0b" },
  { name: "Fat", value: 15, color: "#fb7185" },
  { name: "Sugar", value: 5, color: "#dc2626" },
];

export const mockMetricTrends: MetricTrend[] = [
  {
    id: "cal",
    label: "Avg. calories",
    icon: "🔥",
    todayValue: "1,240 kcal",
    sparkline: [
      { day: "M", value: 1850 },
      { day: "T", value: 2100 },
      { day: "W", value: 1780 },
      { day: "T", value: 1950 },
      { day: "F", value: 2200 },
      { day: "S", value: 1650 },
      { day: "S", value: 1240 },
    ],
    status: "on_track",
  },
  {
    id: "protein",
    label: "Protein",
    icon: "🥛",
    todayValue: "45 g",
    sparkline: [
      { day: "M", value: 95 },
      { day: "T", value: 88 },
      { day: "W", value: 102 },
      { day: "T", value: 110 },
      { day: "F", value: 90 },
      { day: "S", value: 85 },
      { day: "S", value: 45 },
    ],
    status: "low",
  },
  {
    id: "sugar",
    label: "Sugar",
    icon: "🍬",
    todayValue: "28 g",
    sparkline: [
      { day: "M", value: 35 },
      { day: "T", value: 42 },
      { day: "W", value: 38 },
      { day: "T", value: 45 },
      { day: "F", value: 50 },
      { day: "S", value: 30 },
      { day: "S", value: 28 },
    ],
    status: "high",
  },
  {
    id: "fiber",
    label: "Fiber",
    icon: "🌾",
    todayValue: "14 g",
    sparkline: [
      { day: "M", value: 22 },
      { day: "T", value: 18 },
      { day: "W", value: 24 },
      { day: "T", value: 20 },
      { day: "F", value: 19 },
      { day: "S", value: 21 },
      { day: "S", value: 14 },
    ],
    status: "on_track",
  },
];

export const mockNutritionInsights: NutritionInsight[] = [
  {
    id: "1",
    icon: "⚠️",
    text: "Sugar intake exceeded target 3 days this week.",
  },
  {
    id: "2",
    icon: "✅",
    text: "Protein goal met 5 out of 7 days — great consistency!",
  },
  {
    id: "3",
    icon: "💡",
    text: "Dinner calories trend lower on days with a protein-rich lunch.",
  },
];

export const mockMealLogs7Days: MealLogEntry[] = [
  {
    id: "m1",
    date: "2026-05-08",
    mealType: "breakfast",
    foods: [
      {
        id: "f1",
        name: "Masala dosa",
        quantity: "1 plate",
        calories: 350,
        macros: { proteinG: 8, carbsG: 52, fatG: 12 },
      },
    ],
    totalCalories: 350,
    totalMacros: { proteinG: 8, carbsG: 52, fatG: 12 },
  },
  {
    id: "m2",
    date: "2026-05-08",
    mealType: "lunch",
    foods: [
      {
        id: "f2",
        name: "Dal rice + ghee",
        quantity: "1 bowl",
        calories: 480,
        macros: { proteinG: 14, carbsG: 72, fatG: 14 },
      },
    ],
    totalCalories: 480,
    totalMacros: { proteinG: 14, carbsG: 72, fatG: 14 },
  },
  {
    id: "m3",
    date: "2026-05-09",
    mealType: "breakfast",
    foods: [
      {
        id: "f3",
        name: "Poha + sev",
        quantity: "1 plate",
        calories: 320,
        macros: { proteinG: 6, carbsG: 48, fatG: 10 },
      },
    ],
    totalCalories: 320,
    totalMacros: { proteinG: 6, carbsG: 48, fatG: 10 },
  },
  {
    id: "m4",
    date: "2026-05-09",
    mealType: "dinner",
    foods: [
      {
        id: "f4",
        name: "Paneer tikka + roti",
        quantity: "2 roti",
        calories: 560,
        macros: { proteinG: 28, carbsG: 44, fatG: 28 },
      },
    ],
    totalCalories: 560,
    totalMacros: { proteinG: 28, carbsG: 44, fatG: 28 },
  },
  {
    id: "m5",
    date: "2026-05-10",
    mealType: "lunch",
    foods: [
      {
        id: "f5",
        name: "Vegetable biryani + raita",
        quantity: "1 portion",
        calories: 620,
        macros: { proteinG: 12, carbsG: 88, fatG: 22 },
      },
    ],
    totalCalories: 620,
    totalMacros: { proteinG: 12, carbsG: 88, fatG: 22 },
  },
];

export const mockChatHistory: ChatMessage[] = [
  {
    id: "c1",
    role: "assistant",
    content:
      "Hi! I'm your personal nutrition coach. Ask me anything about your diet, health goals, or meal choices.",
    createdAt: "2026-05-14T08:00:00",
  },
  {
    id: "c2",
    role: "user",
    content: "Can I eat rice at night if I'm trying to lose weight?",
    createdAt: "2026-05-14T08:01:00",
  },
  {
    id: "c3",
    role: "assistant",
    content:
      "Yes, you can — portion matters more than timing. Try 1 small katori of steamed rice with dal, sabzi, and salad so protein and fiber balance the carbs.",
    createdAt: "2026-05-14T08:01:10",
  },
  {
    id: "c4",
    role: "user",
    content: "Is dosa healthy for breakfast every day?",
    createdAt: "2026-05-14T08:02:00",
  },
  {
    id: "c5",
    role: "assistant",
    content:
      "Dosa can fit a healthy plan, especially if fermented and cooked with minimal oil. Pair with sambar (lentils) and chutney, and rotate with idly, poha, or eggs/paneer for variety.",
    createdAt: "2026-05-14T08:02:15",
  },
];

/** Deterministic 30-day trend for charts (no random SSR drift). */
export const mockWeightLog: WeightEntry[] = (() => {
  const deltas = [
    0, -0.1, -0.2, 0.1, -0.15, -0.1, 0.05, -0.2, -0.1, 0, -0.15, -0.1, -0.05, -0.1, 0.05,
    -0.2, -0.15, -0.1, -0.05, -0.1, -0.15, 0, -0.1, -0.2, -0.1, -0.05, -0.15, -0.1, -0.05,
    -0.1,
  ];
  let w = 77.0;
  return deltas.map((delta, i) => {
    const d = new Date(2026, 4, 14);
    d.setDate(d.getDate() - (29 - i));
    w += delta;
    w = Math.round(w * 10) / 10;
    return { date: d.toISOString().slice(0, 10), weightKg: w };
  }).map((e, idx, arr) =>
    idx === arr.length - 1 ? { ...e, weightKg: 74.5 } : e,
  );
})();

export const mockAiMealRecommendations: AIMealRecommendation[] = [
  {
    id: "r1",
    mealLabel: "Lunch",
    mealName: "Grilled paneer + brown rice + salad",
    cuisineTags: ["North Indian", "High protein"],
    calories: 520,
    macros: { proteinG: 38, carbsG: 48, fatG: 18 },
    ingredients: ["Paneer 120g", "Brown rice 150g", "Mixed salad", "Mint chutney"],
    reasoning:
      "Your breakfast was high in carbs. This lunch adds lean protein and fiber to steady blood sugar through the afternoon.",
  },
  {
    id: "r2",
    mealLabel: "Snack",
    mealName: "Sprouted moong chaat + buttermilk",
    cuisineTags: ["Street-style", "High fiber"],
    calories: 180,
    macros: { proteinG: 12, carbsG: 22, fatG: 4 },
    ingredients: ["Sprouted moong", "Onion, tomato", "Lemon", "Chaas 200ml"],
    reasoning:
      "A light, protein-forward snack bridges lunch to dinner without a calorie spike.",
  },
  {
    id: "r3",
    mealLabel: "Dinner",
    mealName: "Palak tofu + jowar roti + cucumber raita",
    cuisineTags: ["High iron", "Balanced"],
    calories: 480,
    macros: { proteinG: 26, carbsG: 42, fatG: 20 },
    ingredients: ["Tofu palak", "Jowar roti (2)", "Cucumber raita", "Pickle (small)"],
    reasoning:
      "Iron from palak supports energy; jowar adds complex carbs; raita adds probiotics.",
  },
];

export const mockDetectedFoodsForAddMeal = [
  {
    id: "d1",
    name: "Idly",
    quantity: "2 pcs",
    calories: 140,
    macros: { proteinG: 4, carbsG: 28, fatG: 0.5 },
  },
  {
    id: "d2",
    name: "Sambar",
    quantity: "1 bowl",
    calories: 120,
    macros: { proteinG: 6, carbsG: 18, fatG: 3 },
  },
  {
    id: "d3",
    name: "Coconut chutney",
    quantity: "2 tbsp",
    calories: 90,
    macros: { proteinG: 1, carbsG: 3, fatG: 8 },
  },
  {
    id: "d4",
    name: "Filter coffee",
    quantity: "1 small",
    calories: 70,
    macros: { proteinG: 2, carbsG: 8, fatG: 3 },
  },
];

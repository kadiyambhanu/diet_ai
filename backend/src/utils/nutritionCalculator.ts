export function sumMealTotals(foods: { calories: number; protein: number; carbs: number; fats: number; sugar?: number }[]) {
  return foods.reduce(
    (acc, f) => ({
      totalCalories: acc.totalCalories + f.calories,
      totalProtein: acc.totalProtein + f.protein,
      totalCarbs: acc.totalCarbs + f.carbs,
      totalFats: acc.totalFats + f.fats,
      totalSugar: acc.totalSugar + (f.sugar ?? 0),
    }),
    { totalCalories: 0, totalProtein: 0, totalCarbs: 0, totalFats: 0, totalSugar: 0 },
  );
}

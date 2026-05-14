/** Mifflin–St Jeor BMR × activity factor → daily calories (rounded). */
export function calculateDailyCalories(input: {
  age: number;
  gender: "male" | "female" | "other";
  heightCm: number;
  weightKg: number;
  activity: "sedentary" | "moderate" | "active";
}): number {
  const { age, gender, heightCm, weightKg, activity } = input;
  const s = gender === "female" ? -161 : gender === "male" ? 5 : -78;
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + s;
  const factors = { sedentary: 1.2, moderate: 1.55, active: 1.725 };
  return Math.round(bmr * factors[activity]);
}

export function defaultMacroTargets(calories: number): {
  proteinTarget: number;
  carbTarget: number;
  fatTarget: number;
  sugarTarget: number;
} {
  const proteinG = Math.round((calories * 0.3) / 4);
  const carbG = Math.round((calories * 0.45) / 4);
  const fatG = Math.round((calories * 0.25) / 9);
  const sugarG = Math.round((calories * 0.05) / 4);
  return {
    proteinTarget: proteinG,
    carbTarget: carbG,
    fatTarget: fatG,
    sugarTarget: sugarG,
  };
}

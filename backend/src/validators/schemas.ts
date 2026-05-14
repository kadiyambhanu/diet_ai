import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

export const resetPasswordSchema = z.object({
  password: z.string().min(6),
});

export const addMealSchema = z.object({
  mealType: z.enum(["breakfast", "lunch", "snack", "dinner"]),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  foods: z.array(
    z.object({
      name: z.string(),
      quantity: z.union([z.string(), z.number()]),
      calories: z.number(),
      macros: z.object({
        proteinG: z.number(),
        carbsG: z.number(),
        fatG: z.number(),
        sugarG: z.number().optional(),
      }),
    }),
  ),
  inputMethod: z.enum(["text", "voice", "image"]).optional(),
  imageUrl: z.string().optional(),
});

export const waterLogSchema = z.object({
  amount: z.number().positive(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

export const weightLogSchema = z.object({
  weight: z.number().positive(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  note: z.string().optional(),
});

export const analyzeFoodSchema = z.object({
  text: z.string().min(1),
});

export const recommendMealSchema = z.object({
  context: z.string().optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

export const chatSchema = z.object({
  message: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

export const profileUpdateSchema = z.object({
  name: z.string().optional(),
  age: z.number().optional(),
  gender: z.enum(["male", "female", "other"]).optional(),
  heightCm: z.number().optional(),
  currentWeightKg: z.number().optional(),
  goalWeightKg: z.number().optional(),
  goal: z.enum(["lose_weight", "build_muscle", "maintain_weight"]).optional(),
  activity: z.enum(["sedentary", "moderate", "active"]).optional(),
  foodPreference: z.enum(["vegetarian", "non_vegetarian", "both"]).optional(),
  healthConditions: z.array(z.string()).optional(),
  allergies: z.string().optional(),
});

export const profileCompleteSchema = z.object({
  name: z.string().min(1),
  age: z.number(),
  gender: z.enum(["male", "female", "other"]),
  heightCm: z.number(),
  currentWeightKg: z.number(),
  goalWeightKg: z.number(),
  goal: z.enum(["lose_weight", "build_muscle", "maintain_weight"]),
  activity: z.enum(["sedentary", "moderate", "active"]),
  foodPreference: z.enum(["vegetarian", "non_vegetarian", "both"]),
  healthConditions: z.array(z.string()).optional(),
  allergies: z.string().optional(),
});

export const mealsQuerySchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export const mealsHistoryQuerySchema = z.object({
  start: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  end: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export const weightHistoryQuerySchema = z.object({
  days: z.coerce.number().min(1).max(365).optional().default(30),
});

export const nutritionProgressQuerySchema = z.object({
  days: z.coerce.number().min(1).max(31).optional().default(7),
});

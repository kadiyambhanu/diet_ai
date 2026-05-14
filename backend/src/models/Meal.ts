import mongoose from "mongoose";

const foodItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    quantity: { type: Number, default: 1 },
    unit: { type: String, default: "serving" },
    calories: { type: Number, required: true },
    protein: { type: Number, default: 0 },
    carbs: { type: Number, default: 0 },
    fats: { type: Number, default: 0 },
    sugar: { type: Number, default: 0 },
    fiber: { type: Number, default: 0 },
  },
  { _id: true },
);

const mealSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    mealType: {
      type: String,
      enum: ["breakfast", "lunch", "snack", "dinner"],
      required: true,
    },
    foods: [foodItemSchema],
    totalCalories: { type: Number, default: 0 },
    totalProtein: { type: Number, default: 0 },
    totalCarbs: { type: Number, default: 0 },
    totalFats: { type: Number, default: 0 },
    totalSugar: { type: Number, default: 0 },
    imageUrl: { type: String },
    inputMethod: {
      type: String,
      enum: ["text", "voice", "image"],
      default: "text",
    },
    date: { type: String, required: true, index: true },
    loggedAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

mealSchema.index({ userId: 1, date: 1, mealType: 1 });

export const Meal = mongoose.model("Meal", mealSchema);

import mongoose from "mongoose";

const recommendationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    mealType: { type: String, enum: ["lunch", "snack", "dinner"], required: true },
    mealName: { type: String, required: true },
    description: { type: String },
    calories: { type: Number, required: true },
    protein: { type: Number, required: true },
    carbs: { type: Number, required: true },
    fats: { type: Number, required: true },
    ingredients: [{ type: String }],
    reason: { type: String, required: true },
    cuisine: { type: String },
    date: { type: String, required: true, index: true },
    isAccepted: { type: Boolean, default: false },
    generatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

export const Recommendation = mongoose.model("Recommendation", recommendationSchema);

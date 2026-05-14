import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, select: false },
    googleId: { type: String, sparse: true },
    avatar: { type: String },
    age: { type: Number },
    gender: { type: String, enum: ["male", "female", "other"] },
    height: { type: Number },
    weight: { type: Number },
    goalWeight: { type: Number },
    goal: {
      type: String,
      enum: ["lose_weight", "gain_muscle", "maintain"],
    },
    activityLevel: {
      type: String,
      enum: ["sedentary", "moderate", "active"],
    },
    foodPreference: {
      type: String,
      enum: ["veg", "non_veg", "both"],
    },
    healthConditions: [{ type: String }],
    allergies: { type: String },
    dailyCalorieTarget: { type: Number },
    proteinTarget: { type: Number },
    carbTarget: { type: Number },
    fatTarget: { type: Number },
    sugarTarget: { type: Number },
    waterTarget: { type: Number, default: 2500 },
    isProfileComplete: { type: Boolean, default: false },
    resetPasswordToken: { type: String, select: false },
    resetPasswordExpire: { type: Date, select: false },
  },
  { timestamps: true },
);

export const User = mongoose.model("User", userSchema);

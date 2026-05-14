import mongoose from "mongoose";

const weightLogSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    weight: { type: Number, required: true },
    date: { type: String, required: true, index: true },
    note: { type: String },
    loggedAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

weightLogSchema.index({ userId: 1, date: 1 });

export const WeightLog = mongoose.model("WeightLog", weightLogSchema);

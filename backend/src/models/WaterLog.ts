import mongoose from "mongoose";

const waterLogSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    amount: { type: Number, required: true },
    date: { type: String, required: true, index: true },
    loggedAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

export const WaterLog = mongoose.model("WaterLog", waterLogSchema);

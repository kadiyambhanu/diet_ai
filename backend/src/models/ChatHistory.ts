import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    role: { type: String, enum: ["user", "assistant"], required: true },
    content: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
  },
  { _id: true },
);

const chatHistorySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    messages: [messageSchema],
    date: { type: String, required: true, index: true },
  },
  { timestamps: true },
);

chatHistorySchema.index({ userId: 1, date: 1 }, { unique: true });

export const ChatHistory = mongoose.model("ChatHistory", chatHistorySchema);

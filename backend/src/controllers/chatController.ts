import type { Response } from "express";
import type { Types } from "mongoose";
import type { AuthRequest } from "../middleware/authMiddleware";
import { ChatHistory } from "../models/ChatHistory";
import { serializeChatMessage } from "../utils/serializers";

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function getChatHistory(req: AuthRequest, res: Response): Promise<void> {
  const date = (req.query.date as string) || todayISO();
  const history = await ChatHistory.findOne({ userId: req.userId, date }).lean();
  if (!history) {
    res.json({ success: true, messages: [] });
    return;
  }
  const messages = history.messages.map((m) =>
    serializeChatMessage({
      _id: m._id as Types.ObjectId,
      role: m.role as "user" | "assistant",
      content: m.content,
      timestamp: new Date(m.timestamp),
    }),
  );
  res.json({ success: true, messages });
}

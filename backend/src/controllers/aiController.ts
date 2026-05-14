import type { Response } from "express";
import mongoose, { type Types } from "mongoose";
import OpenAI from "openai";
import Anthropic from "@anthropic-ai/sdk";
import type { AuthRequest } from "../middleware/authMiddleware";
import { User } from "../models/User";
import { Recommendation } from "../models/Recommendation";
import { ChatHistory } from "../models/ChatHistory";
import { serializeRecommendation, serializeChatMessage } from "../utils/serializers";

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

const FOOD_JSON_INSTRUCTION = `Return ONLY valid JSON: { "foods": [ { "name": string, "quantity": string, "calories": number, "macros": { "proteinG": number, "carbsG": number, "fatG": number, "sugarG"?: number } } ] }`;

async function openaiJson(messages: OpenAI.ChatCompletionMessageParam[]): Promise<string> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error("OPENAI_API_KEY is not configured");
  const client = new OpenAI({ apiKey: key });
  const out = await client.chat.completions.create({
    model: "gpt-4o",
    messages,
    response_format: { type: "json_object" },
    temperature: 0.3,
  });
  const content = out.choices[0]?.message?.content;
  if (!content) throw new Error("Empty OpenAI response");
  return content;
}

export async function analyzeFood(req: AuthRequest, res: Response): Promise<void> {
  const { text } = req.body as { text: string };
  try {
    const raw = await openaiJson([
      {
        role: "system",
        content: `You estimate Indian home-cooked and restaurant meals. ${FOOD_JSON_INSTRUCTION}`,
      },
      { role: "user", content: text },
    ]);
    const parsed = JSON.parse(raw) as {
      foods: Array<{
        name: string;
        quantity: string;
        calories: number;
        macros: { proteinG: number; carbsG: number; fatG: number; sugarG?: number };
      }>;
    };
    const foods = (parsed.foods || []).map((f, i) => ({
      id: `ai_${Date.now()}_${i}`,
      name: f.name,
      quantity: f.quantity,
      calories: f.calories,
      macros: {
        proteinG: f.macros.proteinG,
        carbsG: f.macros.carbsG,
        fatG: f.macros.fatG,
        sugarG: f.macros.sugarG,
      },
    }));
    res.json({ success: true, foods });
  } catch (e) {
    const err = e as Error;
    res.status(503).json({ success: false, error: err.message || "AI unavailable" });
  }
}

export async function analyzeImage(req: AuthRequest, res: Response): Promise<void> {
  const file = req.file;
  if (!file) {
    res.status(400).json({ success: false, error: "Image required" });
    return;
  }
  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    res.status(503).json({ success: false, error: "OPENAI_API_KEY is not configured" });
    return;
  }
  const client = new OpenAI({ apiKey: key });
  const b64 = file.buffer.toString("base64");
  const dataUrl = `data:${file.mimetype};base64,${b64}`;
  let visionUrl = dataUrl;
  if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
    const { cloudinary } = await import("../config/cloudinary");
    const uploaded = await cloudinary.uploader.upload(dataUrl, { folder: "nutriai/meals" });
    visionUrl = uploaded.secure_url;
  }
  try {
    const out = await client.chat.completions.create({
      model: "gpt-4o",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `Identify visible Indian food portions. ${FOOD_JSON_INSTRUCTION}`,
        },
        {
          role: "user",
          content: [
            { type: "text", text: "Analyze this meal photo." },
            { type: "image_url", image_url: { url: visionUrl } },
          ],
        },
      ],
      temperature: 0.3,
    });
    const content = out.choices[0]?.message?.content;
    if (!content) throw new Error("Empty response");
    const parsed = JSON.parse(content) as {
      foods: Array<{
        name: string;
        quantity: string;
        calories: number;
        macros: { proteinG: number; carbsG: number; fatG: number; sugarG?: number };
      }>;
    };
    const foods = (parsed.foods || []).map((f, i) => ({
      id: `img_${Date.now()}_${i}`,
      name: f.name,
      quantity: f.quantity,
      calories: f.calories,
      macros: {
        proteinG: f.macros.proteinG,
        carbsG: f.macros.carbsG,
        fatG: f.macros.fatG,
        sugarG: f.macros.sugarG,
      },
    }));
    res.json({ success: true, foods });
  } catch (e) {
    const err = e as Error;
    res.status(503).json({ success: false, error: err.message || "AI unavailable" });
  }
}

export async function recommendMeal(req: AuthRequest, res: Response): Promise<void> {
  const userId = req.userId!;
  const { context, date } = req.body as { context?: string; date?: string };
  const d = date ?? todayISO();
  const user = await User.findById(userId);
  const profile = user
    ? `${user.name}, goal: ${user.goal}, pref: ${user.foodPreference}, allergies: ${user.allergies || "none"}`
    : "";
  const prompt = `Suggest 3 meals for today (lunch, snack, dinner) for an Indian vegetarian-friendly diet unless non-veg allowed. User: ${profile}. Extra: ${context || ""}. Return JSON: { "recommendations": [ { "mealType": "lunch"|"snack"|"dinner", "mealName": string, "cuisine": string, "calories": number, "protein": number, "carbs": number, "fats": number, "ingredients": string[], "reason": string } ] }`;
  try {
    const raw = await openaiJson([
      { role: "system", content: "You are a clinical nutrition assistant." },
      { role: "user", content: prompt },
    ]);
    const parsed = JSON.parse(raw) as {
      recommendations: Array<{
        mealType: string;
        mealName: string;
        cuisine: string;
        calories: number;
        protein: number;
        carbs: number;
        fats: number;
        ingredients: string[];
        reason: string;
      }>;
    };
    await Recommendation.deleteMany({ userId: new mongoose.Types.ObjectId(userId), date: d });
    const saved = [];
    for (const r of parsed.recommendations || []) {
      const doc = await Recommendation.create({
        userId,
        mealType: r.mealType,
        mealName: r.mealName,
        description: "",
        calories: r.calories,
        protein: r.protein,
        carbs: r.carbs,
        fats: r.fats,
        ingredients: r.ingredients,
        reason: r.reason,
        cuisine: r.cuisine,
        date: d,
      });
      saved.push(serializeRecommendation(doc.toObject() as never));
    }
    res.json({ success: true, recommendations: saved });
  } catch (e) {
    const err = e as Error;
    res.status(503).json({ success: false, error: err.message || "AI unavailable" });
  }
}

export async function chat(req: AuthRequest, res: Response): Promise<void> {
  const userId = req.userId!;
  const { message, date } = req.body as { message: string; date?: string };
  const d = date ?? todayISO();
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    res.status(503).json({ success: false, error: "ANTHROPIC_API_KEY is not configured" });
    return;
  }
  const client = new Anthropic({ apiKey: key });
  let history = await ChatHistory.findOne({ userId, date: d });
  if (!history) {
    history = await ChatHistory.create({ userId, date: d, messages: [] });
  }
  history.messages.push({ role: "user", content: message, timestamp: new Date() });
  const prior = history.messages.slice(-20).map((m) => ({
    role: m.role as "user" | "assistant",
    content: m.content,
  }));
  const msg = await client.messages.create({
    model: "claude-3-5-sonnet-20241022",
    max_tokens: 1024,
    system:
      "You are NutriAI, a concise nutrition coach for Indian diets. Give practical portion guidance (katori, roti counts). No medical diagnosis.",
    messages: prior.map((p) => ({ role: p.role, content: p.content })),
  });
  const text =
    msg.content[0]?.type === "text" ? msg.content[0].text : "Sorry, I could not generate a reply.";
  history.messages.push({ role: "assistant", content: text, timestamp: new Date() });
  await history.save();
  const u = history.messages[history.messages.length - 2]!;
  const a = history.messages[history.messages.length - 1]!;
  res.json({
    success: true,
    reply: text,
    messages: [
      serializeChatMessage({
        _id: u._id as Types.ObjectId,
        role: u.role as "user" | "assistant",
        content: u.content,
        timestamp: new Date(u.timestamp),
      }),
      serializeChatMessage({
        _id: a._id as Types.ObjectId,
        role: a.role as "user" | "assistant",
        content: a.content,
        timestamp: new Date(a.timestamp),
      }),
    ],
  });
}

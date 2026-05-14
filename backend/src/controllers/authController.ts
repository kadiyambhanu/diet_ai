import type { Response } from "express";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import type { AuthRequest } from "../middleware/authMiddleware";
import { User } from "../models/User";
import { generateToken } from "../utils/generateToken";
import { sendPasswordResetEmail } from "../utils/sendEmail";
import { serializeUserProfile } from "../utils/serializers";

export async function signup(req: AuthRequest, res: Response): Promise<void> {
  const { name, email, password } = req.body as { name: string; email: string; password: string };
  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    res.status(400).json({ success: false, error: "Email already registered" });
    return;
  }
  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password: hashed,
    waterTarget: 2500,
  });
  const token = generateToken(user._id.toString());
  res.status(201).json({
    success: true,
    token,
    user: serializeUserProfile(user.toObject() as never),
  });
}

export async function login(req: AuthRequest, res: Response): Promise<void> {
  const { email, password } = req.body as { email: string; password: string };
  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
  if (!user || !user.password) {
    res.status(401).json({ success: false, error: "Invalid credentials" });
    return;
  }
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    res.status(401).json({ success: false, error: "Invalid credentials" });
    return;
  }
  const token = generateToken(user._id.toString());
  res.json({
    success: true,
    token,
    user: serializeUserProfile(user.toObject() as never),
  });
}

export async function forgotPassword(req: AuthRequest, res: Response): Promise<void> {
  const { email } = req.body as { email: string };
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    res.json({ success: true, message: "If an account exists, reset instructions were sent." });
    return;
  }
  const raw = crypto.randomBytes(32).toString("hex");
  const hashed = crypto.createHash("sha256").update(raw).digest("hex");
  user.resetPasswordToken = hashed;
  user.resetPasswordExpire = new Date(Date.now() + 60 * 60 * 1000);
  await user.save({ validateBeforeSave: false });

  const base = process.env.CLIENT_URL || "http://localhost:3000";
  const resetUrl = `${base}/reset-password/${raw}`;
  await sendPasswordResetEmail(user.email, resetUrl);
  res.json({ success: true, message: "If an account exists, reset instructions were sent." });
}

export async function resetPassword(req: AuthRequest, res: Response): Promise<void> {
  const { token } = req.params;
  const { password } = req.body as { password: string };
  const hashed = crypto.createHash("sha256").update(token).digest("hex");
  const user = await User.findOne({
    resetPasswordToken: hashed,
    resetPasswordExpire: { $gt: new Date() },
  }).select("+resetPasswordToken +resetPasswordExpire +password");
  if (!user) {
    res.status(400).json({ success: false, error: "Invalid or expired token" });
    return;
  }
  user.password = await bcrypt.hash(password, 12);
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();
  res.json({ success: true, message: "Password updated" });
}

export async function me(req: AuthRequest, res: Response): Promise<void> {
  const user = await User.findById(req.userId);
  if (!user) {
    res.status(404).json({ success: false, error: "User not found" });
    return;
  }
  res.json({ success: true, user: serializeUserProfile(user.toObject() as never) });
}

export async function logout(_req: AuthRequest, res: Response): Promise<void> {
  res.json({ success: true, message: "Logged out" });
}

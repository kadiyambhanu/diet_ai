import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import passport from "passport";
import { configurePassport } from "./config/passport";
import { configureCloudinary } from "./config/cloudinary";
import authRoutes from "./routes/authRoutes";
import mealRoutes from "./routes/mealRoutes";
import aiRoutes from "./routes/aiRoutes";
import dashboardRoutes from "./routes/dashboardRoutes";
import weightRoutes from "./routes/weightRoutes";
import waterRoutes from "./routes/waterRoutes";
import profileRoutes from "./routes/profileRoutes";
import nutritionRoutes from "./routes/nutritionRoutes";
import chatRoutes from "./routes/chatRoutes";
import { errorMiddleware } from "./middleware/errorMiddleware";

configurePassport();
configureCloudinary();

const app = express();

const clientUrl = process.env.CLIENT_URL || "http://localhost:3000";

app.use(helmet());
app.use(
  cors({
    origin: clientUrl,
    credentials: true,
  }),
);
app.use(morgan("dev"));
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use("/api", limiter);

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "nutriai-api" });
});

app.use("/api/auth", authRoutes);
app.use("/api/meals", mealRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/weight", weightRoutes);
app.use("/api/water", waterRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/nutrition", nutritionRoutes);
app.use("/api/chat", chatRoutes);

app.use((_req, res) => {
  res.status(404).json({ success: false, error: "Not found" });
});

app.use(errorMiddleware);

export default app;

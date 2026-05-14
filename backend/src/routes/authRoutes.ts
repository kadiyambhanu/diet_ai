import { Router } from "express";
import passport from "passport";
import {
  signup,
  login,
  forgotPassword,
  resetPassword,
  me,
  logout,
} from "../controllers/authController";
import { validateBody } from "../middleware/validateMiddleware";
import { authMiddleware } from "../middleware/authMiddleware";
import {
  signupSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "../validators/schemas";
import { generateToken } from "../utils/generateToken";

const router = Router();

router.post("/signup", validateBody(signupSchema), signup);
router.post("/login", validateBody(loginSchema), login);
router.post("/forgot-password", validateBody(forgotPasswordSchema), forgotPassword);
router.post("/reset-password/:token", validateBody(resetPasswordSchema), resetPassword);

router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    session: false,
  }),
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: `${process.env.CLIENT_URL || "http://localhost:3000"}/login?error=oauth`,
  }),
  (req, res) => {
    const client = process.env.CLIENT_URL || "http://localhost:3000";
    const user = req.user as { _id: { toString: () => string } };
    if (!user?._id) {
      res.redirect(`${client}/login?error=oauth`);
      return;
    }
    const token = generateToken(user._id.toString());
    res.redirect(`${client}/auth/callback?token=${encodeURIComponent(token)}`);
  },
);

router.get("/me", authMiddleware, me);
router.post("/logout", authMiddleware, logout);

export default router;

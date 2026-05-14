import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { validateBody } from "../middleware/validateMiddleware";
import { analyzeFoodSchema, recommendMealSchema, chatSchema } from "../validators/schemas";
import { analyzeFood, analyzeImage, recommendMeal, chat } from "../controllers/aiController";
import { uploadSingleImage } from "../middleware/uploadMiddleware";

const router = Router();

router.use(authMiddleware);

router.post("/analyze-food", validateBody(analyzeFoodSchema), analyzeFood);

router.post("/analyze-image", (req, res, next) => {
  uploadSingleImage(req, res, (err: unknown) => {
    if (err) {
      res.status(400).json({ success: false, error: (err as Error).message });
      return;
    }
    next();
  });
}, analyzeImage);

router.post("/recommend-meal", validateBody(recommendMealSchema), recommendMeal);
router.post("/chat", validateBody(chatSchema), chat);

export default router;

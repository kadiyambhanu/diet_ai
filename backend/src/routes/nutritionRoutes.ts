import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { validateQuery } from "../middleware/validateMiddleware";
import { nutritionProgressQuerySchema } from "../validators/schemas";
import { nutritionProgress } from "../controllers/nutritionController";

const router = Router();

router.use(authMiddleware);
router.get("/progress", validateQuery(nutritionProgressQuerySchema), nutritionProgress);

export default router;

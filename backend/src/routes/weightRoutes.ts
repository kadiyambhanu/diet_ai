import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { validateBody, validateQuery } from "../middleware/validateMiddleware";
import { weightLogSchema, weightHistoryQuerySchema } from "../validators/schemas";
import { logWeight, weightHistory } from "../controllers/weightController";

const router = Router();

router.use(authMiddleware);
router.post("/log", validateBody(weightLogSchema), logWeight);
router.get("/history", validateQuery(weightHistoryQuerySchema), weightHistory);

export default router;

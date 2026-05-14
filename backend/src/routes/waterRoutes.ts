import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { validateBody } from "../middleware/validateMiddleware";
import { waterLogSchema } from "../validators/schemas";
import { logWater, waterToday } from "../controllers/waterController";

const router = Router();

router.use(authMiddleware);
router.post("/log", validateBody(waterLogSchema), logWater);
router.get("/today", waterToday);

export default router;

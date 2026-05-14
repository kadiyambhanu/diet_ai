import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { dashboardSummary } from "../controllers/dashboardController";

const router = Router();

router.use(authMiddleware);
router.get("/summary", dashboardSummary);

export default router;

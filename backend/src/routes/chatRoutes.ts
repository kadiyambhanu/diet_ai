import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { getChatHistory } from "../controllers/chatController";

const router = Router();

router.use(authMiddleware);
router.get("/history", getChatHistory);

export default router;

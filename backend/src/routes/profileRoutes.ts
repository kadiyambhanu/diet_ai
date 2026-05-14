import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { validateBody } from "../middleware/validateMiddleware";
import { profileUpdateSchema, profileCompleteSchema } from "../validators/schemas";
import { getProfile, updateProfile, completeProfile } from "../controllers/profileController";

const router = Router();

router.use(authMiddleware);
router.get("/", getProfile);
router.put("/update", validateBody(profileUpdateSchema), updateProfile);
router.put("/complete", validateBody(profileCompleteSchema), completeProfile);

export default router;

import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { validateBody, validateQuery } from "../middleware/validateMiddleware";
import {
  addMealSchema,
  mealsQuerySchema,
  mealsHistoryQuerySchema,
} from "../validators/schemas";
import { addMeal, listMeals, mealHistory, deleteMeal } from "../controllers/mealController";

const router = Router();

router.use(authMiddleware);

router.post("/add", validateBody(addMealSchema), addMeal);
router.get("/", validateQuery(mealsQuerySchema), listMeals);
router.get("/history", validateQuery(mealsHistoryQuerySchema), mealHistory);
router.delete("/:id", deleteMeal);

export default router;

import { Router } from "express";
import {
  generateSummary,
  generateQuiz,
  generateFlashcards,
  explainInUrdu,
  getQuizzes,
  getFlashcards,
} from "../controllers/generationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/summary", protect, generateSummary);
router.post("/quiz", protect, generateQuiz);
router.post("/flashcards", protect, generateFlashcards);
router.post("/explain", protect, explainInUrdu);
router.get("/quizzes", protect, getQuizzes);
router.get("/flashcards", protect, getFlashcards);

export default router;

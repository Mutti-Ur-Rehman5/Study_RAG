import { Router } from "express";
import { ask, getHistory, deleteChat } from "../controllers/chatController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/ask", protect, ask);
router.get("/history", protect, getHistory);
router.delete("/:id", protect, deleteChat);

export default router;

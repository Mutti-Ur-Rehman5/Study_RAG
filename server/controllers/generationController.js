import Document from "../models/Document.js";
import Quiz from "../models/Quiz.js";
import Flashcard from "../models/Flashcard.js";
import { getDocumentContext } from "../services/ragService.js";
import { generateText, parseJsonResponse } from "../services/llmService.js";
import {
  summaryPrompt,
  quizGenPrompt,
  flashcardGenPrompt,
  explainSimpleUrduPrompt,
} from "../utils/promptTemplates.js";

const getReadyDocument = async (documentId, userId) => {
  const doc = await Document.findOne({ _id: documentId, userId, status: "ready" });
  if (!doc) throw new Error("Document not found or not ready");
  return doc;
};

export const generateSummary = async (req, res) => {
  try {
    const { documentId } = req.body;
    await getReadyDocument(documentId, req.user._id);

    const context = await getDocumentContext({
      documentId,
      userId: req.user._id,
    });

    const summary = await generateText(summaryPrompt(context));
    res.json({ summary });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const generateQuiz = async (req, res) => {
  try {
    const { documentId, numQuestions = 5 } = req.body;
    await getReadyDocument(documentId, req.user._id);

    const context = await getDocumentContext({
      documentId,
      userId: req.user._id,
    });

    const raw = await generateText(quizGenPrompt(context, numQuestions));
    const questions = parseJsonResponse(raw);

    const quiz = await Quiz.create({
      userId: req.user._id,
      documentId,
      questions,
    });

    res.json(quiz);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const generateFlashcards = async (req, res) => {
  try {
    const { documentId, numCards = 10 } = req.body;
    await getReadyDocument(documentId, req.user._id);

    const context = await getDocumentContext({
      documentId,
      userId: req.user._id,
    });

    const raw = await generateText(flashcardGenPrompt(context, numCards));
    const cards = parseJsonResponse(raw);

    const flashcard = await Flashcard.create({
      userId: req.user._id,
      documentId,
      cards,
    });

    res.json(flashcard);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const explainInUrdu = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text?.trim()) {
      return res.status(400).json({ message: "Text is required" });
    }

    const explanation = await generateText(explainSimpleUrduPrompt(text));
    res.json({ explanation });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getQuizzes = async (req, res) => {
  const quizzes = await Quiz.find({ userId: req.user._id })
    .populate("documentId", "fileName")
    .sort({ createdAt: -1 });
  res.json(quizzes);
};

export const getFlashcards = async (req, res) => {
  const flashcards = await Flashcard.find({ userId: req.user._id })
    .populate("documentId", "fileName")
    .sort({ createdAt: -1 });
  res.json(flashcards);
};

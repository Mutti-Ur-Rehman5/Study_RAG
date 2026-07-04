import api from "./api";

export const generateSummary = (documentId) =>
  api.post("/generate/summary", { documentId });

export const generateQuiz = (documentId, numQuestions = 5) =>
  api.post("/generate/quiz", { documentId, numQuestions });

export const generateFlashcards = (documentId, numCards = 10) =>
  api.post("/generate/flashcards", { documentId, numCards });

export const explainInUrdu = (text) =>
  api.post("/generate/explain", { text, language: "roman-urdu" });

export const getQuizzes = () => api.get("/generate/quizzes");
export const getFlashcards = () => api.get("/generate/flashcards");

import mongoose from "mongoose";

const flashcardSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  documentId: { type: mongoose.Schema.Types.ObjectId, ref: "Document" },
  cards: [{ front: String, back: String }],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Flashcard", flashcardSchema);

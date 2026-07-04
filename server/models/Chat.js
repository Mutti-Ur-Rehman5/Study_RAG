import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  documentIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Document" }],
  question: String,
  answer: String,
  sources: [
    {
      documentId: mongoose.Schema.Types.ObjectId,
      fileName: String,
      pageNumber: Number,
      snippet: String,
    },
  ],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Chat", chatSchema);

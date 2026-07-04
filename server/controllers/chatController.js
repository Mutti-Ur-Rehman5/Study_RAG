import Chat from "../models/Chat.js";
import Document from "../models/Document.js";
import { askQuestion } from "../services/ragService.js";

export const ask = async (req, res) => {
  const { question, documentIds } = req.body;

  if (!question?.trim()) {
    return res.status(400).json({ message: "Question is required" });
  }

  if (documentIds?.length) {
    const count = await Document.countDocuments({
      _id: { $in: documentIds },
      userId: req.user._id,
      status: "ready",
    });

    if (count !== documentIds.length) {
      return res.status(400).json({ message: "One or more documents are invalid or not ready" });
    }
  }

  const { answer, sources } = await askQuestion({
    question,
    documentIds,
    userId: req.user._id,
  });

  const chat = await Chat.create({
    userId: req.user._id,
    documentIds: documentIds || [],
    question,
    answer,
    sources,
  });

  res.json({ id: chat._id, answer, sources });
};

export const getHistory = async (req, res) => {
  const filter = { userId: req.user._id };

  if (req.query.documentId) {
    filter.documentIds = req.query.documentId;
  }

  const chats = await Chat.find(filter).sort({ createdAt: -1 }).limit(50);
  res.json(chats);
};

export const deleteChat = async (req, res) => {
  const chat = await Chat.findOne({ _id: req.params.id, userId: req.user._id });

  if (!chat) {
    return res.status(404).json({ message: "Chat not found" });
  }

  await chat.deleteOne();
  res.json({ message: "Chat deleted" });
};

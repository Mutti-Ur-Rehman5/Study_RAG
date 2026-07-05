import { embedText } from "./embeddingService.js";
import { queryChunks } from "./vectorStoreService.js";
import { generateText } from "./llmService.js";
import { buildContextFromChunks } from "./chunkingService.js";
import { ragAnswerPrompt } from "../utils/promptTemplates.js";
import Document from "../models/Document.js";

const SIMILARITY_THRESHOLD = 1.2;

export const askQuestion = async ({ question, documentIds, userId, language }) => {
  const queryEmbedding = await embedText(question);

  const docFilter = documentIds?.length
    ? documentIds.map((id) => id.toString())
    : undefined;

  const retrieved = await queryChunks(queryEmbedding, {
    userId: userId.toString(),
    documentIds: docFilter,
    topK: 5,
  });

  const relevant = retrieved.filter(
    (c) => c.distance === undefined || c.distance < SIMILARITY_THRESHOLD
  );

  if (relevant.length === 0) {
    return {
      answer: "I couldn't find this in your uploaded documents.",
      sources: [],
    };
  }

  const docMap = {};
  const uniqueDocIds = [...new Set(relevant.map((c) => c.documentId))];
  const docs = await Document.find({ _id: { $in: uniqueDocIds } });
  docs.forEach((d) => {
    docMap[d._id.toString()] = d.fileName;
  });

  const enrichedChunks = relevant.map((c) => ({
    ...c,
    fileName: docMap[c.documentId] || c.fileName || "Unknown",
  }));

  let langInstruction = "";
  if (language === "roman_urdu") {
    langInstruction = "IMPORTANT: You MUST write your response in simple Roman Urdu (Urdu words written using the English/Latin alphabet, e.g. 'Yeh context aapki study materials se hai.'). Do NOT write in English or in Urdu script.";
  } else if (language === "urdu_script") {
    langInstruction = "IMPORTANT: You MUST write your response in beautiful Urdu script (using Urdu/Arabic Nastaliq characters). Do NOT write in English or in Roman Urdu.";
  } else {
    langInstruction = "Please write your response in clear, concise English.";
  }

  const context = buildContextFromChunks(enrichedChunks);
  const prompt = ragAnswerPrompt(context, question, langInstruction);
  const answer = await generateText(prompt);

  const sources = enrichedChunks.map((c) => ({
    documentId: c.documentId,
    fileName: c.fileName,
    pageNumber: c.pageNumber,
    snippet: c.text.slice(0, 200) + (c.text.length > 200 ? "..." : ""),
  }));

  const uniqueSources = sources.filter(
    (s, i, arr) =>
      arr.findIndex(
        (x) => x.documentId === s.documentId && x.pageNumber === s.pageNumber
      ) === i
  );

  return { answer, sources: uniqueSources };
};

export const getDocumentContext = async ({ documentId, userId, topK = 8 }) => {
  const doc = await Document.findOne({ _id: documentId, userId });
  if (!doc) throw new Error("Document not found");

  const queryEmbedding = await embedText(doc.fileName + " summary key concepts");
  const chunks = await queryChunks(queryEmbedding, {
    userId: userId.toString(),
    documentIds: [documentId.toString()],
    topK,
  });

  const enriched = chunks.map((c) => ({ ...c, fileName: doc.fileName }));
  return buildContextFromChunks(enriched);
};

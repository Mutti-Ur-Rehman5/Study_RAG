import { estimateTokens } from "../utils/tokenCounter.js";

const CHUNK_SIZE = 600;
const CHUNK_OVERLAP = 100;

export const chunkPages = (pages, documentId) => {
  const chunks = [];
  let chunkIndex = 0;

  for (const page of pages) {
    const pageChunks = splitText(page.text, CHUNK_SIZE, CHUNK_OVERLAP);
    for (const text of pageChunks) {
      chunks.push({
        documentId: documentId.toString(),
        chunkIndex: chunkIndex++,
        text,
        pageNumber: page.pageNumber,
      });
    }
  }

  return chunks;
};

const splitText = (text, chunkSize, overlap) => {
  const tokens = text.split(/\s+/);
  if (tokens.length <= chunkSize) {
    return [text.trim()].filter(Boolean);
  }

  const chunks = [];
  let start = 0;

  while (start < tokens.length) {
    const end = Math.min(start + chunkSize, tokens.length);
    const chunk = tokens.slice(start, end).join(" ").trim();
    if (chunk) chunks.push(chunk);

    if (end >= tokens.length) break;
    start += chunkSize - overlap;
  }

  return chunks;
};

export const buildContextFromChunks = (chunks, maxTokens = 3000) => {
  let totalTokens = 0;
  const parts = [];

  for (const chunk of chunks) {
    const tokens = estimateTokens(chunk.text);
    if (totalTokens + tokens > maxTokens) break;

    parts.push(
      `[Source: ${chunk.fileName || "document"}, Page ${chunk.pageNumber}]\n${chunk.text}`
    );
    totalTokens += tokens;
  }

  return parts.join("\n\n---\n\n");
};

import { ChromaClient, CloudClient } from "chromadb";

const COLLECTION_NAME = "studymate_chunks";
let client = null;
let collection = null;

const getCollection = async () => {
  if (collection) return collection;

  if (process.env.CHROMA_API_KEY) {
    // Chroma Cloud (hosted) - no local server needed
    client = new CloudClient({
      apiKey: process.env.CHROMA_API_KEY,
      tenant: process.env.CHROMA_TENANT,
      database: process.env.CHROMA_DATABASE,
    });
  } else {
    // Local self-hosted ChromaDB (Docker or `chroma run`)
    const chromaUrl = new URL(process.env.CHROMA_URL || "http://localhost:8000");
    client = new ChromaClient({
      host: chromaUrl.hostname,
      port: Number(chromaUrl.port) || (chromaUrl.protocol === "https:" ? 443 : 80),
      ssl: chromaUrl.protocol === "https:",
    });
  }

  try {
    collection = await client.getCollection({ name: COLLECTION_NAME });
  } catch {
    collection = await client.createCollection({
      name: COLLECTION_NAME,
      metadata: { description: "StudyMate document chunks" },
    });
  }

  return collection;
};

export const addChunks = async (chunks, embeddings) => {
  const col = await getCollection();

  const ids = chunks.map((c) => c.vectorId);
  const documents = chunks.map((c) => c.text);
  const metadatas = chunks.map((c) => ({
    documentId: c.documentId,
    userId: c.userId,
    pageNumber: c.pageNumber,
    chunkIndex: c.chunkIndex,
    fileName: c.fileName || "",
  }));

  await col.add({
    ids,
    embeddings,
    documents,
    metadatas,
  });
};

export const queryChunks = async (queryEmbedding, { userId, documentIds, topK = 5 }) => {
  const col = await getCollection();

  const conditions = [{ userId }];
  if (documentIds?.length) {
    conditions.push({ documentId: { $in: documentIds.map((id) => id.toString()) } });
  }
  const where = conditions.length > 1 ? { $and: conditions } : conditions[0];

  const results = await col.query({
    queryEmbeddings: [queryEmbedding],
    nResults: topK,
    where,
    include: ["documents", "metadatas", "distances"],
  });

  const chunks = [];
  const ids = results.ids[0] || [];
  const documents = results.documents[0] || [];
  const metadatas = results.metadatas[0] || [];
  const distances = results.distances[0] || [];

  for (let i = 0; i < ids.length; i++) {
    chunks.push({
      vectorId: ids[i],
      text: documents[i],
      documentId: metadatas[i]?.documentId,
      userId: metadatas[i]?.userId,
      pageNumber: metadatas[i]?.pageNumber || 1,
      fileName: metadatas[i]?.fileName || "",
      distance: distances[i],
    });
  }

  return chunks;
};

export const deleteByDocumentId = async (documentId) => {
  const col = await getCollection();
  await col.delete({ where: { documentId: documentId.toString() } });
};

export const deleteByUserId = async (userId) => {
  const col = await getCollection();
  await col.delete({ where: { userId: userId.toString() } });
};
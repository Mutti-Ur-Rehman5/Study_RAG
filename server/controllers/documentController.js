import fs from "fs/promises";
import Document from "../models/Document.js";
import Chunk from "../models/Chunk.js";
import { getFileType } from "../middleware/uploadMiddleware.js";
import { parseDocument } from "../services/parserService.js";
import { chunkPages } from "../services/chunkingService.js";
import { embedTexts } from "../services/embeddingService.js";
import { addChunks, deleteByDocumentId } from "../services/vectorStoreService.js";

export const uploadDocument = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  const fileType = getFileType(req.file.originalname);
  if (!fileType) {
    await fs.unlink(req.file.path).catch(() => {});
    return res.status(400).json({ message: "Unsupported file type" });
  }

  const document = await Document.create({
    userId: req.user._id,
    fileName: req.file.originalname,
    fileType,
    fileUrl: req.file.path,
    courseTag: req.body.courseTag || "",
    companyTag: req.body.companyTag || "",
    status: "processing",
  });

  res.status(201).json(document);

  processDocument(document).catch((err) => {
    console.error("Document processing failed:", err.message);
  });
};

const processDocument = async (document) => {
  try {
    const pages = await parseDocument(document.fileUrl, document.fileType);
    const chunks = chunkPages(pages, document._id);

    if (chunks.length === 0) {
      throw new Error("No text could be extracted from the document");
    }

    const vectorChunks = chunks.map((c) => ({
      ...c,
      userId: document.userId.toString(),
      fileName: document.fileName,
      vectorId: `${document._id}_${c.chunkIndex}`,
    }));

    const embeddings = await embedTexts(vectorChunks.map((c) => c.text));
    await addChunks(vectorChunks, embeddings);

    await Chunk.insertMany(
      vectorChunks.map((c) => ({
        documentId: document._id,
        chunkIndex: c.chunkIndex,
        text: c.text,
        pageNumber: c.pageNumber,
        vectorId: c.vectorId,
      }))
    );

    document.status = "ready";
    document.totalChunks = chunks.length;
    await document.save();
  } catch (err) {
    document.status = "failed";
    document.errorMessage = err.message;
    await document.save();
  }
};

export const getDocuments = async (req, res) => {
  const { courseTag, companyTag } = req.query;
  const filter = { userId: req.user._id };

  if (courseTag) filter.courseTag = courseTag;
  if (companyTag) filter.companyTag = companyTag;

  const documents = await Document.find(filter).sort({ uploadedAt: -1 });
  res.json(documents);
};

export const getDocument = async (req, res) => {
  const document = await Document.findOne({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!document) {
    return res.status(404).json({ message: "Document not found" });
  }

  res.json(document);
};

export const deleteDocument = async (req, res) => {
  const document = await Document.findOne({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!document) {
    return res.status(404).json({ message: "Document not found" });
  }

  await deleteByDocumentId(document._id.toString());
  await Chunk.deleteMany({ documentId: document._id });
  await fs.unlink(document.fileUrl).catch(() => {});
  await document.deleteOne();

  res.json({ message: "Document deleted" });
};

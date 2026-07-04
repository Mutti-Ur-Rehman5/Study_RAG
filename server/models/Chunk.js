import mongoose from "mongoose";

const chunkSchema = new mongoose.Schema({
  documentId: { type: mongoose.Schema.Types.ObjectId, ref: "Document" },
  chunkIndex: Number,
  text: String,
  pageNumber: Number,
  vectorId: String,
});

export default mongoose.model("Chunk", chunkSchema);

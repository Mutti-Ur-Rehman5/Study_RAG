import mongoose from "mongoose";

const documentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  fileName: String,
  fileType: { type: String, enum: ["pdf", "docx", "pptx"] },
  fileUrl: String,
  courseTag: String,
  companyTag: String,
  status: {
    type: String,
    enum: ["processing", "ready", "failed"],
    default: "processing",
  },
  totalChunks: Number,
  errorMessage: String,
  uploadedAt: { type: Date, default: Date.now },
});

export default mongoose.model("Document", documentSchema);

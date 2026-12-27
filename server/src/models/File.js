import mongoose from "mongoose";
const fileSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    originalName: { type: String, required: true },
    storedName: { type: String, required: true, unique: true },
    mimeType: { type: String, default: "application/octet-stream" },
    size: { type: Number, required: true },
    shareToken: { type: String, unique: true, sparse: true },
    shareExpiresAt: { type: Date, default: null },
  },
  { timestamps: true },
);
export default mongoose.model("File", fileSchema);

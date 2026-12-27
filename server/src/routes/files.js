import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import File from "../models/File.js";
import { requireAuth } from "../middleware/auth.js";
const router = Router();
const uploadDir = path.resolve("uploads");
fs.mkdirSync(uploadDir, { recursive: true });
const maxBytes = Number(process.env.MAX_FILE_SIZE_MB || 25) * 1024 * 1024;
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, _file, cb) =>
    cb(
      null,
      `${crypto.randomUUID()}${path.extname(_file.originalname).slice(0, 12)}`,
    ),
});
const upload = multer({ storage, limits: { fileSize: maxBytes } });
const publicFile = (f) => ({
  id: f.id,
  originalName: f.originalName,
  mimeType: f.mimeType,
  size: f.size,
  createdAt: f.createdAt,
  shareToken: f.shareToken,
  shareExpiresAt: f.shareExpiresAt,
});
router.use(requireAuth);
router.get("/", async (req, res, next) => {
  try {
    const files = await File.find({ owner: req.user.id }).sort({
      createdAt: -1,
    });
    res.json({ files: files.map(publicFile) });
  } catch (e) {
    next(e);
  }
});
router.post(
  "/upload",
  (req, res, next) =>
    upload.single("file")(req, res, (err) => {
      if (err)
        return res
          .status(err.code === "LIMIT_FILE_SIZE" ? 413 : 400)
          .json({
            message:
              err.code === "LIMIT_FILE_SIZE"
                ? "File exceeds upload limit"
                : err.message,
          });
      next();
    }),
  async (req, res, next) => {
    try {
      if (!req.file)
        return res.status(400).json({ message: "Choose a file to upload" });
      const file = await File.create({
        owner: req.user.id,
        originalName: req.file.originalname,
        storedName: req.file.filename,
        mimeType: req.file.mimetype,
        size: req.file.size,
      });
      res.status(201).json({ file: publicFile(file) });
    } catch (e) {
      if (req.file) fs.unlink(req.file.path, () => {});
      next(e);
    }
  },
);
router.get("/:id/download", async (req, res, next) => {
  try {
    const file = await File.findOne({ _id: req.params.id, owner: req.user.id });
    if (!file) return res.status(404).json({ message: "File not found" });
    res.download(path.join(uploadDir, file.storedName), file.originalName);
  } catch (e) {
    next(e);
  }
});
router.post("/:id/share", async (req, res, next) => {
  try {
    const file = await File.findOne({ _id: req.params.id, owner: req.user.id });
    if (!file) return res.status(404).json({ message: "File not found" });
    const hours = Math.min(
      Math.max(Number(req.body.expiresInHours) || 24, 1),
      720,
    );
    file.shareToken = crypto.randomBytes(24).toString("hex");
    file.shareExpiresAt = new Date(Date.now() + hours * 3600000);
    await file.save();
    res.json({
      shareUrl: `${process.env.CLIENT_URL}/share/${file.shareToken}`,
      expiresAt: file.shareExpiresAt,
    });
  } catch (e) {
    next(e);
  }
});
router.delete("/:id/share", async (req, res, next) => {
  try {
    const file = await File.findOne({ _id: req.params.id, owner: req.user.id });
    if (!file) return res.status(404).json({ message: "File not found" });
    file.shareToken = undefined;
    file.shareExpiresAt = null;
    await file.save();
    res.json({ message: "Sharing disabled" });
  } catch (e) {
    next(e);
  }
});
router.delete("/:id", async (req, res, next) => {
  try {
    const file = await File.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.id,
    });
    if (!file) return res.status(404).json({ message: "File not found" });
    fs.unlink(path.join(uploadDir, file.storedName), () => {});
    res.json({ message: "File deleted" });
  } catch (e) {
    next(e);
  }
});
export default router;

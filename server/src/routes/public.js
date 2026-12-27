import { Router } from "express";
import path from "path";
import File from "../models/File.js";
const router = Router();
router.get("/share/:token", async (req, res, next) => {
  try {
    const file = await File.findOne({ shareToken: req.params.token });
    if (!file || !file.shareExpiresAt || file.shareExpiresAt < new Date())
      return res
        .status(404)
        .json({ message: "This share link is invalid or expired" });
    res.json({
      file: {
        originalName: file.originalName,
        size: file.size,
        mimeType: file.mimeType,
      },
    });
  } catch (e) {
    next(e);
  }
});
router.get("/share/:token/download", async (req, res, next) => {
  try {
    const file = await File.findOne({ shareToken: req.params.token });
    if (!file || !file.shareExpiresAt || file.shareExpiresAt < new Date())
      return res
        .status(404)
        .json({ message: "This share link is invalid or expired" });
    res.download(path.resolve("uploads", file.storedName), file.originalName);
  } catch (e) {
    next(e);
  }
});
export default router;

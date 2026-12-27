import "dotenv/config";
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import fileRoutes from "./routes/files.js";
import publicRoutes from "./routes/public.js";
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));
app.use(
  "/api/auth",
  rateLimit({ windowMs: 15 * 60 * 1000, limit: 30 }),
  authRoutes,
);
app.use("/api/files", fileRoutes);
app.use("/api/public", publicRoutes);
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use((err, _req, res, _next) => {
  console.error(err);
  if (err.name === "CastError")
    return res.status(400).json({ message: "Invalid resource id" });
  if (err.code === 11000)
    return res.status(409).json({ message: "Already exists" });
  res.status(500).json({ message: "Server error" });
});
const port = process.env.PORT || 5000;
connectDB()
  .then(() => app.listen(port, () => console.log(`API listening on ${port}`)))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

// Load .env variables first
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ─── MIDDLEWARE ─────────────────────────────────────────
app.use(cors()); // allow React frontend to call this API
app.use(express.json()); // parse incoming JSON request bodies

// ─── ROUTES ─────────────────────────────────────────────
app.use("/api/auth", authRoutes);

// ─── HEALTH CHECK ───────────────────────────────────────
app.get("/", (req, res) => {
  res.json({ message: "✅ Discipline Tracker API is running!" });
});

// ─── START SERVER ───────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

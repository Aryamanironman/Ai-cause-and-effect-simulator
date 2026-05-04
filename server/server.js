import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { generateSimulation } from "./groq.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({ status: "What If Engine API is running 🚀" });
});

// Main simulation endpoint
app.post("/simulate", async (req, res) => {
  const { input } = req.body;

  if (!input || typeof input !== "string" || input.trim().length === 0) {
    return res.status(400).json({ error: "Input is required" });
  }

  if (input.trim().length > 300) {
    return res.status(400).json({ error: "Input too long (max 300 chars)" });
  }

  try {
    const simulation = await generateSimulation(input.trim());
    res.json(simulation);
  } catch (err) {
    console.error("Simulation error:", err.message);
    res.status(500).json({
      error: "Failed to generate simulation. Please check your GROQ_API_KEY or try again.",
      details: err.message,
    });
  }
});

// Serve static assets from client/dist in production
const clientPath = path.join(__dirname, "../client/dist");
app.use(express.static(clientPath));

// Fallback for SPA (send index.html for unknown routes)
app.get("*", (req, res) => {
  res.sendFile(path.join(clientPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`✅ What If Engine server running on http://localhost:${PORT}`);
});

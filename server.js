import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 5000;

// OpenAI setup
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.use(express.json());
app.use(express.static(path.join(__dirname, "dist"))); // ✅ serve frontend build

// moods
const prompts = {
  heartbreak: "You are empathetic, gentle, and supportive.",
  alone: "You are a warm and friendly companion.",
  motivational: "You are energetic and inspiring.",
  friendly: "You are casual and cheerful like a best friend."
};

// API route
app.post("/api/chat", async (req, res) => {
  const { mood, message } = req.body;
  if (!mood || !message) return res.status(400).json({ error: "Missing fields" });

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: prompts[mood] || prompts.friendly },
        { role: "user", content: message }
      ]
    });

    res.json({ reply: response.choices[0].message.content });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI Error" });
  }
});

// fallback for React Router
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html")); // ✅ load dist
});

app.listen(PORT, () => console.log(`🚀 App running at http://localhost:${PORT}`));

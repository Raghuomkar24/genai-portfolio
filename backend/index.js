// backend/index.js
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(bodyParser.json());
app.use(cors());

// ✅ Use GEMINI_API_KEY instead of OPENAI_API_KEY
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/generate", async (req, res) => {
  try {
    const { skills, domain, goals } = req.body;

    const prompt = `Generate 5 creative and realistic project ideas for someone with:
    Skills: ${skills}
    Domain: ${domain}
    Goals: ${goals}
    Output as a numbered list.`;

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);

    const ideasText = result.response.text();
    const ideasList = ideasText
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line);

    res.json({ ideas: ideasList });

  } catch (error) {
    console.error("Error generating project ideas:", error);

    // Return more detailed error info for debugging
    res.status(500).json({
      error: "Failed to generate ideas",
      details: error?.message || error
    });
  }
});

app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});

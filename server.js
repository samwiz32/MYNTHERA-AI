
const express = require("express");
const { GoogleGenAI } = require("@google/genai");

const app = express();

app.use(express.json({ limit: "20kb" }));
app.use(express.static(__dirname));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, character } = req.body;

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 4000
    ) {
      return res.status(400).json({
        error: "Please enter a valid message."
      });
    }

    const name =
      typeof character === "string"
        ? character.slice(0, 40)
        : "MYNTHERA Assistant";

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `You are ${name}, an AI companion in MYNTHERA AI.
Be friendly, intelligent and natural.
Respond helpfully to this message:

${message.trim()}`
    });

    res.json({
      reply: response.text
    });

  } catch (error) {
    console.error("AI error:", error.message);

    res.status(500).json({
      error: "MYNTHERA could not respond. Please try again."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`MYNTHERA AI running on port ${PORT}`);
});
      

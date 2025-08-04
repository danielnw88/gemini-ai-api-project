// index.js (Express Backend for Text Summarizer API)
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();
const app = express();
const port = 3000;
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_STUDIO_API_KEY);

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.post('/summarize', async (req, res) => {
  try {
    const { prompt } = req.body;
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const finalPrompt = `Summarize this text in 2-3 sentences:\n\n${prompt}`;
    const result = await model.generateContent(finalPrompt);
    const response = await result.response;
    const text = response.text();

    res.json({ summary: text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to summarize text.' });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

// public/index.html
// Simple UI Form Submit

/*
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Gemini Text Summarizer</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 50px; }
    textarea { width: 100%; height: 150px; }
    button { padding: 10px 20px; margin-top: 10px; }
    #result { margin-top: 20px; padding: 10px; border: 1px solid #ddd; }
  </style>
</head>
<body>
  <h1>Gemini AI Text Summarizer</h1>
  <textarea id="inputText" placeholder="Paste your text here..."></textarea><br>
  <button onclick="summarizeText()">Summarize</button>
  <div id="result"></div>

  <script>
    async function summarizeText() {
      const prompt = document.getElementById('inputText').value;
      const response = await fetch('/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });

      const data = await response.json();
      if (data.summary) {
        document.getElementById('result').innerText = data.summary;
      } else {
        document.getElementById('result').innerText = 'Failed to summarize.';
      }
    }
  </script>
</body>
</html>
*/

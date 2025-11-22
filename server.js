import express from "express";
import bodyParser from "body-parser";
import fetch from "node-fetch";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(bodyParser.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(__dirname)); // serves index.html, app.js, etc.

const OPENAI_API_KEY = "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";

app.post("/ask", async (req, res) => {
    const { question } = req.body;

    try {
        const result = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [
                    {
                        role: "system",
                        content: "You are an English language expert. Explain clearly and simply."
                    },
                    {
                        role: "user",
                        content: question
                    }
                ]
            })
        });

        const json = await result.json();
        const answer = json.choices?.[0]?.message?.content || "No answer.";

        res.json({ answer });

    } catch (err) {
        console.error(err);
        res.status(500).json({ answer: "Server error." });
    }
});

// Start server
app.listen(3000, () => {
    console.log("AskEnglish.ai running on http://localhost:3000");
});

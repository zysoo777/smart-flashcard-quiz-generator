require("dotenv").config();

const express = require("express");
const cors = require("cors");
const Anthropic = require("@anthropic-ai/sdk");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

function isLongText(text) {
  return text.length > 1500;
}

function extractTextFromResponse(message) {
  return message.content.map((block) => block.text || "").join("").trim();
}

// POST /api/generate
// Generate a summary, flashcards, and quiz items from study notes
app.post("/api/generate", async (req, res) => {
  const { notes, subject } = req.body;

  if (!notes || !subject) {
    return res.status(400).json({ error: "notes and subject are required" });
  }

  try {
    let finalSummary = "";
    let finalFlashcards = [];
    let finalQuiz = [];

    if (isLongText(notes)) {
      // Step 1: Summarize long notes first to reduce cost and improve reliability
      const summaryMessage = await client.messages.create({
        model: "claude-sonnet-4-0",
        max_tokens: 300,
        messages: [
          {
            role: "user",
            content: `You are a study assistant.

Summarize the following notes on "${subject}" in 5 to 7 clear sentences.
Focus on the most important ideas only.
Return plain text only.

Notes:
${notes}`,
          },
        ],
      });

      finalSummary = extractTextFromResponse(summaryMessage);

      // Step 2: Use the summary to generate flashcards and quiz items
      const studyMessage = await client.messages.create({
        model: "claude-sonnet-4-0",
        max_tokens: 700,
        messages: [
          {
            role: "user",
            content: `You are a study assistant. Based on the summary below, return ONLY valid JSON with no markdown and no backticks in this exact format:

{
  "flashcards": [
    { "front": "Question or term", "back": "Answer or definition" }
  ],
  "quiz": [
    {
      "question": "Quiz question",
      "options": ["A) option", "B) option", "C) option", "D) option"],
      "answer": 0
    }
  ]
}

Generate exactly 6 flashcards and 5 quiz questions.
The "answer" field must be the 0-based index of the correct option.

Summary:
${finalSummary}`,
          },
        ],
      });

      const studyText = extractTextFromResponse(studyMessage);
      const parsedStudy = JSON.parse(studyText);

      finalFlashcards = parsedStudy.flashcards || [];
      finalQuiz = parsedStudy.quiz || [];
    } else {
      // For shorter notes, generate everything in a single request
      const message = await client.messages.create({
        model: "claude-sonnet-4-0",
        max_tokens: 1000,
        messages: [
          {
            role: "user",
            content: `You are a study assistant. Given the following notes on "${subject}", generate study materials.

Return ONLY valid JSON with no markdown and no backticks in this exact format:
{
  "summary": "2-3 sentence summary of the key concepts",
  "flashcards": [
    { "front": "Question or term", "back": "Answer or definition" }
  ],
  "quiz": [
    {
      "question": "Quiz question",
      "options": ["A) option", "B) option", "C) option", "D) option"],
      "answer": 0
    }
  ]
}

Generate exactly 6 flashcards and 5 quiz questions.
The "answer" field must be the 0-based index of the correct option.

Notes:
${notes}`,
          },
        ],
      });

      const text = extractTextFromResponse(message);
      const parsed = JSON.parse(text);

      finalSummary = parsed.summary || "";
      finalFlashcards = parsed.flashcards || [];
      finalQuiz = parsed.quiz || [];
    }

    // Save the generated session to the database
    const stmt = db.prepare(`
      INSERT INTO sessions (subject, notes_preview, summary, flashcards, quiz, created_at)
      VALUES (?, ?, ?, ?, ?, datetime('now', 'localtime'))
    `);

    const info = stmt.run(
      subject,
      notes.slice(0, 200),
      finalSummary,
      JSON.stringify(finalFlashcards),
      JSON.stringify(finalQuiz)
    );

    res.json({
      id: info.lastInsertRowid,
      summary: finalSummary,
      flashcards: finalFlashcards,
      quiz: finalQuiz,
    });
  } catch (err) {
    console.error("Generation error:", err);
    res.status(500).json({
      error: "Failed to generate study materials",
      detail: err.message,
    });
  }
});

// GET /api/sessions
// Return all saved study sessions
app.get("/api/sessions", (req, res) => {
  const rows = db
    .prepare(
      `SELECT id, subject, notes_preview, summary, created_at FROM sessions ORDER BY created_at DESC`
    )
    .all();

  res.json(rows);
});

// GET /api/sessions/:id
// Return the full details for one study session
app.get("/api/sessions/:id", (req, res) => {
  const row = db
    .prepare(`SELECT * FROM sessions WHERE id = ?`)
    .get(req.params.id);

  if (!row) {
    return res.status(404).json({ error: "Not found" });
  }

  row.flashcards = JSON.parse(row.flashcards);
  row.quiz = JSON.parse(row.quiz);

  res.json(row);
});

// DELETE /api/sessions/:id
// Delete a saved study session
app.delete("/api/sessions/:id", (req, res) => {
  db.prepare(`DELETE FROM sessions WHERE id = ?`).run(req.params.id);
  res.json({ ok: true });
});

// POST /api/sessions/:id/score
// Save the latest quiz score for a study session
app.post("/api/sessions/:id/score", (req, res) => {
  const { correct, total } = req.body;

  db.prepare(
    `UPDATE sessions SET last_score = ?, last_total = ? WHERE id = ?`
  ).run(correct, total, req.params.id);

  res.json({ ok: true });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
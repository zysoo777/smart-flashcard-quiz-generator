const Database = require("better-sqlite3");
const path = require("path");

const db = new Database(path.join(__dirname, "flashcards.db"));

// Initialize the sessions table
db.exec(`
  CREATE TABLE IF NOT EXISTS sessions (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    subject      TEXT NOT NULL,
    notes_preview TEXT,
    summary      TEXT,
    flashcards   TEXT,   -- JSON string
    quiz         TEXT,   -- JSON string
    last_score   INTEGER DEFAULT 0,
    last_total   INTEGER DEFAULT 0,
    created_at   TEXT
  )
`);

module.exports = db;

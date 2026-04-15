import { useState } from "react";
import Generator from "./components/Generator";
import Flashcards from "./components/Flashcards";
import Quiz from "./components/Quiz";
import History from "./components/History";
import "./App.css";

export default function App() {
  const [tab, setTab] = useState("generate");
  const [session, setSession] = useState(null); // { id, summary, flashcards, quiz, subject }
  const [refreshHistory, setRefreshHistory] = useState(0);

  function handleGenerated(data) {
    setSession(data);
    setRefreshHistory((n) => n + 1);
  }

  const tabs = [
    { key: "generate", label: "Generate" },
    { key: "flashcards", label: `Flashcards${session ? ` (${session.flashcards.length})` : ""}` },
    { key: "quiz", label: `Quiz${session ? ` (${session.quiz.length})` : ""}` },
    { key: "history", label: "History" },
  ];

  return (
    <div className="app">
      <header className="app-header">
        <h1>Flashcard & Quiz</h1>
        <p>Paste notes → get flashcards, quiz, and a summary</p>
      </header>

      <nav className="tabs">
        {tabs.map((t) => (
          <button
            key={t.key}
            className={`tab${tab === t.key ? " active" : ""}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main className="content">
        {tab === "generate" && (
          <Generator onGenerated={(data) => { handleGenerated(data); setTab("flashcards"); }} />
        )}
        {tab === "flashcards" && <Flashcards session={session} />}
        {tab === "quiz" && <Quiz session={session} />}
        {tab === "history" && <History key={refreshHistory} onLoad={(s) => { setSession(s); setTab("flashcards"); }} />}
      </main>
    </div>
  );
}

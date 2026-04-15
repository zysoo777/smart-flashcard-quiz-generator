import { useState } from "react";

const API = "http://localhost:3001";

const SUBJECTS = ["General", "Math", "Python", "Java", "CS Theory", "Biology", "History", "Physics", "Chemistry"];

export default function Generator({ onGenerated }) {
  const [notes, setNotes] = useState("");
  const [subject, setSubject] = useState("General");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [summary, setSummary] = useState("");

  async function handleGenerate() {
    if (!notes.trim()) { setError("Please enter your notes."); return; }
    setError("");
    setLoading(true);
    setSummary("");

    try {
      const res = await fetch(`${API}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes, subject }),
      });
      if (!res.ok) throw new Error((await res.json()).error);
      const data = await res.json();
      setSummary(data.summary);
      onGenerated(data);
    } catch (err) {
      setError("error: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="card">
        <div className="section-label">Study Notes</div>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Paste your notes, textbook content, or study text here..."
        />
        <div className="row">
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
          </select>
          <button className="btn btn-primary" onClick={handleGenerate} disabled={loading}>
            {loading ? <><span className="spinner" />Generating...</> : "Generate Study Materials"}
          </button>
        </div>
        {error && <p style={{ color: "var(--danger)", fontSize: 13, marginTop: 10 }}>{error}</p>}
      </div>

      {summary && (
        <div className="card">
          <div className="section-label">Summary</div>
          <p style={{ fontSize: 14, lineHeight: 1.75, color: "var(--text)" }}>{summary}</p>
          <div className="row">
            <button className="btn btn-sm" onClick={() => onGenerated({ summary })}>View Flashcards →</button>
          </div>
        </div>
      )}
    </div>
  );
}

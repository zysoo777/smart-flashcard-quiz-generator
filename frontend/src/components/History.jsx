import { useState, useEffect } from "react";

const API = "http://localhost:3001";

export default function History({ onLoad }) {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/api/sessions`)
      .then((r) => r.json())
      .then((data) => setSessions(data))
      .catch(() => setSessions([]))
      .finally(() => setLoading(false));
  }, []);

  async function loadSession(id) {
    const res = await fetch(`${API}/api/sessions/${id}`);
    const data = await res.json();
    onLoad(data);
  }

  async function deleteSession(id) {
    if (!window.confirm("Delete this item?")) return;
    await fetch(`${API}/api/sessions/${id}`, { method: "DELETE" });
    setSessions((prev) => prev.filter((s) => s.id !== id));
  }

  if (loading) return <div className="loading"><span className="spinner" />Loading...</div>;
  if (!sessions.length) return <div className="empty">No saved study sessions.</div>;

  return (
    <div className="card" style={{ padding: 0 }}>
      {sessions.map((s, i) => (
        <div
          key={s.id}
          style={{
            padding: "1rem 1.5rem",
            borderBottom: i < sessions.length - 1 ? "1px solid var(--border)" : "none",
            display: "flex",
            gap: 16,
            alignItems: "flex-start",
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <span className="badge">{s.subject}</span>
              <span style={{ fontSize: 12, color: "var(--hint)" }}>
                {new Date(s.created_at).toLocaleDateString("ko-KR")}
              </span>
              {s.last_total > 0 && (
                <span style={{ fontSize: 12, color: "var(--muted)" }}>
                  Quiz {s.last_score}/{s.last_total}
                </span>
              )}
            </div>
            <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.5 }}>
              {s.notes_preview}
            </p>
            {s.summary && (
              <p style={{ fontSize: 12, color: "var(--hint)", marginTop: 4, lineHeight: 1.5 }}>
                {s.summary}
              </p>
            )}
          </div>
          <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
            <button className="btn btn-sm" onClick={() => loadSession(s.id)}>
              Load
            </button>
            <button className="btn btn-sm btn-danger" onClick={() => deleteSession(s.id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

import { useState, useEffect } from "react";

const API = "http://localhost:3001";

export default function Quiz({ session }) {
  const [answers, setAnswers] = useState({}); // { questionIdx: chosenIdx }
  const [score, setScore] = useState(null);

  useEffect(() => {
    setAnswers({});
    setScore(null);
  }, [session]);

  if (!session || !session.quiz?.length) {
    return <div className="empty">Enter your notes in the Generate tab to create a quiz.</div>;
  }

  function choose(qi, oi) {
    if (answers[qi] !== undefined) return; // Already answered
    setAnswers((prev) => ({ ...prev, [qi]: oi }));
  }

  function submitScore() {
    const correct = session.quiz.filter((q, i) => answers[i] === q.answer).length;
    const total = session.quiz.length;
    setScore({ correct, total });

    if (session.id) {
      fetch(`${API}/api/sessions/${session.id}/score`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correct, total }),
      }).catch(() => {});
    }
  }

  const answered = Object.keys(answers).length;
  const total = session.quiz.length;
  const allDone = answered === total;

  return (
    <div>
      <div className="metrics">
        <div className="metric">
          <div className="metric-label">Total Questions</div>
          <div className="metric-val">{total}</div>
        </div>
        <div className="metric">
          <div className="metric-label">Answered Questions</div>
          <div className="metric-val">{answered}</div>
        </div>
        {score && (
          <div className="metric">
            <div className="metric-label">Score</div>
            <div className="metric-val" style={{ color: score.correct === total ? "var(--success)" : "var(--text)" }}>
              {score.correct}/{total}
            </div>
          </div>
        )}
      </div>

      {score && (
        <div className="card" style={{ marginBottom: "1.5rem", background: score.correct === total ? "var(--success-light)" : "var(--surface)" }}>
          <p style={{ fontSize: 15, fontWeight: 500 }}>
            {score.correct === total
              ? "🎉 Perfect! You got them all right."
              : `${score.correct}/${total} correct. Review the incorrect questions.`}
          </p>
        </div>
      )}

      {session.quiz.map((q, qi) => {
        const chosen = answers[qi];
        const revealed = chosen !== undefined;

        return (
          <div key={qi} className="card" style={{ marginBottom: "1rem" }}>
            <p style={{ fontWeight: 500, fontSize: 14, marginBottom: 14 }}>
              <span style={{ color: "var(--hint)", marginRight: 8 }}>{qi + 1}.</span>
              {q.question}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {q.options.map((opt, oi) => {
                let bg = "var(--bg)";
                let border = "1px solid var(--border)";
                let color = "var(--text)";

                if (revealed) {
                  if (oi === q.answer) {
                    bg = "var(--success-light)";
                    border = "1px solid var(--success)";
                    color = "var(--success)";
                  } else if (oi === chosen && chosen !== q.answer) {
                    bg = "var(--danger-light)";
                    border = "1px solid var(--danger)";
                    color = "var(--danger)";
                  }
                }

                return (
                  <button
                    key={oi}
                    onClick={() => choose(qi, oi)}
                    disabled={revealed}
                    style={{
                      padding: "10px 14px",
                      textAlign: "left",
                      fontSize: 13,
                      fontFamily: "inherit",
                      borderRadius: 6,
                      cursor: revealed ? "default" : "pointer",
                      background: bg,
                      border,
                      color,
                      transition: "all 0.15s",
                    }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {allDone && !score && (
        <div style={{ textAlign: "center", marginTop: "1rem" }}>
          <button className="btn btn-primary" onClick={submitScore}>
            Check Score
          </button>
        </div>
      )}
    </div>
  );
}

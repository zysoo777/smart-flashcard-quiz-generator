import { useState } from "react";
import "./Flashcards.css";

export default function Flashcards({ session }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState({});

  if (!session || !session.flashcards?.length) {
    return <div className="empty">Enter your notes in the Generate tab to create flashcards.</div>;
  }

  const cards = session.flashcards;
  const total = cards.length;
  const current = cards[index];
  const knownCount = Object.values(known).filter(Boolean).length;
  const unknownCount = Object.values(known).filter((v) => !v).length;

  function goNext() {
    setFlipped(false);
    setTimeout(() => setIndex((i) => Math.min(i + 1, total - 1)), 150);
  }

  function goPrev() {
    setFlipped(false);
    setTimeout(() => setIndex((i) => Math.max(i - 1, 0)), 150);
  }

  function flip() {
    setFlipped((f) => !f);
  }

  function markKnown(val) {
    setKnown((prev) => ({ ...prev, [index]: val }));
    if (index < total - 1) goNext();
  }

  function restart() {
    setIndex(0);
    setFlipped(false);
    setKnown({});
  }

  const allDone = Object.keys(known).length === total;

  return (
    <div className="fc-wrapper">

      {/* Progress bar */}
      <div className="fc-progress-row">
        <span className="fc-counter">{index + 1} / {total}</span>
        <div className="fc-progress-bar">
          <div className="fc-progress-fill" style={{ width: `${((index + 1) / total) * 100}%` }} />
        </div>
        {session.subject && <span className="badge">{session.subject}</span>}
      </div>

      {/* Tally */}
      <div className="fc-tally">
        <span className="tally-known">✓ Known {knownCount}</span>
        <span className="tally-unknown">✗ Unknown {unknownCount}</span>
      </div>

      {/* Card */}
      <div className="fc-scene" onClick={flip}>
        <div className={`fc-card-big${flipped ? " flipped" : ""}`}>
          <div className="fc-face fc-face-front">
            <p className="fc-face-label">QUESTION</p>
            <p className="fc-face-text">{current.front}</p>
            <p className="fc-tap-hint">Click to flip</p>
          </div>
          <div className="fc-face fc-face-back">
            <p className="fc-face-label back-label">ANSWER</p>
            <p className="fc-face-text">{current.back}</p>
            <p className="fc-tap-hint back-hint">Click to go back</p>
          </div>
        </div>
      </div>

      {/* Know / Don't know buttons — visible after flip */}
      <div className={`fc-mark-row${flipped ? " visible" : ""}`}>
        <button className="btn-mark btn-unknown" onClick={() => markKnown(false)}>✗ Unknown</button>
        <button className="btn-mark btn-known" onClick={() => markKnown(true)}>✓ Known</button>
      </div>

      {/* Prev / Next */}
      <div className="fc-nav">
        <button className="btn-nav" onClick={goPrev} disabled={index === 0}>← Previous</button>
        {allDone && index === total - 1 ? (
          <button className="btn-nav btn-restart" onClick={restart}>↺ Restart</button>
        ) : (
          <button className="btn-nav" onClick={goNext} disabled={index === total - 1}>Next →</button>
        )}
      </div>

      {/* Dot indicators */}
      <div className="fc-dots">
        {cards.map((_, i) => (
          <button
            key={i}
            className={`fc-dot${i === index ? " active" : ""}${known[i] === true ? " dot-known" : ""}${known[i] === false ? " dot-unknown" : ""}`}
            onClick={() => { setFlipped(false); setIndex(i); }}
          />
        ))}
      </div>

    </div>
  );
}
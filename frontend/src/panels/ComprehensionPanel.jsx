import { useEffect, useState } from "react";
import Quiz from "../components/Quiz";
import RichText from "../components/RichText";
import { speakSequence, stop, toggleSpeed, useTTS } from "../tts";
import { useProgress } from "../progress";

// Comprensión oral (mode="listen") y lectura graduada (mode="read").
// item = { id, level, title, es, lines: [{ s?, de }], glossary?: [[de, es]], quiz }
// En «escuchar» la transcripción queda oculta hasta que la pidas.
const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

export default function ComprehensionPanel({ items, mode }) {
  const { getVal } = useProgress();
  const [level, setLevel] = useState(() => localStorage.getItem("comp:lvl:" + mode) || "A1");
  const [openId, setOpenId] = useState(null);
  useEffect(() => {
    try {
      localStorage.setItem("comp:lvl:" + mode, level);
    } catch {
      /* sin almacenamiento */
    }
  }, [level, mode]);

  const open = items.find((x) => x.id === openId);
  if (open)
    return (
      <Item
        it={open}
        mode={mode}
        onBack={() => {
          stop();
          setOpenId(null);
          document.querySelector(".content")?.scrollTo({ top: 0 });
        }}
      />
    );

  const score = (it) => {
    const done = it.quiz.filter((q) => getVal(q.id) !== null);
    if (done.length < it.quiz.length) return null;
    return done.filter((q) => parseInt(getVal(q.id), 10) === q.correctIndex).length;
  };
  return (
    <div className="xp-body">
      <div className="pill-tabs" role="tablist" aria-label="Nivel">
        {LEVELS.map((l) => (
          <button key={l} role="tab" aria-selected={l === level} className={"pill" + (l === level ? " active" : "")} onClick={() => setLevel(l)}>
            {l} <small>· {items.filter((x) => x.level === l).length}</small>
          </button>
        ))}
      </div>
      <div className="xp-list">
        {items
          .filter((x) => x.level === level)
          .map((it) => {
            const sc = score(it);
            return (
              <button key={it.id} className={"xp-card xp-card--" + mode} onClick={() => setOpenId(it.id)}>
                <span className="xp-card-top">
                  <span className="level-chip">{it.level}</span>
                  <span className="xp-card-kind">{mode === "listen" ? (it.lines.some((l) => l.s) ? "diálogo" : "monólogo") : "texto"}</span>
                </span>
                <span className="xp-card-title">{it.title}</span>
                <span className="xp-card-es">
                  {it.es} · {it.quiz.length} preguntas
                </span>
                {sc !== null && (
                  <span className="xp-card-done">
                    ✓ {sc}/{it.quiz.length} aciertos
                  </span>
                )}
              </button>
            );
          })}
      </div>
    </div>
  );
}

function Item({ it, mode, onBack }) {
  const { playing, cursor, speed, supported } = useTTS();
  const [showText, setShowText] = useState(mode === "read");
  const pid = "comp-" + it.id;
  const isOn = playing === pid;
  useEffect(() => () => stop(), []);
  const play = () => speakSequence(pid, it.lines.map((l) => ({ text: l.de })));
  const setRate = (r) => r !== speed && !isOn && toggleSpeed();

  return (
    <article className="xp-body comp-item">
      <button className="xp-back" onClick={onBack}>
        ← {mode === "listen" ? "Todas las escuchas" : "Todas las lecturas"}
      </button>
      <header className="xp-head">
        <span className="level-chip">{it.level}</span>
        <h2>{it.title}</h2>
        <span className="xp-card-es">{it.es}</span>
      </header>

      {supported && (
        <div className={"comp-player" + (mode === "read" ? " comp-player--read" : "")}>
          <button className={"comp-play" + (isOn ? " is-on" : "")} onClick={play} aria-label={isOn ? "Parar" : "Escuchar"}>
            {isOn ? "■" : "▶"}
          </button>
          <div className="comp-player-info">
            <b>{isOn ? "Escuchando…" : mode === "listen" ? "Escucha sin leer" : "Lee el texto"}</b>
            <span>
              {mode === "listen"
                ? "Escucha, responde a las preguntas y solo después mira la transcripción."
                : "Toca una palabra subrayada para ver su significado. También puedes escucharlo."}
            </span>
          </div>
          <div className="comp-rate" role="radiogroup" aria-label="Velocidad">
            {[
              ["slow", "Lento"],
              ["normal", "Natural"],
            ].map(([r, label]) => (
              <button key={r} role="radio" aria-checked={speed === r} className={speed === r ? "active" : ""} onClick={() => setRate(r)} disabled={isOn}>
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {showText ? (
        <div className={"comp-text" + (it.lines.some((l) => l.s) ? " is-dialogue" : "")}>
          {it.lines.map((l, i) => (
            <p key={i} className={"comp-line" + (isOn && cursor === i ? " is-now" : "")}>
              {l.s && <span className="comp-speaker">{l.s}</span>}
              <RichText html={l.de} de="de" />
            </p>
          ))}
        </div>
      ) : (
        <button className="comp-reveal" onClick={() => setShowText(true)}>
          Ver transcripción
        </button>
      )}

      {it.glossary?.length > 0 && showText && (
        <div className="table-wrap comp-gloss">
          <table className="ref-table">
            <thead>
              <tr>
                <th>Palabra</th>
                <th>Significado</th>
              </tr>
            </thead>
            <tbody>
              {it.glossary.map(([de, es]) => (
                <tr key={de}>
                  <td className="comp-gloss-de">{de}</td>
                  <td>{es}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="quizzes comp-quiz">
        <div className="quizzes-head">
          <span className="quizzes-title">Preguntas</span>
        </div>
        {it.quiz.map((q) => (
          <Quiz key={q.id} q={q} />
        ))}
      </div>
    </article>
  );
}

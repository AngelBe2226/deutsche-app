import { useEffect, useRef, useState } from "react";
import Lesson from "../components/Lesson";
import Quiz from "../components/Quiz";
import { useProgress } from "../progress";

// Panel de guía: temas con apuntes (Lesson) + ejercicios (Quiz), paginados
// con la misma tira de pestañas que los epígrafes. Lo usan Tiempos verbales,
// Taller de escritura y Pragmática y cultura.
// guide = { intro, tag?, topics: [{ id, title, level?, lesson: [...], quiz?: [...] }] }
export default function GuidePanel({ guide, storeKey }) {
  const { getVal } = useProgress();
  const topics = guide.topics;
  const lastKey = "guide:last:" + storeKey;
  const [active, setActive] = useState(() => {
    try {
      const v = localStorage.getItem(lastKey);
      return topics.some((t) => t.id === v) ? v : topics[0].id;
    } catch {
      return topics[0].id;
    }
  });
  const topRef = useRef(null);
  const first = useRef(true);
  useEffect(() => {
    try {
      localStorage.setItem(lastKey, active);
    } catch {
      /* sin almacenamiento */
    }
    if (first.current) first.current = false;
    else topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [active, lastKey]);

  const i = Math.max(0, topics.findIndex((t) => t.id === active));
  const cur = topics[i];
  const prev = topics[i - 1];
  const next = topics[i + 1];
  const state = (t) => {
    const qs = t.quiz || [];
    const n = qs.filter((q) => getVal(q.id) !== null).length;
    return qs.length && n === qs.length ? "done" : n ? "started" : "todo";
  };

  return (
    <div className="guide">
      {guide.intro && <p className="panel-intro" dangerouslySetInnerHTML={{ __html: guide.intro }} />}

      <div className="sec-pager" ref={topRef}>
        <nav className="sec-index" aria-label="Temas">
          <span className="sec-index-label">
            Tema {i + 1} de {topics.length}
          </span>
          <div className="sec-chips" role="tablist">
            {topics.map((t, k) => {
              const st = state(t);
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={t.id === cur.id}
                  className={"sec-chip is-" + st + (t.id === cur.id ? " active" : "")}
                  onClick={() => setActive(t.id)}
                >
                  <span className="sec-chip-idx">{k + 1}</span>
                  <span className="sec-chip-title">{t.title}</span>
                  {st === "done" && (
                    <span className="sec-chip-ok" aria-label="terminado">
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        <section className="section-card guide-card" key={cur.id}>
          <header className="section-head">
            <h3>
              <span className="sec-idx">{i + 1}</span>
              {cur.title}
            </h3>
            {cur.level && <span className="level-badge">{cur.level}</span>}
          </header>
          <Lesson lesson={cur.lesson} idx={`${storeKey}-${cur.id}`} tag={guide.tag || "apuntes"} highlight={false} />
          {cur.quiz?.length > 0 && (
            <div className="quizzes">
              <div className="quizzes-head">
                <span className="quizzes-title">Practica</span>
              </div>
              {cur.quiz.map((q) => (
                <Quiz key={q.id} q={q} />
              ))}
            </div>
          )}
        </section>

        <nav className="sec-nav" aria-label="Pasar de tema">
          {prev ? (
            <button className="sec-nav-btn prev" onClick={() => setActive(prev.id)}>
              <span className="sec-nav-dir">← Anterior</span>
              <span className="sec-nav-title">{prev.title}</span>
            </button>
          ) : (
            <span />
          )}
          {next ? (
            <button className="sec-nav-btn next" onClick={() => setActive(next.id)}>
              <span className="sec-nav-dir">Siguiente →</span>
              <span className="sec-nav-title">{next.title}</span>
            </button>
          ) : (
            <span className="sec-nav-end">Fin</span>
          )}
        </nav>
      </div>
    </div>
  );
}

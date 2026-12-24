import { useState } from "react";
import { useTodayPlan, todayStr } from "../route";
import { goTo } from "../navigate";
import { openExamPart } from "../panels/ExamsPanel";
import { COUNTRIES, TOPICS, TRIVIA } from "../data/trivia";
import { Flag } from "../panels/TriviaPanel";
import RichText from "./RichText";
import SpeakButton from "./SpeakButton";
import { fmtPct } from "../format";

// Inicio: el plan de hoy en pequeño y la curiosidad del día.
export default function HomeToday({ index, dueCount }) {
  return (
    <div className="home-today">
      <TodayCard index={index} dueCount={dueCount} />
      <DailyFact />
    </div>
  );
}

function go(t) {
  if (t.kind === "review") goTo("review");
  else if (t.block) goTo(t.block, t.idx);
  else if (t.kind === "exam") {
    openExamPart(t.part);
    goTo("exams");
  } else if (t.panel) goTo(t.panel);
}

function TodayCard({ index, dueCount }) {
  const { placement, route, plan, states } = useTodayPlan(index, dueCount);

  if (!placement)
    return (
      <section className="bento-card tone-cream ht-card">
        <span className="mono-label">Tu ruta</span>
        <span className="bento-title">¿Cuál es tu nivel?</span>
        <span className="bento-sub">Haz la prueba de nivel (5–12 min) y tendrás una ruta a tu medida y un plan corto para cada día.</span>
        <button className="btn-pill ht-cta" onClick={() => goTo("placement")}>
          Hacer la prueba →
        </button>
      </section>
    );
  if (!plan || !route)
    return (
      <section className="bento-card tone-cream ht-card">
        <span className="mono-label">Tu plan de hoy</span>
        <span className="bento-sub">Preparando…</span>
      </section>
    );

  const done = states.filter((s) => s.done).length;
  const i = states.findIndex((s) => !s.done);
  const nextT = i >= 0 ? plan.tasks[i] : null;
  const left = plan.tasks.reduce((a, t, k) => a + (states[k]?.done ? 0 : t.min || 0), 0);
  const pct = route.total ? Math.round((route.done / route.total) * 100) : 0;
  const to = placement.level === "C1" ? "C2" : placement.target;

  return (
    <section className={"bento-card tone-cream ht-card" + (nextT ? "" : " is-complete")}>
      <div className="ht-top">
        <span className="mono-label">Tu plan de hoy · {plan.minutes} min</span>
        <span className="mono-label">
          {done}/{plan.tasks.length}
        </span>
      </div>
      <div className="rt-today-meter" aria-hidden="true">
        {plan.tasks.map((t, k) => (
          <span key={t.id} className={"rt-seg" + (states[k]?.done ? " is-done" : k === i ? " is-now" : "")}>
            <span style={{ transform: `scaleX(${states[k]?.done ? 1 : states[k]?.frac || 0})` }} />
          </span>
        ))}
      </div>
      {nextT ? (
        <button className="ht-next" onClick={() => go(nextT)}>
          <span className="rt-task-kind">
            Ahora · {nextT.label} · ≈ {nextT.min} min
          </span>
          <span className="bento-title">{nextT.title}</span>
          <span className="bento-sub">
            {nextT.why} · quedan ≈ {left} min
          </span>
        </button>
      ) : (
        <span className="bento-title rt-complete">{plan.tasks.length ? "Plan de hoy hecho." : "Hoy no hay nada pendiente."}</span>
      )}
      <button className="link-btn ht-route" onClick={() => goTo("route")}>
        Tu ruta {placement.level || "A0"} → {to} · {fmtPct(pct)} · ver el plan completo →
      </button>
    </section>
  );
}

function DailyFact() {
  const n = Math.floor(new Date(todayStr() + "T12:00:00").getTime() / 86400000);
  const card = TRIVIA[(n * 7) % TRIVIA.length];
  const [open, setOpen] = useState(false);
  return (
    <section className={"bento-card tone-cream ht-fact is-" + card.country}>
      <span className="tv-tag small">
        <Flag country={card.country} size={13} />
        Curiosidad del día · {COUNTRIES[card.country].label} · {TOPICS[card.topic].label}
      </span>
      <span className="ht-fact-q">{card.q}</span>
      {open ? (
        <>
          <span className="tv-mini-a">{card.options[card.answer]}</span>
          <RichText as="p" className="tv-mini-fact" html={card.fact} de="mixed" />
          <div className="tv-phrase small">
            <SpeakButton id={`htf-${card.id}`} text={card.de} label="Escuchar la frase" />
            <span className="tv-phrase-txt">
              <span className="tv-de" lang="de">
                {card.de}
              </span>
              <span className="tv-es">{card.es}</span>
            </span>
          </div>
          <button className="link-btn" onClick={() => goTo("trivia")}>
            Más curiosidades →
          </button>
        </>
      ) : (
        <button className="tv-discover" onClick={() => setOpen(true)}>
          <span aria-hidden="true">?</span> Ver la respuesta
        </button>
      )}
    </section>
  );
}

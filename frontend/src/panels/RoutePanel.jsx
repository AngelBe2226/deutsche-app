import { useState } from "react";
import { PLAN_MINUTES, K_PLACEMENT, useTodayPlan } from "../route";
import { BANDS, BAND_INFO } from "../data/placement";
import { useProgress } from "../progress";
import { goTo } from "../navigate";
import { openExamPart } from "./ExamsPanel";
import { fmtPct } from "../format";

// Tu ruta y el plan de hoy (route.js). Sin prueba de nivel, primero se pide
// el nivel; después: el plan del día arriba y la ruta completa debajo.
const KIND_ICON = { review: "↻", reinforce: "!", advance: "→", exam: "◎" };

function goTask(t) {
  if (t.kind === "review") goTo("review");
  else if (t.block) goTo(t.block, t.idx);
  else if (t.kind === "exam") {
    openExamPart(t.part);
    goTo("exams");
  } else if (t.panel) goTo(t.panel);
}

export default function RoutePanel({ index = [], dueCount = 0 }) {
  const { placement, route, plan, states, toggle, setMinutes } = useTodayPlan(index, dueCount);
  if (!placement) return <Gate />;
  if (!route || !plan) return <p className="rt-loading">Preparando tu ruta…</p>;
  return (
    <div className="rt">
      <Today plan={plan} states={states} toggle={toggle} setMinutes={setMinutes} />
      <RouteMap route={route} placement={placement} />
    </div>
  );
}

// ---------- Sin nivel ----------

function Gate() {
  const { setVal } = useProgress();
  const choose = (level) => {
    const target = level ? BANDS[Math.min(BANDS.indexOf(level) + 1, BANDS.length - 1)] : "A1";
    setVal(K_PLACEMENT, JSON.stringify({ level, target, bands: {}, miss: [], at: new Date().toISOString(), how: "manual" }));
  };
  return (
    <div className="rt">
      <section className="pl-intro rt-gate">
        <h2 className="pl-h">Primero, tu nivel</h2>
        <p>
          La ruta se traza a partir de tu nivel y de lo que fallas. La prueba tarda de 5 a 12 minutos y señala los epígrafes
          que conviene reforzar.
        </p>
        <div className="pl-actions">
          <button className="btn-pill" onClick={() => goTo("placement")}>
            Hacer la prueba de nivel →
          </button>
        </div>
        <div className="pl-manual">
          <span className="mono-label">O elige tu nivel directamente</span>
          <div className="chip-row">
            <button className="chip-btn" onClick={() => choose(null)}>
              Empiezo de cero
            </button>
            {BANDS.map((b) => (
              <button key={b} className="chip-btn" onClick={() => choose(b)}>
                {b}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ---------- Plan de hoy ----------

function Today({ plan, states, toggle, setMinutes }) {
  const done = states.filter((s) => s.done).length;
  const total = plan.tasks.length;
  const minutes = plan.tasks.reduce((a, t) => a + (t.min || 0), 0);
  const left = plan.tasks.reduce((a, t, i) => a + (states[i]?.done ? 0 : t.min || 0), 0);
  const dateLabel = new Date(plan.date + "T12:00:00").toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
  const complete = total > 0 && done === total;
  const firstOpen = states.findIndex((s) => !s.done);

  return (
    <section className={"rt-today" + (complete ? " is-complete" : "")} aria-labelledby="rt-today-h">
      <header className="rt-today-head">
        <div>
          <span className="mono-label">Hoy · {dateLabel}</span>
          <h2 id="rt-today-h" className="pl-h">
            Tu plan de hoy
          </h2>
        </div>
        <div className="rt-minutes" role="group" aria-label="Tiempo disponible">
          <span className="mono-label">Tengo</span>
          {PLAN_MINUTES.map((m) => (
            <button key={m} className={"chip-btn" + (plan.minutes === m ? " on" : "")} aria-pressed={plan.minutes === m} onClick={() => setMinutes(m)}>
              {m} min
            </button>
          ))}
        </div>
      </header>

      <div className="rt-today-meter" aria-hidden="true">
        {plan.tasks.map((t, i) => (
          <span key={t.id} className={"rt-seg" + (states[i]?.done ? " is-done" : i === firstOpen ? " is-now" : "")}>
            <span style={{ transform: `scaleX(${states[i]?.done ? 1 : states[i]?.frac || 0})` }} />
          </span>
        ))}
      </div>

      {total === 0 ? (
        <p className="pl-note">Hoy no hay nada pendiente: no tienes repasos y tu ruta está al día.</p>
      ) : (
        <ol className="rt-tasks">
          {plan.tasks.map((t, i) => {
            const st = states[i] || {};
            return (
              <li key={t.id} className={"rt-task is-" + t.kind + (st.done ? " is-done" : "") + (i === firstOpen ? " is-now" : "")}>
                <button
                  className="rt-check"
                  role="checkbox"
                  aria-checked={!!st.done}
                  disabled={st.auto}
                  title={st.auto ? "Se ha marcado sola" : st.done ? "Desmarcar" : "Marcar como hecha"}
                  onClick={() => toggle(t.id)}
                >
                  {st.done ? (
                    <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
                      <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    <span aria-hidden="true">{KIND_ICON[t.kind] || ""}</span>
                  )}
                </button>
                <div className="rt-task-body">
                  <span className="rt-task-kind">
                    {t.label} · ≈ {t.min} min
                  </span>
                  <span className="rt-task-title">{t.title}</span>
                  <span className="rt-task-why">
                    {t.why}
                    {t.kind === "review" && !st.done && ` · llevas ${Math.round((st.frac || 0) * t.n)} de ${t.n}`}
                    {st.item && st.item.answered > 0 && !st.done && ` · ${st.item.answered}/${st.item.total} ejercicios`}
                    {st.item?.status === "weak" && " · repítelo hasta pasar del 60 %"}
                  </span>
                </div>
                <button className="rt-go" onClick={() => goTask(t)}>
                  {st.done ? "Volver" : i === firstOpen ? "Empezar" : "Ir"} →
                </button>
              </li>
            );
          })}
        </ol>
      )}

      <footer className="rt-today-foot">
        {complete ? (
          <span className="rt-complete">Plan de hoy hecho. Mañana tendrás uno nuevo.</span>
        ) : (
          <span>
            {done} de {total} hechas · quedan ≈ {left} de {minutes} min
          </span>
        )}
        <span className="pl-note">El repaso, los epígrafes y el simulacro se marcan solos al terminarlos.</span>
      </footer>
    </section>
  );
}

// ---------- La ruta completa ----------

function RouteMap({ route, placement }) {
  const pct = route.total ? Math.round((route.done / route.total) * 100) : 0;
  const from = placement.level || "A0";
  const to = placement.level === "C1" ? "C2" : placement.target;
  return (
    <section className="rt-map" aria-labelledby="rt-map-h">
      <header className="rt-map-head">
        <div>
          <span className="mono-label">{placement.how === "manual" ? "Nivel elegido" : "Según tu prueba"}</span>
          <h2 id="rt-map-h" className="pl-h">
            Tu ruta: {from} <span className="rt-arrow">→</span> {to}
          </h2>
          <p className="pl-note">{BAND_INFO[to]?.can || "Pule registro, matiz y textos auténticos."}</p>
        </div>
        <div className="rt-map-pct">
          <span className="rt-map-n">{fmtPct(pct)}</span>
          <span className="mono-label">
            {route.done} de {route.total} epígrafes
          </span>
        </div>
      </header>
      <div className="rt-legs">
        {route.groups.map((g) => {
          const d = g.items.filter((it) => it.status === "done").length;
          return (
            <span key={g.id} className={"rt-leg is-" + g.id} style={{ flexGrow: g.items.length }} title={`${g.label}: ${d} de ${g.items.length}`}>
              <span className="rt-leg-fill" style={{ width: `${(d / g.items.length) * 100}%` }} />
              <span className="rt-leg-name">{g.label}</span>
            </span>
          );
        })}
      </div>
      {route.groups.map((g) => (
        <Group key={g.id} g={g} next={route.next} />
      ))}
      <div className="pl-actions">
        <button className="link-btn" onClick={() => goTo("placement")}>
          Repetir la prueba o cambiar el nivel
        </button>
      </div>
    </section>
  );
}

const SHOW = 6;
const STATUS = { done: "hecho", started: "empezado", todo: "pendiente", weak: "a reforzar" };

function Group({ g, next }) {
  const [open, setOpen] = useState(false);
  const done = g.items.filter((it) => it.status === "done").length;
  const pending = g.items.filter((it) => it.status !== "done");
  const list = open ? g.items : pending.slice(0, SHOW);
  return (
    <div className={"rt-group is-" + g.id}>
      <div className="rt-group-head">
        <h3>{g.id === "reinforce" ? "Refuerzo" : `Nivel ${g.label}`}</h3>
        <span className="pl-note">{g.sub}</span>
        <span className="rt-group-n">
          {done}/{g.items.length}
        </span>
      </div>
      {list.length === 0 && !open ? (
        <p className="pl-note">Todo hecho en este tramo.</p>
      ) : (
        <ol className="rt-items">
          {list.map((it) => {
            const here = next && it.idx === next.idx;
            return (
              <li key={it.idx}>
                <button className={"rt-item is-" + it.status + (here ? " is-here" : "")} onClick={() => goTo(it.block, it.idx)}>
                  <span className="rt-mark" aria-label={STATUS[it.status]} title={STATUS[it.status]}>
                    {it.status === "done" && (
                      <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true">
                        <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  <span className="rt-item-idx">{it.idx}</span>
                  <span className="rt-item-t">
                    <span className="rt-item-title">{it.title}</span>
                    <span className="rt-item-sub">
                      {it.why || it.blockTitle}
                      {it.answered > 0 && ` · ${fmtPct(Math.round(it.acc * 100))} de aciertos`}
                    </span>
                  </span>
                  {here && <span className="rt-here">Estás aquí</span>}
                  <span className="chip">{it.level}</span>
                </button>
              </li>
            );
          })}
        </ol>
      )}
      {(pending.length > SHOW || done > 0) && (
        <button className="link-btn rt-more" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? "Ver solo lo pendiente" : `Ver los ${g.items.length} epígrafes`}
        </button>
      )}
    </div>
  );
}

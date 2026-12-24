import { useEffect, useRef, useState } from "react";
import { EXAMS, EXAM_LEVELS, examsOf, KIND_LABEL, clozeFilled, isAuto, itemSpeech, partItems } from "../data/exams";
import { speakSequence, stop, useTTS } from "../tts";
import { useProgress } from "../progress";
import RichText from "../components/RichText";
import SpeakButton from "../components/SpeakButton";
import Recorder from "../components/Recorder";
import WriteCheck from "../components/WriteCheck";
import { fmtPct } from "../format";

// Simulacros de examen A2–C1. A diferencia de los quizzes del temario, aquí
// no se ve nada hasta pulsar «Corregir», como en un examen. Cada parte guarda
// su último resultado en exam:<id> ({c, t} o {done, self}).
const PASS = 60; // referencia orientativa de los certificados oficiales
const store = (k, v) => {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* sin almacenamiento */
  }
};
const parse = (s) => {
  try {
    return s ? JSON.parse(s) : null;
  } catch {
    return null;
  }
};
const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const toTop = () => document.querySelector(".content")?.scrollTo({ top: 0 });
const norm = (s) =>
  (s || "")
    .trim()
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/[.,;:!?"'«»]/g, "");

// Abrir una parte concreta al entrar (p. ej. desde el plan de hoy). Se consume una vez.
let pendingPart = null;
export function openExamPart(id) {
  pendingPart = id;
}

export default function ExamsPanel() {
  const { getVal } = useProgress();
  const [pending] = useState(() => pendingPart);
  useEffect(() => {
    pendingPart = null;
  }, []);
  const pendingExam = pending && EXAMS.find((e) => e.parts.some((p) => p.id === pending));
  const [level, setLevel] = useState(() => pendingExam?.level || localStorage.getItem("exam:lvl") || "B1");
  const [sets, setSets] = useState(() => {
    const o = {};
    for (const l of EXAM_LEVELS) o[l] = Number(localStorage.getItem("exam:set:" + l)) || 1;
    if (pendingExam) o[pendingExam.level] = pendingExam.set;
    return o;
  });
  const [partId, setPartId] = useState(pending);
  const models = examsOf(level);
  const exam = models.find((e) => e.set === sets[level]) || models[0] || EXAMS[0];
  const chooseSet = (n) => (setSets((o) => ({ ...o, [level]: n })), store("exam:set:" + level, String(n)));
  const result = (p) => parse(getVal("exam:" + p.id));

  useEffect(() => () => stop(), []);

  const pi = exam.parts.findIndex((p) => p.id === partId);
  if (pi >= 0) {
    const next = exam.parts[pi + 1];
    return (
      <Part
        key={partId}
        part={exam.parts[pi]}
        exam={exam}
        onBack={() => (stop(), setPartId(null), toTop())}
        onNext={next ? () => (stop(), setPartId(next.id), toTop()) : null}
      />
    );
  }

  const auto = exam.parts.filter(isAuto);
  const graded = auto.map(result).filter((r) => r && r.t);
  const avg = graded.length ? Math.round((graded.reduce((a, r) => a + r.c / r.t, 0) / graded.length) * 100) : null;
  const totalMin = exam.parts.reduce((a, p) => a + p.min, 0);

  return (
    <div className="xp-body">
      <div className="pill-tabs" role="tablist" aria-label="Nivel">
        {EXAM_LEVELS.map((l) => (
          <button
            key={l}
            role="tab"
            aria-selected={l === level}
            className={"pill" + (l === level ? " active" : "")}
            onClick={() => (setLevel(l), store("exam:lvl", l))}
          >
            {l}
          </button>
        ))}
      </div>
      {models.length > 1 && (
        <div className="pill-tabs pill-tabs--sm exam-sets" role="tablist" aria-label="Modelo de examen">
          {models.map((m) => {
            const done = m.parts.filter((p) => getVal("exam:" + p.id) != null).length;
            return (
              <button
                key={m.set}
                role="tab"
                aria-selected={m === exam}
                className={"pill" + (m === exam ? " active" : "")}
                onClick={() => chooseSet(m.set)}
              >
                Modelo {m.set}
                {done > 0 && <span className="exam-set-done">{done === m.parts.length ? "✓" : `${done}/${m.parts.length}`}</span>}
              </button>
            );
          })}
        </div>
      )}

      <div className="exam-summary">
        <div>
          <span className="mono-label">{exam.title}</span>
          <p>{exam.intro}</p>
          <p className="exam-summary-meta">
            {exam.parts.length} partes · unos {Math.round(totalMin / 5) * 5} minutos en total
          </p>
        </div>
        <div className={"exam-gauge" + (avg === null ? "" : avg >= PASS ? " is-pass" : " is-low")}>
          <b>{avg === null ? "—" : avg + " %"}</b>
          <span>
            {graded.length}/{auto.length} partes corregidas
          </span>
        </div>
      </div>
      <p className="panel-note">
        Puedes hacer las partes en orden y con cronómetro, como en el examen, o sueltas. Como referencia, en los
        certificados oficiales suele hacer falta en torno al <b>{fmtPct(PASS)}</b> en cada módulo. Los textos y tareas son
        originales: imitan el formato, no copian exámenes reales.
      </p>

      <div className="xp-list">
        {exam.parts.map((p, i) => {
          const r = result(p);
          return (
            <button key={p.id} className={"xp-card exam-card exam-card--" + p.kind} onClick={() => (setPartId(p.id), toTop())}>
              <span className="xp-card-top">
                <span className="exam-num">{i + 1}</span>
                <span className="xp-card-kind">{KIND_LABEL[p.kind]}</span>
                <span className="exam-min">{p.min} min</span>
              </span>
              <span className="xp-card-title">{p.label}</span>
              <span className="xp-card-es">{p.title}</span>
              {r && (
                <span className={"xp-card-done" + (r.t && (r.c / r.t) * 100 < PASS ? " is-low" : "")}>
                  {r.t ? `✓ ${r.c}/${r.t} · ${fmtPct(Math.round((r.c / r.t) * 100))}` : "✓ hecha" + (r.n ? ` · ${r.self}/${r.n} en la autoevaluación` : "")}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ---------- Cronómetro ----------
function Timer({ presets }) {
  const [left, setLeft] = useState(presets[0][1]);
  const [run, setRun] = useState(false);
  const [label, setLabel] = useState(presets[0][0]);
  useEffect(() => {
    if (!run) return;
    const t = setInterval(() => setLeft((s) => (s <= 1 ? (setRun(false), 0) : s - 1)), 1000);
    return () => clearInterval(t);
  }, [run]);

  return (
    <div className={"exam-timer" + (left === 0 ? " is-over" : left <= 60 && run ? " is-ending" : "")} role="timer" aria-live="off">
      <span className="exam-timer-label">{left === 0 ? "¡Tiempo!" : label}</span>
      <b>{clock(left)}</b>
      <div className="exam-timer-btns">
        {presets.length > 1 &&
          presets.map(([l, s]) => (
            <button key={l} className={"chip-btn" + (l === label ? " on" : "")} onClick={() => (setLabel(l), setLeft(s), setRun(true))}>
              {l}
            </button>
          ))}
        {presets.length === 1 && (
          <button className="chip-btn" onClick={() => (left === 0 ? (setLeft(presets[0][1]), setRun(true)) : setRun((r) => !r))}>
            {run ? "Pausa" : left === presets[0][1] ? "Empezar" : left === 0 ? "Otra vez" : "Seguir"}
          </button>
        )}
      </div>
    </div>
  );
}

// ---------- Una parte ----------
function Part({ part, exam, onBack, onNext }) {
  const { setVal } = useProgress();
  const [resp, setResp] = useState({});
  const [checked, setChecked] = useState(false);
  const items = isAuto(part) ? partItems(part) : [];
  const answered = Object.keys(resp).length;

  const right = (it, i) => (it.ans ? it.ans.some((a) => norm(a) === norm(resp[i])) : resp[i] === it.a);
  const score = items.filter(right).length;

  const correct = () => {
    setChecked(true);
    setVal("exam:" + part.id, JSON.stringify({ c: score, t: items.length, at: Date.now() }));
    requestAnimationFrame(() => document.querySelector(".exam-result")?.scrollIntoView({ behavior: "smooth", block: "center" }));
  };
  const reset = () => (setResp({}), setChecked(false), toTop());
  const set = (i, v) => !checked && setResp((r) => ({ ...r, [i]: v }));

  return (
    <article className="xp-body exam-part">
      <button className="xp-back" onClick={onBack}>
        ← {exam.title}
      </button>
      <header className="xp-head">
        <span className="level-chip">{exam.level}</span>
        <h2>{part.label}</h2>
        <span className="xp-card-es">
          {part.title} · {KIND_LABEL[part.kind]}
        </span>
      </header>

      <div className="exam-instr">
        <RichText as="p" html={part.instr} />
        {part.kind !== "sprechen" && <Timer key={part.id} presets={[["Tiempo orientativo", part.min * 60]]} />}
      </div>

      {part.kind === "lesen" && <Lesen part={part} />}
      {part.kind === "hoeren" && <Hoeren part={part} resp={resp} set={set} checked={checked} right={right} />}
      {part.kind === "sprach" && <Cloze part={part} resp={resp} set={set} checked={checked} right={right} />}
      {part.kind === "lesen" && <Items items={items} offset={0} resp={resp} set={set} checked={checked} right={right} />}
      {(part.kind === "schreiben" || part.kind === "sprechen") && <Task part={part} onDone={(v) => setVal("exam:" + part.id, JSON.stringify(v))} />}

      {isAuto(part) &&
        (checked ? (
          <div className={"exam-result" + ((score / items.length) * 100 >= PASS ? " is-pass" : " is-low")}>
            <b>
              {score}/{items.length}
            </b>
            <span>
              {fmtPct(Math.round((score / items.length) * 100))} ·{" "}
              {(score / items.length) * 100 >= PASS ? "por encima de la referencia del 60 %" : "por debajo de la referencia del 60 %: repasa las explicaciones"}
            </span>
            <div className="vocab-actions">
              <button className="shadow-btn" onClick={reset}>
                Repetir
              </button>
              {onNext && (
                <button className="shadow-btn is-main" onClick={onNext}>
                  Siguiente parte →
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="exam-submit">
            <span>
              {answered}/{items.length} respondidas
            </span>
            <button className="shadow-btn is-main" onClick={correct} disabled={!answered}>
              Corregir
            </button>
          </div>
        ))}
      {!isAuto(part) && onNext && (
        <button className="comp-reveal" onClick={onNext}>
          Siguiente parte →
        </button>
      )}
    </article>
  );
}

// Texto o textos (A, B, C…) de lectura, con audio opcional.
function Lesen({ part }) {
  const { playing } = useTTS();
  const blocks = part.text ? [{ ...part.text, label: null }] : part.texts;
  return (
    <div className={part.texts ? "exam-texts" : ""}>
      {blocks.map((t, k) => {
        const id = `ex-${part.id}-t${k}`;
        return (
          <section key={k} className="exam-text">
            <header>
              {t.label && <span className="exam-letter">{t.label}</span>}
              <h3>{t.title}</h3>
              <button
                className={"speak-btn exam-listen" + (playing === id ? " on" : "")}
                onClick={() => speakSequence(id, (t.label ? [t.title, ...t.paras] : t.paras).map((text) => ({ text })))}
                aria-label={playing === id ? "Detener" : "Escuchar el texto"}
                title={playing === id ? "Detener" : "Escuchar el texto"}
              >
                {playing === id ? "■" : "▶"}
              </button>
            </header>
            {t.paras.map((p, i) => (
              <RichText key={i} as="p" html={p} de="de" />
            ))}
          </section>
        );
      })}
    </div>
  );
}

// Preguntas de elección (richtig/falsch, ja/nein, A–F, opción múltiple).
function Items({ items, offset, resp, set, checked, right }) {
  return (
    <ol className="exam-items" start={offset + 1}>
      {items.map((it, n) => {
        const i = offset + n;
        const ok = checked && right(it, i);
        return (
          <li key={i} className={"exam-item" + (checked ? (ok ? " is-ok" : " is-no") : "")}>
            <p className="exam-q">
              <span className="exam-qn">{i + 1}</span>
              <RichText html={it.q} de="de" />
              {checked && <SpeakButton id={`exi-${i}-${it.q.length}`} text={itemSpeech(it)} label="Escuchar" />}
            </p>
            <div className={"opts" + (it.fixed ? " exam-opts-row" : "")}>
              {it.o.map((opt, k) => {
                let cls = resp[i] === k ? "picked" : "";
                if (checked && k === it.a) cls = "correct";
                else if (checked && resp[i] === k) cls = "wrong";
                return (
                  <button key={k} className={cls} disabled={checked} aria-pressed={resp[i] === k} onClick={() => set(i, k)}>
                    {!it.fixed && <span className="opt-key">{String.fromCharCode(65 + k)}</span>}
                    <span className="opt-text">{opt}</span>
                    {checked && resp[i] === k && <span className="opt-tag">tu respuesta</span>}
                  </button>
                );
              })}
            </div>
            {checked && (
              <p className="exam-why">
                <span aria-hidden="true">{ok ? "✓" : resp[i] === undefined ? "–" : "✗"}</span>
                <RichText html={(resp[i] === undefined ? "Sin responder. " : "") + it.why} de="mixed" />
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
}

// Audiciones: cada clip con su reproductor, contador de escuchas y, tras
// corregir, la transcripción.
function Hoeren({ part, resp, set, checked, right }) {
  let offset = 0;
  return part.clips.map((c, k) => {
    const start = offset;
    offset += c.items.length;
    return <Clip key={k} part={part} clip={c} k={k} offset={start} resp={resp} set={set} checked={checked} right={right} />;
  });
}

function Clip({ part, clip, k, offset, resp, set, checked, right }) {
  const { playing, cursor } = useTTS();
  const [plays, setPlays] = useState(0);
  const [showText, setShowText] = useState(false);
  const id = `ex-${part.id}-c${k}`;
  const on = playing === id;
  const speakers = [...new Set(clip.lines.map((l) => l.s).filter(Boolean))];
  const play = () => {
    if (!on) setPlays((n) => n + 1);
    speakSequence(id, clip.lines.map((l) => ({ text: l.de, alt: speakers.indexOf(l.s) === 1 })));
  };
  const over = plays > part.plays;
  return (
    <section className="exam-clip">
      <div className="comp-player">
        <button className={"comp-play" + (on ? " is-on" : "")} onClick={play} aria-label={on ? "Parar" : "Escuchar"}>
          {on ? "■" : "▶"}
        </button>
        <div className="comp-player-info">
          <b>
            {part.clips.length > 1 ? `Texto ${k + 1} · ` : ""}
            {clip.title}
          </b>
          <span className={over ? "exam-over" : ""}>
            {plays === 0
              ? `En el examen: ${part.plays === 1 ? "una escucha" : part.plays + " escuchas"}`
              : `Escuchado ${plays} ${plays === 1 ? "vez" : "veces"}${over ? " · más de lo que permite el examen" : ""}`}
          </span>
        </div>
      </div>
      <Items items={clip.items} offset={offset} resp={resp} set={set} checked={checked} right={right} />
      {checked &&
        (showText ? (
          <div className={"comp-text" + (speakers.length ? " is-dialogue" : "")}>
            {clip.lines.map((l, i) => (
              <p key={i} className={"comp-line" + (on && cursor === i ? " is-now" : "")}>
                {l.s && <span className="comp-speaker">{l.s}</span>}
                <RichText html={l.de} de="de" />
              </p>
            ))}
          </div>
        ) : (
          <button className="comp-reveal" onClick={() => setShowText(true)}>
            Ver transcripción
          </button>
        ))}
    </section>
  );
}

// Texto con huecos: desplegable (opciones) o campo (una palabra).
function Cloze({ part, resp, set, checked, right }) {
  const { gaps } = part.cloze;
  const { playing } = useTTS();
  const id = `ex-${part.id}-full`;
  const gapEl = (n) => {
    const i = n - 1;
    const g = gaps[i];
    const ok = checked && right(g, i);
    const cls = "exam-gap" + (checked ? (ok ? " is-ok" : " is-no") : "");
    return (
      <span className="exam-gap-wrap" key={"g" + i}>
        <span className="exam-gap-n">{n}</span>
        {g.ans ? (
          <input
            className={cls}
            value={resp[i] ?? ""}
            onChange={(e) => set(i, e.target.value)}
            disabled={checked}
            aria-label={`Hueco ${n}`}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            size={Math.max(5, g.ans[0].length + 1)}
          />
        ) : (
          <select className={cls} value={resp[i] ?? ""} onChange={(e) => set(i, e.target.value === "" ? undefined : Number(e.target.value))} disabled={checked} aria-label={`Hueco ${n}`}>
            <option value="">…</option>
            {g.o.map((o, k) => (
              <option key={k} value={k}>
                {o}
              </option>
            ))}
          </select>
        )}
        {checked && !ok && <span className="exam-gap-sol">{g.ans ? g.ans[0] : g.o[g.a]}</span>}
      </span>
    );
  };
  return (
    <>
      <div className="exam-text exam-cloze">
        {part.cloze.paras.map((para, k) => (
          <p key={k}>{para.split(/\{\{(\d+)\}\}/).map((seg, j) => (j % 2 ? gapEl(Number(seg)) : seg))}</p>
        ))}
      </div>
      {checked && (
        <>
          <button className={"comp-reveal exam-full" + (playing === id ? " is-on" : "")} onClick={() => speakSequence(id, clozeFilled(part).map((text) => ({ text })))}>
            {playing === id ? "■ Parar" : "▶ Escuchar el texto completo"}
          </button>
          <ol className="exam-items">
            {gaps.map((g, i) => {
              const ok = right(g, i);
              return (
                <li key={i} className={"exam-item exam-item--gap" + (ok ? " is-ok" : " is-no")}>
                  <p className="exam-why">
                    <span className="exam-qn">{i + 1}</span>
                    <b>{g.ans ? g.ans.join(" / ") : g.o[g.a]}</b>
                    {!ok && resp[i] !== undefined && resp[i] !== "" && <s>{g.ans ? resp[i] : g.o[resp[i]]}</s>}
                    <RichText html={g.why} de="mixed" />
                  </p>
                </li>
              );
            })}
          </ol>
        </>
      )}
    </>
  );
}

// Escritura y expresión oral: tarea, borrador o grabación, y después modelo,
// frases útiles y autoevaluación.
function Task({ part, onDone }) {
  const t = part.task;
  const { playing } = useTTS();
  const draftKey = "exam-draft:" + part.id;
  const [text, setText] = useState(() => localStorage.getItem(draftKey) || "");
  const [done, setDone] = useState(false);
  const [ticks, setTicks] = useState({});
  const saveT = useRef(null);
  const words = (text.match(/[A-Za-zÄÖÜäöüß0-9-]+/g) || []).length;
  const modelId = `ex-${part.id}-model`;
  const nTicks = Object.values(ticks).filter(Boolean).length;

  const write = (v) => {
    setText(v);
    clearTimeout(saveT.current);
    saveT.current = setTimeout(() => store(draftKey, v), 400);
  };
  useEffect(() => {
    if (done) onDone({ done: 1, self: nTicks, n: t.check.length, at: Date.now() });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, nTicks]);

  return (
    <>
      <section className="exam-task">
        <p className="exam-task-sit">{t.situation}</p>
        <p className="exam-task-prompt">
          <RichText html={t.prompt} de="de" />
          <SpeakButton id={`ex-${part.id}-p`} text={t.prompt} label="Escuchar la consigna" />
        </p>
        <ul className="exam-task-points">
          {t.points.map((p, i) => (
            <li key={i}>
              <RichText html={p} de="de" />
            </li>
          ))}
        </ul>
      </section>

      {part.kind === "schreiben" ? (
        <div className="exam-write">
          <textarea value={text} onChange={(e) => write(e.target.value)} rows={10} lang="de" spellCheck={false} placeholder="Schreiben Sie hier …" aria-label="Tu texto" />
          <div className="exam-write-foot">
            <span className={words >= t.words * 0.9 ? "is-ok" : ""}>
              {words} palabras · objetivo ~{t.words}
            </span>
            <span className="exam-write-note">El borrador se guarda en este navegador.</span>
          </div>
        </div>
      ) : (
        <>
          <Timer
            key={part.id}
            presets={[
              [`Preparar ${clock(t.prep)}`, t.prep],
              [`Hablar ${clock(t.speak)}`, t.speak],
            ]}
          />
          <Recorder hint="Grábate mientras hablas y escúchate después con la autoevaluación delante. La grabación no sale de este dispositivo." />
        </>
      )}

      {!done ? (
        <div className="exam-submit">
          <span>{part.kind === "schreiben" ? "Cuando acabes, compáralo con el modelo." : "Cuando acabes, revisa el modelo y autoevalúate."}</span>
          <button className="shadow-btn is-main" onClick={() => setDone(true)}>
            He terminado
          </button>
        </div>
      ) : (
        <div className="exam-after">
          {part.kind === "schreiben" && text.trim() && (
            <>
              <h3 className="mono-label">Revisión automática de tu texto</h3>
              <WriteCheck text={text} onApply={write} />
            </>
          )}
          <h3 className="mono-label">Autoevaluación</h3>
          <ul className="exam-check">
            {t.check.map((c, i) => (
              <li key={i}>
                <label>
                  <input type="checkbox" checked={!!ticks[i]} onChange={(e) => setTicks((x) => ({ ...x, [i]: e.target.checked }))} />
                  <RichText html={c} />
                </label>
              </li>
            ))}
          </ul>

          <div className="exam-model-head">
            <h3 className="mono-label">Un modelo posible</h3>
            <button className={"chip-btn" + (playing === modelId ? " on" : "")} onClick={() => speakSequence(modelId, t.model.map((text) => ({ text })))}>
              {playing === modelId ? "■ Parar" : "▶ Escuchar"}
            </button>
          </div>
          <div className="exam-text exam-model">
            {t.model.map((m, i) => (
              <RichText key={i} as="p" html={m} de="de" />
            ))}
          </div>

          <h3 className="mono-label">Frases útiles</h3>
          <ul className="exam-phrases">
            {t.phrases.map(([de, es]) => (
              <li key={de}>
                <span className="exam-ph-de">
                  {de}
                  <SpeakButton id={`ex-ph-${de}`} text={de} label="Escuchar" />
                </span>
                <span className="exam-ph-es">{es}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

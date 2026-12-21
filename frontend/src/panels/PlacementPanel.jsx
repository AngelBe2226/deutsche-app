import { useEffect, useMemo, useRef, useState } from "react";
import { BANDS, BAND_INFO, PASS, PER_BAND, bandDecided, bandQuestions, placementSpeech, scorePlacement } from "../data/placement";
import { speakSequence, stop } from "../tts";
import { useProgress } from "../progress";
import { useAllBlocks } from "../useAllBlocks";
import { goTo } from "../navigate";
import RichText from "../components/RichText";
import SpeakButton from "../components/SpeakButton";

// Prueba de nivel adaptativa: tramos A1 → C1 de 6 preguntas; se supera un
// tramo con 4 aciertos y la prueba se para en el primero que no se supera.
// El resultado (nivel, objetivo y epígrafes fallados) se guarda en tu cuenta
// en «placement» y es la base de la ruta personalizada.
export const K_PLACEMENT = "placement";
const DRAFT = "placement-draft";

export function parsePlacement(raw) {
  try {
    const p = raw ? JSON.parse(raw) : null;
    return p && typeof p === "object" ? p : null;
  } catch {
    return null;
  }
}

const readDraft = () => {
  try {
    return JSON.parse(localStorage.getItem(DRAFT) || "null");
  } catch {
    return null;
  }
};
const writeDraft = (a) => {
  try {
    if (a) localStorage.setItem(DRAFT, JSON.stringify(a));
    else localStorage.removeItem(DRAFT);
  } catch {
    /* sin almacenamiento */
  }
};
const toTop = () => document.querySelector(".content")?.scrollTo({ top: 0 });
// Al empezar, la pregunta sube hasta debajo de la barra superior.
const toTest = () =>
  requestAnimationFrame(() => {
    const c = document.querySelector(".content");
    const el = document.querySelector(".pl");
    if (c && el) c.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top - c.getBoundingClientRect().top + c.scrollTop - 72) });
  });

// Orden de las opciones estable por pregunta (la correcta no va siempre la A).
function order(id, n) {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const idx = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) >>> 0;
    const j = h % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}

// La siguiente pregunta pendiente, o null si la prueba ha terminado.
function nextQuestion(answers) {
  for (const b of BANDS) {
    const state = bandDecided(b, answers);
    if (state === "fail") return null;
    if (state === "pass") continue;
    return bandQuestions(b).find((q) => answers[q.id] === undefined) || null;
  }
  return null;
}

export default function PlacementPanel({ index = [] }) {
  const { getVal, setVal } = useProgress();
  const saved = parsePlacement(getVal(K_PLACEMENT));
  const draft = readDraft();
  const [mode, setMode] = useState(draft ? "test" : saved ? "result" : "intro");
  const [answers, setAnswers] = useState(draft || {});
  const [current, setCurrent] = useState(() => nextQuestion(draft || {}));
  const [picked, setPicked] = useState(null);

  function start() {
    writeDraft({});
    setAnswers({});
    setCurrent(nextQuestion({}));
    setPicked(null);
    setMode("test");
    toTest();
  }

  function finish(a) {
    const r = scorePlacement(a);
    setVal(K_PLACEMENT, JSON.stringify({ ...r, at: new Date().toISOString(), how: "test" }));
    writeDraft(null);
    stop();
    setMode("result");
    toTop();
  }

  function choose(i) {
    if (picked !== null) return;
    setPicked(i);
    const a = { ...answers, [current.id]: i };
    setAnswers(a);
    writeDraft(a);
  }

  function advance() {
    const n = nextQuestion(answers);
    setPicked(null);
    if (!n) finish(answers);
    else setCurrent(n);
  }

  function chooseLevel(level) {
    const target = level ? BANDS[Math.min(BANDS.indexOf(level) + 1, BANDS.length - 1)] : "A1";
    setVal(K_PLACEMENT, JSON.stringify({ level, target, bands: saved?.bands || {}, miss: saved?.miss || [], at: new Date().toISOString(), how: "manual" }));
    writeDraft(null);
    setMode("result");
    toTop();
  }

  if (mode === "test" && current)
    return (
      <TestView
        q={current}
        answers={answers}
        picked={picked}
        onChoose={choose}
        onNext={advance}
        onQuit={() => {
          writeDraft(null);
          stop();
          setMode(saved ? "result" : "intro");
        }}
      />
    );
  if (mode === "result" && saved) return <ResultView p={saved} index={index} onRetake={start} onChoose={chooseLevel} />;
  return <IntroView hasResult={!!saved} onStart={start} onChoose={chooseLevel} onBack={saved ? () => setMode("result") : null} />;
}

// ---------- Portada ----------

function IntroView({ hasResult, onStart, onChoose, onBack }) {
  const [manual, setManual] = useState(false);
  return (
    <div className="pl">
      <section className="pl-intro">
        <div className="pl-steps">
          {BANDS.map((b) => (
            <span key={b} className="pl-step">
              <b>{b}</b>
              <span>{BAND_INFO[b].es}</span>
            </span>
          ))}
        </div>
        <ul className="pl-facts">
          <li>
            <b>Adaptativa.</b> Vas subiendo de tramo en tramo y la prueba se para cuando un tramo te cuesta: nadie pasa por
            preguntas que no tocan.
          </li>
          <li>
            <b>Gramática, vocabulario y escucha.</b> Seis preguntas por tramo, una de ellas con audio. Ten el sonido activado.
          </li>
          <li>
            <b>De 5 a 12 minutos.</b> Sin cronómetro. Si sales a mitad, al volver sigues por donde ibas.
          </li>
          <li>
            <b>Cada fallo cuenta.</b> Lo que falles se convierte en epígrafes concretos para tu ruta.
          </li>
        </ul>
        <div className="pl-actions">
          <button className="btn-pill" onClick={onStart}>
            {hasResult ? "Repetir la prueba" : "Empezar la prueba"} →
          </button>
          <button className="btn-pill ghost" aria-expanded={manual} onClick={() => setManual((m) => !m)}>
            Prefiero elegir mi nivel
          </button>
          {onBack && (
            <button className="link-btn" onClick={onBack}>
              Volver a mi resultado
            </button>
          )}
        </div>
        {manual && (
          <div className="pl-manual">
            <span className="mono-label">Ya sé mi nivel</span>
            <div className="chip-row">
              <button className="chip-btn" onClick={() => onChoose(null)}>
                Empiezo de cero
              </button>
              {BANDS.map((b) => (
                <button key={b} className="chip-btn" onClick={() => onChoose(b)}>
                  {b}
                </button>
              ))}
            </div>
            <p className="pl-note">Sin prueba no sabremos tus puntos débiles: la ruta se irá afinando con tus ejercicios.</p>
          </div>
        )}
      </section>
    </div>
  );
}

// ---------- Medidor por tramos ----------

function BandMeter({ answers, active }) {
  return (
    <ol className="pl-meter" aria-label="Avance por tramos">
      {BANDS.map((b) => {
        const qs = bandQuestions(b);
        const state = bandDecided(b, answers);
        const cls = state === "pass" ? " is-pass" : state === "fail" ? " is-fail" : b === active ? " is-now" : "";
        return (
          <li key={b} className={"pl-band" + cls}>
            <span className="pl-band-name">{b}</span>
            <span className="pl-ticks">
              {qs.map((q) => {
                const a = answers[q.id];
                const t = a === undefined ? "" : a === q.answer ? " ok" : " no";
                return <span key={q.id} className={"pl-tick" + t} />;
              })}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

// ---------- Pregunta ----------

function TestView({ q, answers, picked, onChoose, onNext, onQuit }) {
  const ord = useMemo(() => order(q.id, q.options.length), [q.id]);
  const nextRef = useRef(null);
  const answered = picked !== null;
  const right = answered && picked === q.answer;
  const bandQs = bandQuestions(q.band);
  const pos = bandQs.findIndex((x) => x.id === q.id) + 1;
  const okInBand = bandQs.filter((x) => answers[x.id] === x.answer).length;
  const after = answered ? bandDecided(q.band, answers) : null;
  const ended = answered && !nextQuestion(answers);
  const nextBand = BANDS[BANDS.indexOf(q.band) + 1];
  const speech = placementSpeech(q);

  // Las preguntas de escucha suenan solas al aparecer (ya hubo un clic).
  useEffect(() => {
    if (q.say) speakSequence(`pl-${q.id}`, [{ text: q.say }]);
    return () => stop();
  }, [q.id, q.say]);

  useEffect(() => {
    if (answered) nextRef.current?.focus({ preventScroll: true });
  }, [answered]);

  // Teclado: 1-3 / A-C para elegir, Intro para seguir.
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      const k = e.key.toLowerCase();
      const n = "123".indexOf(k) >= 0 ? "123".indexOf(k) : "abc".indexOf(k);
      if (!answered && n >= 0 && n < ord.length) onChoose(ord[n]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answered, ord, onChoose]);

  let nextLabel = "Siguiente";
  if (ended) nextLabel = "Ver mi nivel";
  else if (after === "pass" && nextBand) nextLabel = `Tramo ${q.band} superado · seguir con ${nextBand}`;

  return (
    <div className="pl">
      <BandMeter answers={answers} active={q.band} />
      <div className={"quiz pl-card" + (q.say ? " is-listen" : "")} key={q.id}>
        <div className="pl-card-top">
          <span className="mono-label">
            Tramo {q.band} · {BAND_INFO[q.band].es}
          </span>
          <span className="mono-label">
            {pos} / {PER_BAND}
          </span>
        </div>
        {q.say && (
          <button className="pl-listen" onClick={() => speakSequence(`pl-${q.id}`, [{ text: q.say }])}>
            <SpeakerBig />
            <span>Escuchar otra vez</span>
          </button>
        )}
        <p className="q-question pl-q">
          <RichText html={answered && q.q.includes("___") ? q.q.replace(/_{3,}/, `<b>${q.options[q.answer]}</b>`) : q.q} de="mixed" />
          {answered && speech && !q.say && <SpeakButton id={`pl-${q.id}-say`} text={speech} label="Escuchar la frase" className="q-speak" />}
        </p>
        {q.hint && <p className="pl-hint">{q.hint}</p>}
        <div className="opts">
          {ord.map((oi, n) => {
            let cls = "";
            if (answered && oi === q.answer) cls = "correct";
            else if (answered && oi === picked) cls = "wrong";
            return (
              <button key={oi} className={cls} disabled={answered} onClick={() => onChoose(oi)}>
                <span className="opt-key">{String.fromCharCode(65 + n)}</span>
                <span className="opt-text">{q.options[oi]}</span>
                {answered && oi === picked && <span className="opt-tag">tu respuesta</span>}
              </button>
            );
          })}
        </div>
        {answered && (
          <div className={"fb show " + (right ? "ok" : "no")}>
            <span className="why-mark" aria-hidden="true">
              {right ? "✓" : "✗"}
            </span>
            <div className="fb-body">
              <p className="fb-head">{right ? "¡Correcto!" : "No es esa: la correcta está en verde."}</p>
              <RichText as="p" className="q-explain" html={q.why} de="mixed" />
              {after === "fail" && (
                <p className="pl-stop">
                  Con {okInBand} de {PER_BAND} en {q.band} (hacían falta {PASS}), la prueba termina aquí: ya sabemos dónde
                  estás.
                </p>
              )}
            </div>
          </div>
        )}
        <div className="pl-foot">
          <button className="link-btn" onClick={onQuit}>
            Salir
          </button>
          {answered && (
            <button ref={nextRef} className={"btn-pill pl-next" + (after === "pass" ? " is-up" : "")} onClick={onNext}>
              {nextLabel} →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function SpeakerBig() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" fill="currentColor" />
      <path d="M15.2 9.2a4 4 0 0 1 0 5.6M17.8 6.8a7.4 7.4 0 0 1 0 10.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

// ---------- Resultado ----------

export function sectionLookup(blocks) {
  const m = {};
  for (const b of blocks || []) for (const s of b.sections || []) m[s.idx] = { block: b.block, idx: s.idx, title: s.title, level: s.level };
  return m;
}

function ResultView({ p, index, onRetake, onChoose }) {
  const blocks = useAllBlocks(index);
  const secs = useMemo(() => sectionLookup(blocks), [blocks]);
  const [manual, setManual] = useState(false);
  const level = p.level;
  const info = level ? BAND_INFO[level] : null;
  const date = p.at ? new Date(p.at).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" }) : "";

  return (
    <div className="pl">
      <section className="pl-result">
        <div className="pl-level">
          <span className="mono-label">{p.how === "manual" ? "Tu nivel (elegido)" : "Tu nivel"}</span>
          <span className="pl-level-big">{level || "A0"}</span>
          <span className="pl-level-de">{info ? info.de : "Anfang"}</span>
        </div>
        <div className="pl-level-body">
          <p className="pl-level-can">
            {info
              ? info.can
              : "Empiezas desde cero, y es el mejor momento: el método y los primeros capítulos están pensados para ti."}
          </p>
          <p className="pl-target">
            {level === "C1" ? (
              <>
                Has superado todos los tramos. Tu objetivo: <b>pulir el C1 y llegar al C2</b>.
              </>
            ) : (
              <>
                Tu objetivo: <b>{p.target}</b> · {BAND_INFO[p.target]?.es}. {BAND_INFO[p.target]?.can}
              </>
            )}
          </p>
          {date && <span className="mono-label">{p.how === "manual" ? "Elegido" : "Prueba hecha"} el {date}</span>}
        </div>
      </section>

      {Object.keys(p.bands || {}).length > 0 && (
        <section className="pl-bands">
          <h2 className="pl-h">Tramo a tramo</h2>
          <ul>
            {BANDS.map((b) => {
              const s = p.bands[b];
              return (
                <li key={b} className={"pl-bar-row" + (!s ? " is-off" : s[0] >= PASS ? " is-pass" : " is-fail")}>
                  <b>{b}</b>
                  <span className="pl-bar">
                    <span style={{ width: s ? `${(s[0] / s[1]) * 100}%` : 0 }} />
                    <i style={{ left: `${(PASS / PER_BAND) * 100}%` }} aria-hidden="true" />
                  </span>
                  <span className="pl-bar-n">{s ? `${s[0]}/${s[1]}` : "—"}</span>
                </li>
              );
            })}
          </ul>
          <p className="pl-note">La marca indica lo necesario para superar el tramo ({PASS} de {PER_BAND}).</p>
        </section>
      )}

      {p.miss?.length > 0 && (
        <section className="pl-miss">
          <h2 className="pl-h">Lo que conviene reforzar</h2>
          <p className="pl-note">Cada fallo apunta al epígrafe que lo explica. Empieza por el primero: es el más básico.</p>
          <ol>
            {p.miss.map((idx) => {
              const s = secs[idx];
              return (
                <li key={idx}>
                  <button className="pl-miss-item" onClick={() => s && goTo(s.block, s.idx)} disabled={!s}>
                    <span className="pl-miss-idx">{idx}</span>
                    <span className="pl-miss-t">{s ? s.title : "…"}</span>
                    {s?.level && <span className="chip">{s.level}</span>}
                    <span className="pl-miss-go">Practicar →</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      <div className="pl-actions">
        {p.miss?.[0] && secs[p.miss[0]] && (
          <button className="btn-pill" onClick={() => goTo(secs[p.miss[0]].block, p.miss[0])}>
            Empezar por {p.miss[0]} →
          </button>
        )}
        <button className="btn-pill ghost" onClick={onRetake}>
          Repetir la prueba
        </button>
        <button className="link-btn" aria-expanded={manual} onClick={() => setManual((m) => !m)}>
          Cambiar el nivel a mano
        </button>
      </div>
      {manual && (
        <div className="pl-manual">
          <div className="chip-row">
            <button className={"chip-btn" + (!level ? " on" : "")} onClick={() => onChoose(null)}>
              Empiezo de cero
            </button>
            {BANDS.map((b) => (
              <button key={b} className={"chip-btn" + (level === b ? " on" : "")} onClick={() => onChoose(b)}>
                {b}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

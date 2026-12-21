import { useEffect, useMemo, useRef, useState } from "react";
import { CLARIFY, CLARIFY_DU, CONVERSATIONS, checkTurn, replyFor } from "../data/conversations";
import { speakSequence, stop as stopAudio } from "../tts";
import { useProgress } from "../progress";
import SpeakButton from "../components/SpeakButton";

// Conversación guiada: el personaje habla (con audio), tú respondes en voz
// alta (reconocimiento de voz del navegador, de-DE) o escribiendo, y la app
// comprueba que tu respuesta contiene lo que pide la tarea. Si falta algo,
// el personaje pide aclaración y te dice qué falta; a los dos intentos te
// ofrece el modelo. Resultado en conv:<id> = { at, first, n }.
const SR = typeof window !== "undefined" ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
const LEVELS = ["A1", "A2", "B1", "B2"];
const key = (id) => `conv:${id}`;
const parse = (s) => {
  try {
    return s ? JSON.parse(s) : null;
  } catch {
    return null;
  }
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const toTop = () => document.querySelector(".content")?.scrollTo({ top: 0 });

export default function ConversationPanel() {
  const [open, setOpen] = useState(null);
  const [run, setRun] = useState(0);
  const conv = CONVERSATIONS.find((c) => c.id === open);
  useEffect(() => () => stopAudio(), []);
  const start = (id) => {
    stopAudio();
    setOpen(id);
    setRun((r) => r + 1);
    toTop();
  };
  const back = () => {
    stopAudio();
    setOpen(null);
    toTop();
  };
  if (conv) return <Chat key={conv.id + run} conv={conv} onBack={back} onOpen={start} />;
  return <List onOpen={start} />;
}

// ---------- Lista ----------

function List({ onOpen }) {
  const { getVal } = useProgress();
  return (
    <div className="cv">
      {!SR && (
        <p className="cv-warn">
          Este navegador no reconoce la voz: podrás responder escribiendo. Para hablar, usa Chrome, Edge o Safari.
        </p>
      )}
      {LEVELS.map((lv) => {
        const list = CONVERSATIONS.filter((c) => c.level === lv);
        if (!list.length) return null;
        return (
          <section key={lv} className="cv-level">
            <h2 className="pl-h">
              <span className="chip">{lv}</span>
            </h2>
            <ul className="cv-list">
              {list.map((c) => {
                const r = parse(getVal(key(c.id)));
                return (
                  <li key={c.id}>
                    <button className={"cv-card" + (r ? " is-done" : "")} onClick={() => onOpen(c.id)}>
                      <span className="cv-card-top">
                        <span className="mono-label">{c.place}</span>
                        {r && <span className="cv-badge">✓ {r.first}/{r.n} a la primera</span>}
                      </span>
                      <span className="bento-title">{c.title}</span>
                      <span className="cv-roles">
                        Tú: <b>{c.you}</b> · {c.partner.name}, {c.partner.label.toLowerCase()} · {c.register === "du" ? "de tú" : "de usted"}
                      </span>
                      <span className="cv-goals">
                        {c.goals.map((g) => (
                          <span key={g}>{g}</span>
                        ))}
                      </span>
                      <span className="cv-go">{r ? "Repetir" : "Empezar"} →</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

// ---------- Reconocimiento de voz ----------

function useListener(onFinal) {
  const [state, setState] = useState("idle"); // idle | listening | error
  const [interim, setInterim] = useState("");
  const rec = useRef(null);
  const cb = useRef(onFinal);
  cb.current = onFinal;
  useEffect(() => () => rec.current?.abort?.(), []);

  const start = () => {
    if (!SR) return;
    stopAudio();
    rec.current?.abort?.();
    const r = new SR();
    r.lang = "de-DE";
    r.interimResults = true;
    r.maxAlternatives = 3;
    let done = false;
    r.onresult = (e) => {
      const res = e.results[e.results.length - 1];
      if (res.isFinal) {
        done = true;
        setInterim("");
        cb.current([...res].map((x) => x.transcript));
      } else setInterim(res[0].transcript);
    };
    r.onerror = (e) => setState(e.error === "no-speech" || e.error === "aborted" ? "idle" : "error");
    r.onend = () => {
      setInterim("");
      setState((s) => (s === "listening" ? "idle" : s));
      if (!done) cb.current(null);
    };
    rec.current = r;
    setState("listening");
    try {
      r.start();
    } catch {
      setState("error");
    }
  };
  const stop = () => rec.current?.stop();
  return { state, interim, start, stop };
}

// ---------- Conversación ----------

function Chat({ conv, onBack, onOpen }) {
  const { setVal } = useProgress();
  const [log, setLog] = useState([]); // { who, de?, es?, text?, ok?, missing?, register?, model? }
  const [turn, setTurn] = useState(0);
  const [tries, setTries] = useState(0);
  const [help, setHelp] = useState(0); // 0 nada · 1 pista · 2 modelo
  const [typing, setTyping] = useState(true);
  const [finished, setFinished] = useState(false);
  const [mode, setMode] = useState(SR ? "voice" : "text");
  const [showEs, setShowEs] = useState(conv.level === "A1");
  const [autoVoice, setAutoVoice] = useState(true);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const stats = useRef({ first: 0, n: conv.turns.length, said: [] });
  const endRef = useRef(null);
  const alive = useRef(true);
  const clar = conv.register === "du" ? CLARIFY_DU : CLARIFY;
  const t = conv.turns[turn];

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      stopAudio();
    };
  }, []);

  const say = (text, id) => autoVoice && speakSequence(id, [{ text }]);

  // El personaje «escribe» un momento y luego habla.
  async function partnerSays(lines) {
    for (const l of lines) {
      setTyping(true);
      await wait(Math.min(1400, 450 + l.de.length * 12));
      if (!alive.current) return;
      setTyping(false);
      setLog((g) => [...g, { who: "partner", ...l }]);
      say(l.de, `cv-${conv.id}-${l.de.length}`);
      await wait(250);
    }
  }

  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    partnerSays([{ de: conv.turns[0].partner, es: conv.turns[0].es }]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sumRef = useRef(null);
  useEffect(() => {
    if (finished) sumRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    else endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [log, typing, help, finished]);

  async function answer(alternatives, { skip = false } = {}) {
    if (busy || finished || !t) return;
    const texts = (alternatives || []).filter((x) => x && x.trim());
    if (!texts.length && !skip) return;
    // De las alternativas del reconocedor, la que mejor encaja.
    let best = null;
    for (const x of texts) {
      const r = checkTurn(t, x, conv.register);
      if (!best || (r.ok && !best.r.ok) || r.missing.length < best.r.missing.length) best = { x, r };
    }
    setBusy(true);
    setDraft("");
    if (best) setLog((g) => [...g, { who: "you", text: best.x, ok: best.r.ok, missing: best.r.missing, register: best.r.register }]);
    const accepted = skip || best.r.ok;
    if (accepted) {
      if (best?.r.ok && !best.r.register && tries === 0 && help < 2) stats.current.first++;
      // Modelo del mismo «camino» que lo dicho (p. ej. «ohne Milch»).
      const said = replyFor(t, best?.x || "");
      const model = t.models.find((m) => replyFor(t, m) === said) || t.models[0];
      stats.current.said[turn] = { text: best?.x || "", ok: !!best?.r.ok, model };
      const lines = [];
      const rep = replyFor(t, best?.x || t.models[0]);
      if (rep) lines.push(rep);
      const nt = conv.turns[turn + 1];
      if (nt) lines.push({ de: nt.partner, es: nt.es });
      else lines.push(conv.end);
      setTries(0);
      setHelp(0);
      await wait(350);
      if (nt) setTurn((i) => i + 1);
      await partnerSays(lines);
      if (!nt) {
        setFinished(true);
        setVal(key(conv.id), JSON.stringify({ at: new Date().toISOString(), first: stats.current.first, n: stats.current.n }));
      }
    } else {
      const n = tries + 1;
      setTries(n);
      if (n >= 2) setHelp(2);
      await wait(300);
      await partnerSays([clar[(n - 1) % clar.length]]);
    }
    if (alive.current) setBusy(false);
  }

  const listener = useListener((alts) => alts && answer(alts));
  const listening = listener.state === "listening";

  return (
    <div className="cv cv-chat-wrap">
      <header className="cv-head">
        <button className="link-btn" onClick={onBack}>
          ← Todas las conversaciones
        </button>
        <div className="cv-head-main">
          <span className="chip">{conv.level}</span>
          <h2 className="pl-h">{conv.title}</h2>
          <span className="pl-note">
            {conv.place} · Tú: {conv.you} · {conv.register === "du" ? "de tú" : "de usted"}
          </span>
        </div>
        <ol className="cv-dots" aria-label={`Turno ${Math.min(turn + 1, conv.turns.length)} de ${conv.turns.length}`}>
          {conv.turns.map((_, i) => (
            <li key={i} className={i < turn || finished ? "is-done" : i === turn ? "is-now" : ""} />
          ))}
        </ol>
        <div className="cv-toggles">
          <button className={"chip-btn" + (showEs ? " on" : "")} aria-pressed={showEs} onClick={() => setShowEs((v) => !v)}>
            Traducción
          </button>
          <button className={"chip-btn" + (autoVoice ? " on" : "")} aria-pressed={autoVoice} onClick={() => setAutoVoice((v) => !v)}>
            Voz automática
          </button>
        </div>
      </header>

      <div className="cv-chat" aria-live="polite">
        {log.map((m, i) =>
          m.who === "partner" ? (
            <div key={i} className="cv-msg is-partner">
              <span className="cv-avatar" aria-hidden="true">
                {conv.partner.name.replace(/^(Herr|Frau)\s+/, "")[0]}
              </span>
              <div className="cv-bubble">
                <span className="cv-name">{conv.partner.name}</span>
                <span className="cv-de" lang="de">
                  {m.de}
                </span>
                {showEs && <span className="cv-es">{m.es}</span>}
              </div>
              <SpeakButton id={`cvm-${conv.id}-${i}`} text={m.de} label="Escuchar" />
            </div>
          ) : (
            <div key={i} className={"cv-msg is-you" + (m.ok ? " is-ok" : " is-miss")}>
              <div className="cv-bubble">
                <span className="cv-name">Tú {m.ok ? "✓" : ""}</span>
                <span className="cv-de" lang="de">
                  {m.text}
                </span>
                {!m.ok && m.missing?.length > 0 && <span className="cv-missing">Te falta: {m.missing.join(" · ")}</span>}
                {m.register && <span className="cv-missing">{m.register}</span>}
              </div>
            </div>
          )
        )}
        {typing && (
          <div className="cv-msg is-partner">
            <span className="cv-avatar" aria-hidden="true">
              {conv.partner.name.replace(/^(Herr|Frau)\s+/, "")[0]}
            </span>
            <div className="cv-bubble cv-typing" aria-label={`${conv.partner.name} está escribiendo`}>
              <i />
              <i />
              <i />
            </div>
          </div>
        )}
      </div>

      {finished ? (
        <div ref={sumRef} className="cv-sum-anchor">
          <Summary conv={conv} stats={stats.current} onOpen={onOpen} onBack={onBack} />
        </div>
      ) : (
        !typing &&
        t && (
          <div className="cv-composer">
            <div className="cv-task">
              <span className="mono-label">
                Tu turno · {turn + 1} de {conv.turns.length}
              </span>
              <p>{t.task}</p>
              {help >= 1 && t.labels && (
                <p className="cv-hint">
                  Tiene que aparecer: <b>{t.labels.join(" + ")}</b>
                </p>
              )}
              {help >= 2 && (
                <div className="cv-model">
                  <span className="mono-label">Puedes decirlo así</span>
                  {t.models.map((m) => (
                    <span key={m} className="cv-model-row">
                      <SpeakButton id={`cvx-${m.length}-${m.slice(0, 8)}`} text={m} label="Escuchar el modelo" />
                      <span lang="de">{m}</span>
                    </span>
                  ))}
                </div>
              )}
              <div className="cv-task-actions">
                {help < 2 && (
                  <button className="link-btn" onClick={() => setHelp((h) => h + 1)}>
                    {help === 0 ? "Pista" : "Ver un modelo"}
                  </button>
                )}
                {tries >= 2 && (
                  <button className="link-btn" onClick={() => answer(null, { skip: true })} disabled={busy}>
                    Seguir con el modelo →
                  </button>
                )}
                {SR && (
                  <button className="link-btn" onClick={() => setMode((m) => (m === "voice" ? "text" : "voice"))}>
                    {mode === "voice" ? "Prefiero escribir" : "Prefiero hablar"}
                  </button>
                )}
              </div>
            </div>

            {mode === "voice" ? (
              <div className="cv-voice">
                <button
                  className={"cv-mic" + (listening ? " is-on" : "")}
                  onClick={listening ? listener.stop : listener.start}
                  disabled={busy}
                  aria-label={listening ? "Terminar de hablar" : "Pulsa y habla en alemán"}
                >
                  <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                    <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z M5 11a7 7 0 0 0 14 0 M12 18v3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
                <span className="cv-voice-txt">
                  {listening ? listener.interim || "Te escucho… habla en alemán" : listener.state === "error" ? "Sin micrófono o sin conexión. Prueba a escribir." : "Pulsa y responde en voz alta"}
                </span>
              </div>
            ) : (
              <form
                className="cv-text"
                onSubmit={(e) => {
                  e.preventDefault();
                  answer([draft]);
                }}
              >
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Escribe tu respuesta en alemán…"
                  lang="de"
                  autoFocus
                  disabled={busy}
                />
                <button className="btn-pill" disabled={!draft.trim() || busy}>
                  Enviar
                </button>
              </form>
            )}
          </div>
        )
      )}
      <div ref={endRef} />
    </div>
  );
}

// ---------- Resumen ----------

function Summary({ conv, stats, onOpen, onBack }) {
  const next = useMemo(() => {
    const i = CONVERSATIONS.findIndex((c) => c.id === conv.id);
    return CONVERSATIONS[i + 1] || null;
  }, [conv.id]);
  return (
    <section className="cv-summary">
      <div className="cv-summary-head">
        <span className="tv-end-big">✓</span>
        <div>
          <h3 className="pl-h">Conversación completada</h3>
          <p className="pl-note">
            {stats.first} de {stats.n} turnos a la primera, sin ayuda.
          </p>
        </div>
      </div>
      <ul className="cv-goals-done">
        {conv.goals.map((g) => (
          <li key={g}>✓ {g}</li>
        ))}
      </ul>
      <h4 className="mono-label">Lo que dijiste y una forma de decirlo</h4>
      <ol className="cv-recap">
        {stats.said.map((s, i) =>
          s ? (
            <li key={i}>
              <span className={"cv-recap-you" + (s.ok ? " is-ok" : "")}>{s.text || "—"}</span>
              <span className="cv-recap-model">
                <SpeakButton id={`cvr-${conv.id}-${i}`} text={s.model} label="Escuchar el modelo" />
                <span lang="de">{s.model}</span>
              </span>
            </li>
          ) : null
        )}
      </ol>
      <div className="pl-actions">
        <button className="btn-pill" onClick={() => onOpen(conv.id)}>
          Repetirla
        </button>
        {next && (
          <button className="btn-pill ghost" onClick={() => onOpen(next.id)}>
            Siguiente: {next.title} →
          </button>
        )}
        <button className="link-btn" onClick={onBack}>
          Todas las conversaciones
        </button>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { SHADOWING } from "../data/shadowing";
import { speakSequence, stop, toggleSpeed, useTTS, useTTSProgress } from "../tts";
import { unlockAudio } from "../audio/player";
import { useProgress } from "../progress";
import RichText from "../components/RichText";
import SpeechCheck from "../components/SpeechCheck";
import Recorder from "../components/Recorder";

// Shadowing: hablar A LA VEZ que la voz. Modo karaoke (principal): cuenta
// atrás y el pasaje seguido; cada palabra se ilumina cuando suena. Además:
// guiado (frase → pausa → repites), frase a frase, «Dilo tú» y grabación.
const LEVELS = ["A1", "A2", "B1", "B2", "C1"];
const PAUSES = [
  [1.2, "Pausa corta"],
  [1.7, "Pausa larga"],
];

export default function ShadowingPanel() {
  const { getVal, setVal } = useProgress();
  const [level, setLevel] = useState(() => localStorage.getItem("shadow:lvl") || "A1");
  const [openId, setOpenId] = useState(null);
  const pick = (l) => {
    setLevel(l);
    try {
      localStorage.setItem("shadow:lvl", l);
    } catch {
      /* sin almacenamiento */
    }
  };
  const open = SHADOWING.find((p) => p.id === openId);
  if (open)
    return (
      <Drill
        passage={open}
        done={getVal("shadow:" + open.id)}
        onDone={() => setVal("shadow:" + open.id, "1")}
        onBack={() => {
          stop();
          setOpenId(null);
          document.querySelector(".content")?.scrollTo({ top: 0 });
        }}
      />
    );

  return (
    <div className="xp-body">
      <ol className="shadow-steps">
        <li>
          <b>Escucha</b> el pasaje entero una vez, leyendo.
        </li>
        <li>
          <b>Karaoke lento</b>: habla a la vez que la voz, siguiendo la palabra iluminada.
        </li>
        <li>
          <b>Karaoke natural</b>: lo mismo a velocidad real, hasta que no te quedes atrás.
        </li>
        <li>
          <b>Comprueba</b> con «Dilo tú» o grábate. Si una frase se atasca, practícala sola o en modo guiado.
        </li>
      </ol>
      <div className="pill-tabs" role="tablist" aria-label="Nivel">
        {LEVELS.map((l) => (
          <button key={l} role="tab" aria-selected={l === level} className={"pill" + (l === level ? " active" : "")} onClick={() => pick(l)}>
            {l}
          </button>
        ))}
      </div>
      <div className="xp-list">
        {SHADOWING.filter((p) => p.level === level).map((p) => (
          <button key={p.id} className="xp-card" onClick={() => setOpenId(p.id)}>
            <span className="xp-card-top">
              <span className="level-chip">{p.level}</span>
              <span className="xp-card-kind">{p.lines.length} frases</span>
            </span>
            <span className="xp-card-title">{p.title}</span>
            <span className="xp-card-es">{p.es}</span>
            {getVal("shadow:" + p.id) && <span className="xp-card-done">✓ practicado</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

const plainLine = (html) => html.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function Drill({ passage, onBack, done, onDone }) {
  const { playing, cursor, phase, speed, supported } = useTTS();
  const [pause, setPause] = useState(PAUSES[0][0]);
  const [count, setCount] = useState(0); // cuenta atrás 3-2-1 del karaoke
  const countRun = useRef(0);
  const gid = "shadow-" + passage.id;
  const last = useRef({ playing: null, cursor: null, phase: null });
  const linesRef = useRef(null);
  useEffect(
    () => () => {
      countRun.current++;
      stop();
    },
    []
  );

  // Fin del guiado o del karaoke: la secuencia llega al final por sí sola.
  useEffect(() => {
    const prev = last.current;
    const n = passage.lines.length - 1;
    if (playing === null && prev.cursor === n) {
      if (prev.playing === gid + "-g" && prev.phase === "repeat") onDone();
      if (prev.playing === gid + "-k") onDone();
    }
    last.current = { playing, cursor, phase };
  }, [playing, cursor, phase, gid, passage.lines.length, onDone]);

  const lines = passage.lines.map((text) => ({ text }));
  const running = playing?.startsWith(gid) || count > 0;
  const karaoke = playing === gid + "-k";
  const guided = () => speakSequence(gid + "-g", lines, { pauseFactor: pause, echoLast: true });
  const listenAll = () => speakSequence(gid + "-all", lines);
  const one = (i) => speakSequence(gid + "-" + i, [lines[i]], { pauseFactor: pause, echoLast: true });
  const startKaraoke = async () => {
    unlockAudio(); // dentro del toque (iOS)
    stop();
    const my = ++countRun.current;
    for (const n of [3, 2, 1]) {
      setCount(n);
      await wait(650);
      if (my !== countRun.current) return;
    }
    setCount(0);
    speakSequence(gid + "-k", lines);
  };
  const halt = () => {
    countRun.current++;
    setCount(0);
    stop();
  };
  const activeIdx =
    playing === gid + "-g" || playing === gid + "-all" || karaoke ? cursor : playing?.startsWith(gid) ? Number(playing.slice(gid.length + 1)) : -1;

  // La frase que suena en el karaoke, siempre centrada.
  useEffect(() => {
    if (!karaoke || cursor == null) return;
    const el = linesRef.current?.children[cursor];
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    el?.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
  }, [karaoke, cursor]);

  return (
    <div className="xp-body shadow-drill">
      <button className="xp-back" onClick={onBack}>
        ← Todos los pasajes
      </button>
      <header className="xp-head">
        <span className="level-chip">{passage.level}</span>
        <h2>{passage.title}</h2>
        <span className="xp-card-es">
          {passage.es}
          {done && " · ✓ practicado"}
        </span>
      </header>

      <div className="panel-note">
        <b>Fíjate en: </b>
        <RichText html={passage.focus} />
      </div>

      {supported && (
        <div className="shadow-controls">
          <div className="comp-rate" role="radiogroup" aria-label="Velocidad">
            {[
              ["slow", "Lento"],
              ["normal", "Natural"],
            ].map(([r, label]) => (
              <button key={r} role="radio" aria-checked={speed === r} className={speed === r ? "active" : ""} disabled={running} onClick={() => r !== speed && toggleSpeed()}>
                {label}
              </button>
            ))}
          </div>
          <div className="comp-rate" role="radiogroup" aria-label="Pausa para repetir (modo guiado)">
            {PAUSES.map(([p, label]) => (
              <button key={p} role="radio" aria-checked={pause === p} className={pause === p ? "active" : ""} disabled={running} onClick={() => setPause(p)}>
                {label}
              </button>
            ))}
          </div>
          <div className="shadow-actions">
            {running ? (
              <button className="shadow-btn is-stop" onClick={halt}>
                ■ Parar
              </button>
            ) : (
              <>
                <button className="shadow-btn" onClick={listenAll}>
                  Escuchar todo
                </button>
                <button className="shadow-btn" onClick={guided}>
                  Guiado con pausas
                </button>
                <button className="shadow-btn is-main" onClick={startKaraoke}>
                  ▶ Karaoke: habla a la vez
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {count > 0 && (
        <div className="kara-count" aria-live="assertive">
          <span key={count}>{count}</span>
          <small>prepárate para hablar a la vez</small>
        </div>
      )}

      {karaoke && <KaraMeter n={passage.lines.length} line={cursor} />}

      <ol className={"shadow-lines" + (karaoke ? " is-karaoke" : "")} ref={linesRef}>
        {passage.lines.map((line, i) => {
          const now = i === activeIdx && playing?.startsWith(gid);
          const kState = karaoke ? (i < cursor ? " kara-past" : i === cursor ? " kara-now" : " kara-next") : "";
          return (
            <li key={i} className={"shadow-line" + (now && !karaoke ? " is-" + (phase || "listen") : "") + kState}>
              <button className="shadow-one" onClick={() => one(i)} disabled={karaoke} title="Escuchar y repetir esta frase" aria-label="Escuchar y repetir esta frase">
                {i + 1}
              </button>
              <div className="shadow-main">
                {karaoke ? (
                  <KaraText text={plainLine(line)} state={i < cursor ? 1 : i === cursor ? "live" : 0} />
                ) : (
                  <RichText className="shadow-text" html={line} de="de" />
                )}
                {passage.notes?.[i] && !karaoke && <RichText as="p" className="shadow-note" html={passage.notes[i]} />}
              </div>
              {karaoke ? (
                i === cursor && <span className="shadow-cue kara-cue">¡a la vez!</span>
              ) : now ? (
                <span className="shadow-cue">{phase === "repeat" ? "¡repite!" : "escucha"}</span>
              ) : (
                <SpeechCheck text={line} compact />
              )}
            </li>
          );
        })}
      </ol>

      <Recorder key={passage.id} hint="Lee el pasaje en voz alta y escúchate después. La grabación se queda en este dispositivo." />
    </div>
  );
}

// Barra por frases del karaoke (pegada arriba): las dichas, llenas; la actual
// se va llenando con el audio.
function KaraMeter({ n, line }) {
  const f = useTTSProgress();
  return (
    <div className="kara-meter" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className={"kara-meter-seg" + (i < line ? " done" : "")}>
          {i === line && <span style={{ transform: `scaleX(${f})` }} />}
        </span>
      ))}
    </div>
  );
}

// Una frase del karaoke: las palabras ya dichas se rellenan de tinta, la que
// suena se ilumina y las siguientes esperan atenuadas. El avance (0–1) se
// reparte por palabras según su longitud, con un extra en las pausas de
// puntuación (la voz se detiene un poco ahí).
function KaraText({ text, state }) {
  const live = useTTSProgress();
  const f = state === "live" ? live : state;
  const words = text.split(/\s+/).filter(Boolean);
  const weights = words.map((w) => w.replace(/[^\p{L}\p{N}]/gu, "").length + 2 + (/[,;:–]$/.test(w) ? 3 : /[.!?]$/.test(w) ? 4 : 0));
  const total = weights.reduce((a, b) => a + b, 0) || 1;
  const pos = f * total;
  let acc = 0;
  return (
    <span className="shadow-text kara-text" lang="de">
      {words.map((w, i) => {
        const start = acc;
        acc += weights[i];
        const cls = pos >= acc ? " said" : pos > start ? " now" : "";
        const fill = cls === " now" ? (pos - start) / weights[i] : 0;
        return (
          <span key={i}>
            <span className={"kara-w" + cls} style={cls === " now" ? { "--fill": fill } : undefined}>
              {w}
            </span>{" "}
          </span>
        );
      })}
    </span>
  );
}

// Grabarse: micrófono → audio local (no se sube a ninguna parte).

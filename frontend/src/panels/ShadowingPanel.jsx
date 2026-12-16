import { useEffect, useRef, useState } from "react";
import { SHADOWING } from "../data/shadowing";
import { speakSequence, stop, toggleSpeed, useTTS } from "../tts";
import { useProgress } from "../progress";
import RichText from "../components/RichText";
import SpeechCheck from "../components/SpeechCheck";

// Shadowing: escuchar una frase → pausa proporcional → repetirla en voz alta.
// Modo guiado (todo el pasaje con pausas) o frase a frase; dos velocidades y
// dos largos de pausa; «Dilo tú» por frase y grabación local.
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
          <b>Frase a frase</b>: repite cada una hasta que salga sin pensar.
        </li>
        <li>
          <b>Guiado</b>: todo seguido con pausas, primero lento y luego natural.
        </li>
        <li>
          <b>Comprueba</b> con «Dilo tú» o grábate y compárate con el modelo.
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

function Drill({ passage, onBack, done, onDone }) {
  const { playing, cursor, phase, speed, supported } = useTTS();
  const [pause, setPause] = useState(PAUSES[0][0]);
  const gid = "shadow-" + passage.id;
  const last = useRef({ playing: null, cursor: null, phase: null });
  useEffect(() => () => stop(), []);

  // Fin del guiado: la secuencia termina tras la pausa de la última frase.
  useEffect(() => {
    const prev = last.current;
    if (prev.playing === gid + "-g" && playing === null && prev.cursor === passage.lines.length - 1 && prev.phase === "repeat") onDone();
    last.current = { playing, cursor, phase };
  }, [playing, cursor, phase, gid, passage.lines.length, onDone]);

  const lines = passage.lines.map((text) => ({ text }));
  const running = playing?.startsWith(gid);
  const guided = () => speakSequence(gid + "-g", lines, { pauseFactor: pause, echoLast: true });
  const listenAll = () => speakSequence(gid + "-all", lines);
  const one = (i) => speakSequence(gid + "-" + i, [lines[i]], { pauseFactor: pause, echoLast: true });
  const activeIdx = playing === gid + "-g" || playing === gid + "-all" ? cursor : running ? Number(playing.slice(gid.length + 1)) : -1;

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
          <div className="comp-rate" role="radiogroup" aria-label="Pausa para repetir">
            {PAUSES.map(([p, label]) => (
              <button key={p} role="radio" aria-checked={pause === p} className={pause === p ? "active" : ""} disabled={running} onClick={() => setPause(p)}>
                {label}
              </button>
            ))}
          </div>
          <div className="shadow-actions">
            {running ? (
              <button className="shadow-btn is-stop" onClick={stop}>
                ■ Parar
              </button>
            ) : (
              <>
                <button className="shadow-btn" onClick={listenAll}>
                  Escuchar todo
                </button>
                <button className="shadow-btn is-main" onClick={guided}>
                  ▶ Shadowing guiado
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <ol className="shadow-lines">
        {passage.lines.map((line, i) => {
          const now = i === activeIdx && running;
          return (
            <li key={i} className={"shadow-line" + (now ? " is-" + (phase || "listen") : "")}>
              <button className="shadow-one" onClick={() => one(i)} title="Escuchar y repetir esta frase" aria-label="Escuchar y repetir esta frase">
                {i + 1}
              </button>
              <div className="shadow-main">
                <RichText className="shadow-text" html={line} de="de" />
                {passage.notes?.[i] && <RichText as="p" className="shadow-note" html={passage.notes[i]} />}
              </div>
              {now ? <span className="shadow-cue">{phase === "repeat" ? "¡repite!" : "escucha"}</span> : <SpeechCheck text={line} compact />}
            </li>
          );
        })}
      </ol>

      <Recorder key={passage.id} />
    </div>
  );
}

// Grabarse: micrófono → audio local (no se sube a ninguna parte).
function Recorder() {
  const [state, setState] = useState("idle"); // idle | rec | done | error
  const [url, setUrl] = useState(null);
  const rec = useRef(null);
  const ok = typeof window !== "undefined" && !!navigator.mediaDevices?.getUserMedia && typeof window.MediaRecorder === "function";
  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url);
      rec.current?.stream?.getTracks().forEach((t) => t.stop());
    },
    [url]
  );
  if (!ok) return null;

  const start = async () => {
    try {
      stop();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      const chunks = [];
      mr.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      mr.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: mr.mimeType || "audio/webm" });
        setUrl((old) => {
          if (old) URL.revokeObjectURL(old);
          return URL.createObjectURL(blob);
        });
        setState("done");
      };
      rec.current = mr;
      mr.start();
      setState("rec");
    } catch {
      setState("error");
    }
  };

  return (
    <div className="shadow-rec">
      <span className="lx-label">grábate</span>
      <p>Lee el pasaje en voz alta y escúchate después. La grabación se queda en este dispositivo.</p>
      <div className="shadow-rec-row">
        {state === "rec" ? (
          <button className="shadow-btn is-stop" onClick={() => rec.current?.state === "recording" && rec.current.stop()}>
            ■ Terminar
          </button>
        ) : (
          <button className="shadow-btn" onClick={start}>
            ● {state === "done" ? "Grabar otra vez" : "Grabar"}
          </button>
        )}
        {state === "done" && url && <audio controls src={url} className="shadow-audio" />}
        {state === "error" && <span className="say-err">No se pudo usar el micrófono (revisa el permiso).</span>}
      </div>
    </div>
  );
}

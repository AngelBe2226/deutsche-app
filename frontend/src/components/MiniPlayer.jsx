import { useEffect, useRef, useState } from "react";
import { seek, skip, stop, togglePause, toggleSpeed, useTTS, useTTSProgress } from "../tts";

// Mini reproductor: aparece abajo mientras suena cualquier audio de la web.
// Muestra la frase que suena y permite pausar, ir a la frase anterior o a la
// siguiente, mover la barra (con voz real), cambiar la velocidad o quitarlo.
export default function MiniPlayer() {
  const { playing, paused, cursor, total, text, speed } = useTTS();
  // Se queda montado un instante al terminar, para animar la salida.
  const [shown, setShown] = useState(null);
  const leaving = shown && !playing;
  useEffect(() => {
    if (playing) setShown({ text, cursor, total });
    else if (shown) {
      const t = setTimeout(() => setShown(null), 320);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, text, cursor, total]);

  // Atajos: espacio pausa (si no se está escribiendo), Esc lo quita.
  useEffect(() => {
    if (!playing) return;
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target?.isContentEditable) return;
      if (e.key === "Escape") stop();
      else if (e.key === " " && e.target === document.body) {
        e.preventDefault();
        togglePause();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [playing]);

  if (!shown) return null;
  const info = playing ? { text, cursor, total } : shown;
  const multi = info.total > 1;

  return (
    <div className={"mini-player" + (leaving ? " is-leaving" : "") + (paused ? " is-paused" : "")} role="region" aria-label="Reproductor de audio">
      <Bars paused={paused} />
      <div className="mp-main">
        <p className="mp-text" lang="de" title={info.text}>
          {info.text || "…"}
        </p>
        <div className="mp-meta">
          {multi && (
            <span className="mp-count">
              {info.cursor + 1} / {info.total}
            </span>
          )}
          <button className="mp-speed" onClick={toggleSpeed} title="Cambiar la velocidad (se aplica a la siguiente frase)">
            {speed === "slow" ? "Lento" : "Normal"}
          </button>
        </div>
        <Progress />
      </div>
      <div className="mp-ctrls">
        <button className="mp-btn" onClick={() => skip(-1)} aria-label={multi ? "Frase anterior" : "Desde el principio"} title={multi ? "Anterior" : "Otra vez"}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M7 6v12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M18 6.5v11a.6.6 0 0 1-.9.5L9.4 12.5a.6.6 0 0 1 0-1l7.7-5.5a.6.6 0 0 1 .9.5z" fill="currentColor" />
          </svg>
        </button>
        <button className="mp-btn mp-play" onClick={togglePause} aria-label={paused ? "Reanudar" : "Pausar"} title={paused ? "Reanudar (espacio)" : "Pausar (espacio)"}>
          {paused ? (
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M8 5.6v12.8a.7.7 0 0 0 1.05.6l10.2-6.4a.7.7 0 0 0 0-1.2L9.05 5a.7.7 0 0 0-1.05.6z" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <rect x="6.5" y="5" width="4" height="14" rx="1.3" fill="currentColor" />
              <rect x="13.5" y="5" width="4" height="14" rx="1.3" fill="currentColor" />
            </svg>
          )}
        </button>
        {multi && (
          <button className="mp-btn" onClick={() => skip(1)} aria-label="Frase siguiente" title="Siguiente">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M17 6v12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M6 6.5v11a.6.6 0 0 0 .9.5l7.7-5.5a.6.6 0 0 0 0-1L6.9 6A.6.6 0 0 0 6 6.5z" fill="currentColor" />
            </svg>
          </button>
        )}
        <button className="mp-btn mp-close" onClick={stop} aria-label="Quitar el audio" title="Quitar (Esc)">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}

// Barra de avance de la frase: se puede pulsar o arrastrar para saltar.
function Progress() {
  const f = useTTSProgress();
  const ref = useRef(null);
  const at = (e) => {
    const r = ref.current.getBoundingClientRect();
    return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
  };
  return (
    <div
      ref={ref}
      className="mp-bar"
      role="slider"
      aria-label="Avance de la frase"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(f * 100)}
      tabIndex={0}
      onPointerDown={(e) => {
        ref.current.setPointerCapture?.(e.pointerId);
        seek(at(e));
      }}
      onPointerMove={(e) => e.buttons === 1 && seek(at(e))}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") seek(Math.min(1, f + 0.1));
        if (e.key === "ArrowLeft") seek(Math.max(0, f - 0.1));
      }}
    >
      <span style={{ transform: `scaleX(${f})` }} />
    </div>
  );
}

// Ecualizador: late mientras suena y se queda quieto en pausa.
function Bars({ paused }) {
  return (
    <span className={"mp-bars" + (paused ? " is-paused" : "")} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

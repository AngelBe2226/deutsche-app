import { useEffect, useRef, useState } from "react";
import { stop } from "../tts";

// Grabadora local (MediaRecorder): graba, para y reproduce. Nada sale del
// dispositivo. Se oculta si el navegador no permite grabar.
export default function Recorder({ hint }) {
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
      {hint && <p>{hint}</p>}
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

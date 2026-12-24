import { useEffect, useRef, useState } from "react";
import { stop as stopAudio } from "../tts";
import { fmtPct } from "../format";

// «Dilo tú»: reconocimiento de voz del navegador (Web Speech API, de-DE).
// Compara lo que entiende con la frase modelo palabra a palabra (subsecuencia
// común más larga) y da una nota. El reconocimiento lo hace el sistema o el
// navegador (suele necesitar conexión); sin soporte, no se muestra.
const SR = typeof window !== "undefined" ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
export const speechCheckSupported = () => !!SR;

const NUM = { 0: "null", 1: "eins", 2: "zwei", 3: "drei", 4: "vier", 5: "fünf", 6: "sechs", 7: "sieben", 8: "acht", 9: "neun", 10: "zehn", 12: "zwölf", 20: "zwanzig" };
const norm = (w) => w.replace(/ß/g, "ss");
const words = (t) =>
  String(t)
    .replace(/<[^>]*>/g, " ")
    .toLowerCase()
    .replace(/[^a-zäöüß0-9 ]+/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => NUM[w] || w);

function compare(target, heard) {
  const a = words(target);
  const b = words(heard);
  const A = a.map(norm);
  const Bn = b.map(norm);
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--) dp[i][j] = A[i] === Bn[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ok = new Array(a.length).fill(false);
  let i = 0,
    j = 0;
  while (i < a.length && j < b.length) {
    if (A[i] === Bn[j]) (ok[i] = true), i++, j++;
    else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  const score = a.length ? Math.round((ok.filter(Boolean).length / a.length) * 100) : 0;
  return { tokens: a, ok, score };
}

export default function SpeechCheck({ text, compact = false }) {
  const [state, setState] = useState("idle"); // idle | listening | done | error
  const [result, setResult] = useState(null);
  const [heard, setHeard] = useState("");
  const rec = useRef(null);
  useEffect(() => () => rec.current?.abort?.(), []);
  if (!SR) return null;

  const start = () => {
    stopAudio();
    rec.current?.abort?.();
    const r = new SR();
    r.lang = "de-DE";
    r.interimResults = false;
    r.maxAlternatives = 3;
    r.onresult = (e) => {
      // De las alternativas, la que mejor encaja con el modelo.
      let best = null;
      let bestHeard = "";
      for (const h of [...e.results[0]].map((x) => x.transcript)) {
        const c = compare(text, h);
        if (!best || c.score > best.score) (best = c), (bestHeard = h);
      }
      setResult(best);
      setHeard(bestHeard);
      setState("done");
    };
    r.onerror = (e) => setState(e.error === "no-speech" || e.error === "aborted" ? "idle" : "error");
    r.onend = () => setState((s) => (s === "listening" ? "idle" : s));
    rec.current = r;
    setResult(null);
    setState("listening");
    try {
      r.start();
    } catch {
      setState("error");
    }
  };

  const grade = !result ? "" : result.score >= 90 ? "great" : result.score >= 65 ? "good" : "low";
  return (
    <div className={"say" + (compact ? " say--compact" : "")}>
      <button
        className={"say-btn" + (state === "listening" ? " is-on" : "")}
        onClick={state === "listening" ? () => rec.current?.stop() : start}
        title="Dilo tú: la app comprueba tu pronunciación"
        aria-label="Dilo tú: comprobar mi pronunciación"
      >
        <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
          <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z M5 11a7 7 0 0 0 14 0 M12 18v3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        {!compact && <span>{state === "listening" ? "Te escucho…" : "Dilo tú"}</span>}
      </button>
      {state === "error" && <span className="say-err">Sin micrófono o sin conexión.</span>}
      {result && (
        <div className={"say-result is-" + grade}>
          <span className="say-score">{fmtPct(result.score)}</span>
          <span className="say-words">
            {result.tokens.map((w, k) => (
              <span key={k} className={result.ok[k] ? "say-ok" : "say-miss"}>
                {w}
              </span>
            ))}
          </span>
          {heard && <span className="say-heard">Entendí: «{heard}»</span>}
        </div>
      )}
    </div>
  );
}

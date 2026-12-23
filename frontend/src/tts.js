import { useSyncExternalStore } from "react";
import { audioEnabled, pauseClip, playClip, resumeClip, seekClip, stopClip, unlockAudio } from "./audio/player";
import { speakable } from "./audio/texts.js";

// Motor de voz (TTS) sobre la Web Speech API del navegador, con voz alemana.
// Un único "store" global: qué se está leyendo ahora y a qué velocidad, para
// que cada botón sepa si animarse y el selector de velocidad sea compartido.

export const RATES = { normal: 0.95, slow: 0.7 };
const hasSynth = typeof window !== "undefined" && "speechSynthesis" in window;
// Hay voz si hay audios generados (R2) o voz del sistema.
const supported = hasSynth || audioEnabled();

let state = {
  playing: null, // id del botón que está sonando
  cursor: null, // en una secuencia, índice de la frase que suena
  total: 0, // frases de la secuencia
  text: "", // frase que suena (para el mini reproductor)
  paused: false,
  speed: readSpeed(),
  hasVoice: false,
};
const listeners = new Set();
const emit = () => listeners.forEach((l) => l());
const set = (patch) => {
  state = { ...state, ...patch };
  emit();
};

function readSpeed() {
  try {
    return localStorage.getItem("tts-speed") === "slow" ? "slow" : "normal";
  } catch (e) {
    return "normal";
  }
}

// Elige la mejor voz alemana disponible: las "premium/enhanced" de macOS y
// las de Google suenan mucho más naturales que las básicas. `voices[0]` es la
// voz principal; `altVoice` es una segunda voz (preferiblemente masculina)
// para dar un timbre distinto a cada personaje de un diálogo.
let voice = null;
let altVoice = null;
function pickVoice() {
  const voices = window.speechSynthesis.getVoices().filter((v) => /^de(-|_|$)/i.test(v.lang));
  if (!voices.length) return;
  const score = (v) =>
    (/premium|enhanced|natural|neural/i.test(v.name) ? 8 : 0) +
    (/google/i.test(v.name) ? 4 : 0) +
    (/anna|petra|helena|markus|yannick/i.test(v.name) ? 3 : 0) +
    (/de-DE/i.test(v.lang) ? 2 : 0) +
    (v.localService ? 1 : 0);
  const ranked = voices.sort((a, b) => score(b) - score(a));
  voice = ranked[0];
  altVoice =
    ranked.find((v) => v !== voice && /markus|yannick|viktor|martin|male|mann|reed|eddy/i.test(v.name)) ||
    ranked.find((v) => v !== voice && !/grandma|grandpa|rocko|shelley|sandy|flo/i.test(v.name)) ||
    null;
  set({ hasVoice: true });
}
if (hasSynth) {
  pickVoice();
  window.speechSynthesis.addEventListener?.("voiceschanged", pickVoice);
}

function utterance(text, alt = false) {
  const u = new SpeechSynthesisUtterance(text);
  const v = alt ? altVoice || voice : voice;
  u.lang = v?.lang || "de-DE";
  if (v) u.voice = v;
  // Sin segunda voz, el otro personaje se distingue al menos por el tono.
  if (alt && !altVoice) u.pitch = 0.8;
  u.rate = RATES[state.speed];
  return u;
}

// Texto plano y frases de ejercicios: funciones puras compartidas con el
// generador de audios (audio/texts.js).
export { plainText, germanCells, isGerman, quizSentence } from "./audio/texts.js";

// ---- Reproducción: voz real (MP3 de Piper en R2) y, si falta, la del sistema ----
let runId = 0;
let seq = null; // { id, list, opts } de lo que suena

// Avance dentro de la frase actual (0–1): store aparte, porque cambia en cada
// fotograma y no queremos repintar todos los botones «escuchar».
let frac = 0;
let mp3 = false; // la frase actual suena como MP3 (se puede saltar dentro)
const progListeners = new Set();
const setFrac = (f) => {
  frac = f;
  progListeners.forEach((l) => l());
};

// Pausa: la secuencia espera aquí entre frases y durante las pausas del eco.
let gate = null;
const waitIfPaused = () => (state.paused ? new Promise((r) => (gate = r)) : null);
async function sleep(ms, isCurrent) {
  let left = ms;
  while (left > 0 && isCurrent()) {
    if (state.paused) await waitIfPaused();
    const step = Math.min(100, left);
    await new Promise((r) => setTimeout(r, step));
    left -= step;
  }
}

function speakSystem(text, alt, isCurrent) {
  return new Promise((resolve) => {
    if (!hasSynth || !isCurrent()) return resolve();
    const u = utterance(text, alt);
    // Sin MP3 no hay tiempo exacto: el avance sale de los límites de palabra
    // (onboundary) y, si el navegador no los da, de una estimación.
    const est = Math.max(900, text.length * 62) / RATES[state.speed];
    const t0 = Date.now();
    let paused = 0;
    let pausedAt = 0;
    const iv = setInterval(() => {
      if (state.paused) {
        if (!pausedAt) pausedAt = Date.now();
        return;
      }
      if (pausedAt) (paused += Date.now() - pausedAt), (pausedAt = 0);
      if (isCurrent()) setFrac(Math.max(frac, Math.min(0.97, (Date.now() - t0 - paused) / est)));
    }, 60);
    u.onboundary = (e) => {
      if (isCurrent() && e.charIndex != null) setFrac(Math.max(frac, e.charIndex / text.length));
    };
    const end = () => {
      clearInterval(iv);
      if (isCurrent()) setFrac(1);
      resolve();
    };
    u.onend = end;
    u.onerror = end;
    window.speechSynthesis.speak(u);
  });
}

// Dice un texto: MP3 si existe; si no, la voz del sistema.
// El texto pasa antes por speakable(): el mismo que usó el generador.
async function sayOne(raw, alt, isCurrent) {
  const text = speakable(raw);
  if (!text) return;
  setFrac(0);
  mp3 = true;
  const ok = await playClip(text, { rate: state.speed === "slow" ? 0.8 : 1, isCurrent, onProgress: (f) => isCurrent() && setFrac(f) });
  if (!ok && isCurrent()) {
    mp3 = false;
    await speakSystem(text, alt, isCurrent);
  }
}

export function speak(id, text) {
  speakSequence(id, [{ text }]);
}

// Lee varias frases seguidas (p. ej. un diálogo). `alt: true` usa la segunda
// voz del sistema cuando no hay MP3. `state.cursor` indica qué elemento está
// sonando, para resaltarlo. Pulsar el mismo botón mientras suena lo detiene.
export function speakSequence(id, items, opts = {}) {
  if (!supported || !items?.length) return;
  if (state.playing === id) {
    stop();
    return;
  }
  unlockAudio(); // dentro del gesto: necesario en iOS
  stop();
  const list = items.filter((it) => it.text);
  if (!list.length) return;
  seq = { id, list, opts };
  runFrom(0);
}

function runFrom(start) {
  const { id, list, opts } = seq;
  const { pauseFactor = 0, echoLast = false } = opts;
  const my = ++runId;
  const isCurrent = () => my === runId;
  set({ playing: id, cursor: start, total: list.length, text: plain(list[start].text), paused: false });
  (async () => {
    for (let i = start; i < list.length; i++) {
      if (!isCurrent()) return;
      if (state.paused) await waitIfPaused();
      if (!isCurrent()) return;
      set({ cursor: i, phase: "listen", text: plain(list[i].text) });
      const t0 = Date.now();
      await sayOne(list[i].text, list[i].alt, isCurrent);
      // Modo eco: hueco proporcional a la frase para repetirla en voz alta
      // (también tras la última si `echoLast`: shadowing).
      if (pauseFactor && isCurrent() && (echoLast || i < list.length - 1)) {
        set({ phase: "repeat" });
        await sleep(Math.max(1500, (Date.now() - t0) * pauseFactor), isCurrent);
      }
    }
    if (isCurrent()) finish();
  })();
}

const plain = (t) => speakable(t) || "";

function finish() {
  seq = null;
  setFrac(0);
  set({ playing: null, cursor: null, phase: null, total: 0, text: "", paused: false });
}

// Modo eco (método de grabación con pausas): dice cada frase y deja un hueco
// para que la repitas en voz alta antes de pasar a la siguiente.
export function speakEcho(id, texts, pauseFactor = 1.3) {
  speakSequence(
    id,
    texts.filter(Boolean).map((text) => ({ text })),
    { pauseFactor }
  );
}

function cutAudio() {
  stopClip();
  if (hasSynth) {
    window.speechSynthesis.resume(); // Safari: si estaba en pausa, la siguiente frase no sonaría
    window.speechSynthesis.cancel();
  }
}

export function stop() {
  runId++;
  cutAudio();
  const g = gate;
  gate = null;
  if (g) g();
  finish();
}

// ---- Mando del mini reproductor ----
export function pause() {
  if (!state.playing || state.paused) return;
  set({ paused: true });
  pauseClip();
  if (hasSynth) window.speechSynthesis.pause();
}
export function resume() {
  if (!state.paused) return;
  set({ paused: false });
  resumeClip();
  if (hasSynth) window.speechSynthesis.resume();
  const g = gate;
  gate = null;
  if (g) g();
}
export const togglePause = () => (state.paused ? resume() : pause());

// Salta a la frase anterior / siguiente de la secuencia. Hacia atrás, si la
// frase ya va avanzada, vuelve a su principio (como en cualquier reproductor).
export function skip(delta) {
  if (!seq || state.cursor == null) return;
  let to = state.cursor + delta;
  if (delta < 0 && frac > 0.25) to = state.cursor;
  if (to >= seq.list.length) return stop();
  to = Math.max(0, to);
  const g = gate;
  gate = null;
  runId++; // corta el bucle actual
  cutAudio();
  if (g) g();
  runFrom(to);
}

// Mover la barra: dentro del MP3 se salta al punto; con la voz del sistema no
// se puede, así que se reinicia la frase.
export function seek(f) {
  if (!state.playing) return;
  if (mp3) seekClip(f);
  else if (f < 0.1) skip(0);
}

export function toggleSpeed() {
  const next = state.speed === "slow" ? "normal" : "slow";
  try {
    localStorage.setItem("tts-speed", next);
  } catch (e) {
    /* sin almacenamiento: dura hasta recargar */
  }
  set({ speed: next });
}

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export function useTTS() {
  return { ...useSyncExternalStore(subscribe, () => state), supported };
}
const subscribeProg = (l) => {
  progListeners.add(l);
  return () => progListeners.delete(l);
};
// Avance de la frase actual (0–1), para barras y karaoke.
export function useTTSProgress() {
  return useSyncExternalStore(subscribeProg, () => frac);
}

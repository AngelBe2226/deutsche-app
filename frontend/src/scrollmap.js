import { useSyncExternalStore } from "react";

// Mapa de lectura: qué parte de la página estás viendo, a tres escalas a la
// vez (dentro del epígrafe, dentro del capítulo y en el temario).
//
// Los valores continuos van en variables CSS en <html>, para que barras y
// rellenos se muevan con el scroll sin volver a pintar React:
//   --read  0…1  cuánto del epígrafe abierto ha entrado ya en pantalla
//   --page  0…1  progreso de scroll de la página entera
// Los discretos (apartado actual, cabecera fuera de vista, final cerca…)
// van en un pequeño almacén al que se suscriben los componentes y solo
// cambian cuando cruzan un umbral.

// Apartados de un epígrafe, en el orden en que aparecen.
const LANDMARKS = [
  [".rule-box", "Regla"],
  [".lesson", "Apuntes"],
  [".note-why", "Por qué"],
  [".vocab", "Vocabulario"],
  [".scenario", "Escena"],
  [".dialog", "Diálogo"],
  [".roleplay", "Juego de rol"],
  [".reading", "Lectura"],
  [".syntax", "Sintaxis"],
  [".writing", "Escritura"],
  [".examples", "Ejemplos"],
  [".table-wrap", "Tabla"],
  [".quizzes", "Ejercicios"],
];
const TOPBAR = 56;

let state = { landmarks: [], current: null, heroOut: false, ready: false, scrolled: false, hasSection: false };
let els = new Map(); // key → elemento (para saltar a él)
const subs = new Set();
const subscribe = (f) => (subs.add(f), () => subs.delete(f));
const emit = (patch) => {
  let changed = false;
  for (const k in patch) if (patch[k] !== state[k]) changed = true;
  if (!changed) return;
  state = { ...state, ...patch };
  subs.forEach((f) => f());
};
// Con selector, el componente solo se repinta cuando cambia lo que lee.
export const useScrollMap = (sel = (s) => s) => useSyncExternalStore(subscribe, () => sel(state));

const clamp = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Lee los apartados del epígrafe abierto (se rehace al cambiar de epígrafe).
function readLandmarks(card) {
  els = new Map();
  if (!card) return [];
  const found = [];
  for (const [sel, label] of LANDMARKS)
    card.querySelectorAll(sel).forEach((el) => {
      if (el.parentElement?.closest(LANDMARKS.map((l) => l[0]).join(","))) return; // anidados: no
      found.push({ el, label, level: 1 });
      if (sel === ".lesson")
        el.querySelectorAll(".lesson-h").forEach((h) => found.push({ el: h, label: h.textContent.trim(), level: 2 }));
    });
  // Orden real en la página y numeración de repetidos («Tabla 2»).
  found.sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  const count = {};
  return found.map((f, i) => {
    const key = "lm" + i;
    els.set(key, f.el);
    if (f.level === 1) count[f.label] = (count[f.label] || 0) + 1;
    return { key, label: f.label, level: f.level, n: f.level === 1 ? count[f.label] : 0 };
  }).map((lm, i, all) => {
    const total = all.filter((x) => x.level === 1 && x.label === lm.label).length;
    return total > 1 && lm.level === 1 ? { ...lm, label: `${lm.label} ${lm.n}` } : lm;
  });
}

// Lleva un apartado a la vista.
export function jumpTo(key) {
  const el = els.get(key);
  if (el) el.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
}
export function scrollToTop() {
  document.querySelector(".content")?.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" });
}

// Arranca el mapa sobre el contenedor con scroll (.content).
export function startScrollMap(root) {
  const html = document.documentElement.style;
  let frame = 0;
  let card = null;

  const measure = () => {
    frame = 0;
    const box = root.getBoundingClientRect();
    const top = box.top + TOPBAR;
    const max = root.scrollHeight - root.clientHeight;
    html.setProperty("--page", max > 0 ? clamp(root.scrollTop / max).toFixed(4) : "0");

    const nowCard = root.querySelector(".sections .section-card");
    if (nowCard !== card) {
      card = nowCard;
      emit({ landmarks: readLandmarks(card), hasSection: !!card });
    }
    let read = 0;
    let current = null;
    if (card) {
      const r = card.getBoundingClientRect();
      // 0 cuando el epígrafe asoma por abajo, 1 cuando se ve su final.
      read = clamp((box.bottom - r.top) / r.height);
      // Actual: el último apartado cuyo comienzo ya ha subido hasta cerca de
      // la barra superior. Al llegar al final de la página, el último que se
      // vea (los de abajo nunca llegan arriba).
      const atEnd = root.scrollTop >= max - 4;
      const line = atEnd ? box.bottom - 40 : top + 48;
      for (const [key, el] of els) if (el.getBoundingClientRect().top <= line) current = key;
      if (!current && els.size) current = els.keys().next().value;
    }
    html.setProperty("--read", read.toFixed(4));
    const hero = root.querySelector(".hero");
    emit({
      current,
      heroOut: hero ? hero.getBoundingClientRect().bottom < top : root.scrollTop > 160,
      ready: read > 0.92,
      scrolled: root.scrollTop > 600,
    });
  };
  const queue = () => frame || (frame = requestAnimationFrame(measure));

  root.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  // Cambios de contenido (otro epígrafe, otro capítulo, imágenes…).
  const mo = new MutationObserver(queue);
  mo.observe(root, { childList: true, subtree: true });
  queue();
  return () => {
    root.removeEventListener("scroll", queue);
    window.removeEventListener("resize", queue);
    mo.disconnect();
    cancelAnimationFrame(frame);
  };
}

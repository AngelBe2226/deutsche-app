// Ruta personalizada y plan de hoy.
//
// La ruta parte del nivel de la prueba (progress «placement») y une, en este
// orden: (1) refuerzo — los epígrafes que fallaste en la prueba y los que
// llevas con pocos aciertos —, (2) los epígrafes de tu nivel y (3) los de tu
// objetivo, siguiendo el orden del Recorrido.
//
// El plan de hoy se fija una vez al día (progress «route:today») para que no
// cambie mientras lo haces. Las tareas medibles (repaso, epígrafes,
// simulacro) se marcan solas; las demás, a mano. Sin rachas ni puntos.
import { useEffect, useMemo } from "react";
import { useProgress } from "./progress";
import { useAllBlocks } from "./useAllBlocks";
import { STAGES } from "./data/journey";
import { EXAMS } from "./data/exams";
import { parse as parseSrs } from "./srs";

export const K_PLACEMENT = "placement";
export const K_TODAY = "route:today";
export const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const SKIP_BLOCKS = new Set(["19", "20"]);
const DAY = 24 * 60 * 60 * 1000;

export function parseJSON(raw) {
  try {
    const v = raw ? JSON.parse(raw) : null;
    return v && typeof v === "object" ? v : null;
  } catch {
    return null;
  }
}

export const todayStr = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

// Niveles que cubre la ruta: el tuyo y tu objetivo.
export function routeLevels(p) {
  if (!p) return [];
  if (!p.level) return ["A1"];
  if (p.level === "C1") return ["C1", "C2"];
  return [...new Set([p.level, p.target || p.level])];
}

// Estado de un epígrafe a partir de sus ejercicios.
export function sectionStatus(sec, progress) {
  const total = sec.quiz.length;
  let answered = 0,
    correct = 0;
  for (const q of sec.quiz) {
    const v = progress[q.id];
    if (v == null) continue;
    answered++;
    if (parseInt(v, 10) === q.correctIndex) correct++;
  }
  const acc = answered ? correct / answered : null;
  let status = answered === 0 ? "todo" : "started";
  if (answered === total) status = acc >= 0.6 ? "done" : "weak";
  else if (answered >= 5 && acc < 0.5) status = "weak";
  return { total, answered, correct, acc, status };
}

// Orden del Recorrido: etapa → bloque → epígrafe.
function blockOrder(blocks) {
  const order = STAGES.flatMap((s) => s.blocks);
  for (const b of blocks) if (!order.includes(b.block)) order.push(b.block);
  return order;
}

export function buildRoute(blocks, progress, placement) {
  if (!blocks || !placement) return null;
  const levels = routeLevels(placement);
  const byNum = Object.fromEntries(blocks.map((b) => [b.block, b]));
  const items = [];
  for (const num of blockOrder(blocks)) {
    const b = byNum[num];
    if (!b || SKIP_BLOCKS.has(num)) continue;
    for (const s of b.sections || []) {
      if (!s.quiz?.length) continue;
      items.push({ block: b.block, blockTitle: b.title, idx: s.idx, title: s.title, level: s.level, ...sectionStatus(s, progress) });
    }
  }
  const byIdx = Object.fromEntries(items.map((it) => [it.idx, it]));

  const reinforce = [];
  const seen = new Set();
  for (const idx of placement.miss || []) {
    const it = byIdx[idx];
    if (it && !seen.has(idx)) reinforce.push({ ...it, why: "Lo fallaste en la prueba" }), seen.add(idx);
  }
  for (const it of items)
    if (it.status === "weak" && !seen.has(it.idx)) reinforce.push({ ...it, why: "Pocos aciertos por ahora" }), seen.add(it.idx);

  const groups = [];
  if (reinforce.length) groups.push({ id: "reinforce", label: "Refuerzo", sub: "Fallos de la prueba y epígrafes con pocos aciertos", items: reinforce });
  for (const lv of levels) {
    const list = items.filter((it) => it.level === lv && !seen.has(it.idx));
    if (list.length)
      groups.push({
        id: lv,
        label: lv,
        sub: lv === placement.level ? "Tu nivel: consolídalo" : "Tu objetivo",
        items: list,
      });
  }
  const all = groups.flatMap((g) => g.items);
  const done = all.filter((it) => it.status === "done").length;
  const next = all.find((it) => it.status !== "done") || null;
  return { levels, groups, all, done, total: all.length, next, reinforce };
}

// ---------- Plan de hoy ----------

export const PLAN_MINUTES = [10, 20, 40];

const EXTRAS = [
  { kind: "listening", panel: "listening", label: "Escucha", title: "Una audición", why: "Entrena el oído con un audio de tu nivel", min: 8 },
  { kind: "vocabulary", panel: "vocabulary", label: "Vocabulario", title: "Un tema de vocabulario", why: "Ponte a prueba con «tapar el español» y añádelo al repaso", min: 8 },
  { kind: "shadowing", panel: "shadowing", label: "Pronunciación", title: "Un texto de shadowing", why: "Repite en voz alta a la vez que el audio", min: 6 },
  { kind: "reading", panel: "reading", label: "Lectura", title: "Una lectura graduada", why: "Lee un texto de tu nivel y responde", min: 10 },
  { kind: "conversation", panel: "conversation", label: "Hablar", title: "Una conversación guiada", why: "Responde en voz alta a un personaje", min: 8 },
  { kind: "trivia", panel: "trivia", label: "Curiosidades", title: "Cinco curiosidades de Alemania y Suiza", why: "Idioma y cultura en pequeñas dosis", min: 5 },
  { kind: "writing", panel: "writing", label: "Escritura", title: "Un ejercicio del taller de escritura", why: "Escribe unas líneas con un modelo al lado", min: 10 },
];

// Repasos hechos hoy (respuestas del Repaso, no primeras respuestas).
export function reviewedToday(progress) {
  const from = startOfToday();
  let n = 0;
  for (const [k, v] of Object.entries(progress)) {
    if (!k.startsWith("srs:")) continue;
    const st = parseSrs(v);
    if (st && st.last >= from && (st.reps >= 2 || k.startsWith("srs:v"))) n++;
  }
  return n;
}

function examPartFor(level, progress) {
  const exam = EXAMS.find((e) => e.level === level);
  if (!exam) return null;
  const part = exam.parts.find((p) => !progress["exam:" + p.id]) || null;
  return part ? { id: part.id, title: part.title, level } : null;
}

export function makePlan({ route, minutes, dueCount, progress, placement, date = todayStr() }) {
  const tasks = [];
  const cap = minutes <= 10 ? 8 : minutes <= 20 ? 15 : 25;
  if (dueCount > 0) {
    const n = Math.min(dueCount, cap);
    tasks.push({ id: "review", kind: "review", label: "Repaso", title: `Repasa ${n} ${n === 1 ? "tarjeta" : "tarjetas"}`, why: "Lo que estás a punto de olvidar", n, min: Math.max(2, Math.round(n * 0.3)) });
  }
  const pending = (list) => list.filter((it) => it.status !== "done");
  const reinf = route ? pending(route.reinforce) : [];
  const core = route ? pending(route.all.filter((it) => !route.reinforce.includes(it))) : [];
  const secTask = (it, kind) => ({
    id: `sec:${it.idx}`,
    kind,
    label: kind === "reinforce" ? "Refuerzo" : "Avanza",
    title: `${it.idx} · ${it.title}`,
    why: kind === "reinforce" ? it.why : `${it.blockTitle} · ${it.level}`,
    block: it.block,
    idx: it.idx,
    min: 8,
  });
  const nSections = minutes <= 20 ? 1 : 2;
  const picks = [];
  if (reinf[0]) picks.push(secTask(reinf[0], "reinforce"));
  for (const it of core) {
    if (picks.length >= nSections) break;
    picks.push(secTask(it, "advance"));
  }
  if (picks.length < nSections) for (const it of reinf.slice(1)) if (picks.length < nSections) picks.push(secTask(it, "reinforce"));
  tasks.push(...picks.slice(0, nSections));

  // Extras: rotan cada día. Con 40 min, una parte del simulacro de tu objetivo.
  const nExtras = minutes <= 10 ? 0 : minutes <= 20 ? 1 : 2;
  const dayN = Math.floor(new Date(date + "T12:00:00").getTime() / DAY);
  const target = placement?.target || "A1";
  if (minutes >= 40 && ["A2", "B1", "B2", "C1"].includes(target)) {
    const part = examPartFor(target, progress);
    if (part)
      tasks.push({ id: `exam:${part.id}`, kind: "exam", label: "Simulacro", title: `Simulacro ${part.level}: ${part.title}`, why: "Una parte del examen de tu objetivo", part: part.id, min: 15 });
  }
  // El simulacro ocupa el hueco de los dos extras.
  const have = tasks.some((t) => t.kind === "exam") ? 2 : 0;
  const lvl = placement?.level || "A1";
  for (let i = 0; i < nExtras - have; i++) {
    const e = EXTRAS[(dayN + i * 2) % EXTRAS.length];
    tasks.push({ id: `x:${e.kind}`, ...e, title: e.kind === "trivia" ? e.title : `${e.title} · ${lvl}` });
  }
  return { date, minutes, tasks, manual: {}, due0: dueCount };
}

// Estado de una tarea: { done, auto, frac }.
export function taskState(task, plan, ctx) {
  const manual = !!plan.manual?.[task.id];
  if (task.kind === "review") {
    const r = ctx.reviewed;
    const done = r >= task.n || ctx.dueCount === 0;
    return { done: done || manual, auto: done, frac: Math.min(1, r / task.n) };
  }
  if (task.kind === "reinforce" || task.kind === "advance") {
    const it = ctx.route?.all.find((x) => x.idx === task.idx);
    const done = !!it && it.status === "done";
    return { done: done || manual, auto: done, frac: it ? it.answered / it.total : 0, item: it };
  }
  if (task.kind === "exam") {
    const r = parseJSON(ctx.progress["exam:" + task.part]);
    const done = !!r && r.at && new Date(r.at).getTime() >= startOfToday();
    return { done: done || manual, auto: done, frac: done ? 1 : 0 };
  }
  return { done: manual, auto: false, frac: manual ? 1 : 0 };
}

// Hook común (panel de la ruta e Inicio): ruta, plan de hoy y su estado.
export function useTodayPlan(index, dueCount) {
  const { progress, getVal, setVal } = useProgress();
  const blocks = useAllBlocks(index);
  const placement = parseJSON(getVal(K_PLACEMENT));
  const route = useMemo(() => buildRoute(blocks, progress, placement), [blocks, progress, getVal(K_PLACEMENT)]); // eslint-disable-line react-hooks/exhaustive-deps
  const stored = parseJSON(getVal(K_TODAY));
  const date = todayStr();
  // El tiempo elegido se recuerda de un día para otro.
  const minutes = stored?.minutes || 20;
  const fresh = stored && stored.date === date ? stored : null;
  const ready = !!(placement && route);

  const plan = useMemo(() => {
    if (fresh) return fresh;
    if (!ready) return null;
    return makePlan({ route, minutes, dueCount, progress, placement, date });
  }, [fresh, ready, minutes, date]); // eslint-disable-line react-hooks/exhaustive-deps

  // Fijar el plan del día la primera vez que se calcula.
  useEffect(() => {
    if (plan && !fresh) setVal(K_TODAY, JSON.stringify(plan));
  }, [plan, fresh, setVal]);

  const ctx = { route, progress, dueCount, reviewed: reviewedToday(progress) };
  const states = plan ? plan.tasks.map((t) => taskState(t, plan, ctx)) : [];
  const toggle = (id) => {
    if (!plan) return;
    const manual = { ...(plan.manual || {}) };
    if (manual[id]) delete manual[id];
    else manual[id] = 1;
    setVal(K_TODAY, JSON.stringify({ ...plan, manual }));
  };
  const setMinutes = (m) => {
    if (!plan || m === plan.minutes) return;
    const p = makePlan({ route, minutes: m, dueCount, progress, placement, date });
    p.manual = plan.manual || {};
    setVal(K_TODAY, JSON.stringify(p));
  };
  return { blocks, placement, route, plan, states, toggle, setMinutes };
}

// Simulacros de examen A2–C1 (contenido original; formato de los módulos de
// los certificados oficiales). Las partes de tipo lesen/hoeren/sprach se
// corrigen solas; schreiben y sprechen llevan modelo y autoevaluación.
import { A2 } from "./exams/a2.js";
import { B1 } from "./exams/b1.js";
import { B2 } from "./exams/b2.js";
import { C1 } from "./exams/c1.js";
import { A2_2 } from "./exams/a2-2.js";
import { B1_2 } from "./exams/b1-2.js";
import { B2_2 } from "./exams/b2-2.js";
import { C1_2 } from "./exams/c1-2.js";

// Varios modelos por nivel; el modelo 1 es el original.
export const EXAMS = [A2, A2_2, B1, B1_2, B2, B2_2, C1, C1_2];
for (const ex of EXAMS) {
  ex.set ||= 1;
  if (!/Modelo/.test(ex.title)) ex.title += " · Modelo " + ex.set;
}
export const EXAM_LEVELS = [...new Set(EXAMS.map((e) => e.level))];
export const examsOf = (level) => EXAMS.filter((e) => e.level === level);

// Letras de las partes «relacionar»: las de los textos (A, B, C…).
for (const ex of EXAMS)
  for (const p of ex.parts)
    if (p.texts)
      for (const it of p.items || [])
        if (it.letter) {
          it.o = p.texts.map((t) => t.label);
          it.a = it.o.indexOf(it.letter);
        }

export const KIND_LABEL = { lesen: "Lectura", hoeren: "Audición", sprach: "Gramática", schreiben: "Escritura", sprechen: "Expresión oral" };
export const isAuto = (p) => p.kind === "lesen" || p.kind === "hoeren" || p.kind === "sprach";

// Todas las preguntas corregibles de una parte, en orden.
export function partItems(p) {
  if (p.kind === "hoeren") return p.clips.flatMap((c) => c.items);
  if (p.kind === "sprach") return p.cloze.gaps;
  return p.items || [];
}

const strip = (s) => s.replace(/<[^>]+>/g, "");
// Texto de un hueco relleno con la solución.
export function clozeFilled(p) {
  return p.cloze.paras.map((para) =>
    para.replace(/\{\{(\d+)\}\}/g, (_, n) => {
      const g = p.cloze.gaps[n - 1];
      return g.ans ? g.ans[0] : g.o[g.a];
    })
  );
}
// Frase que se escucha tras corregir una pregunta: la afirmación, o la
// pregunta seguida de la respuesta correcta.
export function itemSpeech(it) {
  if (it.fixed) return strip(it.q);
  return strip(it.q) + " " + strip(it.o[it.a]);
}

// Todo lo que se puede escuchar (recolector de audio).
export function examTexts() {
  const out = [];
  for (const ex of EXAMS)
    for (const p of ex.parts) {
      if (p.text) out.push(...p.text.paras);
      for (const t of p.texts || []) out.push(t.title, ...t.paras);
      for (const c of p.clips || []) out.push(...c.lines.map((l) => l.de));
      if (p.cloze) out.push(...clozeFilled(p));
      if (p.kind === "lesen" || p.kind === "hoeren") out.push(...partItems(p).map(itemSpeech));
      if (p.task) out.push(p.task.prompt, ...p.task.points, ...p.task.model, ...p.task.phrases.map((x) => x[0]));
    }
  return out.map(strip).filter(Boolean);
}

// Integridad del contenido (backend/app/content): protege los cambios futuros
// de contenido. Cada bloque nuevo o editado pasa por aquí en `npm test`.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const dir = path.resolve(__dirname, "../../backend/app/content");
const files = readdirSync(dir).filter((f) => /^block_\w+\.json$/.test(f)).sort();
const blocks = files.map((f) => [f, JSON.parse(readFileSync(path.join(dir, f), "utf8"))]);
const index = JSON.parse(readFileSync(path.join(dir, "_index.json"), "utf8"));
const LEVELS = new Set(["A1", "A2", "B1", "B2", "C1", "C2"]);

test("hay bloques y el índice los recoge todos", () => {
  expect(blocks.length).toBeGreaterThan(40);
  const listed = new Set((index.blocks || index).map((b) => b.block));
  for (const [, b] of blocks) expect(listed.has(b.block), `índice sin el bloque ${b.block}`).toBe(true);
});

describe.each(blocks)("%s", (file, b) => {
  test("estructura básica", () => {
    expect(b.block, "block").toMatch(/^\d{2}$/);
    expect(file).toBe(`block_${b.block}.json`);
    expect(b.title?.trim(), "title").toBeTruthy();
    expect(Array.isArray(b.sections)).toBe(true);
  });
  test("epígrafes con idx único, título y nivel CEFR", () => {
    const seen = new Set();
    for (const s of b.sections) {
      expect(seen.has(s.idx), `idx repetido ${s.idx}`).toBe(false);
      seen.add(s.idx);
      expect(s.title?.trim(), `título de ${s.idx}`).toBeTruthy();
      // El bloque 20 es el panel de Práctica (widgets), con nivel «Práctica».
      const ok = LEVELS.has(s.level) || (b.block === "20" && s.level === "Práctica");
      if (s.level != null) expect(ok, `nivel «${s.level}» en ${s.idx}`).toBe(true);
    }
  });
  test("quizzes: opciones y respuesta correcta válidas", () => {
    for (const s of b.sections)
      for (const q of s.quiz || []) {
        expect(q.id, `quiz sin id en ${s.idx}`).toBeTruthy();
        expect(Array.isArray(q.options) && q.options.length >= 2, `${q.id}: opciones`).toBe(true);
        expect(Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < q.options.length, `${q.id}: correctIndex`).toBe(true);
        expect(new Set(q.options).size, `${q.id}: opciones repetidas`).toBe(q.options.length);
      }
  });
});

test("los ids de quiz son únicos en todo el temario (el progreso se guarda por id)", () => {
  const seen = new Map();
  const dups = [];
  for (const [f, b] of blocks)
    for (const s of b.sections)
      for (const q of s.quiz || []) {
        if (seen.has(q.id)) dups.push(`${q.id} (${seen.get(q.id)} y ${f})`);
        seen.set(q.id, f);
      }
  expect(dups).toEqual([]);
});

// Ruta personal y plan de hoy.
import { describe, expect, test } from "vitest";
import { buildRoute, makePlan, routeLevels, sectionStatus } from "../src/route.js";

const quiz = (n, prefix) => Array.from({ length: n }, (_, i) => ({ id: `${prefix}q${i}`, correctIndex: 0 }));
const blocks = [
  { block: "01", title: "Uno", sections: [
    { idx: "1.1", title: "A", level: "A1", quiz: quiz(4, "a") },
    { idx: "1.2", title: "B", level: "A1", quiz: quiz(4, "b") },
    { idx: "1.3", title: "C", level: "A2", quiz: quiz(4, "c") },
  ] },
];

describe("sectionStatus", () => {
  const sec = blocks[0].sections[0];
  test("sin respuestas: todo", () => expect(sectionStatus(sec, {}).status).toBe("todo"));
  test("todo respondido y ≥60 %: hecho", () => {
    expect(sectionStatus(sec, { aq0: "0", aq1: "0", aq2: "0", aq3: "1" }).status).toBe("done");
  });
  test("todo respondido y <60 %: flojo", () => {
    expect(sectionStatus(sec, { aq0: "0", aq1: "1", aq2: "1", aq3: "1" }).status).toBe("weak");
  });
});

describe("routeLevels", () => {
  test("sin prueba: nada; sin nivel: A1; C1 incluye C2", () => {
    expect(routeLevels(null)).toEqual([]);
    expect(routeLevels({})).toEqual(["A1"]);
    expect(routeLevels({ level: "C1" })).toEqual(["C1", "C2"]);
    expect(routeLevels({ level: "A1", target: "A2" })).toEqual(["A1", "A2"]);
  });
});

describe("buildRoute", () => {
  test("los fallos de la prueba van primero, como refuerzo", () => {
    const r = buildRoute(blocks, {}, { level: "A1", target: "A2", miss: ["1.2"] });
    expect(r.groups[0].id).toBe("reinforce");
    expect(r.reinforce.map((i) => i.idx)).toEqual(["1.2"]);
    expect(r.all.map((i) => i.idx)).toEqual(["1.2", "1.1", "1.3"]);
    expect(r.next.idx).toBe("1.2");
  });
  test("sin bloques o sin prueba no hay ruta", () => {
    expect(buildRoute(null, {}, { level: "A1" })).toBeNull();
    expect(buildRoute(blocks, {}, null)).toBeNull();
  });
});

describe("makePlan", () => {
  const route = buildRoute(blocks, {}, { level: "A1", target: "A2" });
  test("10 min: repaso + 1 epígrafe, sin extras", () => {
    const p = makePlan({ route, minutes: 10, dueCount: 30, progress: {}, placement: { level: "A1" }, date: "2026-12-26" });
    expect(p.tasks.map((t) => t.kind)).toEqual(["review", "advance"]);
    expect(p.tasks[0].n).toBe(8); // tope de tarjetas para 10 min
  });
  test("40 min: 2 epígrafes y extras; es determinista para la misma fecha", () => {
    const args = { route, minutes: 40, dueCount: 0, progress: {}, placement: { level: "A1", target: "A1" }, date: "2026-12-26" };
    const a = makePlan(args);
    expect(a.tasks.filter((t) => t.kind === "advance")).toHaveLength(2);
    expect(a.tasks.filter((t) => t.id.startsWith("x:"))).toHaveLength(2);
    expect(makePlan(args)).toEqual(a);
  });
});

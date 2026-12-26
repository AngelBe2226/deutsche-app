// Repaso espaciado (Leitner): la lógica que decide qué repasar y cuándo.
import { describe, expect, test } from "vitest";
import { INTERVALS, LEARNED_BOX, MAX_BOX, buildQueue, isDue, next, parse, summarize, weakSpots } from "../src/srs.js";

const DAY = 86400000;
const NOW = new Date("2026-12-26T10:00:00").getTime();

describe("next(): estado tras responder", () => {
  test("acertar una pregunta nueva la pone en la caja 1, mañana a las 4:00", () => {
    const s = next(null, true, NOW);
    expect(s.box).toBe(1);
    expect(s.reps).toBe(1);
    expect(s.lapses).toBe(0);
    expect(new Date(s.due).toString()).toBe(new Date("2026-12-27T04:00:00").toString());
  });
  test("fallar devuelve a la caja 0, vence ya y suma un fallo", () => {
    const s = next({ box: 3, due: NOW + 5 * DAY, lapses: 1, reps: 4 }, false, NOW);
    expect(s).toMatchObject({ box: 0, due: NOW, lapses: 2, reps: 5 });
  });
  test("acertar sube una caja y aleja el repaso según INTERVALS", () => {
    const s = next({ box: 2, lapses: 0, reps: 2 }, true, NOW);
    expect(s.box).toBe(3);
    expect(Math.round((s.due - NOW) / DAY)).toBe(INTERVALS[3]);
  });
  test("nunca pasa de la última caja", () => {
    expect(next({ box: MAX_BOX, lapses: 0, reps: 9 }, true, NOW).box).toBe(MAX_BOX);
  });
});

describe("parse / isDue", () => {
  test("parse tolera vacío y JSON roto", () => {
    expect(parse(null)).toBeNull();
    expect(parse("{roto")).toBeNull();
    expect(parse('{"box":2}')).toEqual({ box: 2 });
  });
  test("isDue", () => {
    expect(isDue(null, NOW)).toBe(false);
    expect(isDue({ due: NOW - 1 }, NOW)).toBe(true);
    expect(isDue({ due: NOW + 1 }, NOW)).toBe(false);
  });
});

const item = (id, idx, st) => ({ q: { id }, idx, block: "01", blockTitle: "B", secTitle: idx, st });

describe("summarize / buildQueue / weakSpots", () => {
  const items = [
    item("a", "1.1", { box: 0, due: NOW - 1, lapses: 3, reps: 4 }),
    item("b", "1.1", { box: 2, due: NOW - 1, lapses: 0, reps: 2 }),
    item("c", "1.2", { box: LEARNED_BOX, due: NOW + DAY, lapses: 1, reps: 6 }),
    item("d", "1.2", null),
  ];
  test("summarize cuenta vistas, pendientes, aprendidas y fallos", () => {
    const s = summarize(items, NOW);
    expect(s).toMatchObject({ seen: 3, due: 2, learned: 1, lapses: 4 });
    expect(s.forecast[0]).toBe(2);
    expect(s.forecast[1]).toBe(1);
  });
  test("la cola pone primero las cajas bajas", () => {
    expect(buildQueue(items, { now: NOW }).map((i) => i.q.id)).toEqual(["a", "b"]);
  });
  test("sesión dirigida a un tema: sus preguntas con fallos aunque no venzan", () => {
    expect(buildQueue(items, { idx: "1.2", now: NOW }).map((i) => i.q.id)).toEqual(["c"]);
  });
  test("weakSpots ordena los temas por fallos", () => {
    expect(weakSpots(items).map((w) => [w.idx, w.lapses])).toEqual([["1.1", 3], ["1.2", 1]]);
  });
});

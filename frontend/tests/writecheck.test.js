// Corrector de textos: errores típicos de hispanohablantes.
import { describe, expect, test } from "vitest";
import { applyFix, checkText } from "../src/writecheck.js";

const fixAll = (t) => {
  let out = t;
  for (let i = 0; i < 10; i++) {
    const it = checkText(out).issues.find((x) => x.kind === "error" && x.fix);
    if (!it) break;
    out = applyFix(out, it.fix);
  }
  return out;
};

describe("checkText", () => {
  test("un texto correcto no da avisos", () => {
    expect(checkText("Ich habe Hunger.").issues).toEqual([]);
  });
  test("mayúscula al inicio y en sustantivos", () => {
    const fixes = checkText("ich habe gestern ein buch gelesen.").issues.map((i) => i.fix?.text);
    expect(fixes).toContain("Ich");
    expect(fixes).toContain("Buch");
  });
  test("verbo al final con «weil» y coma delante", () => {
    expect(fixAll("Ich gehe in die Schule weil ich muss lernen.")).toBe("Ich gehe in die Schule, weil ich lernen muss.");
  });
  test("verbo en segunda posición (inversión)", () => {
    expect(fixAll("Gestern ich bin nach Berlin gefahren.")).toBe("Gestern bin ich nach Berlin gefahren.");
  });
  test("cuenta palabras y conectores", () => {
    const { stats } = checkText("Ich bleibe zu Hause, weil es regnet.");
    expect(stats.words).toBe(7);
    expect(stats.connectors).toEqual([["weil", 1]]);
  });
});

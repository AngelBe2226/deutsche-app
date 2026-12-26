import { expect, test } from "vitest";
import { fmtPct } from "../src/format.js";

test("porcentaje con espacio fino irrompible (RAE)", () => {
  expect(fmtPct(80)).toBe("80\u202F%");
  expect(fmtPct(0)).toBe("0\u202F%");
});

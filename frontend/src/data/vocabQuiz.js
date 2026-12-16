// Preguntas de repaso generadas a partir del vocabulario:
//  · vw:<palabra>  ¿qué significa? (3 opciones del mismo tema)
//  · va:<palabra>  artículo der/die/das (solo sustantivos con un artículo)
// Las usa el panel de vocabulario («Ponte a prueba») y el repaso espaciado.
import { THEMES } from "./vocabulary.js";

const B = '<span class="blank">___</span>';
const ART = /^(der|die|das) (\S.*)$/;
const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
export const sayWord = (de) => de.replace(/\s*\(.*?\)/g, "").replace(/\s*\/\s*/g, ", ");

function meaning(w, theme) {
  const [de, es, , ex] = w;
  const h = hash(de);
  const pool = theme.words.filter((x) => x[1] !== es && x[0] !== de);
  const d1 = pool[h % pool.length]?.[1];
  const d2 = pool[(h * 7 + 3) % pool.length]?.[1];
  const wrong = [...new Set([d1, d2].filter(Boolean))];
  if (wrong.length < 2) {
    const all = THEMES.flatMap((t) => t.words).filter((x) => x[1] !== es && !wrong.includes(x[1]));
    wrong.push(all[h % all.length][1]);
  }
  const k = h % 3;
  const options = wrong.slice(0, 2);
  options.splice(k, 0, es);
  return {
    id: "vw:" + de,
    question: `¿Qué significa <b>${de}</b>?`,
    options,
    correctIndex: k,
    explain: ex ? `<i>${ex}</i>` : "",
    say: sayWord(de),
  };
}

function article(w) {
  const [de, , , , pl] = w;
  const m = de.match(ART);
  if (!m || de.includes("/") || pl === "(solo plural)") return null;
  const arts = ["der", "die", "das"];
  return {
    id: "va:" + de,
    question: `${B} ${m[2]}`,
    options: arts,
    correctIndex: arts.indexOf(m[1]),
    explain: pl && pl !== "—" && !pl.startsWith("(") ? `<i>${de}</i> · plural: <i>${pl}</i>` : `<i>${de}</i>`,
    say: de,
  };
}

// Todas las preguntas, con su tema y nivel.
export const VOCAB_ITEMS = THEMES.flatMap((t) =>
  t.words.flatMap((w) =>
    [meaning(w, t), article(w)].filter(Boolean).map((q) => ({ q, word: w[0], level: w[2], theme: t.id, themeEs: t.es }))
  )
);
export const itemsForWord = (de) => VOCAB_ITEMS.filter((it) => it.word === de);

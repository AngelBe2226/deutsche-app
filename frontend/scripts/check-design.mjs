// Comprobaciones del sistema de diseño que se ejecutan antes de cada build
// (`npm run build`). Si alguna falla, el build se detiene: así un cambio de
// tokens no puede romper el contraste ni desincronizar el modo oscuro.
// Ver docs/estandares.md.
//
//  1. Los dos bloques de modo oscuro de tokens.css (el que sigue al sistema y
//     el del interruptor manual) son idénticos.
//  2. Contraste WCAG AA de los tokens de texto sobre todas las superficies,
//     en claro y en oscuro: texto ≥ 4,5:1, estrella/iconos ≥ 3:1.
//  3. Ningún emoji como icono en los componentes (usar SVG de
//     components/Icons.jsx).
//  4. Trinquete: font-size sin token, colores literales y !important no
//     pueden aumentar (scripts/design-baseline.json).
import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.resolve(here, "../src");
const tokens = await readFile(path.join(src, "styles/tokens.css"), "utf8");
const errors = [];

// ---- utilidades -----------------------------------------------------------
function block(css, openIdx) {
  let depth = 0;
  for (let i = openIdx; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}" && --depth === 0) return css.slice(openIdx + 1, i);
  }
  throw new Error("llave sin cerrar en tokens.css");
}
const vars = (body) => {
  const out = {};
  for (const m of body.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) out[m[1]] = m[2].trim();
  return out;
};
const hex = (v) => {
  const m = /^#([0-9a-f]{6})$/i.exec(v || "");
  return m ? [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16)) : null;
};
const lum = (rgb) => {
  const [r, g, b] = rgb.map((c) => {
    c /= 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

// ---- 1. bloques oscuros idénticos ------------------------------------------
const light = vars(block(tokens, tokens.indexOf("{", tokens.indexOf(":root {"))));
const mediaAt = tokens.indexOf("@media (prefers-color-scheme: dark)");
const mediaBody = block(tokens, tokens.indexOf("{", mediaAt));
const darkSystem = vars(block(mediaBody, mediaBody.indexOf("{")));
const manualAt = tokens.indexOf(':root[data-theme="dark"]');
const darkManual = vars(block(tokens, tokens.indexOf("{", manualAt)));
for (const k of new Set([...Object.keys(darkSystem), ...Object.keys(darkManual)])) {
  if (darkSystem[k] !== darkManual[k]) {
    errors.push(`Modo oscuro desincronizado en ${k}: sistema=${darkSystem[k] ?? "—"} · manual=${darkManual[k] ?? "—"}`);
  }
}

// ---- 2. contraste AA --------------------------------------------------------
const SURFACES = ["--bg", "--surface", "--surface-2", "--surface-3"];
const TEXT = { "--ink": 4.5, "--ink-soft": 4.5, "--ink-faint": 4.5, "--red-text": 4.5, "--star": 3 };
for (const [name, theme] of [["claro", light], ["oscuro", { ...light, ...darkManual }]]) {
  for (const [t, min] of Object.entries(TEXT)) {
    for (const s of SURFACES) {
      const a = hex(theme[t]);
      const b = hex(theme[s]);
      if (!a || !b) continue; // valores no planos (color-mix…): se miden en el navegador
      const r = ratio(a, b);
      if (r < min) errors.push(`Contraste ${name}: ${t} sobre ${s} = ${r.toFixed(2)}:1 (mínimo ${min}:1)`);
    }
  }
  const fill = hex(theme["--red-fill"]);
  if (fill && ratio(fill, [255, 255, 255]) < 4.5) {
    errors.push(`Contraste ${name}: blanco sobre --red-fill = ${ratio(fill, [255, 255, 255]).toFixed(2)}:1 (mínimo 4,5:1)`);
  }
}

// ---- 3. emojis como icono en la interfaz ------------------------------------
// Los emojis cambian según el sistema y no siguen el color ni el trazo de la
// app. Se permiten dentro de los datos de contenido (src/data), no en la UI.
const EMOJI = /\p{Extended_Pictographic}\uFE0F?/u;
const ALLOWED = new Set(["✓", "✗", "→", "←", "↑", "↓", "▶", "■", "★", "☆", "⌘", "↺", "×", "·"]);
async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name !== "data") yield* walk(p);
    } else if (/\.(jsx|js)$/.test(e.name)) yield p;
  }
}
for await (const f of walk(src)) {
  const lines = (await readFile(f, "utf8")).split("\n");
  lines.forEach((line, i) => {
    if (/^\s*(\/\/|\*)/.test(line)) return; // comentarios
    if (/\.replace\(\//.test(line)) return; // expresiones que LIMPIAN símbolos (p. ej. para la voz)
    for (const m of line.matchAll(new RegExp(EMOJI.source, "gu"))) {
      if (!ALLOWED.has(m[0].replace("\uFE0F", ""))) {
        errors.push(`Emoji «${m[0]}» como icono en ${path.relative(src, f)}:${i + 1} — usa un icono SVG de components/Icons.jsx`);
      }
    }
  });
}

// ---- 4. trinquete: la deuda de estilos no puede crecer ---------------------
// Cuenta en app.css y gateway.css los font-size sin token, los colores
// literales (#hex) y los !important. Si sube alguno, falla. Si baja, se fija
// la nueva cifra con:  npm run check -- --update
const baselinePath = path.join(here, "design-baseline.json");
let css = "";
for (const f of ["app.css", "gateway.css"]) css += await readFile(path.join(src, "styles", f), "utf8");
css = css.replace(/\/\*[\s\S]*?\*\//g, "");
const counts = {
  "font-size sin token": (css.match(/font-size:\s*(?!var\(|inherit|clamp\()[^;]+;/g) || []).length,
  "colores literales (#hex)": (css.match(/#[0-9a-fA-F]{3,8}\b/g) || []).length,
  "!important": (css.match(/!important/g) || []).length,
};
const { writeFile } = await import("node:fs/promises");
let baseline = {};
try {
  baseline = JSON.parse(await readFile(baselinePath, "utf8"));
} catch {
  /* primera vez: se crea */
}
if (process.argv.includes("--update") || !Object.keys(baseline).length) {
  await writeFile(baselinePath, JSON.stringify(counts, null, 2) + "\n");
  console.log("[check-design] Línea base actualizada:", counts);
  baseline = counts;
}
for (const [k, v] of Object.entries(counts)) {
  if (v > (baseline[k] ?? Infinity)) {
    errors.push(`${k}: ${v} (máximo ${baseline[k]}). Usa los tokens de tokens.css en vez de valores sueltos.`);
  } else if (v < baseline[k]) {
    console.log(`[check-design] ${k} bajó de ${baseline[k]} a ${v}: fíjalo con «npm run check -- --update».`);
  }
}

if (errors.length) {
  console.error("\n[check-design] El sistema de diseño no pasa:\n  · " + errors.join("\n  · ") + "\n");
  process.exit(1);
}
console.log("[check-design] OK: modo oscuro sincronizado, contraste AA y sin emojis en la interfaz");

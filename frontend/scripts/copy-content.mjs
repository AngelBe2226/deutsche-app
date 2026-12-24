// Copia el contenido (backend/app/content/*.json) al build estático en
// dist/content/, para que la versión de GitHub Pages lo sirva sin backend.
// Se ejecuta tras `vite build`. Es inofensivo en el build con backend
// (esos archivos simplemente no se usan).
import { cp, mkdir, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url)); // frontend/scripts
const src = path.resolve(here, "../../backend/app/content");
const dst = process.env.CONTENT_DST ? path.resolve(process.env.CONTENT_DST) : path.resolve(here, "../dist/content");

try {
  await access(src);
} catch {
  console.warn("[copy-content] no se encontró", src, "— se omite.");
  process.exit(0);
}

await mkdir(dst, { recursive: true });
await cp(src, dst, { recursive: true });
console.log("[copy-content] contenido copiado ->", dst);

// ---- Índice ligero + versiones (estándar: nada de contenido completo al arrancar)
// _summary.json: lo mínimo para estadísticas y repaso pendiente (ids de quiz y
//   respuesta correcta por epígrafe), ~5 % del contenido completo.
// _versions.json: hash de cada bloque. La app pide block_XX.json?v=<hash> y el
//   service worker lo guarda para siempre: un bloque solo se vuelve a
//   descargar cuando cambia de verdad.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";

const files = (await readdir(dst)).filter((f) => /^block_\w+\.json$/.test(f)).sort();
const summary = [];
const versions = {};
for (const f of files) {
  const raw = await readFile(path.join(dst, f));
  const blk = JSON.parse(raw);
  versions[blk.block] = createHash("sha1").update(raw).digest("hex").slice(0, 10);
  summary.push({
    block: blk.block,
    title: blk.title,
    sections: (blk.sections || []).map((s) => ({
      idx: s.idx,
      title: s.title,
      level: s.level,
      quiz: (s.quiz || []).map((q) => ({ id: q.id, correctIndex: q.correctIndex })),
    })),
  });
}
await writeFile(path.join(dst, "_summary.json"), JSON.stringify(summary));
await writeFile(path.join(dst, "_versions.json"), JSON.stringify(versions));
console.log(`[copy-content] _summary.json y _versions.json (${files.length} bloques)`);

#!/usr/bin/env node
// Borra de R2 los audios que ya no usa la app: claves del registro local
// (done-<voz>.txt) cuyo texto ya no aparece en el contenido. Son audios
// antiguos de 48 kbps de frases que se cambiaron. Borrar es gratis en R2
// (DeleteObject), pero se apuntan en done-del-<voz>.txt y el tope las cuenta
// igualmente, por prudencia.
//
//   node scripts/audio/delete-orphans.mjs            muestra cuántos hay
//   node scripts/audio/delete-orphans.mjs --apply    los borra
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { collect } from "./collect.mjs";
import { r2Client } from "./r2.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const { AUDIO_VOICE } = await import(path.join(ROOT, "frontend/src/audio/key.js"));
const STATE_DIR = path.join(HERE, ".state");
const DONE_FILE = path.join(STATE_DIR, `done-${AUDIO_VOICE}.txt`);
const DEL_FILE = path.join(STATE_DIR, `done-del-${AUDIO_VOICE}.txt`);
const LOCK_FILE = path.join(STATE_DIR, "generate.lock");

const env = {};
for (const line of fs.readFileSync(path.join(ROOT, ".env.local"), "utf8").split("\n")) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
  if (m && m[2] !== "") env[m[1]] = m[2].replace(/^["']|["']$/g, "");
}
const phase = Number(env.AUDIO_PHASE || 5);
const verbs = Number(env.AUDIO_VERBS || Infinity);

const used = new Set(collect({ maxVerbs: verbs }).filter((it) => it.phase <= phase).map((it) => it.key));
const done = fs.readFileSync(DONE_FILE, "utf8").split("\n").filter(Boolean);
const orphans = done.filter((k) => !used.has(k));
console.log(`Audios en R2 que la app ya no usa: ${orphans.length} de ${done.length}.`);
if (!process.argv.includes("--apply") || !orphans.length) process.exit(0);

// No tocar el registro mientras el generador escribe en él (el modo --redo
// usa su propio registro, así que con ese no hay problema).
try {
  const pid = Number(fs.readFileSync(LOCK_FILE, "utf8"));
  const cmd = pid > 0 ? execFileSync("ps", ["-o", "args=", "-p", String(pid)], { encoding: "utf8" }) : "";
  if (pid > 0 && process.kill(pid, 0) && !/ --redo /.test(cmd)) {
    console.log(`Hay una generación en marcha (proceso ${pid}): prueba cuando termine.`);
    process.exit(1);
  }
} catch {}

const r2 = r2Client({
  accountId: env.R2_ACCOUNT_ID,
  accessKeyId: env.R2_ACCESS_KEY_ID,
  secretAccessKey: env.R2_SECRET_ACCESS_KEY,
  bucket: env.R2_BUCKET,
});
const gone = new Set();
for (const k of orphans) {
  await r2.del(`${AUDIO_VOICE}/${k.slice(0, 2)}/${k}.mp3`);
  fs.appendFileSync(DEL_FILE, k + "\n");
  gone.add(k);
}
fs.writeFileSync(DONE_FILE, done.filter((k) => !gone.has(k)).join("\n") + "\n");
console.log(`Borrados: ${gone.size}.`);

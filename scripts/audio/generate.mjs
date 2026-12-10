#!/usr/bin/env node
// Genera los audios que faltan y los sube a Cloudflare R2. Solo crea lo que
// no existe todavía, así que se puede lanzar siempre que se añada contenido.
//
// Voz: Piper en este Mac (gratis; ver piper_tts.py), voz alemana elegida con
// PIPER_MODEL (y PIPER_SPEAKER si el modelo tiene varias) en .env.local.
//
//   node scripts/audio/generate.mjs --dry-run          cuánto falta (y cuánto tardaría)
//   node scripts/audio/generate.mjs --phase 2          lecciones y palabras
//   node scripts/audio/generate.mjs --verbs 500        verbos: solo los 500 más frecuentes
//   node scripts/audio/generate.mjs                    todo (fases 1–5, todos los verbos)
//   node scripts/audio/generate.mjs --max-chars 200000 tope de caracteres en esta pasada
//   node scripts/audio/generate.mjs --resync           rehace el registro local leyendo R2
//   node scripts/audio/r2budget.mjs                    escrituras gastadas en R2 este periodo
//   node scripts/audio/generate.mjs --redo .state/done-48kbps-de-thorsten-v1.txt   rehacer a 64 kbps
//   node scripts/audio/delete-orphans.mjs              audios de R2 que ya no usa la app
//
// Tope de R2 (r2budget.mjs): 950 000 subidas por periodo (día 10 a día 10),
// sumando alemán e inglés. Al llegar al tope para solo y sigue el día 10.
//
// Sin claves de R2, los MP3 se quedan en scripts/audio/.cache y se suben en
// la siguiente pasada que tenga las claves.
// Claves en .env.local (raíz del repo, nunca se sube a git):
//   R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { collect, inputFiles } from "./collect.mjs";
import { r2Client } from "./r2.mjs";
import { budget, nextPeriod } from "./r2budget.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const { AUDIO_VOICE, audioPath } = await import(path.join(ROOT, "frontend/src/audio/key.js"));

// ---------- argumentos y configuración ----------
const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n, d) => {
  const i = args.indexOf(n);
  return i >= 0 ? args[i + 1] : d;
};
const maxPhase = Number(opt("--phase", 5));
const maxVerbs = Number(opt("--verbs", Infinity));
// --window 8-24: solo generar en esa franja horaria local (de 8:00 a 24:00).
// Fuera de ella no empieza, y si está generando, para sola. La noche (0–8)
// queda libre para los audios de english-app.
const windowArg = opt("--window", null);
const [winFrom, winTo] = windowArg ? windowArg.split("-").map(Number) : [0, 24];
const inWindow = () => {
  const h = new Date().getHours();
  return h >= winFrom && h < winTo;
};
// --yield-to FICHERO.lock: ceder el Mac a otra generación (english-app tiene
// prioridad desde el 2026-11-29). Si el proceso de ese lock está vivo, no
// empieza; y si arranca mientras generamos, paramos (cada 200 audios).
const yieldLock = opt("--yield-to", null);
const othersRunning = () => {
  if (!yieldLock || !fs.existsSync(yieldLock)) return false;
  try {
    const pid = Number(fs.readFileSync(yieldLock, "utf8"));
    return pid > 0 && process.kill(pid, 0);
  } catch {
    return false;
  }
};
// --redo LISTA: rehace (y sobrescribe en R2, misma clave) los audios cuyas
// claves están en LISTA. Se usa para pasar a 64 kbps los 882 635 audios que se
// hicieron a 48 hasta el 29-11-2026 (lista: .state/done-48kbps-<voz>.txt).
// Lleva su propio registro (done-redo64-<voz>.txt), que el tope de R2 cuenta.
const redoList = opt("--redo", null);
const maxChars = Number(opt("--max-chars", Infinity));
const quiet = flag("--quiet");
const log = (...m) => !quiet && console.log(...m);

function loadEnv() {
  const file = path.join(ROOT, ".env.local");
  const env = {};
  if (fs.existsSync(file)) {
    for (const line of fs.readFileSync(file, "utf8").split("\n")) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
      if (m && m[2] !== "") env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  }
  return { ...env, ...process.env };
}
const env = loadEnv();
const PROVIDER = "piper";
const PIPER_MODEL = env.PIPER_MODEL || "de_DE-thorsten-high";
const PIPER_SPEAKER = env.PIPER_SPEAKER || "";
// Velocidad medida en el M1 (segundos de audio por segundo de cálculo,
// incluyendo la carga por audio). Fases 1–2 con thorsten-high: 6,1 h de audio
// en 5,4 h compartiendo CPU con la generación de english-app; sola, ~2×.
const SPEED = Number(env.AUDIO_SPEED) || (/-high$/.test(PIPER_MODEL) ? 2 : 10);
const MIN_FREE_GB = 3; // no llenar el disco del Mac

// ---------- registro local ----------
const STATE_DIR = path.join(HERE, ".state");
const TAG = redoList ? `redo64-${AUDIO_VOICE}` : AUDIO_VOICE;
const CACHE_DIR = path.join(HERE, ".cache", TAG);
fs.mkdirSync(STATE_DIR, { recursive: true });
fs.mkdirSync(CACHE_DIR, { recursive: true });
const DONE_FILE = path.join(STATE_DIR, `done-${TAG}.txt`);
const FAILED_FILE = path.join(STATE_DIR, `failed-${TAG}.txt`);
const REDO_COMPLETE = path.join(STATE_DIR, `${TAG}-complete`);
const STAMP_FILE = path.join(STATE_DIR, `inputs-${AUDIO_VOICE}.txt`);
const readSet = (f) => new Set(fs.existsSync(f) ? fs.readFileSync(f, "utf8").split("\n").filter(Boolean) : []);
const cachedFile = (key) => path.join(CACHE_DIR, `${key}.mp3`);

const fingerprint = () =>
  inputFiles()
    .map((f) => {
      const st = fs.statSync(f);
      return `${path.basename(f)}:${st.size}:${Math.round(st.mtimeMs)}`;
    })
    .join("|") + `|phase${maxPhase}|verbs${maxVerbs}`;

if (flag("--if-changed") && fs.existsSync(STAMP_FILE) && fs.readFileSync(STAMP_FILE, "utf8") === fingerprint()) {
  process.exit(0);
}

if (!flag("--dry-run") && !inWindow()) {
  log(`Fuera de la franja ${winFrom}:00–${winTo}:00: no se genera ahora.`);
  process.exit(0);
}
if (!flag("--dry-run") && othersRunning()) {
  log(`Otra generación con prioridad está en marcha (${yieldLock}): no se genera ahora.`);
  process.exit(0);
}

// Nunca dos generaciones a la vez (la manual y la automática del Mac).
const LOCK_FILE = path.join(STATE_DIR, "generate.lock");
if (!flag("--dry-run")) {
  const other = fs.existsSync(LOCK_FILE) ? Number(fs.readFileSync(LOCK_FILE, "utf8")) : 0;
  let alive = false;
  try {
    alive = other > 0 && other !== process.pid && process.kill(other, 0);
  } catch {
    alive = false;
  }
  if (alive) {
    log(`Ya hay una generación en marcha (proceso ${other}).`);
    process.exit(0);
  }
  fs.writeFileSync(LOCK_FILE, String(process.pid));
  const release = () => {
    try {
      if (fs.readFileSync(LOCK_FILE, "utf8") === String(process.pid)) fs.unlinkSync(LOCK_FILE);
    } catch {}
  };
  process.on("exit", release);
  for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => process.exit(130));
}

const r2 =
  env.R2_ACCOUNT_ID && env.R2_ACCESS_KEY_ID && env.R2_SECRET_ACCESS_KEY && env.R2_BUCKET
    ? r2Client({
        accountId: env.R2_ACCOUNT_ID,
        accessKeyId: env.R2_ACCESS_KEY_ID,
        secretAccessKey: env.R2_SECRET_ACCESS_KEY,
        bucket: env.R2_BUCKET,
      })
    : null;

if (flag("--resync") && redoList) throw new Error("--resync no vale con --redo");
if (flag("--resync")) {
  if (!r2) throw new Error("Faltan las claves de R2 en .env.local");
  const keys = await r2.list(`${AUDIO_VOICE}/`);
  const ids = keys.map((k) => k.split("/").pop().replace(/\.mp3$/, ""));
  fs.writeFileSync(DONE_FILE, ids.join("\n") + (ids.length ? "\n" : ""));
  log(`Registro rehecho desde R2: ${ids.length} audios.`);
}

const done = readSet(DONE_FILE);
const redoKeys = redoList ? readSet(path.resolve(redoList)) : null;
const all = collect({ maxVerbs }).filter((it) => it.phase <= maxPhase && (!redoKeys || redoKeys.has(it.key)));
const pending = all.filter((it) => !done.has(it.key));
if (redoList && !pending.length && !flag("--dry-run")) {
  fs.writeFileSync(REDO_COMPLETE, new Date().toISOString() + "\n");
  console.log(`Rehecho completo: ${all.length} audios a 64 kbps.`);
  process.exit(0);
}
const cached = pending.filter((it) => fs.existsSync(cachedFile(it.key)));
const toMake = pending.filter((it) => !fs.existsSync(cachedFile(it.key)));

// ---------- resumen ----------
// ~14 caracteres por segundo de voz (medido con las muestras) + márgenes.
const secondsFor = (it) => it.text.length / 14 + 0.3;
const MB_PER_AUDIO_HOUR = (64 / 8) * 3.6; // MP3 a 64 kbps (48 hasta el 29-11-2026)
function summary(list) {
  const by = {};
  for (const it of list) {
    const p = (by[it.phase] ||= { audios: 0, caracteres: 0, horas_de_audio: 0 });
    p.audios++;
    p.caracteres += it.text.length;
    p.horas_de_audio += secondsFor(it) / 3600;
  }
  for (const p of Object.values(by)) {
    p.horas_generando = +(p.horas_de_audio / SPEED).toFixed(1);
    p.gb_en_r2 = +((p.horas_de_audio * MB_PER_AUDIO_HOUR) / 1000).toFixed(2);
    p.horas_de_audio = +p.horas_de_audio.toFixed(1);
  }
  return by;
}
log(
  (redoList ? "REHACER a 64 kbps · " : "") +
    `Voz ${AUDIO_VOICE} (Piper ${PIPER_MODEL}${PIPER_SPEAKER ? " #" + PIPER_SPEAKER : ""}) · ${all.length} audios en las fases 1–${maxPhase}` +
    (Number.isFinite(maxVerbs) ? ` (verbos: los ${maxVerbs} más frecuentes)` : "") +
    ` · subidos ${all.length - pending.length}` +
    ` · en el Mac sin subir ${cached.length} · por generar ${toMake.length}` +
    (r2 ? "" : " · R2 sin configurar: se guardan en el Mac")
);
if (toMake.length) {
  const sum = summary(toMake);
  log(sum);
  const tot = Object.values(sum).reduce((a, p) => ({ h: a.h + p.horas_generando, gb: a.gb + p.gb_en_r2 }), { h: 0, gb: 0 });
  log(`Total por generar: ${toMake.length} audios · ~${tot.h.toFixed(0)} h de cálculo en este Mac · ~${tot.gb.toFixed(1)} GB en R2`);
}
// Tope de escrituras en R2 (ver r2budget.mjs): alemán + inglés juntos.
const r2b = budget();
const fmtN = (n) => n.toLocaleString("es-ES");
log(`R2 este periodo (desde ${r2b.period}): ~${fmtN(r2b.used)} de ${fmtN(r2b.cap)} escrituras · quedan ${fmtN(r2b.left)}`);
if (flag("--dry-run")) process.exit(0);
const BUDGET_MARGIN = 50; // audios en vuelo cuando se comprueba
if (r2 && r2b.left <= BUDGET_MARGIN) {
  console.log(`Tope de R2 alcanzado en este periodo: se sigue el ${nextPeriod()}.`);
  process.exit(0);
}
// Sin R2 no se sube nada: el tope no limita, los audios se quedan en el Mac.
let budgetLeft = r2 ? r2b.left - BUDGET_MARGIN : Infinity;

// ---------- subida ----------
let uploaded = 0;
let failed = 0;
const fail = (it, e) => {
  failed++;
  fs.appendFileSync(FAILED_FILE, `${new Date().toISOString()}\t${it.key}\t${it.text.slice(0, 80)}\t${e.message}\n`);
};
// Reintenta los cortes de red («fetch failed») con espera creciente: el
// 22-11 una caída de la conexión dejó 26 697 audios sin subir en una tanda.
async function putWithRetry(key, body) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await r2.put(key, body, "audio/mpeg");
    } catch (e) {
      if (attempt >= 4) throw e;
      await new Promise((r) => setTimeout(r, 2000 * 4 ** attempt)); // 2 s, 8 s, 32 s, 2 min
    }
  }
}
async function upload(it) {
  await putWithRetry(audioPath(it.text), fs.readFileSync(cachedFile(it.key)));
  fs.appendFileSync(DONE_FILE, it.key + "\n");
  fs.unlinkSync(cachedFile(it.key));
  uploaded++;
}
// Subidas en paralelo, sin esperar a cada una.
const uploads = new Set();
async function queueUpload(it) {
  while (uploads.size >= 8) await Promise.race(uploads);
  const p = upload(it)
    .catch((e) => fail(it, e))
    .finally(() => uploads.delete(p));
  uploads.add(p);
}

if (r2 && cached.length) {
  const some = cached.slice(0, Math.max(0, budgetLeft));
  budgetLeft -= some.length;
  log(`Subiendo ${some.length} audios que estaban en el Mac…`);
  for (const it of some) await queueUpload(it);
  await Promise.all(uploads);
}

// ---------- generación ----------
const freeGB = () => {
  const s = fs.statfsSync(CACHE_DIR);
  return (s.bavail * s.bsize) / 1e9;
};

let chars = 0;
let made = 0;
let stopped = ""; // motivo de parada durante la generación
let capped = false; // la tanda se cortó por el tope de caracteres
let budgetCapped = false; // la tanda se cortó por el tope de R2
const started = Date.now();
const batch = [];
for (const it of toMake) {
  if (chars + it.text.length > maxChars) {
    capped = true;
    break;
  }
  if (batch.length >= budgetLeft) {
    budgetCapped = true;
    break;
  }
  chars += it.text.length;
  batch.push(it);
}

async function afterMade(it) {
  made++;
  if (r2) await queueUpload(it);
  if (made % 250 === 0) {
    const rate = made / ((Date.now() - started) / 60000);
    log(`  ${made}/${batch.length} · ${rate.toFixed(0)} por minuto · quedan ~${Math.round((batch.length - made) / rate)} min`);
  }
}

async function runPiper(items) {
  const py = path.join(HERE, ".venv/bin/python");
  if (!fs.existsSync(py)) throw new Error("Falta Piper: scripts/audio/.venv (ver piper_tts.py)");
  const argv = [path.join(HERE, "piper_tts.py"), "--model", PIPER_MODEL, "--out", CACHE_DIR];
  if (PIPER_SPEAKER) argv.push("--speaker", PIPER_SPEAKER);
  const child = spawn(py, argv, { stdio: ["pipe", "pipe", "ignore"] });
  const byKey = new Map(items.map((it) => [it.key, it]));
  const rl = readline.createInterface({ input: child.stdout });
  const finished = new Promise((resolve) => child.on("close", resolve));
  // Como mucho 32 audios enviados y sin terminar: así, al salir de la franja
  // horaria o al detenerse, para en segundos y no tras cientos de audios.
  let inflight = 0;
  let wake = null;
  const settle = () => {
    inflight--;
    if (wake) wake(), (wake = null);
  };
  (async () => {
    for (const it of items) {
      while (inflight >= 32) await new Promise((r) => (wake = r));
      if (stopped) break;
      if (!inWindow()) {
        stopped = `fin de la franja horaria (${winTo % 24}:00)`;
        break;
      }
      if (made % 200 === 0 && othersRunning()) {
        stopped = "otra generación con prioridad ha empezado";
        break;
      }
      if (r2 && made % 200 === 0 && budget().left <= BUDGET_MARGIN) {
        stopped = `tope de R2 de este periodo (sigue el ${nextPeriod()})`;
        break;
      }
      if (made % 200 === 0 && !r2 && freeGB() < MIN_FREE_GB) {
        stopped = "poco espacio en disco";
        break;
      }
      inflight++;
      if (!child.stdin.write(JSON.stringify({ id: it.key, text: it.text }) + "\n")) {
        await new Promise((r) => child.stdin.once("drain", r));
      }
    }
    child.stdin.end();
  })();
  for await (const line of rl) {
    let msg;
    try {
      msg = JSON.parse(line);
    } catch {
      continue;
    }
    const it = byKey.get(msg.id);
    if (!it) continue;
    settle();
    if (msg.ok) await afterMade(it);
    else fail(it, new Error(msg.error));
  }
  await finished;
}

if (batch.length) {
  log(`Generando ${batch.length} audios con Piper (${PIPER_MODEL})…`);
  await runPiper(batch);
}
await Promise.all(uploads);

const complete = r2 && !stopped && !capped && !budgetCapped && failed === 0 && made === batch.length;
if (complete && !redoList) fs.writeFileSync(STAMP_FILE, fingerprint());
console.log(
  `Hecho: ${made} generados, ${uploaded} subidos, ${failed} fallos, en ${Math.round((Date.now() - started) / 60000)} min.` +
    (stopped ? ` Detenido: ${stopped}.` : "") +
    (capped ? " Quedan más: se alcanzó el tope de caracteres de esta pasada." : "") +
    (budgetCapped ? ` Quedan más: tope de R2 de este periodo; sigue el ${nextPeriod()}.` : "") +
    (!r2 && made ? " Quedan en el Mac hasta que se configure R2." : "") +
    (failed ? ` Fallos en ${path.relative(ROOT, FAILED_FILE)}.` : "")
);

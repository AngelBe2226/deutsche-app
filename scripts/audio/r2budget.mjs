// Tope de escrituras en Cloudflare R2 (operaciones «Class A»: cada audio
// subido cuenta una). R2 regala 1 millón al mes y cobra el exceso por millones
// enteros, a 4,50 $. Decidido el 2026-12-06: no pagar nada más.
//
// La cuenta de Cloudflare es la misma para el alemán y para english-app, así
// que se suman las subidas de los dos. De english-app solo se LEEN sus
// ficheros de registro; su generador no se toca.
//
// Cómo se cuenta: cada audio subido añade una línea a done-<voz>.txt y cada
// fallo una a failed-<voz>.txt (los fallos cuentan también, por prudencia).
// Al empezar un periodo se apunta cuántas líneas tenía cada fichero; lo
// gastado es lo que había al empezar (baseOps) + las líneas nuevas desde
// entonces. El registro va en .state/r2-budget.json.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const STATE_DIR = path.join(HERE, ".state");
const LEDGER = path.join(STATE_DIR, "r2-budget.json");
const EN_STATE = path.resolve(HERE, "../../../english-app/scripts/audio/.state");

// El periodo de facturación de R2 empieza el día 10 de cada mes (UTC).
const PERIOD_DAY = 10;
// Tope por periodo. El de nov–dic es mayor porque el segundo millón ya está
// pagado (se pasó a 1,24 M antes de poner el tope); 50 000 de margen.
const CAPS = { "2026-11-10": 1_950_000 };
const DEFAULT_CAP = 950_000;

// Punto de partida (2026-12-02 ~12:00 UTC, captura del panel de Cloudflare):
// 1,24 M escrituras en el periodo; registros entonces: alemán 883 160 subidos,
// inglés 341 748.
const START = { at: "2026-12-02T12:00:00Z", ops: 1_240_000, de: 883_160, en: 341_748 };

export function periodOf(d = new Date()) {
  let y = d.getUTCFullYear();
  let m = d.getUTCMonth();
  if (d.getUTCDate() < PERIOD_DAY) m--;
  if (m < 0) (m = 11), y--;
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(PERIOD_DAY).padStart(2, "0")}`;
}

const countLines = (f) => {
  if (!fs.existsSync(f)) return 0;
  const buf = fs.readFileSync(f);
  let n = 0;
  for (let i = 0; i < buf.length; i++) if (buf[i] === 10) n++;
  return n;
};

// Ficheros de registro de subidas: done-*.txt y failed-*.txt de las dos apps
// (no la copia done-48kbps-*, que es solo una foto, no subidas).
function logFiles() {
  const out = [];
  for (const dir of [STATE_DIR, EN_STATE]) {
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) {
      if (/^(done|failed)-.+\.txt$/.test(f) && !/^done-\d+kbps-/.test(f)) out.push(path.join(dir, f));
    }
  }
  return out;
}
const snapshot = () => Object.fromEntries(logFiles().map((f) => [f, countLines(f)]));

// Fallos anotados después de un instante (las líneas empiezan con la fecha ISO).
function failedSince(iso) {
  let n = 0;
  for (const f of logFiles()) {
    if (!path.basename(f).startsWith("failed-")) continue;
    for (const line of fs.readFileSync(f, "utf8").split("\n")) if (line.slice(0, 24) > iso) n++;
  }
  return n;
}

function initialLedger(period, snap) {
  if (period === "2026-11-10") {
    // Primer periodo: se parte de la cifra del panel y se suma lo subido desde entonces.
    const lines = (re) => Object.entries(snap).filter(([f]) => re.test(path.basename(f))).reduce((a, [, n]) => a + n, 0);
    const de = lines(/^done-de-/) - START.de;
    const en = lines(/^done-heart-/) - START.en;
    const baseOps = START.ops + Math.max(0, de) + Math.max(0, en) + failedSince(START.at);
    return { period, baseOps, snapshot: snap, note: `desde la captura del ${START.at}` };
  }
  return { period, baseOps: 0, snapshot: snap };
}

function loadLedger() {
  const period = periodOf();
  let led = null;
  try {
    led = JSON.parse(fs.readFileSync(LEDGER, "utf8"));
  } catch {}
  if (!led || led.period !== period) {
    led = initialLedger(period, snapshot());
    fs.writeFileSync(LEDGER, JSON.stringify(led, null, 2));
  }
  return led;
}

// { period, cap, used, left }
export function budget() {
  const led = loadLedger();
  let used = led.baseOps;
  for (const f of logFiles()) used += Math.max(0, countLines(f) - (led.snapshot[f] ?? 0));
  const cap = CAPS[led.period] ?? DEFAULT_CAP;
  return { period: led.period, cap, used, left: Math.max(0, cap - used) };
}

export function nextPeriod() {
  const [y, m] = periodOf().split("-").map(Number);
  return m === 12 ? `${y + 1}-01-${PERIOD_DAY}` : `${y}-${String(m + 1).padStart(2, "0")}-${PERIOD_DAY}`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const b = budget();
  const fmt = (n) => n.toLocaleString("es-ES");
  console.log(`R2 · periodo desde ${b.period} · gastadas ~${fmt(b.used)} de ${fmt(b.cap)} · quedan ${fmt(b.left)} · siguiente periodo ${nextPeriod()}`);
}

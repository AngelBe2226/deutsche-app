// Texto que se lee en voz alta, calculado sin DOM: lo usan la app (al pulsar
// 🔊) y el generador de audios (scripts/audio/collect.mjs), así ambos llegan
// exactamente a la misma frase y por tanto al mismo archivo de audio.

const ENTITIES = { amp: "&", nbsp: " ", quot: '"', apos: "'", lt: "<", gt: ">", rsquo: "’", lsquo: "‘", hellip: "…", mdash: "—", ndash: "–", laquo: "«", raquo: "»" };

export function decodeEntities(s) {
  return String(s).replace(/&(#\d+|#x[0-9a-f]+|\w+);/gi, (m, e) => {
    if (e[0] === "#") return String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

// textContent de un fragmento HTML (las etiquetas no separan palabras).
export function textContent(html) {
  return decodeEntities(String(html || "").replace(/<[^>]*>/g, ""));
}

// Texto plano a partir del HTML del contenido (spans de rol, <b>, <i>…).
export function plainText(html) {
  return textContent(html)
    .replace(/_{2,}|…{1,}|\.{3,}/g, " … ") // huecos de ejercicio
    .replace(/[→←↔]/g, ",")
    .replace(/\s+/g, " ")
    .trim();
}

// ---- Tablas: qué celdas están en alemán ----

// Columnas cuyo encabezado indica explicación en español.
// «No digas» (la frase incorrecta) y «Dialecto» (suizo, que una voz de alemán
// estándar pronuncia mal) tampoco se leen.
const ES_HEADER =
  /significad|signific|función|situación|para qué|español|literal|uso|cuándo|matiz|pista|mecánica|efecto|ojo|cómo|origen|oculto|equivale|eso se dice|^persona$|^tipo$|^grupo$|^género$|^caso$|^poseedor$|^pregunta$|^registro$|^nivel$|n\.º|cifra|^letra$|imagen|suena|léelo|qué practica|^truco$|^nota$|lo que entienden|^número$|^servicio$|^fecha$|^fiesta$|qué se hace|no digas|incorrect|falsch|dialecto/i;
// Rasgos de texto en español (el alemán no usa tildes agudas ni ñ), más las
// etiquetas en español que aparecen en tablas y ejemplos («Meses», «R inicial»).
const ES_TEXT =
  /[áíóúñ¿¡]|(?<!\p{L})(el|la|los|las|de|del|que|con|para|por|una?|y|o|se|lo|cuando|sin|más|(in)?definido|masculino|femenino|neutro|meses|estaciones|colores|matices|materiales|acusativo|asunto|adjunto|despedida|correos|sueldo|resto|vocabulario|novedad|frase|suiza|inicial|final|tras|sonora|préstamos)(?!\p{L})/iu;
// Celdas que no son habla: horas en cifras («8:15», ya escritas en otra
// columna), fórmulas («wird + P II», «würde + Inf.») y patrones de vocales.
const NOT_SPOKEN = /^[\d:·\s]+$|\+|\bP ?II\b|\bInf\.|^([aeiouäöü]{1,3}\s*){2,}$/i;

export function germanCells(headers, row) {
  const out = [];
  row.forEach((cell, i) => {
    const h = plainText(headers?.[i] || "");
    if (h && ES_HEADER.test(h)) return;
    // Las glosas en español suelen ir entre paréntesis o comillas latinas
    // ("Ich gebe dem Mann (le doy al hombre)"): se quitan antes de decidir.
    const t = plainText(cell)
      .replace(/\([^)]*\)|«[^»]*»|\[[^\]]*\]/g, " ")
      .replace(/[✅❌⚠🇨🇭🇩🇪]/gu, " ")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/^[-–—]+$/, "");
    if (!t || ES_TEXT.test(t) || NOT_SPOKEN.test(t)) return;
    out.push(t.replace(/^-/, "").replace(/\s*\/\s*/g, ", ").replace(/\s*[—–]\s*/g, " "));
  });
  return out;
}

// Texto que lee el botón 🔊 de una fila de tabla.
export function tableRowSpeech(headers, row) {
  return germanCells(headers, row)
    .map((c) => c.replace(/[\s.,;:]+$/, ""))
    .join(". ");
}

// ---- Limpieza final de lo que se dice en voz alta ----
// Se aplica justo antes de hablar (app) y de generar (collect.mjs), así la
// clave del audio sale del mismo texto. Quita lo que la voz leería mal o en
// voz alta: transcripciones [ç], glosas (bonito), símbolos ≈ = ≠ + · /,
// etiquetas en español, huecos «…» y el acento marcado con mayúsculas.
const ACUTE = { Á: "A", É: "E", Í: "I", Ó: "O", Ú: "U", á: "a", é: "e", í: "i", ó: "o", ú: "u" };
const STRESS_RUN = /[AEIOUÄÖÜÁÉÍÓÚ]/;

export function speakable(raw) {
  let t = String(raw || "");
  // «1) Vocabulario: wir, wollen, essen» (pasos del método)
  t = t.replace(/^\s*\d+\)\s*[^:]{0,40}:\s*/, "");
  // Transcripciones, aproximaciones y glosas: [ç], «fáta», (bonito), (CH)
  t = t.replace(/\[[^\]]*\]|«[^»]*»|\([^)]*\)/g, " ");
  // Explicación en español tras una raya: «die Bücher — plural de das Buch»
  t = t
    .split(/\s+[—–]\s+/)
    .filter((p, i) => i === 0 || !ES_TEXT.test(p))
    .join(" — ");
  // Formas inclusivas: «Mitarbeiter:in» → «Mitarbeiterin»
  t = t.replace(/(\p{L}):(in(?:nen)?)(?!\p{L})/gu, "$1$2");
  // Etiqueta en español antes de los dos puntos: «R inicial: Rot, Reise»
  t = t.replace(/^([^:]{1,40}):\s+/, (m, label) => (ES_TEXT.test(label) ? "" : m));
  // Horas en cifras: «um 18:30» → «um 18 Uhr 30»
  t = t.replace(/(?<!\d)(\d{1,2}):(\d{2})(?!\d)(\s*Uhr)?/g, (m, h, mm) => `${Number(h)} Uhr${mm === "00" ? "" : " " + Number(mm)}`);
  // Símbolos de las tablas
  t = t
    .replace(/\s*[≈=≠→←↔]\s*/g, ", ")
    .replace(/\s+\+\s+/g, " ")
    .replace(/\s*·\s*/g, ", ")
    .replace(/(?<!\d)\s*\/\s*|\s*\/\s*(?!\d)/g, ", ");
  // Acento marcado con mayúsculas: «ÁUFstehen» → «aufstehen», «InformatiÓN» → «Information»
  t = t.replace(/\p{L}+/gu, (w) => {
    const run = w.match(/\p{Lu}{2,}/u);
    if (!run || !/\p{Ll}/u.test(w) || !STRESS_RUN.test(run[0])) return w;
    const low = w.replace(/[ÁÉÍÓÚáéíóú]/g, (c) => ACUTE[c]).toLowerCase();
    return /^\p{Lu}\p{Ll}/u.test(w) ? low[0].toUpperCase() + low.slice(1) : low;
  });
  // Huecos y puntos suspensivos → pausa; después, puntuación limpia
  return t
    .replace(/…|\.{3}/g, ",")
    .replace(/„[\s,]*“/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\s+([,.?!;:])/g, "$1")
    .replace(/([,;:])(?:\s*[,;:])+/g, "$1")
    .replace(/,\s*([.?!])/g, "$1")
    .replace(/([.?!])\s*[,;:]/g, "$1")
    .replace(/\.{2,}/g, ".")
    .replace(/^[\s,;:.]+|[\s,;:]+$/g, "")
    .trim();
}

// ¿El texto está en alemán? (sin glosas en español entre paréntesis/comillas)
export function isGerman(text) {
  const t = (text || "").replace(/\([^)]*\)|«[^»]*»/g, " ").trim();
  return !!t && !ES_TEXT.test(t);
}

// Frase completa de un ejercicio con la respuesta correcta colocada en el
// hueco («Ich ___ müde» + «bin» → «Ich bin müde»). Si la pregunta no es una
// frase alemana con hueco, devuelve "" y no se ofrece audio.
export function quizSentence(questionHtml, answer) {
  let html = String(questionHtml || "");
  // Huecos escritos a mano («___») sin su span: se tratan igual.
  if (!/class="blank"/.test(html)) html = html.replace(/_{2,}/g, '<span class="blank">___</span>');
  const BLANK = /<span class="blank">[^<]*<\/span>/g;
  const nBlanks = (html.match(BLANK) || []).length;
  const parts = answer.includes("…")
    ? answer.split("…").map((x) => x.trim())
    : nBlanks > 1 && answer.split(/\s+/).length === nBlanks
    ? answer.split(/\s+/)
    : [answer];
  let i = 0;
  html = html.replace(BLANK, () => {
    const v = parts.length === nBlanks ? parts[i] : i === 0 ? answer : "";
    i++;
    return v;
  });

  let t = textContent(html)
    .replace(/^\s*\d+\.\s*/, "")
    .replace(/\([^)]*\)|«[^»]*»/g, " ");
  const segs = t.split(/→|:/).map((x) => x.trim());
  t = segs[segs.length - 1] || "";
  if (!t && nBlanks === 0) t = answer; // «Os invitamos.» → (respuesta = frase entera)
  t = t
    .replace(/^[\s,;…]+/, "")
    .replace(/\s+([,.?!])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
  // Terminaciones marcadas con guion en los ejercicios: «nett-e» → «nette».
  t = t.replace(/(\p{Ll})-(e|en|er|es|em)(?!\p{L})/gu, "$1$2");
  if (!/\p{L}/u.test(t) || /…|\.\.\.|\+|=/.test(t) || /significa|obligatorio/i.test(t)) return "";
  // Si la frase que queda no contiene la respuesta, no es la frase del ejercicio.
  const ans = answer.replace(/^-/, "").split("…")[0].trim().toLowerCase();
  if (nBlanks && ans && !t.toLowerCase().includes(ans)) return "";
  return isGerman(t) ? t : "";
}

// Texto completo de una lectura (título + párrafos).
export function readingSpeech(reading) {
  // El título termina en punto para que la voz haga la pausa antes del texto.
  const title = plainText(reading.title).replace(/([^.?!:])$/, "$1.");
  return [title, ...reading.paragraphs.map(plainText)].join(" \n ");
}

// Textos alemanes que suenan dentro de unos apuntes (components/Lesson.jsx):
// escena, ejemplos de los usos, modelo, ejemplos de las fichas y frases útiles.
// Los usa el generador de audio (scripts/audio/collect.mjs).
export function lessonTexts(lesson) {
  const out = [];
  for (const it of lesson || []) {
    if (it.scene) out.push(...it.scene.lines.map((l) => l.de));
    if (it.uses) for (const u of it.uses) out.push(...(u.ex || []));
    if (it.model) out.push(...it.model.parts.map((p) => p.text));
    if (it.cards) for (const c of it.cards) if (c.ex) out.push(c.ex);
    if (it.phrases) out.push(...it.phrases.items.map(([de]) => de));
  }
  return out.map(plainText);
}

// Frases con audio de una guía (Tiempos verbales, Escritura, Cultura):
// las de los apuntes de cada tema y las de sus ejercicios.
export function guideTexts(guide) {
  const out = [];
  for (const t of guide?.topics || []) {
    out.push(...lessonTexts(t.lesson));
    for (const q of t.quiz || []) out.push(quizSentence(q.question, q.options[q.correctIndex]));
  }
  return out;
}

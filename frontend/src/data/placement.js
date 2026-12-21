// Prueba de nivel (A1 → C1). Adaptativa: se avanza por tramos de nivel y la
// prueba se para en cuanto un tramo no se supera, así quien empieza no pasa
// por preguntas de C1. Cada pregunta apunta al epígrafe del temario que la
// explica (`focus`), para que cada fallo se convierta en un paso de la ruta.
//
// Todo original. El alemán va en Hochdeutsch; `de` es la frase completa que
// se escucha al corregir (y la que se genera como MP3) y `say` la que se oye
// en las preguntas de escucha.
//   { id, band, q, options, answer, why, focus, de?, say?, hint? }
// La opción correcta es `answer` (índice); el orden en pantalla se baraja.

export const BANDS = ["A1", "A2", "B1", "B2", "C1"];
export const PER_BAND = 6;
export const PASS = 4; // aciertos para superar un tramo (de 6)

export const BAND_INFO = {
  A1: { de: "Einstieg", es: "Primeros pasos", can: "Presentarte, preguntar lo básico y entender frases muy cortas." },
  A2: { de: "Grundstufe", es: "Lo cotidiano", can: "Resolver compras, citas, trayectos y contar lo que hiciste." },
  B1: { de: "Mittelstufe", es: "Independiente", can: "Explicar, justificar y opinar con frases que se encadenan." },
  B2: { de: "Gute Mittelstufe", es: "Con soltura", can: "Argumentar, matizar y entender textos y audios largos." },
  C1: { de: "Fortgeschritten", es: "Dominio", can: "Registro formal, estilo nominal y matiz casi nativo." },
};

export const QUESTIONS = [
  // ---------------- A1 ----------------
  {
    id: "pl-a1-1",
    band: "A1",
    q: "Ich ___ aus Spanien.",
    options: ["komme", "kommst", "kommt"],
    answer: 0,
    why: "Con <i>ich</i> el verbo acaba en <b>-e</b>: <i>ich komme</i> (soy de / vengo de).",
    focus: "15.1",
  },
  {
    id: "pl-a1-2",
    band: "A1",
    q: "Das ist ___ Tisch von Anna.",
    options: ["der", "die", "das"],
    answer: 0,
    why: "<i>Tisch</i> es masculino: <b>der</b> Tisch. El género hay que aprenderlo con cada palabra.",
    focus: "1.2",
  },
  {
    id: "pl-a1-3",
    band: "A1",
    q: "Ich habe ___ Bruder und eine Schwester.",
    options: ["einen", "ein", "einem"],
    answer: 0,
    why: "<i>haben</i> pide Acusativo y en Acusativo el masculino cambia: <b>einen</b> Bruder.",
    focus: "2.2",
  },
  {
    id: "pl-a1-4",
    band: "A1",
    q: "¿Cuál está bien ordenada?",
    options: ["Heute gehe ich ins Kino.", "Heute ich gehe ins Kino.", "Heute ich ins Kino gehe."],
    answer: 0,
    why: "El verbo va siempre en <b>segunda posición</b>: si la frase empieza por <i>heute</i>, el sujeto pasa detrás del verbo.",
    focus: "8.1",
    de: "Heute gehe ich ins Kino.",
  },
  {
    id: "pl-a1-5",
    band: "A1",
    q: "Escucha: ¿a qué hora sale el tren?",
    say: "Der Zug fährt um halb acht.",
    options: ["A las 7:30", "A las 8:30", "A las 8:00"],
    answer: 0,
    why: "<i>halb acht</i> es «media hora antes de las ocho»: las <b>7:30</b>. Es la trampa más típica de la hora en alemán.",
    focus: "37.2",
  },
  {
    id: "pl-a1-6",
    band: "A1",
    q: "— Wie geht's dir? — ___",
    options: ["Gut, danke. Und dir?", "Ich heiße Laura.", "Ich bin dreißig."],
    answer: 0,
    why: "<i>Wie geht's?</i> pregunta cómo estás: <b>Gut, danke. Und dir?</b>",
    focus: "38.2",
    de: "Wie geht's dir? Gut, danke. Und dir?",
  },

  // ---------------- A2 ----------------
  {
    id: "pl-a2-1",
    band: "A2",
    q: "Kannst du ___ Mann dort helfen?",
    options: ["dem", "den", "der"],
    answer: 0,
    why: "<i>helfen</i> es de los verbos que siempre piden <b>Dativo</b>: <i>dem</i> Mann.",
    focus: "3.3",
  },
  {
    id: "pl-a2-2",
    band: "A2",
    q: "Gestern ___ ich mit dem Zug nach Bern gefahren.",
    options: ["bin", "habe", "war"],
    answer: 0,
    why: "Los verbos de movimiento hacen el Perfekt con <b>sein</b>: <i>ich bin gefahren</i>.",
    focus: "10.2",
  },
  {
    id: "pl-a2-3",
    band: "A2",
    q: "Das Geschenk ist ___ meine Mutter.",
    options: ["für", "mit", "bei"],
    answer: 0,
    why: "<b>für</b> va siempre con Acusativo (<i>meine</i>). <i>mit</i> y <i>bei</i> pedirían Dativo: <i>meiner</i>.",
    focus: "4.1",
  },
  {
    id: "pl-a2-4",
    band: "A2",
    q: "Zürich ist größer ___ Bern.",
    options: ["als", "wie", "dann"],
    answer: 0,
    why: "Tras el comparativo va <b>als</b>: <i>größer als</i>. <i>wie</i> es para la igualdad: <i>so groß wie</i>.",
    focus: "6.1",
  },
  {
    id: "pl-a2-5",
    band: "A2",
    q: "In der Bibliothek ___ man nicht telefonieren.",
    hint: "Está prohibido.",
    options: ["darf", "muss", "möchte"],
    answer: 0,
    why: "Prohibición = <b>nicht dürfen</b>. <i>nicht müssen</i> significaría «no hace falta».",
    focus: "12.2",
  },
  {
    id: "pl-a2-6",
    band: "A2",
    q: "Escucha: ¿qué pregunta?",
    say: "Entschuldigung, können Sie mir sagen, wo der Bahnhof ist?",
    options: ["Dónde está la estación", "A qué hora sale el tren", "Cuánto cuesta el billete"],
    answer: 0,
    why: "<i>wo der Bahnhof ist</i> = <b>dónde está la estación</b>. Fíjate: en la pregunta indirecta el verbo se va al final.",
    focus: "44.2",
  },

  // ---------------- B1 ----------------
  {
    id: "pl-b1-1",
    band: "B1",
    q: "Ich lerne Deutsch, weil ich in der Schweiz ___.",
    options: ["arbeiten möchte", "möchte arbeiten", "arbeite möchte"],
    answer: 0,
    why: "Tras <i>weil</i> el verbo conjugado va <b>al final</b>: <i>…, weil ich in der Schweiz arbeiten möchte</i>.",
    focus: "9.1",
  },
  {
    id: "pl-b1-2",
    band: "B1",
    q: "___ ich ein Kind war, wohnten wir in Sevilla.",
    options: ["Als", "Wenn", "Wann"],
    answer: 0,
    why: "Una sola vez en el pasado = <b>als</b>. <i>wenn</i> es para lo que se repite o el futuro; <i>wann</i>, para preguntar.",
    focus: "9.2",
  },
  {
    id: "pl-b1-3",
    band: "B1",
    q: "Wir haben jetzt ein ___ Auto.",
    options: ["neues", "neue", "neuer"],
    answer: 0,
    why: "Tras <i>ein</i> (neutro) el adjetivo lleva la marca que falta: <b>ein neues Auto</b>.",
    focus: "5.2",
  },
  {
    id: "pl-b1-4",
    band: "B1",
    q: "Wenn ich mehr Zeit ___, würde ich mehr lesen.",
    options: ["hätte", "habe", "hatte"],
    answer: 0,
    why: "Hipótesis = <b>Konjunktiv II</b>: <i>wenn ich mehr Zeit hätte</i>.",
    focus: "13.3",
  },
  {
    id: "pl-b1-5",
    band: "B1",
    q: "Ich stelle die Lampe auf ___ Tisch.",
    options: ["den", "dem", "der"],
    answer: 0,
    why: "Hay movimiento hacia un lugar (<i>wohin?</i>), así que <i>auf</i> va con Acusativo: <b>auf den Tisch</b>.",
    focus: "4.3",
  },
  {
    id: "pl-b1-6",
    band: "B1",
    q: "Escucha: ¿qué ocurre?",
    say: "Leider muss ich unseren Termin am Donnerstag absagen, weil ich krank bin.",
    options: [
      "Cancela la cita del jueves porque está enfermo/a",
      "Cambia la cita al jueves",
      "Confirma la cita del jueves",
    ],
    answer: 0,
    why: "<i>absagen</i> = <b>cancelar</b>; <i>weil ich krank bin</i> = porque está enfermo/a.",
    focus: "31.3",
  },

  // ---------------- B2 ----------------
  {
    id: "pl-b2-1",
    band: "B2",
    q: "Das ist der Kollege, ___ Frau in Basel arbeitet.",
    options: ["dessen", "deren", "dem"],
    answer: 0,
    why: "Posesivo relativo de un antecedente masculino: <b>dessen</b> Frau (cuya mujer).",
    focus: "25.1",
  },
  {
    id: "pl-b2-2",
    band: "B2",
    q: "Wenn ich das gewusst ___, wäre ich früher gekommen.",
    options: ["hätte", "würde", "habe"],
    answer: 0,
    why: "Hipótesis sobre el pasado: <b>hätte</b> + participio (<i>hätte gewusst</i>).",
    focus: "25.3",
  },
  {
    id: "pl-b2-3",
    band: "B2",
    q: "Das Problem lässt sich leicht ___.",
    options: ["lösen", "gelöst", "zu lösen"],
    answer: 0,
    why: "<i>sich lassen</i> + <b>infinitivo</b> sustituye a la pasiva: «el problema se puede resolver fácilmente».",
    focus: "25.2",
  },
  {
    id: "pl-b2-4",
    band: "B2",
    q: "Ich warte schon seit einer Stunde ___ den Bus.",
    options: ["auf", "für", "an"],
    answer: 0,
    why: "El verbo fija la preposición: <b>warten auf</b> + Acusativo.",
    focus: "25.6",
  },
  {
    id: "pl-b2-5",
    band: "B2",
    q: "Er ___ sehr reich sein.",
    hint: "Dicen que es muy rico (rumor).",
    options: ["soll", "muss", "will"],
    answer: 0,
    why: "Rumor, lo dicen otros = <b>sollen</b>. <i>muss</i> sería deducción propia y <i>will</i>, que lo afirma él mismo.",
    focus: "25.7",
  },
  {
    id: "pl-b2-6",
    band: "B2",
    q: "Escucha: ¿qué pasará mañana?",
    say: "Die Ergebnisse werden morgen in der Sitzung vorgestellt.",
    options: [
      "Se presentarán los resultados en la reunión",
      "Él presentará los resultados en persona",
      "Los resultados ya se presentaron",
    ],
    answer: 0,
    why: "<i>werden … vorgestellt</i> es pasiva: <b>se presentan / se presentarán</b>, sin decir quién.",
    focus: "13.1",
  },

  // ---------------- C1 ----------------
  {
    id: "pl-c1-1",
    band: "C1",
    q: "Die Ministerin sagte, sie ___ keine Zeit für ein Interview.",
    options: ["habe", "hat", "haben"],
    answer: 0,
    why: "En el estilo indirecto escrito se usa el <b>Konjunktiv I</b>: <i>sie habe</i>.",
    focus: "26.1",
  },
  {
    id: "pl-c1-2",
    band: "C1",
    q: "Forma nominal de «nachdem der Vertrag unterschrieben wurde»:",
    options: [
      "nach der Unterzeichnung des Vertrags",
      "nach dem Vertrag unterschrieben",
      "nach Unterzeichnung dem Vertrag",
    ],
    answer: 0,
    why: "El estilo nominal convierte el verbo en sustantivo y el objeto pasa a Genitivo: <b>nach der Unterzeichnung des Vertrags</b>.",
    focus: "26.2",
    de: "nach der Unterzeichnung des Vertrags",
  },
  {
    id: "pl-c1-3",
    band: "C1",
    q: "Die neue Regelung tritt im Januar in ___.",
    options: ["Kraft", "Frage", "Betrieb"],
    answer: 0,
    why: "Verbo funcional fijo: <b>in Kraft treten</b> (entrar en vigor).",
    focus: "26.3",
  },
  {
    id: "pl-c1-4",
    band: "C1",
    q: "Der ___ Gast wartet an der Rezeption.",
    hint: "El huésped que llegó ayer.",
    options: ["gestern angekommene", "gestern ankommende", "angekommen gestern"],
    answer: 0,
    why: "Algo ya ocurrido = <b>participio II</b> como atributo, declinado y con sus complementos delante: <i>der gestern angekommene Gast</i>.",
    focus: "26.4",
  },
  {
    id: "pl-c1-5",
    band: "C1",
    q: "Komm ___ mal vorbei, wir freuen uns!",
    hint: "Invitación amable.",
    options: ["doch", "eben", "wohl"],
    answer: 0,
    why: "<b>doch mal</b> suaviza la invitación. <i>eben</i> expresa resignación y <i>wohl</i>, suposición.",
    focus: "26.6",
  },
  {
    id: "pl-c1-6",
    band: "C1",
    q: "Escucha: ¿qué dice la empresa?",
    say: "Angesichts der steigenden Kosten sieht sich das Unternehmen gezwungen, die Preise anzupassen.",
    options: [
      "Por la subida de los costes, se ve obligada a ajustar los precios",
      "Gracias a unos costes menores, ha bajado los precios",
      "Si ajusta los precios, los costes subirán",
    ],
    answer: 0,
    why: "<i>angesichts</i> + Genitivo = <b>ante / en vista de</b>; <i>sich gezwungen sehen</i> = verse obligado.",
    focus: "26.5",
  },
];

export const bandQuestions = (band) => QUESTIONS.filter((q) => q.band === band);

// Frase que se escucha al corregir una pregunta con hueco.
export function placementSpeech(q) {
  if (q.say) return q.say;
  if (q.de) return q.de;
  if (q.q.includes("___")) return q.q.replace(/_{3,}/, q.options[q.answer]).replace(/^—\s*/, "");
  return "";
}

// Textos para el recolector de audio.
export function placementTexts() {
  return QUESTIONS.map(placementSpeech).filter(Boolean);
}

// Siguiente nivel (objetivo) a partir del alcanzado.
export function targetOf(level) {
  if (!level) return "A1";
  const i = BANDS.indexOf(level);
  return i < 0 ? "A1" : BANDS[Math.min(i + 1, BANDS.length - 1)];
}

// Resultado a partir de las respuestas { id: índiceElegido }. Devuelve el
// nivel alcanzado (null = aún no A1), el objetivo y los epígrafes fallados.
export function scorePlacement(answers) {
  const bands = {};
  let level = null;
  const miss = [];
  for (const b of BANDS) {
    const qs = bandQuestions(b).filter((q) => answers[q.id] !== undefined);
    if (!qs.length) break;
    const ok = qs.filter((q) => answers[q.id] === q.answer).length;
    bands[b] = [ok, PER_BAND];
    for (const q of qs) if (answers[q.id] !== q.answer && !miss.includes(q.focus)) miss.push(q.focus);
    if (ok >= PASS) level = b;
    else break;
  }
  return { level, target: level === "C1" ? "C1" : targetOf(level), bands, miss };
}

// ¿Está decidido ya el tramo? (superado, o imposible de superar).
export function bandDecided(band, answers) {
  const qs = bandQuestions(band);
  const done = qs.filter((q) => answers[q.id] !== undefined);
  const ok = done.filter((q) => answers[q.id] === q.answer).length;
  const wrong = done.length - ok;
  if (ok >= PASS && done.length === qs.length) return "pass";
  if (wrong > qs.length - PASS) return "fail";
  return done.length === qs.length ? (ok >= PASS ? "pass" : "fail") : null;
}

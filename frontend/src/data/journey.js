// Recorrido: el camino sugerido para aprender alemán, en seis etapas.
// No cambia el temario (que sigue ordenado por gramática y por temas, con
// su número): solo propone en qué orden recorrerlo y qué se consigue en
// cada tramo. Sin puntos, rachas ni medallas: solo el progreso real de los
// ejercicios de cada bloque.
//
// Cada bloque del temario aparece en una sola etapa (00–47).

export const STAGES = [
  {
    id: "ankommen",
    de: "Ankommen",
    es: "Llegar",
    level: "A1 · inicio",
    tab: "yellow",
    goal: "Saber cómo funciona el alemán, pronunciarlo bien, saludar, presentarte, contar y decir la hora.",
    focus: ["Método", "Pronunciación", "Números", "Saludos"],
    blocks: ["00", "36", "18", "37", "38"],
  },
  {
    id: "grundlagen",
    de: "Grundlagen",
    es: "Los cimientos",
    level: "A1",
    tab: "red",
    goal: "Formar frases con el verbo en segunda posición, usar artículos, nominativo y acusativo, y los verbos modales.",
    focus: ["Artículos", "Nominativ · Akkusativ", "Verbo en 2ª posición", "Modales"],
    blocks: ["01", "02", "08", "10", "12", "39"],
  },
  {
    id: "alltag",
    de: "Alltag",
    es: "La vida diaria",
    level: "A2",
    tab: "green",
    goal: "Comprar, moverte por la ciudad, llamar por teléfono, pagar y resolver imprevistos, con el dativo y las preposiciones.",
    focus: ["Dativ", "Preposiciones", "Verbos separables", "Situaciones"],
    blocks: ["03", "04", "11", "40", "41", "42", "43", "44", "45", "31"],
  },
  {
    id: "zusammenhaenge",
    de: "Zusammenhänge",
    es: "Frases que se conectan",
    level: "B1",
    tab: "blue",
    goal: "Encadenar ideas con subordinadas y conectores, describir con adjetivos y comparar, y plantear hipótesis con el Konjunktiv II.",
    focus: ["Subordinadas", "Conectores", "Adjetivos", "Konjunktiv II"],
    blocks: ["09", "14", "05", "06", "07", "13", "15", "21"],
  },
  {
    id: "leben",
    de: "Leben & Arbeit",
    es: "Vivir y trabajar",
    level: "B1 – B2",
    tab: "purple",
    goal: "Desenvolverte en el trabajo, los trámites y la salud, con vocabulario de tu sector, la cultura del día a día y Suiza.",
    focus: ["Trámites", "Trabajo", "Verticales", "Cultura y Suiza"],
    blocks: ["32", "33", "34", "46", "47", "22", "23", "24", "28", "29", "30", "17", "16"],
  },
  {
    id: "meisterschaft",
    de: "Meisterschaft",
    es: "Dominio",
    level: "B2 – C2",
    tab: "black",
    goal: "Manejar estructuras avanzadas, el registro y el matiz, y redactar textos largos con soltura.",
    focus: ["Estructuras B2", "Gramática C1", "Registro C2", "Redacción"],
    blocks: ["25", "26", "27", "35"],
  },
];

// Siempre a mano, en cualquier etapa.
export const TOOLS_BLOCKS = ["19", "20"];

// Cómo se estudia cada tema (el «proceso»): igual en todas las etapas.
export const PROCESS = [
  { n: "01", de: "Verstehen", es: "Entiende la regla", text: "Lee la regla y los colores: cada caso y cada función tiene el suyo." },
  { n: "02", de: "Hören", es: "Escucha y repite", text: "Pulsa el altavoz de los ejemplos y repítelos en voz alta, a velocidad normal o lenta." },
  { n: "03", de: "Üben", es: "Practica", text: "Responde los ejercicios del final de cada epígrafe: cada respuesta trae su explicación." },
  { n: "04", de: "Wiederholen", es: "Repasa", text: "El Repaso te devuelve lo que falló, justo cuando estás a punto de olvidarlo." },
];

// Etapa de un bloque (para mostrarla en la página del bloque o en Inicio).
export function stageOf(block) {
  return STAGES.find((s) => s.blocks.includes(block)) || null;
}

// Progreso de una etapa a partir de las estadísticas de ejercicios.
export function stageProgress(stage, stats) {
  let correct = 0,
    total = 0,
    started = 0;
  for (const b of stage.blocks) {
    const st = stats[b];
    if (!st) continue;
    correct += st.correct;
    total += st.total;
    if (st.correct > 0) started++;
  }
  return { correct, total, started, pct: total ? Math.round((correct / total) * 100) : 0 };
}

// Etapa en curso: la primera que no está casi completa.
export function currentStage(stats) {
  return STAGES.find((s) => stageProgress(s, stats).pct < 80) || STAGES[STAGES.length - 1];
}

// Carpeta que abrir al entrar en el Recorrido (p. ej. al pulsar una etapa
// en Inicio). Se consume una vez.
let pendingOpen = null;
export function openStage(id) {
  pendingOpen = id;
}
export function takeOpenStage() {
  const id = pendingOpen;
  // Se borra al terminar el render (React puede llamar dos veces al
  // inicializador en desarrollo).
  if (id)
    setTimeout(() => {
      if (pendingOpen === id) pendingOpen = null;
    }, 0);
  return id;
}

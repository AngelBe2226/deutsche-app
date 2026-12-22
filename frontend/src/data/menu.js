// Apartados del menú lateral (2026-12-15). Separa el temario de gramática de
// lo demás, como en la app de inglés. Cada apartado lista sus capítulos en
// el orden en que se muestran; lo que no está en ninguno es gramática y va
// en «Temario», por número.
//
// Orden del menú: Práctica · Temario · Vocabulario · Comunicación y profesión
// · Pronunciación y escucha · Lectura y escritura · Anexo.
export const MENU_GROUPS = [
  { id: "practice", label: "Práctica", blocks: ["00", "20"] },
  { id: "grammar", label: "Temario" }, // el resto de bloques
  {
    id: "vocab",
    label: "Vocabulario",
    blocks: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "16", "17"],
  },
  {
    id: "pro",
    label: "Comunicación y profesión",
    blocks: ["31", "32", "33", "34", "22", "23", "24", "28", "29", "30", "46", "47"],
  },
  { id: "sound", label: "Pronunciación y escucha", blocks: ["18"] },
  { id: "readwrite", label: "Lectura y escritura", blocks: ["21", "35"] },
  { id: "annex", label: "Anexo", blocks: ["19"] },
];

export const NON_GRAMMAR = new Set(MENU_GROUPS.flatMap((g) => g.blocks || []));

// Secciones propias (paneles) que cuelgan de cada grupo del menú, en orden.
// id = vista de la app (App.jsx → panels/ExtraPanel.jsx).
export const EXTRA_PANELS = [
  { id: "route", group: "practice", label: "Tu ruta y plan de hoy", icon: "route" },
  { id: "placement", group: "practice", label: "Prueba de nivel", icon: "gauge" },
  { id: "trivia", group: "practice", label: "Trivia: Alemania y Suiza", short: "Trivia: Alemania y Suiza", icon: "sparkle" },
  { id: "tenses", group: "grammar", label: "Tiempos verbales: mapa y comparaciones", short: "Tiempos verbales", icon: "clock" },
  { id: "vocabulary", group: "vocab", label: "Vocabulario A1–C1", icon: "cards" },
  { id: "listening", group: "sound", label: "Comprensión oral A1–C1", icon: "headphones" },
  { id: "shadowing", group: "sound", label: "Shadowing A1–C1", icon: "wave" },
  { id: "pronunciation", group: "sound", label: "Pronunciación a fondo", icon: "mic" },
  { id: "reading", group: "readwrite", label: "Lectura graduada", icon: "book" },
  { id: "writing", group: "readwrite", label: "Taller de escritura", icon: "pen" },
  { id: "corrector", group: "readwrite", label: "Corrector de textos", icon: "spell" },
  { id: "literature", group: "readwrite", label: "Literatura en alemán", icon: "feather" },
  { id: "conversation", group: "pro", label: "Conversación guiada", icon: "chat" },
  { id: "culture", group: "pro", label: "Pragmática y cultura", icon: "globe" },
  { id: "exams", group: "pro", label: "Simulacros de examen", icon: "target" },
];
export const EXTRA_TITLES = Object.fromEntries(EXTRA_PANELS.map((p) => [p.id, p.label]));

// Temario: los 48 bloques agrupados por tema gramatical. No cambia el número
// ni el contenido de ningún bloque: solo los reúne en apartados para verlos
// de un vistazo. Cada bloque aparece en un solo tema.

export const THEMES = [
  { id: "inicio", title: "Antes de empezar", sub: "Método, sonido y lo que ya sabes", tab: "yellow", blocks: ["00", "36", "18"] },
  { id: "casos", title: "Artículos y casos", sub: "Pronombres, los cuatro casos y las preposiciones", tab: "red", blocks: ["01", "02", "03", "04"] },
  { id: "adjetivo", title: "Adjetivos y adverbios", sub: "Declinación, comparación y orden", tab: "green", blocks: ["05", "06", "07"] },
  { id: "oracion", title: "La oración", sub: "Verbo en 2ª posición, subordinadas y conectores", tab: "blue", blocks: ["08", "09", "14"] },
  { id: "verbo", title: "El verbo", sub: "Tiempos, separables, modales, pasiva y Konjunktiv", tab: "purple", blocks: ["10", "11", "12", "13", "15"] },
  { id: "avanzado", title: "Niveles altos", sub: "B2, C1, C2 y redacción", tab: "black", blocks: ["25", "26", "27", "35"] },
  { id: "lexico", title: "Vocabulario y expresión", sub: "Modismos, colocaciones, diálogos y lecturas", tab: "yellow", blocks: ["16", "17", "21"] },
  {
    id: "situaciones",
    title: "Situaciones del día a día",
    sub: "Números, saludos, compras, teléfono, dinero, transporte…",
    tab: "green",
    blocks: ["37", "38", "39", "40", "41", "42", "43", "44", "45", "31"],
  },
  {
    id: "verticales",
    title: "Trabajo y sectores",
    sub: "Vocabulario por profesión, trámites y salud",
    tab: "blue",
    blocks: ["32", "33", "34", "22", "23", "24", "28", "29", "30"],
  },
  { id: "cultura", title: "Cultura y Suiza", sub: "Costumbres, fiestas y Schweizerdeutsch", tab: "red", blocks: ["46", "47"] },
  { id: "referencia", title: "Referencia y práctica", sub: "Glosario, tablas y ejercicios", tab: "purple", blocks: ["19", "20"] },
];

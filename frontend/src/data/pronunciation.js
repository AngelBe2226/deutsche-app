// Pronunciación a fondo: grupos de sonidos difíciles para hispanohablantes con
// pares mínimos (juego «¿cuál has oído?»), frases para «Dilo tú» y enlace a la
// teoría del capítulo 18. Contenido original.
// pairs: [palabraA, españolA, palabraB, españolB]
export const SOUNDS = [
  {
    id: "pr-lang-kurz", title: "Vocal larga y vocal corta", level: "A1",
    html: "En alemán la <b>duración</b> de la vocal cambia el significado. Larga si va sola ante una consonante (<i>Ofen</i>), doble (<i>Staat</i>) o seguida de <i>h</i> (<i>ihn</i>); corta ante dos consonantes (<i>offen, Stadt, Bett</i>).",
    tip: "Exagera al principio: alarga la larga como si cantaras y corta la corta de golpe.",
    pairs: [
      ["der Staat", "el Estado", "die Stadt", "la ciudad"],
      ["die Miete", "el alquiler", "die Mitte", "el centro"],
      ["der Ofen", "el horno", "offen", "abierto"],
      ["das Beet", "el bancal", "das Bett", "la cama"],
      ["ihn", "a él", "in", "en"],
      ["die Hüte", "los sombreros", "die Hütte", "la cabaña"],
    ],
    sentences: ["Die Miete in der Stadtmitte ist hoch.", "Das Bett steht neben dem Ofen."],
    compare: { idx: "18.1", label: "Umlaute (ä, ö, ü) y la ß" },
  },
  {
    id: "pr-ue", title: "ü frente a u y a i", level: "A1",
    html: "<b>ü</b> = pon los labios para decir «u» y, sin moverlos, di «i». No es «u» ni «i»: es las dos cosas a la vez. Muchas palabras cambian de singular a plural solo con la diéresis.",
    tip: "Di «iiii» y ve redondeando los labios poco a poco sin mover la lengua: eso es la ü.",
    pairs: [
      ["der Bruder", "el hermano", "die Brüder", "los hermanos"],
      ["die Mutter", "la madre", "die Mütter", "las madres"],
      ["die Tür", "la puerta", "das Tier", "el animal"],
      ["spielen", "jugar", "spülen", "fregar"],
      ["das Kissen", "el cojín", "küssen", "besar"],
    ],
    sentences: ["Die Brüder spülen nach dem Essen.", "Hinter der Tür wartet ein kleines Tier."],
    compare: { idx: "18.1", label: "Umlaute (ä, ö, ü) y la ß" },
  },
  {
    id: "pr-oe", title: "ö frente a o y a e", level: "A2",
    html: "<b>ö</b> = labios de «o», lengua de «e». Cuidado con <i>schon</i> (ya) / <i>schön</i> (bonito): es de los errores que más cambian el sentido.",
    tip: "Di «eeee» y redondea los labios como para una «o» sin mover la lengua.",
    pairs: [
      ["schon", "ya", "schön", "bonito"],
      ["die Tochter", "la hija", "die Töchter", "las hijas"],
      ["lesen", "leer", "lösen", "resolver"],
      ["kennen", "conocer", "können", "poder"],
      ["der Ofen", "el horno", "die Öfen", "los hornos"],
    ],
    sentences: ["Das ist schon sehr schön.", "Können Sie das Problem lösen?"],
    compare: { idx: "18.1", label: "Umlaute (ä, ö, ü) y la ß" },
  },
  {
    id: "pr-ch", title: "ich-Laut, ach-Laut y sch", level: "A2",
    html: "La <b>ch</b> tiene dos sonidos: tras <i>a, o, u, au</i> es áspera como la «j» española (<i>Buch</i>); en el resto es suave, como un gato que bufa (<i>ich, Bücher</i>). No la confundas con <b>sch</b>, que se hace con los labios adelantados.",
    tip: "Para el ich-Laut di «ji» sin voz y con la lengua pegada abajo; nunca «ik» ni «ish».",
    pairs: [
      ["die Kirche", "la iglesia", "die Kirsche", "la cereza"],
      ["mich", "me", "misch", "¡mezcla!"],
      ["das Buch", "el libro", "die Bücher", "los libros"],
      ["das Dach", "el tejado", "die Dächer", "los tejados"],
    ],
    sentences: ["Ich möchte bitte noch ein Stück Kirschkuchen.", "Auf dem Dach liegen viele Bücher."],
    compare: { idx: "18.2", label: "El ich-Laut, el ach-Laut y la R" },
  },
  {
    id: "pr-r-l", title: "La R alemana (y la L)", level: "A2",
    html: "La <b>R</b> estándar se pronuncia en la garganta, como una «j» suave con voz (o vibrando la úvula). Al final de sílaba se vocaliza: <i>der</i> ≈ «dea», <i>Mutter</i> ≈ «Mutta». Delante de vocal suena entera: <i>rot, Reise</i>.",
    tip: "Haz gárgaras sin agua: ese es el punto de la R. Luego dilo suave, sin rascar.",
    pairs: [
      ["das Glas", "el vaso", "das Gras", "la hierba"],
      ["leise", "en voz baja", "die Reise", "el viaje"],
      ["das Land", "el país", "der Rand", "el borde"],
      ["fallen", "caer", "fahren", "ir (en vehículo)"],
    ],
    sentences: ["Wir fahren im Frühling für drei Wochen nach Rom.", "Der rote Regenschirm gehört meiner Schwester."],
    compare: { idx: "18.2", label: "El ich-Laut, el ach-Laut y la R" },
  },
  {
    id: "pr-ei-ie", title: "ei frente a ie", level: "A1",
    html: "Regla fácil: se pronuncia <b>la segunda letra</b>. <i>ie</i> = «i» larga (<i>Lied</i>); <i>ei</i> = «ai» (<i>Leid</i>). Escribe y lee siempre fijándote en el orden.",
    tip: "Piensa en <i>Wien</i> («vin») y <i>Wein</i> («vain»): la ciudad y el vino.",
    pairs: [
      ["das Lied", "la canción", "das Leid", "el sufrimiento"],
      ["Wien", "Viena", "der Wein", "el vino"],
      ["die Biene", "la abeja", "die Beine", "las piernas"],
      ["die Miene", "el gesto", "meine", "mi(s)"],
      ["sie", "ella", "sei", "¡sé!"],
    ],
    sentences: ["In Wien trinken wir einen Wein.", "Die Biene sitzt auf meinem Bein."],
    compare: { idx: "18.3", label: "ei vs. ie y el ensordecimiento final" },
  },
  {
    id: "pr-btdg", title: "b/p, d/t, g/k y el ensordecimiento final", level: "A2",
    html: "Al principio de palabra, <b>p, t, k</b> se pronuncian con un soplo de aire (<i>Pass</i> ≈ «Phass»), y <b>b, d, g</b> son sonoras y suaves. Al final de sílaba, <b>b, d, g</b> se ensordecen: <i>Rad</i> y <i>Rat</i> suenan igual.",
    tip: "Pon una mano delante de la boca: con <i>Pass</i> notas aire; con <i>Bass</i>, casi nada.",
    pairs: [
      ["der Bass", "el bajo", "der Pass", "el pasaporte"],
      ["das Dorf", "el pueblo", "der Torf", "la turba"],
      ["der Garten", "el jardín", "die Karten", "las cartas, entradas"],
      ["das Bein", "la pierna", "die Pein", "el tormento"],
      ["der Dank", "el agradecimiento", "der Tank", "el depósito"],
    ],
    sentences: ["Im Garten liegen die Karten für das Konzert.", "Vielen Dank, der Tank ist wieder voll."],
    compare: { idx: "18.3", label: "ei vs. ie y el ensordecimiento final" },
  },
  {
    id: "pr-s-z", title: "s, ß, z y la s sonora", level: "B1",
    html: "<b>s</b> ante vocal es sonora, como un zumbido (<i>Sonne, reisen</i>). <b>ß</b> y <b>ss</b> son sordas (<i>reißen, Kasse</i>). <b>z</b> = «ts» (<i>Zahl, Katze</i>), nunca como la z española.",
    tip: "La s sonora es el sonido de una abeja: zzzz. El español no lo tiene; practícalo con <i>Sonne, Suppe, sieben</i>.",
    pairs: [
      ["reisen", "viajar", "reißen", "rasgar"],
      ["der Saal", "la sala", "die Zahl", "el número"],
      ["sehen", "ver", "zehn", "diez"],
      ["die Kasse", "la caja", "die Katze", "el gato"],
    ],
    sentences: ["Sieben Sonnenstunden sind zu wenig.", "Zehn Zahlen sind zu viel."],
  },
  {
    id: "pr-h", title: "La h aspirada", level: "A1",
    html: "Al principio de palabra o de sílaba, la <b>h</b> es un soplo de aire (<i>Haus</i>), como la «h» inglesa. Tras vocal es muda y solo alarga la vocal (<i>gehen, Kuh</i>).",
    tip: "Echa vaho en un cristal: eso es la h. Sin ella, <i>Hund</i> se convierte en <i>und</i>.",
    pairs: [
      ["das Haus", "la casa", "aus", "de, fuera"],
      ["der Hund", "el perro", "und", "y"],
      ["die Hände", "las manos", "das Ende", "el final"],
      ["der Hals", "el cuello", "als", "cuando, que"],
    ],
    sentences: ["Hanna hat heute Hunger.", "Hinter dem Haus hört man den Hund."],
  },
];

export function pronunciationTexts() {
  return SOUNDS.flatMap((s) => [...s.pairs.flatMap(([a, , b]) => [a, b]), ...s.sentences]);
}

// Shadowing A1–C1: pasajes originales, frase a frase. Se escucha la frase,
// queda una pausa proporcional y se repite en voz alta imitando ritmo,
// acento y entonación. `focus` = en qué fijarse; `notes` = notas de
// pronunciación por frase (índice → nota).
export const SHADOWING = [
  {
    id: "sh-a1-cafe", level: "A1", title: "Im Café", es: "En la cafetería",
    focus: "Frases cortas con el acento en la palabra nueva: einen <b>KAF</b>fee, ein <b>WAS</b>ser. La <i>-e</i> final se pronuncia, suave: <i>Kaffee</i> = «KÁ-fe».",
    lines: [
      "Guten Morgen! Was möchten Sie?",
      "Ich hätte gern einen Kaffee, bitte.",
      "Mit Milch und Zucker?",
      "Nur mit Milch, danke.",
      "Und ein Wasser, bitte.",
      "Das macht vier Euro achtzig.",
    ],
    notes: { 0: "<i>möchten</i>: <b>ö</b> = labios de «o», lengua de «e».", 5: "<i>achtzig</i>: la <b>ch</b> tras <i>a</i> es áspera, como la «j» española." },
  },
  {
    id: "sh-a1-ich", level: "A1", title: "Das bin ich", es: "Este soy yo",
    focus: "Ritmo regular y final descendente en las afirmaciones. Las palabras compuestas llevan el acento en la <b>primera</b> parte: <b>KRAN</b>kenhaus.",
    lines: [
      "Ich heiße Marco.",
      "Ich komme aus Italien, aber ich wohne in Köln.",
      "Ich bin Koch von Beruf.",
      "Ich arbeite in einem kleinen Restaurant.",
      "Am Wochenende spiele ich Fußball.",
      "Ich lerne seit einem Jahr Deutsch.",
    ],
    notes: { 0: "<i>ich</i>: la <b>ch</b> tras <i>i</i> es suave, como un «ji» susurrado; nunca «ik».", 1: "<i>Köln</i>: <b>ö</b> larga.", 4: "<i>Fußball</i>: <b>ß</b> = «s» sorda." },
  },
  {
    id: "sh-a2-weg", level: "A2", title: "Nach dem Weg fragen", es: "Preguntar el camino",
    focus: "Las preguntas con palabra interrogativa <b>bajan</b> al final (<i>Wo ist…?</i>); las de sí/no <b>suben</b> (<i>Ist das weit?</i>).",
    lines: [
      "Entschuldigung, wo ist hier der Bahnhof?",
      "Gehen Sie geradeaus bis zur Ampel.",
      "Dann links und die zweite Straße rechts.",
      "Ist das weit?",
      "Nein, nur fünf Minuten zu Fuß.",
      "Vielen Dank! Schönen Tag noch!",
    ],
    notes: { 2: "<i>Straße</i>: la <b>st</b> inicial suena «scht».", 4: "<i>fünf</i>: <b>ü</b> = labios de «u», lengua de «i»." },
  },
  {
    id: "sh-a2-wochenende", level: "A2", title: "Mein Wochenende", es: "Mi fin de semana",
    focus: "En el Perfekt el acento cae en el participio, al final: ich bin nach Hamburg ge<b>FAH</b>ren. El <i>ge-</i> es átono.",
    lines: [
      "Am Samstag bin ich früh aufgestanden.",
      "Ich bin mit dem Zug nach Hamburg gefahren.",
      "Dort habe ich eine Freundin getroffen.",
      "Wir sind am Hafen spazieren gegangen.",
      "Am Abend haben wir Fisch gegessen.",
      "Am Sonntag war ich ziemlich müde.",
    ],
    notes: { 0: "<i>früh</i>: la <b>h</b> no suena; alarga la <i>ü</i>.", 3: "<i>spazieren</i>: <b>sp</b> = «schp»; <b>z</b> = «ts»." },
  },
  {
    id: "sh-b1-termin", level: "B1", title: "Einen Termin verschieben", es: "Cambiar una cita",
    focus: "Las subordinadas no bajan la voz hasta el verbo final: …, weil ich krank <b>BIN</b>. Une las palabras sin pausas dentro de la frase.",
    lines: [
      "Guten Tag, hier spricht Lucía Gómez.",
      "Ich habe morgen um zehn einen Termin bei Ihnen.",
      "Leider kann ich nicht kommen, weil ich krank bin.",
      "Wäre es möglich, den Termin auf nächste Woche zu verschieben?",
      "Am liebsten hätte ich einen Termin am Nachmittag.",
      "Könnten Sie mich bitte zurückrufen?",
    ],
    notes: { 0: "<i>spricht</i>: <b>sp</b> = «schp» y <b>ch</b> suave.", 3: "<i>Wäre</i>: <b>ä</b> abierta, como la «e» de «perro»." },
  },
  {
    id: "sh-b1-meinung", level: "B1", title: "Meine Meinung", es: "Mi opinión",
    focus: "Marca el contraste con acento fuerte: <b>EINER</b>seits… <b>AN</b>dererseits. Haz una pausa breve tras la coma.",
    lines: [
      "Ich finde, dass man in der Stadt kein Auto braucht.",
      "Einerseits sind Busse und Bahnen ziemlich gut.",
      "Andererseits ist es manchmal praktisch, ein Auto zu haben.",
      "Zum Beispiel, wenn man viel einkaufen muss.",
      "Trotzdem fahre ich lieber mit dem Fahrrad.",
      "Das ist gesünder und billiger.",
    ],
    notes: { 2: "<i>praktisch</i>: <b>sch</b> = «sh» inglesa, con los labios adelantados.", 5: "<i>billiger</i>: <b>-ger</b> final suena casi «-gua»." },
  },
  {
    id: "sh-b2-praesentation", level: "B2", title: "Eine Präsentation beginnen", es: "Empezar una presentación",
    focus: "Ritmo de presentación: ralentiza en las palabras clave y haz pausas entre bloques. Acento en el contenido nuevo: drei <b>BEREI</b>che.",
    lines: [
      "Guten Morgen, meine Damen und Herren.",
      "Ich freue mich, Ihnen heute unser neues Projekt vorzustellen.",
      "Meine Präsentation besteht aus drei Teilen.",
      "Zuerst gebe ich Ihnen einen kurzen Überblick über die Ausgangslage.",
      "Danach stelle ich die wichtigsten Ergebnisse vor.",
      "Zum Schluss freue ich mich auf Ihre Fragen.",
    ],
    notes: { 1: "<i>vorzustellen</i>: acento en <b>VOR</b>.", 2: "<i>Präsentation</i>: <b>-tion</b> = «tsión».", 3: "<i>Überblick</i>: acento en <b>Ü</b>." },
  },
  {
    id: "sh-b2-telefon", level: "B2", title: "Eine Beschwerde am Telefon", es: "Una queja por teléfono",
    focus: "Firme pero cortés: tono estable, sin subir la voz. Los <i>Konjunktiv II</i> (<i>würde, hätte</i>) se dicen claros, sin comerse sílabas.",
    lines: [
      "Ich rufe an, weil meine Bestellung immer noch nicht angekommen ist.",
      "Ich habe vor drei Wochen bestellt und bereits bezahlt.",
      "Man hat mir eine Lieferung innerhalb von fünf Tagen versprochen.",
      "Ich würde gern wissen, wo sich das Paket gerade befindet.",
      "Falls es verloren gegangen ist, hätte ich gern mein Geld zurück.",
    ],
    notes: { 0: "<i>Bestellung</i>: <b>st</b> en medio de palabra suena «st», no «scht».", 4: "<i>zurück</i>: <b>z</b> = «ts», <b>r</b> gutural suave." },
  },
  {
    id: "sh-c1-vortrag", level: "C1", title: "Aus einem Vortrag", es: "Fragmento de una conferencia",
    focus: "Frases largas: respira antes de empezar y agrupa en bloques de sentido. La voz baja solo al final de la frase completa, no en cada coma.",
    lines: [
      "Die Digitalisierung verändert nicht nur, wie wir arbeiten, sondern auch, wie wir lernen.",
      "Wissen ist heute jederzeit verfügbar, doch die Fähigkeit, es kritisch einzuordnen, wird immer wichtiger.",
      "Gerade deshalb sollten Schulen weniger auf das Auswendiglernen setzen.",
      "Vielmehr geht es darum, Zusammenhänge zu erkennen und Quellen zu bewerten.",
      "Das ist anspruchsvoll, aber unverzichtbar.",
    ],
    notes: { 0: "<i>Digitalisierung</i>: acento en <b>-SIE-</b>.", 1: "<i>Fähigkeit</i>: <b>ä</b> larga y abierta; <b>-keit</b> = «kait».", 4: "<i>anspruchsvoll</i>: <b>v</b> = «f»." },
  },
  {
    id: "sh-c1-gedicht", level: "C1", title: "Prosa poética: Herbst", es: "Prosa poética: otoño",
    focus: "Lectura expresiva: alarga las vocales largas, deja respirar las pausas y baja el tempo al final.",
    lines: [
      "Der Herbst kommt leise, fast unbemerkt.",
      "Erst färben sich die Blätter, dann fallen sie, eins nach dem anderen.",
      "Die Tage werden kürzer, die Abende länger und stiller.",
      "Man zündet Kerzen an und rückt näher zusammen.",
      "Und irgendwo in diesem Rückzug liegt eine eigene Art von Wärme.",
    ],
    notes: { 1: "<i>färben</i>: <b>ä</b> abierta; <i>Blätter</i>: <b>ä</b> breve.", 3: "<i>zündet</i>: <b>z</b> = «ts», <b>ü</b> breve.", 4: "<i>irgendwo</i>: la <b>-d-</b> suena «t»." },
  },
];

export function shadowingTexts() {
  return SHADOWING.flatMap((p) => p.lines);
}

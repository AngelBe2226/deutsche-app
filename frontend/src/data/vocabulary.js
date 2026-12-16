// Vocabulario A1–C1 (lista propia): temas con nivel, Funktionsverbgefüge,
// verbos por prefijo (separables / inseparables) y formación de palabras.
// Palabra: [alemán, español, nivel, ejemplo, plural]
//   · sustantivos con artículo; plural completo («die Tische») o "—" si no tiene.

import { A1 } from "./vocab/a1.js";
import { A2 } from "./vocab/a2.js";
import { B1 } from "./vocab/b1.js";
import { B2 } from "./vocab/b2.js";
import { C1 } from "./vocab/c1.js";

export const THEMES = [
  {
    id: "v-wohnen", de: "Wohnen", es: "Vivienda", words: [
      ["die Wohnung", "el piso", "A1", "Unsere Wohnung hat drei Zimmer.", "die Wohnungen"],
      ["das Zimmer", "la habitación", "A1", "Das Zimmer ist hell und ruhig.", "die Zimmer"],
      ["die Küche", "la cocina", "A1", "Wir essen meistens in der Küche.", "die Küchen"],
      ["der Schlüssel", "la llave", "A1", "Hast du den Schlüssel mitgenommen?", "die Schlüssel"],
      ["die Miete", "el alquiler", "A2", "Die Miete ist im Zentrum sehr hoch.", "die Mieten"],
      ["der Vermieter", "el casero", "A2", "Der Vermieter repariert die Heizung.", "die Vermieter"],
      ["umziehen", "mudarse", "A2", "Wir ziehen im Mai nach Leipzig um.", ""],
      ["die Nebenkosten", "los gastos (agua, calefacción…)", "B1", "Die Nebenkosten sind in der Miete enthalten.", "(solo plural)"],
      ["die Kaution", "la fianza", "B1", "Die Kaution beträgt drei Monatsmieten.", "die Kautionen"],
      ["der Mietvertrag", "el contrato de alquiler", "B1", "Lies den Mietvertrag genau durch.", "die Mietverträge"],
      ["die Wohngemeinschaft (WG)", "el piso compartido", "B1", "Ich wohne in einer WG mit zwei Studenten.", "die Wohngemeinschaften"],
      ["kündigen", "rescindir, dar de baja", "B2", "Ich habe die Wohnung zum 31. März gekündigt.", ""],
      ["die Eigentumswohnung", "el piso en propiedad", "B2", "Sie haben eine Eigentumswohnung gekauft.", "die Eigentumswohnungen"],
      ["der Wohnungsmarkt", "el mercado de la vivienda", "C1", "Der Wohnungsmarkt in München ist angespannt.", "die Wohnungsmärkte"],
      ["die Mietpreisbremse", "el tope al precio del alquiler", "C1", "Die Mietpreisbremse soll Mieter schützen.", "—"],
    ],
  },
  {
    id: "v-essen", de: "Essen und Trinken", es: "Comida y bebida", words: [
      ["das Brot", "el pan", "A1", "Ich kaufe frisches Brot beim Bäcker.", "die Brote"],
      ["das Brötchen", "el panecillo", "A1", "Zum Frühstück esse ich zwei Brötchen.", "die Brötchen"],
      ["der Apfel", "la manzana", "A1", "Ein Apfel am Tag ist gesund.", "die Äpfel"],
      ["die Rechnung", "la cuenta", "A1", "Die Rechnung, bitte!", "die Rechnungen"],
      ["die Speisekarte", "la carta", "A2", "Kann ich bitte die Speisekarte haben?", "die Speisekarten"],
      ["das Gericht", "el plato (comida)", "A2", "Das Gericht des Tages ist Gulasch.", "die Gerichte"],
      ["bestellen", "pedir (en un bar)", "A2", "Wir möchten jetzt bestellen.", ""],
      ["das Trinkgeld", "la propina", "A2", "In Deutschland gibt man etwa zehn Prozent Trinkgeld.", "die Trinkgelder"],
      ["die Zutat", "el ingrediente", "B1", "Für den Kuchen brauchst du nur fünf Zutaten.", "die Zutaten"],
      ["vegetarisch", "vegetariano", "B1", "Haben Sie auch vegetarische Gerichte?", ""],
      ["die Unverträglichkeit", "la intolerancia", "B1", "Ich habe eine Laktoseunverträglichkeit.", "die Unverträglichkeiten"],
      ["regional", "de la región, de proximidad", "B2", "Wir kochen mit regionalen Produkten.", ""],
      ["der Verzehr", "el consumo (de alimentos)", "C1", "Nicht zum Verzehr geeignet.", "—"],
      ["die Lebensmittelverschwendung", "el desperdicio de alimentos", "C1", "Lebensmittelverschwendung ist ein großes Problem.", "—"],
    ],
  },
  {
    id: "v-reisen", de: "Reisen und Verkehr", es: "Viajes y transporte", words: [
      ["der Zug", "el tren", "A1", "Der Zug fährt um acht Uhr ab.", "die Züge"],
      ["die Fahrkarte", "el billete", "A1", "Eine Fahrkarte nach Graz, bitte.", "die Fahrkarten"],
      ["der Bahnhof", "la estación", "A1", "Wir treffen uns am Bahnhof.", "die Bahnhöfe"],
      ["das Gleis", "la vía, el andén", "A2", "Der Zug kommt auf Gleis drei an.", "die Gleise"],
      ["umsteigen", "hacer transbordo", "A2", "In Mannheim müssen Sie umsteigen.", ""],
      ["die Verspätung", "el retraso", "A2", "Der ICE hat zwanzig Minuten Verspätung.", "die Verspätungen"],
      ["der Anschluss", "el enlace, la conexión", "B1", "Ich habe meinen Anschluss verpasst.", "die Anschlüsse"],
      ["die Unterkunft", "el alojamiento", "B1", "Wir suchen eine günstige Unterkunft.", "die Unterkünfte"],
      ["das Gepäck", "el equipaje", "A2", "Wie viel Gepäck darf ich mitnehmen?", "—"],
      ["stornieren", "cancelar (una reserva)", "B1", "Kann ich die Buchung kostenlos stornieren?", ""],
      ["die Pendlerin", "la persona que se desplaza a diario", "B2", "Als Pendlerin fahre ich täglich zwei Stunden.", "die Pendlerinnen"],
      ["der Nahverkehr", "el transporte público local", "B2", "Der Nahverkehr in Wien ist sehr gut.", "—"],
      ["die Verkehrswende", "la transición hacia otra movilidad", "C1", "Die Verkehrswende braucht bessere Radwege.", "—"],
    ],
  },
  {
    id: "v-arbeit", de: "Arbeit und Beruf", es: "Trabajo y profesión", words: [
      ["die Arbeit", "el trabajo", "A1", "Ich fahre mit dem Rad zur Arbeit.", "die Arbeiten"],
      ["der Kollege / die Kollegin", "el compañero / la compañera", "A1", "Meine Kollegen sind sehr nett.", "die Kollegen / die Kolleginnen"],
      ["das Büro", "la oficina", "A1", "Das Büro ist im dritten Stock.", "die Büros"],
      ["der Termin", "la cita", "A2", "Ich habe um zehn einen Termin beim Chef.", "die Termine"],
      ["die Besprechung", "la reunión", "A2", "Die Besprechung dauert eine Stunde.", "die Besprechungen"],
      ["sich bewerben (um)", "presentar una candidatura", "B1", "Ich bewerbe mich um die Stelle als Ingenieurin.", ""],
      ["die Stelle", "el puesto", "B1", "Die Stelle ist noch frei.", "die Stellen"],
      ["der Lebenslauf", "el currículum", "B1", "Bitte schicken Sie uns Ihren Lebenslauf.", "die Lebensläufe"],
      ["das Gehalt", "el sueldo", "B1", "Das Gehalt wird am Monatsende überwiesen.", "die Gehälter"],
      ["die Überstunde", "la hora extra", "B1", "Diese Woche habe ich viele Überstunden gemacht.", "die Überstunden"],
      ["die Kündigungsfrist", "el plazo de preaviso", "B2", "Die Kündigungsfrist beträgt drei Monate.", "die Kündigungsfristen"],
      ["der Arbeitnehmer", "el trabajador por cuenta ajena", "B2", "Arbeitnehmer haben Anspruch auf Urlaub.", "die Arbeitnehmer"],
      ["die Fachkraft", "el profesional cualificado", "C1", "In der Pflege fehlen viele Fachkräfte.", "die Fachkräfte"],
      ["die Weiterbildung", "la formación continua", "B2", "Die Firma bezahlt meine Weiterbildung.", "die Weiterbildungen"],
    ],
  },
  {
    id: "v-gesundheit", de: "Gesundheit", es: "Salud", words: [
      ["der Kopf", "la cabeza", "A1", "Mir tut der Kopf weh.", "die Köpfe"],
      ["krank", "enfermo", "A1", "Ich bin krank und bleibe zu Hause.", ""],
      ["der Arzt / die Ärztin", "el médico / la médica", "A1", "Ich muss zum Arzt.", "die Ärzte / die Ärztinnen"],
      ["die Apotheke", "la farmacia", "A1", "Die Apotheke hat bis acht geöffnet.", "die Apotheken"],
      ["das Fieber", "la fiebre", "A2", "Das Kind hat hohes Fieber.", "—"],
      ["das Rezept", "la receta", "A2", "Für dieses Medikament brauchen Sie ein Rezept.", "die Rezepte"],
      ["die Krankmeldung", "la baja médica", "B1", "Ich schicke dir die Krankmeldung per Mail.", "die Krankmeldungen"],
      ["die Versichertenkarte", "la tarjeta sanitaria", "B1", "Bringen Sie bitte Ihre Versichertenkarte mit.", "die Versichertenkarten"],
      ["die Nebenwirkung", "el efecto secundario", "B1", "Das Medikament hat kaum Nebenwirkungen.", "die Nebenwirkungen"],
      ["sich erholen", "recuperarse", "B1", "Im Urlaub habe ich mich gut erholt.", ""],
      ["die Vorsorge", "la prevención", "B2", "Regelmäßige Vorsorge ist wichtig.", "—"],
      ["chronisch", "crónico", "B2", "Sie leidet an einer chronischen Krankheit.", ""],
      ["die Diagnose", "el diagnóstico", "B2", "Die Ärztin hat eine klare Diagnose gestellt.", "die Diagnosen"],
      ["die Krankenkasse", "la mutua, el seguro de salud", "B1", "Die Krankenkasse übernimmt die Kosten.", "die Krankenkassen"],
    ],
  },
  {
    id: "v-gefuehle", de: "Gefühle und Charakter", es: "Sentimientos y carácter", words: [
      ["froh", "contento", "A1", "Ich bin froh, dass du da bist.", ""],
      ["traurig", "triste", "A1", "Warum bist du so traurig?", ""],
      ["müde", "cansado", "A1", "Nach der Arbeit bin ich immer müde.", ""],
      ["nervös", "nervioso", "A2", "Vor Prüfungen bin ich nervös.", ""],
      ["sich freuen (auf / über)", "alegrarse (de)", "A2", "Ich freue mich auf das Wochenende.", ""],
      ["sich ärgern (über)", "enfadarse (por)", "B1", "Er ärgert sich über den Stau.", ""],
      ["zuverlässig", "fiable", "B1", "Sie ist eine sehr zuverlässige Kollegin.", ""],
      ["ehrgeizig", "ambicioso", "B1", "Mein Bruder ist sehr ehrgeizig.", ""],
      ["enttäuscht", "decepcionado", "B1", "Ich bin von dem Film enttäuscht.", ""],
      ["die Geduld", "la paciencia", "B1", "Mit Kindern braucht man viel Geduld.", "—"],
      ["gelassen", "sereno, tranquilo", "B2", "Sie bleibt auch unter Druck gelassen.", ""],
      ["die Eifersucht", "los celos", "B2", "Eifersucht zerstört Beziehungen.", "—"],
      ["die Sehnsucht", "la añoranza, el anhelo", "C1", "Er hat Sehnsucht nach seiner Heimat.", "die Sehnsüchte"],
      ["verbittert", "amargado", "C1", "Nach der Kündigung wurde er verbittert.", ""],
    ],
  },
  {
    id: "v-geld", de: "Geld und Einkaufen", es: "Dinero y compras", words: [
      ["das Geld", "el dinero", "A1", "Ich habe kein Geld dabei.", "—"],
      ["kosten", "costar", "A1", "Was kostet das?", ""],
      ["billig / teuer", "barato / caro", "A1", "Die Jacke ist teuer, aber schön.", ""],
      ["die Kasse", "la caja", "A2", "Bitte zahlen Sie an der Kasse.", "die Kassen"],
      ["bar / mit Karte", "en efectivo / con tarjeta", "A2", "Kann ich mit Karte zahlen?", ""],
      ["das Angebot", "la oferta", "A2", "Die Erdbeeren sind heute im Angebot.", "die Angebote"],
      ["umtauschen", "cambiar (un producto)", "B1", "Kann ich die Schuhe umtauschen?", ""],
      ["der Kassenbon", "el tique de compra", "B1", "Ohne Kassenbon ist ein Umtausch nicht möglich.", "die Kassenbons"],
      ["das Konto", "la cuenta bancaria", "B1", "Ich möchte ein Konto eröffnen.", "die Konten"],
      ["überweisen", "transferir", "B1", "Ich überweise dir das Geld morgen.", ""],
      ["die Rate", "el plazo (de pago)", "B2", "Wir zahlen das Auto in Raten.", "die Raten"],
      ["die Reklamation", "la reclamación", "B2", "Ihre Reklamation wird geprüft.", "die Reklamationen"],
      ["die Inflation", "la inflación", "B2", "Die Inflation ist gesunken.", "—"],
      ["die Kaufkraft", "el poder adquisitivo", "C1", "Die Kaufkraft der Rentner ist gesunken.", "—"],
    ],
  },
  {
    id: "v-gesellschaft", de: "Umwelt und Gesellschaft", es: "Medio ambiente y sociedad", words: [
      ["das Wetter", "el tiempo (meteorológico)", "A1", "Wie ist das Wetter heute?", "—"],
      ["der Müll", "la basura", "A2", "Wir trennen den Müll.", "—"],
      ["die Umwelt", "el medio ambiente", "A2", "Wir müssen die Umwelt schützen.", "—"],
      ["die Energie", "la energía", "B1", "Solarenergie wird immer billiger.", "die Energien"],
      ["die Gesellschaft", "la sociedad", "B1", "Die Gesellschaft wird immer älter.", "die Gesellschaften"],
      ["die Wahl", "la elección (votación)", "B1", "Die nächste Wahl ist im Herbst.", "die Wahlen"],
      ["der Klimawandel", "el cambio climático", "B1", "Der Klimawandel betrifft alle Länder.", "—"],
      ["nachhaltig", "sostenible", "B2", "Wir suchen nachhaltige Lösungen.", ""],
      ["die Gleichberechtigung", "la igualdad de derechos", "B2", "Gleichberechtigung ist ein Grundrecht.", "—"],
      ["die Zuwanderung", "la inmigración", "B2", "Die Zuwanderung verändert die Städte.", "—"],
      ["der Verbraucher", "el consumidor", "B2", "Verbraucher achten mehr auf Bio-Produkte.", "die Verbraucher"],
      ["der Ausstieg", "el abandono, la salida (de algo)", "C1", "Der Ausstieg aus der Kohle ist beschlossen.", "die Ausstiege"],
      ["die Rahmenbedingung", "la condición marco", "C1", "Die Politik muss die Rahmenbedingungen verbessern.", "die Rahmenbedingungen"],
      ["das Ehrenamt", "el voluntariado", "C1", "Viele Rentner engagieren sich im Ehrenamt.", "die Ehrenämter"],
    ],
  },
];

// ---- Ampliación por niveles (data/vocab/a1…c1.js) ----
// Temas nuevos y orden de presentación; las filas se reparten por tema.

const NEW_THEMES = {
  "v-personen": ["Menschen und Familie", "Personas y familia"],
  "v-zeit": ["Zeit und Wetter", "Tiempo, calendario y clima"],
  "v-freizeit": ["Freizeit und Kultur", "Ocio y cultura"],
  "v-stadt": ["Stadt und Natur", "Ciudad y naturaleza"],
  "v-bildung": ["Schule und Studium", "Estudios"],
  "v-medien": ["Medien und Kommunikation", "Medios y comunicación"],
  "v-verben": ["Wichtige Verben", "Verbos clave"],
  "v-adj": ["Adjektive und Adverbien", "Adjetivos y adverbios"],
  "v-abstrakt": ["Ideen und Argumente", "Ideas y argumentos"],
};
const ORDER = ["v-personen", "v-zeit", "v-wohnen", "v-essen", "v-geld", "v-reisen", "v-stadt", "v-freizeit", "v-gesundheit", "v-gefuehle", "v-arbeit", "v-bildung", "v-medien", "v-gesellschaft", "v-verben", "v-adj", "v-abstrakt"];
for (const [id, [de, es]] of Object.entries(NEW_THEMES)) THEMES.push({ id, de, es, words: [] });
{
  const byId = Object.fromEntries(THEMES.map((t) => [t.id, t]));
  const seen = new Set(THEMES.flatMap((t) => t.words.map((w) => w[0])));
  for (const [lvl, rows] of [["A1", A1], ["A2", A2], ["B1", B1], ["B2", B2], ["C1", C1]])
    for (const [theme, de, es, ex, pl] of rows) {
      if (seen.has(de) || !byId[theme]) continue;
      seen.add(de);
      byId[theme].words.push([de, es, lvl, ex, pl]);
    }
  const rank = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };
  for (const t of THEMES) t.words.sort((a, b) => rank[a[2]] - rank[b[2]]);
  THEMES.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
}

// Funktionsverbgefüge: verbo de apoyo + sustantivo (registro formal).
// [expresión, español, ejemplo, nivel]
export const FVG = [
  { verb: "stellen", es: "poner, plantear", items: [
    ["eine Frage stellen", "hacer una pregunta", "Darf ich Ihnen eine Frage stellen?", "B1"],
    ["einen Antrag stellen", "presentar una solicitud", "Sie hat einen Antrag auf Elterngeld gestellt.", "B2"],
    ["zur Verfügung stellen", "poner a disposición", "Wir stellen Ihnen einen Laptop zur Verfügung.", "B2"],
    ["in Frage stellen", "poner en duda", "Niemand stellt seine Kompetenz in Frage.", "C1"],
  ] },
  { verb: "treffen", es: "tomar (decisiones, medidas)", items: [
    ["eine Entscheidung treffen", "tomar una decisión", "Wir müssen bis Freitag eine Entscheidung treffen.", "B1"],
    ["eine Vereinbarung treffen", "llegar a un acuerdo", "Die Partner haben eine Vereinbarung getroffen.", "B2"],
    ["Vorbereitungen treffen", "hacer preparativos", "Für das Fest wurden alle Vorbereitungen getroffen.", "B2"],
  ] },
  { verb: "nehmen", es: "tomar", items: [
    ["Rücksicht nehmen auf", "tener consideración con", "Bitte nehmen Sie Rücksicht auf die Nachbarn.", "B2"],
    ["Abschied nehmen", "despedirse", "Wir haben Abschied von unserer Kollegin genommen.", "B2"],
    ["in Anspruch nehmen", "hacer uso de", "Sie können unsere Beratung kostenlos in Anspruch nehmen.", "C1"],
    ["Stellung nehmen zu", "pronunciarse sobre", "Der Minister hat zu den Vorwürfen Stellung genommen.", "C1"],
  ] },
  { verb: "bringen / kommen", es: "llevar / llegar (a un estado)", items: [
    ["zum Ausdruck bringen", "expresar", "Er brachte seine Dankbarkeit zum Ausdruck.", "C1"],
    ["in Gang bringen", "poner en marcha", "Das Projekt wurde endlich in Gang gebracht.", "C1"],
    ["zur Sprache kommen", "salir a colación", "Das Thema kam in der Sitzung zur Sprache.", "C1"],
    ["zu einem Ergebnis kommen", "llegar a un resultado", "Die Studie kommt zu einem klaren Ergebnis.", "B2"],
  ] },
  { verb: "geben / finden / üben", es: "dar / encontrar / ejercer", items: [
    ["Bescheid geben", "avisar", "Gib mir Bescheid, wenn du ankommst.", "B1"],
    ["Auskunft geben", "informar", "Die Dame am Schalter gibt Auskunft.", "B2"],
    ["Anwendung finden", "aplicarse", "Die neue Regel findet ab Januar Anwendung.", "C1"],
    ["Kritik üben an", "criticar", "Die Opposition übt scharfe Kritik an dem Plan.", "C1"],
  ] },
];

// Verbos por prefijo. sep = separable (acento en el prefijo), insep = inseparable.
// [verbo, español, ejemplo, nivel]
export const PREFIXES = [
  { prefix: "an-", type: "sep", idea: "contacto, inicio", items: [
    ["anrufen", "llamar por teléfono", "Ich rufe dich heute Abend an.", "A1"],
    ["anfangen", "empezar", "Der Kurs fängt um neun an.", "A1"],
    ["ankommen", "llegar", "Wann kommt der Zug in Bern an?", "A2"],
    ["anmelden (sich)", "inscribirse, empadronarse", "Ich habe mich beim Bürgeramt angemeldet.", "B1"],
  ] },
  { prefix: "auf-", type: "sep", idea: "hacia arriba, abrir", items: [
    ["aufstehen", "levantarse", "Ich stehe um sechs Uhr auf.", "A1"],
    ["aufmachen", "abrir", "Mach bitte das Fenster auf!", "A1"],
    ["aufhören", "dejar de, terminar", "Hör auf zu rauchen!", "A2"],
    ["aufräumen", "ordenar, recoger", "Am Samstag räumen wir die Wohnung auf.", "A2"],
  ] },
  { prefix: "ein- / aus-", type: "sep", idea: "hacia dentro / hacia fuera", items: [
    ["einkaufen", "hacer la compra", "Ich kaufe nach der Arbeit ein.", "A1"],
    ["einladen", "invitar", "Wir laden euch zum Essen ein.", "A2"],
    ["aussteigen", "bajarse (de un vehículo)", "Wir steigen an der nächsten Haltestelle aus.", "A2"],
    ["ausfallen", "suspenderse, no tener lugar", "Der Unterricht fällt heute aus.", "B1"],
  ] },
  { prefix: "mit- / zurück- / vor-", type: "sep", idea: "compañía, regreso, delante", items: [
    ["mitkommen", "venir con alguien", "Kommst du mit ins Kino?", "A1"],
    ["zurückgeben", "devolver", "Ich gebe dir das Buch morgen zurück.", "A2"],
    ["vorstellen (sich)", "presentarse; imaginarse", "Darf ich mich vorstellen?", "A2"],
    ["vorschlagen", "proponer", "Ich schlage vor, wir machen eine Pause.", "B1"],
  ] },
  { prefix: "be-", type: "insep", idea: "hace transitivo el verbo", items: [
    ["bekommen", "recibir", "Ich habe eine E-Mail bekommen.", "A2"],
    ["besuchen", "visitar", "Wir besuchen unsere Großeltern.", "A1"],
    ["beantworten", "responder (algo)", "Bitte beantworten Sie alle Fragen.", "B1"],
    ["beschweren (sich)", "quejarse", "Er hat sich über den Lärm beschwert.", "B1"],
  ] },
  { prefix: "ver-", type: "insep", idea: "cambio, error, final", items: [
    ["verstehen", "entender", "Ich verstehe dich nicht.", "A1"],
    ["vergessen", "olvidar", "Ich habe meinen Schirm vergessen.", "A2"],
    ["verschlafen", "quedarse dormido", "Heute habe ich verschlafen.", "B1"],
    ["verschieben", "aplazar", "Wir müssen den Termin verschieben.", "B1"],
  ] },
  { prefix: "er- / ent- / zer-", type: "insep", idea: "logro / separación / destrucción", items: [
    ["erklären", "explicar", "Kannst du mir das erklären?", "A2"],
    ["erreichen", "alcanzar, localizar", "Ich habe ihn telefonisch nicht erreicht.", "B1"],
    ["entscheiden", "decidir", "Wir haben uns für die kleine Wohnung entschieden.", "B1"],
    ["zerbrechen", "romper(se) en pedazos", "Das Glas ist zerbrochen.", "B1"],
  ] },
  { prefix: "über- / um- / unter-", type: "both", idea: "separable (literal) o inseparable (figurado)", items: [
    ["übersetzen", "traducir (insep.)", "Kannst du diesen Brief übersetzen?", "B1"],
    ["übernachten", "pasar la noche (insep.)", "Wir übernachten in einer Pension.", "A2"],
    ["umsteigen", "hacer transbordo (sep.)", "In Köln steigen wir um.", "A2"],
    ["unterschreiben", "firmar (insep.)", "Bitte unterschreiben Sie hier.", "A2"],
  ] },
];

const B = (t) => `<b>${t}</b>`;
// Formación de palabras: apuntes (piezas de Lesson).
export const WORD_FORMATION = [
  { def: "El alemán crea palabras nuevas sobre todo de dos maneras: <b>componiendo</b> (pegar palabras: <i>Haus + Tür = Haustür</i>) y <b>derivando</b> (añadir prefijos y sufijos: <i>freund → freundlich → Freundlichkeit</i>). Si conoces las piezas, entiendes palabras que nunca has visto." },
  { h: "Composición: la última palabra manda" },
  { table: { head: ["piezas", "compuesto", "español"], rows: [
    ["das Haus + die Tür", `${B("die")} Haustür`, "la puerta de casa"],
    ["die Kinder + der Garten", `${B("der")} Kindergarten`, "la guardería"],
    ["arbeiten + der Platz", `${B("der")} Arbeitsplatz`, "el puesto de trabajo"],
    ["die Hand + der Schuh", `${B("der")} Handschuh`, "el guante"],
  ], rowHeads: false } },
  { tip: { kind: "truco", html: "Lee los compuestos <b>de derecha a izquierda</b>: <i>Handschuh</i> es un «zapato de mano»; <i>Kühlschrank</i>, un «armario que enfría». El género y el plural son los de la <b>última</b> pieza. La <i>-s-</i> de <i>Arbeit<b>s</b>platz</i> solo une." } },
  { h: "Sufijos de sustantivo" },
  { table: { head: ["sufijo", "género", "de…", "ejemplos"], rows: [
    ["-ung", "die", "verbo", "wohnen → die Wohnung, meinen → die Meinung"],
    ["-heit / -keit", "die", "adjetivo", "frei → die Freiheit, möglich → die Möglichkeit"],
    ["-schaft", "die", "sustantivo", "der Freund → die Freundschaft"],
    ["-er", "der", "verbo (persona, aparato)", "lehren → der Lehrer, rechnen → der Rechner"],
    ["-in", "die", "persona femenina", "der Lehrer → die Lehrerin"],
    ["-chen / -lein", "das", "diminutivo", "das Haus → das Häuschen"],
  ], rowHeads: false } },
  { h: "Sufijos y prefijos de adjetivo" },
  { table: { head: ["pieza", "significado", "ejemplos"], rows: [
    ["-lich", "relacionado con", "der Freund → freundlich, der Tag → täglich"],
    ["-ig", "que tiene", "die Sonne → sonnig, die Lust → lustig"],
    ["-bar", "que se puede", "trinken → trinkbar, essen → essbar"],
    ["-los", "sin", "die Arbeit → arbeitslos, der Sinn → sinnlos"],
    ["un-", "contrario", "freundlich → unfreundlich, möglich → unmöglich"],
  ], rowHeads: false } },
  { cards: [
    { title: "Familia de «fahren»", sub: "una raíz, muchas palabras", ex: "fahren, die Fahrt, der Fahrer, das Fahrrad, die Abfahrt, erfahren" },
    { title: "Familia de «sprechen»", sub: "cambio de vocal en el sustantivo", ex: "sprechen, die Sprache, der Spruch, das Gespräch, besprechen" },
    { title: "Familia de «frei»", sub: "adjetivo → sustantivo → verbo", ex: "frei, die Freiheit, freiwillig, befreien, die Freizeit" },
  ] },
  { tip: { kind: "ojo", html: "No todo compuesto es transparente: <i>der Handschuh</i> sí, pero <i>die Schadenfreude</i> («alegrarse del mal ajeno») o <i>das Fingerspitzengefühl</i> («tacto, mano izquierda») hay que aprenderlos como expresión." } },
];

// Textos con audio de este panel (para el generador).
export function vocabularyTexts() {
  const out = [];
  for (const t of THEMES) for (const [de, , , ex] of t.words) out.push(de.replace(/\s*\(.*?\)/g, "").replace(/\s*\/\s*/g, ", "), ex);
  for (const g of FVG) for (const [expr, , ex] of g.items) out.push(expr, ex);
  for (const g of PREFIXES) for (const [v, , ex] of g.items) out.push(v.replace(/\s*\(.*?\)/g, ""), ex);
  return out;
}

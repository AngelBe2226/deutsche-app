// Corrector de escritura por reglas (sin IA, funciona sin conexión).
// Busca errores frecuentes de hispanohablantes en alemán: mayúsculas,
// puntuación, orden de palabras (V2, verbo al final), auxiliares, casos tras
// preposición, género con artículos indefinidos y posesivos, registro de las
// cartas y calcos del español. Prefiere callar a avisar de algo dudoso.
//
//   checkText(text) → { issues: [{ s, e, kind, cat, title, msg, fix? }], stats }
//   kind: "error" (casi seguro) | "tip" (consejo)
//   fix: { s, e, text } — reemplazo exacto en el texto.
import { A1 } from "./data/vocab/a1.js";
import { A2 } from "./data/vocab/a2.js";
import { B1 } from "./data/vocab/b1.js";
import { B2 } from "./data/vocab/b2.js";
import { C1 } from "./data/vocab/c1.js";

// ---------- Diccionario ----------

// Sustantivos frecuentes que completan el vocabulario: género:Palabra/Plural
const EXTRA_NOUNS = `
m:Tisch/Tische m:Stuhl/Stühle m:Tag/Tage m:Monat/Monate m:Hund/Hunde m:Kaffee/Kaffees m:Tee/Tees m:Wein/Weine m:Apfel/Äpfel
m:Bus/Busse m:Zug/Züge m:Platz/Plätze m:Termin/Termine m:Kurs/Kurse m:Film/Filme m:Brief/Briefe m:Job/Jobs m:Beruf/Berufe
m:Urlaub/Urlaube m:Sommer/Sommer m:Winter/Winter m:Abend/Abende m:Morgen/Morgen m:Mittag/Mittage m:Garten/Gärten m:Park/Parks
m:Computer/Computer m:Laptop/Laptops m:Fehler/Fehler m:Grund/Gründe m:Wunsch/Wünsche m:Kuchen/Kuchen m:Kollege/Kollegen
m:Lehrer/Lehrer m:Arzt/Ärzte m:Student/Studenten m:Chef/Chefs m:Nachbar/Nachbarn m:Kunde/Kunden m:Name/Namen m:Mensch/Menschen
m:Schlüssel/Schlüssel m:Koffer/Koffer m:Pass/Pässe m:Flughafen/Flughäfen m:Bahnhof/Bahnhöfe m:Supermarkt/Supermärkte
m:Markt/Märkte m:Spaß/— m:Hunger/— m:Durst/— m:Unterricht/— m:Sport/— m:Fußball/— m:Geburtstag/Geburtstage m:Vorschlag/Vorschläge
m:Weg/Wege m:Preis/Preise m:Ausflug/Ausflüge m:Besuch/Besuche m:Raum/Räume m:Schrank/Schränke m:Kühlschrank/Kühlschränke
m:Salat/Salate m:Käse/Käse m:Saft/Säfte m:Tipp/Tipps m:Hotel/Hotels m:Strand/Strände m:See/Seen m:Berg/Berge m:Fluss/Flüsse
f:Zeit/Zeiten f:Woche/Wochen f:Uhr/Uhren f:Stadt/Städte f:Wohnung/Wohnungen f:Arbeit/Arbeiten f:Frage/Fragen f:Antwort/Antworten
f:Idee/Ideen f:Katze/Katzen f:Schule/Schulen f:Universität/Universitäten f:Familie/Familien f:Reise/Reisen f:Party/Partys
f:Firma/Firmen f:Stelle/Stellen f:Straße/Straßen f:Küche/Küchen f:Tür/Türen f:Tasche/Taschen f:Jacke/Jacken f:Hose/Hosen
f:Musik/— f:Lust/— f:Angst/Ängste f:Sprache/Sprachen f:Prüfung/Prüfungen f:Hausaufgabe/Hausaufgaben f:Nachricht/Nachrichten
f:E-Mail/E-Mails f:Mail/Mails f:Adresse/Adressen f:Nummer/Nummern f:Telefonnummer/Telefonnummern f:Rechnung/Rechnungen
f:Lehrerin/Lehrerinnen f:Ärztin/Ärztinnen f:Chefin/Chefinnen f:Kollegin/Kolleginnen f:Freundin/Freundinnen f:Nachbarin/Nachbarinnen
f:Bank/Banken f:Post/— f:Apotheke/Apotheken f:Bäckerei/Bäckereien f:Kirche/Kirchen f:Brücke/Brücken f:Insel/Inseln f:Natur/—
f:Möglichkeit/Möglichkeiten f:Meinung/Meinungen f:Erfahrung/Erfahrungen f:Hilfe/— f:Information/Informationen f:Anzeige/Anzeigen
f:Pause/Pausen f:Suppe/Suppen f:Milch/— f:Pizza/Pizzas f:Wurst/Würste f:Torte/Torten f:Flasche/Flaschen f:Tasse/Tassen
f:Gesundheit/— f:Kultur/Kulturen f:Geschichte/Geschichten f:Zukunft/— f:Welt/Welten f:Umwelt/— f:Heizung/Heizungen
n:Buch/Bücher n:Auto/Autos n:Haus/Häuser n:Zimmer/Zimmer n:Land/Länder n:Jahr/Jahre n:Geld/— n:Problem/Probleme n:Wasser/—
n:Bier/Biere n:Brot/Brote n:Kind/Kinder n:Mädchen/Mädchen n:Handy/Handys n:Fahrrad/Fahrräder n:Wochenende/Wochenenden
n:Essen/— n:Frühstück/— n:Abendessen/— n:Mittagessen/— n:Restaurant/Restaurants n:Café/Cafés n:Kino/Kinos n:Theater/Theater
n:Museum/Museen n:Konzert/Konzerte n:Büro/Büros n:Geschenk/Geschenke n:Bett/Betten n:Fenster/Fenster n:Bild/Bilder n:Foto/Fotos
n:Wetter/— n:Glas/Gläser n:Ei/Eier n:Fleisch/— n:Obst/— n:Gemüse/— n:Ticket/Tickets n:Spiel/Spiele n:Lied/Lieder n:Wort/Wörter
n:Hobby/Hobbys n:Leben/— n:Gespräch/Gespräche n:Angebot/Angebote n:Interesse/Interessen n:Studium/Studien n:Praktikum/Praktika
n:Krankenhaus/Krankenhäuser n:Meer/Meere n:Dorf/Dörfer n:Zentrum/Zentren n:Formular/Formulare n:Paket/Pakete n:Thema/Themen
n:Ende/Enden n:Licht/Lichter n:Hemd/Hemden n:Kleid/Kleider n:Medikament/Medikamente n:Fieber/— n:Glück/— n:Recht/Rechte
`;

const ALL_VOCAB = [...A1, ...A2, ...B1, ...B2, ...C1];
const G = { der: "m", die: "f", das: "n" };

export const NOUNS = new Map(); // forma (minúsculas) → { g, sing, plural, isPlural }
const addNoun = (g, sing, plural) => {
  const pl = plural && plural !== "—" && !plural.startsWith("(") ? plural.replace(/^die /, "") : null;
  // Si no sabemos el plural, puede coincidir con el singular (-er, -el, -en, -chen).
  const same = pl ? pl === sing : /(er|el|en|chen|lein)$/.test(sing);
  const k = sing.toLowerCase();
  if (!NOUNS.has(k)) NOUNS.set(k, { g, sing, plural: pl, same, isPlural: false });
  if (pl && pl !== sing && !NOUNS.has(pl.toLowerCase())) NOUNS.set(pl.toLowerCase(), { g: "pl", sing, plural: pl, same, isPlural: true });
};
for (const r of ALL_VOCAB) {
  const m = /^(der|die|das) ([A-ZÄÖÜ][\wäöüß-]+)$/.exec(r[1]);
  if (m && r[4] !== "(solo plural)") addNoun(G[m[1]], m[2], r[4]);
}
for (const item of EXTRA_NOUNS.trim().split(/\s+/)) {
  const [g, rest] = item.split(":");
  const [sing, pl] = rest.split("/");
  addNoun(g, sing, pl === "—" ? "—" : pl);
}

// Palabras que no son sustantivos (para no pedir mayúscula a «essen», «morgen»…)
const NON_NOUN = new Set();
for (const r of ALL_VOCAB) {
  if (/^(der|die|das) /.test(r[1])) continue;
  for (const w of r[1].replace(/\(.*?\)/g, "").split(/[\s,/]+/)) if (w) NON_NOUN.add(w.toLowerCase());
}

// ---------- Verbos ----------

const TABLE = {
  sein: ["bin", "bist", "ist", "sind", "seid", "sind"],
  haben: ["habe", "hast", "hat", "haben", "habt", "haben"],
  werden: ["werde", "wirst", "wird", "werden", "werdet", "werden"],
  können: ["kann", "kannst", "kann", "können", "könnt", "können"],
  müssen: ["muss", "musst", "muss", "müssen", "müsst", "müssen"],
  wollen: ["will", "willst", "will", "wollen", "wollt", "wollen"],
  sollen: ["soll", "sollst", "soll", "sollen", "sollt", "sollen"],
  dürfen: ["darf", "darfst", "darf", "dürfen", "dürft", "dürfen"],
  mögen: ["mag", "magst", "mag", "mögen", "mögt", "mögen"],
  möchten: ["möchte", "möchtest", "möchte", "möchten", "möchtet", "möchten"],
  wissen: ["weiß", "weißt", "weiß", "wissen", "wisst", "wissen"],
  "sein (pas.)": ["war", "warst", "war", "waren", "wart", "waren"],
  "haben (pas.)": ["hatte", "hattest", "hatte", "hatten", "hattet", "hatten"],
  "können (cond.)": ["könnte", "könntest", "könnte", "könnten", "könntet", "könnten"],
  "werden (cond.)": ["würde", "würdest", "würde", "würden", "würdet", "würden"],
  tun: ["tue", "tust", "tut", "tun", "tut", "tun"],
};
const PERSONS = ["ich", "du", "er", "wir", "ihr", "sie"];
// Verbos con cambio vocálico: solo du / er (el resto se genera).
const STRONG = {
  fahren: ["fährst", "fährt"], schlafen: ["schläfst", "schläft"], laufen: ["läufst", "läuft"], tragen: ["trägst", "trägt"],
  waschen: ["wäschst", "wäscht"], fallen: ["fällst", "fällt"], halten: ["hältst", "hält"], lassen: ["lässt", "lässt"],
  essen: ["isst", "isst"], geben: ["gibst", "gibt"], helfen: ["hilfst", "hilft"], nehmen: ["nimmst", "nimmt"],
  sprechen: ["sprichst", "spricht"], treffen: ["triffst", "trifft"], vergessen: ["vergisst", "vergisst"], werfen: ["wirfst", "wirft"],
  lesen: ["liest", "liest"], sehen: ["siehst", "sieht"], empfehlen: ["empfiehlst", "empfiehlt"], sterben: ["stirbst", "stirbt"],
  vergeben: ["vergibst", "vergibt"], gefallen: ["gefällst", "gefällt"], schlagen: ["schlägst", "schlägt"], wachsen: ["wächst", "wächst"],
  brechen: ["brichst", "bricht"], messen: ["misst", "misst"], erhalten: ["erhältst", "erhält"], verlassen: ["verlässt", "verlässt"],
};
const COMMON_VERBS =
  "wohnen leben arbeiten lernen machen spielen kaufen kochen gehen kommen trinken essen schlafen fahren sprechen sehen lesen schreiben " +
  "finden suchen brauchen kennen glauben denken hoffen sagen fragen antworten hören warten bleiben liegen stehen sitzen studieren " +
  "telefonieren besuchen bezahlen bestellen bekommen verstehen beginnen helfen nehmen geben treffen tanzen singen schwimmen reisen " +
  "lieben putzen duschen waschen tragen laufen rennen bringen öffnen schließen zeigen erklären erzählen feiern heißen wandern " +
  "kosten dauern passen gehören danken mieten zahlen regnen schneien fliegen holen legen stellen setzen packen buchen reservieren " +
  "verdienen vergessen verlieren gewinnen probieren erinnern ändern sammeln lächeln lachen weinen rauchen benutzen brauchen";

const INF = new Set(); // infinitivos conocidos
const FORMS = new Map(); // forma → [{ v, p }] (p: índice de persona)
const addForm = (f, v, p) => {
  if (!FORMS.has(f)) FORMS.set(f, []);
  FORMS.get(f).push({ v, p });
};
function conjugate(inf) {
  let stem, base;
  if (/[^aeiouäöü]eln$/.test(inf) || /ern$/.test(inf)) {
    stem = inf.slice(0, -1);
    base = inf.endsWith("eln") ? inf.slice(0, -3) + "le" : inf.slice(0, -1) + "e";
    return [base, stem + "st", stem + "t", inf, stem + "t", inf];
  }
  if (!inf.endsWith("en")) return null;
  stem = inf.slice(0, -2);
  const e = /([dt]|[^aeiouäöülrh][mn])$/.test(stem) ? "e" : "";
  const du = /[sßzx]$/.test(stem) ? stem + e + "t" : stem + e + "st";
  return [stem + "e", du, stem + e + "t", inf, stem + e + "t", inf];
}
const VERB_SOURCE = new Set(COMMON_VERBS.split(/\s+/));
for (const r of ALL_VOCAB) {
  const w = r[1].replace(/^sich /, "").replace(/\s*\(.*\)$/, "");
  if (r[4] === "" && /^[a-zäöüß]+(en|ern|eln)$/.test(w)) VERB_SOURCE.add(w);
}
const NOT_VERBS = new Set(["gestern", "morgen", "oben", "unten", "offen", "trocken", "selten", "eigen", "außen", "innen", "neben", "hinten", "golden", "modern", "sauber", "lecker", "teuer", "ungeheuer", "sicher", "andern", "wegen", "gegen", "zusammen", "seltsam", "vorgestern", "übermorgen"]);
for (const inf of VERB_SOURCE) {
  if (NOT_VERBS.has(inf) || TABLE[inf]) continue;
  INF.add(inf);
  // Verbos separables o con forma rara: solo el infinitivo.
  if (/^(an|auf|aus|ein|mit|zu|ab|vor|zurück|weg|los|fern|nach|um|statt|teil|kennen)./.test(inf) && !/^(antworten|erinnern|zurück)$/.test(inf)) {
    if (!/^kennen$/.test(inf)) continue;
  }
  const f = conjugate(inf);
  if (!f) continue;
  f.forEach((x, p) => {
    if (STRONG[inf] && (p === 1 || p === 2)) return;
    addForm(x, inf, p);
  });
  if (STRONG[inf]) {
    addForm(STRONG[inf][0], inf, 1);
    addForm(STRONG[inf][1], inf, 2);
  }
}
for (const [v, forms] of Object.entries(TABLE)) {
  forms.forEach((f, p) => addForm(f, v, p));
  if (!v.includes("(")) INF.add(v);
}
const verbish = (x) => !x.cap && (FORMS.has(x.low) || INF.has(x.low) || PARTS.has(x.low));
const isFinite = (w) => FORMS.has(w) && !INF.has(w);
const isFiniteFor = (w, pron) => {
  const list = FORMS.get(w);
  if (!list) return false;
  const p = PERSON[pron];
  return list.some((x) => (pron === "sie" ? x.p === 2 || x.p === 5 : x.p === p));
};
const PERSON = { ich: 0, du: 1, er: 2, es: 2, man: 2, wir: 3, ihr: 4, sie: 5 };
const correctForm = (w, pron) => {
  const list = FORMS.get(w);
  if (!list) return null;
  const v = list[0].v;
  const forms = TABLE[v] || null;
  const p = pron === "sie" ? null : PERSON[pron];
  if (p == null) return null;
  if (forms) return forms[p];
  if (STRONG[v] && (p === 1 || p === 2)) return STRONG[v][p - 1];
  const c = conjugate(v);
  return c ? c[p] : null;
};

const MODALS = new Set([...TABLE.können, ...TABLE.müssen, ...TABLE.wollen, ...TABLE.sollen, ...TABLE.dürfen, ...TABLE.möchten, ...TABLE["können (cond.)"], "mag", "magst", "werde", "wirst", "wird", "werden", "werdet"]);
const HABEN_F = new Set([...TABLE.haben, ...TABLE["haben (pas.)"]]);
const SEIN_F = new Set([...TABLE.sein, ...TABLE["sein (pas.)"]]);
const HABEN_TO_SEIN = { habe: "bin", hast: "bist", hat: "ist", haben: "sind", habt: "seid", hatte: "war", hattest: "warst", hatten: "waren", hattet: "wart" };
const SEIN_TO_HABEN = Object.fromEntries(Object.entries(HABEN_TO_SEIN).map(([a, b]) => [b, a]));

// Participios
const IRREG_PART =
  "gegangen gekommen gefahren geflogen gegessen getrunken gesehen gelesen geschrieben gesprochen gegeben genommen gefunden geschlafen " +
  "getroffen geholfen geblieben gewesen gehabt geworden gewusst gekannt gedacht gebracht gelaufen geschwommen gesungen gestanden " +
  "gesessen gelegen verstanden bekommen vergessen begonnen angerufen aufgestanden angekommen eingeschlafen ferngesehen mitgebracht " +
  "gestorben gewonnen geheißen gezogen umgezogen angefangen ausgegangen getan gewaschen gerufen gestiegen geschnitten eingeladen " +
  "verloren gesprungen gerannt gewachsen verschwunden erschienen begegnet passiert eingekauft aufgewacht zurückgekommen mitgekommen " +
  "ausgestiegen eingestiegen umgestiegen gereist gewandert gelandet losgefahren weggegangen hingefallen geschehen ausgezogen eingezogen";
const PARTS = new Set(IRREG_PART.split(/\s+/));
for (const inf of INF) {
  if (TABLE[inf] || !inf.endsWith("en")) continue;
  const stem = inf.slice(0, -2);
  const t = /[dt]$|[^aeiouäöülrh][mn]$/.test(stem) ? "et" : "t";
  if (inf.endsWith("ieren")) PARTS.add(stem + "t");
  else if (/^(be|ver|er|ent|zer|ge|emp|miss)/.test(inf)) PARTS.add(stem + t);
  else PARTS.add("ge" + stem + t);
}
const SEIN_PART = new Set(
  ("gegangen gekommen geblieben gewesen geworden gestorben aufgestanden angekommen eingeschlafen aufgewacht passiert geschehen gereist " +
    "umgezogen ausgezogen eingezogen zurückgekommen mitgekommen ausgestiegen eingestiegen umgestiegen gelandet losgefahren weggegangen " +
    "ausgegangen hingefallen gewandert gesprungen gestiegen gerannt begegnet erschienen verschwunden gewachsen").split(" ")
);
const HABEN_PART = new Set(
  ("gearbeitet gemacht gegessen getrunken gekauft gesehen gelernt gespielt gehabt geschrieben gelesen gesagt gehört besucht telefoniert " +
    "geschlafen gewohnt gekocht gefragt geantwortet bekommen verstanden gefunden genommen gegeben gesprochen getroffen geholfen gewartet " +
    "studiert bezahlt angerufen eingekauft ferngesehen gefrühstückt geduscht getanzt gesungen gefeiert gebucht bestellt verdient geschickt gewonnen").split(" ")
);
const ADJ_PART = new Set(["geboren", "verheiratet", "geschieden", "interessiert", "bekannt", "geöffnet", "geschlossen", "verletzt", "begeistert", "enttäuscht", "überrascht", "eingeladen", "verliebt", "verloren", "gestresst", "gelangweilt", "beschäftigt", "zufrieden"]);

// ---------- Listas ----------

const SUBJ = new Set(["ich", "du", "er", "sie", "es", "wir", "ihr", "man"]);
const SUBJ_SAFE = new Set(["ich", "du", "er", "wir", "man"]);
const FRONT_ADV = new Set(
  ("heute morgen gestern dann danach jetzt später leider deshalb deswegen darum trotzdem außerdem zuerst abends morgens nachmittags " +
    "manchmal oft normalerweise natürlich hoffentlich vielleicht dort hier bald zum schließlich endlich übermorgen vorgestern " +
    "nächste nächstes nächsten letzte letztes letzten jeden jede jedes diese dieses diesen sonntags montags samstags früher einerseits andererseits zuerst anschließend dennoch stattdessen also").split(" ")
);
const FRONT_PREP = new Set(["am", "im", "um", "nach", "vor", "seit", "in", "ab", "an", "bei", "mit"]);
const SUBORD = new Set(["weil", "dass", "ob", "wenn", "obwohl", "als", "nachdem", "bevor", "falls", "damit", "sodass", "während", "seitdem", "bis"]);
const SUBORD_FRONT = new Set(["wenn", "weil", "als", "obwohl", "nachdem", "bevor", "falls", "da", "dass", "ob", "während", "seitdem", "sobald"]);
const COMMA_CONJ = new Set(["dass", "weil", "obwohl", "ob", "nachdem", "bevor", "wenn", "falls", "sodass", "obgleich"]);
const NO_COMMA_PREV = new Set(["und", "oder", "aber", "sondern", "so", "ohne", "als", "außer", "nur", "anstatt", "statt", "auch", "selbst", "gerade", "eben", "wie", "sogar", "allem", "erst", "besonders", "insbesondere", "je", "nämlich", "doch", "bzw", "beziehungsweise", "dann", "meistens", "vielleicht", "wahrscheinlich", "hauptsächlich", "teilweise", "oft", "vermutlich", "einfach"]);
const FUNC_CAP = new Set(["seit", "nach", "um", "am", "im", "ins", "vom", "zum", "zur", "über", "unter", "ohne", "gegen", "ich", "und", "oder", "aber", "nicht", "auch", "sehr", "mit", "für", "ist", "bin", "habe", "hast", "hat", "sind", "war", "wir", "er", "dass", "weil", "wenn", "gern", "gerne", "heute", "gestern", "immer", "oft", "nie", "auf", "zu", "von", "bei", "aus", "mein", "meine", "ein", "eine", "einen", "kein", "keine", "noch", "schon", "viel", "viele", "mir", "mich", "wie", "was", "möchte", "kann", "muss"]);
const DAYS = new Set(["montag", "dienstag", "mittwoch", "donnerstag", "freitag", "samstag", "sonnabend", "sonntag", "januar", "februar", "märz", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "dezember", "wochenende"]);
const LANGS = new Set(["deutsch", "spanisch", "englisch", "französisch", "italienisch", "portugiesisch", "russisch", "chinesisch", "arabisch", "türkisch", "japanisch", "katalanisch", "polnisch"]);
const LANG_PREV = new Set(["spreche", "sprichst", "spricht", "sprechen", "sprecht", "lerne", "lernst", "lernt", "lernen", "kann", "kannst", "verstehe", "verstehst", "versteht", "unterrichte", "studiere", "auf", "kein", "mein", "dein", "sein", "ihr", "gut", "fließend", "etwas", "bisschen", "wenig"]);
const PLACES = new Set(
  ("berlin hamburg münchen köln frankfurt stuttgart düsseldorf dresden leipzig bremen hannover nürnberg wien graz salzburg innsbruck zürich bern basel " +
    "genf luzern lausanne madrid barcelona sevilla valencia málaga malaga bilbao granada córdoba cordoba paris london rom lissabon prag amsterdam " +
    "spanien deutschland österreich italien frankreich england portugal mexiko argentinien kolumbien chile peru europa amerika afrika asien " +
    "australien kuba venezuela ecuador bolivien uruguay paraguay brasilien japan china russland polen griechenland schweden norwegen dänemark " +
    "holland belgien ungarn kroatien marokko ägypten kanada andalusien bayern katalonien galicien asturien").split(" ")
);
const ART_COUNTRIES = { schweiz: ["die", "der"], türkei: ["die", "der"], usa: ["die", "den"], niederlande: ["die", "den"], slowakei: ["die", "der"], ukraine: ["die", "der"] };
const MOTION = new Set(["gehe", "gehst", "geht", "gehen", "fahre", "fährst", "fährt", "fahren", "fahrt", "komme", "kommst", "kommt", "kommen", "laufe", "läufst", "läuft", "fliege", "fliegst", "fliegt", "fliegen", "reise", "reist", "reisen", "ziehe", "zieht", "ziehen"]);
const MOTION_INF = new Set(["gegangen", "gekommen", "gefahren", "gelaufen", "geflogen", "gereist", "gerannt", "gehen", "fahren", "kommen", "laufen", "fliegen", "reisen", "umgezogen", "gezogen", "zurückgekommen"]);
const REST = new Set(["bin", "bist", "ist", "sind", "seid", "war", "waren", "bleibe", "bleibst", "bleibt", "bleiben", "wohne", "wohnst", "wohnt", "wohnen", "lebe", "lebst", "lebt", "leben", "arbeite", "arbeitest", "arbeitet", "arbeiten", "studiere", "studierst", "studiert", "studieren"]);
const TRANS = new Set(
  ("habe hast hat haben habt brauche brauchst braucht brauchen suche suchst sucht suchen kaufe kaufst kauft kaufen möchte möchtest möchten " +
    "nehme nimmst nimmt nehmen sehe siehst sieht sehen kenne kennst kennt kennen finde findest findet finden bestelle bestellst bestellt bestellen " +
    "mag magst mögen bekomme bekommst bekommt bekommen liebe liebst liebt lieben besuche besuchst besucht besuchen trinke trinkst trinkt trinken " +
    "esse isst esst essen lese liest lesen schreibe schreibst schreibt schreiben mache machst macht machen treffe triffst trifft treffen").split(" ")
);
const DAT_PREP = new Set(["mit", "von", "bei", "zu", "aus", "nach", "seit"]);
const ACC_PREP = new Set(["für", "ohne", "gegen", "durch"]);
const WEAK_M = new Set(["student", "kollege", "junge", "mensch", "name", "herr", "kunde", "nachbar", "polizist", "tourist", "präsident", "patient", "praktikant", "journalist", "elefant", "löwe", "affe", "neffe", "experte", "franzose", "russe", "pole", "grieche", "türke", "kandidat", "soldat", "architekt", "fotograf", "biologe", "psychologe"]);
const COMPARATIVES = new Set("größer kleiner besser mehr weniger schneller langsamer älter jünger teurer billiger günstiger schöner länger kürzer lieber höher wärmer kälter einfacher schwieriger leichter schwerer interessanter wichtiger ruhiger lauter später näher stärker ärmer reicher öfter netter moderner gesünder schlechter dicker dünner breiter enger".split(" "));
const MEHR_ADJ = { groß: "größer", klein: "kleiner", gut: "besser", schön: "schöner", interessant: "interessanter", teuer: "teurer", billig: "billiger", schnell: "schneller", alt: "älter", jung: "jünger", wichtig: "wichtiger", einfach: "einfacher", schwierig: "schwieriger", leicht: "leichter", schwer: "schwerer", lang: "länger", kurz: "kürzer", nett: "netter", intelligent: "intelligenter", modern: "moderner", warm: "wärmer", kalt: "kälter", hoch: "höher", ruhig: "ruhiger", laut: "lauter", praktisch: "praktischer", bequem: "bequemer", gesund: "gesünder", günstig: "günstiger", langsam: "langsamer", teuer: "teurer", wenig: "weniger", stark: "stärker", flexibel: "flexibler", effizient: "effizienter", produktiv: "produktiver", sicher: "sicherer", gefährlich: "gefährlicher", schwach: "schwächer", sauber: "sauberer", schmutzig: "schmutziger", bekannt: "bekannter", beliebt: "beliebter", schlecht: "schlechter", spät: "später", früh: "früher" };
const HAVE_NOUNS = new Set(["hunger", "durst", "angst", "lust", "zeit", "glück", "fieber", "kopfschmerzen", "schmerzen", "bauchschmerzen", "recht", "pech", "spaß"]);
const BE_ADJ = new Set(["müde", "krank", "hungrig", "durstig", "glücklich", "traurig", "nervös", "fertig", "zufrieden"]);
const COLD = new Set(["kalt", "warm", "heiß"]);
const ABBR = new Set(["z", "b", "bzw", "usw", "ca", "nr", "dr", "hr", "fr", "evtl", "ggf", "inkl", "bzgl", "etc", "vgl", "d", "h", "u", "a", "s", "o", "str", "tel", "prof", "mio", "mrd", "st", "jh", "ff", "min", "max", "std", "mo", "di", "mi", "do", "sa", "so"]);
const NUMWORDS = new Set("eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig hundert".split(" "));
const CONNECTORS = ["weil", "denn", "deshalb", "deswegen", "darum", "trotzdem", "obwohl", "außerdem", "zuerst", "danach", "schließlich", "zum schluss", "aber", "sondern", "jedoch", "allerdings", "dass", "wenn", "damit", "sodass", "einerseits", "andererseits", "zum beispiel", "meiner meinung nach", "dagegen", "stattdessen", "also", "nämlich", "anschließend", "falls", "während", "nachdem", "bevor", "sowohl", "weder", "entweder"];

// ---------- Tokens ----------

const WORD = "A-Za-zÄÖÜäöüßéèàáíóúñ";
const TOKEN_RE = new RegExp(`[${WORD}]+(?:-[${WORD}]+)*|\\d+(?:[.,:]\\d+)?|\\n|[.,;:!?…"„“”«»()–-]`, "g");

function tokenize(text) {
  const out = [];
  for (const m of text.matchAll(TOKEN_RE)) {
    const t = m[0];
    const type = t === "\n" ? "nl" : /^\d/.test(t) ? "num" : new RegExp(`^[${WORD}]`).test(t) ? "w" : "p";
    out.push({ t, s: m.index, e: m.index + t.length, type, low: t.toLowerCase(), cap: /^[A-ZÄÖÜ]/.test(t) });
  }
  return out;
}

// Frases: listas de tokens. Un salto de línea tras coma (saludo) no corta.
function sentences(tokens) {
  const out = [];
  let cur = [];
  const push = () => {
    if (cur.some((x) => x.type === "w")) out.push(cur);
    cur = [];
  };
  for (let i = 0; i < tokens.length; i++) {
    const tk = tokens[i];
    if (tk.type === "nl") {
      const prev = cur.filter((x) => x.type !== "nl").at(-1);
      if (prev && prev.t === ",") {
        cur.push(tk);
        continue;
      }
      push();
      continue;
    }
    cur.push(tk);
    if (/^[.!?…]$/.test(tk.t)) {
      const prev = tokens[i - 1];
      const next = tokens[i + 1];
      if (tk.t === "." && prev && ((prev.type === "num" && prev.t.length <= 3) || (prev.type === "w" && (ABBR.has(prev.low) || prev.t.length === 1)))) continue;
      if (next && /^[.!?…]$/.test(next.t)) continue;
      if (next && next.type === "w" && !next.cap && tk.t === "." && prev?.type === "w" && prev.t.length <= 3) continue;
      push();
    }
  }
  push();
  return out;
}

const words = (list) => list.filter((x) => x.type === "w" || x.type === "num");
function clauses(sent) {
  const out = [];
  let cur = [];
  for (const tk of sent) {
    if (/^[,;:()–"„“”«»-]$/.test(tk.t) || tk.type === "nl") {
      if (cur.length) out.push(cur);
      cur = [];
    } else if (tk.type === "w" || tk.type === "num") cur.push(tk);
  }
  if (cur.length) out.push(cur);
  return out;
}

const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
const keepCase = (orig, repl) => (/^[A-ZÄÖÜ]/.test(orig) ? cap(repl) : repl);
const isAdjLike = (tk) => tk && tk.type === "w" && !tk.cap && /(e|en|er|es|em)$/.test(tk.low) && !FUNC_CAP.has(tk.low) && !FORMS.has(tk.low) && !SUBJ.has(tk.low);
const noun = (tk) => (tk && tk.type === "w" && tk.cap ? NOUNS.get(tk.low) : null);
// Sustantivo tras artículo, saltando hasta dos adjetivos.
function nounAfter(ws, i) {
  let j = i + 1;
  const adjs = [];
  while (j < ws.length && adjs.length < 2 && isAdjLike(ws[j]) && !/^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines|kein|keine|diese|dieser|diesen|diesem|jede|jeder|jeden|jedem|alle|meine|deine|seine|ihre|unsere|eure)$/.test(ws[j].low)) adjs.push(ws[j++]);
  const n = noun(ws[j]);
  return n ? { n, tk: ws[j], adjs, j } : null;
}
const GENDER = { m: "masculino", f: "femenino", n: "neutro", pl: "plural" };
const ART_DEF = { m: "der", f: "die", n: "das" };

// ---------- Comprobación ----------

export function checkText(text) {
  const issues = [];
  const add = (s, e, kind, cat, title, msg, fix) => issues.push({ s, e, kind, cat, title, msg, fix });
  const fixWord = (tk, repl) => ({ s: tk.s, e: tk.e, text: repl });
  if (!text || !text.trim()) return { issues, stats: emptyStats() };

  const tokens = tokenize(text);
  const sents = sentences(tokens);
  const allWords = words(tokens);

  // ---- Espacios y signos (texto plano)
  for (const m of text.matchAll(/[ \t]+([,.;:!?])/g)) {
    if (m[1] === "." && text[m.index + m[0].length] === ".") continue;
    add(m.index, m.index + m[0].length, "error", "Puntuación", "Espacio antes del signo", `En alemán no se deja espacio antes de «${m[1]}».`, { s: m.index, e: m.index + m[0].length, text: m[1] });
  }
  for (const m of text.matchAll(new RegExp(`([,;!?])(?=[${WORD}])`, "g"))) {
    add(m.index, m.index + 2, "error", "Puntuación", "Falta un espacio", `Después de «${m[1]}» va un espacio.`, { s: m.index, e: m.index + 1, text: m[1] + " " });
  }
  for (const m of text.matchAll(new RegExp(`([${WORD}]{3,})\\.(?=[A-ZÄÖÜ][a-zäöü])`, "g"))) {
    const at = m.index + m[1].length;
    add(at, at + 2, "error", "Puntuación", "Falta un espacio", "Después del punto va un espacio.", { s: at, e: at + 1, text: ". " });
  }
  for (const m of text.matchAll(/(?<=\S) {2,}(?=\S)/g)) add(m.index, m.index + m[0].length, "tip", "Puntuación", "Espacio doble", "Sobra un espacio.", { s: m.index, e: m.index + m[0].length, text: " " });
  for (const m of text.matchAll(/([!?]){2,}/g)) add(m.index, m.index + m[0].length, "tip", "Puntuación", "Signos repetidos", "En un texto escrito basta con un signo. Y en alemán no se usan «¿» ni «¡» al principio.", { s: m.index, e: m.index + m[0].length, text: m[1] });
  for (const m of text.matchAll(/[¿¡]/g)) add(m.index, m.index + 1, "error", "Puntuación", "Signo español", "En alemán no hay signos de apertura: la pregunta solo lleva «?» al final.", { s: m.index, e: m.index + 1, text: "" });

  // ---- Carta: saludo y despedida
  const lines = [];
  {
    let pos = 0;
    for (const l of text.split("\n")) {
      lines.push({ t: l, s: pos });
      pos += l.length + 1;
    }
  }
  const formal = /sehr geehrte|damen und herren/i.test(text);
  for (let li = 0; li < lines.length; li++) {
    const { t, s } = lines[li];
    const tt = t.trim();
    const off = s + t.indexOf(tt);
    let m;
    if ((m = /^(Sehr geehrte)(\s+)(Herr)\b/.exec(tt))) add(off, off + m[1].length, "error", "Registro", "Saludo: geehrter Herr", "Con «Herr» el adjetivo lleva -r: Sehr geehrter Herr…", { s: off, e: off + m[1].length, text: "Sehr geehrter" });
    if ((m = /^(Sehr geehrter)(\s+)(Frau)\b/.exec(tt))) add(off, off + m[1].length, "error", "Registro", "Saludo: geehrte Frau", "Con «Frau» es «Sehr geehrte Frau…», sin -r.", { s: off, e: off + m[1].length, text: "Sehr geehrte" });
    if ((m = /^(Liebe)(\s+)(Herr)\b/.exec(tt))) add(off, off + 5, "error", "Registro", "Saludo: Lieber Herr", "Para un hombre: «Lieber Herr…» / «Lieber Jonas».", { s: off, e: off + 5, text: "Lieber" });
    if ((m = /^(Lieber)(\s+)(Frau)\b/.exec(tt))) add(off, off + 6, "error", "Registro", "Saludo: Liebe Frau", "Para una mujer: «Liebe Frau…» / «Liebe Anna».", { s: off, e: off + 6, text: "Liebe" });
    const nonEmptyBefore = lines.slice(0, li).filter((x) => x.t.trim()).length;
    const isGreeting = nonEmptyBefore <= 2 && /^(Sehr geehrte[rn]?|Liebe[r]?|Hallo|Hi|Guten Tag|Grüezi|Servus|Moin)\b/.test(tt) && !/(grüße|gruß)/i.test(tt) && tt.split(/\s+/).length <= 7 && !/[.?]/.test(tt);
    const nextLine = lines.slice(li + 1).find((x) => x.t.trim());
    if (isGreeting && nextLine && !/[,!]$/.test(tt)) {
      const end = off + tt.length;
      add(end - 1, end, "error", "Puntuación", "Coma tras el saludo", "Después del saludo va una coma, y la carta sigue en minúscula: «Liebe Anna, wie geht's?»", { s: end, e: end, text: "," });
    }
    if ((m = /^((?:Mit )?(?:freundlichen|herzlichen|lieben|vielen|besten|schönen|viele|liebe|herzliche|beste|freundliche) Grüßen?)\s*,\s*$/i.exec(tt))) {
      const ci = off + tt.lastIndexOf(",");
      add(ci, ci + 1, "error", "Puntuación", "Sin coma tras la despedida", "En alemán la despedida no lleva coma: «Mit freundlichen Grüßen» y debajo el nombre.", { s: ci, e: ci + 1, text: "" });
    }
  }
  // Registro mezclado
  {
    const duTk = allWords.filter((w) => /^(du|dich|dir|dein|deine|deinen|deinem|deiner|deines|euch|euer|eure|euren)$/i.test(w.t));
    const sieTk = allWords.filter((w, i) => /^(Ihnen|Ihr|Ihre|Ihren|Ihrem|Ihrer)$/.test(w.t) && i > 0 && !/[.!?\n]/.test(text.slice(allWords[i - 1].e, w.s)));
    if (formal && duTk.length) {
      const w = duTk[0];
      add(w.s, w.e, "error", "Registro", "du en una carta formal", "Has empezado con «Sehr geehrte…», así que el texto va de usted: Sie, Ihnen, Ihr (con mayúscula).");
    } else if (duTk.length && sieTk.length) {
      const w = duTk.length < sieTk.length ? duTk[0] : sieTk[0];
      add(w.s, w.e, "error", "Registro", "Mezclas du y Sie", "Elige un registro y mantenlo: o todo de tú (du, dir, dein) o todo de usted (Sie, Ihnen, Ihr).");
    }
    if (formal) {
      const m = /\b(Liebe Grüße|Viele Grüße|Bis bald|Tschüss|LG)\b/.exec(text);
      if (m) add(m.index, m.index + m[0].length, "tip", "Registro", "Despedida informal", "En una carta formal la despedida es «Mit freundlichen Grüßen».");
      for (const w of allWords) {
        if (w.t === "ihnen") add(w.s, w.e, "tip", "Registro", "¿Ihnen de usted?", "Si te diriges a la persona de usted, «Ihnen» va con mayúscula. «ihnen» en minúscula significa «a ellos».", fixWord(w, "Ihnen"));
      }
      for (const m of text.matchAll(/\b(könnten|können|würden|möchten|hätten|wären|haben|sind) (sie)\b(?= (mir|uns|bitte|vielleicht|noch))/g)) {
        const s = m.index + m[1].length + 1;
        add(s, s + 3, "tip", "Registro", "¿Sie de usted?", "Si es «usted», va con mayúscula: Sie.", { s, e: s + 3, text: "Sie" });
      }
    }
    if (duTk.length && /mit freundlichen grüßen/i.test(text) && !formal) {
      const m = /mit freundlichen grüßen/i.exec(text);
      add(m.index, m.index + m[0].length, "tip", "Registro", "Despedida muy formal", "Si tuteas a la persona, despídete con «Liebe Grüße» o «Viele Grüße».");
    }
  }

  // ---- Por palabra
  for (let i = 0; i < allWords.length; i++) {
    const w = allWords[i];
    const prev = allWords[i - 1];
    const between = prev ? text.slice(prev.e, w.s) : "";
    if (w.type !== "w") continue;
    // Palabra repetida
    if (prev && prev.low === w.low && /^\s+$/.test(between) && !/^(die|der|das|sie)$/.test(w.low)) {
      add(prev.s, w.e, "error", "Estilo", "Palabra repetida", `«${w.t}» aparece dos veces seguidas.`, { s: prev.e, e: w.e, text: "" });
    }
    // Sustantivo en minúscula
    if (!w.cap && NOUNS.has(w.low) && !NON_NOUN.has(w.low) && !FORMS.has(w.low) && !INF.has(w.low) && !FUNC_CAP.has(w.low) && !MEHR_ADJ[w.low] && !COMPARATIVES.has(w.low) && !/^(morgen|abend|mittag|recht|leben|essen|spaß|angst|schuld|bitte|danke|weg|teil|statt|heim|preis|halt|kosten|reisen|treffen|wissen|ende|paar|junge|jungen|alter|enden|unternehmen|vertrauen|regeln|rücken)$/.test(w.low)) {
      const n = NOUNS.get(w.low);
      const form = n.isPlural ? n.plural : n.sing;
      add(w.s, w.e, "error", "Mayúsculas", "Sustantivo con minúscula", `En alemán todos los sustantivos van con mayúscula: ${form}.`, fixWord(w, form));
    } else if (!w.cap && PLACES.has(w.low)) {
      add(w.s, w.e, "error", "Mayúsculas", "Nombre propio con minúscula", `Los nombres de ciudades y países van con mayúscula: ${cap(w.t)}.`, fixWord(w, cap(w.t)));
    } else if (!w.cap && DAYS.has(w.low)) {
      add(w.s, w.e, "error", "Mayúsculas", "Día o mes con minúscula", `Al revés que en español, los días y los meses son sustantivos y van con mayúscula: ${cap(w.t)}.`, fixWord(w, cap(w.t)));
    } else if (!w.cap && LANGS.has(w.low) && prev && LANG_PREV.has(prev.low)) {
      add(w.s, w.e, "error", "Mayúsculas", "Idioma con mayúscula", `El idioma es un sustantivo: «${prev.t} ${cap(w.t)}».`, fixWord(w, cap(w.t)));
    }
  }

  // ---- Por frase
  let ichStarts = 0;
  for (const sent of sents) {
    const ws = words(sent);
    if (!ws.length) continue;
    const first = ws[0];
    const firstTok = sent.find((x) => x.type !== "nl");
    // Mayúscula al empezar
    if (first.type === "w" && !first.cap && firstTok === first) {
      add(first.s, first.e, "error", "Mayúsculas", "Mayúscula al empezar", "La frase empieza con mayúscula.", fixWord(first, cap(first.t)));
    }
    // Mayúscula en medio de la frase
    for (let i = 1; i < ws.length; i++) {
      const w = ws[i];
      if (w.type !== "w" || !w.cap || !FUNC_CAP.has(w.low)) continue;
      const gap = text.slice(ws[i - 1].e, w.s);
      if (/[:"„“«(]/.test(gap)) continue;
      const afterGreeting = /,\s*\n/.test(gap);
      add(w.s, w.e, "error", "Mayúsculas", afterGreeting ? "Tras el saludo, minúscula" : "Mayúscula innecesaria", afterGreeting ? "Después de la coma del saludo la carta sigue en minúscula (salvo sustantivos y Sie)." : `«${w.t}» no es sustantivo: va en minúscula en medio de la frase.`, fixWord(w, w.low));
    }
    // Frase muy larga
    if (ws.length > 38) add(first.s, ws.at(-1).e, "tip", "Estilo", "Frase muy larga", `Esta frase tiene ${ws.length} palabras. Divídela en dos para que se lea mejor.`);
    // Comienzos repetidos con «Ich»
    if (first.low === "ich") {
      ichStarts++;
      if (ichStarts === 3) add(first.s, first.e, "tip", "Estilo", "Tres frases seguidas con «Ich»", "Varía el comienzo: «Am Wochenende gehe ich…», «Deshalb habe ich…». Recuerda que el verbo sigue en segunda posición.");
    } else ichStarts = 0;

    // Inversión tras adverbio inicial: Heute ich gehe → Heute gehe ich
    if (ws.length >= 3 && first.type === "w") {
      let k = -1;
      if (FRONT_ADV.has(first.low) && SUBJ.has(ws[1].low) && ws[1].low !== "ihr" && isFinite(ws[2].low)) k = 1;
      else if (FRONT_PREP.has(first.low) && first.cap) {
        for (let j = 2; j <= 3 && j < ws.length - 1; j++) {
          if (SUBJ_SAFE.has(ws[j].low) && isFinite(ws[j + 1].low) && !text.slice(first.s, ws[j].s).includes(",")) {
            k = j;
            break;
          }
        }
      } else if ((first.low === "letztes" || first.low === "nächstes" || first.low === "nächste" || first.low === "letzte" || first.low === "jeden") && ws.length > 3 && SUBJ.has(ws[2].low) && isFinite(ws[3].low)) k = 2;
      if (k > 0 && !text.slice(ws[0].s, ws[k].s).includes(",")) {
        const p = ws[k], v = ws[k + 1];
        add(p.s, v.e, "error", "Orden de palabras", "El verbo va en segunda posición", `Si empiezas por «${ws.slice(0, k).map((x) => x.t).join(" ")}», el verbo va justo después y el sujeto detrás: «… ${v.t} ${p.t === "Sie" ? "Sie" : p.low} …».`, { s: p.s, e: v.e, text: `${v.t} ${p.t === "Sie" ? "Sie" : p.low}` });
      }
    }
    // Subordinada inicial: Wenn ich Zeit habe, ich gehe → , gehe ich
    if (first.type === "w" && SUBORD_FRONT.has(first.low)) {
      const ci = sent.findIndex((x) => x.t === ",");
      if (ci > 0) {
        const after = words(sent.slice(ci + 1));
        if (after.length >= 2 && SUBJ.has(after[0].low) && isFinite(after[1].low)) {
          const p = after[0], v = after[1];
          add(p.s, v.e, "error", "Orden de palabras", "Verbo después de la coma", `Cuando la frase empieza con una subordinada («${first.t}…»), el verbo principal va justo después de la coma: «…, ${v.t} ${p.low} …».`, { s: p.s, e: v.e, text: `${v.t} ${p.t === "Sie" ? "Sie" : p.low}` });
        }
      }
    }

    // Por cláusula
    const cls = clauses(sent);
    for (let ci = 0; ci < cls.length; ci++) {
      const c = cls[ci];
      const lows = c.map((x) => x.low);
      // Verbo al final en subordinadas: weil ich habe keine Zeit
      for (let i = 0; i < c.length - 3; i++) {
        if (!SUBORD.has(lows[i])) continue;
        if (lows[i] === "als" && !SUBJ.has(lows[i + 1])) continue;
        if (lows[i] === "bis" || lows[i] === "während") continue;
        const p = lows[i + 1], v = lows[i + 2];
        if (SUBJ.has(p) && isFinite(v) && i + 3 < c.length) {
          const rest = c.slice(i + 3);
          if (verbish(rest.at(-1))) {
            if (!(HABEN_F.has(v) || SEIN_F.has(v) || MODALS.has(v))) continue;
          }
          if (rest.some((x) => x.low === "und" || x.low === "oder")) continue;
          const vt = c[i + 2];
          add(vt.s, rest.at(-1).e, "error", "Orden de palabras", `Verbo al final tras «${c[i].t}»`, `En una subordinada con «${c[i].t}» el verbo conjugado va al final: «${c[i].t} ${c[i + 1].t} ${rest.map((x) => x.t).join(" ")} ${vt.t}».`, { s: vt.s, e: rest.at(-1).e, text: `${rest.map((x) => text.slice(x.s, x.e)).join(" ")} ${vt.t}` });
          break;
        }
      }
      // Pregunta indirecta: «Ich möchte wissen, wie viel kostet die Miete»
      if (ci > 0 && /^(wie|wo|wann|was|warum|wer|welche|welcher|welches|woher|wohin|wieso)$/.test(lows[0]) && /^(wissen|weiß|weißt|sagen|mitteilen|fragen|frage|fragt|erklären|zeigen|verstehe|verstehen|erzählen|schreiben)$/.test(cls[ci - 1].at(-1).low)) {
        let k = 1;
        while (k < c.length && /^(viel|viele|lange|oft|spät|alt|weit|teuer|groß)$/.test(lows[k])) k++;
        const vi = c.findIndex((x, j) => j >= k && isFinite(x.low) && !x.cap);
        if (vi >= 0 && vi < c.length - 1 && vi <= k + 1) {
          const rest = c.slice(vi + 1);
          if (!rest.some((x) => verbish(x) || x.low === "und")) {
            const vt = c[vi];
            add(vt.s, rest.at(-1).e, "error", "Orden de palabras", "Verbo al final en la pregunta indirecta", `Después de «${cls[ci - 1].at(-1).t}, ${c[0].t}…» la pregunta es indirecta y el verbo va al final: «${c.slice(0, vi).map((x) => x.t).join(" ")} ${rest.map((x) => x.t).join(" ")} ${vt.t}».`, { s: vt.s, e: rest.at(-1).e, text: `${rest.map((x) => text.slice(x.s, x.e)).join(" ")} ${vt.t}` });
          }
        }
      }
      // Concordancia sujeto-verbo (sujeto al principio de la cláusula)
      for (let i = 0; i < c.length - 1; i++) {
        const atStart = i === 0 || ["und", "aber", "oder", "denn", "sondern", "doch"].includes(lows[i - 1]);
        if (!atStart || !SUBJ.has(lows[i])) continue;
        const pron = lows[i], v = c[i + 1];
        if (!FORMS.has(v.low) || v.cap) continue;
        if (pron === "ihr" && (v.low === "ist" || v.low === "war")) continue;
        if (pron === "es" && (v.low === "sind" || v.low === "waren")) continue;
        if (isFiniteFor(v.low, pron)) continue;
        if (INF.has(v.low) && pron !== "ich" && pron !== "du" && pron !== "er" && pron !== "es" && pron !== "man") continue;
        const ok = correctForm(v.low, pron);
        if (!ok || ok === v.low) continue;
        add(c[i].s, v.e, "error", "Verbos", "Concordancia del verbo", `Con «${c[i].t}» el verbo es «${ok}».`, fixWord(v, ok));
      }
      // Inversión con verbo delante: «Kann du…?», «Hat ich…»
      for (let i = 0; i < c.length - 1; i++) {
        const v = c[i], p = c[i + 1];
        if (!SUBJ.has(p.low) || p.low === "ihr" || p.low === "es" || p.low === "sie") continue;
        const v0 = v.low;
        if (!(HABEN_F.has(v0) || SEIN_F.has(v0) || MODALS.has(v0))) continue;
        if (isFiniteFor(v0, p.low)) continue;
        if (i > 0 && SUBJ.has(c[i - 1].low)) continue;
        const ok = correctForm(v0, p.low);
        if (ok && ok !== v0) add(v.s, p.e, "error", "Verbos", "Concordancia del verbo", `Con «${p.t}» el verbo es «${ok}»: «${keepCase(v.t, ok)} ${p.t}».`, fixWord(v, keepCase(v.t, ok)));
      }
      // Participio al final: Ich habe gemacht meine Hausaufgaben
      for (let i = 0; i < c.length - 2; i++) {
        if (!(HABEN_F.has(lows[i]) || SEIN_F.has(lows[i]))) continue;
        const j = c.findIndex((x, k) => k > i && PARTS.has(x.low) && !ADJ_PART.has(x.low));
        if (j < 0 || j === c.length - 1) continue;
        const rest = c.slice(j + 1);
        if (rest.some((x) => verbish(x) || x.low === "worden" || x.low === "und" || x.low === "oder" || x.low === "als" || x.low === "wie")) continue;
        if (rest.length > 4) continue;
        const pt = c[j];
        add(pt.s, rest.at(-1).e, "error", "Orden de palabras", "El participio va al final", `En el Perfekt el participio cierra la frase: «… ${rest.map((x) => x.t).join(" ")} ${pt.t}».`, { s: pt.s, e: rest.at(-1).e, text: `${rest.map((x) => text.slice(x.s, x.e)).join(" ")} ${pt.t}` });
        break;
      }
      // Auxiliar: habe gegangen / bin gearbeitet
      for (let i = 0; i < c.length - 1; i++) {
        const a = lows[i];
        if (HABEN_F.has(a)) {
          const pt = c.slice(i + 1).find((x) => SEIN_PART.has(x.low));
          if (pt && !lows.includes("worden") && !c.slice(i + 1).some((x) => HABEN_PART.has(x.low))) {
            const to = HABEN_TO_SEIN[a];
            add(c[i].s, c[i].e, "error", "Verbos", "Auxiliar: sein", `«${pt.t}» forma el Perfekt con sein (movimiento o cambio de estado): «${keepCase(c[i].t, to)} … ${pt.t}».`, fixWord(c[i], keepCase(c[i].t, to)));
            break;
          }
        }
        if (SEIN_F.has(a) && i > 0 && ["ich", "du", "wir", "ihr"].includes(lows[i - 1])) {
          const pt = c.slice(i + 1).find((x) => HABEN_PART.has(x.low));
          if (pt && !lows.includes("worden")) {
            const to = SEIN_TO_HABEN[a];
            if (to) add(c[i].s, c[i].e, "error", "Verbos", "Auxiliar: haben", `«${pt.t}» forma el Perfekt con haben: «${c[i - 1].t} ${keepCase(c[i].t, to)} … ${pt.t}».`, fixWord(c[i], keepCase(c[i].t, to)));
            break;
          }
        }
      }
      // Modal + infinitivo al final: Ich kann sprechen Deutsch
      for (let i = 0; i < Math.min(c.length, 4); i++) {
        if (!MODALS.has(lows[i])) continue;
        const j = c.findIndex((x, k) => k > i && INF.has(x.low) && !x.cap && !(x.low === "sein" && c[k + 1]?.cap));
        if (j < 0 || j === c.length - 1) break;
        const rest = c.slice(j + 1);
        if (rest.some((x) => verbish(x) || /^(und|oder|aber|sowie|als|wie)$/.test(x.low))) break;
        if (rest.length > 4) break;
        const it = c[j];
        add(it.s, rest.at(-1).e, "error", "Orden de palabras", "El infinitivo va al final", `Con un verbo modal (${c[i].t}) el infinitivo cierra la frase: «… ${rest.map((x) => x.t).join(" ")} ${it.t}».`, { s: it.s, e: rest.at(-1).e, text: `${rest.map((x) => text.slice(x.s, x.e)).join(" ")} ${it.t}` });
        break;
      }
      // Modal + zu
      {
        const mi = lows.findIndex((x) => MODALS.has(x) && !/^(werde|wirst|wird|werden|werdet)$/.test(x));
        if (mi >= 0 && !lows.includes("um")) {
          for (let k = mi + 1; k < c.length - 1; k++) {
            if (lows[k] === "zu" && INF.has(lows[k + 1]) && !c[k + 1].cap) {
              add(c[k].s, c[k].e, "error", "Verbos", "Sin «zu» con modales", `Después de «${c[mi].t}» el infinitivo va sin «zu».`, { s: c[k].s, e: c[k + 1].s, text: "" });
              break;
            }
          }
        }
      }
      // wenn / als en pasado
      if (lows[0] === "wenn" && lows.some((x) => /^(war|waren|warst|hatte|hatten|hattest)$/.test(x)) && !/\b(immer|jedes mal|oft|jedes|manchmal)\b/i.test(sent.map((x) => x.t).join(" "))) {
        add(c[0].s, c[0].e, "tip", "Expresiones", "¿als en vez de wenn?", "Para algo que pasó una sola vez (o una etapa) en el pasado se usa «als»: «Als ich ein Kind war…». «Wenn» en pasado es para lo que se repetía.", fixWord(c[0], keepCase(c[0].t, "als")));
      }
      // würde + haben/sein/können → Konjunktiv II
      {
        const wi = lows.findIndex((x) => /^(würde|würdest|würden|würdet)$/.test(x));
        if (wi >= 0) {
          const last = lows.at(-1);
          const map = { haben: "hätte", sein: "wäre", können: "könnte", müssen: "müsste", dürfen: "dürfte" };
          if (map[last] && c.length - 1 > wi) add(c[wi].s, c.at(-1).e, "tip", "Estilo", `Mejor «${map[last]}»`, `Con ${last} se prefiere el Konjunktiv II directo: «${map[last]}» en lugar de «würde … ${last}».`);
        }
      }
    }
  }

  // ---- Patrones en la secuencia de palabras
  for (let i = 0; i < allWords.length; i++) {
    const w = allWords[i], n1 = allWords[i + 1], n2 = allWords[i + 2], prev = allWords[i - 1];
    if (!n1) break;
    const gap1 = text.slice(w.e, n1.s);
    const sameClause = (a, b) => !/[.,;:!?\n]/.test(text.slice(a.e, b.s));
    if (!sameClause(w, n1)) continue;
    // Coma antes de subordinada
    if (COMMA_CONJ.has(n1.low) && w.type === "w" && !NO_COMMA_PREV.has(w.low) && !/[,;:(–-]/.test(gap1) && !(n1.low === "wenn" && w.low === "dann")) {
      add(n1.s, n1.e, "error", "Puntuación", `Coma antes de «${n1.t}»`, `En alemán las subordinadas siempre van separadas por coma: «…, ${n1.t} …».`, { s: w.e, e: n1.s, text: ", " });
    }
    // Coma antes de aber/denn/sondern entre frases
    if (/^(aber|denn|sondern)$/.test(n1.low) && w.type === "w" && !/^(und|oder|nicht|nur)$/.test(w.low) && (n1.low === "sondern" || (n2 && SUBJ.has(n2.low) && allWords[i + 3] && isFinite(allWords[i + 3].low)))) {
      add(n1.s, n1.e, "error", "Puntuación", `Coma antes de «${n1.t}»`, `Entre dos frases, «${n1.t}» va precedido de coma.`, { s: w.e, e: n1.s, text: ", " });
    }
    // Preposición + caso
    if (DAT_PREP.has(w.low) && !(w.low === "nach" && prev && /^(meinung|ansicht|auffassung)$/i.test(prev.t)) && !(w.low === "zu" && prev?.low === "um")) {
      const pr = { mich: "mir", dich: "dir", ihn: "ihm" }[n1.low];
      if (pr) add(w.s, n1.e, "error", "Casos y artículos", `${w.low} + dativo`, `«${w.low}» rige dativo: «${w.low} ${pr}».`, fixWord(n1, pr));
      else {
        const na = nounAfter(allWords, i + 1);
        const art = n1.low;
        let fix = null, why = null;
        const datArt = na ? (na.n.g === "f" ? "der" : na.n.g === "pl" ? "den" : "dem") : null;
        if (art === "das") fix = "dem";
        else if (art === "die" && na) fix = datArt;
        else if (art === "den" && na && !na.n.isPlural && (na.n.g === "m" || na.n.g === "n") && !na.n.same && !WEAK_M.has(na.tk.low)) fix = "dem";
        else if (art === "der" && na && !na.n.isPlural && (na.n.g === "m" || na.n.g === "n") && !na.n.same) fix = "dem";
        else if (/^(ein|eine|einen)$/.test(art) && n2 && !/^(paar|bisschen|wenig|par)$/.test(n2.low)) {
          if (na) fix = na.n.g === "f" ? "einer" : na.n.g === "pl" ? null : "einem";
          else why = "einem / einer";
        } else if (/^(mein|dein|sein|unser|euer|meine|deine|seine|unsere|meinen|deinen|seinen|unseren)$/.test(art) && na && !na.n.isPlural) {
          const root = art.replace(/(e|en)$/, "").replace(/^unser.*/, "unser");
          const good = root + (na.n.g === "f" ? "er" : "em");
          if (good !== art && !(art.endsWith("en") && na.n.same)) fix = good;
        }
        if (fix && fix !== art) add(n1.s, (na ? na.tk : n1).e, "error", "Casos y artículos", `${w.low} + dativo`, `«${w.low}» rige siempre dativo${na ? ` y «${na.tk.t}» es ${GENDER[na.n.g]}` : ""}: «${w.low} ${keepCase(n1.t, fix)}${na ? (na.adjs.length ? " " + na.adjs.map((a) => a.low.replace(/(e|es|er)$/, "en")).join(" ") : "") + " " + na.tk.t : ""}${na && na.n.g === "pl" && !/n$/.test(na.tk.t) && !/s$/.test(na.tk.t) ? "n" : ""}».`, fixWord(n1, keepCase(n1.t, fix)));
        else if (why) add(n1.s, n1.e, "error", "Casos y artículos", `${w.low} + dativo`, `Después de «${w.low}» va dativo: ${why}.`);
      }
    }
    if (ACC_PREP.has(w.low)) {
      const pr = { mir: "mich", dir: "dich", ihm: "ihn" }[n1.low];
      if (pr) add(w.s, n1.e, "error", "Casos y artículos", `${w.low} + acusativo`, `«${w.low}» rige acusativo: «${w.low} ${pr}».`, fixWord(n1, pr));
      else if (/^(dem|einem|meinem|deinem|seinem|unserem|ihrem|der)$/.test(n1.low)) {
        const na = nounAfter(allWords, i + 1);
        let fix = null;
        if (na && !na.n.isPlural) {
          if (n1.low === "der") fix = na.n.g === "f" ? "die" : na.n.g === "m" ? "den" : null;
          else if (n1.low === "dem") fix = na.n.g === "m" ? "den" : na.n.g === "n" ? "das" : null;
          else fix = n1.low.replace(/em$/, na.n.g === "m" ? "en" : na.n.g === "n" ? "" : "e");
        }
        if (fix || n1.low !== "der") add(n1.s, n1.e, "error", "Casos y artículos", `${w.low} + acusativo`, `«${w.low}» rige siempre acusativo${fix ? `: «${w.low} ${fix} ${na.tk.t}»` : " (den, das, die, einen…)"}.`, fix ? fixWord(n1, keepCase(n1.t, fix)) : undefined);
      }
    }
    // Género con artículos indefinidos, posesivos y definidos claros
    {
      const art = w.low;
      const na = /^(ein|eine|einen|einem|einer|kein|keine|keinen|mein|meine|meinen|dein|deine|deinen|sein|seine|seinen|unser|unsere|der|das|die|den|dem)$/.test(art) ? nounAfter(allWords, i) : null;
      if (na && !na.n.isPlural && sameClause(w, na.tk) && !(prev && (DAT_PREP.has(prev.low) || ACC_PREP.has(prev.low)))) {
        const g = na.n.g, N = na.tk.t;
        let bad = false, fix = null;
        const root = art.replace(/(e|en|em|er)$/, "");
        if (/^(ein|kein|mein|dein|sein|unser)$/.test(art) && g === "f" && !(art === "ein" && n1.low === "paar")) {
          bad = true;
          fix = art + "e";
        } else if (/^(eine|keine|meine|deine|seine|unsere)$/.test(art) && (g === "m" || g === "n") && !na.n.same) {
          bad = true;
          fix = g === "n" ? root : null;
        } else if (/^(einen|keinen|meinen|deinen|seinen)$/.test(art) && (g === "f" || (g === "n" && !na.n.same))) {
          bad = true;
          fix = g === "f" ? root + "e" : root;
        } else if (art === "einem" && g === "f") {
          bad = true;
          fix = "einer";
        } else if (art === "dem" && g === "f") {
          bad = true;
          fix = "der";
        } else if (art === "den" && (g === "f" || g === "n") && !na.n.same) {
          bad = true;
        } else if (art === "der" && g === "n" && !na.n.same) {
          bad = true;
        } else if ((art === "das" || art === "die") && (i === 0 || /[.!?\n]\s*$/.test(text.slice(0, w.s))) && ((art === "das" && g !== "n") || (art === "die" && g !== "f" && !na.n.same)) && allWords[na.j + 1] && isFinite(allWords[na.j + 1].low) && !/^(frau|herr)$/.test(na.tk.low)) {
          bad = true;
          fix = ART_DEF[g];
        }
        if (bad) add(w.s, na.tk.e, "error", "Casos y artículos", `${N} es ${GENDER[g]}`, `«${N}» es ${GENDER[g]} (${ART_DEF[g]} ${N}), así que «${w.t}» no encaja${fix ? `: «${keepCase(w.t, fix)} ${N}»` : ""}.`, fix ? fixWord(w, keepCase(w.t, fix)) : undefined);
      }
    }
    // Acusativo tras verbo transitivo: Ich habe ein Bruder → einen
    if (TRANS.has(w.low) && n1 && /^(ein|kein|mein|dein|sein|unser|euer|ihr|der)$/.test(n1.low)) {
      const subjBefore = prev && SUBJ.has(prev.low) && sameClause(prev, w);
      const esGibt = (w.low === "gibt" && prev?.low === "es");
      if (subjBefore || esGibt) {
        const na = nounAfter(allWords, i + 1);
        if (na && na.n.g === "m" && !na.n.isPlural && sameClause(w, na.tk) && !(n1.low === "ihr" && !subjBefore)) {
          const fixA = n1.low === "der" ? "den" : n1.low === "unser" ? "unseren" : n1.low === "euer" ? "euren" : n1.low + "en";
          const adjFix = na.adjs.map((a) => a.low.replace(/(e|er|es)$/, "en"));
          const weak = WEAK_M.has(na.tk.low) && !/n$/.test(na.tk.low) ? ` (y ${na.tk.t}${/e$/.test(na.tk.low) ? "n" : "en"}, porque es de la declinación débil)` : "";
          const end = na.adjs.length ? na.adjs.at(-1).e : n1.e;
          add(n1.s, na.tk.e, "error", "Casos y artículos", "Acusativo masculino", `«${na.tk.t}» es masculino y aquí es complemento directo (acusativo): «${fixA}${adjFix.length ? " " + adjFix.join(" ") : ""} ${na.tk.t}»${weak}.`, { s: n1.s, e: end, text: [keepCase(n1.t, fixA), ...adjFix].join(" ") });
        }
      }
    }
    if (w.low === "gibt" && n1.low === "es" && n2 && /^(ein|kein|der)$/.test(n2.low)) {
      const na = nounAfter(allWords, i + 2);
      if (na && na.n.g === "m" && !na.n.isPlural) {
        const fixA = n2.low === "der" ? "den" : n2.low + "en";
        add(n2.s, na.tk.e, "error", "Casos y artículos", "Acusativo masculino", `Tras «es gibt» va acusativo: «${fixA} ${na.tk.t}».`, fixWord(n2, fixA));
      }
    }
    // nicht ein → kein
    if (w.low === "nicht" && /^(ein|eine|einen|einem|einer)$/.test(n1.low) && n2 && noun(n2)) {
      const k = "k" + n1.low;
      add(w.s, n1.e, "error", "Expresiones", "kein en vez de nicht ein", `«nicht ein…» se dice «${k}»: «${k} ${n2.t}».`, { s: w.s, e: n1.e, text: keepCase(w.t, k) });
    }
    // nicht + sustantivo sin artículo → kein
    if (n1.low === "nicht" && (HABEN_F.has(w.low) || (w.low === "gibt" && prev?.low === "es") || w.low === "brauche" || w.low === "braucht")) {
      const nn = noun(n2);
      if (nn && sameClause(n1, n2) && !LANGS.has(n2.low) && !/\bsondern\b/.test(text.slice(n2.e, n2.e + 60))) {
        const k = nn.g === "m" ? "keinen" : nn.g === "n" ? "kein" : "keine";
        add(n1.s, n2.e, "error", "Expresiones", "kein en vez de nicht", `Para negar un sustantivo sin artículo se usa «kein»: «${w.t} ${k} ${n2.t}» (no tengo tiempo → ich habe keine Zeit).`, fixWord(n1, k));
      }
    }
    // Edad con haben: Ich habe 25 Jahre
    if (HABEN_F.has(w.low) && n2 && (n1.type === "num" || NUMWORDS.has(n1.low)) && n2.low === "jahre") {
      const after = allWords[i + 3];
      const endsHere = !after || !sameClause(n2, after) || after.low === "alt";
      if (endsHere) {
        const subj = prev && SUBJ.has(prev.low) ? prev.low : "ich";
        const to = TABLE.sein[PERSON[subj] ?? 0] || HABEN_TO_SEIN[w.low];
        const sv = keepCase(w.t, HABEN_TO_SEIN[w.low] || to);
        add(w.s, (after?.low === "alt" ? after : n2).e, "error", "Expresiones", "La edad va con sein", `En alemán no «se tienen» años: «${prev && SUBJ.has(prev.low) ? prev.t + " " : ""}${sv} ${n1.t} Jahre alt».`, after?.low === "alt" ? fixWord(w, sv) : { s: w.s, e: n2.e, text: `${sv} ${n1.t} Jahre alt` });
      }
    }
    if (w.low === "alt" && n1.low && /^(hast|haben|habt|hat)$/.test(n1.low) && prev?.low === "wie") {
      add(n1.s, n1.e, "error", "Expresiones", "Wie alt bist du?", "La edad se pregunta con sein: «Wie alt bist du?» / «Wie alt sind Sie?».", fixWord(n1, HABEN_TO_SEIN[n1.low]));
    }
    // Ich bin Hunger / Ich habe müde / Ich bin kalt
    if (SEIN_F.has(w.low) && HAVE_NOUNS.has(n1.low) && prev && SUBJ.has(prev.low)) {
      add(w.s, n1.e, "error", "Expresiones", `${cap(n1.low)} haben`, `«${cap(n1.low)}» se tiene, como en español: «${prev.t} ${SEIN_TO_HABEN[w.low] || "habe"} ${cap(n1.low)}».`, fixWord(w, SEIN_TO_HABEN[w.low] || "habe"));
    }
    if (HABEN_F.has(w.low) && BE_ADJ.has(n1.low) && prev && SUBJ.has(prev.low)) {
      add(w.s, n1.e, "error", "Expresiones", `${n1.low} sein`, `Los estados se expresan con sein: «${prev.t} ${HABEN_TO_SEIN[w.low]} ${n1.low}».`, fixWord(w, HABEN_TO_SEIN[w.low]));
    }
    if (HABEN_F.has(w.low) && COLD.has(n1.low) && prev?.low === "ich") {
      add(prev.s, n1.e, "error", "Expresiones", `Mir ist ${n1.low}`, `«Tengo frío/calor» se dice «Mir ist ${n1.low}».`, { s: prev.s, e: n1.e, text: `${keepCase(prev.t, "mir")} ist ${n1.low}` });
    }
    if (w.low === "bin" && COLD.has(n1.low) && prev?.low === "ich" && !(n2 && sameClause(n1, n2))) {
      add(prev.s, n1.e, "tip", "Expresiones", `¿Mir ist ${n1.low}?`, `«Ich bin ${n1.low}» describe tu carácter o tu cuerpo al tacto. Para «tengo frío/calor»: «Mir ist ${n1.low}».`, { s: prev.s, e: n1.e, text: `${keepCase(prev.t, "mir")} ist ${n1.low}` });
    }
    // Comparativos
    if (COMPARATIVES.has(w.low) && n1.low === "wie" && !(w.low === "mehr" && n2 && /^(ein|eine)$/.test(n2.low))) {
      add(n1.s, n1.e, "error", "Expresiones", "Comparativo + als", `Tras un comparativo va «als»: «${w.t} als».`, fixWord(n1, "als"));
    }
    if (/^(so|genauso|ebenso)$/.test(w.low) && n2?.low === "als" && sameClause(w, n2) && n1.type === "w" && !n1.cap) {
      add(n2.s, n2.e, "error", "Expresiones", "so … wie", `Para la igualdad se usa «wie»: «${w.t} ${n1.t} wie».`, fixWord(n2, "wie"));
    }
    if (w.low === "mehr" && MEHR_ADJ[n1.low] && !(prev && /^(nicht|nie|kaum|immer|noch|keine)$/.test(prev.low)) && !(n2 && n2.low === "oder")) {
      add(w.s, n1.e, "error", "Expresiones", "Comparativo con -er", `En alemán el comparativo no se forma con «mehr»: «${MEHR_ADJ[n1.low]}» (más ${n1.low} → ${MEHR_ADJ[n1.low]}).`, { s: w.s, e: n1.e, text: keepCase(w.t, MEHR_ADJ[n1.low]) });
    }
    // kennen + dass/ob/wo… → wissen
    if (/^(kenne|kennst|kennt|kennen)$/.test(w.low)) {
      const nx = n1.low === "nicht" ? n2 : n1;
      const gap = nx ? text.slice(w.e, nx.s) : "";
      if (nx && /^(dass|ob|wo|wann|wie|was|warum|wer)$/.test(nx.low) && !/[.!?]/.test(gap)) {
        const map = { kenne: "weiß", kennst: "weißt", kennt: "weiß", kennen: "wissen" };
        add(w.s, w.e, "error", "Expresiones", "wissen, no kennen", `«kennen» es conocer algo o a alguien; para saber un dato o una frase («…${nx.t}…») se usa «wissen»: «${map[w.low]}».`, fixWord(w, keepCase(w.t, map[w.low])));
      }
    }
    // gefallen al revés: Ich gefalle Musik
    if (w.low === "ich" && n1 && /^(gefalle|gefällt)$/.test(n1.low)) {
      add(w.s, n1.e, "error", "Expresiones", "Mir gefällt…", "«gefallen» funciona como «gustar»: lo que gusta es el sujeto. «Mir gefällt die Musik» (me gusta la música).", { s: w.s, e: n1.e, text: `${keepCase(w.t, "mir")} gefällt` });
    }
    // zu Hause / nach Hause
    if (w.low === "zu" && n1.low === "hause") {
      const cl = clauseOf(allWords, i, text);
      if (cl.some((x) => MOTION.has(x.low)) && !cl.some((x) => REST.has(x.low) || /^(an|angekommen|ankommen)$/.test(x.low))) add(w.s, n1.e, "error", "Expresiones", "nach Hause (dirección)", "Con movimiento hacia casa es «nach Hause»; «zu Hause» es estar en casa.", fixWord(w, keepCase(w.t, "nach")));
    }
    if (w.low === "nach" && n1.low === "hause") {
      const cl = clauseOf(allWords, i, text);
      if (cl.some((x) => REST.has(x.low)) && !cl.some((x) => MOTION_INF.has(x.low) || MOTION.has(x.low))) add(w.s, n1.e, "error", "Expresiones", "zu Hause (lugar)", "Para estar en casa se dice «zu Hause»; «nach Hause» es ir hacia casa.", fixWord(w, keepCase(w.t, "zu")));
    }
    // in / nach + ciudad o país
    if ((w.low === "in" || w.low === "nach") && PLACES.has(n1.low)) {
      const cl = clauseOf(allWords, i, text);
      const lastW = cl.at(-1).low;
      const moving = cl.some((x) => (MOTION.has(x.low) || MOTION_INF.has(x.low)) && !/^(komm|gekommen)/.test(x.low)) && !cl.some((x) => /^(an|angekommen|ankommen|bin|bist|ist|sind|war|waren)$/.test(x.low)) && !/^(an|voran|vorbei|mit|zurück|weg|los|auf|aus|ein|um|zurecht|vor)$/.test(lastW);
      const resting = cl.some((x) => REST.has(x.low)) && !cl.some((x) => MOTION_INF.has(x.low) || MOTION.has(x.low));
      if (w.low === "in" && moving && !cl.some((x) => SEIN_F.has(x.low))) add(w.s, n1.e, "error", "Expresiones", `nach ${n1.t}`, `Para ir a una ciudad o país sin artículo se usa «nach»: «nach ${n1.t}».`, fixWord(w, keepCase(w.t, "nach")));
      if (w.low === "nach" && resting) add(w.s, n1.e, "error", "Expresiones", `in ${n1.t}`, `Para estar o vivir en un lugar se usa «in»: «in ${n1.t}».`, fixWord(w, keepCase(w.t, "in")));
    }
    if ((w.low === "nach" || w.low === "in" || w.low === "aus") && ART_COUNTRIES[n1.low]) {
      const [nom, dat] = ART_COUNTRIES[n1.low];
      const cl = clauseOf(allWords, i, text);
      const moving = cl.some((x) => MOTION.has(x.low) || MOTION_INF.has(x.low));
      const want = w.low === "aus" ? `aus ${dat}` : w.low === "nach" || moving ? `in ${nom}` : `in ${dat}`;
      add(w.s, n1.e, "error", "Expresiones", `${cap(n1.low === "usa" ? "USA" : n1.t)} lleva artículo`, `${n1.t} lleva artículo: «${want} ${n1.t}».`, { s: w.s, e: w.e, text: keepCase(w.t, want) });
    }
  }

  // Final sin punto
  {
    const lastTk = tokens.filter((x) => x.type !== "nl").at(-1);
    const hasClosing = /(grüße|grüßen|gruß|bis bald|tschüss|ciao)[\s,]/i.test(text);
    if (lastTk && lastTk.type === "w" && allWords.length >= 6 && !hasClosing && sents.length >= 1) {
      add(lastTk.s, lastTk.e, "tip", "Puntuación", "Falta el punto final", "Cierra la última frase con un punto.", { s: lastTk.e, e: lastTk.e, text: "." });
    }
  }

  return { issues: dedupe(issues), stats: computeStats(text, allWords, sents) };
}

function clauseOf(ws, i, text) {
  let a = i, b = i;
  while (a > 0 && !/[.,;:!?\n]/.test(text.slice(ws[a - 1].e, ws[a].s))) a--;
  while (b < ws.length - 1 && !/[.,;:!?\n]/.test(text.slice(ws[b].e, ws[b + 1].s))) b++;
  return ws.slice(a, b + 1);
}

function dedupe(list) {
  const out = [];
  list.sort((a, b) => a.s - b.s || (a.kind === "error" ? -1 : 1));
  for (const it of list) {
    if (out.some((o) => o.s < it.e && it.s < o.e && (o.title === it.title || (o.fix && it.fix && o.fix.s === it.fix.s)))) continue;
    // Si dos avisos solapan y ambos tienen arreglo, el segundo pierde el arreglo
    // para que «aplicar» no rompa el texto.
    if (it.fix && out.some((o) => o.fix && o.fix.s < it.fix.e + 1 && it.fix.s < o.fix.e + 1)) it.fix = undefined;
    out.push(it);
  }
  return out;
}

function emptyStats() {
  return { words: 0, sentences: 0, avg: 0, connectors: [] };
}
function computeStats(text, ws, sents) {
  const low = " " + text.toLowerCase().replace(/[^a-zäöüß ]+/g, " ") + " ";
  const connectors = [];
  for (const c of CONNECTORS) {
    const n = low.split(" " + c + " ").length - 1;
    if (n) connectors.push([c, n]);
  }
  const n = ws.filter((x) => x.type === "w").length;
  return { words: n, sentences: sents.length, avg: sents.length ? Math.round(n / sents.length) : 0, connectors };
}

export function applyFix(text, fix) {
  return text.slice(0, fix.s) + fix.text + text.slice(fix.e);
}

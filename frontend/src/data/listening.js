// Comprensión oral A1–C1: diálogos y monólogos originales en alemán estándar.
// item = { id, level, title, es, lines: [{ s?, de }], quiz }
import { cq as q } from "./compQuiz.js";
import { quizSentence } from "../audio/texts.js";

export const LISTENING = [
  {
    id: "hv-a1-baeckerei", level: "A1", title: "In der Bäckerei", es: "En la panadería",
    lines: [
      { s: "Verkäuferin", de: "Guten Morgen! Was darf es sein?" },
      { s: "Jonas", de: "Guten Morgen. Vier Brötchen, bitte." },
      { s: "Verkäuferin", de: "Gern. Sonst noch etwas?" },
      { s: "Jonas", de: "Ja, ein Stück Apfelkuchen." },
      { s: "Verkäuferin", de: "Zum Mitnehmen oder zum Hieressen?" },
      { s: "Jonas", de: "Zum Mitnehmen, bitte. Was macht das?" },
      { s: "Verkäuferin", de: "Das macht fünf Euro zwanzig." },
      { s: "Jonas", de: "Bitte schön. Schönen Tag noch!" },
    ],
    quiz: [
      q("hv-a1-bae-1", "Wie viele Brötchen kauft Jonas?", ["vier", "zwei", "acht"], "Dice «Vier Brötchen, bitte»."),
      q("hv-a1-bae-2", "Was kauft er noch?", ["Apfelkuchen", "Käsekuchen", "Kaffee"], "«Ein Stück Apfelkuchen»."),
      q("hv-a1-bae-3", "Wo isst er den Kuchen?", ["zu Hause (zum Mitnehmen)", "in der Bäckerei", "im Büro"], "«Zum Mitnehmen» = para llevar."),
      q("hv-a1-bae-4", "Was kostet alles?", ["5,20 €", "2,50 €", "15,20 €"], "«Fünf Euro zwanzig»."),
    ],
  },
  {
    id: "hv-a1-vorstellung", level: "A1", title: "Ich stelle mich vor", es: "Me presento",
    lines: [
      { de: "Hallo, ich heiße Lena und ich komme aus Salzburg." },
      { de: "Ich bin achtundzwanzig Jahre alt und wohne jetzt in Berlin." },
      { de: "Ich arbeite als Krankenpflegerin in einem großen Krankenhaus." },
      { de: "Ich habe einen Bruder. Er heißt Felix und studiert in Wien." },
      { de: "In meiner Freizeit gehe ich gern schwimmen und lese viel." },
    ],
    quiz: [
      q("hv-a1-vor-1", "Woher kommt Lena?", ["aus Salzburg", "aus Berlin", "aus Wien"], "Viene de Salzburgo; vive en Berlín."),
      q("hv-a1-vor-2", "Wie alt ist sie?", ["28", "18", "38"], "«Achtundzwanzig» = 28."),
      q("hv-a1-vor-3", "Was ist sie von Beruf?", ["Krankenpflegerin", "Ärztin", "Studentin"], "Trabaja como enfermera en un hospital."),
      q("hv-a1-vor-4", "Was macht ihr Bruder?", ["Er studiert in Wien.", "Er arbeitet in Berlin.", "Er schwimmt viel."], "Felix estudia en Viena."),
    ],
  },
  {
    id: "hv-a2-bahnhof", level: "A2", title: "Durchsage am Bahnhof", es: "Aviso en la estación",
    lines: [
      { de: "Achtung an Gleis sieben." },
      { de: "Der ICE nach München, planmäßige Abfahrt zehn Uhr fünfzehn, hat heute etwa fünfundzwanzig Minuten Verspätung." },
      { de: "Grund dafür ist eine Störung an einem anderen Zug." },
      { de: "Reisende nach Augsburg nehmen bitte den Regionalexpress um zehn Uhr zwanzig von Gleis neun." },
      { de: "Wir bitten um Entschuldigung." },
    ],
    quiz: [
      q("hv-a2-bhf-1", "Wohin fährt der ICE?", ["nach München", "nach Augsburg", "nach Nürnberg"], "«Der ICE nach München»."),
      q("hv-a2-bhf-2", "Wie viel Verspätung hat er?", ["etwa 25 Minuten", "etwa 15 Minuten", "eine Stunde"], "«Fünfundzwanzig Minuten Verspätung»."),
      q("hv-a2-bhf-3", "Was sollen Reisende nach Augsburg tun?", ["den Regionalexpress von Gleis 9 nehmen", "auf Gleis 7 warten", "den Bus nehmen"], "Tienen que coger el regional de las 10:20 en la vía 9."),
      q("hv-a2-bhf-4", "Warum hat der Zug Verspätung?", ["wegen einer Störung an einem anderen Zug", "wegen des Wetters", "wegen eines Streiks"], "«Grund dafür ist eine Störung an einem anderen Zug»."),
    ],
  },
  {
    id: "hv-a2-arzt", level: "A2", title: "Termin beim Arzt", es: "Pedir cita en el médico",
    lines: [
      { s: "Praxis", de: "Praxis Dr. Huber, Sie sprechen mit Frau Lang. Was kann ich für Sie tun?" },
      { s: "Herr Ruiz", de: "Guten Tag, hier ist Ruiz. Ich habe seit drei Tagen Halsschmerzen und Fieber." },
      { s: "Praxis", de: "Oh, das tut mir leid. Können Sie heute um halb fünf kommen?" },
      { s: "Herr Ruiz", de: "Halb fünf ist schlecht, da arbeite ich noch. Geht es auch später?" },
      { s: "Praxis", de: "Dann morgen früh um acht?" },
      { s: "Herr Ruiz", de: "Ja, das passt. Vielen Dank." },
      { s: "Praxis", de: "Bringen Sie bitte Ihre Versichertenkarte mit." },
    ],
    quiz: [
      q("hv-a2-arzt-1", "Was hat Herr Ruiz?", ["Halsschmerzen und Fieber", "Kopfschmerzen", "Bauchschmerzen"], "«Halsschmerzen und Fieber» desde hace tres días."),
      q("hv-a2-arzt-2", "Warum kann er nicht um halb fünf kommen?", ["Er arbeitet noch.", "Er hat keine Zeit am Morgen.", "Er ist im Urlaub."], "«Da arbeite ich noch»."),
      q("hv-a2-arzt-3", "Wann ist der Termin?", ["morgen um acht Uhr", "heute um 16:30 Uhr", "heute Abend"], "Quedan mañana a las ocho."),
      q("hv-a2-arzt-4", "Was soll er mitbringen?", ["seine Versichertenkarte", "ein Rezept", "seinen Pass"], "La tarjeta sanitaria."),
    ],
  },
  {
    id: "hv-b1-wg", level: "B1", title: "Besichtigung einer WG", es: "Visita a un piso compartido",
    lines: [
      { s: "Mia", de: "Hallo, du bist bestimmt Carlos. Komm rein! Ich zeige dir kurz die Wohnung." },
      { s: "Carlos", de: "Danke. Das Zimmer ist ja größer, als ich dachte." },
      { s: "Mia", de: "Ja, zwanzig Quadratmeter. Die Küche und das Bad teilen wir zu dritt." },
      { s: "Carlos", de: "Und wie hoch ist die Miete?" },
      { s: "Mia", de: "Vierhundertfünfzig warm, also mit Heizung und Wasser. Internet kostet extra, zehn Euro im Monat." },
      { s: "Carlos", de: "Klingt fair. Gibt es einen Putzplan?" },
      { s: "Mia", de: "Ja, jede Woche ist jemand anders dran. Uns ist wichtig, dass alle mitmachen." },
      { s: "Carlos", de: "Kein Problem. Wann könnte ich einziehen?" },
      { s: "Mia", de: "Ab dem ersten März. Wir melden uns bis Sonntag bei dir." },
    ],
    quiz: [
      q("hv-b1-wg-1", "Wie findet Carlos das Zimmer?", ["größer als erwartet", "zu klein", "zu teuer"], "«Größer, als ich dachte»."),
      q("hv-b1-wg-2", "Wie viele Personen wohnen in der WG?", ["drei", "zwei", "vier"], "«Wir teilen zu dritt»: tres personas."),
      q("hv-b1-wg-3", "Was ist in den 450 Euro enthalten?", ["Heizung und Wasser", "Internet", "alles"], "«Warm» = con calefacción y agua; internet va aparte."),
      q("hv-b1-wg-4", "Wann bekommt Carlos eine Antwort?", ["bis Sonntag", "sofort", "am ersten März"], "«Wir melden uns bis Sonntag»."),
    ],
  },
  {
    id: "hv-b1-podcast", level: "B1", title: "Podcast: Ehrenamt", es: "Pódcast: el voluntariado",
    lines: [
      { de: "Willkommen zu unserem Podcast. Heute geht es um das Ehrenamt." },
      { de: "Fast ein Drittel der Menschen in Deutschland engagiert sich freiwillig, zum Beispiel im Sportverein, bei der Feuerwehr oder in der Nachbarschaftshilfe." },
      { de: "Unser Gast, Frau Becker, hilft seit fünf Jahren jeden Dienstag bei der Tafel." },
      { de: "Dort werden Lebensmittel, die Supermärkte nicht mehr verkaufen, an Menschen mit wenig Geld verteilt." },
      { de: "Frau Becker sagt, sie bekomme viel zurück: neue Kontakte und das Gefühl, etwas Sinnvolles zu tun." },
      { de: "Nur die Organisation sei manchmal anstrengend, weil es zu wenige Helfer gebe." },
    ],
    quiz: [
      q("hv-b1-pod-1", "Wie viele Menschen engagieren sich ehrenamtlich?", ["fast ein Drittel", "die Hälfte", "fast alle"], "«Fast ein Drittel»: casi un tercio."),
      q("hv-b1-pod-2", "Was macht die Tafel?", ["Sie verteilt Lebensmittel an Menschen mit wenig Geld.", "Sie verkauft billige Lebensmittel.", "Sie organisiert Sportkurse."], "Reparte alimentos que los supermercados ya no venden."),
      q("hv-b1-pod-3", "Was gefällt Frau Becker?", ["neue Kontakte und das Gefühl, etwas Sinnvolles zu tun", "das Geld", "die freie Zeit"], "Lo dice en estilo indirecto: «sie bekomme viel zurück»."),
      q("hv-b1-pod-4", "Was ist schwierig?", ["Es gibt zu wenige Helfer.", "Es gibt zu viele Lebensmittel.", "Der Weg ist weit."], "«Weil es zu wenige Helfer gebe»."),
    ],
  },
  {
    id: "hv-b2-homeoffice", level: "B2", title: "Diskussion: Homeoffice", es: "Debate: teletrabajo",
    lines: [
      { s: "Moderatorin", de: "Herr Wolf, Ihre Firma hat das Homeoffice wieder eingeschränkt. Warum?" },
      { s: "Herr Wolf", de: "Wir haben gemerkt, dass gerade neue Kolleginnen und Kollegen viel weniger lernen, wenn sie allein zu Hause sitzen." },
      { s: "Moderatorin", de: "Frau Aydın, Sie sehen das anders." },
      { s: "Frau Aydın", de: "Zum Teil. Natürlich ist der persönliche Austausch wichtig. Aber ich spare jeden Tag fast zwei Stunden Pendelzeit, und die investiere ich lieber in meine Arbeit." },
      { s: "Herr Wolf", de: "Das verstehe ich. Deshalb verbieten wir es ja nicht ganz: Zwei Tage pro Woche bleiben flexibel." },
      { s: "Frau Aydın", de: "Ein Kompromiss, mit dem ich leben kann, vorausgesetzt, die Bürotage sind wirklich sinnvoll geplant." },
    ],
    quiz: [
      q("hv-b2-ho-1", "Warum hat Herr Wolfs Firma das Homeoffice eingeschränkt?", ["Neue Mitarbeitende lernen zu Hause weniger.", "Die Büros waren leer.", "Die Kosten waren zu hoch."], "Dice que los nuevos aprenden mucho menos solos en casa."),
      q("hv-b2-ho-2", "Welchen Vorteil nennt Frau Aydın?", ["Sie spart fast zwei Stunden Pendelzeit.", "Sie verdient mehr.", "Sie hat weniger Arbeit."], "Ahorra casi dos horas de desplazamiento."),
      q("hv-b2-ho-3", "Was ist die aktuelle Regelung?", ["zwei flexible Tage pro Woche", "gar kein Homeoffice", "nur Homeoffice"], "«Zwei Tage pro Woche bleiben flexibel»."),
      q("hv-b2-ho-4", "Unter welcher Bedingung akzeptiert Frau Aydın den Kompromiss?", ["wenn die Bürotage sinnvoll geplant sind", "wenn sie mehr Gehalt bekommt", "wenn sie weniger pendeln muss"], "«Vorausgesetzt, die Bürotage sind wirklich sinnvoll geplant»."),
    ],
  },
  {
    id: "hv-b2-nachrichten", level: "B2", title: "Kurznachrichten", es: "Noticias breves",
    lines: [
      { de: "Und nun die Nachrichten." },
      { de: "In Hamburg ist gestern die erweiterte Elbbrücke für den Radverkehr freigegeben worden. Pro Tag werden dort bis zu achttausend Radfahrende erwartet." },
      { de: "Die Zahl der Auszubildenden im Handwerk ist im Vergleich zum Vorjahr leicht gestiegen. Besonders gefragt sind Berufe im Bereich Solartechnik." },
      { de: "Das Wetter: Im Norden bleibt es stürmisch und regnerisch, im Süden zeigt sich zeitweise die Sonne bei Temperaturen bis vierzehn Grad." },
    ],
    quiz: [
      q("hv-b2-na-1", "Was ist in Hamburg passiert?", ["Eine erweiterte Brücke für Radfahrende wurde eröffnet.", "Eine Brücke wurde gesperrt.", "Ein neuer Bahnhof wurde gebaut."], "«Für den Radverkehr freigegeben worden» = abierta al tráfico de bicicletas."),
      q("hv-b2-na-2", "Wie hat sich die Zahl der Auszubildenden entwickelt?", ["Sie ist leicht gestiegen.", "Sie ist stark gesunken.", "Sie ist gleich geblieben."], "«Leicht gestiegen»."),
      q("hv-b2-na-3", "Welche Berufe sind besonders gefragt?", ["Berufe in der Solartechnik", "Berufe in der Gastronomie", "Berufe in der Pflege"], "«Im Bereich Solartechnik»."),
      q("hv-b2-na-4", "Wie wird das Wetter im Süden?", ["zeitweise sonnig, bis 14 Grad", "stürmisch und regnerisch", "Schnee"], "El norte, tormenta; el sur, sol a ratos."),
    ],
  },
  {
    id: "hv-c1-vortrag", level: "C1", title: "Vortrag: Mehrsprachigkeit", es: "Conferencia: el plurilingüismo",
    lines: [
      { de: "Meine Damen und Herren, lange galt Mehrsprachigkeit bei Kindern als Risiko: Man befürchtete, sie würden keine der Sprachen richtig beherrschen." },
      { de: "Inzwischen zeichnet die Forschung ein deutlich differenzierteres Bild." },
      { de: "Mehrsprachige Kinder mischen zwar zeitweise ihre Sprachen, doch das ist kein Zeichen von Verwirrung, sondern eine Strategie, sprachliche Lücken kreativ zu überbrücken." },
      { de: "Entscheidend ist weniger, wie viele Sprachen ein Kind lernt, als vielmehr, wie reichhaltig der Input in jeder einzelnen Sprache ist." },
      { de: "Daraus folgt: Eltern sollten die Sprache sprechen, in der sie sich am sichersten fühlen, statt sich zu einer Sprache zu zwingen, die sie selbst nur unvollkommen beherrschen." },
    ],
    quiz: [
      q("hv-c1-vo-1", "Was befürchtete man früher?", ["dass mehrsprachige Kinder keine Sprache richtig lernen", "dass sie langsamer rechnen", "dass sie weniger Freunde haben"], "Que no dominarían bien ninguna lengua."),
      q("hv-c1-vo-2", "Wie deutet die Forschung das Mischen der Sprachen?", ["als Strategie, Lücken zu überbrücken", "als Zeichen von Verwirrung", "als Sprachstörung"], "«Kein Zeichen von Verwirrung, sondern eine Strategie»."),
      q("hv-c1-vo-3", "Was ist laut der Rednerin entscheidend?", ["wie reichhaltig der Input in jeder Sprache ist", "wie viele Sprachen das Kind lernt", "wann das Kind anfängt"], "«Weniger … als vielmehr»: lo decisivo es la riqueza del input."),
      q("hv-c1-vo-4", "Welchen Rat gibt sie Eltern?", ["die Sprache zu sprechen, in der sie sich am sichersten fühlen", "nur Deutsch zu sprechen", "möglichst viele Sprachen zu mischen"], "Hablar la lengua en la que se sienten más seguros."),
    ],
  },
  {
    id: "hv-c1-interview", level: "C1", title: "Interview: Stadtplanung", es: "Entrevista: urbanismo",
    lines: [
      { s: "Journalist", de: "Frau Professor Brandt, viele Innenstädte veröden. Ist das Kaufhaus ein Auslaufmodell?" },
      { s: "Prof. Brandt", de: "In seiner bisherigen Form durchaus. Der Onlinehandel hat den Innenstädten eine ihrer zentralen Funktionen genommen." },
      { s: "Journalist", de: "Was könnte an deren Stelle treten?" },
      { s: "Prof. Brandt", de: "Wir müssen Innenstädte wieder als Orte begreifen, an denen man sich gern aufhält, ohne etwas kaufen zu müssen: mit Bildungseinrichtungen, Wohnungen und Grünflächen." },
      { s: "Journalist", de: "Das klingt teuer." },
      { s: "Prof. Brandt", de: "Teurer wäre es, nichts zu tun. Leerstand zieht weiteren Leerstand nach sich, und dann verlieren die Kommunen auf Dauer Einnahmen." },
    ],
    quiz: [
      q("hv-c1-in-1", "Was hat den Innenstädten laut Prof. Brandt geschadet?", ["der Onlinehandel", "der Tourismus", "die hohen Mieten"], "«Der Onlinehandel hat den Innenstädten eine ihrer zentralen Funktionen genommen»."),
      q("hv-c1-in-2", "Was schlägt sie vor?", ["Innenstädte als Aufenthaltsorte mit Bildung, Wohnungen und Grün", "mehr Parkplätze", "größere Kaufhäuser"], "Lugares donde estar sin tener que comprar."),
      q("hv-c1-in-3", "Wie reagiert sie auf den Einwand, das sei teuer?", ["Nichts zu tun wäre teurer.", "Sie gibt ihm recht.", "Sie will die Steuern senken."], "«Teurer wäre es, nichts zu tun»."),
      q("hv-c1-in-4", "Was bedeutet hier „Leerstand zieht weiteren Leerstand nach sich“?", ["Leere Geschäfte führen zu noch mehr leeren Geschäften.", "Leere Geschäfte werden schnell vermietet.", "Leerstand ist kein Problem."], "<i>nach sich ziehen</i> = traer como consecuencia."),
    ],
  },
];

export function listeningTexts() {
  return LISTENING.flatMap((it) => [...it.lines.map((l) => l.de), ...it.quiz.map((x) => quizSentence(x.question, x.options[x.correctIndex]))]);
}

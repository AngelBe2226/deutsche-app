// Lectura graduada A1–C1: textos originales con glosario y preguntas.
// item = { id, level, title, es, lines: [{ de }], glossary: [[de, es]], quiz }
import { cq as q } from "./compQuiz.js";
import { quizSentence } from "../audio/texts.js";

const P = (...paras) => paras.map((de) => ({ de }));

export const READING = [
  {
    id: "lv-a1-aushang", level: "A1", title: "Aushang im Haus", es: "Aviso en el portal",
    lines: P(
      "Liebe Nachbarinnen und Nachbarn,",
      "am Samstag, den 12. April, feiern wir ein Hoffest. Es beginnt um 15 Uhr im Garten hinter dem Haus.",
      "Bitte bringen Sie einen Salat oder einen Kuchen mit. Getränke gibt es kostenlos.",
      "Kinder sind herzlich willkommen! Bei Regen feiern wir im Keller.",
      "Viele Grüße, Familie Schmitt (2. Stock)"
    ),
    glossary: [["der Aushang", "el aviso (colgado)"], ["das Hoffest", "la fiesta en el patio"], ["kostenlos", "gratis"], ["der Keller", "el sótano"]],
    quiz: [
      q("lv-a1-au-1", "Wann beginnt das Fest?", ["am Samstag um 15 Uhr", "am Sonntag um 15 Uhr", "am Samstag um 12 Uhr"], "Sábado 12 de abril, a las 15 h."),
      q("lv-a1-au-2", "Was sollen die Nachbarn mitbringen?", ["einen Salat oder einen Kuchen", "Getränke", "Geld"], "Las bebidas son gratis; hay que llevar ensalada o pastel."),
      q("lv-a1-au-3", "Wo feiert man bei Regen?", ["im Keller", "im Garten", "bei Familie Schmitt"], "«Bei Regen feiern wir im Keller»."),
    ],
  },
  {
    id: "lv-a1-postkarte", level: "A1", title: "Eine Postkarte aus Hamburg", es: "Una postal de Hamburgo",
    lines: P(
      "Liebe Oma,",
      "viele Grüße aus Hamburg! Das Wetter ist nicht so gut, es regnet jeden Tag. Aber die Stadt ist toll.",
      "Gestern waren wir am Hafen und auf einem Schiff. Heute gehen wir ins Museum und am Abend ins Musical.",
      "Unser Hotel ist klein, aber sehr gemütlich. Am Freitag fahren wir mit dem Zug zurück.",
      "Bis bald! Deine Clara"
    ),
    glossary: [["der Hafen", "el puerto"], ["das Schiff", "el barco"], ["gemütlich", "acogedor"], ["zurückfahren", "volver (en un vehículo)"]],
    quiz: [
      q("lv-a1-pk-1", "Wie ist das Wetter?", ["Es regnet jeden Tag.", "Es ist sonnig.", "Es schneit."], "«Es regnet jeden Tag»."),
      q("lv-a1-pk-2", "Was macht Clara heute?", ["Sie geht ins Museum und ins Musical.", "Sie fährt Schiff.", "Sie fährt nach Hause."], "El barco fue ayer; hoy, museo y musical."),
      q("lv-a1-pk-3", "Wie fährt sie zurück?", ["mit dem Zug", "mit dem Auto", "mit dem Flugzeug"], "«Am Freitag fahren wir mit dem Zug zurück»."),
    ],
  },
  {
    id: "lv-a2-mail", level: "A2", title: "Eine E-Mail an den Vermieter", es: "Un correo al casero",
    lines: P(
      "Sehr geehrter Herr Klein,",
      "seit Montag funktioniert die Heizung in meiner Wohnung nicht mehr. Im Wohnzimmer ist es nur noch 15 Grad warm.",
      "Ich habe schon versucht, die Heizung zu entlüften, aber das hat nicht geholfen.",
      "Könnten Sie bitte so schnell wie möglich einen Handwerker schicken? Ich bin jeden Tag ab 17 Uhr zu Hause. Am Mittwoch bin ich den ganzen Tag da.",
      "Mit freundlichen Grüßen, Sofía Torres (Wohnung 4B)"
    ),
    glossary: [["die Heizung", "la calefacción"], ["entlüften", "purgar (un radiador)"], ["der Handwerker", "el técnico, el operario"], ["so schnell wie möglich", "lo antes posible"]],
    quiz: [
      q("lv-a2-ma-1", "Was ist das Problem?", ["Die Heizung funktioniert nicht.", "Das Wasser ist kalt.", "Das Fenster ist kaputt."], "No funciona la calefacción desde el lunes."),
      q("lv-a2-ma-2", "Was hat Sofía schon gemacht?", ["Sie hat versucht, die Heizung zu entlüften.", "Sie hat einen Handwerker gerufen.", "Sie ist umgezogen."], "Intentó purgarla, sin éxito."),
      q("lv-a2-ma-3", "Wann ist sie den ganzen Tag zu Hause?", ["am Mittwoch", "am Montag", "jeden Tag"], "Los demás días, a partir de las 17 h; el miércoles, todo el día."),
    ],
  },
  {
    id: "lv-a2-kurs", level: "A2", title: "Kursangebot der Volkshochschule", es: "Oferta de cursos de la VHS",
    lines: P(
      "Fotografieren mit dem Smartphone – für Anfänger",
      "In diesem Kurs lernen Sie, wie Sie mit Ihrem Handy schöne Fotos machen: Licht, Perspektive und einfache Bildbearbeitung.",
      "Termine: fünf Abende, immer donnerstags von 18:30 bis 20:00 Uhr, Beginn am 6. März.",
      "Preis: 65 Euro (ermäßigt 45 Euro für Studierende und Rentner).",
      "Bitte bringen Sie Ihr Smartphone mit vollem Akku mit. Anmeldung online oder im Büro der VHS."
    ),
    glossary: [["der Anfänger", "el principiante"], ["die Bildbearbeitung", "la edición de fotos"], ["ermäßigt", "con descuento"], ["der Akku", "la batería"]],
    quiz: [
      q("lv-a2-ku-1", "Für wen ist der Kurs?", ["für Anfänger", "für Profis", "für Kinder"], "Lo dice el título: «für Anfänger»."),
      q("lv-a2-ku-2", "Wie oft findet der Kurs statt?", ["fünfmal, donnerstags", "jeden Tag", "einmal im Monat"], "Cinco tardes, los jueves."),
      q("lv-a2-ku-3", "Wer bezahlt 45 Euro?", ["Studierende und Rentner", "alle", "Anfänger"], "Es el precio reducido."),
    ],
  },
  {
    id: "lv-b1-blog", level: "B1", title: "Blog: Ein Jahr ohne Auto", es: "Blog: un año sin coche",
    lines: P(
      "Vor einem Jahr haben wir unser Auto verkauft. Viele Freunde haben uns damals für verrückt erklärt: Wie wollt ihr mit zwei Kindern ohne Auto leben?",
      "Ehrlich gesagt war der Anfang nicht leicht. Der Großeinkauf am Samstag wurde plötzlich zur Organisationsfrage, und bei Regen haben die Kinder oft geschimpft.",
      "Inzwischen haben wir uns aber gut eingerichtet. Wir kaufen öfter und kleiner ein, nutzen ein Lastenrad und für Ausflüge leihen wir uns ein Carsharing-Auto.",
      "Das Beste: Wir sparen jeden Monat rund 300 Euro, und wir bewegen uns viel mehr. Zurück zum eigenen Auto? Im Moment können wir uns das nicht vorstellen."
    ),
    glossary: [["für verrückt erklären", "tomar por loco"], ["schimpfen", "quejarse, refunfuñar"], ["sich einrichten", "organizarse, adaptarse"], ["das Lastenrad", "la bicicleta de carga"], ["leihen", "tomar prestado, alquilar"]],
    quiz: [
      q("lv-b1-bl-1", "Wie reagierten die Freunde auf die Entscheidung?", ["Sie fanden sie verrückt.", "Sie fanden sie toll.", "Sie haben auch ihr Auto verkauft."], "«Für verrückt erklärt»: los tomaron por locos."),
      q("lv-b1-bl-2", "Was war am Anfang schwierig?", ["der große Einkauf am Samstag", "der Weg zur Arbeit", "der Urlaub"], "La compra grande del sábado y los días de lluvia."),
      q("lv-b1-bl-3", "Wie macht die Familie heute Ausflüge?", ["mit einem Carsharing-Auto", "mit dem eigenen Auto", "nur zu Fuß"], "Alquilan un coche compartido."),
      q("lv-b1-bl-4", "Welche Vorteile nennt die Autorin?", ["Sie sparen Geld und bewegen sich mehr.", "Sie haben mehr Zeit.", "Die Kinder sind zufriedener."], "300 € al mes y más ejercicio."),
    ],
  },
  {
    id: "lv-b1-bericht", level: "B1", title: "Zeitungsbericht: Repair-Café", es: "Noticia: un café de reparaciones",
    lines: P(
      "Toaster, Fahrräder, Lieblingspullover: Im Repair-Café in der Gartenstraße wird seit zwei Jahren fast alles repariert, was kaputt ist.",
      "Jeden ersten Samstag im Monat treffen sich dort ehrenamtliche Helferinnen und Helfer, darunter pensionierte Elektriker und eine Schneiderin.",
      "Die Reparatur ist kostenlos, Spenden sind aber willkommen. Wichtig ist den Organisatoren, dass die Besucher selbst mithelfen und dabei etwas lernen.",
      "Rund siebzig Prozent der Geräte können wieder benutzt werden. So landen jedes Jahr mehrere hundert Kilo weniger im Müll."
    ),
    glossary: [["ehrenamtlich", "voluntario, sin cobrar"], ["pensioniert", "jubilado"], ["die Schneiderin", "la costurera, la sastra"], ["die Spende", "el donativo"], ["das Gerät", "el aparato"]],
    quiz: [
      q("lv-b1-be-1", "Wann ist das Repair-Café geöffnet?", ["jeden ersten Samstag im Monat", "jeden Samstag", "jeden Tag"], "Una vez al mes, el primer sábado."),
      q("lv-b1-be-2", "Wer hilft dort?", ["Freiwillige, z. B. pensionierte Elektriker", "bezahlte Techniker", "Schüler"], "Voluntarios, entre ellos electricistas jubilados."),
      q("lv-b1-be-3", "Was ist den Organisatoren wichtig?", ["dass die Besucher mithelfen und lernen", "dass alle etwas spenden", "dass nur Elektrogeräte kommen"], "Que la gente ayude y aprenda."),
      q("lv-b1-be-4", "Wie viele Geräte funktionieren nach der Reparatur wieder?", ["etwa 70 Prozent", "alle", "etwa die Hälfte"], "«Rund siebzig Prozent»."),
    ],
  },
  {
    id: "lv-b2-studie", level: "B2", title: "Studie: Schlaf und Smartphone", es: "Estudio: sueño y móvil",
    lines: P(
      "Wer abends noch lange aufs Handy schaut, schläft schlechter – so lautet eine verbreitete Annahme. Eine neue Studie der Universität Basel zeichnet nun ein differenzierteres Bild.",
      "Die Forschenden befragten über 2.000 Erwachsene zu ihren Gewohnheiten vor dem Schlafengehen. Entscheidend war demnach weniger die Bildschirmzeit an sich als vielmehr, womit sich die Befragten beschäftigten.",
      "Wer kurz vor dem Einschlafen Nachrichten las oder arbeitsbezogene E-Mails beantwortete, brauchte im Schnitt deutlich länger zum Einschlafen. Entspannende Inhalte wie Hörbücher hatten dagegen kaum negative Effekte.",
      "Die Autorinnen empfehlen daher, die letzte halbe Stunde vor dem Schlafen bewusst zu gestalten, statt das Handy pauschal zu verbannen."
    ),
    glossary: [["die Annahme", "la suposición"], ["differenziert", "matizado"], ["die Gewohnheit", "el hábito"], ["im Schnitt", "de media"], ["pauschal", "de forma general, sin matices"], ["verbannen", "desterrar, prohibir"]],
    quiz: [
      q("lv-b2-st-1", "Was zeigt die Studie?", ["Wichtiger als die Bildschirmzeit ist, was man auf dem Handy macht.", "Jede Bildschirmzeit schadet dem Schlaf.", "Das Handy hat keinen Einfluss auf den Schlaf."], "«Weniger die Bildschirmzeit an sich als vielmehr, womit…»."),
      q("lv-b2-st-2", "Welche Tätigkeiten verzögern das Einschlafen?", ["Nachrichten lesen und Arbeits-E-Mails beantworten", "Hörbücher hören", "Musik hören"], "Las noticias y el correo del trabajo."),
      q("lv-b2-st-3", "Was empfehlen die Autorinnen?", ["die letzte halbe Stunde bewusst zu gestalten", "das Handy ganz zu verbieten", "früher aufzustehen"], "Diseñar conscientemente la última media hora."),
    ],
  },
  {
    id: "lv-b2-leserbrief", level: "B2", title: "Leserbrief: Tempo 30", es: "Carta al director: límite de 30",
    lines: P(
      "Zu Ihrem Artikel „Tempo 30 in der ganzen Stadt?“ vom 3. Mai:",
      "Als Anwohnerin der Hauptstraße begrüße ich den Vorschlag ausdrücklich. Seit Jahren leiden wir unter Lärm und Abgasen, und für Kinder ist der Schulweg gefährlich.",
      "Das Argument, der Verkehr werde dadurch langsamer, überzeugt mich nicht. Auf den meisten Strecken kommt man wegen der vielen Ampeln ohnehin kaum schneller als 30 voran.",
      "Allerdings reicht ein Schild allein nicht aus. Ohne regelmäßige Kontrollen wird sich kaum jemand an die neue Regel halten.",
      "Gisela Hartmann, Freiburg"
    ),
    glossary: [["der Anwohner / die Anwohnerin", "el vecino / la vecina (de la calle)"], ["ausdrücklich", "expresamente"], ["die Abgase", "los gases de escape"], ["ohnehin", "de todos modos"], ["sich an etwas halten", "respetar algo"]],
    quiz: [
      q("lv-b2-lb-1", "Wie steht Frau Hartmann zu Tempo 30?", ["Sie ist dafür.", "Sie ist dagegen.", "Sie hat keine Meinung."], "«Begrüße ich den Vorschlag ausdrücklich»."),
      q("lv-b2-lb-2", "Warum überzeugt sie das Argument der Gegner nicht?", ["Wegen der vielen Ampeln fährt man sowieso kaum schneller.", "Weil es kaum Verkehr gibt.", "Weil Autos leiser werden."], "<i>ohnehin</i> = de todos modos."),
      q("lv-b2-lb-3", "Was fordert sie zusätzlich?", ["regelmäßige Kontrollen", "mehr Ampeln", "breitere Straßen"], "Sin controles nadie respetará la norma."),
    ],
  },
  {
    id: "lv-c1-essay", level: "C1", title: "Essay: Die Kunst des Nichtstuns", es: "Ensayo: el arte de no hacer nada",
    lines: P(
      "Kaum etwas ist in unserer Gesellschaft so verpönt wie Nichtstun. Selbst die Freizeit wird optimiert: Wir zählen Schritte, lernen nebenbei Sprachen und hören Podcasts beim Kochen.",
      "Dabei mehren sich die Hinweise, dass gerade Phasen scheinbarer Untätigkeit für Kreativität unverzichtbar sind. Wer sich langweilt, gibt seinem Gehirn Gelegenheit, Eindrücke zu verarbeiten und unerwartete Verbindungen herzustellen.",
      "Nichtstun ist freilich leichter gefordert als getan. Es verlangt, die eigene Unruhe auszuhalten und der Versuchung zu widerstehen, jede Lücke sofort mit Reizen zu füllen.",
      "Vielleicht liegt die eigentliche Herausforderung unserer Zeit also nicht darin, noch mehr zu leisten, sondern darin, sich das Nichtstun wieder zu erlauben – ohne schlechtes Gewissen."
    ),
    glossary: [["verpönt", "mal visto"], ["sich mehren", "multiplicarse, aumentar"], ["unverzichtbar", "imprescindible"], ["verarbeiten", "procesar, asimilar"], ["freilich", "eso sí, desde luego"], ["der Reiz", "el estímulo"]],
    quiz: [
      q("lv-c1-es-1", "Wie wird Nichtstun laut dem Text gesellschaftlich bewertet?", ["negativ", "positiv", "neutral"], "<i>verpönt</i> = mal visto."),
      q("lv-c1-es-2", "Warum ist Langeweile laut Autor nützlich?", ["Das Gehirn kann Eindrücke verarbeiten und neue Verbindungen schaffen.", "Man schläft besser.", "Man hat mehr Zeit für Sport."], "Favorece procesar impresiones y la creatividad."),
      q("lv-c1-es-3", "Was macht Nichtstun schwierig?", ["Man muss die eigene Unruhe aushalten.", "Es kostet Geld.", "Es ist verboten."], "Hay que soportar la inquietud y resistir los estímulos."),
      q("lv-c1-es-4", "Welche These vertritt der Autor am Ende?", ["Die Herausforderung ist, sich Nichtstun ohne schlechtes Gewissen zu erlauben.", "Man sollte mehr leisten.", "Freizeit sollte man optimieren."], "Conclusión: «nicht darin…, sondern darin…»."),
    ],
  },
  {
    id: "lv-c1-kommentar", level: "C1", title: "Kommentar: Die Vier-Tage-Woche im Handwerk", es: "Comentario: la semana de cuatro días en los oficios",
    lines: P(
      "Ausgerechnet das Handwerk, das händeringend Nachwuchs sucht, experimentiert mit der Vier-Tage-Woche. Was zunächst paradox anmutet, folgt bei näherem Hinsehen einer klaren Logik.",
      "Betriebe, die ihren Beschäftigten bei gleichem Lohn einen zusätzlichen freien Tag bieten, berichten von deutlich mehr Bewerbungen. Zudem sinken offenbar die Krankheitstage.",
      "Kritiker wenden ein, Kundinnen und Kunden müssten dann länger auf Termine warten. Dieses Problem lässt sich jedoch durch versetzte Arbeitszeiten weitgehend lösen.",
      "Ob sich das Modell flächendeckend durchsetzt, bleibt abzuwarten. Fest steht: Wer Fachkräfte gewinnen will, wird um neue Arbeitszeitmodelle kaum herumkommen."
    ),
    glossary: [["händeringend", "desesperadamente"], ["der Nachwuchs", "las nuevas generaciones (de trabajadores)"], ["anmuten", "parecer, dar la impresión"], ["versetzt", "escalonado"], ["flächendeckend", "de forma generalizada"], ["um etwas herumkommen", "librarse de algo"]],
    quiz: [
      q("lv-c1-ko-1", "Warum wirkt der Versuch zunächst paradox?", ["Weil das Handwerk dringend Arbeitskräfte sucht.", "Weil das Handwerk sehr reich ist.", "Weil es keine Kunden gibt."], "Precisamente el sector que más gente necesita reduce la semana."),
      q("lv-c1-ko-2", "Welche Effekte berichten die Betriebe?", ["mehr Bewerbungen und weniger Krankheitstage", "weniger Umsatz", "längere Arbeitstage ohne Folgen"], "Más candidaturas y menos bajas."),
      q("lv-c1-ko-3", "Wie lässt sich das Problem der Wartezeiten lösen?", ["durch versetzte Arbeitszeiten", "durch höhere Preise", "durch mehr Maschinen"], "Horarios escalonados."),
      q("lv-c1-ko-4", "Wie ist das Fazit des Autors?", ["Ohne neue Arbeitszeitmodelle wird es schwer, Fachkräfte zu gewinnen.", "Die Vier-Tage-Woche wird sicher scheitern.", "Das Handwerk braucht keine Reformen."], "«Wird um neue Arbeitszeitmodelle kaum herumkommen»."),
    ],
  },
];

export function readingTexts() {
  return READING.flatMap((it) => [...it.lines.map((l) => l.de), ...it.quiz.map((x) => quizSentence(x.question, x.options[x.correctIndex]))]);
}

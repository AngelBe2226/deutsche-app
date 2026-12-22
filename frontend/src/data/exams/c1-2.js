// Simulacro C1 · modelo 2 (contenido original).
import { mc, jn, open } from "./kit.js";

export const C1_2 = {
  level: "C1",
  set: 2,
  title: "Simulacro C1 · Modelo 2",
  intro: "Un ensayo sobre la memoria, un comentario sobre ciudades, un debate en la radio, huecos abiertos en un texto científico, un comentario escrito y una conversación para negociar.",
  parts: [
    {
      id: "c1m2-lesen-1", kind: "lesen", label: "Lesen · Teil 1", title: "Un ensayo", min: 20,
      instr: "Lee el ensayo y elige la respuesta correcta.",
      text: {
        title: "Das unzuverlässige Gedächtnis",
        paras: [
          "Wir neigen dazu, unser Gedächtnis für eine Art Archiv zu halten, in dem Erlebnisse sorgfältig abgelegt und bei Bedarf unverändert wieder hervorgeholt werden. Diese Vorstellung ist so verbreitet wie irreführend.",
          "Die Gedächtnisforschung hat in den vergangenen Jahrzehnten gezeigt, dass Erinnern weniger ein Abrufen als ein Rekonstruieren ist. Jedes Mal, wenn wir uns an etwas erinnern, setzen wir die Erinnerung aus Bruchstücken neu zusammen – und füllen Lücken, ohne es zu merken, mit Plausiblem auf. Was wir für ein getreues Abbild der Vergangenheit halten, ist häufig eine Mischung aus Erlebtem, später Gehörtem und eigenen Erwartungen.",
          "Besonders anschaulich wird dies bei Experimenten, in denen Versuchspersonen nach einem gezeigten Film suggestive Fragen gestellt werden. Schon die Wortwahl – ob zwei Autos „zusammenstießen“ oder „ineinanderkrachten“ – beeinflusst, wie schnell die Teilnehmenden die Fahrzeuge in Erinnerung haben. Manche „erinnern“ sich sogar an Glassplitter, die im Film nie zu sehen waren.",
          "Daraus folgt keineswegs, dass Erinnerungen grundsätzlich wertlos wären. Für den Alltag genügt ihr Genauigkeitsgrad meist vollauf. Problematisch wird es dort, wo von einer einzelnen Erinnerung viel abhängt – etwa bei Zeugenaussagen vor Gericht. Dass Verurteilungen allein auf der Aussage eines Augenzeugen beruhen, gilt in der Rechtspsychologie daher als heikel.",
          "Vielleicht liegt in der Formbarkeit des Gedächtnisses aber auch eine Stärke. Ein Gedächtnis, das jede Einzelheit unverändert bewahrte, wäre kaum in der Lage, aus Erfahrungen zu verallgemeinern. Wer vergisst und umdeutet, kann sich anpassen.",
        ],
      },
      items: [
        mc("Welche Vorstellung vom Gedächtnis kritisiert der Autor?", ["dass es Erlebnisse unverändert speichert", "dass es mit dem Alter nachlässt", "dass es sich trainieren lässt"], "La idea del «archivo» que guarda todo sin cambios."),
        mc("Was geschieht laut Forschung beim Erinnern?", ["Die Erinnerung wird jedes Mal neu zusammengesetzt.", "Die Erinnerung wird vollständig abgerufen.", "Nur unwichtige Details gehen verloren."], "Recordar es reconstruir a partir de fragmentos."),
        mc("Was zeigen die erwähnten Experimente?", ["Formulierungen können Erinnerungen verändern.", "Filme bleiben besser im Gedächtnis als Gespräche.", "Menschen erinnern sich an Geschwindigkeiten sehr genau."], "La elección de palabras cambia el recuerdo, incluso crea detalles falsos."),
        mc("Wo sieht der Autor ein besonderes Problem?", ["bei Gerichtsverfahren, die sich auf einen Zeugen stützen", "im alltäglichen Leben", "beim Lernen in der Schule"], "Condenas basadas solo en un testigo ocular."),
        mc("Welche These vertritt der Autor im letzten Absatz?", ["Die Veränderlichkeit des Gedächtnisses ist auch nützlich.", "Man sollte seinen Erinnerungen nie trauen.", "Das Gedächtnis sollte alles genau speichern."], "Olvidar y reinterpretar permite generalizar y adaptarse."),
      ],
    },
    {
      id: "c1m2-lesen-2", kind: "lesen", label: "Lesen · Teil 2", title: "Un comentario", min: 12,
      instr: "¿Dice el texto lo mismo que la frase (<b>ja</b>), lo contrario (<b>nein</b>) o no dice nada al respecto (<b>Text sagt dazu nichts</b>)?",
      text: {
        title: "Die Stadt der kurzen Wege",
        paras: [
          "Das Konzept der „15-Minuten-Stadt“ verspricht, dass alle wichtigen Ziele des Alltags – Arbeit, Schule, Einkauf, Arzt, Grünflächen – innerhalb einer Viertelstunde zu Fuß oder mit dem Rad erreichbar sind. Mehrere europäische Metropolen haben die Idee in ihre Stadtentwicklung aufgenommen.",
          "Befürworter versprechen sich davon weniger Verkehr, sauberere Luft und lebendigere Viertel. Tatsächlich stammt der Gedanke nicht aus dem Nichts: Viele historische Innenstädte funktionierten lange genau so, bevor das Auto die Trennung von Wohnen, Arbeiten und Einkaufen begünstigte.",
          "In jüngster Zeit ist das Konzept allerdings zur Zielscheibe von Verschwörungserzählungen geworden, denen zufolge die Bewohner in ihren Vierteln „eingesperrt“ werden sollen. Davon ist in keinem der Pläne die Rede; es geht um zusätzliche Angebote, nicht um Verbote.",
          "Berechtigter ist ein anderer Einwand: Werden Viertel attraktiver, steigen oft die Mieten, und gerade jene, die am meisten profitieren sollten, können sich das Wohnen dort nicht mehr leisten. Ohne eine begleitende Wohnungspolitik droht die Stadt der kurzen Wege zur Stadt der langen Mietverträge für wenige zu werden.",
        ],
      },
      items: [
        jn("In der 15-Minuten-Stadt sollen alltägliche Ziele ohne Auto erreichbar sein.", "ja", "A pie o en bici en un cuarto de hora."),
        jn("Das Konzept ist eine völlig neue Erfindung.", "nein", "Muchos cascos históricos ya funcionaban así."),
        jn("Paris war die erste Stadt, die das Konzept umgesetzt hat.", "nt", "El texto no nombra ninguna ciudad concreta."),
        jn("Die Pläne sehen vor, dass Bewohner ihr Viertel nicht mehr verlassen dürfen.", "nein", "«Davon ist in keinem der Pläne die Rede»: se trata de ofertas, no de prohibiciones."),
        jn("Der Autor hält die Sorge vor steigenden Mieten für berechtigt.", "ja", "«Berechtigter ist ein anderer Einwand»."),
        jn("Der Autor fordert, auf das Konzept ganz zu verzichten.", "nein", "Pide acompañarlo de una política de vivienda, no abandonarlo."),
      ],
    },
    {
      id: "c1m2-hoeren", kind: "hoeren", label: "Hören", title: "Un debate en la radio", min: 15, plays: 1,
      instr: "Escucha el debate <b>una sola vez</b>, como en el examen, y responde a las preguntas. Toma notas mientras escuchas.",
      clips: [
        { title: "Sollte das Wahlalter auf 16 gesenkt werden?", lines: [
            { s: "Moderatorin", de: "Bei uns im Studio: die Politikwissenschaftlerin Dr. Miriam Kessler und der Jugendforscher Prof. Henrik Aust. Frau Kessler, Sie sprechen sich für das Wahlalter sechzehn aus. Warum?" },
            { s: "Dr. Kessler", de: "Weil politische Entscheidungen von heute vor allem das Leben junger Menschen prägen – denken Sie an Klima, Rente oder Staatsverschuldung. Es ist schwer zu begründen, warum gerade sie nicht mitbestimmen dürfen." },
            { s: "Moderatorin", de: "Herr Aust, Sie sind skeptisch." },
            { s: "Prof. Aust", de: "Nicht grundsätzlich. Mich stört eher die Erwartung, damit sei viel gewonnen. Die Erfahrungen aus Österreich, wo man seit Jahren ab sechzehn wählen darf, zeigen: Die Beteiligung der Jüngsten ist ordentlich, aber keineswegs außergewöhnlich hoch." },
            { s: "Dr. Kessler", de: "Das stimmt, aber sie ist bei Sechzehnjährigen höher als bei Achtzehn- bis Zwanzigjährigen. Wer noch zu Hause wohnt und zur Schule geht, lässt sich offenbar leichter zur ersten Wahl bewegen." },
            { s: "Prof. Aust", de: "Was mich zum entscheidenden Punkt bringt: Ohne politische Bildung bleibt das Wahlrecht eine Formalität. In vielen Schulen kommt Politik im Stundenplan kaum vor." },
            { s: "Dr. Kessler", de: "Da sind wir uns einig. Ich würde sogar sagen: Das niedrigere Wahlalter wäre ein guter Anlass, politische Bildung endlich ernster zu nehmen." },
            { s: "Moderatorin", de: "Also doch ein Kompromiss?" },
            { s: "Prof. Aust", de: "Sagen wir so: Wenn beides zusammen kommt, habe ich keine Einwände mehr." },
          ],
          items: [
            mc("Womit begründet Dr. Kessler ihre Position?", ["Politische Entscheidungen betreffen vor allem die Jungen.", "Junge Menschen sind besser informiert.", "Andere Länder machen es auch."], "Clima, pensiones, deuda: decisiones que marcan su vida."),
            mc("Was stört Prof. Aust?", ["die überzogenen Erwartungen an die Reform", "das Wahlalter in Österreich", "die geringe Zahl junger Wähler"], "«Die Erwartung, damit sei viel gewonnen»."),
            mc("Was zeigen laut Prof. Aust die Erfahrungen aus Österreich?", ["eine solide, aber nicht besonders hohe Beteiligung", "eine sehr niedrige Beteiligung", "eine außergewöhnlich hohe Beteiligung"], "«Ordentlich, aber keineswegs außergewöhnlich hoch»."),
            mc("Welche Beobachtung ergänzt Dr. Kessler?", ["Sechzehnjährige wählen häufiger als etwas Ältere.", "Schüler interessieren sich nicht für Politik.", "Ältere wählen seltener als Junge."], "Votan más a los 16 que entre los 18 y los 20."),
            mc("Was hält Prof. Aust für entscheidend?", ["politische Bildung in der Schule", "ein späteres Wahlalter", "mehr Wahllokale"], "Sin educación política, el voto es una formalidad."),
            mc("Wie endet das Gespräch?", ["Beide nähern sich einer gemeinsamen Position an.", "Beide bleiben bei ihrer Meinung.", "Die Moderatorin bricht das Gespräch ab."], "Si van juntas las dos cosas, Aust ya no tiene objeciones."),
          ] },
      ],
    },
    {
      id: "c1m2-sprach", kind: "sprach", label: "Sprachbausteine", title: "Huecos abiertos", min: 12,
      instr: "Escribe <b>una sola palabra</b> en cada hueco.",
      cloze: {
        paras: [
          "Lange ging man davon aus, {{1}} Bäume weitgehend isoliert voneinander wachsen und um Licht und Wasser konkurrieren. Neuere Studien legen jedoch nahe, dass viele Bäume über Pilzgeflechte im Boden miteinander verbunden sind, über {{2}} sie Nährstoffe austauschen können.",
          "Die Interpretation {{3}} Befunde ist allerdings umstritten. Während manche Forscher von einem regelrechten „Netzwerk der Kooperation“ sprechen, warnen andere {{4}}, menschliche Begriffe vorschnell auf Pflanzen zu übertragen. Ob ältere Bäume ihre Nachkommen gezielt versorgen, sei {{5}} keineswegs erwiesen.",
          "Unbestritten ist dagegen, dass die Pilze für die Gesundheit der Wälder eine zentrale Rolle spielen. {{6}} wichtiger ist es, Waldböden bei der Holzernte zu schonen – eine Forderung, {{7}} in der Forstwirtschaft bislang nur zögerlich Rechnung getragen {{8}}.",
        ],
        gaps: [
          open("dass", "<i>davon ausgehen, dass …</i>"),
          open("die", "Relativo plural (<i>Pilzgeflechte</i>) tras <i>über</i> + acusativo: <i>über die</i>."),
          open("dieser", "Genitivo plural: <i>die Interpretation dieser Befunde</i>."),
          open("davor", "<i>warnen vor</i> → correlato <i>davor</i>, que anuncia el infinitivo."),
          open(["bislang", "bisher", "jedoch", "aber", "allerdings", "noch"], "Adverbio en estilo indirecto (Konjunktiv I <i>sei</i>)."),
          open(["Umso", "Desto"], "<i>umso / desto</i> + comparativo: <i>Umso wichtiger ist es …</i>"),
          open("der", "<i>einer Sache Rechnung tragen</i> + dativo: relativo femenino dativo <i>der</i>."),
          open("wird", "Pasiva impersonal en presente: <i>… Rechnung getragen wird</i>."),
        ],
      },
    },
    {
      id: "c1m2-schreiben", kind: "schreiben", label: "Schreiben", title: "Un comentario", min: 45,
      instr: "Escribe unas <b>200 palabras</b>: presenta el tema, analiza las posturas, pon ejemplos y saca una conclusión propia.",
      task: {
        situation: "Una revista te pide un comentario sobre la pregunta: «¿Debería reducirse la jornada laboral para todos?».",
        prompt: "Schreiben Sie für ein Magazin einen Kommentar: „Sollte die Arbeitszeit für alle verkürzt werden?“",
        points: ["Führen Sie in das Thema ein.", "Stellen Sie die Positionen von Befürwortern und Gegnern dar.", "Nennen Sie konkrete Beispiele.", "Ziehen Sie ein begründetes Fazit."],
        words: 200,
        model: [
          "Kaum eine arbeitsmarktpolitische Forderung wird derzeit so leidenschaftlich diskutiert wie die nach einer allgemeinen Verkürzung der Arbeitszeit.",
          "Befürworter führen an, dass kürzere Arbeitszeiten die Gesundheit der Beschäftigten schützen und die Produktivität pro Stunde erhöhen. Tatsächlich berichten Unternehmen, die ihren Angestellten mehr Freizeit gewähren, häufig von weniger Krankheitstagen und einer geringeren Fluktuation. Zudem ließe sich unbezahlte Sorgearbeit gerechter zwischen den Geschlechtern verteilen.",
          "Gegner halten dem entgegen, dass eine pauschale Verkürzung angesichts des Fachkräftemangels kaum zu verkraften sei. In Branchen wie der Pflege, in denen jede Stunde am Menschen geleistet wird, lässt sich die Arbeit nicht einfach verdichten – es bräuchte schlicht mehr Personal, das es nicht gibt.",
          "Meines Erachtens greifen beide Positionen zu kurz, solange sie die Arbeitswelt als einheitlich betrachten. Sinnvoller als eine Regel für alle erscheinen mir branchenspezifische Lösungen, die von den Tarifparteien ausgehandelt werden. Wo die Produktivität es zulässt, sollte die Verkürzung vorangetrieben werden; wo sie es nicht tut, müssen zunächst die Arbeitsbedingungen verbessert werden.",
        ],
        phrases: [
          ["Kaum eine Forderung wird so … diskutiert wie …", "Pocas reivindicaciones se debaten tan … como …"],
          ["Befürworter führen an, dass …", "Los partidarios alegan que …"],
          ["Gegner halten dem entgegen, dass …", "Los detractores objetan que …"],
          ["Meines Erachtens greifen beide Positionen zu kurz.", "En mi opinión, ambas posturas se quedan cortas."],
          ["Sinnvoller erscheint mir …", "Me parece más sensato …"],
        ],
        check: [
          "La introducción plantea la cuestión sin dar ya la respuesta.",
          "Presento ambas posturas de forma justa, con ejemplos.",
          "Uso estilo nominal y estructuras variadas (Konjunktiv I y II, pasiva, <i>sich lassen</i>).",
          "Mi conclusión aporta un matiz propio y no solo resume.",
          "Tiene unas 200 palabras.",
        ],
      },
    },
    {
      id: "c1m2-sprechen", kind: "sprechen", label: "Sprechen", title: "Negociar una solución", min: 10,
      instr: "Discutid las propuestas, sopesad ventajas e inconvenientes y llegad a una decisión común. Si practicas solo, lee el modelo e intenta defender la otra postura.",
      task: {
        situation: "Formáis parte del consejo de una asociación de vecinos. Hay 20 000 euros y tres propuestas: un huerto urbano, un taller de reparaciones o actividades para personas mayores. Debéis elegir una.",
        prompt: "Ihr Nachbarschaftsverein hat 20.000 Euro zur Verfügung. Zur Wahl stehen: ein Gemeinschaftsgarten, eine Reparaturwerkstatt oder ein Programm für Senioren. Einigen Sie sich auf ein Projekt.",
        points: ["Bewerten Sie die Vorschläge.", "Gehen Sie auf die Argumente Ihres Gegenübers ein.", "Wägen Sie Kosten und Nutzen ab.", "Treffen Sie eine gemeinsame Entscheidung."],
        prep: 120, speak: 300,
        model: [
          "Ich würde mich für den Gemeinschaftsgarten aussprechen. Er bringt Menschen aller Generationen zusammen und verschönert zugleich das Viertel.",
          "Das leuchtet mir ein, allerdings frage ich mich, wer sich langfristig darum kümmert. Gärten verwildern schnell, wenn die erste Begeisterung nachlässt.",
          "Ein berechtigter Einwand. Man könnte feste Patenschaften für einzelne Beete vergeben. Wie stehen Sie denn zum Seniorenprogramm?",
          "Da sehe ich den größten Bedarf. Bei uns leben viele ältere Menschen allein. Allerdings wären die 20.000 Euro bei laufenden Kosten für Personal schnell aufgebraucht.",
          "Wäre es denkbar, beides zu verbinden? Ein Garten, in dem Seniorinnen und Senioren ihr Wissen weitergeben, etwa einmal pro Woche mit einer betreuten Gartengruppe?",
          "Das ist ein überzeugender Ansatz. Die Investition fließt in etwas Dauerhaftes, und das Programm kostet kaum Personal. Darauf können wir uns verständigen.",
        ],
        phrases: [
          ["Ich würde mich für … aussprechen.", "Yo me pronunciaría a favor de …"],
          ["Das leuchtet mir ein, allerdings …", "Eso me convence, aunque …"],
          ["Ein berechtigter Einwand.", "Una objeción justificada."],
          ["Wäre es denkbar, …?", "¿Sería posible …?"],
          ["Darauf können wir uns verständigen.", "En eso podemos ponernos de acuerdo."],
        ],
        check: [
          "He valorado las tres propuestas, no solo la mía.",
          "He respondido a las objeciones con argumentos nuevos.",
          "He usado fórmulas para matizar y proponer (<i>wäre es denkbar, allerdings, ein berechtigter Einwand</i>).",
          "Hemos llegado a una decisión razonada.",
        ],
      },
    },
  ],
};

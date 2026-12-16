// Simulacro C1 (contenido original).
import { mc, jn, open } from "./kit.js";

export const C1 = {
  level: "C1",
  title: "Simulacro C1",
  intro: "Ensayo, texto argumentativo, conferencia, huecos abiertos en estilo nominal, una argumentación escrita y una exposición oral.",
  parts: [
    {
      id: "c1-lesen-1", kind: "lesen", label: "Lesen · Teil 1", title: "Un ensayo", min: 20,
      instr: "Lee el ensayo y elige la respuesta correcta.",
      text: {
        title: "Die Kunst des Nichtstuns",
        paras: [
          "In einer Gesellschaft, die Leistung zum Maßstab fast aller Dinge erhoben hat, gilt Nichtstun als verdächtig. Wer an einem freien Nachmittag einfach aus dem Fenster schaut, rechtfertigt sich hinterher nicht selten, als hätte er etwas versäumt.",
          "Dabei deutet einiges darauf hin, dass gerade solche scheinbar leeren Phasen für das Denken unverzichtbar sind. Die Hirnforschung beschreibt ein Netzwerk, das vor allem dann aktiv wird, wenn wir keiner konkreten Aufgabe nachgehen. In diesen Momenten verknüpft das Gehirn Erinnerungen, entwirft Zukunftsszenarien – und bringt nicht selten jene Einfälle hervor, nach denen wir am Schreibtisch vergeblich gesucht haben.",
          "Freilich wäre es ein Missverständnis, Muße nun ihrerseits zum Produktivitätswerkzeug zu erklären. Wer sich zwanzig Minuten Tagträumen in den Kalender schreibt, um anschließend kreativer zu sein, hat das Prinzip bereits verfehlt. Der Wert des Nichtstuns liegt gerade darin, dass es keinem Zweck dienen muss.",
          "Dass uns dies so schwerfällt, hat nicht nur mit dem Arbeitsethos zu tun. Das Smartphone hat die letzten Leerstellen des Alltags – das Warten an der Haltestelle, die Minuten vor dem Einschlafen – nahezu vollständig besetzt. Langeweile, früher ein verlässlicher Auslöser für Fantasie, kommt kaum noch auf.",
          "Vielleicht beginnt die Rückeroberung der Muße daher mit etwas sehr Unspektakulärem: dem Entschluss, das Gerät gelegentlich in der Tasche zu lassen und auszuhalten, dass für einen Moment nichts geschieht.",
        ],
      },
      items: [
        mc("Wie wird Nichtstun laut dem ersten Absatz bewertet?", ["als Mangel an Leistung", "als bewundernswerter Luxus", "als selbstverständlicher Teil des Alltags"], "En una sociedad que mide todo por el rendimiento, no hacer nada resulta «sospechoso»."),
        mc("Was sagt die Hirnforschung laut Text?", ["In Ruhephasen entstehen oft neue Ideen.", "Das Gehirn schaltet in Ruhephasen ab.", "Kreativität entsteht nur bei konzentrierter Arbeit."], "En reposo el cerebro conecta recuerdos y produce ocurrencias."),
        mc("Warum kritisiert der Autor das „Tagträumen im Kalender“?", ["Weil Muße damit wieder einem Zweck dient.", "Weil zwanzig Minuten zu kurz sind.", "Weil Tagträume unproduktiv sind."], "El valor del ocio está en no servir a ningún fin; programarlo para rendir más lo desvirtúa."),
        mc("Welche Rolle spielt das Smartphone?", ["Es füllt Momente, in denen früher Langeweile entstand.", "Es fördert die Fantasie.", "Es erleichtert das Nichtstun."], "Ha ocupado los «huecos» del día; ya casi no hay aburrimiento."),
        mc("Was schlägt der Autor am Ende vor?", ["bewusst Momente ohne Ablenkung zuzulassen", "ganz auf das Smartphone zu verzichten", "feste Pausen am Arbeitsplatz einzuführen"], "Dejar a veces el móvil en el bolsillo y soportar que no pase nada; no habla de renunciar del todo."),
      ],
    },
    {
      id: "c1-lesen-2", kind: "lesen", label: "Lesen · Teil 2", title: "Un texto argumentativo", min: 12,
      instr: "¿Dice el texto lo mismo que la frase (<b>ja</b>), lo contrario (<b>nein</b>) o no dice nada al respecto (<b>Text sagt dazu nichts</b>)?",
      text: {
        title: "Bürgerräte",
        paras: [
          "Bürgerräte erfreuen sich in mehreren europäischen Ländern wachsender Beliebtheit. Dabei werden einige Dutzend Menschen per Los ausgewählt, um über eine politische Frage zu beraten und Empfehlungen zu erarbeiten.",
          "Das Losverfahren soll sicherstellen, dass nicht nur die üblichen Engagierten zu Wort kommen, sondern ein Querschnitt der Bevölkerung – nach Alter, Geschlecht, Bildung und Wohnort. Fachleute informieren die Teilnehmenden, bevor diese in kleinen Gruppen diskutieren.",
          "Befürworter sehen darin ein Mittel gegen Politikverdrossenheit. Kritiker wenden ein, dass die Empfehlungen rechtlich nicht bindend sind und Parlamente sie folgenlos ignorieren können. Tatsächlich hängt die Wirkung eines Bürgerrats stark davon ab, ob sich die Politik vorab verpflichtet, auf seine Vorschläge zu reagieren.",
        ],
      },
      items: [
        jn("Die Mitglieder eines Bürgerrats bewerben sich selbst um die Teilnahme.", "nein", "Se eligen por sorteo («per Los»), no se presentan."),
        jn("Die Zusammensetzung soll die Bevölkerung möglichst gut abbilden.", "ja", "«Ein Querschnitt der Bevölkerung»."),
        jn("Die Teilnehmenden erhalten eine Aufwandsentschädigung.", "nt", "El texto no habla de dinero."),
        jn("Vor den Diskussionen informieren Fachleute die Teilnehmenden.", "ja", "«Fachleute informieren die Teilnehmenden, bevor diese … diskutieren»."),
        jn("Parlamente sind gesetzlich verpflichtet, die Empfehlungen umzusetzen.", "nein", "Las recomendaciones no son vinculantes."),
        jn("Bürgerräte haben die Wahlbeteiligung in Europa erhöht.", "nt", "Se habla de «Politikverdrossenheit», pero no de datos de participación."),
      ],
    },
    {
      id: "c1-hoeren", kind: "hoeren", label: "Hören", title: "Una conferencia", min: 15, plays: 1,
      instr: "Escucha la conferencia <b>una sola vez</b>, como en el examen, y responde a las preguntas. Toma notas mientras escuchas.",
      clips: [
        { title: "Mehrsprachigkeit – Last oder Gewinn?", lines: [
            { de: "Guten Abend, meine Damen und Herren. Lange hielt sich die Vorstellung, Kinder würden durch zwei Sprachen überfordert und lernten am Ende keine richtig." },
            { de: "Diese Annahme gilt heute als widerlegt. Zwar mischen mehrsprachige Kinder in einer bestimmten Phase die Sprachen – doch das ist kein Zeichen von Verwirrung, sondern eine geschickte Nutzung aller verfügbaren Mittel." },
            { de: "Interessanter ist eine andere Frage: Bringt Mehrsprachigkeit kognitive Vorteile? Hier ist die Forschungslage weniger eindeutig, als populäre Ratgeber suggerieren. Einige Studien fanden Vorteile bei der Steuerung der Aufmerksamkeit, andere konnten sie nicht bestätigen." },
            { de: "Unstrittig ist dagegen der gesellschaftliche Nutzen. Wer mehrere Sprachen spricht, hat Zugang zu mehr Menschen, mehr Texten und mehr Perspektiven." },
            { de: "Umso bedauerlicher ist es, dass Herkunftssprachen wie Türkisch oder Polnisch in deutschen Schulen oft kaum gefördert werden, während Englisch oder Französisch selbstverständlich auf dem Lehrplan stehen." },
            { de: "Mein Plädoyer lautet daher: Behandeln wir jede Sprache, die ein Kind mitbringt, als Ressource – und nicht als Hindernis für das Deutschlernen." },
          ],
          items: [
            mc("Welche Vorstellung war lange verbreitet?", ["Zwei Sprachen überfordern Kinder.", "Mehrsprachige Kinder lernen schneller.", "Kinder sollten früh Englisch lernen."], "Se creía que dos lenguas «sobrecargaban» al niño."),
            mc("Wie deutet die Referentin das Mischen von Sprachen?", ["als geschickte Nutzung aller Mittel", "als Zeichen von Verwirrung", "als Folge schlechten Unterrichts"], "«Kein Zeichen von Verwirrung, sondern eine geschickte Nutzung»."),
            mc("Was sagt sie über kognitive Vorteile?", ["Die Studienlage ist uneinheitlich.", "Sie sind eindeutig bewiesen.", "Es gibt keine Studien dazu."], "Algunos estudios los encuentran y otros no."),
            mc("Was hält sie für unbestritten?", ["den gesellschaftlichen Nutzen", "bessere Schulnoten", "eine bessere Konzentration"], "«Unstrittig ist dagegen der gesellschaftliche Nutzen»."),
            mc("Was kritisiert sie an deutschen Schulen?", ["Herkunftssprachen werden kaum gefördert.", "Es wird zu wenig Englisch unterrichtet.", "Die Klassen sind zu groß."], "El turco o el polaco apenas se fomentan, a diferencia del inglés o el francés."),
            mc("Was ist ihr Fazit?", ["Jede mitgebrachte Sprache ist eine Ressource.", "Kinder sollten sich auf Deutsch konzentrieren.", "Schulen sollten mehr Französisch anbieten."], "Su alegato final: tratar cada lengua como un recurso."),
          ] },
      ],
    },
    {
      id: "c1-sprach", kind: "sprach", label: "Sprachbausteine", title: "Huecos abiertos", min: 12,
      instr: "Escribe <b>una sola palabra</b> en cada hueco.",
      cloze: {
        paras: [
          "Die Digitalisierung der Verwaltung kommt in Deutschland nur langsam voran. {{1}} zahlreicher Ankündigungen müssen Bürgerinnen und Bürger viele Anträge noch immer auf Papier einreichen. Als Ursache wird häufig der Föderalismus genannt: Bund, Länder und Kommunen entwickeln eigene Lösungen, {{2}} nicht miteinander kompatibel sind.",
          "Hinzu kommen hohe Anforderungen {{3}} den Datenschutz, die zwar berechtigt sind, Projekte aber verzögern. Fachleute fordern {{4}}, verbindliche Standards festzulegen, an {{5}} sich alle Ebenen halten müssen. Nur {{6}} ließe sich verhindern, dass dieselbe Software zigfach neu entwickelt wird.",
          "Ob die Politik {{7}} Empfehlung folgt, bleibt abzuwarten – an Absichtserklärungen hat es jedenfalls nicht {{8}}.",
        ],
        gaps: [
          open("Trotz", "Contraste + genitivo (<i>zahlreicher Ankündigungen</i>): <i>Trotz</i>."),
          open("die", "Relativo plural (<i>Lösungen</i>) en nominativo."),
          open("an", "<i>Anforderungen an</i> + acusativo."),
          open(["daher", "deshalb", "deswegen", "folglich", "darum"], "Conector consecutivo en posición media."),
          open("die", "<i>sich halten an</i> + acusativo → <i>an die</i> (Standards)."),
          open("so", "<i>Nur so</i> = solo así; inversión con el verbo (<i>ließe</i>)."),
          open(["dieser", "der"], "<i>folgen</i> + dativo femenino: <i>dieser/der Empfehlung</i>."),
          open(["gefehlt", "gemangelt"], "<i>Es fehlt nicht an</i> + dativo = no faltan."),
        ],
      },
    },
    {
      id: "c1-schreiben", kind: "schreiben", label: "Schreiben", title: "Una argumentación", min: 45,
      instr: "Escribe unas <b>200 palabras</b>: introducción, argumentos a favor y en contra con ejemplos y una conclusión razonada.",
      task: {
        situation: "Tema: ¿debería introducirse un año de servicio social obligatorio para los jóvenes?",
        prompt: "Schreiben Sie eine Erörterung: „Sollte ein soziales Pflichtjahr für junge Menschen eingeführt werden?“",
        points: ["Führen Sie in das Thema ein.", "Wägen Sie Argumente dafür und dagegen ab.", "Belegen Sie Ihre Argumente mit Beispielen.", "Ziehen Sie ein begründetes Fazit."],
        words: 200,
        model: [
          "Pflegeheime suchen händeringend Personal, Vereine klagen über fehlenden Nachwuchs – vor diesem Hintergrund wird regelmäßig ein soziales Pflichtjahr für junge Menschen gefordert.",
          "Für eine solche Pflicht spricht zunächst, dass sie Jugendliche mit Lebenswelten in Kontakt bringt, die ihnen sonst fremd blieben. Wer ein Jahr in einer Behinderteneinrichtung gearbeitet hat, begegnet Menschen mit Einschränkungen vermutlich unbefangener. Zudem könnte ein Pflichtjahr bei der Berufsorientierung helfen.",
          "Dem lässt sich jedoch entgegenhalten, dass ein erzwungenes Engagement dem Gedanken der Freiwilligkeit widerspricht. Unmotivierte Helfer sind gerade in sensiblen Bereichen wie der Pflege eher eine Belastung als eine Unterstützung. Außerdem würde der Staat damit in einen Lebensabschnitt eingreifen, in dem junge Menschen ohnehin wichtige Weichen stellen.",
          "Wägt man beide Seiten ab, erscheint mir ein Ausbau freiwilliger Dienste sinnvoller als eine Pflicht: Wenn diese besser bezahlt und stärker anerkannt würden, etwa bei der Studienplatzvergabe, ließen sich vermutlich deutlich mehr junge Menschen gewinnen.",
        ],
        phrases: [
          ["Vor diesem Hintergrund …", "En este contexto …"],
          ["Für … spricht zunächst, dass …", "A favor de … habla, en primer lugar, que …"],
          ["Dem lässt sich entgegenhalten, dass …", "A eso se puede objetar que …"],
          ["Wägt man beide Seiten ab, …", "Si se sopesan ambas partes, …"],
          ["Es erscheint mir sinnvoller, …", "Me parece más sensato …"],
        ],
        check: [
          "Hay introducción, desarrollo en dos partes y conclusión.",
          "Cada argumento tiene un ejemplo o una consecuencia.",
          "Uso conectores de nivel C1 (<i>zudem, dem lässt sich entgegenhalten, folglich</i>).",
          "Hay estilo nominal y variedad de estructuras (pasiva, Konjunktiv II, participios).",
          "La conclusión se deriva de los argumentos y no repite sin más.",
        ],
      },
    },
    {
      id: "c1-sprechen", kind: "sprechen", label: "Sprechen", title: "Una exposición", min: 10,
      instr: "Prepárate y expón el tema durante unos tres o cuatro minutos con una estructura clara.",
      task: {
        situation: "Tema: ¿deberían las ciudades cerrar el centro a los coches?",
        prompt: "Halten Sie einen kurzen Vortrag: „Sollten Innenstädte autofrei werden?“",
        points: ["Leiten Sie in das Thema ein und nennen Sie Ihre Gliederung.", "Stellen Sie verschiedene Positionen dar.", "Nennen Sie Beispiele aus Städten, die Sie kennen.", "Formulieren Sie Ihre eigene, begründete Position.", "Fassen Sie zusammen."],
        prep: 120, speak: 240,
        model: [
          "In meinem Vortrag geht es um die Frage, ob Innenstädte autofrei werden sollten. Ich werde zunächst die wichtigsten Argumente darstellen und dann meine eigene Position begründen.",
          "Befürworter verweisen auf weniger Lärm, bessere Luft und mehr Platz für Fußgänger. Gegner befürchten dagegen, dass der Einzelhandel Kunden verliert und Menschen mit eingeschränkter Mobilität benachteiligt werden.",
          "Ein interessantes Beispiel ist Pontevedra in Spanien: Dort wurde das Zentrum schon vor Jahren weitgehend für Autos gesperrt, und die Innenstadt ist heute belebter als zuvor.",
          "Ich persönlich halte autofreie Zonen für sinnvoll, allerdings nur, wenn gleichzeitig der Nahverkehr ausgebaut und die Belieferung geregelt wird.",
          "Zusammenfassend lässt sich sagen: Autofreie Innenstädte können die Lebensqualität deutlich erhöhen, wenn man die Betroffenen frühzeitig einbezieht.",
        ],
        phrases: [
          ["In meinem Vortrag geht es um …", "Mi exposición trata de …"],
          ["Zunächst …, anschließend …", "Primero …, a continuación …"],
          ["Befürworter verweisen auf …", "Los partidarios señalan …"],
          ["Ich halte … für sinnvoll, allerdings nur, wenn …", "Considero … razonable, aunque solo si …"],
          ["Zusammenfassend lässt sich sagen, …", "En resumen, se puede decir …"],
        ],
        check: [
          "He anunciado la estructura al principio.",
          "He presentado posturas distintas de forma equilibrada.",
          "He dado ejemplos concretos.",
          "Mi postura está matizada y razonada.",
          "He hecho un resumen final.",
        ],
      },
    },
  ],
};

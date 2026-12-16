// Simulacro B1 (contenido original).
import { mc, pick, gap } from "./kit.js";

export const B1 = {
  level: "B1",
  title: "Simulacro B1",
  intro: "Textos de blogs y anuncios, avisos y conversaciones del trabajo, una carta formal, un correo y una presentación.",
  parts: [
    {
      id: "b1-lesen-1", kind: "lesen", label: "Lesen · Teil 1", title: "Un blog", min: 15,
      instr: "Lee la entrada del blog y elige la respuesta correcta.",
      text: {
        title: "Ein Jahr ohne Auto",
        paras: [
          "Vor einem Jahr habe ich mein Auto verkauft. Der Grund war eigentlich ganz praktisch: Die Reparatur hätte fast 2000 Euro gekostet, und ich habe das Auto sowieso nur am Wochenende benutzt.",
          "Am Anfang hatte ich Angst, dass ich weniger flexibel bin. Tatsächlich muss ich jetzt besser planen. Für den Wocheneinkauf nehme ich einen Fahrradanhänger, und für Ausflüge leihe ich mir manchmal ein Auto bei einer Carsharing-Firma.",
          "Was mich überrascht hat: Ich spare nicht nur Geld, sondern auch Zeit. Früher habe ich oft eine halbe Stunde einen Parkplatz gesucht. Heute fahre ich mit dem Rad direkt bis vor die Tür.",
          "Natürlich gibt es auch Nachteile. Im Winter, wenn es kalt und dunkel ist, fällt mir das Radfahren schwer. Und meine Eltern auf dem Land kann ich ohne Auto nur mit dem Bus besuchen – und der fährt am Sonntag gar nicht.",
          "Trotzdem möchte ich im Moment kein neues Auto kaufen. Für mich in der Stadt passt das Leben ohne Auto sehr gut.",
        ],
      },
      items: [
        mc("Warum hat die Autorin ihr Auto verkauft?", ["Eine Reparatur war zu teuer.", "Sie hatte einen Unfall.", "Sie ist in die Stadt gezogen."], "La reparación habría costado casi 2000 euros."),
        mc("Wie macht sie heute den Wocheneinkauf?", ["mit dem Fahrrad und einem Anhänger", "mit einem Carsharing-Auto", "im Internet"], "El coche compartido es solo para excursiones."),
        mc("Was hat sie überrascht?", ["Sie spart auch Zeit.", "Radfahren ist teurer als gedacht.", "Sie muss weniger planen."], "Ya no pierde media hora buscando aparcamiento. En cambio, ahora tiene que planificar más."),
        mc("Welches Problem nennt sie?", ["Sonntags kann sie ihre Eltern schwer besuchen.", "Der Bus in der Stadt ist zu teuer.", "Sie findet keinen Parkplatz für das Rad."], "El autobús al pueblo de sus padres no circula los domingos."),
        mc("Was plant sie für die Zukunft?", ["Sie bleibt vorerst ohne Auto.", "Sie kauft bald ein Elektroauto.", "Sie zieht aufs Land."], "«Im Moment» no quiere comprar otro coche."),
      ],
    },
    {
      id: "b1-lesen-2", kind: "lesen", label: "Lesen · Teil 2", title: "Cursos y actividades", min: 10,
      instr: "¿Qué oferta (A–F) encaja con cada persona (1–5)? <b>Una oferta sobra.</b>",
      texts: [
        { label: "A", title: "Kochen wie in Italien", paras: ["Fünf Abende, jeweils mittwochs von 18 bis 21 Uhr. Alle Zutaten sind im Preis von 120 Euro enthalten."] },
        { label: "B", title: "Online-Kurs „Fit im Büro“", paras: ["Übungen gegen Rückenschmerzen, die Sie direkt am Schreibtisch machen können. Sie können jederzeit beginnen."] },
        { label: "C", title: "Fotospaziergang durch die Altstadt", paras: ["Ein Profi zeigt Ihnen, wie Sie mit dem Handy bessere Bilder machen. Samstag um 10 Uhr, kostenlos."] },
        { label: "D", title: "Bewerbungstraining für Berufseinsteiger", paras: ["Lebenslauf, Anschreiben und Vorstellungsgespräch: An zwei Samstagen bereiten wir Sie auf die Jobsuche vor."] },
        { label: "E", title: "Sprachcafé", paras: ["Jeden Donnerstagabend treffen sich Menschen aus aller Welt, um Deutsch zu sprechen. Ohne Anmeldung, Getränke zum Selbstkostenpreis."] },
        { label: "F", title: "Gitarre für Erwachsene", paras: ["Anfängerkurs in kleinen Gruppen. Wer kein Instrument hat, kann eins bei uns ausleihen."] },
      ],
      items: [
        pick("Marco hat gerade seine Ausbildung beendet und sucht seine erste Stelle.", "D", "Busca su primer empleo: le sirve el entrenamiento para candidaturas."),
        pick("Elif sitzt den ganzen Tag am Computer und hat oft Rückenschmerzen.", "B", "Ejercicios contra el dolor de espalda en el escritorio."),
        pick("Jana möchte ihr Deutsch verbessern und Leute kennenlernen, aber keinen Kurs machen.", "E", "El Sprachcafé es un encuentro sin inscripción, no un curso."),
        pick("Herr Brandt fotografiert gern, hat aber keine teure Kamera.", "C", "Enseñan a hacer buenas fotos con el móvil."),
        pick("Sofia würde gern Musik machen, hat aber kein eigenes Instrument.", "F", "Se puede tomar prestada una guitarra."),
      ],
    },
    {
      id: "b1-hoeren", kind: "hoeren", label: "Hören", title: "Avisos, mensajes y conversaciones", min: 20, plays: 2,
      instr: "Escucha cinco textos y elige la respuesta correcta. En el examen oficial algunos textos se oyen solo <b>una vez</b>: intenta acertar a la primera.",
      clips: [
        { title: "Mensaje del taller", lines: [{ de: "Guten Tag, Frau Berger, hier ist die Autowerkstatt Krämer. Ihr Wagen ist leider noch nicht fertig, weil ein Ersatzteil fehlt. Wir rechnen damit, dass es am Donnerstag kommt. Sie können das Auto dann am Freitagvormittag abholen." }],
          items: [mc("Wann kann Frau Berger das Auto abholen?", ["am Freitagvormittag", "am Donnerstag", "heute Nachmittag"], "El jueves llega la pieza; el coche estará listo el viernes por la mañana.")] },
        { title: "Información de tráfico", lines: [{ de: "Und jetzt der Verkehr: Auf der A7 zwischen Kassel und Göttingen gibt es nach einem Unfall fünf Kilometer Stau. Die Polizei empfiehlt, die Autobahn bei Kassel-Nord zu verlassen." }],
          items: [mc("Was empfiehlt die Polizei?", ["die Autobahn zu verlassen", "langsamer zu fahren", "auf der A7 zu bleiben"], "«Die Autobahn … verlassen» = salir de la autopista.")] },
        { title: "Entre compañeras", lines: [
            { s: "Lisa", de: "Sag mal, kommst du morgen zur Teambesprechung?" },
            { s: "Aylin", de: "Eigentlich schon, aber ich habe um zehn einen Termin bei einem Kunden. Kannst du mir danach kurz erzählen, was besprochen wurde?" },
            { s: "Lisa", de: "Klar, ich schicke dir eine Zusammenfassung per Mail." },
          ],
          items: [mc("Was macht Lisa nach der Besprechung?", ["Sie schickt eine Zusammenfassung.", "Sie ruft den Kunden an.", "Sie verschiebt die Besprechung."], "«Ich schicke dir eine Zusammenfassung per Mail».")] },
        { title: "En el museo", lines: [{ de: "Herzlich willkommen im Stadtmuseum. Bitte beachten Sie: Die Ausstellung im Obergeschoss ist wegen Umbauarbeiten bis Ende des Monats geschlossen. Die Führung um vierzehn Uhr findet deshalb im Erdgeschoss statt." }],
          items: [mc("Wo findet die Führung heute statt?", ["im Erdgeschoss", "im Obergeschoss", "Sie fällt aus."], "La planta de arriba está cerrada; la visita guiada se hace en la planta baja.")] },
        { title: "Entrevista breve", lines: [
            { s: "Moderator", de: "Frau Petersen, Sie haben vor zwei Jahren einen Gemeinschaftsgarten gegründet. Warum?" },
            { s: "Frau Petersen", de: "Weil viele Leute in unserem Viertel keinen Balkon haben. Im Garten kann jeder Gemüse anbauen, und nebenbei lernt man die Nachbarn kennen. Das war mir eigentlich am wichtigsten." },
          ],
          items: [mc("Was war Frau Petersen am wichtigsten?", ["dass sich die Nachbarn kennenlernen", "dass alle mehr Gemüse essen", "dass jeder einen Balkon hat"], "«Das war mir am wichtigsten» se refiere a conocer a los vecinos.")] },
      ],
    },
    {
      id: "b1-sprach", kind: "sprach", label: "Sprachbausteine", title: "Una carta formal", min: 10,
      instr: "Elige la palabra correcta para cada hueco.",
      cloze: {
        paras: [
          "Sehr geehrte Damen und Herren,",
          "ich habe Ihre Anzeige {{1}} Internet gelesen und interessiere mich {{2}} das Zimmer in der Goethestraße. Ich bin 24 Jahre alt und studiere seit Oktober Informatik. {{3}} ich nicht rauche und sehr ruhig bin, passe ich sicher gut in Ihre WG.",
          "Könnten Sie mir bitte mitteilen, {{4}} das Zimmer möbliert ist? Außerdem möchte ich wissen, wie hoch die Nebenkosten sind. Ich {{5}} mich sehr über eine Antwort freuen. Am besten erreichen Sie mich {{6}} E-Mail.",
          "Mit freundlichen Grüßen, Daniel Moreno",
        ],
        gaps: [
          gap("b1-1", ["im", "in", "am"], "<i>im Internet</i> (in + dem)."),
          gap("b1-2", ["für", "an", "auf"], "<i>sich interessieren für</i> + acusativo."),
          gap("b1-3", ["Da", "Denn", "Deshalb"], "<i>Da</i> introduce la causa al principio y manda el verbo al final (<i>rauche</i>)."),
          gap("b1-4", ["ob", "dass", "wenn"], "Pregunta indirecta de sí/no → <i>ob</i>."),
          gap("b1-5", ["würde", "werde", "wäre"], "Cortesía: <i>ich würde mich freuen</i>."),
          gap("b1-6", ["per", "mit", "durch"], "Medio de comunicación: <i>per E-Mail</i>."),
        ],
      },
    },
    {
      id: "b1-schreiben", kind: "schreiben", label: "Schreiben", title: "Un correo a un amigo", min: 20,
      instr: "Escribe unas <b>80 palabras</b>. Trata los tres puntos y ordénalos bien.",
      task: {
        situation: "Tu amigo Tobias quiere aprender español y te pide consejo.",
        prompt: "Ihr Freund Tobias möchte Spanisch lernen und fragt Sie um Rat. Schreiben Sie ihm eine E-Mail.",
        points: ["Wie haben Sie selbst eine Sprache gelernt?", "Geben Sie ihm zwei Tipps.", "Bieten Sie ihm Ihre Hilfe an."],
        words: 80,
        model: [
          "Lieber Tobias,",
          "toll, dass du Spanisch lernen willst! Als ich mit Deutsch angefangen habe, habe ich zuerst einen Abendkurs gemacht. Das war gut, weil ich so regelmäßig gelernt habe.",
          "Mein erster Tipp: Lerne jeden Tag ein bisschen, auch wenn es nur zehn Minuten sind. Zweitens solltest du Serien auf Spanisch mit Untertiteln anschauen. So gewöhnst du dich an die Aussprache.",
          "Wenn du willst, können wir uns einmal pro Woche treffen und eine halbe Stunde Spanisch sprechen.",
          "Viele Grüße, Carmen",
        ],
        phrases: [
          ["Als ich angefangen habe, …", "Cuando empecé, …"],
          ["Mein erster Tipp ist, …", "Mi primer consejo es …"],
          ["Du solltest unbedingt …", "Deberías sin falta …"],
          ["Wenn du willst, kann ich dir helfen.", "Si quieres, te puedo ayudar."],
        ],
        check: [
          "Cada punto tiene al menos una frase.",
          "Uso conectores: <i>als, weil, wenn, zuerst, zweitens…</i>",
          "El registro informal es coherente (<i>du, Lieber…</i>).",
          "Los verbos están en su sitio (segunda posición; al final en subordinadas).",
          "Tiene unas 80 palabras.",
        ],
      },
    },
    {
      id: "b1-sprechen", kind: "sprechen", label: "Sprechen", title: "Una presentación", min: 8,
      instr: "Prepárate y presenta el tema en unos tres minutos siguiendo los cinco pasos.",
      task: {
        situation: "Presenta el tema «¿Tener una mascota en la ciudad?».",
        prompt: "Halten Sie eine kurze Präsentation zum Thema: „Ein Haustier in der Stadt – ja oder nein?“",
        points: ["Stellen Sie das Thema vor.", "Berichten Sie von Ihrer Erfahrung.", "Wie ist das in Ihrem Heimatland?", "Nennen Sie Vor- und Nachteile und Ihre Meinung.", "Beenden Sie die Präsentation und bedanken Sie sich."],
        prep: 90, speak: 180,
        model: [
          "Ich möchte heute über das Thema „Ein Haustier in der Stadt“ sprechen.",
          "Als Kind hatte ich einen Hund, aber wir haben damals auf dem Land gewohnt.",
          "In Spanien haben viele Familien in der Stadt einen Hund, obwohl die Wohnungen oft klein sind.",
          "Ein Vorteil ist, dass man nicht allein ist und mehr spazieren geht. Ein Nachteil ist, dass ein Tier viel Zeit und Geld kostet.",
          "Meiner Meinung nach sollte man nur ein Haustier haben, wenn man genug Zeit dafür hat.",
          "Damit komme ich zum Schluss. Vielen Dank für Ihre Aufmerksamkeit!",
        ],
        phrases: [
          ["Ich möchte heute über … sprechen.", "Hoy quiero hablar de …"],
          ["Ich habe damit folgende Erfahrung gemacht: …", "Mi experiencia con esto es …"],
          ["In meinem Heimatland ist das anders.", "En mi país es diferente."],
          ["Ein Vorteil ist, dass …", "Una ventaja es que …"],
          ["Damit komme ich zum Schluss.", "Con esto termino."],
        ],
        check: [
          "He seguido los cinco pasos en orden.",
          "He dado mi opinión con razones (<i>weil, deshalb</i>).",
          "He usado conectores para pasar de un punto a otro.",
          "He hablado unos tres minutos.",
        ],
      },
    },
  ],
};

// Simulacro A2 (contenido original).
import { mc, rf, pick, gap } from "./kit.js";

export const A2 = {
  level: "A2",
  title: "Simulacro A2",
  intro: "Situaciones de la vida diaria: mensajes, anuncios, avisos y conversaciones sencillas.",
  parts: [
    {
      id: "a2-lesen-1", kind: "lesen", label: "Lesen · Teil 1", title: "Un correo personal", min: 10,
      instr: "Lee el correo y decide si las frases son <b>richtig</b> (correctas) o <b>falsch</b> (falsas).",
      text: {
        title: "Liebe Tante Monika",
        paras: [
          "Liebe Tante Monika,",
          "vielen Dank für dein Paket zu meinem Geburtstag! Der Schal ist wunderschön und passt perfekt zu meiner neuen Jacke.",
          "Wie du weißt, bin ich im März nach Leipzig umgezogen. Meine Wohnung ist klein, aber sie hat einen Balkon und liegt direkt neben einem Park. Zur Arbeit fahre ich jetzt mit dem Fahrrad, das dauert nur zehn Minuten.",
          "Am Anfang war es nicht leicht, weil ich niemanden kannte. Aber inzwischen habe ich nette Kollegen, und am Wochenende spiele ich in einer Volleyballgruppe.",
          "Möchtest du mich im Sommer besuchen? Im Juli habe ich zwei Wochen Urlaub. Du kannst gern bei mir schlafen – ich habe ein Gästesofa.",
          "Viele Grüße, deine Sara",
        ],
      },
      items: [
        rf("Sara hat von Monika ein Geschenk bekommen.", true, "Le da las gracias por el paquete (un pañuelo) de cumpleaños."),
        rf("Sara wohnt seit März in Leipzig.", true, "«Im März bin ich nach Leipzig umgezogen»."),
        rf("Die Wohnung ist groß und hat einen Garten.", false, "Es pequeña y tiene balcón, no jardín."),
        rf("Sara fährt mit dem Bus zur Arbeit.", false, "Va en bicicleta: «mit dem Fahrrad»."),
        rf("Sara kennt in Leipzig noch keine Leute.", false, "Al principio no conocía a nadie, pero «inzwischen» tiene compañeros simpáticos."),
        rf("Monika kann im Juli bei Sara übernachten.", true, "Tiene vacaciones en julio y un sofá cama para invitados."),
      ],
    },
    {
      id: "a2-lesen-2", kind: "lesen", label: "Lesen · Teil 2", title: "Anuncios", min: 10,
      instr: "Lee las situaciones 1–5 y los anuncios A–F. ¿Qué anuncio sirve a cada persona? <b>Un anuncio sobra.</b>",
      texts: [
        { label: "A", title: "Fahrradwerkstatt Kettenblatt", paras: ["Reparaturen in 24 Stunden. Montag bis Samstag von 9 bis 18 Uhr, Gartenstraße 4."] },
        { label: "B", title: "Deutschkurs am Abend", paras: ["Niveau A2, dienstags und donnerstags von 18:30 bis 20 Uhr in der Volkshochschule Mitte. Anmeldung online."] },
        { label: "C", title: "Flohmarkt in der Schillerschule", paras: ["Kleidung, Bücher und Spielzeug aus zweiter Hand. Sonntag von 10 bis 15 Uhr. Der Eintritt ist frei."] },
        { label: "D", title: "Babysitterin sucht Familie", paras: ["Studentin, 22 Jahre, hat Zeit am Abend und am Wochenende. Viel Erfahrung mit kleinen Kindern. Fragen Sie im Studentenwerk, Zimmer 12."] },
        { label: "E", title: "Restaurant Seeblick", paras: ["Mittagsmenü für 9,50 Euro, von Montag bis Freitag zwischen 12 und 14 Uhr. Große Terrasse direkt am Wasser."] },
        { label: "F", title: "Schwimmkurse für Kinder", paras: ["Für Kinder ab fünf Jahren, samstags im Hallenbad Nord. Kleine Gruppen und erfahrene Trainer."] },
      ],
      items: [
        pick("Herr Kaya arbeitet bis 17 Uhr und möchte sein Deutsch verbessern.", "B", "El curso es por la tarde-noche (18:30), después de su trabajo."),
        pick("Familie Weber möchte am Samstagabend ins Kino gehen. Die Kinder sind drei und sechs Jahre alt.", "D", "Necesitan a alguien que cuide a los niños por la noche."),
        pick("Paula sucht günstige Bücher und gebrauchte Kleidung.", "C", "Un mercadillo (Flohmarkt) vende cosas de segunda mano."),
        pick("Das Fahrrad von Tim ist kaputt. Er braucht es übermorgen für die Arbeit.", "A", "El taller repara en 24 horas."),
        pick("Frau Lindner möchte, dass ihre Tochter (7 Jahre) schwimmen lernt.", "F", "Cursos de natación para niños desde cinco años."),
      ],
    },
    {
      id: "a2-hoeren", kind: "hoeren", label: "Hören", title: "Mensajes y avisos", min: 15, plays: 2,
      instr: "Escucha cinco textos cortos y elige la respuesta correcta. En el examen oficial cada texto se oye <b>dos veces</b>: intenta no escuchar más.",
      clips: [
        { title: "Mensaje en el contestador", lines: [{ de: "Hallo Mia, hier ist Jan. Ich kann heute leider nicht ins Kino kommen, ich bin krank. Können wir am Freitag gehen? Ruf mich bitte zurück!" }],
          items: [mc("Warum kommt Jan nicht ins Kino?", ["Er ist krank.", "Er muss arbeiten.", "Er hat kein Geld."], "«Ich bin krank»: está enfermo.")] },
        { title: "Aviso en la estación", lines: [{ de: "Achtung an Gleis 3: Der Regionalexpress nach Rostock hat heute etwa zwanzig Minuten Verspätung. Wir bitten um Entschuldigung." }],
          items: [mc("Was ist mit dem Zug nach Rostock?", ["Er kommt später.", "Er fällt aus.", "Er fährt von Gleis 4."], "«Verspätung» = retraso; el tren no se cancela.")] },
        { title: "Aviso en unos grandes almacenes", lines: [{ de: "Liebe Kundinnen und Kunden, heute sind in unserer Sportabteilung im zweiten Stock alle Schuhe dreißig Prozent billiger. Das Angebot gilt nur bis achtzehn Uhr." }],
          items: [mc("Wo gibt es das Angebot?", ["im zweiten Stock", "im Erdgeschoss", "im dritten Stock"], "«In unserer Sportabteilung im zweiten Stock».")] },
        { title: "Llamada a la consulta", lines: [
            { s: "Praxis", de: "Praxis Doktor Haas, guten Tag." },
            { s: "Herr Özdemir", de: "Guten Tag, hier ist Özdemir. Ich brauche einen Termin, ich habe starke Halsschmerzen." },
            { s: "Praxis", de: "Können Sie morgen um halb neun kommen?" },
            { s: "Herr Özdemir", de: "Ja, das passt gut. Vielen Dank." },
          ],
          items: [mc("Wann hat Herr Özdemir den Termin?", ["morgen um 8:30 Uhr", "heute um 8:30 Uhr", "morgen um 9:30 Uhr"], "«Halb neun» son las 8:30, no las 9:30.")] },
        { title: "El tiempo en la radio", lines: [{ de: "Und nun das Wetter: Am Vormittag ist es noch sonnig, aber am Nachmittag kommen von Westen Wolken und Regen. Die Temperaturen liegen bei vierzehn Grad." }],
          items: [mc("Wie wird das Wetter am Nachmittag?", ["Es regnet.", "Es ist sonnig.", "Es ist sehr heiß."], "Por la tarde llegan nubes y lluvia.")] },
      ],
    },
    {
      id: "a2-sprach", kind: "sprach", label: "Sprachbausteine", title: "Gramática en contexto", min: 8,
      instr: "Elige la palabra correcta para cada hueco del correo.",
      cloze: {
        paras: [
          "Hallo Ben,",
          "ich schreibe dir, {{1}} ich am Samstag eine Party mache. Ich habe eine neue Wohnung und möchte sie {{2}} Freunden zeigen. Die Party beginnt {{3}} 19 Uhr. Kannst du vielleicht einen Salat {{4}}? Ich kaufe die Getränke.",
          "Meine Adresse ist Lindenweg 8, {{5}} dritten Stock. Ich {{6}} mich sehr, wenn du kommst!",
          "Liebe Grüße, Nora",
        ],
        gaps: [
          gap("a2-1", ["weil", "denn", "deshalb"], "<i>weil</i> manda el verbo al final (<i>mache</i>); con <i>denn</i> el orden sería «denn ich mache…»."),
          gap("a2-2", ["meinen", "mein", "meine"], "<i>zeigen</i> + dativo; en plural dativo: <i>meinen Freunden</i>."),
          gap("a2-3", ["um", "am", "im"], "Para la hora: <i>um 19 Uhr</i>."),
          gap("a2-4", ["mitbringen", "mitbringt", "bringen mit"], "Con un modal (<i>kannst</i>) el otro verbo va en infinitivo al final, sin separar."),
          gap("a2-5", ["im", "in", "am"], "Lugar → dativo: <i>in dem</i> = <i>im dritten Stock</i>."),
          gap("a2-6", ["freue", "freust", "freuen"], "<i>ich freue mich</i>: verbo reflexivo, primera persona."),
        ],
      },
    },
    {
      id: "a2-schreiben", kind: "schreiben", label: "Schreiben", title: "Un correo breve", min: 20,
      instr: "Escribe unas <b>40 palabras</b>. Trata los tres puntos.",
      task: {
        situation: "Tu amiga Lea te ha invitado a cenar el sábado, pero no puedes ir.",
        prompt: "Ihre Freundin Lea hat Sie am Samstag zum Abendessen eingeladen. Sie können nicht kommen. Schreiben Sie Lea eine E-Mail.",
        points: ["Bedanken Sie sich für die Einladung.", "Sagen Sie, warum Sie nicht kommen können.", "Machen Sie einen Vorschlag für ein anderes Treffen."],
        words: 40,
        model: [
          "Liebe Lea,",
          "vielen Dank für deine Einladung zum Abendessen!",
          "Leider kann ich am Samstag nicht kommen, denn meine Eltern besuchen mich an diesem Wochenende.",
          "Hast du nächste Woche Zeit? Wir können am Mittwoch zusammen ins Café gehen.",
          "Viele Grüße, Carla",
        ],
        phrases: [
          ["Vielen Dank für deine Einladung!", "¡Muchas gracias por tu invitación!"],
          ["Leider kann ich nicht kommen, weil ich arbeiten muss.", "Por desgracia no puedo ir porque tengo que trabajar."],
          ["Hast du nächste Woche Zeit?", "¿Tienes tiempo la semana que viene?"],
          ["Wie wäre es mit Sonntag?", "¿Qué tal el domingo?"],
        ],
        check: [
          "He tratado los tres puntos.",
          "Hay saludo (<i>Liebe Lea</i>) y despedida (<i>Viele Grüße</i>).",
          "Uso <i>du</i> de principio a fin.",
          "El verbo va en segunda posición; con <i>weil</i>, al final.",
          "Tiene unas 40 palabras.",
        ],
      },
    },
    {
      id: "a2-sprechen", kind: "sprechen", label: "Sprechen", title: "Planear algo juntos", min: 6,
      instr: "Prepárate un minuto y habla unos dos minutos. Si practicas solo, haz tú los dos papeles o grábate.",
      task: {
        situation: "Un compañero del curso de alemán cumple años la semana que viene. Organizad juntos un regalo.",
        prompt: "Ein Kollege aus Ihrem Deutschkurs hat nächste Woche Geburtstag. Planen Sie zusammen ein Geschenk.",
        points: ["Was schenken wir?", "Wie viel darf es kosten?", "Wer kauft das Geschenk?", "Wann geben wir es ihm?"],
        prep: 60, speak: 120,
        model: [
          "Was meinst du, was schenken wir Ahmed?",
          "Er liest gern. Wie wäre es mit einem Buch?",
          "Gute Idee! Wie viel darf es kosten?",
          "Ich finde, zwanzig Euro sind genug. Jeder gibt zwei Euro.",
          "Einverstanden. Ich kann das Buch am Montag kaufen.",
          "Super. Dann geben wir es ihm am Mittwoch nach dem Kurs.",
        ],
        phrases: [
          ["Was meinst du?", "¿Qué opinas?"],
          ["Wie wäre es mit einem Buch?", "¿Qué tal un libro?"],
          ["Gute Idee!", "¡Buena idea!"],
          ["Das finde ich zu teuer.", "Eso me parece demasiado caro."],
          ["Einverstanden.", "De acuerdo."],
        ],
        check: [
          "He hablado de los cuatro puntos.",
          "He propuesto ideas y he reaccionado a las del otro.",
          "He hecho preguntas.",
          "He hablado unos dos minutos sin pararme mucho.",
        ],
      },
    },
  ],
};

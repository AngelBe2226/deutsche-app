// Taller de escritura: registro, tipos de texto (Goethe/telc B1–C1) con
// modelos anotados, frases útiles con audio y ejercicios; puntuación alemana.
// Se pinta con GuidePanel. Las preguntas de «elige la frase» acaban en «:»
// para que el audio lea solo la respuesta alemana.
const B = '<span class="blank">___</span>';
const q = (id, question, options, correctIndex, explain) => ({ id, question, options, correctIndex, explain });

export const WRITING = {
  tag: "taller",
  intro:
    "Cada tipo de texto tiene una <b>estructura</b> y unas <b>fórmulas fijas</b>, y en los exámenes (Goethe, telc, ÖSD) se evalúan casi más que la gramática. Aquí tienes modelos anotados parte por parte, las frases que necesitas con audio y lo que no debes hacer. Empieza por el registro y termina con la puntuación.",
  topics: [
    {
      id: "wr-register",
      title: "Registro: du o Sie",
      level: "A2",
      lesson: [
        { def: "En alemán el registro se decide antes de escribir la primera palabra: <b>du</b> (tú) o <b>Sie</b> (usted). Y una vez elegido, cambia todo: pronombres, posesivos, imperativos, saludo y despedida." },
        { table: { head: ["", "informal (du / ihr)", "formal (Sie)"], rows: [
          ["saludo", "Liebe Anna, / Hallo Jonas,", "Sehr geehrte Frau Weber, / Sehr geehrter Herr Lang,"],
          ["pronombre", "du, dich, dir", "Sie, Sie, Ihnen"],
          ["posesivo", "dein, euer", "Ihr (con mayúscula)"],
          ["petición", "Kannst du mir helfen?", "Könnten Sie mir bitte helfen?"],
          ["imperativo", "Schreib mir!", "Schreiben Sie mir bitte."],
          ["despedida", "Liebe Grüße / Bis bald", "Mit freundlichen Grüßen"],
        ] } },
        { list: [
          "Tras el saludo va <b>coma</b> y la carta sigue en <b>minúscula</b>: <i>Liebe Anna, <u>wie</u> geht es dir?</i>",
          "<i>Sie, Ihnen, Ihr</i> de cortesía van <b>siempre</b> en mayúscula. <i>du, dein</i> en cartas pueden ir en mayúscula o minúscula (<i>Du / du</i>); elige y sé coherente.",
          "En el trabajo muchas empresas tutean, pero en un email a alguien que no conoces, empieza con <b>Sie</b>.",
        ] },
        { tip: { kind: "ojo", html: "No mezcles: <i>✗ Sehr geehrte Frau Weber, kannst du mir…</i> Si el saludo es formal, todo el texto lleva <b>Sie</b>." } },
      ],
      quiz: [
        q("wr-reg-1", `Sehr geehrte Frau Krause, ${B} Sie mir bitte die Unterlagen schicken?`, ["könnten", "kannst", "könntest"], 0, "Con <i>Sie</i>, el verbo va en 3.ª plural: <i>könnten Sie…?</i> (en minúscula tras la coma del saludo)."),
        q("wr-reg-2", `Vielen Dank für ${B} schnelle Antwort, Herr Yilmaz.`, ["Ihre", "deine", "ihre"], 0, "Posesivo de cortesía: <i>Ihre</i>, con mayúscula. <i>ihre</i> en minúscula sería «de ella / de ellos»."),
        q("wr-reg-3", "Despedida adecuada en un email a una empresa:", ["Mit freundlichen Grüßen", "Liebe Grüße", "Tschüss"], 0, "La fórmula estándar formal. <i>Liebe Grüße</i> es para gente conocida."),
        q("wr-reg-4", `Liebe Paula, ${B} geht es dir?`, ["wie", "Wie"], 0, "Tras la coma del saludo se sigue en minúscula."),
      ],
    },
    {
      id: "wr-formal",
      title: "Email formal: pedir información",
      level: "B1",
      lesson: [
        { formula: ["Betreff", "+", "Anrede", "+", "Anlass", "+", "Fragen", "+", "Schluss", "+", "Gruß"] },
        { model: { title: "Modelo · información sobre un curso", parts: [
          { label: "asunto", text: "Betreff: Anfrage zum Intensivkurs B2 im Juli" },
          { label: "saludo", text: "Sehr geehrte Damen und Herren," },
          { label: "motivo", text: "auf Ihrer Webseite habe ich gelesen, dass Sie im Juli einen Intensivkurs B2 anbieten. Ich interessiere mich sehr für diesen Kurs und hätte noch einige Fragen." },
          { label: "preguntas", text: "Könnten Sie mir bitte mitteilen, wie viele Personen in einer Gruppe sind? Außerdem würde ich gern wissen, ob es eine Prüfung am Ende des Kurses gibt und ob Sie bei der Suche nach einer Unterkunft helfen." },
          { label: "cierre", text: "Über eine baldige Antwort würde ich mich sehr freuen." },
          { label: "firma", text: "Mit freundlichen Grüßen<br> Elena Martín" },
        ] } },
        { phrases: { items: [
          ["Ich wende mich an Sie, weil …", "Me dirijo a usted porque…"],
          ["Ich interessiere mich für …", "Me interesa…"],
          ["Könnten Sie mir bitte mitteilen, ob …?", "¿Podría indicarme si…?"],
          ["Außerdem würde ich gern wissen, …", "Además me gustaría saber…"],
          ["Im Anhang finden Sie …", "Adjunto…"],
          ["Über eine baldige Antwort würde ich mich freuen.", "Quedo a la espera de su respuesta."],
        ] } },
        { tip: { kind: "truco", html: "Las preguntas indirectas (<i>ob, wie viele, wann</i>) mandan el verbo al final y suenan más corteses que las directas: <i>Könnten Sie mir sagen, <b>wann der Kurs beginnt</b>?</i>" } },
        { tip: { kind: "ojo", html: "El asunto (<i>Betreff</i>) no lleva punto ni la palabra «Betreff» dentro del campo del email; en carta, sí se escribe." } },
      ],
      quiz: [
        q("wr-fo-1", `Könnten Sie mir bitte mitteilen, wann der Kurs ${B}?`, ["beginnt", "beginnt er", "er beginnt"], 0, "Pregunta indirecta: verbo al final, sin inversión."),
        q("wr-fo-2", "Frase de cierre típica de un email formal:", ["Über eine baldige Antwort würde ich mich freuen.", "Schreib mir schnell zurück!", "Antworten Sie sofort."], 0, "Cortés y estándar."),
        q("wr-fo-3", `Außerdem würde ich gern wissen, ${B} die Unterkunft im Preis enthalten ist.`, ["ob", "wenn", "dass"], 0, "Pregunta de sí/no indirecta → <i>ob</i>."),
        q("wr-fo-4", "Saludo cuando no sabes el nombre de la persona:", ["Sehr geehrte Damen und Herren,", "Hallo zusammen,", "Lieber Herr,"], 0, "La fórmula neutra y formal."),
      ],
    },
    {
      id: "wr-beschwerde",
      title: "Reclamación y respuesta a una queja",
      level: "B2",
      lesson: [
        { def: "Una <b>Beschwerde</b> sigue el orden: qué pasó → por qué es un problema → qué pides y para cuándo. La <b>respuesta</b> de la empresa: agradecer, disculparse, explicar, ofrecer solución." },
        { model: { title: "Modelo · reclamación por un pedido", parts: [
          { label: "asunto", text: "Betreff: Beschwerde über Bestellung Nr. 48213" },
          { label: "saludo", text: "Sehr geehrte Damen und Herren," },
          { label: "hechos", text: "am 3. März habe ich bei Ihnen einen Schreibtisch bestellt, der laut Bestätigung innerhalb von fünf Werktagen geliefert werden sollte. Leider ist die Lieferung erst nach drei Wochen angekommen, und die Tischplatte war beschädigt." },
          { label: "problema", text: "Da ich im Homeoffice arbeite, war diese Situation für mich äußerst ärgerlich." },
          { label: "petición", text: "Ich bitte Sie daher, mir bis zum 25. März eine neue Tischplatte zu schicken oder mir den Kaufpreis zu erstatten." },
          { label: "firma", text: "Mit freundlichen Grüßen<br> Daniel Ortega" },
        ] } },
        { model: { title: "Modelo · respuesta de la empresa", parts: [
          { label: "gracias", text: "Sehr geehrter Herr Ortega, vielen Dank für Ihre Nachricht." },
          { label: "disculpa", text: "Wir bedauern sehr, dass Ihre Bestellung verspätet und beschädigt angekommen ist." },
          { label: "explicación", text: "Aufgrund eines Engpasses bei unserem Lieferanten kam es leider zu Verzögerungen." },
          { label: "solución", text: "Eine neue Tischplatte wird Ihnen bis Freitag kostenlos zugestellt. Als Entschuldigung erhalten Sie außerdem einen Gutschein über 20 Euro." },
          { label: "cierre", text: "Wir hoffen, Sie bald wieder als Kunden begrüßen zu dürfen.<br> Mit freundlichen Grüßen<br> Ihr Kundenservice" },
        ] } },
        { phrases: { items: [
          ["Leider muss ich mich über … beschweren.", "Lamentablemente tengo que quejarme de…"],
          ["Ich bitte Sie daher, …", "Por ello le ruego que…"],
          ["Ich erwarte eine Erstattung bis zum …", "Espero un reembolso antes del…"],
          ["Wir bedauern sehr, dass …", "Lamentamos mucho que…"],
          ["Bitte entschuldigen Sie die Unannehmlichkeiten.", "Disculpe las molestias."],
          ["Als Entschuldigung bieten wir Ihnen … an.", "Como disculpa le ofrecemos…"],
        ] } },
        { tip: { kind: "ojo", html: "Firme pero sin insultos ni mayúsculas: en el examen se penaliza el tono agresivo. <i>äußerst ärgerlich</i> es suficientemente duro." } },
      ],
      quiz: [
        q("wr-be-1", `Ich bitte Sie daher, mir den Kaufpreis ${B}.`, ["zu erstatten", "erstatten", "erstattet"], 0, "<i>bitten, … zu</i> + infinitivo."),
        q("wr-be-2", `Wir ${B} sehr, dass Ihre Bestellung zu spät angekommen ist.`, ["bedauern", "entschuldigen", "beschweren"], 0, "<i>bedauern, dass…</i> = lamentar que…"),
        q("wr-be-3", "La disculpa estándar de una empresa:", ["Bitte entschuldigen Sie die Unannehmlichkeiten.", "Sorry für das Problem.", "Das war nicht unsere Schuld."], 0, "Fórmula fija y cortés."),
        q("wr-be-4", `${B} eines Engpasses kam es zu Verzögerungen.`, ["Aufgrund", "Weil", "Deshalb"], 0, "<i>aufgrund</i> + genitivo, típico del registro escrito."),
      ],
    },
    {
      id: "wr-informal",
      title: "Email informal a un amigo",
      level: "A2",
      lesson: [
        { model: { title: "Modelo · responder a una invitación", parts: [
          { label: "saludo", text: "Liebe Johanna," },
          { label: "gracias", text: "vielen Dank für deine Einladung zu deinem Geburtstag! Ich habe mich riesig gefreut." },
          { label: "respuesta", text: "Leider kann ich am Samstag nicht kommen, weil meine Schwester an dem Wochenende heiratet. Das ist echt schade!" },
          { label: "propuesta", text: "Hast du vielleicht nächste Woche Zeit? Dann lade ich dich zum Kaffee ein und bringe dein Geschenk mit." },
          { label: "despedida", text: "Ich wünsche dir eine tolle Party!<br> Liebe Grüße<br> Marta" },
        ] } },
        { phrases: { items: [
          ["Danke für deine Nachricht!", "¡Gracias por tu mensaje!"],
          ["Wie geht es dir?", "¿Cómo estás?"],
          ["Leider kann ich nicht kommen, weil …", "Por desgracia no puedo ir porque…"],
          ["Hast du Lust, … ?", "¿Te apetece…?"],
          ["Ich freue mich auf dich!", "¡Tengo ganas de verte!"],
          ["Liebe Grüße / Viele Grüße", "Un abrazo / Saludos"],
        ] } },
        { tip: { kind: "truco", html: "En los exámenes A2–B1 te dan <b>tres puntos</b> que tratar. Dedica un párrafo a cada uno, en el orden de la consigna, y el examinador los encontrará enseguida." } },
      ],
      quiz: [
        q("wr-in-1", `Leider kann ich nicht kommen, weil ich arbeiten ${B}.`, ["muss", "musst", "müssen"], 0, "<i>weil</i> manda el verbo conjugado al final: <i>…weil ich arbeiten muss</i>."),
        q("wr-in-2", `Hast du Lust, mit mir ins Kino ${B}?`, ["zu gehen", "gehen", "gehst"], 0, "<i>Lust haben, … zu</i> + infinitivo."),
        q("wr-in-3", "Saludo para una amiga:", ["Liebe Johanna,", "Lieber Johanna,", "Sehr geehrte Johanna,"], 0, "<i>Liebe</i> para mujeres, <i>Lieber</i> para hombres."),
      ],
    },
    {
      id: "wr-bericht",
      title: "Informe (Bericht)",
      level: "B2",
      lesson: [
        { def: "El <b>Bericht</b> informa de algo que pasó o de una situación: objetivo, sin opinión (o con la opinión solo al final), en <b>Präteritum</b> o voz pasiva, con conectores claros." },
        { model: { title: "Modelo · informe sobre una jornada de formación", parts: [
          { label: "título", text: "Bericht über den Workshop „Digitale Kommunikation“" },
          { label: "contexto", text: "Am 14. Mai fand in unserem Unternehmen ein ganztägiger Workshop zum Thema digitale Kommunikation statt. Daran nahmen 18 Mitarbeitende aus vier Abteilungen teil." },
          { label: "desarrollo", text: "Zunächst wurden die wichtigsten Regeln für E-Mails und Videokonferenzen vorgestellt. Anschließend arbeiteten die Teilnehmenden in Gruppen an Fallbeispielen aus dem Alltag." },
          { label: "resultados", text: "Die meisten Teilnehmenden bewerteten den Workshop als sehr hilfreich. Kritisiert wurde lediglich, dass zu wenig Zeit für Fragen blieb." },
          { label: "conclusión", text: "Es wird empfohlen, den Workshop im Herbst zu wiederholen und dabei eine längere Fragerunde einzuplanen." },
        ] } },
        { phrases: { items: [
          ["… fand am … statt.", "… tuvo lugar el…"],
          ["Daran nahmen … teil.", "En ello participaron…"],
          ["Zunächst … Anschließend … Abschließend …", "Primero… A continuación… Para terminar…"],
          ["Es wurde festgestellt, dass …", "Se constató que…"],
          ["Es wird empfohlen, … zu …", "Se recomienda…"],
        ] } },
        { tip: { kind: "ojo", html: "Nada de <i>ich finde</i> ni exclamaciones en el cuerpo del informe. La pasiva impersonal (<i>es wurde…, wird empfohlen</i>) es tu mejor amiga." } },
      ],
      quiz: [
        q("wr-br-1", `Der Workshop ${B} am 14. Mai statt.`, ["fand", "findet", "hat"], 0, "Informe de algo pasado → Präteritum: <i>fand … statt</i>."),
        q("wr-br-2", `Anschließend ${B} die Ergebnisse präsentiert.`, ["wurden", "haben", "sind"], 0, "Pasiva de proceso en pasado: <i>wurden präsentiert</i>."),
        q("wr-br-3", `Es wird empfohlen, den Kurs ${B}.`, ["zu wiederholen", "wiederholen", "wiederholt"], 0, "<i>Es wird empfohlen, … zu</i> + infinitivo."),
      ],
    },
    {
      id: "wr-rezension",
      title: "Reseña (Rezension)",
      level: "B2",
      lesson: [
        { formula: ["Datos", "+", "Resumen", "+", "Valoración", "+", "Recomendación"] },
        { model: { title: "Modelo · reseña de un libro", parts: [
          { label: "datos", text: "In ihrem Roman „Die Brücke am Fluss“ erzählt die Autorin die Geschichte einer Familie über drei Generationen." },
          { label: "resumen", text: "Im Mittelpunkt steht die junge Ärztin Hanna, die nach dem Tod ihrer Großmutter in deren Dorf zurückkehrt und dort ein lange gehütetes Familiengeheimnis entdeckt." },
          { label: "positivo", text: "Besonders gelungen sind die lebendigen Dialoge und die genauen Beschreibungen der Landschaft." },
          { label: "negativo", text: "Allerdings zieht sich der Mittelteil etwas in die Länge, und einige Nebenfiguren bleiben blass." },
          { label: "recomienda", text: "Insgesamt ist das Buch eine lohnende Lektüre für alle, die ruhige Familienromane mögen." },
        ] } },
        { phrases: { items: [
          ["Im Mittelpunkt steht …", "En el centro de la historia está…"],
          ["Besonders gelungen ist / sind …", "Especialmente logrado es / son…"],
          ["Allerdings …", "Eso sí, sin embargo…"],
          ["Weniger überzeugend fand ich …", "Menos convincente me pareció…"],
          ["Insgesamt ist … empfehlenswert.", "En conjunto, … es recomendable."],
        ] } },
        { tip: { kind: "truco", html: "El resumen va en <b>Präsens</b> (<i>Hanna kehrt zurück, entdeckt…</i>), aunque la historia ocurra en el pasado." } },
      ],
      quiz: [
        q("wr-re-1", `Im Mittelpunkt ${B} eine junge Ärztin.`, ["steht", "stand", "liegt"], 0, "Fórmula fija y en presente: <i>Im Mittelpunkt steht…</i>"),
        q("wr-re-2", `Besonders ${B} sind die Dialoge.`, ["gelungen", "gelingen", "gelang"], 0, "<i>gelungen</i> = logrado, conseguido."),
        q("wr-re-3", "Frase para matizar una valoración positiva:", ["Allerdings bleiben einige Figuren blass.", "Deshalb ist das Buch super.", "Und alles ist perfekt."], 0, "<i>Allerdings</i> introduce el contrapunto."),
      ],
    },
    {
      id: "wr-eroerterung",
      title: "Texto de opinión (Forumsbeitrag, Erörterung)",
      level: "C1",
      lesson: [
        { def: "En B2 (Forumsbeitrag) y C1 (Erörterung, Stellungnahme) se pide argumentar: presentar el tema, dar argumentos a favor y en contra con ejemplos y llegar a una conclusión propia. Lo que más puntúa: <b>conectores variados</b> y <b>estructura visible</b>." },
        { model: { title: "Modelo · ¿Debería prohibirse el móvil en los colegios?", parts: [
          { label: "introducción", text: "Ob Smartphones an Schulen verboten werden sollten, wird derzeit kontrovers diskutiert. Im Folgenden möchte ich die wichtigsten Argumente abwägen." },
          { label: "a favor", text: "Für ein Verbot spricht vor allem, dass sich die Schülerinnen und Schüler besser konzentrieren können. Hinzu kommt, dass in den Pausen wieder mehr miteinander gesprochen wird." },
          { label: "en contra", text: "Dagegen lässt sich einwenden, dass das Smartphone ein wichtiges Lernwerkzeug sein kann. Zudem sollten Jugendliche lernen, verantwortungsvoll damit umzugehen, statt es einfach nicht benutzen zu dürfen." },
          { label: "conclusión", text: "Alles in allem halte ich ein generelles Verbot für wenig sinnvoll. Klare Regeln für den Unterricht erscheinen mir deutlich zielführender." },
        ] } },
        { phrases: { items: [
          ["… wird derzeit kontrovers diskutiert.", "… se debate actualmente con intensidad."],
          ["Für … spricht, dass …", "A favor de… habla el hecho de que…"],
          ["Hinzu kommt, dass …", "A ello se suma que…"],
          ["Dagegen lässt sich einwenden, dass …", "En contra se puede objetar que…"],
          ["Einerseits …, andererseits …", "Por un lado…, por otro…"],
          ["Alles in allem halte ich … für …", "En definitiva, considero… …"],
        ] } },
        { tip: { kind: "ojo", html: "Tras un conector que ocupa la posición 1 (<i>Zudem, Deshalb, Dagegen</i>) viene <b>el verbo</b>: <i>Zudem <b>sollten</b> Jugendliche…</i>. Tras <i>dass, weil, obwohl</i> el verbo va al final." } },
      ],
      quiz: [
        q("wr-er-1", `Für ein Verbot ${B}, dass man sich besser konzentriert.`, ["spricht", "sagt", "redet"], 0, "Expresión fija: <i>Für … spricht, dass…</i>"),
        q("wr-er-2", `Zudem ${B} Jugendliche den Umgang mit Medien lernen.`, ["sollten", "Jugendliche sollten"], 0, "Conector en posición 1 → verbo justo después."),
        q("wr-er-3", `Alles in allem halte ich ein Verbot ${B} wenig sinnvoll.`, ["für", "als", "wie"], 0, "<i>etwas für + adjetivo halten</i> = considerar algo…"),
        q("wr-er-4", `Dagegen lässt sich ${B}, dass das Handy auch beim Lernen hilft.`, ["einwenden", "einwendet", "eingewendet"], 0, "<i>sich lässt + infinitivo</i>: <i>lässt sich einwenden</i> = se puede objetar."),
      ],
    },
    {
      id: "wr-komma",
      title: "Puntuación: la coma",
      level: "B1",
      lesson: [
        { def: "La coma alemana es <b>gramatical</b>, no de pausa: separa siempre la oración principal de la subordinada. Por eso hay comas donde el español no las pondría." },
        { table: { head: ["regla", "ejemplo"], rows: [
          ["antes de <b>dass, weil, obwohl, wenn, ob, damit…</b>", "Ich glaube<b>,</b> dass er recht hat."],
          ["antes y después de una relativa", "Der Mann<b>,</b> der dort steht<b>,</b> ist mein Chef."],
          ["subordinada delante: coma antes del verbo principal", "Wenn es regnet<b>,</b> bleiben wir zu Hause."],
          ["antes de <b>aber, sondern, doch</b>", "Es ist klein<b>,</b> aber gemütlich."],
          ["<b>NO</b> antes de <b>und / oder</b> entre frases simples", "Ich koche und du spülst."],
          ["infinitivo con <b>um, ohne, statt … zu</b>", "Sie lernt Deutsch<b>,</b> um in Wien zu arbeiten."],
        ] } },
        { tip: { kind: "ojo", html: "El español no pone coma ante «que»; el alemán <b>siempre</b> la pone ante <i>dass</i>: <i>Ich weiß<b>,</b> dass…</i>" } },
      ],
      quiz: [
        q("wr-ko-1", "Elige la frase bien puntuada:", ["Ich hoffe, dass du bald kommst.", "Ich hoffe dass du bald kommst.", "Ich hoffe, dass, du bald kommst."], 0, "Coma antes de <i>dass</i>, y solo ahí."),
        q("wr-ko-2", "Elige la frase bien puntuada:", ["Obwohl es kalt war, gingen wir spazieren.", "Obwohl es kalt war gingen wir spazieren.", "Obwohl, es kalt war, gingen wir spazieren."], 0, "Subordinada delante → coma antes del verbo principal."),
        q("wr-ko-3", "Elige la frase bien puntuada:", ["Das Buch, das du mir geliehen hast, ist toll.", "Das Buch das du mir geliehen hast ist toll.", "Das Buch, das du mir geliehen hast ist toll."], 0, "La relativa va entre dos comas."),
        q("wr-ko-4", "Elige la frase bien puntuada:", ["Er liest und sie schreibt.", "Er liest, und, sie schreibt.", "Er, liest und sie schreibt."], 0, "Entre dos principales unidas por <i>und</i>, normalmente sin coma."),
      ],
    },
    {
      id: "wr-gross",
      title: "Mayúsculas y comillas „…“",
      level: "A2",
      lesson: [
        { def: "Todos los <b>sustantivos</b> van con mayúscula, también los que vienen de verbos o adjetivos (<b>sustantivación</b>). Y las comillas alemanas abren <b>abajo</b> y cierran arriba: „so“." },
        { table: { head: ["caso", "ejemplo"], rows: [
          ["sustantivo normal", "der <b>T</b>isch, die <b>F</b>reiheit"],
          ["verbo sustantivado (con artículo o preposición)", "beim <b>E</b>ssen, das <b>L</b>ernen"],
          ["adjetivo tras <i>etwas, nichts, viel, alles</i>", "etwas <b>N</b>eues, nichts <b>B</b>esonderes, alles <b>G</b>ute"],
          ["Sie / Ihnen / Ihr de cortesía", "Wie geht es <b>I</b>hnen?"],
          ["adjetivo de nacionalidad: minúscula", "das <b>d</b>eutsche Essen, aber: auf <b>D</b>eutsch"],
          ["comillas", "Sie sagte: <b>„</b>Ich komme morgen.<b>“</b>"],
        ] } },
        { tip: { kind: "truco", html: "Si delante puedes poner un artículo (o ya lo tiene, aunque vaya fundido: <i>beim = bei dem</i>), es sustantivo y va con mayúscula." } },
      ],
      quiz: [
        q("wr-gr-1", "Elige la escritura correcta:", ["Ich wünsche dir alles Gute!", "Ich wünsche dir alles gute!", "Ich Wünsche dir Alles gute!"], 0, "Tras <i>alles</i>, el adjetivo se sustantiva: <i>alles Gute</i>."),
        q("wr-gr-2", "Elige la escritura correcta:", ["Beim Kochen höre ich Musik.", "Beim kochen höre ich Musik.", "beim Kochen höre ich musik."], 0, "<i>beim</i> = <i>bei dem</i>: hay artículo → sustantivo → <i>Kochen</i>."),
        q("wr-gr-3", "Elige la escritura correcta:", ["Sprechen Sie Deutsch?", "Sprechen sie deutsch?", "sprechen Sie deutsch?"], 0, "<i>Sie</i> de cortesía en mayúscula; el idioma como sustantivo, <i>Deutsch</i>."),
        q("wr-gr-4", "Elige las comillas alemanas:", ["Er sagte: „Bis morgen!“", "Er sagte: «Bis morgen!»", "Er sagte: \"Bis morgen!\""], 0, "Abajo-arriba: „…“. (« » se usan en Suiza y en libros, pero al revés: » «.)"),
      ],
    },
  ],
};

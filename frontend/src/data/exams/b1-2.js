// Simulacro B1 · modelo 2 (contenido original).
import { mc, rf, pick, gap } from "./kit.js";

export const B1_2 = {
  level: "B1",
  set: 2,
  title: "Simulacro B1 · Modelo 2",
  intro: "Un reportaje, anuncios de alquiler, avisos y una conversación de trabajo, un correo a la casera, una opinión en un foro y una conversación para planificar.",
  parts: [
    {
      id: "b1m2-lesen-1", kind: "lesen", label: "Lesen · Teil 1", title: "Un reportaje", min: 15,
      instr: "Lee el reportaje y elige la respuesta correcta.",
      text: {
        title: "Vom Büro in die Backstube",
        paras: [
          "Jahrelang hat Martin Graf als Bankkaufmann gearbeitet. Das Gehalt war gut, aber glücklich war er nicht. „Ich saß den ganzen Tag vor dem Bildschirm und hatte am Abend das Gefühl, nichts Echtes gemacht zu haben“, erzählt der 38-Jährige.",
          "Gebacken hat er schon immer gern, am liebsten Brot. Am Wochenende probierte er neue Rezepte aus und verschenkte die Brote an Freunde und Nachbarn. Als eine Nachbarin ihn fragte, ob sie jede Woche zwei Brote kaufen könne, kam ihm zum ersten Mal die Idee, sein Hobby zum Beruf zu machen.",
          "Einfach war der Wechsel nicht. Martin machte mit 35 eine Ausbildung zum Bäcker und verdiente in dieser Zeit nur einen Bruchteil seines alten Gehalts. „Ohne die Unterstützung meiner Frau hätte ich das nicht geschafft“, sagt er.",
          "Seit einem Jahr hat er nun eine eigene kleine Bäckerei. Sein Arbeitstag beginnt um drei Uhr morgens – daran musste er sich erst gewöhnen. Dafür ist er schon am frühen Nachmittag fertig und kann seine Kinder von der Schule abholen.",
          "Bereut hat er seine Entscheidung nie. „Wenn die Leute morgens vor dem Laden Schlange stehen, weiß ich, warum ich das mache.“",
        ],
      },
      items: [
        mc("Warum war Martin in seinem alten Beruf unzufrieden?", ["Seine Arbeit fühlte sich nicht sinnvoll an.", "Er verdiente zu wenig.", "Er hatte Probleme mit dem Chef."], "Sentía que no hacía «nada real» delante de la pantalla."),
        mc("Wie entstand die Idee, Bäcker zu werden?", ["Eine Nachbarin wollte regelmäßig Brot kaufen.", "Er hat einen Kurs im Internet gesehen.", "Seine Bank hat ihm gekündigt."], "La vecina le preguntó si podía comprarle dos panes cada semana."),
        mc("Was war während der Ausbildung schwierig?", ["Er hatte viel weniger Geld.", "Er war der Älteste in der Klasse.", "Er hatte keine Zeit für die Familie."], "Ganaba solo una pequeña parte (<i>Bruchteil</i>) de su sueldo anterior."),
        mc("Welchen Vorteil hat sein neuer Arbeitstag?", ["Er kann am Nachmittag seine Kinder abholen.", "Er kann länger schlafen.", "Er arbeitet nur am Wochenende."], "Termina pronto y recoge a sus hijos en el colegio."),
        mc("Wie denkt Martin heute über seine Entscheidung?", ["Er ist sehr zufrieden damit.", "Er würde gern zurück in die Bank.", "Er ist noch unsicher."], "«Bereut hat er seine Entscheidung nie»: nunca se ha arrepentido."),
      ],
    },
    {
      id: "b1m2-lesen-2", kind: "lesen", label: "Lesen · Teil 2", title: "Anuncios de vivienda", min: 10,
      instr: "¿Qué anuncio (A–F) encaja con cada persona (1–5)? <b>Un anuncio sobra.</b>",
      texts: [
        { label: "A", title: "WG-Zimmer in Uni-Nähe", paras: ["14 m², möbliert, 390 Euro warm. Wir sind drei Studierende und suchen jemanden, der gern auch mal zusammen kocht. Ab sofort frei."] },
        { label: "B", title: "3-Zimmer-Wohnung mit Garten", paras: ["Erdgeschoss, ruhige Lage am Stadtrand, Kindergarten und Grundschule in der Nähe. Haustiere erlaubt. 1.150 Euro kalt."] },
        { label: "C", title: "Apartment auf Zeit", paras: ["Komplett eingerichtet, mit WLAN und Waschmaschine. Mindestmiete ein Monat, ideal für Projekte und Praktika. 890 Euro pauschal."] },
        { label: "D", title: "Barrierefreie 2-Zimmer-Wohnung", paras: ["Neubau mit Aufzug, ebenerdige Dusche, keine Stufen. Supermarkt und Arztpraxis im Haus. 760 Euro kalt."] },
        { label: "E", title: "Dachwohnung in der Altstadt", paras: ["Charmante 1-Zimmer-Wohnung im 4. Stock, kein Aufzug. Blick über die Dächer, Kneipen und Kinos direkt vor der Tür. 620 Euro kalt."] },
        { label: "F", title: "Tausche große gegen kleine Wohnung", paras: ["Ältere Dame sucht kleinere Wohnung und bietet ihre 4-Zimmer-Wohnung mit Balkon im Westend zum Tausch an."] },
      ],
      items: [
        pick("Familie Aydın hat zwei kleine Kinder und einen Hund.", "B", "Jardín, colegio cerca y se admiten animales."),
        pick("Herr Wolff sitzt im Rollstuhl und möchte selbstständig einkaufen können.", "D", "Sin escalones, con ascensor y supermercado en el edificio."),
        pick("Clara kommt für ein dreimonatiges Praktikum in die Stadt und hat keine Möbel.", "C", "Apartamento amueblado para estancias temporales."),
        pick("Ahmed beginnt sein Studium und möchte nicht allein wohnen.", "A", "Habitación en un piso compartido cerca de la universidad."),
        pick("Lena ist 25, geht abends gern aus und braucht nicht viel Platz.", "E", "Un estudio en el casco antiguo, con bares y cines al lado."),
      ],
    },
    {
      id: "b1m2-hoeren", kind: "hoeren", label: "Hören", title: "Avisos, mensajes y una conversación", min: 20, plays: 2,
      instr: "Escucha cinco textos y elige la respuesta correcta. Intenta acertar a la primera.",
      clips: [
        { title: "Mensaje de la consulta", lines: [{ de: "Guten Morgen, Herr Novak, hier ist die Praxis Dr. Lehmann. Ihre Blutwerte sind da, und es ist alles in Ordnung. Sie müssen also nicht noch einmal vorbeikommen. Ihr Rezept liegt ab morgen an der Anmeldung für Sie bereit." }],
          items: [mc("Was soll Herr Novak tun?", ["ab morgen das Rezept abholen", "einen neuen Termin machen", "noch einmal Blut abnehmen lassen"], "Los resultados están bien; solo tiene que recoger la receta.")] },
        { title: "Aviso en el aeropuerto", lines: [{ de: "Passagiere des Fluges LH 1124 nach Lissabon werden gebeten, sich zum Ausgang B 17 zu begeben. Der Flug ist jetzt zum Einsteigen bereit. Bitte halten Sie Ihre Bordkarte und Ihren Ausweis bereit." }],
          items: [mc("Was sollen die Passagiere tun?", ["zum Ausgang B 17 gehen", "ihr Gepäck abgeben", "am Schalter warten"], "El embarque empieza en la puerta B 17.")] },
        { title: "En la oficina", lines: [
            { s: "Herr Kraus", de: "Frau Demir, haben Sie die Präsentation für Donnerstag schon fertig?" },
            { s: "Frau Demir", de: "Fast. Mir fehlen nur noch die Zahlen aus dem letzten Quartal. Die bekomme ich heute Nachmittag von der Buchhaltung." },
            { s: "Herr Kraus", de: "Gut. Können Sie sie mir dann bis morgen Mittag schicken? Ich möchte sie vorher noch lesen." },
            { s: "Frau Demir", de: "Ja, das schaffe ich." },
          ],
          items: [mc("Bis wann soll Frau Demir die Präsentation schicken?", ["bis morgen Mittag", "bis heute Nachmittag", "bis Donnerstag"], "El jefe la quiere leer antes: «bis morgen Mittag».")] },
        { title: "Radio: consejo del día", lines: [{ de: "Und hier unser Spartipp der Woche: Wer seine Wäsche bei dreißig statt bei sechzig Grad wäscht, spart fast die Hälfte der Energie. Für normale Kleidung reicht das völlig aus. Nur Handtücher und Bettwäsche sollten Sie ab und zu heißer waschen." }],
          items: [mc("Was empfiehlt der Sprecher?", ["normale Kleidung bei 30 Grad zu waschen", "nur noch Handtücher heiß zu waschen", "eine neue Waschmaschine zu kaufen"], "Lavar a 30 grados ahorra casi la mitad de la energía.")] },
        { title: "Entre vecinos", lines: [
            { s: "Frau Rossi", de: "Herr Berger, haben Sie schon gehört? Am Samstag ist das Hoffest. Jeder bringt etwas zu essen mit." },
            { s: "Herr Berger", de: "Ja, ich habe den Zettel gesehen. Ich mache meinen Kartoffelsalat. Brauchen Sie noch Hilfe beim Aufbauen?" },
            { s: "Frau Rossi", de: "Oh ja, gern! Wir brauchen noch jemanden, der die Tische aus dem Keller holt." },
          ],
          items: [mc("Wobei hilft Herr Berger?", ["Er holt die Tische aus dem Keller.", "Er kauft die Getränke.", "Er schreibt einen Zettel."], "Se ofrece a ayudar a montar y le piden que suba las mesas.")] },
      ],
    },
    {
      id: "b1m2-sprach", kind: "sprach", label: "Sprachbausteine", title: "Un correo a la casera", min: 10,
      instr: "Elige la palabra correcta para cada hueco.",
      cloze: {
        paras: [
          "Sehr geehrte Frau Hartmann,",
          "leider muss ich Ihnen mitteilen, {{1}} die Heizung in meiner Wohnung seit Montag nicht mehr funktioniert. Ich habe schon versucht, den Hausmeister zu erreichen, {{2}} er ist im Urlaub. Da es nachts schon sehr kalt ist, wäre ich Ihnen dankbar, {{3}} Sie möglichst bald einen Handwerker schicken könnten.",
          "Ich bin von Montag bis Freitag {{4}} 17 Uhr zu Hause. Falls ein Termin am Vormittag nötig ist, kann ich mir auch einen Tag frei{{5}}. Bitte geben Sie mir Bescheid, {{6}} der Handwerker kommt.",
          "Mit freundlichen Grüßen, Ana Ferreira",
        ],
        gaps: [
          gap("b1m2-1", ["dass", "ob", "weil"], "<i>mitteilen, dass</i> + verbo al final."),
          gap("b1m2-2", ["aber", "denn", "trotzdem"], "Contraste entre dos oraciones principales: <i>aber</i>, sin cambiar el orden."),
          gap("b1m2-3", ["wenn", "dass", "ob"], "Fórmula de cortesía: <i>Ich wäre Ihnen dankbar, wenn …</i>"),
          gap("b1m2-4", ["ab", "seit", "um"], "A partir de una hora: <i>ab 17 Uhr</i>."),
          gap("b1m2-5", ["nehmen", "machen", "geben"], "Expresión: <i>sich (einen Tag) freinehmen</i> = cogerse un día libre."),
          gap("b1m2-6", ["wann", "wenn", "als"], "Pregunta indirecta por el momento: <i>wann</i>."),
        ],
      },
    },
    {
      id: "b1m2-schreiben", kind: "schreiben", label: "Schreiben", title: "Una opinión en un foro", min: 20,
      instr: "Escribe unas <b>80 palabras</b>. Da tu opinión con razones y un ejemplo.",
      task: {
        situation: "En la web de una radio se debate: «¿Deberían las tiendas abrir también los domingos?».",
        prompt: "Auf der Internetseite eines Radiosenders wird diskutiert: „Sollten Geschäfte auch sonntags öffnen?“ Schreiben Sie Ihre Meinung.",
        points: ["Sagen Sie Ihre Meinung.", "Begründen Sie Ihre Meinung.", "Nennen Sie ein Beispiel aus Ihrem Heimatland."],
        words: 80,
        model: [
          "Ich finde, dass Geschäfte am Sonntag geschlossen bleiben sollten.",
          "Der Sonntag ist für viele Menschen der einzige freie Tag, an dem die ganze Familie zusammen sein kann. Wenn die Geschäfte öffnen, müssen Verkäuferinnen und Verkäufer arbeiten, und sie haben weniger Zeit für ihre Kinder.",
          "In Spanien sind in den großen Städten viele Supermärkte auch am Sonntag offen. Das ist praktisch, aber ich glaube, man braucht es nicht wirklich. Man kann auch am Samstag einkaufen.",
          "Deshalb bin ich gegen die Sonntagsöffnung.",
        ],
        phrases: [
          ["Ich finde, dass …", "Me parece que …"],
          ["Der wichtigste Grund ist, dass …", "La razón más importante es que …"],
          ["In meinem Heimatland ist es so, dass …", "En mi país pasa que …"],
          ["Deshalb bin ich für / gegen …", "Por eso estoy a favor de / en contra de …"],
        ],
        check: [
          "Mi opinión aparece clara al principio y al final.",
          "Doy al menos una razón con <i>weil, denn</i> o <i>deshalb</i>.",
          "He incluido un ejemplo de mi país.",
          "Los verbos están en su sitio (segunda posición; al final tras <i>dass, wenn</i>).",
          "Tiene unas 80 palabras.",
        ],
      },
    },
    {
      id: "b1m2-sprechen", kind: "sprechen", label: "Sprechen", title: "Planificar algo juntos", min: 8,
      instr: "Planificad juntos la tarea: haced propuestas, reaccionad y llegad a un acuerdo. Si practicas solo, haz los dos papeles.",
      task: {
        situation: "Una compañera de trabajo se jubila. Organizáis una pequeña fiesta de despedida en la oficina.",
        prompt: "Eine Kollegin geht in Rente. Planen Sie zusammen eine kleine Abschiedsfeier im Büro.",
        points: ["Wann und wo?", "Essen und Getränke", "Geschenk", "Wer kümmert sich um was?"],
        prep: 60, speak: 180,
        model: [
          "Frau Weber hört Ende des Monats auf. Wir sollten eine kleine Feier für sie organisieren. Wann passt es dir?",
          "Ich schlage den letzten Freitag vor, nach der Mittagspause. Dann haben die meisten Kollegen Zeit.",
          "Gute Idee. Und wo? Im Besprechungsraum ist genug Platz.",
          "Einverstanden. Für das Essen könnte jeder etwas mitbringen, zum Beispiel Kuchen oder Salat.",
          "Ja, das ist einfacher, als etwas zu bestellen. Was schenken wir ihr? Sie reist doch so gern.",
          "Dann vielleicht einen Gutschein für ein Wochenende in den Bergen? Wir sammeln Geld im Team.",
          "Perfekt. Ich kümmere mich um das Geschenk, und du schreibst die Einladung an alle, ja?",
          "Abgemacht!",
        ],
        phrases: [
          ["Ich schlage vor, dass …", "Propongo que …"],
          ["Wie wäre es, wenn …?", "¿Qué tal si …?"],
          ["Das ist eine gute Idee, aber …", "Es una buena idea, pero …"],
          ["Ich kümmere mich um …", "Yo me encargo de …"],
          ["Abgemacht!", "¡Trato hecho!"],
        ],
        check: [
          "Hemos hablado de los cuatro puntos.",
          "He hecho propuestas y he reaccionado a las de la otra persona.",
          "He aceptado y rechazado propuestas de forma educada.",
          "Al final está claro quién hace qué.",
        ],
      },
    },
  ],
};

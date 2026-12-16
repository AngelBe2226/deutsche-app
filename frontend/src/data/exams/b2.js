// Simulacro B2 (contenido original).
import { mc, pick, gap, open } from "./kit.js";

export const B2 = {
  level: "B2",
  title: "Simulacro B2",
  intro: "Artículos de opinión, posturas enfrentadas, una entrevista de radio, una reclamación formal, una entrada de foro y un debate.",
  parts: [
    {
      id: "b2-lesen-1", kind: "lesen", label: "Lesen · Teil 1", title: "Un artículo", min: 18,
      instr: "Lee el artículo y elige la respuesta correcta.",
      text: {
        title: "Die Vier-Tage-Woche: Wunsch oder Wirklichkeit?",
        paras: [
          "Immer mehr Unternehmen testen die Vier-Tage-Woche. Die Idee klingt verlockend: weniger Arbeitstage bei gleichem Gehalt. Befürworter argumentieren, dass ausgeruhte Beschäftigte konzentrierter arbeiten und seltener krank werden.",
          "Erste Pilotprojekte scheinen ihnen recht zu geben. In vielen teilnehmenden Firmen blieb die Produktivität stabil, während die Zahl der Krankmeldungen zurückging. Allerdings handelte es sich überwiegend um Betriebe, die sich freiwillig gemeldet hatten – also vermutlich um solche, die dem Modell ohnehin offen gegenüberstanden.",
          "Kritiker verweisen zudem darauf, dass sich das Konzept nicht auf alle Branchen übertragen lässt. In der Pflege oder im Einzelhandel müssten zusätzliche Kräfte eingestellt werden, um die Öffnungszeiten abzudecken – und die sind angesichts des Fachkräftemangels kaum zu finden.",
          "Hinzu kommt ein Punkt, über den seltener gesprochen wird: Wer dieselbe Arbeit in vier statt fünf Tagen erledigt, arbeitet an diesen Tagen intensiver. Für manche bedeutet das mehr Stress statt weniger.",
          "Ob sich die Vier-Tage-Woche durchsetzt, wird daher wohl davon abhängen, ob man sie flexibel gestaltet – als eine Möglichkeit unter mehreren, nicht als Modell für alle.",
        ],
      },
      items: [
        mc("Was erhoffen sich die Befürworter?", ["konzentriertere und gesündere Beschäftigte", "höhere Gehälter", "längere Öffnungszeiten"], "Personas descansadas trabajan más concentradas y enferman menos."),
        mc("Warum sind die Ergebnisse der Pilotprojekte nur begrenzt aussagekräftig?", ["Die Firmen haben freiwillig teilgenommen.", "Es haben zu wenige Firmen teilgenommen.", "Die Produktivität wurde nicht gemessen."], "Participaron empresas voluntarias, probablemente ya favorables al modelo: la muestra está sesgada."),
        mc("Welches Problem sehen Kritiker in der Pflege?", ["Man bräuchte mehr Personal, das schwer zu finden ist.", "Die Beschäftigten wollen nicht weniger arbeiten.", "Die Öffnungszeiten würden kürzer."], "Habría que contratar a más gente, y hay escasez de profesionales."),
        mc("Welcher Nachteil wird laut Text seltener diskutiert?", ["mehr Arbeitsdruck an den Arbeitstagen", "weniger Urlaubstage", "sinkende Gehälter"], "El mismo trabajo en cuatro días = jornadas más intensas."),
        mc("Zu welchem Schluss kommt der Text?", ["Das Modell sollte flexibel angeboten werden.", "Das Modell wird sich bald überall durchsetzen.", "Das Modell ist gescheitert."], "«Als eine Möglichkeit unter mehreren, nicht als Modell für alle»."),
      ],
    },
    {
      id: "b2-lesen-2", kind: "lesen", label: "Lesen · Teil 2", title: "Opiniones", min: 12,
      instr: "Cuatro personas opinan sobre el tema «¿Prohibir el móvil en el colegio?». ¿Quién (A–D) dice cada cosa? <b>Una persona puede elegirse varias veces.</b>",
      texts: [
        { label: "A", title: "Katrin, Lehrerin", paras: ["Seit wir an unserer Schule eine handyfreie Zeit eingeführt haben, reden die Kinder in den Pausen wieder miteinander. Am Anfang gab es natürlich Protest, aber inzwischen sehen viele Schüler selbst die Vorteile."] },
        { label: "B", title: "Malte, Vater", paras: ["Ein komplettes Verbot halte ich für den falschen Weg. Die Kinder müssen lernen, vernünftig mit dem Handy umzugehen – und das lernen sie nicht, wenn man es einfach wegschließt. Mir ist außerdem wichtig, dass meine Tochter mich im Notfall erreichen kann."] },
        { label: "C", title: "Yusuf, Schüler (16)", paras: ["Wir nutzen das Handy im Unterricht oft sinnvoll, zum Beispiel für Recherchen oder Vokabel-Apps. Störend ist es nur, wenn jemand ständig Nachrichten schreibt. Da sollten eher die Lehrer konsequent sein."] },
        { label: "D", title: "Dr. Anna Roth, Psychologin", paras: ["Studien zeigen, dass schon ein Handy auf dem Tisch die Konzentration senkt, auch wenn es ausgeschaltet ist. Gerade jüngere Kinder können sich schwer selbst kontrollieren. Für Grundschulen halte ich klare Regeln daher für sinnvoll."] },
      ],
      items: [
        pick("Wer sagt, dass sich die Pausen verändert haben?", "A", "Katrin: los niños vuelven a hablar entre ellos en el recreo."),
        pick("Wer findet, dass das Handy beim Lernen helfen kann?", "C", "Yusuf: búsquedas y apps de vocabulario."),
        pick("Wer möchte, dass das eigene Kind erreichbar bleibt?", "B", "Malte quiere que su hija pueda localizarle en una emergencia."),
        pick("Wer beruft sich auf wissenschaftliche Ergebnisse?", "D", "La psicóloga cita estudios."),
        pick("Wer hält Regeln vor allem für kleinere Kinder für wichtig?", "D", "«Für Grundschulen halte ich klare Regeln für sinnvoll»."),
        pick("Wer meint, dass Jugendliche den Umgang mit dem Handy lernen müssen?", "B", "«Die Kinder müssen lernen, vernünftig mit dem Handy umzugehen»."),
      ],
    },
    {
      id: "b2-hoeren", kind: "hoeren", label: "Hören", title: "Entrevista de radio", min: 15, plays: 2,
      instr: "Escucha la entrevista y responde a las preguntas. Puedes leerlas antes de escuchar.",
      clips: [
        { title: "Reparieren statt wegwerfen", lines: [
            { s: "Moderatorin", de: "Herr Lindqvist, Sie organisieren seit fünf Jahren ein Reparatur-Café. Wie kam es dazu?" },
            { s: "Herr Lindqvist", de: "Ehrlich gesagt aus Ärger. Mein Toaster ging kaputt, und im Geschäft sagte man mir, eine Reparatur lohne sich nicht. Dabei war nur ein Kabel locker." },
            { s: "Moderatorin", de: "Und dann haben Sie andere eingeladen?" },
            { s: "Herr Lindqvist", de: "Genau. Am Anfang waren wir zu dritt im Gemeindehaus. Heute kommen jeden ersten Samstag im Monat etwa fünfzig Leute mit Lampen, Fahrrädern oder Kleidung." },
            { s: "Moderatorin", de: "Wer repariert denn – Profis?" },
            { s: "Herr Lindqvist", de: "Zum Teil. Wir haben einen pensionierten Elektriker und zwei Schneiderinnen. Aber das Prinzip ist: Die Besucher reparieren selbst, wir helfen nur. Viele sind erstaunt, was sie alles können." },
            { s: "Moderatorin", de: "Klappt das immer?" },
            { s: "Herr Lindqvist", de: "Nein, bei etwa einem Drittel der Geräte scheitern wir, meistens weil es keine Ersatzteile gibt. Deshalb unterstützen wir die Forderung nach einem Recht auf Reparatur: Hersteller sollten Ersatzteile mehrere Jahre lang anbieten müssen." },
            { s: "Moderatorin", de: "Was ist für Sie der schönste Moment?" },
            { s: "Herr Lindqvist", de: "Wenn jemand nach Hause geht und sagt: Das hätte ich früher einfach weggeworfen. Dann weiß ich, dass sich im Kopf etwas verändert hat." },
          ],
          items: [
            mc("Warum hat Herr Lindqvist das Reparatur-Café gegründet?", ["Er hat sich über eine Auskunft im Geschäft geärgert.", "Er war arbeitslos und hatte Zeit.", "Die Gemeinde hat ihn darum gebeten."], "«Aus Ärger»: en la tienda le dijeron que no valía la pena reparar el tostador."),
            mc("Wie oft findet das Café statt?", ["einmal im Monat", "jeden Samstag", "zweimal im Jahr"], "«Jeden ersten Samstag im Monat»."),
            mc("Wer repariert im Café?", ["vor allem die Besucher selbst", "nur ausgebildete Handwerker", "Herr Lindqvist allein"], "«Die Besucher reparieren selbst, wir helfen nur»."),
            mc("Warum gelingt manche Reparatur nicht?", ["Es fehlen Ersatzteile.", "Die Zeit reicht nicht.", "Die Besucher wollen nicht helfen."], "Fracasan sobre todo por falta de piezas de repuesto."),
            mc("Was fordert Herr Lindqvist von den Herstellern?", ["Ersatzteile über Jahre anzubieten", "billigere Geräte zu bauen", "kostenlose Reparaturen"], "Derecho a reparar: piezas disponibles durante años."),
            mc("Was freut ihn am meisten?", ["wenn Besucher ihr Verhalten überdenken", "wenn viele Leute kommen", "wenn Geräte schnell repariert sind"], "Cuando alguien reconoce que antes lo habría tirado: ha cambiado su forma de pensar."),
          ] },
      ],
    },
    {
      id: "b2-sprach-1", kind: "sprach", label: "Sprachbausteine · Teil 1", title: "Una reclamación", min: 10,
      instr: "Elige la palabra correcta para cada hueco.",
      cloze: {
        paras: [
          "Sehr geehrte Damen und Herren,",
          "am 3. März habe ich bei Ihnen einen Staubsauger bestellt, {{1}} bis heute nicht geliefert worden ist. {{2}} mehrfacher Nachfragen habe ich bisher keine verbindliche Auskunft erhalten. In Ihrer Bestätigung hieß es, die Lieferung {{3}} innerhalb von fünf Werktagen.",
          "Ich bitte Sie daher, mir bis spätestens Freitag mitzuteilen, {{4}} ich mit der Ware rechnen kann. {{5}} das nicht möglich sein, trete ich vom Kaufvertrag zurück und bitte um Erstattung des Betrags. Ich gehe davon {{6}}, dass Sie sich um eine schnelle Lösung bemühen.",
          "Mit freundlichen Grüßen, Petra Albers",
        ],
        gaps: [
          gap("b2-1", ["der", "den", "dem"], "Relativo masculino en nominativo: es el sujeto de la pasiva (<i>der … geliefert worden ist</i>)."),
          gap("b2-2", ["Trotz", "Wegen", "Statt"], "Contraste: a pesar de preguntar, no hay respuesta → <i>trotz</i> + genitivo."),
          gap("b2-3", ["erfolge", "erfolgt", "erfolgte"], "Estilo indirecto en registro formal: Konjunktiv I (<i>erfolge</i>)."),
          gap("b2-4", ["wann", "ob", "als"], "Se pregunta por el momento → <i>wann</i>."),
          gap("b2-5", ["Sollte", "Würde", "Wenn"], "Condicional sin <i>wenn</i>: <i>Sollte das nicht möglich sein, …</i> (verbo al principio)."),
          gap("b2-6", ["aus", "an", "von"], "<i>davon ausgehen, dass</i> = dar por hecho que."),
        ],
      },
    },
    {
      id: "b2-sprach-2", kind: "sprach", label: "Sprachbausteine · Teil 2", title: "Huecos abiertos", min: 8,
      instr: "Escribe <b>una sola palabra</b> en cada hueco.",
      cloze: {
        paras: [
          "Viele Menschen glauben, {{1}} man für ein gesundes Leben viel Zeit braucht. Dabei reichen oft kleine Veränderungen. Wer zum Beispiel jeden Tag zwanzig Minuten zu Fuß geht, tut {{2}} schon viel Gutes.",
          "Wichtig ist vor allem, {{3}} man dranbleibt. Experten empfehlen, sich realistische Ziele zu setzen, statt alles auf einmal ändern {{4}} wollen. Auch der Schlaf spielt eine Rolle, {{5}} oft unterschätzt wird. Je regelmäßiger man schläft, {{6}} leichter fällt es, sich tagsüber zu konzentrieren.",
        ],
        gaps: [
          open("dass", "<i>glauben, dass</i> + verbo al final."),
          open("sich", "<i>sich etwas Gutes tun</i> = hacerse un bien."),
          open("dass", "Oración sujeto: <i>Wichtig ist, dass …</i>"),
          open("zu", "<i>statt … zu</i> + infinitivo: <i>ändern zu wollen</i>."),
          open("die", "Relativo femenino (<i>die Rolle</i>), sujeto de la pasiva."),
          open(["desto", "umso"], "<i>je … desto/umso</i> + comparativo."),
        ],
      },
    },
    {
      id: "b2-schreiben", kind: "schreiben", label: "Schreiben", title: "Una entrada de foro", min: 30,
      instr: "Escribe unas <b>150 palabras</b>. Trata los cuatro puntos con una estructura clara.",
      task: {
        situation: "En un foro se debate si todo el mundo debería tener derecho a teletrabajar.",
        prompt: "In einem Onlineforum wird diskutiert: „Sollte jeder das Recht auf Homeoffice haben?“ Schreiben Sie einen Beitrag.",
        points: ["Nennen Sie Ihre Meinung und begründen Sie sie.", "Beschreiben Sie Vorteile für Beschäftigte.", "Gehen Sie auf mögliche Nachteile ein.", "Machen Sie einen Vorschlag, wie man beides verbinden kann."],
        words: 150,
        model: [
          "Meiner Meinung nach sollte Homeoffice ein Recht sein – allerdings nicht in jedem Beruf und nicht an allen Tagen.",
          "Für Beschäftigte hat es klare Vorteile: Der Arbeitsweg fällt weg, man kann konzentrierter arbeiten und Familie und Beruf besser vereinbaren. Gerade Eltern profitieren davon, wenn sie nicht jeden Tag pendeln müssen.",
          "Andererseits darf man die Nachteile nicht unterschätzen. Wer nur zu Hause arbeitet, verliert leicht den Kontakt zum Team, und die Grenze zwischen Arbeit und Freizeit verschwimmt. Außerdem hat nicht jeder zu Hause einen ruhigen Arbeitsplatz.",
          "Deshalb halte ich ein gemischtes Modell für die beste Lösung: zum Beispiel zwei Tage zu Hause und drei im Büro, wobei feste Teamtage den Austausch sichern.",
          "So ließen sich die Vorteile beider Welten verbinden.",
        ],
        phrases: [
          ["Meiner Meinung nach …", "En mi opinión …"],
          ["Einerseits …, andererseits …", "Por un lado …, por otro …"],
          ["Man darf nicht unterschätzen, dass …", "No hay que subestimar que …"],
          ["Deshalb halte ich … für die beste Lösung.", "Por eso considero … la mejor solución."],
          ["So ließe sich … verbinden.", "Así se podría combinar …"],
        ],
        check: [
          "Mi opinión aparece al principio y se retoma al final.",
          "Un párrafo por punto, con conectores (<i>einerseits, außerdem, deshalb</i>).",
          "Hay al menos un ejemplo concreto.",
          "Varío las estructuras: subordinadas, Konjunktiv II, pasiva.",
          "Tiene unas 150 palabras.",
        ],
      },
    },
    {
      id: "b2-sprechen", kind: "sprechen", label: "Sprechen", title: "Un debate", min: 8,
      instr: "Defiende una postura, reacciona a la contraria y busca un acuerdo. Si practicas solo, lee el modelo e intenta continuarlo con tus argumentos.",
      task: {
        situation: "Debate: ¿debería ser gratuito el transporte público?",
        prompt: "Diskutieren Sie: „Sollten Busse und Bahnen kostenlos sein?“",
        points: ["Nennen Sie Ihre Position mit Argumenten.", "Reagieren Sie auf die Argumente Ihres Gesprächspartners.", "Versuchen Sie, einen Kompromiss zu finden."],
        prep: 90, speak: 240,
        model: [
          "Ich bin klar dafür, dass Busse und Bahnen kostenlos werden. Dann würden viel mehr Menschen das Auto stehen lassen.",
          "Das sehe ich anders. Irgendjemand muss das ja bezahlen – am Ende wären es die Steuerzahler.",
          "Da hast du recht, aber dafür würden wir bei Straßen, Parkplätzen und Umweltschäden sparen.",
          "Mag sein. Trotzdem bringt ein kostenloses Ticket wenig, wenn auf dem Land nur zweimal am Tag ein Bus fährt.",
          "Das stimmt. Vielleicht sollte man zuerst das Angebot verbessern und die Preise schrittweise senken.",
          "Ja, auf diesen Kompromiss können wir uns einigen.",
        ],
        phrases: [
          ["Ich bin klar dafür, dass …", "Estoy claramente a favor de que …"],
          ["Das sehe ich anders.", "Yo lo veo de otra manera."],
          ["Da hast du recht, aber …", "Ahí tienes razón, pero …"],
          ["Mag sein. Trotzdem …", "Puede ser. Aun así …"],
          ["Darauf können wir uns einigen.", "En eso podemos ponernos de acuerdo."],
        ],
        check: [
          "He dado al menos dos argumentos con ejemplos.",
          "He reaccionado a los argumentos contrarios (sin limitarme a repetir los míos).",
          "He usado fórmulas para estar de acuerdo, discrepar y matizar.",
          "Hemos llegado a un acuerdo o a una conclusión.",
        ],
      },
    },
  ],
};

// Simulacro B2 · modelo 2 (contenido original).
import { mc, pick, gap, open } from "./kit.js";

export const B2_2 = {
  level: "B2",
  set: 2,
  title: "Simulacro B2 · Modelo 2",
  intro: "Un artículo de divulgación, cuatro opiniones, un pódcast, una carta de solicitud, huecos abiertos, un correo formal y una presentación con preguntas.",
  parts: [
    {
      id: "b2m2-lesen-1", kind: "lesen", label: "Lesen · Teil 1", title: "Un artículo de divulgación", min: 18,
      instr: "Lee el artículo y elige la respuesta correcta.",
      text: {
        title: "Warum wir Dinge auf morgen verschieben",
        paras: [
          "Die Steuererklärung, der Anruf beim Amt, das Kapitel für die Hausarbeit: Fast jeder kennt Aufgaben, die er immer wieder aufschiebt. Lange galt dieses Verhalten schlicht als Faulheit oder als Problem der Zeitplanung. Die psychologische Forschung zeichnet inzwischen ein anderes Bild.",
          "Demnach ist das Aufschieben vor allem eine Strategie, um unangenehme Gefühle zu vermeiden. Wer eine Aufgabe als langweilig, schwierig oder bedrohlich empfindet, verschafft sich durch das Verschieben kurzfristig Erleichterung. Das Problem: Die Aufgabe verschwindet nicht, und mit dem wachsenden Zeitdruck nehmen auch Stress und Schuldgefühle zu.",
          "Auffällig ist, dass gerade Menschen mit hohen Ansprüchen an sich selbst betroffen sind. Wer fürchtet, eine Arbeit nicht perfekt zu erledigen, fängt lieber gar nicht erst an. Ratschläge wie „Reiß dich zusammen“ helfen deshalb wenig – sie verstärken eher den Druck.",
          "Erfolgversprechender sind kleine Schritte. Statt sich vorzunehmen, „die Hausarbeit zu schreiben“, empfehlen Fachleute, sich ein konkretes, überschaubares Ziel zu setzen, etwa: „Ich lese heute zwanzig Minuten lang einen Artikel.“ Hilfreich kann es auch sein, sich selbst gegenüber nachsichtig zu sein. Studien deuten darauf hin, dass Studierende, die sich ein Aufschieben verziehen, beim nächsten Mal seltener aufschoben.",
          "Ganz verschwinden wird das Phänomen wohl nie. Wer jedoch versteht, welche Gefühle dahinterstecken, kann lernen, besser damit umzugehen.",
        ],
      },
      items: [
        mc("Wie wird das Aufschieben heute in der Forschung erklärt?", ["als Versuch, unangenehme Gefühle zu vermeiden", "als Folge von Faulheit", "als Problem schlechter Zeitplanung"], "Es una estrategia para evitar emociones desagradables, no simple pereza."),
        mc("Was passiert laut Text auf längere Sicht?", ["Stress und Schuldgefühle wachsen.", "Die Aufgabe wird unwichtiger.", "Man arbeitet unter Druck besser."], "La tarea no desaparece y aumentan el estrés y la culpa."),
        mc("Welche Menschen schieben besonders oft auf?", ["Menschen, die sehr hohe Ansprüche an sich haben", "Menschen mit wenig Arbeit", "Menschen, die ungern allein arbeiten"], "Quien teme no hacerlo perfecto prefiere no empezar."),
        mc("Was empfehlen Fachleute?", ["sich kleine, konkrete Ziele zu setzen", "sich mehr unter Druck zu setzen", "schwierige Aufgaben zuerst zu erledigen"], "Metas pequeñas y concretas: «zwanzig Minuten lesen»."),
        mc("Was zeigte sich bei Studierenden, die sich selbst verziehen?", ["Sie schoben später seltener auf.", "Sie bekamen bessere Noten.", "Sie arbeiteten langsamer."], "Perdonarse hizo que la vez siguiente aplazaran menos."),
      ],
    },
    {
      id: "b2m2-lesen-2", kind: "lesen", label: "Lesen · Teil 2", title: "Opiniones", min: 12,
      instr: "Cuatro personas opinan sobre el tema «¿Comida rápida o cocinar en casa?». ¿Quién (A–D) dice cada cosa? <b>Una persona puede elegirse varias veces.</b>",
      texts: [
        { label: "A", title: "Selin, Krankenpflegerin", paras: ["Ich arbeite im Schichtdienst und komme oft erst um elf nach Hause. Da koche ich nicht mehr. Am Wochenende bereite ich deshalb mehrere Portionen vor und friere sie ein – so esse ich trotzdem selten Fertiggerichte."] },
        { label: "B", title: "Jakob, Student", paras: ["Ehrlich gesagt koche ich fast nie. In der Mensa bekomme ich für vier Euro ein warmes Essen, das ist billiger, als selbst einzukaufen. Und abends treffe ich mich lieber mit Freunden, als in der Küche zu stehen."] },
        { label: "C", title: "Brigitte, Rentnerin", paras: ["Kochen ist für mich keine Pflicht, sondern Entspannung. Ich kaufe auf dem Wochenmarkt bei Bauern aus der Region ein und weiß dann genau, was auf meinem Teller landet. Fertigprodukte enthalten mir zu viele Zusatzstoffe."] },
        { label: "D", title: "Murat, Koch", paras: ["Viele glauben, gutes Essen brauche viel Zeit. Dabei kann man in zwanzig Minuten ein frisches Gericht zubereiten. Das Problem ist eher, dass viele Menschen es nie gelernt haben. Kochen sollte deshalb ein Schulfach sein."] },
      ],
      items: [
        pick("Wer kocht im Voraus, um unter der Woche Zeit zu sparen?", "A", "Selin cocina varias raciones el fin de semana y las congela."),
        pick("Wer nennt vor allem finanzielle Gründe?", "B", "En el comedor universitario come por cuatro euros: más barato que comprar."),
        pick("Wer achtet besonders auf die Herkunft der Lebensmittel?", "C", "Compra a agricultores de la región en el mercado."),
        pick("Wer meint, Kochen müsse nicht lange dauern?", "D", "«In zwanzig Minuten ein frisches Gericht»."),
        pick("Wer sieht eine Aufgabe für die Schulen?", "D", "Propone que cocinar sea una asignatura."),
        pick("Wer verbringt die Abende lieber mit anderen?", "B", "Prefiere quedar con amigos a estar en la cocina."),
      ],
    },
    {
      id: "b2m2-hoeren", kind: "hoeren", label: "Hören", title: "Un pódcast", min: 15, plays: 2,
      instr: "Escucha el pódcast y responde a las preguntas. Puedes leerlas antes de escuchar.",
      clips: [
        { title: "Leben ohne festen Wohnsitz", lines: [
            { s: "Moderator", de: "Willkommen zu einer neuen Folge. Mein Gast heute ist Lea Brandner. Sie arbeitet als Grafikdesignerin – und das seit drei Jahren von unterwegs. Lea, wie hat das angefangen?" },
            { s: "Lea", de: "Mit einer Kündigung, ehrlich gesagt. Meine Agentur hat geschlossen, und ich hatte plötzlich nur noch zwei Kunden. Ich dachte: Wenn ich sowieso nur am Laptop arbeite, warum dann nicht in Lissabon statt in Leipzig?" },
            { s: "Moderator", de: "Klingt nach Dauerurlaub." },
            { s: "Lea", de: "Das ist das größte Missverständnis. Ich arbeite genauso viel wie früher, manchmal mehr. Der Unterschied ist nur, dass ich nach Feierabend am Meer spazieren gehen kann." },
            { s: "Moderator", de: "Was ist die größte Herausforderung?" },
            { s: "Lea", de: "Die Bürokratie. Krankenversicherung, Steuern, Meldeadresse – das ist kompliziert, wenn man nirgends richtig wohnt. Am Anfang habe ich da viele Fehler gemacht. Inzwischen lasse ich mich von einer Steuerberaterin beraten." },
            { s: "Moderator", de: "Und sozial? Fühlt man sich nicht einsam?" },
            { s: "Lea", de: "Doch, manchmal schon. Freundschaften entstehen schnell, enden aber auch schnell, weil alle weiterziehen. Deshalb bleibe ich inzwischen länger an einem Ort, meistens drei Monate." },
            { s: "Moderator", de: "Würdest du es weiterempfehlen?" },
            { s: "Lea", de: "Nur, wenn man sehr selbstständig ist und mit Unsicherheit umgehen kann. Für mich ist es nicht für immer. In ein, zwei Jahren möchte ich wieder eine feste Basis haben – wahrscheinlich in Portugal." },
          ],
          items: [
            mc("Wie kam Lea zu ihrem Lebensstil?", ["Ihre Firma hat geschlossen.", "Sie hat eine Reise gewonnen.", "Ihr Chef hat es vorgeschlagen."], "Su agencia cerró y se quedó con dos clientes."),
            mc("Was sagt Lea über ihre Arbeitszeit?", ["Sie arbeitet so viel wie früher oder mehr.", "Sie arbeitet nur noch halbtags.", "Sie macht oft wochenlang Urlaub."], "«Das größte Missverständnis»: trabaja igual o más."),
            mc("Was findet sie am schwierigsten?", ["die Bürokratie", "das Internet", "die Sprache"], "Seguro médico, impuestos y domicilio."),
            mc("Wie löst sie dieses Problem heute?", ["Sie lässt sich professionell beraten.", "Sie ignoriert es.", "Ihr Vater hilft ihr."], "Tiene una asesora fiscal."),
            mc("Warum bleibt sie inzwischen länger an einem Ort?", ["um stabilere Freundschaften zu haben", "weil Reisen zu teuer ist", "weil ihre Kunden es verlangen"], "Las amistades acaban pronto porque todos se marchan."),
            mc("Welche Pläne hat sie?", ["Sie möchte sich bald wieder fest niederlassen.", "Sie will für immer reisen.", "Sie kehrt nach Leipzig zurück."], "En uno o dos años quiere una base fija, probablemente en Portugal."),
          ] },
      ],
    },
    {
      id: "b2m2-sprach-1", kind: "sprach", label: "Sprachbausteine · Teil 1", title: "Una carta de solicitud", min: 10,
      instr: "Elige la palabra correcta para cada hueco.",
      cloze: {
        paras: [
          "Sehr geehrte Frau Dr. Engel,",
          "mit großem Interesse habe ich Ihre Ausschreibung {{1}} ein Praktikum in der Redaktion gelesen. Derzeit studiere ich Medienwissenschaft im fünften Semester und möchte meine theoretischen Kenntnisse gern in der Praxis {{2}}.",
          "Erste Erfahrungen im Journalismus habe ich bereits bei unserer Studierendenzeitung gesammelt, {{3}} ich seit zwei Jahren Artikel über lokale Kultur schreibe. Dabei habe ich gelernt, auch unter Zeitdruck sorgfältig {{4}} arbeiten.",
          "{{5}} meines Studiums habe ich zudem ein Auslandssemester in Wien verbracht. Über eine Einladung zu einem persönlichen Gespräch {{6}} ich mich sehr freuen.",
          "Mit freundlichen Grüßen, Jonas Pereira",
        ],
        gaps: [
          gap("b2m2-1", ["für", "über", "von"], "<i>eine Ausschreibung für</i> + acusativo (anuncio para un puesto)."),
          gap("b2m2-2", ["anwenden", "verwenden", "benutzen"], "Colocación: <i>Kenntnisse anwenden</i> = aplicar conocimientos."),
          gap("b2m2-3", ["für die", "bei der", "in die"], "<i>für eine Zeitung schreiben</i> → relativo: <i>für die ich … schreibe</i>."),
          gap("b2m2-4", ["zu", "um", "—"], "<i>lernen, … zu arbeiten</i>: infinitivo con <i>zu</i>."),
          gap("b2m2-5", ["Während", "Wegen", "Trotz"], "Simultaneidad + genitivo: <i>während meines Studiums</i>."),
          gap("b2m2-6", ["würde", "werde", "wäre"], "Cortesía: <i>würde ich mich sehr freuen</i>."),
        ],
      },
    },
    {
      id: "b2m2-sprach-2", kind: "sprach", label: "Sprachbausteine · Teil 2", title: "Huecos abiertos", min: 8,
      instr: "Escribe <b>una sola palabra</b> en cada hueco.",
      cloze: {
        paras: [
          "Ehrenamtliches Engagement ist in Deutschland weit verbreitet: Fast vierzig Prozent der Bevölkerung setzen {{1}} in ihrer Freizeit für andere ein. Besonders beliebt sind Sport- und Kulturvereine, {{2}} auch soziale Projekte gewinnen an Bedeutung.",
          "Viele Vereine klagen allerdings darüber, {{3}} es immer schwieriger wird, Menschen für feste Ämter zu gewinnen. Junge Leute engagieren sich {{4}} lieber in zeitlich begrenzten Projekten. Experten raten {{5}}, Aufgaben flexibler zu gestalten. Nur dann, so ihre Einschätzung, {{6}} sich auch in Zukunft genug Freiwillige finden.",
        ],
        gaps: [
          open("sich", "<i>sich für jemanden einsetzen</i>: verbo reflexivo."),
          open(["aber", "doch"], "Contraste entre dos principales: <i>aber</i> (sin cambio de orden)."),
          open("dass", "<i>darüber klagen, dass …</i>: el correlato <i>darüber</i> anuncia una oración con <i>dass</i>."),
          open(["eher", "lieber", "häufiger", "oft", "meist", "meistens"], "Adverbio de preferencia o frecuencia: <i>eher in Projekten</i>."),
          open(["daher", "deshalb", "deswegen", "darum", "dazu"], "Conector consecutivo (<i>daher</i>) o correlato de <i>raten zu</i> (<i>dazu</i>)."),
          open(["werden", "würden", "ließen", "können", "könnten"], "Futuro/pronóstico en inversión: <i>Nur dann werden sich … finden</i>."),
        ],
      },
    },
    {
      id: "b2m2-schreiben", kind: "schreiben", label: "Schreiben", title: "Un correo formal", min: 30,
      instr: "Escribe unas <b>150 palabras</b>. Trata los cuatro puntos en un registro formal.",
      task: {
        situation: "Hiciste un curso de fin de semana de fotografía que no correspondía a lo anunciado. Escribes a la organización.",
        prompt: "Sie haben an einem Fotografie-Wochenendkurs teilgenommen, der nicht der Beschreibung entsprach. Schreiben Sie eine E-Mail an den Veranstalter.",
        points: ["Beschreiben Sie, was angekündigt war.", "Erklären Sie, was tatsächlich passiert ist.", "Sagen Sie, warum Sie enttäuscht sind.", "Formulieren Sie eine Forderung."],
        words: 150,
        model: [
          "Sehr geehrte Damen und Herren,",
          "vom 12. bis 13. Oktober habe ich an Ihrem Kurs „Landschaftsfotografie für Fortgeschrittene“ teilgenommen. Laut Ihrer Beschreibung sollte der Kurs überwiegend im Freien stattfinden, und die Gruppe sollte aus höchstens acht Personen bestehen.",
          "Tatsächlich verbrachten wir den Großteil der Zeit in einem Seminarraum, wo uns Grundlagen erklärt wurden, die für Fortgeschrittene längst bekannt sind. Zudem waren wir fünfzehn Teilnehmende, sodass der Kursleiter kaum Zeit für individuelle Rückmeldungen hatte.",
          "Ich bin sehr enttäuscht, da ich mir den Kurs gezielt ausgesucht und dafür 280 Euro bezahlt habe. Von dem versprochenen Praxisbezug war leider wenig zu spüren.",
          "Ich bitte Sie daher, mir mindestens die Hälfte der Kursgebühr zu erstatten. Alternativ wäre ich auch mit einem kostenlosen Platz in einem anderen Kurs einverstanden. Ich erwarte Ihre Antwort bis Ende des Monats.",
          "Mit freundlichen Grüßen, Inés Vidal",
        ],
        phrases: [
          ["Laut Ihrer Beschreibung sollte …", "Según su descripción, debía …"],
          ["Tatsächlich …", "En realidad …"],
          ["Ich bin sehr enttäuscht, da …", "Estoy muy decepcionado/a, ya que …"],
          ["Ich bitte Sie daher, …", "Por eso les ruego que …"],
          ["Ich erwarte Ihre Antwort bis …", "Espero su respuesta antes de …"],
        ],
        check: [
          "Hay saludo y despedida formales y uso <i>Sie</i> en todo el texto.",
          "Comparo lo anunciado (<i>sollte</i>) con lo que pasó (<i>tatsächlich</i>).",
          "Hago una petición concreta y razonable con un plazo.",
          "Uso conectores (<i>zudem, sodass, da, daher, alternativ</i>).",
          "Tiene unas 150 palabras y un tono firme pero cortés.",
        ],
      },
    },
    {
      id: "b2m2-sprechen", kind: "sprechen", label: "Sprechen", title: "Una presentación", min: 8,
      instr: "Presenta el tema unos tres minutos y responde después a las preguntas. Si practicas solo, lee las preguntas del modelo y contéstalas en voz alta.",
      task: {
        situation: "Presenta el tema: «¿Deberían los colegios renunciar a los deberes?».",
        prompt: "Halten Sie eine Präsentation: „Sollten Schulen auf Hausaufgaben verzichten?“",
        points: ["Stellen Sie das Thema und Ihre Gliederung vor.", "Erläutern Sie Argumente dafür und dagegen.", "Vergleichen Sie mit Ihrem Heimatland.", "Formulieren Sie Ihre Meinung.", "Beantworten Sie Fragen der Zuhörer."],
        prep: 90, speak: 240,
        model: [
          "Ich spreche heute über die Frage, ob Schulen auf Hausaufgaben verzichten sollten. Zuerst stelle ich die wichtigsten Argumente vor, danach erzähle ich, wie es in meinem Heimatland ist, und zum Schluss sage ich meine Meinung.",
          "Für Hausaufgaben spricht, dass Kinder den Stoff wiederholen und lernen, selbstständig zu arbeiten. Dagegen spricht, dass nicht alle Kinder zu Hause Hilfe bekommen. So verstärken Hausaufgaben die Unterschiede zwischen Familien.",
          "In Spanien bekommen Schüler oft sehr viele Hausaufgaben, und es gab sogar Proteste von Eltern, die mehr Freizeit für ihre Kinder fordern.",
          "Ich persönlich bin nicht für ein komplettes Verbot. Kurze Übungen sind sinnvoll, aber längere Aufgaben sollten in der Schule erledigt werden, wo Lehrkräfte helfen können.",
          "Frage: „Und was ist mit Vokabeln lernen?“ – Antwort: „Das ist ein gutes Beispiel für eine kurze Übung, die man gut zu Hause machen kann.“",
        ],
        phrases: [
          ["Ich spreche heute über …", "Hoy hablo de …"],
          ["Zuerst …, danach …, zum Schluss …", "Primero …, después …, por último …"],
          ["Für … spricht, dass …", "A favor de … está que …"],
          ["Dagegen spricht, dass …", "En contra está que …"],
          ["Das ist eine gute Frage.", "Es una buena pregunta."],
        ],
        check: [
          "He anunciado la estructura al principio.",
          "He presentado argumentos a favor y en contra.",
          "He comparado con mi país.",
          "He dado mi opinión matizada.",
          "He respondido a una pregunta con un ejemplo.",
        ],
      },
    },
  ],
};

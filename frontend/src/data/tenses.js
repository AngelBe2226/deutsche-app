// Tiempos verbales: mapa de los 6 tiempos del indicativo y las comparaciones
// que más dudas dan al hispanohablante. Contenido original.
// Formato de cada tema: { id, title, level, lesson: [piezas de Lesson], quiz: [...] }
const B = '<span class="blank">___</span>';
const q = (id, question, options, correctIndex, explain) => ({ id, question, options, correctIndex, explain });

// Mini líneas del tiempo (pasado -100 … ahora 0 … futuro 100)
const T = {
  praesens: { points: [{ at: 0 }], spans: [{ from: -40, to: 60, dashed: true }] },
  perfekt: { points: [{ at: -45 }] },
  praeteritum: { spans: [{ from: -85, to: -25 }] },
  plusquam: { points: [{ at: -80 }, { at: -40 }] },
  futur1: { points: [{ at: 55 }] },
  futur2: { points: [{ at: 35 }, { at: 75 }] },
};

export const TENSES = {
  tag: "mapa",
  intro:
    "El alemán tiene <b>seis tiempos</b> en indicativo, menos que el español, y los reparte de otra manera: no elige por aspecto (acabado o en curso), sino por <b>registro</b> (hablado o escrito) y por <b>orden</b> (antes o después de otro hecho). Aquí tienes el mapa y las comparaciones que más dudas dan.",
  topics: [
    {
      id: "tn-map",
      title: "Mapa de los 6 tiempos",
      level: "A1–B2",
      lesson: [
        { def: "Tres tiempos son <b>simples</b> (una sola forma: <i>ich mache, ich machte</i>) y tres son <b>compuestos</b> (auxiliar + participio o infinitivo: <i>ich habe gemacht, ich werde machen</i>). En los compuestos, la segunda parte va <b>al final</b> de la frase." },
        { table: { caption: "Los seis tiempos con «machen» y «fahren»", head: ["tiempo", "forma", "machen", "fahren"], rowHeads: true, rows: [
          ["Präsens", "verbo conjugado", "ich mache", "ich fahre"],
          ["Perfekt", "haben/sein + Partizip II", "ich habe gemacht", "ich bin gefahren"],
          ["Präteritum", "forma propia (-te / vocal nueva)", "ich machte", "ich fuhr"],
          ["Plusquamperfekt", "hatte/war + Partizip II", "ich hatte gemacht", "ich war gefahren"],
          ["Futur I", "werden + infinitivo", "ich werde machen", "ich werde fahren"],
          ["Futur II", "werden + Partizip II + haben/sein", "ich werde gemacht haben", "ich werde gefahren sein"],
        ] } },
        { tip: { kind: "info", title: "cómo leer los dibujos", html: "● = un hecho en un momento · barra = algo que dura · línea discontinua = alcance posible. La raya roja es <b>ahora</b>." } },
        { h: "Presente y pasado" },
        { cards: [
          { title: "Präsens", sub: "ahora, hábitos y futuro con fecha", timeline: T.praesens, ex: "Ich arbeite heute bis sechs." },
          { title: "Perfekt", sub: "pasado al hablar", timeline: T.perfekt, ex: "Ich habe gestern lange gearbeitet." },
          { title: "Präteritum", sub: "pasado al escribir; war, hatte, modales", timeline: T.praeteritum, ex: "Früher arbeitete er in Hamburg." },
          { title: "Plusquamperfekt", sub: "antes de otro pasado", timeline: T.plusquam, ex: "Ich hatte schon gegessen, als sie kam." },
        ] },
        { h: "Futuro" },
        { cards: [
          { title: "Futur I", sub: "promesa, suposición", timeline: T.futur1, ex: "Ich werde dich morgen anrufen." },
          { title: "Futur II", sub: "acabado antes de un futuro", timeline: T.futur2, ex: "Bis Freitag werde ich alles erledigt haben." },
        ] },
        { tip: { kind: "ojo", html: "El español tiene indefinido e imperfecto («comí / comía»); el alemán no distingue así. <i>Ich habe gegessen</i> sirve para «he comido» y «comí»; y «comía» (hábito) suele ser <i>Ich habe immer … gegessen</i> o <i>Früher aß ich …</i>." } },
        { compare: [{ idx: "10.1", label: "Präsens" }, { idx: "10.2", label: "Perfekt" }, { idx: "10.3", label: "Präteritum" }, { idx: "10.5", label: "Futur I y II" }] },
      ],
      quiz: [
        q("tn-map-1", `Gestern ${B} ich lange im Büro geblieben.`, ["bin", "habe", "war"], 0, "<i>bleiben</i> forma el Perfekt con <b>sein</b>: <i>ich bin geblieben</i>."),
        q("tn-map-2", `Als wir ankamen, ${B} der Film schon begonnen.`, ["hatte", "hat", "wird"], 0, "Algo anterior a otro pasado (<i>als wir ankamen</i>) → Plusquamperfekt: <i>hatte begonnen</i>."),
        q("tn-map-3", `Morgen ${B} ich nach Wien.`, ["fahre", "fuhr", "bin gefahren"], 0, "Con una expresión de futuro basta el <b>Präsens</b>: <i>Morgen fahre ich</i>."),
        q("tn-map-4", `Es war einmal ein Müller, der drei Söhne ${B}.`, ["hatte", "hat gehabt", "hätte"], 0, "Un cuento se narra en <b>Präteritum</b>: <i>hatte</i>."),
        q("tn-map-5", `Bis Juni ${B} ich die Prüfung bestanden haben.`, ["werde", "habe", "wurde"], 0, "Futur II: <i>werden</i> + participio + <i>haben</i>: <i>werde … bestanden haben</i>."),
        q("tn-map-6", `Ich lerne ${B} drei Jahren Deutsch.`, ["seit", "vor", "für"], 0, "Algo que empezó y sigue → <b>Präsens + seit</b>: «llevo tres años aprendiendo»."),
      ],
    },
    {
      id: "tn-perf-praet",
      title: "Perfekt o Präteritum",
      level: "A2–B1",
      lesson: [
        { def: "Los dos cuentan el pasado y significan lo mismo. La diferencia es de <b>registro</b>: el <b>Perfekt</b> es el pasado de la conversación; el <b>Präteritum</b>, el de los textos escritos (noticias, novelas, informes). Excepción: <i>sein, haben</i>, los modales y unos pocos verbos se usan en Präteritum también al hablar." },
        { scene: { title: "El mismo fin de semana, dos veces", lines: [
          { de: "Am Samstag sind wir nach Bremen gefahren und haben den Dom besucht.", es: "(Hablando) El sábado fuimos a Bremen y visitamos la catedral." },
          { de: "Am Samstag fuhren wir nach Bremen und besuchten den Dom.", es: "(En un diario o un relato) El sábado fuimos a Bremen y visitamos la catedral." },
          { de: "Leider war das Wetter schlecht, und wir hatten keinen Schirm.", es: "Por desgracia hizo mal tiempo y no teníamos paraguas." },
        ] } },
        { table: { head: ["", "al hablar", "al escribir"], rowHeads: true, rows: [
          ["verbos normales", "<b>Perfekt</b>: ich habe gekauft", "<b>Präteritum</b>: ich kaufte"],
          ["sein, haben", "<b>Präteritum</b>: ich war, ich hatte", "Präteritum"],
          ["modales", "<b>Präteritum</b>: ich musste, ich konnte", "Präteritum"],
          ["es gibt, wissen, denken", "a menudo Präteritum: es gab, ich wusste", "Präteritum"],
        ] } },
        { signals: { title: "Präteritum también al hablar", words: ["war", "hatte", "musste", "konnte", "wollte", "durfte", "gab", "wusste", "dachte"] } },
        { tip: { kind: "info", html: "En el sur (Baviera, Austria, Suiza) el Präteritum casi no se usa al hablar; en el norte se oye algo más. Si dudas al hablar, <b>Perfekt</b> nunca suena mal… salvo con <i>sein</i> y <i>haben</i>." } },
        { tip: { kind: "ojo", html: "<i>Ich bin gewesen</i> e <i>ich habe gehabt</i> son correctos pero pesados: al hablar se prefiere <i>Ich <b>war</b> in Berlin</i>, <i>Ich <b>hatte</b> Glück</i>." } },
        { compare: [{ idx: "10.2", label: "Perfekt" }, { idx: "10.3", label: "Präteritum" }] },
      ],
      quiz: [
        q("tn-pp-1", `(Hablando) Letztes Jahr ${B} ich in Portugal.`, ["war", "bin gewesen", "werde sein"], 0, "Con <i>sein</i> se prefiere el Präteritum también al hablar: <i>ich war</i>."),
        q("tn-pp-2", `(Hablando) Was ${B} du gestern gemacht?`, ["hast", "machtest", "hattest"], 0, "Pregunta en conversación con un verbo normal → Perfekt: <i>Was hast du gemacht?</i>"),
        q("tn-pp-3", `(En una noticia) Die Polizei ${B} den Täter am Abend.`, ["fasste", "hat gefasst", "fasst"], 0, "Texto periodístico → Präteritum: <i>fasste</i>."),
        q("tn-pp-4", `(Hablando) Ich ${B} leider nicht kommen.`, ["konnte", "habe gekonnt", "kann gekommen"], 0, "Los modales van en Präteritum al hablar: <i>ich konnte nicht kommen</i>."),
        q("tn-pp-5", `(Hablando) Wir ${B} keine Zeit.`, ["hatten", "haben gehabt", "hätten"], 0, "<i>haben</i> → <i>hatten</i> es lo natural al hablar."),
        q("tn-pp-6", `(En un cuento) Der Wolf ${B} an die Tür.`, ["klopfte", "hat geklopft", "klopft"], 0, "Narración escrita → Präteritum."),
      ],
    },
    {
      id: "tn-futur",
      title: "Präsens con valor de futuro o Futur I",
      level: "A2–B2",
      lesson: [
        { def: "Para el futuro normal, el alemán usa casi siempre el <b>Präsens</b> con una expresión de tiempo (<i>morgen, nächste Woche</i>). El <b>Futur I</b> (<i>werden</i> + infinitivo) se reserva para <b>promesas</b>, <b>predicciones</b> sin fecha y, sobre todo, <b>suposiciones</b> sobre el presente." },
        { scene: { title: "Planes y suposiciones", lines: [
          { de: "Nächsten Montag fange ich einen neuen Job an.", es: "El lunes que viene empiezo un trabajo nuevo." },
          { de: "Keine Sorge, ich werde pünktlich sein.", es: "Tranquila, seré puntual." },
          { de: "Wo ist Paul? – Er wird noch im Stau stehen.", es: "¿Dónde está Paul? – Estará todavía en el atasco." },
          { de: "Es wird morgen schneien, sagt der Wetterbericht.", es: "Mañana nevará, dice el parte meteorológico." },
        ] } },
        { table: { head: ["intención", "forma", "ejemplo"], rows: [
          ["plan con fecha", "<b>Präsens</b> + tiempo", "Am Freitag fliege ich nach Rom."],
          ["promesa, decisión firme", "<b>Futur I</b>", "Ich werde dir helfen, versprochen."],
          ["predicción", "<b>Futur I</b> (o Präsens)", "Das wird teuer."],
          ["suposición sobre ahora", "<b>Futur I</b> + wohl", "Sie wird wohl schon schlafen."],
        ] } },
        { signals: { title: "Señales", words: ["morgen", "nächste Woche", "bald", "später", "wohl", "bestimmt", "sicher", "versprochen"] } },
        { tip: { kind: "ojo", html: "No uses <i>werden</i> en cada frase de futuro: <i>Morgen werde ich ins Kino gehen</i> es correcto pero suena enfático o escolar. Lo natural: <i>Morgen <b>gehe</b> ich ins Kino</i>." } },
        { compare: [{ idx: "10.1", label: "Präsens" }, { idx: "10.5", label: "Futur I y II" }, { idx: "25.7", label: "Modales de suposición" }] },
      ],
      quiz: [
        q("tn-fu-1", `Lo natural: «Mañana visito a mi abuela». → Morgen ${B} ich meine Oma.`, ["besuche", "werde besuchen", "besuchte"], 0, "Plan con fecha → Präsens: <i>Morgen besuche ich …</i>."),
        q("tn-fu-2", `Suposición: «Estará cansado». → Er ${B} müde sein.`, ["wird", "ist", "war"], 0, "Suposición sobre el presente → Futur I: <i>Er wird (wohl) müde sein</i>."),
        q("tn-fu-3", `Promesa: «Te llamaré, seguro». → Ich ${B} dich bestimmt anrufen.`, ["werde", "habe", "würde"], 0, "Promesa → <i>werde</i> + infinitivo."),
        q("tn-fu-4", `Es ist schon zehn. Die Kinder ${B} wohl schon schlafen.`, ["werden", "wurden", "sind"], 0, "<i>wohl</i> + Futur I = suposición: «ya estarán durmiendo»."),
        q("tn-fu-5", `Nächstes Jahr ${B} wir nach Kanada um.`, ["ziehen", "zogen", "sind gezogen"], 0, "Plan con fecha → Präsens, con el prefijo al final: <i>Nächstes Jahr ziehen wir nach Kanada um</i>."),
      ],
    },
    {
      id: "tn-haben-sein",
      title: "haben o sein en el Perfekt",
      level: "A2–B1",
      lesson: [
        { def: "La mayoría de verbos forman el Perfekt con <b>haben</b>. Llevan <b>sein</b> los verbos <b>sin objeto en Acusativo</b> que expresan <b>movimiento de un lugar a otro</b> o <b>cambio de estado</b>, además de <i>sein, bleiben, werden, passieren</i>." },
        { scene: { title: "Una mañana", lines: [
          { de: "Ich bin um sieben aufgewacht und sofort aufgestanden.", es: "Me desperté a las siete y me levanté enseguida." },
          { de: "Dann habe ich geduscht und gefrühstückt.", es: "Luego me duché y desayuné." },
          { de: "Ich bin zur Arbeit gelaufen, weil der Bus nicht gekommen ist.", es: "Fui andando al trabajo porque el autobús no vino." },
          { de: "Im Büro ist dann etwas Lustiges passiert.", es: "En la oficina pasó luego algo divertido." },
        ] } },
        { table: { head: ["llevan sein", "ejemplos"], rows: [
          ["movimiento (de A a B)", "gehen, fahren, fliegen, kommen, laufen, reisen, fallen"],
          ["cambio de estado", "aufwachen, einschlafen, sterben, wachsen, werden"],
          ["excepciones fijas", "sein, bleiben, passieren, geschehen, gelingen"],
        ], rowHeads: false } },
        { table: { caption: "El mismo verbo con haben o sein", head: ["", "sein (movimiento)", "haben (con objeto)"], rowHeads: true, rows: [
          ["fahren", "Ich <b>bin</b> nach Köln gefahren.", "Ich <b>habe</b> das Auto gefahren."],
          ["fliegen", "Wir <b>sind</b> nach Rom geflogen.", "Die Pilotin <b>hat</b> den Airbus geflogen."],
        ] } },
        { signals: { title: "Pistas de sein", words: ["nach …", "zu …", "in die …", "auf-", "ein-", "weg-", "los-"] } },
        { tip: { kind: "ojo", html: "Los reflexivos van <b>siempre</b> con <i>haben</i>, aunque haya movimiento: <i>Ich <b>habe</b> mich hingesetzt</i>. Y en el sur de Alemania, Austria y Suiza <i>stehen, sitzen, liegen</i> llevan <i>sein</i> (<i>ich bin gesessen</i>); en el norte, <i>haben</i>. Las dos son correctas." } },
        { compare: [{ idx: "10.2", label: "Perfekt" }, { idx: "19.5", label: "Verbos y su auxiliar" }] },
      ],
      quiz: [
        q("tn-hs-1", `Wir ${B} gestern ins Kino gegangen.`, ["sind", "haben", "werden"], 0, "<i>gehen</i> = movimiento → <b>sein</b>."),
        q("tn-hs-2", `Ich ${B} die ganze Nacht geschlafen.`, ["habe", "bin", "war"], 0, "<i>schlafen</i> no es movimiento ni cambio → <b>haben</b>."),
        q("tn-hs-3", `Das Kind ${B} sofort eingeschlafen.`, ["ist", "hat", "wird"], 0, "<i>einschlafen</i> = cambio de estado → <b>sein</b>."),
        q("tn-hs-4", `Was ${B} passiert?`, ["ist", "hat", "wurde"], 0, "<i>passieren</i> va siempre con <b>sein</b>."),
        q("tn-hs-5", `Ich ${B} mich sehr über das Geschenk gefreut.`, ["habe", "bin", "war"], 0, "Los reflexivos van con <b>haben</b>."),
        q("tn-hs-6", `Sie ${B} den neuen Wagen selbst nach Hause gefahren.`, ["hat", "ist", "wird"], 0, "Con objeto en Acusativo (<i>den Wagen</i>) → <b>haben</b>."),
      ],
    },
    {
      id: "tn-konj2",
      title: "Konjunktiv II: presente y pasado",
      level: "B1–B2",
      lesson: [
        { def: "El Konjunktiv II tiene dos tiempos. <b>Presente</b> (lo irreal de ahora o del futuro): <i>würde</i> + infinitivo o formas propias (<i>wäre, hätte, könnte</i>). <b>Pasado</b> (lo que no pasó): <i>hätte/wäre</i> + Partizip II." },
        { timeline: { caption: "Irreal en presente y en pasado", points: [{ at: -50, label: "hätte gemacht" }, { at: 30, label: "würde machen" }], spans: [] } },
        { table: { head: ["", "presente / futuro", "pasado"], rowHeads: true, rows: [
          ["verbos normales", "Ich <b>würde</b> kommen.", "Ich <b>wäre</b> gekommen."],
          ["sein", "Ich <b>wäre</b> froh.", "Ich <b>wäre</b> froh <b>gewesen</b>."],
          ["haben", "Ich <b>hätte</b> Zeit.", "Ich <b>hätte</b> Zeit <b>gehabt</b>."],
          ["modales", "Ich <b>könnte</b> helfen.", "Ich <b>hätte</b> helfen <b>können</b>."],
        ] } },
        { uses: [
          { title: "Condición: wenn … , dann …", ex: ["Wenn ich Zeit hätte, würde ich kommen.", "Wenn ich Zeit gehabt hätte, wäre ich gekommen."], gloss: "Los dos lados en el mismo tiempo de Konjunktiv." },
          { title: "Deseo", ex: ["Wenn ich nur mehr schlafen könnte!", "Hätte ich das bloß früher gewusst!"] },
          { title: "Cortesía (solo presente)", ex: ["Könnten Sie mir helfen?", "Ich hätte gern einen Kaffee."] },
        ] },
        { tip: { kind: "ojo", html: "El español mezcla tiempos («si lo hubiera sabido, ahora estaría aquí»); el alemán también puede: <i>Wenn ich das gewusst <b>hätte</b>, <b>wäre</b> ich jetzt hier</i>. Pero nunca uses <i>würde</i> con <i>sein/haben</i> ni con modales en la parte del <i>wenn</i>." } },
        { compare: [{ idx: "13.3", label: "Konjunktiv II" }, { idx: "13.4", label: "Cortesía" }, { idx: "25.3", label: "Konjunktiv II pasado" }] },
      ],
      quiz: [
        q("tn-k2-1", `Wenn ich reich ${B}, würde ich ein Haus kaufen.`, ["wäre", "würde sein", "war"], 0, "Con <i>sein</i> se usa la forma propia: <i>wäre</i>."),
        q("tn-k2-2", `Wenn du gefragt hättest, ${B} ich dir geholfen.`, ["hätte", "würde", "habe"], 0, "Pasado irreal: <i>hätte</i> + participio (<i>geholfen</i>)."),
        q("tn-k2-3", `Wenn der Zug pünktlich gewesen wäre, ${B} wir nicht zu spät gekommen.`, ["wären", "hätten", "würden"], 0, "<i>kommen</i> forma el Perfekt con <i>sein</i> → <i>wären … gekommen</i>."),
        q("tn-k2-4", `Ich ${B} das gern machen, aber ich habe keine Zeit.`, ["würde", "wäre", "hätte"], 0, "Verbo normal en presente irreal → <i>würde</i> + infinitivo."),
        q("tn-k2-5", `Du hättest mich anrufen ${B}!`, ["können", "gekonnt", "konntest"], 0, "Modal en pasado irreal → doble infinitivo: <i>hättest anrufen können</i>."),
      ],
    },
    {
      id: "tn-passiv",
      title: "Pasiva de proceso o de estado",
      level: "B1–B2",
      lesson: [
        { def: "La <b>Vorgangspassiv</b> (<i>werden</i> + Partizip II) describe una <b>acción en curso</b>: alguien lo está haciendo. La <b>Zustandspassiv</b> (<i>sein</i> + Partizip II) describe el <b>resultado</b>: cómo está algo después." },
        { timeline: { caption: "La puerta: proceso y resultado", points: [{ at: -40, label: "wird geschlossen" }], spans: [{ from: -40, to: 90, label: "ist geschlossen" }] } },
        { scene: { title: "En el restaurante", lines: [
          { de: "Um elf Uhr wird das Restaurant geputzt.", es: "A las once se limpia el restaurante." },
          { de: "Um zwölf ist alles geputzt und die Tische sind gedeckt.", es: "A las doce todo está limpio y las mesas, puestas." },
          { de: "Dieser Tisch ist leider schon reserviert.", es: "Esta mesa, por desgracia, ya está reservada." },
          { de: "Er wurde gestern Abend reserviert.", es: "La reservaron ayer por la tarde." },
        ] } },
        { table: { head: ["", "proceso (werden)", "estado (sein)"], rowHeads: true, rows: [
          ["Präsens", "Die Tür <b>wird</b> geöffnet.", "Die Tür <b>ist</b> geöffnet."],
          ["Präteritum", "Die Tür <b>wurde</b> geöffnet.", "Die Tür <b>war</b> geöffnet."],
          ["Perfekt", "Die Tür <b>ist</b> geöffnet <b>worden</b>.", "(poco usado)"],
        ] } },
        { tip: { kind: "truco", html: "Pregúntate: ¿alguien lo está haciendo ahora mismo? → <i>wird</i>. ¿Describo cómo está? → <i>ist</i>. «La tienda <b>está</b> cerrada» = <i>Das Geschäft <b>ist</b> geschlossen</i>." } },
        { tip: { kind: "ojo", html: "<i>Die Tür ist geschlossen worden</i> (Perfekt de la pasiva de proceso: alguien la cerró) ≠ <i>Die Tür ist geschlossen</i> (está cerrada). El <i>worden</i> lo cambia todo." } },
        { compare: [{ idx: "13.1", label: "Vorgangspassiv" }, { idx: "13.2", label: "Pasado y estado" }, { idx: "25.2", label: "Alternativas a la pasiva" }] },
      ],
      quiz: [
        q("tn-pa-1", `«La tienda está cerrada los domingos.» → Das Geschäft ${B} sonntags geschlossen.`, ["ist", "wird", "wurde"], 0, "Estado → <i>sein</i>: <i>ist geschlossen</i>."),
        q("tn-pa-2", `«Ahora mismo están arreglando el coche.» → Das Auto ${B} gerade repariert.`, ["wird", "ist", "war"], 0, "Acción en curso → <i>werden</i>: <i>wird repariert</i>."),
        q("tn-pa-3", `Die Brücke ${B} 1890 gebaut.`, ["wurde", "war", "ist"], 0, "Proceso en el pasado → <i>wurde gebaut</i>."),
        q("tn-pa-4", `Mein Fahrrad ist gestohlen ${B}.`, ["worden", "geworden", "gewesen"], 0, "Perfekt de la pasiva: <i>ist gestohlen <b>worden</b></i>, sin <i>ge-</i>."),
        q("tn-pa-5", `Keine Sorge, der Tisch ${B} schon reserviert.`, ["ist", "wird", "wurde"], 0, "Se describe cómo está el resultado → <i>ist reserviert</i>."),
      ],
    },
  ],
};

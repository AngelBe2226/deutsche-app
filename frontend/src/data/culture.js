// Pragmática y cultura: cómo se dice lo que se dice en DE, AT y CH.
// Se pinta con GuidePanel. Contenido original.
const B = '<span class="blank">___</span>';
const q = (id, question, options, correctIndex, explain) => ({ id, question, options, correctIndex, explain });

export const CULTURE = {
  tag: "cultura",
  intro:
    "Saber gramática no basta: también hay que saber <b>cuándo tutear</b>, cómo pedir algo sin sonar brusco, de qué se habla en un ascensor o por qué en Viena te dicen <i>Grüß Gott</i> y en Zúrich <i>Grüezi</i>. Esta sección reúne las normas no escritas de Alemania, Austria y Suiza.",
  topics: [
    {
      id: "cu-duzen",
      title: "Tutear o no: du y Sie en la vida real",
      level: "A2",
      lesson: [
        { def: "En los países de habla alemana el <b>Sie</b> dura más que el «usted» en España. Pasar al <b>du</b> es un pequeño ritual: lo propone normalmente la persona <b>mayor</b> o de <b>rango superior</b>." },
        { scene: { title: "Ofrecer el du", lines: [
          { de: "Wir arbeiten jetzt schon so lange zusammen. Wollen wir uns nicht duzen?", es: "Llevamos tanto tiempo trabajando juntos. ¿Nos tuteamos?" },
          { de: "Gern! Ich bin Claudia.", es: "¡Encantada! Soy Claudia." },
          { de: "Freut mich, Claudia. Ich heiße Thomas.", es: "Encantado, Claudia. Me llamo Thomas." },
        ] } },
        { table: { head: ["situación", "lo habitual"], rows: [
          ["amigos, familia, niños, estudiantes entre sí", "du"],
          ["deporte, montaña, redes sociales, muchas start-ups", "du"],
          ["tiendas, administración, médicos, vecinos mayores", "Sie"],
          ["primer email a alguien que no conoces", "Sie"],
          ["Suiza y Austria en el trabajo", "algo más rápido al du que en Alemania, pero empieza con Sie"],
        ] } },
        { phrases: { items: [
          ["Wollen wir uns duzen?", "¿Nos tuteamos?"],
          ["Sag ruhig du zu mir.", "Tutéame, tranquilo."],
          ["Darf ich du sagen?", "¿Puedo tutearte?"],
          ["Entschuldigung, ich habe Sie aus Versehen geduzt.", "Perdone, le he tuteado sin querer."],
        ] } },
        { tip: { kind: "ojo", html: "Tutear a un desconocido adulto (un policía, un dependiente mayor) puede sonar <b>irrespetuoso</b>, no simpático. Ante la duda, <b>Sie</b>: nadie se ofende porque le trates de usted." } },
        { compare: [{ idx: "38.3", label: "Presentarse y presentar a otros" }] },
      ],
      quiz: [
        q("cu-du-1", "Tu nueva jefa, de 55 años, te propone tutearos. Respondes:", ["Gern! Ich bin Ana.", "Nein, danke.", "Wie bitte?"], 0, "Lo natural es aceptar y decir tu nombre."),
        q("cu-du-2", `Hablas con un vecino mayor que no conoces: «Entschuldigung, wissen ${B}, wann der Bus kommt?»`, ["Sie", "du", "ihr"], 0, "A un desconocido adulto, <i>Sie</i>."),
        q("cu-du-3", "¿Quién suele proponer el du?", ["la persona mayor o de rango superior", "la persona más joven", "siempre el hombre"], 0, "La propuesta «viene de arriba»."),
        q("cu-du-4", "Tuteaste a alguien sin querer. Te disculpas:", ["Entschuldigung, ich habe Sie aus Versehen geduzt.", "Sorry, du!", "Ich duze dich jetzt."], 0, "<i>aus Versehen</i> = sin querer; <i>duzen</i> = tutear."),
      ],
    },
    {
      id: "cu-hoeflich",
      title: "Cortesía: pedir, rechazar y criticar",
      level: "B1",
      lesson: [
        { def: "La cultura alemana tiene fama de <b>directa</b>: se dice lo que se piensa y un «no» es un no. Pero las <b>peticiones</b> se suavizan mucho con el Konjunktiv II, <i>bitte</i> y partículas como <i>mal</i>." },
        { table: { head: ["demasiado brusco", "normal y cortés"], rows: [
          ["Geben Sie mir das Salz.", "Könnten Sie mir bitte das Salz geben?"],
          ["Ich will einen Kaffee.", "Ich hätte gern einen Kaffee."],
          ["Mach das Fenster zu!", "Machst du mal bitte das Fenster zu?"],
          ["Das ist falsch.", "Ich glaube, da ist ein kleiner Fehler drin."],
        ] } },
        { uses: [
          { title: "Rechazar una invitación", html: "Se agradece, se da una razón breve y se propone algo; no hace falta inventar excusas largas.", ex: ["Danke für die Einladung, aber am Freitag kann ich leider nicht. Vielleicht nächste Woche?"] },
          { title: "Decir que no en el trabajo", html: "Un no claro con motivo se considera profesional, no maleducado.", ex: ["Das schaffe ich bis morgen leider nicht. Bis Donnerstag wäre realistisch."] },
          { title: "Criticar con tacto", html: "La crítica se hace sobre la cosa, no sobre la persona, y suele ir acompañada de una propuesta.", ex: ["Die Präsentation ist gut, aber ich würde den Schluss etwas kürzer machen."] },
        ] },
        { tip: { kind: "info", html: "Al entrar en una sala de espera, en el ascensor o en una consulta se saluda a todos (<i>Guten Tag</i>, <i>Grüezi</i>), y en muchas oficinas a mediodía se dice <i>Mahlzeit!</i> a quien te cruzas." } },
        { compare: [{ idx: "26.6", label: "Modalpartikeln: doch, ja, mal…" }] },
      ],
      quiz: [
        q("cu-ho-1", "En la panadería, lo más natural:", ["Ich hätte gern zwei Brezeln.", "Ich will zwei Brezeln.", "Gib mir zwei Brezeln."], 0, "<i>Ich hätte gern…</i> es la fórmula estándar."),
        q("cu-ho-2", `${B} du mal bitte die Tür zumachen?`, ["Könntest", "Kannst nicht", "Musst"], 0, "Konjunktiv II + <i>mal bitte</i> = petición amable."),
        q("cu-ho-3", "Rechazas una invitación de una compañera:", ["Danke, aber am Freitag kann ich leider nicht. Vielleicht nächste Woche?", "Nein.", "Vielleicht, mal sehen, ich weiß nicht…"], 0, "Gracias + motivo breve + alternativa. Un «quizá» eterno se entiende mal."),
        q("cu-ho-4", "Crítica constructiva a un compañero:", ["Ich würde den Schluss etwas kürzer machen.", "Dein Schluss ist schlecht.", "Das hast du falsch gemacht."], 0, "Sobre la cosa, con propuesta y Konjunktiv."),
      ],
    },
    {
      id: "cu-smalltalk",
      title: "Small talk: de qué se habla (y de qué no)",
      level: "A2",
      lesson: [
        { def: "El small talk existe, pero es <b>más corto</b> que en España. Temas seguros: el tiempo, el viaje, el fin de semana, la comida, las vacaciones. Temas delicados con desconocidos: <b>sueldo</b>, edad, religión, política de partidos y peso." },
        { scene: { title: "En la cocina de la oficina", lines: [
          { de: "Na, wie war dein Wochenende?", es: "¿Qué tal el fin de semana?" },
          { de: "Schön, wir waren wandern. Und bei dir?", es: "Bien, fuimos de excursión. ¿Y tú?" },
          { de: "Eher ruhig. Bei dem Regen bin ich lieber zu Hause geblieben.", es: "Tranquilo. Con la lluvia preferí quedarme en casa." },
          { de: "Verständlich. Hoffentlich wird es nächste Woche besser.", es: "Normal. A ver si la semana que viene mejora." },
        ] } },
        { table: { head: ["seguro", "mejor evitar con desconocidos"], rows: [
          ["das Wetter, der Urlaub, das Wochenende", "das Gehalt (¿cuánto ganas?)"],
          ["Essen, Sport, Hobbys", "Alter, Gewicht"],
          ["die Stadt, die Anreise", "Religion, Parteien"],
          ["Arbeit en general (proyectos)", "„Bist du verheiratet? Warum keine Kinder?“"],
        ] } },
        { phrases: { items: [
          ["Na, wie war dein Wochenende?", "¿Qué tal el finde?"],
          ["Was für ein Wetter heute!", "¡Qué tiempo hace hoy!"],
          ["Hast du schon Pläne für den Urlaub?", "¿Tienes ya planes para las vacaciones?"],
          ["Woher kommst du eigentlich?", "¿Y tú de dónde eres?"],
          ["Schönen Feierabend!", "¡Que descanses! (al terminar la jornada)"],
        ] } },
        { tip: { kind: "ojo", html: "<i>Wie geht's?</i> en Alemania es una pregunta <b>de verdad</b>: puede que te cuenten cómo están. No se usa como simple saludo con desconocidos." } },
        { compare: [{ idx: "39.5", label: "Szenario: dos minutos de ascensor" }] },
      ],
      quiz: [
        q("cu-st-1", "Una buena pregunta para empezar con un compañero nuevo:", ["Hast du schon Pläne für den Urlaub?", "Wie viel verdienst du?", "Warum hast du keine Kinder?"], 0, "Las vacaciones son tema seguro; el sueldo y la familia, no."),
        q("cu-st-2", `Al salir del trabajo te despides: «Schönen ${B}!»`, ["Feierabend", "Mittag", "Abschied"], 0, "<i>Feierabend</i> = el tiempo libre tras la jornada."),
        q("cu-st-3", "¿Qué tema evitas con alguien que acabas de conocer?", ["das Gehalt", "das Wetter", "das Wochenende"], 0, "Hablar de dinero propio es muy privado."),
      ],
    },
    {
      id: "cu-dach",
      title: "Alemania, Austria y Suiza: tres alemanes",
      level: "B1",
      lesson: [
        { def: "El alemán estándar tiene <b>tres variedades nacionales</b>, todas correctas. Cambian sobre todo saludos, palabras de comida y de administración. En Suiza, además, se habla dialecto (Schweizerdeutsch) en la vida diaria y no se usa la <b>ß</b>." },
        { table: { head: ["Alemania", "Austria", "Suiza", "español"], rows: [
          ["Guten Tag / Hallo", "Grüß Gott / Servus", "Grüezi / Hoi", "hola"],
          ["Tschüss", "Baba / Servus", "Ade / Tschüss", "adiós"],
          ["der Januar", "der Jänner", "der Januar", "enero"],
          ["die Tomate", "der Paradeiser", "die Tomate", "el tomate"],
          ["die Kartoffel", "der Erdapfel", "die Kartoffel", "la patata"],
          ["das Brötchen", "die Semmel", "das Brötli", "el panecillo"],
          ["das Fahrrad", "das Fahrrad / Radl", "das Velo", "la bicicleta"],
          ["die Fahrkarte", "der Fahrschein", "das Billett", "el billete"],
          ["Danke schön", "Danke vielmals", "Merci vielmal", "muchas gracias"],
        ] } },
        { list: [
          "<b>Suiza</b>: <i>Strasse</i>, <i>gross</i>, <i>Grüsse</i> (siempre <i>ss</i>). Muchas palabras francesas: <i>Velo, Billett, Trottoir, merci</i>.",
          "<b>Austria</b>: Perfekt con <i>sein</i> en <i>ich bin gesessen / gestanden / gelegen</i> (en Alemania del norte, <i>habe</i>). Títulos académicos muy usados: <i>Frau Magister, Herr Doktor</i>.",
          "En el <b>sur de Alemania</b> también se oye <i>Grüß Gott</i> y <i>Servus</i>.",
        ] },
        { tip: { kind: "truco", html: "Si no sabes dónde estás, <i>Guten Tag</i> y <i>Auf Wiedersehen</i> funcionan en los tres países. Pero responder <i>Grüezi</i> a un suizo le hará sonreír." } },
      ],
      quiz: [
        q("cu-da-1", "Entras en una tienda de Viena. Saludas:", ["Grüß Gott!", "Grüezi!", "Moin!"], 0, "<i>Grüß Gott</i>: Austria y sur de Alemania. <i>Moin</i> es del norte."),
        q("cu-da-2", "En Zúrich alquilas una bicicleta. ¿Cómo la llaman allí?", ["das Velo", "das Radl", "der Drahtesel"], 0, "Suiza usa <i>Velo</i>, del francés."),
        q("cu-da-3", "En un menú austriaco, el tomate aparece como:", ["der Paradeiser", "die Tomate", "der Erdapfel"], 0, "<i>Erdapfel</i> es la patata."),
        q("cu-da-4", `En Suiza se escribe: «Viele ${B}»`, ["Grüsse", "Grüße"], 0, "En Suiza no se usa la ß."),
      ],
    },
    {
      id: "cu-alltag",
      title: "Costumbres del día a día",
      level: "A2",
      lesson: [
        { cards: [
          { title: "Pünktlichkeit", sub: "la puntualidad", html: "Llegar 5 minutos antes a una cita de trabajo es lo normal. Si te retrasas, se avisa: <i>Ich verspäte mich um zehn Minuten.</i>" },
          { title: "Ruhezeiten", sub: "horas de silencio", html: "Domingos y festivos, y por la noche (aprox. 22–6 h): nada de taladros, aspiradora ni música alta. Muchos edificios tienen <i>Hausordnung</i>." },
          { title: "Mülltrennung y Pfand", sub: "reciclaje y envases", html: "Papel, envases, orgánico, vidrio por colores… y las botellas con <i>Pfand</i> se devuelven en el súper para recuperar 8–25 céntimos." },
          { title: "Geburtstag", sub: "cumpleaños", html: "No se felicita <b>antes</b> de tiempo: trae mala suerte. En el trabajo, quien cumple años suele traer el pastel." },
          { title: "Kaffee und Kuchen", sub: "la merienda", html: "Domingo a las 15 h: café y pastel con la familia. Una institución." },
          { title: "Zahlen", sub: "pagar", html: "En el restaurante se pide la cuenta (<i>Zahlen, bitte!</i>), se dice el total con propina redondeado al pagar (<i>Machen Sie 30</i>) y a menudo se paga por separado (<i>getrennt</i>)." },
        ] },
        { phrases: { items: [
          ["Ich verspäte mich um zehn Minuten.", "Llegaré diez minutos tarde."],
          ["Zahlen, bitte!", "¡La cuenta, por favor!"],
          ["Zusammen oder getrennt?", "¿Junto o por separado?"],
          ["Stimmt so.", "Quédese con el cambio."],
          ["Herzlichen Glückwunsch zum Geburtstag!", "¡Feliz cumpleaños!"],
        ] } },
        { tip: { kind: "ojo", html: "Las tiendas cierran los <b>domingos</b> en casi toda Alemania y Austria (salvo estaciones y aeropuertos). Haz la compra el sábado." } },
        { compare: [{ idx: "21.4", label: "Lectura: la puntualidad alemana" }] },
      ],
      quiz: [
        q("cu-al-1", "El camarero pregunta «Zusammen oder getrennt?». Queréis pagar cada uno lo suyo:", ["Getrennt, bitte.", "Zusammen, bitte.", "Stimmt so."], 0, "<i>getrennt</i> = por separado."),
        q("cu-al-2", "La cuenta son 27,40 € y quieres dejar unos 2,60 de propina. Dices al pagar:", ["Machen Sie 30, bitte.", "Hier sind 27,40.", "Das ist zu teuer."], 0, "Se dice el total con propina al entregar el dinero."),
        q("cu-al-3", `Vas a llegar tarde a una reunión: «Entschuldigung, ich ${B} mich um zehn Minuten.»`, ["verspäte", "spät", "verspätet"], 0, "<i>sich verspäten</i> = retrasarse."),
        q("cu-al-4", "Tu compañero cumple años mañana. ¿Qué haces hoy?", ["Esperar a mañana para felicitarle", "Felicitarle ya", "Darle el regalo hoy"], 0, "Felicitar antes de tiempo se considera de mala suerte."),
      ],
    },
    {
      id: "cu-feste",
      title: "Fiestas del año",
      level: "A2",
      lesson: [
        { table: { head: ["cuándo", "fiesta", "qué se hace"], rows: [
          ["diciembre", "die Adventszeit", "Adventskranz con 4 velas, Weihnachtsmarkt con Glühwein, calendario de Adviento"],
          ["6 de diciembre", "der Nikolaustag", "los niños dejan la bota fuera y aparece con dulces"],
          ["24 de diciembre", "Heiligabend", "regalos por la tarde-noche, bajo el árbol"],
          ["31 de diciembre", "Silvester", "Bleigießen o similares, fuegos artificiales, «Guten Rutsch!»"],
          ["febrero", "Karneval / Fasching / Fasnacht", "disfraces y desfiles (Colonia, Maguncia, Basilea)"],
          ["marzo/abril", "Ostern", "huevos pintados y el Osterhase que los esconde"],
          ["septiembre/octubre", "das Oktoberfest", "Múnich: cerveza, Dirndl y Lederhosen"],
          ["1 de agosto", "der Bundesfeiertag", "fiesta nacional suiza, hogueras"],
        ] } },
        { phrases: { items: [
          ["Frohe Weihnachten!", "¡Feliz Navidad!"],
          ["Einen guten Rutsch ins neue Jahr!", "¡Feliz salida de año! (antes de Nochevieja)"],
          ["Frohes neues Jahr!", "¡Feliz año nuevo!"],
          ["Frohe Ostern!", "¡Felices Pascuas!"],
          ["Helau! / Alaaf!", "gritos de carnaval (Maguncia / Colonia)"],
        ] } },
        { tip: { kind: "info", html: "<i>Guten Rutsch</i> se dice <b>antes</b> del 31; a partir del 1 de enero, <i>Frohes neues Jahr</i>." } },
      ],
      quiz: [
        q("cu-fe-1", "Es 30 de diciembre y te despides de un compañero:", ["Einen guten Rutsch!", "Frohes neues Jahr!", "Frohe Ostern!"], 0, "Antes de Nochevieja: <i>Guten Rutsch</i>."),
        q("cu-fe-2", "¿Cuándo se abren los regalos en Alemania?", ["el 24 de diciembre por la tarde", "el 6 de enero", "el 25 por la mañana"], 0, "En <i>Heiligabend</i>."),
        q("cu-fe-3", `Los niños esperan dulces la noche del 5 al 6 de diciembre: es el ${B}.`, ["Nikolaustag", "Heiligabend", "Fasching"], 0, "San Nicolás deja dulces en la bota."),
      ],
    },
  ],
};

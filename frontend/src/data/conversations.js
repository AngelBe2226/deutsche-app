// Conversaciones guiadas: la app hace un papel y tú respondes en voz alta (o
// por escrito). Sin IA: cada turno define qué tiene que contener tu respuesta
// y la app lo comprueba con palabras clave.
//
//   ok: alternativas separadas por « || ». Dentro de cada una, « + » separa
//       los elementos obligatorios y « | » los sinónimos. Cada sinónimo vale
//       como comienzo de palabra (möcht → möchte, möchten…). ß = ss.
//   labels: qué es cada elemento obligatorio (para decir qué falta).
//   reply: frase con la que el personaje reacciona antes del turno siguiente;
//       puede depender de lo dicho: [{ if: "ohne", de, es }, { de, es }].
//   models: respuestas modelo (la primera se ofrece como ayuda).
//   register: "Sie" avisa si tuteas a quien hay que tratar de usted.
// Todo original. Alemán estándar; en escenas suizas, con «ss» y helvetismos.

const T = (partner, es, task, ok, models, extra = {}) => ({ partner, es, task, ok, models, ...extra });

export const CONVERSATIONS = [
  {
    id: "cv-cafe",
    level: "A1",
    title: "En el café",
    place: "Un café de Zúrich, por la mañana",
    you: "Cliente",
    partner: { name: "Lea", label: "Camarera" },
    register: "Sie",
    goals: ["Pedir una bebida", "Pedir algo de comer", "Pagar y despedirte"],
    turns: [
      T("Grüezi! Was darf ich Ihnen bringen?", "¡Buenos días! ¿Qué le traigo?", "Saluda y pide un café (o un té).",
        "kaffee|cappuccino|espresso|latte|tee|schale", ["Grüezi! Einen Kaffee, bitte.", "Hallo! Ich hätte gern einen Cappuccino."],
        { labels: ["la bebida"] }),
      T("Gern. Mit Milch oder ohne?", "Claro. ¿Con leche o sin leche?", "Di si lo quieres con leche o sin leche.",
        "mit|ohne", ["Mit Milch, bitte.", "Ohne Milch, danke."],
        { labels: ["con o sin leche"], reply: [{ if: "ohne", de: "Also schwarz, kein Problem.", es: "Solo, entonces. Ningún problema." }, { de: "Mit Milch, sehr gern.", es: "Con leche, muy bien." }] }),
      T("Möchten Sie auch etwas essen? Wir haben Gipfeli und Kuchen.", "¿Quiere también algo de comer? Tenemos cruasanes y pastel.", "Pide un cruasán (Gipfeli) o un trozo de pastel, o di que no, gracias.",
        "gipfeli|kuchen|croissant|stück || nein", ["Ja, ein Gipfeli, bitte.", "Ja, gern ein Stück Kuchen."],
        { labels: ["qué quieres comer"], reply: [{ if: "nein", de: "Gut, nur den Kaffee.", es: "Bien, solo el café." }, { de: "Kommt sofort.", es: "Enseguida se lo traigo." }] }),
      T("So, bitte schön. … Hat es Ihnen geschmeckt?", "Aquí tiene. … ¿Le ha gustado?", "Di que estaba muy bueno y pide la cuenta.",
        "gut|lecker|fein|super|ausgezeichnet + zahlen|rechnung", ["Ja, sehr gut, danke! Ich möchte bitte zahlen.", "Ja, es war lecker. Die Rechnung, bitte."],
        { labels: ["decir que estaba bueno", "pedir la cuenta"] }),
      T("Das macht zusammen neun Franken achtzig.", "Son 9,80 francos en total.", "Di cómo pagas (con tarjeta, en efectivo…) y despídete.",
        "karte|bar|twint|hier|stimmt so|zehn + wiedersehen|tschüss|schönen tag|ade|adieu|danke|merci", ["Mit Karte, bitte. Danke und auf Wiedersehen!", "Hier sind zehn Franken, stimmt so. Schönen Tag noch!"],
        { labels: ["cómo pagas", "despedirte o dar las gracias"] }),
    ],
    end: { de: "Merci vielmal! Schönen Tag noch!", es: "¡Muchas gracias! ¡Que tenga un buen día!" },
  },
  {
    id: "cv-nachbar",
    level: "A1",
    title: "El vecino nuevo",
    place: "En la escalera de tu edificio",
    you: "Vecina o vecino nuevo",
    partner: { name: "Herr Keller", label: "Vecino" },
    register: "Sie",
    goals: ["Presentarte", "Decir de dónde eres y a qué te dedicas", "Despedirte con amabilidad"],
    turns: [
      T("Guten Tag! Sind Sie neu hier im Haus?", "¡Buenos días! ¿Es usted nuevo/a en el edificio?", "Saluda, di que sí y di cómo te llamas.",
        "ja|genau|richtig + heisse|name ist|bin", ["Ja, guten Tag! Ich heiße Laura.", "Ja, genau. Mein Name ist Laura Ruiz."],
        { labels: ["decir que sí", "decir tu nombre"] }),
      T("Freut mich! Ich bin Peter Keller, ich wohne im zweiten Stock. Woher kommen Sie?", "¡Encantado! Soy Peter Keller, vivo en el segundo piso. ¿De dónde es usted?", "Di de dónde eres.",
        "aus|komme", ["Ich komme aus Spanien, aus Sevilla.", "Ich komme aus Spanien."], { labels: ["tu país o tu ciudad"] }),
      T("Schön! Und was machen Sie beruflich?", "¡Qué bien! ¿Y a qué se dedica?", "Di en qué trabajas o qué estudias.",
        "bin|arbeite|studiere|mache|beruf|job", ["Ich arbeite in einem Hotel.", "Ich bin Designerin."], { labels: ["tu trabajo"] }),
      T("Interessant! Sprechen Sie schon gut Deutsch?", "¡Interesante! ¿Ya habla bien alemán?", "Responde que un poco y que estás aprendiendo.",
        "bisschen|wenig|etwas|lerne|noch nicht", ["Ein bisschen. Ich lerne noch.", "Nur ein wenig, aber ich lerne jeden Tag."], { labels: ["que hablas un poco"] }),
      T("Das klingt aber schon sehr gut! Wenn Sie etwas brauchen, klingeln Sie einfach.", "¡Pues ya suena muy bien! Si necesita algo, llame al timbre.", "Da las gracias y despídete.",
        "danke|merci + wiedersehen|tschüss|schönen tag|bis bald|bis später|ade", ["Vielen Dank! Auf Wiedersehen!", "Danke, sehr nett. Bis bald!"],
        { labels: ["dar las gracias", "despedirte"] }),
    ],
    end: { de: "Auf Wiedersehen und herzlich willkommen im Haus!", es: "¡Adiós y bienvenido/a al edificio!" },
  },
  {
    id: "cv-billett",
    level: "A2",
    title: "Un billete de tren",
    place: "En la taquilla de la estación de Zúrich",
    you: "Viajero/a",
    partner: { name: "Herr Frei", label: "Empleado de la estación" },
    register: "Sie",
    goals: ["Pedir un billete", "Elegir ida o ida y vuelta, y la clase", "Preguntar el precio y la hora"],
    turns: [
      T("Grüezi, wie kann ich Ihnen helfen?", "Buenos días, ¿en qué puedo ayudarle?", "Di que quieres un billete para Berna.",
        "bern + billett|ticket|fahrkarte|nach|einmal|fahren", ["Ich hätte gern ein Billett nach Bern, bitte.", "Einmal nach Bern, bitte."],
        { labels: ["el destino (Bern)", "que quieres un billete"] }),
      T("Einfach oder retour?", "¿Solo ida o ida y vuelta?", "Elige: ida y vuelta (retour) o solo ida (einfach).",
        "retour|zurück|einfach", ["Retour, bitte.", "Hin und zurück, bitte."],
        { labels: ["ida o ida y vuelta"], reply: [{ if: "einfach", de: "Gut, nur einfach.", es: "Bien, solo ida." }, { de: "Gut, retour.", es: "Bien, ida y vuelta." }] }),
      T("Erste oder zweite Klasse?", "¿Primera o segunda clase?", "Elige la clase.",
        "erste|zweite|1|2", ["Zweite Klasse, bitte.", "Erste Klasse, bitte."], { labels: ["la clase"] }),
      T("Haben Sie ein Halbtax?", "¿Tiene el abono de medio precio (Halbtax)?", "Di que no y pregunta cuánto cuesta el billete.",
        "nein|leider nicht|kein + kostet|preis|wie viel|wieviel|was macht", ["Nein, leider nicht. Wie viel kostet das?", "Nein. Was kostet das Billett?"],
        { labels: ["decir que no", "preguntar el precio"] }),
      T("Das macht hundertzwei Franken.", "Son 102 francos.", "Paga y pregunta cuándo sale el próximo tren.",
        "wann|uhr|nächste|abfahrt|fährt", ["Mit Karte, bitte. Wann fährt der nächste Zug?", "Hier, bitte. Um wie viel Uhr fährt der nächste Zug?"],
        { labels: ["preguntar la hora del tren"] }),
      T("Um vierzehn Uhr zwei, auf Gleis zweiunddreissig. Gute Reise!", "A las 14:02, en la vía 32. ¡Buen viaje!", "Da las gracias y despídete.",
        "danke|merci", ["Vielen Dank! Auf Wiedersehen.", "Merci vielmal, schönen Tag!"], { labels: ["dar las gracias"] }),
    ],
    end: { de: "Auf Wiedersehen!", es: "¡Adiós!" },
  },
  {
    id: "cv-arzt",
    level: "A2",
    title: "Cita con el médico",
    place: "Llamas por teléfono a la consulta",
    you: "Paciente",
    partner: { name: "Frau Huber", label: "Recepción de la consulta" },
    register: "Sie",
    goals: ["Pedir una cita", "Explicar qué te pasa y desde cuándo", "Acordar la hora"],
    turns: [
      T("Praxis Dr. Meier, Huber am Apparat. Guten Morgen!", "Consulta del Dr. Meier, le atiende Huber. ¡Buenos días!", "Saluda, di tu nombre y que quieres una cita.",
        "termin + name ist|heisse|hier ist|hier spricht|bin", ["Guten Morgen, hier ist Laura Ruiz. Ich möchte einen Termin, bitte.", "Guten Morgen, mein Name ist Ruiz. Ich hätte gern einen Termin."],
        { labels: ["pedir una cita (einen Termin)", "decir tu nombre"] }),
      T("Was fehlt Ihnen denn?", "¿Qué le pasa?", "Explica que te duele la garganta y que tienes fiebre.",
        "hals + fieber", ["Ich habe Halsschmerzen und Fieber.", "Mein Hals tut weh und ich habe Fieber."], { labels: ["el dolor de garganta (Hals)", "la fiebre (Fieber)"] }),
      T("Seit wann haben Sie die Beschwerden?", "¿Desde cuándo tiene las molestias?", "Di desde cuándo (por ejemplo, desde ayer).",
        "seit|gestern|vorgestern|tag", ["Seit gestern.", "Seit zwei Tagen."], { labels: ["desde cuándo"] }),
      T("Können Sie heute um sechzehn Uhr kommen?", "¿Puede venir hoy a las 16:00?", "Di que a esa hora no puedes y propón otra hora o mañana.",
        "nicht|leider + später|früher|morgen|andere|ander|abend|vormittag",
        ["Um sechzehn Uhr kann ich leider nicht. Geht es auch später?", "Leider nicht. Haben Sie morgen einen Termin frei?"],
        { labels: ["decir que no puedes", "proponer otra hora"], reply: [{ if: "morgen", de: "Morgen hätte ich um neun Uhr etwas frei.", es: "Mañana tendría un hueco a las nueve." }, { de: "Heute um achtzehn Uhr wäre noch etwas frei.", es: "Hoy a las 18:00 aún queda un hueco." }] }),
      T("Passt Ihnen das?", "¿Le viene bien?", "Acepta la nueva hora.",
        "ja|gut|passt|okay|einverstanden|geht|perfekt", ["Ja, das passt gut.", "Perfekt, dann komme ich."], { labels: ["aceptar"] }),
      T("Gut, ich habe Sie eingetragen. Bringen Sie bitte Ihre Versichertenkarte mit.", "Bien, le he apuntado. Traiga su tarjeta del seguro, por favor.", "Di que de acuerdo, da las gracias y despídete.",
        "danke|merci", ["Mache ich. Vielen Dank, auf Wiederhören!", "Alles klar, danke schön!"], { labels: ["dar las gracias"] }),
    ],
    end: { de: "Gute Besserung! Auf Wiederhören.", es: "¡Que se mejore! Hasta luego." },
  },
  {
    id: "cv-umtausch",
    level: "A2",
    title: "Cambiar una chaqueta",
    place: "En una tienda de ropa",
    you: "Cliente",
    partner: { name: "Herr Roth", label: "Dependiente" },
    register: "Sie",
    goals: ["Decir que quieres cambiar algo", "Explicar el problema", "Elegir entre cambio o devolución"],
    turns: [
      T("Guten Tag! Kann ich Ihnen helfen?", "¡Buenos días! ¿Puedo ayudarle?", "Di que quieres cambiar o devolver esta chaqueta.",
        "jacke + umtauschen|zurückgeben|tauschen|zurück", ["Ja, ich möchte diese Jacke umtauschen.", "Guten Tag, ich möchte die Jacke zurückgeben."],
        { labels: ["la chaqueta (Jacke)", "cambiar o devolver"] }),
      T("Was ist denn das Problem mit der Jacke?", "¿Qué problema tiene la chaqueta?", "Explica que te queda pequeña.",
        "klein|eng|passt nicht|passt mir nicht", ["Sie ist zu klein.", "Die Jacke passt mir nicht, sie ist zu eng."], { labels: ["qué le pasa"] }),
      T("Haben Sie den Kassenbon dabei?", "¿Tiene el tique de compra?", "Di que sí, aquí está.",
        "ja|hier", ["Ja, hier ist der Kassenbon.", "Ja, bitte schön."], { labels: ["decir que sí"] }),
      T("Möchten Sie die Jacke eine Nummer grösser oder lieber das Geld zurück?", "¿Quiere la chaqueta una talla más grande o prefiere que le devolvamos el dinero?", "Elige: una talla más o el dinero.",
        "grösser|nummer|grösse|geld|zurück", ["Eine Nummer grösser, bitte.", "Lieber das Geld zurück, bitte."],
        { labels: ["qué prefieres"], reply: [{ if: "geld", de: "Kein Problem, ich gebe Ihnen das Geld zurück.", es: "Ningún problema, le devuelvo el dinero." }, { de: "Gern, ich hole sie Ihnen in Grösse L.", es: "Claro, se la traigo en la talla L." }] }),
      T("Sonst noch etwas?", "¿Algo más?", "Di que no, da las gracias y despídete.",
        "nein|nichts|alles + danke|merci|wiedersehen|tschüss", ["Nein, das ist alles. Vielen Dank!", "Nein, danke. Auf Wiedersehen!"],
        { labels: ["decir que no", "dar las gracias o despedirte"] }),
    ],
    end: { de: "Gern geschehen. Schönen Tag noch!", es: "De nada. ¡Que tenga un buen día!" },
  },
  {
    id: "cv-hotel",
    level: "B1",
    title: "Una queja en el hotel",
    place: "En la recepción, por la noche",
    you: "Huésped",
    partner: { name: "Herr Brunner", label: "Recepcionista" },
    register: "Sie",
    goals: ["Explicar el problema con detalle", "Pedir una solución", "Negociar una compensación con cortesía"],
    turns: [
      T("Guten Abend, was kann ich für Sie tun?", "Buenas noches, ¿qué puedo hacer por usted?", "Explica que la calefacción de tu habitación no funciona y di el número de la habitación.",
        "heizung + funktioniert nicht|geht nicht|kaputt|kalt + zimmer|nummer", ["Guten Abend. In meinem Zimmer, Nummer 214, funktioniert die Heizung nicht.", "Die Heizung in Zimmer 214 ist kaputt, es ist sehr kalt."],
        { labels: ["la calefacción (Heizung)", "que no funciona", "tu habitación (Zimmer)"] }),
      T("Oh, das tut mir leid. Seit wann ist das so?", "Vaya, lo siento. ¿Desde cuándo pasa?", "Di que desde esta tarde, desde que llegaste.",
        "seit|heute|angekommen|nachmittag|abend|gestern", ["Seit heute Nachmittag, seit ich angekommen bin.", "Schon seit gestern Abend."], { labels: ["desde cuándo"] }),
      T("Ich schicke sofort jemanden vom Hausdienst. Das kann aber etwa eine Stunde dauern.", "Mando enseguida a alguien de mantenimiento, pero puede tardar una hora.", "Di que es demasiado tiempo y pide otra habitación.",
        "lange|stunde + ander|wechseln|umziehen|neues zimmer", ["Das ist mir zu lange. Könnte ich bitte ein anderes Zimmer bekommen?", "Eine Stunde ist zu lange. Haben Sie kein anderes Zimmer frei?"],
        { labels: ["decir que es demasiado tiempo", "pedir otra habitación"] }),
      T("Ich schaue nach … Ja, Zimmer 305 ist frei, aber es ist etwas kleiner.", "Voy a mirar… Sí, la 305 está libre, pero es algo más pequeña.", "Acepta, pero pregunta si te hacen un descuento.",
        "ja|gut|einverstanden|okay|nehme|in ordnung + rabatt|ermässigung|günstiger|preis|nachlass", ["Das ist in Ordnung. Bekomme ich dafür einen Rabatt?", "Gut, ich nehme es. Wäre ein kleiner Preisnachlass möglich?"],
        { labels: ["aceptar", "pedir un descuento"] }),
      T("Für die Unannehmlichkeiten bekommen Sie das Frühstück morgen gratis.", "Por las molestias, mañana el desayuno le sale gratis.", "Da las gracias con amabilidad.",
        "danke|nett|freundlich|merci", ["Vielen Dank, das ist sehr nett von Ihnen.", "Danke, das ist sehr freundlich."], { labels: ["dar las gracias"] }),
    ],
    end: { de: "Gern geschehen. Hier ist Ihr neuer Schlüssel. Gute Nacht!", es: "De nada. Aquí tiene su nueva llave. ¡Buenas noches!" },
  },
  {
    id: "cv-bewerbung",
    level: "B1",
    title: "Entrevista de trabajo",
    place: "Un hotel de Lucerna busca recepcionista",
    you: "Candidata o candidato",
    partner: { name: "Frau Schneider", label: "Recursos humanos" },
    register: "Sie",
    goals: ["Presentarte y hablar de tu experiencia", "Justificar con «weil»", "Hablar de puntos fuertes y débiles", "Hacer una pregunta"],
    turns: [
      T("Schön, dass Sie da sind. Erzählen Sie doch kurz etwas über sich.", "Me alegro de que haya venido. Cuénteme un poco sobre usted.", "Preséntate: nombre, de dónde eres y tu experiencia.",
        "heisse|name|bin|komme + erfahrung|gearbeitet|arbeite|jahr", ["Gern. Ich heiße Laura Ruiz, komme aus Spanien und habe fünf Jahre in einem Hotel gearbeitet."],
        { labels: ["presentarte", "tu experiencia"] }),
      T("Warum möchten Sie bei uns arbeiten?", "¿Por qué quiere trabajar con nosotros?", "Da una razón con «weil» (recuerda: el verbo va al final).",
        "weil|denn|da ich", ["Weil ich gern mit Menschen arbeite und Ihr Hotel einen sehr guten Ruf hat."], { labels: ["una razón (weil…)"] }),
      T("Was sind Ihre Stärken?", "¿Cuáles son sus puntos fuertes?", "Nombra dos puntos fuertes.",
        "zuverlässig|freundlich|organisiert|team|flexibel|sprachen|spreche|geduldig|pünktlich|kann|stärke",
        ["Ich bin zuverlässig und arbeite gern im Team. Außerdem spreche ich vier Sprachen."], { labels: ["tus puntos fuertes"] }),
      T("Und haben Sie auch eine Schwäche?", "¿Y tiene también algún punto débil?", "Menciona un punto débil y cómo lo trabajas.",
        "manchmal|schwäche|ungeduldig|perfektion|zu + arbeite daran|versuche|lerne|deshalb|aber|inzwischen",
        ["Manchmal bin ich etwas ungeduldig, aber ich arbeite daran.", "Ich bin manchmal zu perfektionistisch. Deshalb plane ich jetzt mehr Zeit ein."],
        { labels: ["un punto débil", "cómo lo mejoras"] }),
      T("Haben Sie noch Fragen an uns?", "¿Tiene alguna pregunta para nosotros?", "Haz una pregunta sobre el puesto: horario, equipo, cuándo empezar…",
        "wie|wann|welche|gibt es|wer|arbeitszeit|team|anfangen|beginnen", ["Ja: Wie sind die Arbeitszeiten?", "Wann könnte ich anfangen?"],
        { labels: ["una pregunta"], reply: [{ de: "Gute Frage. Das besprechen wir gern im zweiten Gespräch genauer.", es: "Buena pregunta. Lo vemos con más detalle en la segunda entrevista." }] }),
      T("Wir melden uns bis Ende der Woche bei Ihnen.", "Nos pondremos en contacto con usted antes de que acabe la semana.", "Da las gracias por la entrevista y despídete con cortesía.",
        "danke|bedanke|freue", ["Vielen Dank für das Gespräch. Ich freue mich auf Ihre Antwort."], { labels: ["dar las gracias"] }),
    ],
    end: { de: "Wir danken Ihnen. Auf Wiedersehen!", es: "Gracias a usted. ¡Adiós!" },
  },
  {
    id: "cv-homeoffice",
    level: "B2",
    title: "Debate: ¿más teletrabajo?",
    place: "En la cocina de la oficina, con un compañero",
    you: "Compañera o compañero",
    partner: { name: "Jonas", label: "Compañero de trabajo" },
    register: "du",
    goals: ["Dar tu opinión", "Conceder y contraargumentar", "Proponer con Konjunktiv II", "Matizar una suposición"],
    turns: [
      T("Sag mal, was hältst du eigentlich davon, dass wir ab nächstem Monat nur noch zwei Tage Homeoffice haben?", "Oye, ¿qué te parece que a partir del mes que viene solo tengamos dos días de teletrabajo?", "Da tu opinión empezando con una fórmula de opinión (Ich finde…, Meiner Meinung nach…).",
        "finde|meiner meinung|meines erachtens|ich denke|ich glaube|halte|aus meiner sicht", ["Ehrlich gesagt finde ich das schade, weil ich zu Hause konzentrierter arbeite."], { labels: ["una fórmula de opinión"] }),
      T("Aber im Büro kann man sich doch viel besser austauschen, oder?", "Pero en la oficina uno se comunica mucho mejor, ¿no?", "Concede algo, pero contraargumenta (zwar … aber, einerseits … andererseits).",
        "zwar|einerseits|stimmt|recht|schon + aber|andererseits|trotzdem|jedoch", ["Da hast du zwar recht, aber für konzentrierte Aufgaben ist das Büro oft zu laut.", "Einerseits stimmt das, andererseits verlieren viele viel Zeit auf dem Arbeitsweg."],
        { labels: ["conceder", "contraargumentar"] }),
      T("Hm. Und was würdest du der Chefin vorschlagen?", "Mmm. ¿Y qué le propondrías a la jefa?", "Haz una propuesta con Konjunktiv II (könnte, wäre, würde…).",
        "könnte|wäre|würde|sollte|hätte", ["Man könnte die Bürotage im Team absprechen, dann wären alle gleichzeitig da."], { labels: ["una propuesta en Konjunktiv II"] }),
      T("Das klingt vernünftig. Glaubst du, sie lässt sich darauf ein?", "Suena razonable. ¿Crees que lo aceptará?", "Expresa una suposición con matiz (wahrscheinlich, vermutlich, es könnte sein…).",
        "wahrscheinlich|vermutlich|wohl|vielleicht|könnte sein|kann sein|bestimmt|sicher|möglicherweise", ["Wahrscheinlich schon, wenn wir ihr zeigen, dass die Arbeit nicht darunter leidet."], { labels: ["una suposición"] }),
      T("Okay, dann sprechen wir sie morgen im Meeting darauf an?", "Vale, ¿entonces se lo planteamos mañana en la reunión?", "Acepta y propón preparar antes los argumentos juntos.",
        "ja|gern|einverstanden|machen wir|gute idee|klar + vorbereiten|zusammen|vorher|treffen|argument", ["Gute Idee! Lass uns vorher kurz zusammen ein paar Argumente vorbereiten."],
        { labels: ["aceptar", "proponer prepararlo"] }),
    ],
    end: { de: "Super, dann bis morgen um neun!", es: "¡Genial, entonces hasta mañana a las nueve!" },
  },
];

// ---------- Comprobación ----------

const NUM = { 0: "null", 1: "eins", 2: "zwei", 3: "drei", 4: "vier", 5: "fünf", 6: "sechs", 7: "sieben", 8: "acht", 9: "neun", 10: "zehn" };

export function normalize(text) {
  return (
    " " +
    String(text)
      .toLowerCase()
      .replace(/ß/g, "ss")
      .replace(/[^a-zäöü0-9 ]+/g, " ")
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => (NUM[w] ? `${w} ${NUM[w]}` : w))
      .join(" ") +
    " "
  );
}
const has = (norm, syn) => norm.includes(" " + syn.trim().toLowerCase().replace(/ß/g, "ss"));

// { ok, missing: [etiquetas], alt (índice de la alternativa), register }
export function checkTurn(turn, text, register) {
  const n = normalize(text);
  const alts = turn.ok.split("||").map((a) => a.split("+").map((g) => g.split("|")));
  let best = null;
  alts.forEach((groups, ai) => {
    const miss = groups.map((g, gi) => (g.some((s) => has(n, s)) ? null : gi)).filter((x) => x !== null);
    if (!best || miss.length < best.miss.length) best = { ai, miss, groups };
  });
  const labels = turn.labels || [];
  const missing = best.miss.map((gi) => labels[gi] || "lo que pide la tarea");
  let reg = null;
  if (register === "Sie" && / (du|dich|dir|dein|deine|deinen|deinem) /.test(n)) reg = "Aquí se trata de usted: usa Sie (Ihnen, Ihr) y no du.";
  const words = n.trim().split(" ").filter(Boolean).length;
  return { ok: best.miss.length === 0, missing, register: reg, empty: words === 0 };
}

// Reacción del personaje según lo dicho.
export function replyFor(turn, text) {
  if (!turn.reply) return null;
  const n = normalize(text);
  return turn.reply.find((r) => !r.if || r.if.split("|").some((s) => has(n, s))) || null;
}

export const CLARIFY = [
  { de: "Entschuldigung, wie bitte?", es: "Perdone, ¿cómo dice?" },
  { de: "Das habe ich nicht ganz verstanden.", es: "No lo he entendido del todo." },
  { de: "Können Sie das bitte wiederholen?", es: "¿Puede repetirlo, por favor?" },
];
export const CLARIFY_DU = [
  { de: "Hm, wie meinst du das?", es: "Mmm, ¿qué quieres decir?" },
  { de: "Sorry, das habe ich nicht verstanden.", es: "Perdona, no lo he entendido." },
];

// Textos para el recolector de audio.
export function conversationTexts() {
  const out = [];
  for (const c of CONVERSATIONS) {
    for (const t of c.turns) {
      out.push(t.partner, ...t.models);
      for (const r of t.reply || []) out.push(r.de);
    }
    out.push(c.end.de);
  }
  for (const r of [...CLARIFY, ...CLARIFY_DU]) out.push(r.de);
  return out;
}

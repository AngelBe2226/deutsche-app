import GuidePanel from "./GuidePanel";
import RichText from "../components/RichText";
import { EXTRA_PANELS } from "../data/menu";
import { TENSES } from "../data/tenses";
import VocabularyPanel from "./VocabularyPanel";
import ComprehensionPanel from "./ComprehensionPanel";
import { LISTENING } from "../data/listening";
import { READING } from "../data/reading";
import { WRITING } from "../data/writing";
import { CULTURE } from "../data/culture";
import ShadowingPanel from "./ShadowingPanel";
import LiteraturePanel from "./LiteraturePanel";
import PronunciationPanel from "./PronunciationPanel";
import ExamsPanel from "./ExamsPanel";
import PlacementPanel from "./PlacementPanel";
import TriviaPanel from "./TriviaPanel";
import RoutePanel from "./RoutePanel";
import ConversationPanel from "./ConversationPanel";
import CorrectorPanel from "./CorrectorPanel";

// Cabecera común de las secciones propias: misma carpeta que los capítulos.
function Shell({ kicker, title, intro, children }) {
  return (
    <article className="block-page extra-panel">
      <header className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="block-kicker">
          <span className="kicker-dot" />
          {kicker}
        </div>
        <h1 className="block-title">{title}</h1>
        {intro && <RichText as="p" className="block-intro" html={intro} />}
      </header>
      {children}
    </article>
  );
}

const GROUP_KICKER = {
  practice: "Práctica",
  grammar: "Temario",
  vocab: "Vocabulario",
  pro: "Comunicación",
  sound: "Pronunciación y escucha",
  readwrite: "Lectura y escritura",
};

// Las secciones propias de la Fase 3 (data/menu.js → EXTRA_PANELS).
export default function ExtraPanel({ id, index, dueCount }) {
  const meta = EXTRA_PANELS.find((p) => p.id === id);
  if (!meta) return null;
  const shell = (intro, body) => (
    <Shell kicker={GROUP_KICKER[meta.group]} title={meta.label} intro={intro}>
      {body}
    </Shell>
  );
  switch (id) {
    case "corrector":
      return shell(
        "Escribe o pega un texto en alemán y la app te marca los <b>errores típicos de hispanohablantes</b>: mayúsculas, orden de palabras, casos, comas, registro y calcos del español. Cada aviso explica la regla y, cuando el arreglo es seguro, puedes aplicarlo con un clic. Funciona sin conexión y sin IA.",
        <CorrectorPanel />
      );
    case "conversation":
      return shell(
        "Habla con personajes en situaciones reales, del café a una entrevista de trabajo. El personaje te habla en voz alta; tú <b>respondes hablando</b> (o escribiendo) y la app comprueba que dices lo que pide cada turno. Si falta algo, te lo dice y te ayuda.",
        <ConversationPanel />
      );
    case "route":
      return shell(
        "Tu camino personal: parte de tu nivel, empieza por lo que fallas y avanza hacia tu objetivo. Cada día, un plan corto a la medida del tiempo que tengas.",
        <RoutePanel index={index} dueCount={dueCount} />
      );
    case "trivia":
      return shell(
        "Curiosidades del <b>idioma</b>, la <b>cultura</b> y el <b>país</b>, de Alemania y de Suiza. Responde, descubre el porqué y escucha una frase en alemán sobre cada una.",
        <TriviaPanel />
      );
    case "placement":
      return shell(
        "Averigua tu nivel de alemán de <b>A1 a C1</b> en unos minutos. La prueba se adapta a ti y cada fallo señala el epígrafe exacto que conviene reforzar.",
        <PlacementPanel index={index} />
      );
    case "tenses":
      return shell(TENSES.intro, <GuidePanel guide={TENSES} storeKey="tenses" />);
    case "vocabulary":
      return shell(
        "Palabras por temas de A1 a C1, con <b>artículo y plural</b>, audio y ejemplo. Filtra por nivel, tapa el español para ponerte a prueba y marca las que ya sabes. Además: <b>Funktionsverbgefüge</b>, verbos por <b>prefijo</b> y <b>formación de palabras</b>.",
        <VocabularyPanel />
      );
    case "listening":
      return shell(
        "Diálogos, avisos, pódcasts y conferencias de A1 a C1. <b>Escucha sin leer</b>, a velocidad lenta o natural, responde a las preguntas y solo después abre la transcripción.",
        <ComprehensionPanel items={LISTENING} mode="listen" />
      );
    case "reading":
      return shell(
        "Textos reales en su forma (avisos, correos, blogs, noticias, ensayos) de A1 a C1. Toca las palabras subrayadas para ver su significado, consulta el glosario y comprueba con las preguntas si lo has entendido.",
        <ComprehensionPanel items={READING} mode="read" />
      );
    case "writing":
      return shell(WRITING.intro, <GuidePanel guide={WRITING} storeKey="writing" />);
    case "culture":
      return shell(CULTURE.intro, <GuidePanel guide={CULTURE} storeKey="culture" />);
    case "shadowing":
      return shell(
        "<b>Shadowing</b> es hablar «a la sombra» de un nativo: escuchas una frase, la app deja una pausa y la repites en voz alta copiando el <b>ritmo</b>, el <b>acento</b> y la <b>entonación</b>, no solo las palabras. Con «Dilo tú» la app comprueba lo que ha entendido.",
        <ShadowingPanel />
      );
    case "exams":
      return shell(
        "Dos simulacros completos por nivel (A2, B1, B2 y C1) con los módulos de los certificados oficiales: <b>Lesen</b>, <b>Hören</b>, <b>Sprachbausteine</b>, <b>Schreiben</b> y <b>Sprechen</b>. Aquí no hay pistas: respondes todo, pulsas <b>Corregir</b> y ves la nota, las soluciones explicadas y el audio.",
        <ExamsPanel />
      );
    case "literature":
      return shell(
        "Diez textos clave de la literatura en lengua alemana, de Goethe a Thomas Mann, todos de <b>dominio público</b>. Cada uno con contexto, texto original con audio línea a línea, glosario, análisis y preguntas. Se respeta la ortografía de la época (<i>daß</i>, <i>faßt</i>).",
        <LiteraturePanel />
      );
    case "pronunciation":
      return shell(
        "Los sonidos que más cuestan a un hispanohablante, uno por uno: escucha los <b>pares mínimos</b> (palabras que solo se diferencian en ese sonido), juega a <b>«¿cuál has oído?»</b> y comprueba tu pronunciación con <b>«Dilo tú»</b>.",
        <PronunciationPanel />
      );
    default:
      return null;
  }
}

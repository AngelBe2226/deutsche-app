import GuidePanel from "./GuidePanel";
import RichText from "../components/RichText";
import { EXTRA_PANELS } from "../data/menu";
import { TENSES } from "../data/tenses";
import VocabularyPanel from "./VocabularyPanel";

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
  grammar: "Temario",
  vocab: "Vocabulario",
  pro: "Comunicación",
  sound: "Pronunciación y escucha",
  readwrite: "Lectura y escritura",
};

// Las secciones propias de la Fase 3 (data/menu.js → EXTRA_PANELS).
export default function ExtraPanel({ id }) {
  const meta = EXTRA_PANELS.find((p) => p.id === id);
  if (!meta) return null;
  const shell = (intro, body) => (
    <Shell kicker={GROUP_KICKER[meta.group]} title={meta.label} intro={intro}>
      {body}
    </Shell>
  );
  switch (id) {
    case "tenses":
      return shell(TENSES.intro, <GuidePanel guide={TENSES} storeKey="tenses" />);
    case "vocabulary":
      return shell(
        "Palabras por temas de A1 a C1, con <b>artículo y plural</b>, audio y ejemplo. Filtra por nivel, tapa el español para ponerte a prueba y marca las que ya sabes. Además: <b>Funktionsverbgefüge</b>, verbos por <b>prefijo</b> y <b>formación de palabras</b>.",
        <VocabularyPanel />
      );
    default:
      return null;
  }
}

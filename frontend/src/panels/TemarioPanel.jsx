import { THEMES } from "../data/temario";
import { IconArrowRight } from "../components/Icons";
import { fmtPct } from "../format";

// Temario: todos los bloques en tarjetas, agrupados por tema. Cada tarjeta
// abre su bloque; el número es el de siempre.
export default function TemarioPanel({ index, stats, onSelectBlock }) {
  const byId = Object.fromEntries(index.map((b) => [b.block, b]));
  const known = new Set(THEMES.flatMap((t) => t.blocks));
  // Si algún día se añade un bloque sin tema, que no desaparezca.
  const extra = index.map((b) => b.block).filter((b) => !known.has(b));
  const themes = extra.length ? [...THEMES, { id: "otros", title: "Otros", sub: "Bloques nuevos", tab: "black", blocks: extra }] : THEMES;

  return (
    <article className="temario">
      <header className="j-hero">
        <div className="chip-row">
          <span className="chip">Temario</span>
          <span className="chip">{index.length} bloques</span>
          <span className="chip">{themes.length} temas</span>
        </div>
        <h1 className="display-xl">
          Todo el <em>temario</em>
        </h1>
        <p className="j-lead">
          Los bloques de gramática y vocabulario, agrupados por tema. Pulsa una tarjeta para abrir el bloque. En la
          barra lateral siguen por número.
        </p>
        <nav className="temario-jump" aria-label="Temas">
          {themes.map((t) => (
            <button
              key={t.id}
              className={`chip chip-tab tab-${t.tab}`}
              onClick={() => document.getElementById("tema-" + t.id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
            >
              {t.title}
            </button>
          ))}
        </nav>
      </header>

      {themes.map((t) => (
        <section className={`j-section temario-theme tab-${t.tab}`} id={"tema-" + t.id} key={t.id}>
          <div className="j-section-head">
            <h2 className="display-md">
              <span className="theme-dot" />
              {t.title}
            </h2>
            <span className="mono-label">
              {t.sub} · {t.blocks.length} bloques
            </span>
          </div>
          <div className="block-cards">
            {t.blocks
              .filter((b) => byId[b])
              .map((b) => {
                const st = stats[b];
                const pct = st && st.total ? Math.round((st.correct / st.total) * 100) : null;
                return (
                  <button className="block-card" key={b} onClick={() => onSelectBlock(b)}>
                    <span className="block-card-top">
                      <span className="block-card-num">{b}</span>
                      <span className="block-card-order">{byId[b].sectionCount} epígrafes</span>
                    </span>
                    <span className="block-card-title">{byId[b].title}</span>
                    <span className="block-card-foot">
                      {pct === null ? "Sin ejercicios" : pct === 0 ? "Sin empezar" : `${fmtPct(pct)} dominado`}
                      <IconArrowRight size={14} />
                    </span>
                    {pct > 0 && (
                      <span className="block-card-bar">
                        <span style={{ width: pct + "%" }} />
                      </span>
                    )}
                  </button>
                );
              })}
          </div>
        </section>
      ))}
    </article>
  );
}

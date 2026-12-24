import { useEffect, useState } from "react";
import { PROCESS, STAGES, TOOLS_BLOCKS, currentStage, stageProgress, takeOpenStage } from "../data/journey";
import { IconArrowRight } from "../components/Icons";
import { fmtPct } from "../format";

// Recorrido: proceso de estudio (cómo se trabaja cada tema) y el camino en
// seis etapas, como carpetas apiladas con pestañas de color. Abrir una
// carpeta muestra sus bloques del temario, con su número y su progreso.
export default function JourneyPanel({ index, stats, onSelectBlock }) {
  const titles = Object.fromEntries(index.map((b) => [b.block, b.title]));
  const [asked] = useState(takeOpenStage); // etapa pedida desde Inicio
  const [open, setOpen] = useState(() => asked || currentStage(stats).id);
  // La carpeta pedida recibe la tarjeta de Inicio (transición compartida) y
  // App la pone arriba (data-scroll-target). Luego se suelta el nombre para
  // que no se anime en otras navegaciones.
  const [morph, setMorph] = useState(asked);
  useEffect(() => {
    if (!morph) return;
    const t = setTimeout(() => setMorph(null), 900);
    return () => clearTimeout(t);
  }, [morph]);
  const now = currentStage(stats).id;

  return (
    <article className="journey">
      <header className="j-hero">
        <div className="chip-row">
          <span className="chip">Recorrido</span>
          <span className="chip">A1 → C2</span>
          <span className="chip">6 etapas · 48 bloques</span>
        </div>
        <h1 className="display-xl">
          Dein <em>Weg</em> zum Deutsch
        </h1>
        <p className="j-lead">
          El camino sugerido para aprender alemán, de llegar a dominarlo. El temario sigue ordenado por gramática y por
          temas: esto solo te dice en qué orden recorrerlo y qué consigues en cada tramo.
        </p>
      </header>

      <section className="j-section">
        <div className="j-section-head">
          <h2 className="display-md">Cómo se estudia cada tema</h2>
          <span className="mono-label">Proceso · igual en todas las etapas</span>
        </div>
        <ol className="process">
          {PROCESS.map((p) => (
            <li className="process-card" key={p.n}>
              <span className="process-n">{p.n}</span>
              <span className="process-de">{p.de}</span>
              <b className="process-es">{p.es}</b>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="j-section">
        <div className="j-section-head">
          <h2 className="display-md">El camino</h2>
          <span className="mono-label">Pulsa una pestaña para abrir la etapa</span>
        </div>

        <div className="folders">
          {STAGES.map((s, i) => {
            const pr = stageProgress(s, stats);
            const isOpen = open === s.id;
            return (
              <div
                className={`folder tab-${s.tab}` + (isOpen ? " open" : "")}
                key={s.id}
                id={"etapa-" + s.id}
                style={{ "--i": i, ...(morph === s.id ? { viewTransitionName: "stage-folder" } : null) }}
                {...(asked === s.id ? { "data-scroll-target": "" } : null)}
              >
                <button className="folder-tab" onClick={() => setOpen(isOpen ? null : s.id)} aria-expanded={isOpen}>
                  <span className="folder-step">{String(i + 1).padStart(2, "0")}</span>
                  <span className="folder-name">{s.de}</span>
                </button>
                <div className="folder-band">
                  <span className="folder-es">{s.es}</span>
                  <span className="folder-meta">
                    {s.id === now && <span className="folder-now">estás aquí</span>}
                    {s.level} · {s.blocks.length} bloques
                    {pr.total > 0 && ` · ${pr.pct}%`}
                  </span>
                </div>
                {/* Siempre montado: así se puede animar la apertura (ver .folder-collapse) */}
                <div className="folder-collapse" aria-hidden={!isOpen} {...(isOpen ? {} : { inert: "" })}>
                  <div className="folder-collapse-inner">
                    <div className="folder-body">
                      <div className="folder-intro">
                        <p className="folder-goal">
                          <span className="mono-label">Al terminar podrás</span>
                          {s.goal}
                        </p>
                        <div className="chip-row">
                          {s.focus.map((f) => (
                            <span className="chip chip-solid" key={f}>
                              {f}
                            </span>
                          ))}
                        </div>
                        {pr.total > 0 && (
                          <div className="j-bar" title={`${pr.correct}/${pr.total} aciertos`}>
                            <span style={{ width: pr.pct + "%" }} />
                          </div>
                        )}
                      </div>
                      <div className="block-cards">
                        {s.blocks.map((b, k) => {
                          const st = stats[b];
                          const pct = st && st.total ? Math.round((st.correct / st.total) * 100) : null;
                          return (
                            <button className="block-card" key={b} onClick={() => onSelectBlock(b)}>
                              <span className="block-card-top">
                                <span className="block-card-num">{b}</span>
                                <span className="block-card-order">{k + 1}º</span>
                              </span>
                              <span className="block-card-title">{titles[b] || "…"}</span>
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
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="j-section">
        <div className="j-section-head">
          <h2 className="display-md">Siempre a mano</h2>
          <span className="mono-label">En cualquier etapa</span>
        </div>
        <div className="bento bento-tools">
          {TOOLS_BLOCKS.map((b) => (
            <button className="bento-card tone-cream" key={b} onClick={() => onSelectBlock(b)}>
              <span className="mono-label">Bloque {b}</span>
              <span className="bento-title">{titles[b]}</span>
            </button>
          ))}
          <button className="bento-card tone-yellow" onClick={() => onSelectBlock("verbs")}>
            <span className="mono-label">Herramienta</span>
            <span className="bento-title">Conjugador</span>
          </button>
          <button className="bento-card tone-cream" onClick={() => onSelectBlock("review")}>
            <span className="mono-label">Herramienta</span>
            <span className="bento-title">Repaso</span>
          </button>
        </div>
      </section>
    </article>
  );
}

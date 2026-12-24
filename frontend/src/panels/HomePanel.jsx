import { STAGES, currentStage, openStage, stageOf, stageProgress } from "../data/journey";
import { IconArrowRight, IconBook, IconRotate, IconStar } from "../components/Icons";
import { Suspense, lazy } from "react";
import { fmtPct } from "../format";
// «Hoy» calcula el plan con exámenes, trivia y vocabulario: va en su propio trozo.
const HomeToday = lazy(() => import("../components/HomeToday"));

// Inicio: un bento con lo que más se usa. Seguir donde lo dejaste, la etapa
// del recorrido en la que estás, el repaso pendiente y las herramientas.
export default function HomePanel({ index, stats, dueCount, lastBlock, onSelectBlock }) {
  const titles = Object.fromEntries(index.map((b) => [b.block, b.title]));
  const stage = currentStage(stats);
  const pr = stageProgress(stage, stats);
  const resume = lastBlock && titles[lastBlock] ? lastBlock : stage.blocks.find((b) => !(stats[b]?.correct > 0)) || stage.blocks[0];
  const resumeStage = stageOf(resume);

  let correct = 0,
    total = 0;
  for (const s of Object.values(stats)) (correct += s.correct), (total += s.total);
  const overall = total ? Math.round((correct / total) * 100) : 0;

  return (
    <article className="home">
      <div className="bento bento-home">
        {/* Portada */}
        <section className="bento-card tone-red home-hero">
          <div className="chip-row">
            <span className="chip chip-light">Gramática A1 → C2</span>
            <span className="chip chip-light">Voz real</span>
            <span className="chip chip-light">Hochdeutsch &amp; Schweiz</span>
          </div>
          <h1 className="display-hero">
            DEUTSCH,
            <br />
            <em>paso a paso.</em>
          </h1>
          <p className="home-hero-sub">
            48 bloques ordenados por gramática y por temas, y un recorrido que te dice por dónde seguir.
          </p>
          <div className="home-hero-actions">
            <button className="btn-pill" onClick={() => onSelectBlock(resume)}>
              {lastBlock ? "Seguir donde lo dejaste" : "Empezar"}
              <IconArrowRight size={15} />
            </button>
            <button className="btn-pill ghost" onClick={() => onSelectBlock("journey")}>
              Ver el recorrido
            </button>
          </div>
          <span className="sticker s1">Grüezi!</span>
          <span className="sticker s2">der · die · das</span>
          <span className="sticker s3">Konjunktiv II</span>
        </section>

        {/* Seguir */}
        <button className="bento-card tone-cream home-resume" onClick={() => onSelectBlock(resume)}>
          <span className="mono-label">{lastBlock ? "Seguir" : "Primer paso"}</span>
          <span className="block-card-num big">{resume}</span>
          <span className="bento-title">{titles[resume]}</span>
          {resumeStage && <span className="chip">{resumeStage.de} · {resumeStage.level}</span>}
        </button>

        {/* Etapa actual */}
        <button className={`bento-card home-stage tab-${stage.tab}`} onClick={() => onSelectBlock("journey")}>
          <span className="folder-tab mini">
            <span className="folder-name">{stage.de}</span>
          </span>
          <span className="home-stage-body">
            <span className="mono-label">Tu etapa · {stage.level}</span>
            <span className="bento-title">{stage.es}</span>
            <span className="home-stage-goal">{stage.goal}</span>
            <span className="j-bar">
              <span style={{ width: pr.pct + "%" }} />
            </span>
            <span className="mono-label">
              {pr.started} de {stage.blocks.length} bloques empezados
            </span>
          </span>
        </button>

        {/* Repaso */}
        <button className="bento-card tone-yellow home-review" onClick={() => onSelectBlock("review")}>
          <span className="bento-icon">
            <IconRotate size={18} />
          </span>
          <span className="display-num">{dueCount}</span>
          <span className="bento-title">{dueCount === 1 ? "tarjeta para repasar" : "tarjetas para repasar"}</span>
        </button>

        {/* Herramientas */}
        <button className="bento-card tone-cream" onClick={() => onSelectBlock("verbs")}>
          <span className="bento-icon">
            <IconBook size={18} />
          </span>
          <span className="bento-title">Conjugador</span>
          <span className="bento-sub">Todos los verbos, todos los modos, con ejemplos.</span>
        </button>
        <button className="bento-card tone-cream" onClick={() => onSelectBlock("highlights")}>
          <span className="bento-icon">
            <IconStar size={18} />
          </span>
          <span className="bento-title">Destacados</span>
          <span className="bento-sub">Lo que has marcado para no olvidar.</span>
        </button>
        <section className="bento-card tone-ink home-overall">
          <span className="mono-label">Dominado en total</span>
          <span className="display-num">{fmtPct(overall)}</span>
          <span className="bento-sub">
            {correct} de {total} ejercicios
          </span>
        </section>
      </div>

      {/* Hoy: el plan del día y la curiosidad del día */}
      <Suspense fallback={<div className="home-today-loading" aria-hidden="true" />}>
        <HomeToday index={index} dueCount={dueCount} />
      </Suspense>

      {/* Niveles: una tarjeta por etapa, como fichas de curso */}
      <div className="j-section-head">
        <h2 className="display-md">Las seis etapas</h2>
        <button className="link-btn" onClick={() => onSelectBlock("journey")}>
          Abrir el recorrido <IconArrowRight size={14} />
        </button>
      </div>
      <div className="level-folders">
        {STAGES.map((s, i) => {
          const p = stageProgress(s, stats);
          return (
            <button
              className={`level-folder tab-${s.tab}` + (s.id === stage.id ? " now" : "")}
              key={s.id}
              onClick={(e) => {
                // La tarjeta se expande hasta ser la carpeta abierta del
                // Recorrido (View Transitions; sin soporte, cambio normal).
                e.currentTarget.style.viewTransitionName = "stage-folder";
                document.documentElement.dataset.vtKind = "stage";
                openStage(s.id);
                onSelectBlock("journey");
              }}
              title={`Abrir ${s.de} en el recorrido`}
            >
              <span className="level-folder-tab">
                <span className="folder-step">{String(i + 1).padStart(2, "0")}</span>
                {s.level}
              </span>
              <span className="level-folder-body">
                <span className="level-card-de">{s.de}</span>
                <span className="level-card-es">{s.es}</span>
                <span className="level-folder-foot">
                  {s.id === stage.id ? <span className="folder-now">estás aquí</span> : <span>{s.blocks.length} bloques</span>}
                  <span>{fmtPct(p.pct)}</span>
                </span>
                <span className="j-bar">
                  <span style={{ width: p.pct + "%" }} />
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </article>
  );
}

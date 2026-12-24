import { jumpTo, useScrollMap } from "../scrollmap";
import { openSection, sectionState, seenSet } from "./SectionPager";
import { useShownSection } from "./ScrollCues";
import { useProgress } from "../progress";
import { stageOf } from "../data/journey";
import ProgressRing from "./ProgressRing";
import { fmtPct } from "../format";

// Mapa de lectura (columna derecha en pantallas anchas). Tres escalas a la
// vez, de lo cercano a lo lejano:
//   1. En este epígrafe — sus apartados; el actual se marca y la pista se
//      rellena con lo leído (--read).
//   2. En este capítulo — los epígrafes, con su estado y el que tienes abierto.
//   3. En el temario — dónde está el capítulo en el conjunto y lo que llevas.
export default function ReadingRail({ block, index, stats, next, onSelectBlock }) {
  const { landmarks, current, ready } = useScrollMap();
  const { getVal } = useProgress();
  const shown = useShownSection();

  const secs = block.sections;
  const activeIdx = shown?.block === block.block ? shown.idx : secs[0]?.idx;
  const ai = Math.max(0, secs.findIndex((s) => s.idx === activeIdx));
  const seen = seenSet();
  const nextSec = secs[ai + 1];

  const pos = index.findIndex((b) => b.block === block.block);
  const stage = stageOf(block.block);
  let correct = 0,
    total = 0;
  for (const s of Object.values(stats)) (correct += s.correct), (total += s.total);
  const overall = total ? Math.round((correct / total) * 100) : 0;
  const curLm = landmarks.findIndex((l) => l.key === current);

  return (
    <aside className="rail" aria-label="Mapa de lectura">
      <div className="rail-inner">
        {/* 1 · epígrafe */}
        <section className="rail-sec">
          <h2 className="rail-label">
            <span>En este epígrafe</span>
            <span className="rail-read" aria-hidden="true" />
          </h2>
          <p className="rail-now">
            <span className="rail-idx">{activeIdx}</span>
            {secs[ai]?.title}
          </p>
          {landmarks.length > 0 && (
            <ol className="rail-lms">
              {landmarks.map((l, i) => (
                <li key={l.key} className={"rail-lm lv-" + l.level + (i < curLm ? " is-past" : "") + (l.key === current ? " is-now" : "")}>
                  <button onClick={() => jumpTo(l.key)} aria-current={l.key === current ? "location" : undefined}>
                    {l.label}
                  </button>
                </li>
              ))}
            </ol>
          )}
          {nextSec && (
            <button className={"rail-next" + (ready ? " is-ready" : "")} onClick={() => openSection(nextSec.idx)}>
              <span>Siguiente</span>
              <b>
                {nextSec.idx} {nextSec.title}
              </b>
            </button>
          )}
        </section>

        {/* 2 · capítulo */}
        <section className="rail-sec">
          <h2 className="rail-label">
            <span>En este capítulo</span>
            <span className="rail-count">
              {ai + 1}/{secs.length}
            </span>
          </h2>
          <ol className="rail-secs">
            {secs.map((s, i) => {
              const st = sectionState(s, getVal, seen);
              const on = i === ai;
              return (
                <li key={s.idx}>
                  <button
                    className={"rail-chip is-" + st + (on ? " is-now" : "")}
                    onClick={() => openSection(s.idx)}
                    aria-current={on ? "location" : undefined}
                    title={s.title}
                  >
                    <span className="rail-dot" aria-hidden="true" />
                    <span className="rail-chip-idx">{s.idx}</span>
                    <span className="rail-chip-t">{s.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>

        {/* 3 · temario */}
        <section className="rail-sec rail-global">
          <h2 className="rail-label">
            <span>En el temario</span>
            <span className="rail-count" title={`Capítulo ${block.block} de ${index[index.length - 1]?.block}`}>
              {block.block} / {index[index.length - 1]?.block}
            </span>
          </h2>
          <div className="rail-strip" aria-hidden="true">
            {index.map((b, i) => {
              const st = stats[b.block];
              const done = st && st.total && st.correct / st.total >= 0.8;
              const begun = st && st.correct > 0;
              return <span key={b.block} className={(i === pos ? "is-now" : done ? "is-done" : begun ? "is-begun" : "") + (i < pos ? " is-before" : "")} />;
            })}
          </div>
          <div className="rail-overall">
            <ProgressRing pct={overall} size={30} stroke={3.5} />
            <span>
              <b>{fmtPct(overall)}</b> del temario dominado
              {stage && (
                <>
                  <br />
                  Etapa: {stage.de} · {stage.level}
                </>
              )}
            </span>
          </div>
          {next && (
            <button className={"rail-chapter" + (ready && !nextSec ? " is-ready" : "")} onClick={() => onSelectBlock(next.block)}>
              <span>Capítulo siguiente</span>
              <b>
                {next.block} · {next.title}
              </b>
            </button>
          )}
        </section>
      </div>
    </aside>
  );
}

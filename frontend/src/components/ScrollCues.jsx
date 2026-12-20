import { useEffect, useState } from "react";
import { scrollToTop, useScrollMap } from "../scrollmap";
import { sectionState, seenSet, shownSection } from "./SectionPager";
import { useProgress } from "../progress";

// Epígrafe abierto según el paginador (lo avisa con «section-shown»).
export function useShownSection() {
  const [shown, setShown] = useState(shownSection);
  useEffect(() => {
    const on = (e) => setShown(e.detail);
    window.addEventListener("section-shown", on);
    // El paginador puede haber avisado antes de que esto escuchara.
    setShown(shownSection);
    return () => window.removeEventListener("section-shown", on);
  }, []);
  return shown;
}

// Barra superior, cuando la cabecera del capítulo ya no se ve: el epígrafe
// abierto junto al capítulo y una tira con un tramo por epígrafe. Los
// terminados van llenos y el actual se rellena a medida que lees (--read).
export function TopbarMeter({ block }) {
  const heroOut = useScrollMap((s) => s.heroOut);
  const shown = useShownSection();
  const { getVal } = useProgress();
  if (!block || shown?.block !== block.block) return null;
  const secs = block.sections;
  const i = secs.findIndex((s) => s.idx === shown.idx);
  if (i < 0) return null;
  const seen = seenSet();
  return (
    <div className={"tb-meter" + (heroOut ? " is-on" : "")} aria-hidden={!heroOut}>
      <span className="tb-sec" key={shown.idx}>
        <span className="tb-sec-idx">{shown.idx}</span>
        <span className="tb-sec-t">{secs[i].title}</span>
      </span>
      <span className="tb-track" title={`Epígrafe ${i + 1} de ${secs.length}`}>
        {secs.map((s, k) => (
          <span key={s.idx} className={"tb-seg" + (k === i ? " is-now" : sectionState(s, getVal, seen) === "done" ? " is-done" : k < i ? " is-past" : "")} />
        ))}
      </span>
      <span className="tb-count">
        {i + 1}/{secs.length}
      </span>
    </div>
  );
}

// Botón para volver arriba: aparece al bajar y su anillo marca cuánto de la
// página llevas (--page).
export function BackToTop() {
  const scrolled = useScrollMap((s) => s.scrolled);
  return (
    <button className={"to-top" + (scrolled ? " is-on" : "")} onClick={scrollToTop} aria-label="Volver arriba" title="Volver arriba" tabIndex={scrolled ? 0 : -1} aria-hidden={!scrolled}>
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle className="to-top-bg" cx="20" cy="20" r="17" />
        <circle className="to-top-ring" cx="20" cy="20" r="17" pathLength="100" />
        <path d="M20 26V14m0 0-5 5m5-5 5 5" />
      </svg>
    </button>
  );
}

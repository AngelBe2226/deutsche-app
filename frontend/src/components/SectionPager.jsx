import { useEffect, useRef, useState } from "react";
import { useScrollMap } from "../scrollmap";
import SectionCard from "./SectionCard";
import Pager from "./Pager";
import { IconArrowRight, IconChevronLeft } from "./Icons";

// Epígrafes paginados: uno cada vez. Arriba, una tira de pestañas con todos
// los epígrafes del capítulo (✓ los terminados); abajo, «← Anterior /
// Siguiente →». Recuerda el último epígrafe abierto de cada capítulo.
// El menú, el buscador, Destacados y Repaso abren el epígrafe exacto con
// openSection() (ver App.goToSection).

const lastKey = (b) => "sec:last:" + b;
const seenKey = "sec:seen";
const read = (k) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const write = (k, v) => {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* sin almacenamiento: no pasa nada */
  }
};
export const seenSet = () => new Set((read(seenKey) || "").split(",").filter(Boolean));

// Petición pendiente de abrir un epígrafe (si el capítulo aún no está
// cargado, la recoge el SectionPager al montarse).
let pendingIdx = null;
// Epígrafe que se está viendo ahora (lo lee el menú lateral para resaltarlo).
export let shownSection = null;
export function openSection(idx) {
  pendingIdx = idx;
  window.dispatchEvent(new CustomEvent("open-section", { detail: idx }));
}

// ✓ cuando todas las preguntas tienen respuesta; si no tiene preguntas, al
// haberlo abierto alguna vez.
export function sectionState(s, getVal, seen) {
  const qs = s.quiz || [];
  if (!qs.length) return seen.has(s.idx) ? "done" : "todo";
  const n = qs.filter((q) => getVal(q.id) !== null).length;
  return n === 0 ? "todo" : n === qs.length ? "done" : "started";
}

export default function SectionPager({ block, getVal, prevBlock, nextBlock, onSelectBlock }) {
  const secs = block.sections;
  const belongs = (idx) => !!idx && secs.some((s) => s.idx === idx);

  // (El inicializador no consume la petición: en modo estricto React lo
  // ejecuta dos veces. Se vacía en el efecto de montaje.)
  const [active, setActive] = useState(() => {
    if (belongs(pendingIdx)) return pendingIdx;
    const last = read(lastKey(block.block));
    return belongs(last) ? last : secs[0]?.idx;
  });
  const [seen, setSeen] = useState(seenSet);
  const ready = useScrollMap((s) => s.ready);
  const topRef = useRef(null);
  const chipsRef = useRef(null);
  const sectionsRef = useRef(null);
  const ghostRef = useRef(null);
  const wantScroll = useRef(false);
  const [dir, setDir] = useState(null);

  // Paso de epígrafe con deslizamiento lateral según el sentido: el
  // epígrafe que se va (una copia estática de su HTML, sin React) sale hacia
  // un lado mientras el nuevo entra por el otro.
  const activeRef = useRef(active);
  activeRef.current = active;
  const change = (idx) => {
    const from = secs.findIndex((s) => s.idx === activeRef.current);
    const to = secs.findIndex((s) => s.idx === idx);
    if (to < 0 || to === from) return;
    const d = to > from ? "next" : "prev";
    const box = ghostRef.current;
    const card = sectionsRef.current?.querySelector(":scope > .section-card");
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (box && card && !reduce) {
      const ghost = card.cloneNode(true);
      ghost.removeAttribute("id");
      ghost.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
      box.replaceChildren(ghost);
      box.dataset.dir = d;
      box.classList.remove("run");
      void box.offsetWidth; // reinicia la animación si se encadenan pasos
      box.classList.add("run");
    }
    setDir(reduce ? null : d);
    setActive(idx);
  };

  useEffect(() => {
    if (belongs(pendingIdx)) pendingIdx = null;
    const onOpen = (e) => {
      if (!belongs(e.detail)) return;
      pendingIdx = null;
      wantScroll.current = true;
      change(e.detail);
    };
    window.addEventListener("open-section", onOpen);
    return () => window.removeEventListener("open-section", onOpen);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [block.block]);

  useEffect(() => {
    if (!active) return;
    write(lastKey(block.block), active);
    shownSection = { block: block.block, idx: active };
    window.dispatchEvent(new CustomEvent("section-shown", { detail: shownSection }));
    if (!seen.has(active)) {
      const s = new Set(seen).add(active);
      write(seenKey, [...s].join(","));
      setSeen(s);
    }
    if (wantScroll.current) {
      wantScroll.current = false;
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    const chip = chipsRef.current?.querySelector(".sec-chip.active");
    if (chip && chipsRef.current) {
      const box = chipsRef.current;
      box.scrollTo({ left: chip.offsetLeft - box.clientWidth / 2 + chip.clientWidth / 2, behavior: "smooth" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, block.block]);

  useEffect(
    () => () => {
      shownSection = null;
      window.dispatchEvent(new CustomEvent("section-shown", { detail: null }));
    },
    [block.block]
  );

  if (!secs.length) return null;
  const i = Math.max(0, secs.findIndex((s) => s.idx === active));
  const cur = secs[i];
  const prev = secs[i - 1];
  const next = secs[i + 1];
  const go = (idx) => {
    wantScroll.current = true;
    change(idx);
  };

  return (
    <div className="sec-pager" ref={topRef}>
      <nav className="sec-index" aria-label="Epígrafes del capítulo">
        <span className="sec-index-label mono-label">
          Epígrafe {i + 1} de {secs.length}
        </span>
        <div className="sec-chips" ref={chipsRef} role="tablist">
          {secs.map((s) => {
            const st = sectionState(s, getVal, seen);
            const on = s.idx === cur.idx;
            return (
              <button
                key={s.idx}
                role="tab"
                aria-selected={on}
                className={"sec-chip is-" + st + (on ? " active" : "")}
                onClick={() => go(s.idx)}
                title={s.title}
              >
                <span className="sec-chip-idx">{s.idx}</span>
                <span className="sec-chip-title">{s.title}</span>
                {st === "done" && (
                  <span className="sec-chip-ok" aria-label="terminado">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      <div className="sections sec-slide" ref={sectionsRef} data-dir={dir || undefined}>
        <SectionCard key={cur.idx} section={cur} />
        <div
          className="sec-ghost"
          ref={ghostRef}
          aria-hidden="true"
          inert=""
          onAnimationEnd={(e) => e.target === ghostRef.current && ghostRef.current.replaceChildren()}
        />
      </div>

      <nav className="sec-nav" aria-label="Pasar de epígrafe">
        {prev ? (
          <button className="sec-nav-btn prev" onClick={() => go(prev.idx)}>
            <span className="sec-nav-dir">
              <IconChevronLeft size={14} /> Anterior
            </span>
            <span className="sec-nav-title">
              <span className="sec-nav-idx">{prev.idx}</span> {prev.title}
            </span>
          </button>
        ) : (
          <span />
        )}
        {next ? (
          <button className={"sec-nav-btn next" + (ready ? " is-ready" : "")} onClick={() => go(next.idx)}>
            <span className="sec-nav-dir">
              Siguiente <IconArrowRight size={14} />
            </span>
            <span className="sec-nav-title">
              <span className="sec-nav-idx">{next.idx}</span> {next.title}
            </span>
          </button>
        ) : (
          <span className="sec-nav-end mono-label">Fin del capítulo</span>
        )}
      </nav>

      {/* Al terminar el capítulo, el paso al siguiente capítulo. */}
      {!next && <Pager prev={prevBlock} next={nextBlock} onSelectBlock={onSelectBlock} />}
    </div>
  );
}

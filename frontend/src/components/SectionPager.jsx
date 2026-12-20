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
  const wantScroll = useRef(false);

  useEffect(() => {
    if (belongs(pendingIdx)) pendingIdx = null;
    const onOpen = (e) => {
      if (!belongs(e.detail)) return;
      pendingIdx = null;
      wantScroll.current = true;
      setActive(e.detail);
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
    setActive(idx);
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

      <div className="sections">
        <SectionCard key={cur.idx} section={cur} />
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

import { useEffect, useState } from "react";
import { api } from "../api";
import { shownSection } from "./SectionPager";
import ProgressRing from "./ProgressRing";
import { EXTRA_PANELS, MENU_GROUPS, NON_GRAMMAR } from "../data/menu";
import { AUTH_ENABLED, useAuth } from "../auth";
import {
  IconBook,
  IconCards,
  IconChevronRight,
  IconClock,
  IconFeather,
  IconGlobe,
  IconHeadphones,
  IconLayers,
  IconMic,
  IconPen,
  IconRotate,
  IconSearch,
  IconStar,
  IconTarget, IconGauge, IconRoute, IconSparkle, IconChat, IconSpell,
  IconWave,
} from "./Icons";
import { fmtPct } from "../format";

const PANEL_ICONS = {
  clock: IconClock,
  cards: IconCards,
  headphones: IconHeadphones,
  mic: IconMic,
  globe: IconGlobe,
  feather: IconFeather,
  pen: IconPen,
  book: IconBook,
  wave: IconWave,
  target: IconTarget,
  gauge: IconGauge,
  sparkle: IconSparkle,
  chat: IconChat,
  spell: IconSpell,
  route: IconRoute,
};

// Menú por apartados (data/menu.js): Práctica, Temario (gramática),
// Vocabulario, Comunicación y profesión, Pronunciación y escucha, Lectura y
// escritura y Anexo. Sidebar en cascada: cada capítulo (bloque) tiene un chevrón para desplegar
// sus epígrafes. Acordeón: al abrir uno se cierra el que estuviera abierto.
export default function Sidebar({
  index,
  current,
  stats,
  dueCount = 0,
  onSelectBlock,
  onGoToSection,
  onOpenSearch,
}) {
  const [expanded, setExpanded] = useState(current);
  const [secCache, setSecCache] = useState({});
  // Epígrafe abierto en el contenido: se resalta en la lista del capítulo.
  const [shown, setShown] = useState(shownSection);
  useEffect(() => {
    const on = (e) => setShown(e.detail);
    window.addEventListener("section-shown", on);
    setShown(shownSection);
    return () => window.removeEventListener("section-shown", on);
  }, []);
  // Mantener a la vista el epígrafe resaltado.
  useEffect(() => {
    requestAnimationFrame(() =>
      document.querySelector(".nav-sub.current")?.scrollIntoView({ block: "nearest" })
    );
  }, [shown, secCache]);
  const { session, signOut } = useAuth();

  // El capítulo actual se abre solo al cambiar de bloque, y la lista se
  // desplaza para que quede a la vista (útil al saltar desde ⌘K o el pager).
  useEffect(() => {
    setExpanded(current);
    requestAnimationFrame(() =>
      document.querySelector(".nav-row.current")?.scrollIntoView({ block: "nearest" })
    );
  }, [current]);

  // Carga perezosa de los epígrafes del capítulo abierto.
  useEffect(() => {
    if (expanded && /^\d+$/.test(expanded) && !secCache[expanded]) {
      api
        .getBlock(expanded)
        .then((d) =>
          setSecCache((c) => ({
            ...c,
            [expanded]: d.sections.map((s) => ({ idx: s.idx, title: s.title })),
          }))
        )
        .catch(() => {});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expanded]);

  const toggle = (block) => setExpanded((prev) => (prev === block ? null : block));

  // Apartados plegables: se recuerda cuáles están cerrados; el del contenido
  // abierto se despliega solo.
  const groupOf = (id) => {
    if (id === "review") return "practice";
    if (id === "verbs") return "annex";
    if (id === "temario") return "grammar";
    const panel = EXTRA_PANELS.find((p) => p.id === id);
    if (panel) return panel.group;
    const g = MENU_GROUPS.find((g) => g.blocks?.includes(id));
    if (g) return g.id;
    return /^\d+$/.test(id || "") ? "grammar" : null;
  };
  const [closed, setClosed] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("nav:closed") || "null");
      if (Array.isArray(saved)) return new Set(saved);
    } catch {
      /* sin almacenamiento */
    }
    // Primera vez: abiertos Práctica y el apartado de lo que se está viendo.
    return new Set(MENU_GROUPS.map((g) => g.id).filter((id) => id !== "practice" && id !== groupOf(current)));
  });
  const saveClosed = (set) => {
    setClosed(set);
    try {
      localStorage.setItem("nav:closed", JSON.stringify([...set]));
    } catch {
      /* sin almacenamiento */
    }
  };
  const toggleGroup = (id) => {
    const next = new Set(closed);
    next.has(id) ? next.delete(id) : next.add(id);
    saveClosed(next);
  };
  useEffect(() => {
    const g = groupOf(current);
    if (g && closed.has(g)) {
      const next = new Set(closed);
      next.delete(g);
      saveClosed(next);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);
  const allClosed = MENU_GROUPS.every((g) => closed.has(g.id));
  const foldAll = () => saveClosed(allClosed ? new Set() : new Set(MENU_GROUPS.map((g) => g.id).filter((id) => id !== groupOf(current))));

  // Progreso global (todos los bloques con quizzes).
  let correct = 0,
    total = 0;
  for (const s of Object.values(stats)) {
    correct += s.correct;
    total += s.total;
  }
  const overall = total ? Math.round((correct / total) * 100) : 0;

  // Un capítulo del menú: fila con su número + epígrafes desplegables.
  const chapter = (b) => {
    const open = expanded === b.block;
    const sections = secCache[b.block];
    const st = stats[b.block];
    const pct = st && st.total ? Math.round((st.correct / st.total) * 100) : null;
    return (
      <div className={"nav-chapter" + (open ? " open" : "")} key={b.block}>
        <div className={"nav-row" + (b.block === current ? " current" : "")}>
          <button className="nav-item" onClick={() => onSelectBlock(b.block)}>
            <span className="nav-num">{b.block}</span>
            <span className="nav-title">{b.title}</span>
            {pct !== null && (
              <span className="nav-ring" title={`${st.correct}/${st.total} aciertos`}>
                <ProgressRing pct={pct} size={16} stroke={2.2} />
              </span>
            )}
          </button>
          <button
            className="nav-chevron"
            aria-expanded={open}
            aria-label={open ? "Contraer capítulo" : "Expandir capítulo"}
            onClick={() => toggle(b.block)}
          >
            <IconChevronRight size={14} className="chev" />
          </button>
        </div>

        {open && (
          <div className="nav-sections">
            {sections ? (
              sections.map((s) => {
                const on = shown && shown.block === b.block && shown.idx === s.idx;
                return (
                  <button
                    key={s.idx}
                    className={"nav-sub" + (on ? " current" : "")}
                    aria-current={on ? "location" : undefined}
                    onClick={() => onGoToSection(b.block, s.idx)}
                  >
                    <span className="sub-idx">{s.idx}</span>
                    <span className="sub-title">{s.title}</span>
                  </button>
                );
              })
            ) : (
              <div className="nav-sub muted">Cargando…</div>
            )}
          </div>
        )}
      </div>
    );
  };
  const byNum = Object.fromEntries(index.map((b) => [b.block, b]));
  const grammar = index.filter((b) => !NON_GRAMMAR.has(b.block));

  return (
    <>
      <div className="sidebar-top">
        <button className="search-trigger" onClick={onOpenSearch}>
          <IconSearch size={15} />
          <span>Buscar tema…</span>
          <kbd>⌘K</kbd>
        </button>

        <div className="nav-pins">
          <button
            className={"nav-pin" + (current === "home" ? " current" : "")}
            onClick={() => onSelectBlock("home")}
          >
            <IconLayers size={16} />
            Inicio
          </button>
          <button
            className={"nav-pin" + (current === "journey" ? " current" : "")}
            onClick={() => onSelectBlock("journey")}
          >
            <IconTarget size={16} />
            Recorrido
          </button>
          <button
            className={"nav-pin" + (current === "highlights" ? " current" : "")}
            onClick={() => onSelectBlock("highlights")}
          >
            <IconStar size={16} filled={current === "highlights"} />
            Destacados
          </button>
        </div>
      </div>

      <div className="nav-groups-head">
        <span>Apartados</span>
        <button className="nav-fold-all" onClick={foldAll}>
          {allClosed ? "Desplegar todo" : "Plegar todo"}
        </button>
      </div>

      {MENU_GROUPS.map((g) => {
        const open = !closed.has(g.id);
        const extras = EXTRA_PANELS.filter((p) => p.group === g.id);
        const chapters = g.blocks ? g.blocks.map((n) => byNum[n]).filter(Boolean) : grammar;
        const count = extras.length + chapters.length + (g.id === "practice" || g.id === "annex" ? 1 : 0);
        const hasCurrent = groupOf(current) === g.id;
        return (
          <div className={"nav-group nav-group-" + g.id + (open ? " is-open" : "") + (hasCurrent ? " has-current" : "")} key={g.id}>
            <div className="nav-head">
              <button className="nav-label nav-toggle" aria-expanded={open} onClick={() => toggleGroup(g.id)}>
                <span className="nav-dot" aria-hidden="true" />
                <span className="nav-head-label">{g.label}</span>
                {!open && g.id === "practice" && dueCount > 0 ? (
                  <span className="nav-badge">{dueCount}</span>
                ) : (
                  <span className="nav-count">{count}</span>
                )}
                <IconChevronRight size={13} className="nav-head-chev" />
              </button>
              {g.id === "grammar" && (
                <button className={"nav-head-link" + (current === "temario" ? " current" : "")} onClick={() => onSelectBlock("temario")} title="Ver todo el temario por temas">
                  Ver por temas
                </button>
              )}
            </div>
            <div className="nav-fold" {...(open ? {} : { inert: "" })}>
              <div className="nav-fold-inner">
                {g.id === "practice" && (
                  <button className={"nav-pin" + (current === "review" ? " current" : "")} onClick={() => onSelectBlock("review")}>
                    <IconRotate size={16} />
                    Repaso
                    {dueCount > 0 && <span className="nav-badge">{dueCount}</span>}
                  </button>
                )}
                {g.id === "annex" && (
                  <button className={"nav-pin" + (current === "verbs" ? " current" : "")} onClick={() => onSelectBlock("verbs")}>
                    <IconBook size={16} />
                    Conjugador
                  </button>
                )}
                {extras.map((p) => {
                  const Icon = PANEL_ICONS[p.icon] || IconBook;
                  return (
                    <button key={p.id} className={"nav-pin" + (current === p.id ? " current" : "")} onClick={() => onSelectBlock(p.id)} title={p.label}>
                      <Icon size={16} />
                      {p.short || p.label}
                    </button>
                  );
                })}
                <nav className="toc">{chapters.map(chapter)}</nav>
              </div>
            </div>
          </div>
        );
      })}

      <div className="sidebar-foot">
        <div className="foot-card">
          <ProgressRing pct={overall} size={40} stroke={4} />
          <div>
            <div className="foot-title">{fmtPct(overall)} dominado</div>
            <div className="foot-sub">
              {correct} de {total} ejercicios
            </div>
          </div>
        </div>
        {AUTH_ENABLED && session && (
          <div className="foot-user">
            <span className="foot-email" title={session.user.email}>
              {session.user.email}
            </span>
            <button className="foot-signout" onClick={signOut}>
              Salir
            </button>
          </div>
        )}
      </div>
    </>
  );
}

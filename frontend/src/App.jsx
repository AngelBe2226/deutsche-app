import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { api } from "./api";
import { useProgress } from "./progress";
import { useAllBlocks, useBlockStats, useBlockSummary } from "./useAllBlocks";
import Sidebar from "./components/Sidebar";
import BlockPage from "./components/BlockPage";
import { openSection } from "./components/SectionPager";
import { startScrollMap } from "./scrollmap";
import { BackToTop, TopbarMeter } from "./components/ScrollCues";
import CommandPalette from "./components/CommandPalette";
import MiniPlayer from "./components/MiniPlayer";
import SyncBadge from "./components/SyncBadge";
import { viewTransition } from "./viewTransition";
import { GradientDefs } from "./components/ProgressRing";
import { IconMenu, IconMoon, IconSearch, IconSun, IconClose, IconSpeaker, IconTurtle } from "./components/Icons";
import { toggleSpeed, useTTS } from "./tts";
import PracticePage from "./panels/PracticePage";
const HighlightsPanel = lazy(() => import("./panels/HighlightsPanel"));
const ReviewPanel = lazy(() => import("./panels/ReviewPanel"));
const VerbsPanel = lazy(() => import("./panels/VerbsPanel"));
import HomePanel from "./panels/HomePanel";
import JourneyPanel from "./panels/JourneyPanel";
const TemarioPanel = lazy(() => import("./panels/TemarioPanel"));
import ExtraPanel from "./panels/ExtraPanel";
import { EXTRA_PANELS, EXTRA_TITLES } from "./data/menu";
import WordTip from "./components/WordTip";
import MacImportBanner from "./components/MacImportBanner";
import { onOpenVerb } from "./verbs";
import { onGoTo } from "./navigate";
import { summarize, useReviewItems } from "./srs";

// Bloque que funciona como panel de práctica (widgets en vivo, no contenido).
const PRACTICE_BLOCK = "20";
// Vistas que no son bloques de contenido (no se piden al backend).
const PANELS = new Set(["home", "journey", "temario", "highlights", "review", "verbs", ...EXTRA_PANELS.map((p) => p.id)]);
const PANEL_TITLES = { home: "Inicio", journey: "Recorrido", temario: "Temario", highlights: "Destacados", review: "Repaso", verbs: "Conjugador", ...EXTRA_TITLES };

// Último bloque abierto (comodidad por navegador para «Seguir donde lo dejaste»).
const readLast = () => {
  try {
    return localStorage.getItem("lastBlock");
  } catch {
    return null;
  }
};

// Página actual en la URL («#/24», «#/journey»; Inicio sin hash): al recargar
// se vuelve a la misma página, y Atrás/Adelante del navegador funcionan.
// Solo se usan hashes que empiezan por «#/» (los de Supabase no se tocan).
const VIEW_RE = /^#\/([\w-]+)$/;
function viewFromHash() {
  const m = VIEW_RE.exec(window.location.hash);
  return m ? m[1] : "home";
}
function writeHash(view) {
  const has = VIEW_RE.test(window.location.hash);
  if (view === "home") {
    if (has) history.pushState(null, "", window.location.pathname + window.location.search);
  } else if (window.location.hash !== "#/" + view) {
    history.pushState(null, "", "#/" + view);
  }
}
// Posición de lectura al recargar (solo para la misma página).
const SCROLL_KEY = "view:scroll";
function takeSavedScroll(view) {
  try {
    // Sin borrar aquí: en modo estricto React evalúa esto dos veces.
    const v = JSON.parse(sessionStorage.getItem(SCROLL_KEY) || "null");
    return v && v.view === view ? v.top : null;
  } catch {
    return null;
  }
}

// Abre un epígrafe concreto: el paginador de epígrafes (SectionPager) lo
// muestra y lo lleva a la vista. En las páginas que no paginan (práctica),
// basta con desplazarse hasta él.
function scrollToSection(idx) {
  openSection(idx);
  requestAnimationFrame(() => {
    const el = document.getElementById("sec-" + idx.replace(/\./g, "-"));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

// Tema: "light" | "dark" | null (= seguir al sistema). Se guarda por navegador.
function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || null);
  const systemDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = theme ? theme === "dark" : systemDark();

  // Sin elección guardada, seguir los cambios del sistema en vivo.
  const [, setSys] = useState(0);
  useEffect(() => {
    if (theme) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const on = () => setSys((n) => n + 1);
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, [theme]);

  // La barra del navegador / del sistema con el mismo fondo que la app.
  useEffect(() => {
    const bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta && bg) meta.setAttribute("content", bg);
  });

  const toggle = useCallback(() => {
    const next = isDark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* sin almacenamiento: el tema dura hasta recargar */
    }
    setTheme(next);
  }, [isDark]);

  return { isDark, toggle };
}

function Skeleton() {
  return (
    <div className="skeleton" aria-busy="true" aria-label="Cargando">
      <div className="sk sk-pill" />
      <div className="sk sk-title" />
      <div className="sk sk-line" />
      <div className="sk sk-line short" />
      <div className="sk-grid">
        <div className="sk sk-card" />
        <div className="sk sk-card" />
        <div className="sk sk-card" />
      </div>
      <div className="sk sk-block" />
    </div>
  );
}

export default function App() {
  const { loaded, resetPrefix } = useProgress();
  const [index, setIndex] = useState([]);
  const [current, setCurrent] = useState(viewFromHash);
  const [initialScroll] = useState(() => takeSavedScroll(viewFromHash()));
  const savedScroll = useRef(initialScroll);
  const navSeq = useRef(0);
  const [lastBlock, setLastBlock] = useState(readLast);
  const [block, setBlock] = useState(null);
  const [loadingBlock, setLoadingBlock] = useState(true);
  const [navOpen, setNavOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [retry, setRetry] = useState(0); // «Reintentar» tras un fallo de carga
  const [verbTarget, setVerbTarget] = useState(null);
  const pendingSection = useRef(null);
  const contentRef = useRef(null);
  const { isDark, toggle: toggleTheme } = useTheme();
  const tts = useTTS();

  // Estadísticas y repaso pendiente salen del índice ligero; los bloques
  // completos solo se piden para el buscador y el Repaso (o si no hay índice).
  const summary = useBlockSummary();
  const needFull = summary === null || cmdOpen || current === "review";
  const allBlocks = useAllBlocks(index, needFull);
  const statBlocks = allBlocks || summary;
  const stats = useBlockStats(statBlocks);
  const reviewItems = useReviewItems(statBlocks);
  const dueCount = summarize(reviewItems).due;

  // Mapa de lectura: progreso y apartado actual mientras haces scroll.
  useEffect(() => contentRef.current && startScrollMap(contentRef.current), []);
  const scrollContentTop = () => contentRef.current?.scrollTo({ top: 0 });

  useEffect(() => {
    api.listBlocks().then(setIndex).catch(() => setIndex([]));
  }, []);

  useEffect(() => writeHash(current), [current]);
  useEffect(() => {
    const onPop = () => viewTransition(() => setCurrent(viewFromHash()));
    const onHide = () => {
      try {
        sessionStorage.setItem(SCROLL_KEY, JSON.stringify({ view: viewFromHash(), top: contentRef.current?.scrollTop || 0 }));
      } catch {
        /* sin almacenamiento: se recarga arriba del todo */
      }
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("pagehide", onHide);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("pagehide", onHide);
    };
  }, []);

  // Tras recargar, vuelve a la posición en la que estabas (el contenido
  // diferido puede tardar un poco en tener su altura: se reintenta).
  const restoredView = useRef(null); // evita que una segunda carga lo deshaga
  function restoreScroll() {
    if (restoredView.current === current) return true;
    const top = savedScroll.current;
    savedScroll.current = null;
    try {
      sessionStorage.removeItem(SCROLL_KEY);
    } catch {
      /* nada */
    }
    const el = contentRef.current;
    if (top == null || !el) return false;
    restoredView.current = current;
    let tries = 0;
    const tick = () => {
      if (el.scrollHeight - el.clientHeight >= top || tries++ > 40) el.scrollTo({ top });
      else setTimeout(tick, 50);
    };
    tick();
    return true;
  }

  // Enlaces internos (plan de estudio, etc.)
  useEffect(
    () =>
      onGoTo((block, idx) => {
        if (idx) goToSectionRef.current(block, idx);
        else {
          setNavOpen(false);
          setCurrent(block);
        }
      }),
    []
  );

  // «Ver conjugación» desde el tooltip de cualquier palabra.
  useEffect(
    () =>
      onOpenVerb((lemma) => {
        setNavOpen(false);
        setVerbTarget(lemma + "#" + Date.now()); // nonce: reabrir el mismo verbo también salta
        setCurrent("verbs");
      }),
    []
  );

  // ⌘K / Ctrl+K abre el buscador desde cualquier sitio.
  useEffect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (restoredView.current && restoredView.current !== current) restoredView.current = null;
    if (/^\d+$/.test(current)) {
      setLastBlock(current);
      try {
        localStorage.setItem("lastBlock", current);
      } catch {
        /* sin almacenamiento: solo se pierde el atajo de Inicio */
      }
    }
    if (PANELS.has(current)) {
      setBlock(null);
      setLoadingBlock(false);
      // En el acto (no en el siguiente fotograma), para que la transición
      // capture ya la posición final. Un panel puede pedir otro destino
      // (p. ej. la etapa abierta desde Inicio) con data-scroll-target.
      if (restoreScroll()) return;
      const target = contentRef.current?.querySelector("[data-scroll-target]");
      if (target) target.scrollIntoView({ block: "start" });
      else scrollContentTop();
      return;
    }
    // El bloque ya llegó con la navegación (selectBlock lo pide antes de la
    // transición): se pinta ya, en el mismo fotograma que captura la
    // transición, sin esqueleto intermedio ni salto al terminar.
    if (block && block.block === current) {
      setLoadingBlock(false);
      if (pendingSection.current) {
        scrollToSection(pendingSection.current);
        pendingSection.current = null;
      } else scrollContentTop();
      return;
    }
    setLoadingBlock(true);
    api
      .getBlock(current)
      .then((data) => {
        setBlock(data);
        // After the new block renders, jump to a requested section or the top.
        requestAnimationFrame(() => {
          if (restoreScroll()) return;
          if (pendingSection.current) {
            scrollToSection(pendingSection.current);
            pendingSection.current = null;
          } else {
            scrollContentTop();
          }
        });
      })
      .catch(() => setBlock(null))
      .finally(() => setLoadingBlock(false));
  }, [current, retry]);

  function selectBlock(b) {
    const seq = ++navSeq.current;
    const go = (data) =>
      viewTransition(() => {
        setNavOpen(false);
        if (data) setBlock(data);
        setCurrent(b);
      });
    if (PANELS.has(b) || b === current) return go(null);
    // Un capítulo se pide primero (la página sigue respondiendo) y la
    // transición empieza con él ya listo. Si entretanto se pulsa otra cosa,
    // esta navegación se descarta.
    // Si tarda más de 300 ms, se navega igualmente (con su esqueleto) para
    // que el clic responda siempre.
    const wait = new Promise((r) => setTimeout(() => r(null), 300));
    Promise.race([api.getBlock(b).catch(() => null), wait]).then((data) => seq === navSeq.current && go(data));
  }

  const goToSectionRef = useRef(null);
  goToSectionRef.current = (b, i) => goToSection(b, i);

  function goToSection(targetBlock, idx) {
    navSeq.current++; // anula una navegación de selectBlock aún pendiente
    setNavOpen(false);
    if (targetBlock === current) {
      scrollToSection(idx); // already loaded — scroll now
    } else {
      openSection(idx); // el SectionPager del bloque nuevo lo abre al montarse
      pendingSection.current = idx; // y se desplaza cuando ya está pintado
      setCurrent(targetBlock);
    }
  }

  async function handleReset() {
    if (!window.confirm("¿Borrar tu progreso y respuestas de este bloque?")) return;
    await resetPrefix("b" + current + "-");
    // Las flashcards de Redewendungen viven en el bloque 16 y en el panel de práctica.
    if (current === "16" || current === PRACTICE_BLOCK) await resetPrefix("idiom:");
  }

  const pos = index.findIndex((b) => b.block === current);
  const prev = pos > 0 ? index[pos - 1] : null;
  const next = pos >= 0 && pos < index.length - 1 ? index[pos + 1] : null;
  const crumb = PANEL_TITLES[current] || (index[pos] ? index[pos].title : "");

  return (
    <div className={"layout" + (navOpen ? " nav-open" : "")}>
      <GradientDefs />

      <aside className="sidebar">
        <div className="brand">
          <button className="brand-home" onClick={() => selectBlock("home")} aria-label="Ir a Inicio">
            <span className="brand-mark">DE</span>
            <span className="brand-text">
              <span className="brand-name">Índice de Alemán</span>
              <span className="brand-sub">Gramática A1 → C2</span>
            </span>
          </button>
          <button
            className="icon-btn only-mobile"
            onClick={() => setNavOpen(false)}
            aria-label="Cerrar menú"
          >
            <IconClose size={18} />
          </button>
        </div>
        <Sidebar
          index={index}
          current={current}
          stats={stats}
          dueCount={dueCount}
          onSelectBlock={selectBlock}
          onGoToSection={goToSection}
          onOpenSearch={() => setCmdOpen(true)}
        />
      </aside>
      <div className="scrim" onClick={() => setNavOpen(false)} />

      <main className="content" ref={contentRef}>
        <header className="topbar">
          <button
            className="icon-btn only-mobile"
            onClick={() => setNavOpen(true)}
            aria-label="Abrir menú"
          >
            <IconMenu size={18} />
          </button>
          <nav className="crumbs" aria-label="Ruta">
            {!PANELS.has(current) && (
              <>
                <button className="crumb-root" onClick={() => selectBlock("temario")} title="Ver todo el temario">
                  Temario
                </button>
                <span className="crumb-sep">/</span>
                <span className="crumb-num">{current}</span>
              </>
            )}
            <span className="crumb-cur">{crumb}</span>
          </nav>
          {block && !PANELS.has(current) && current !== PRACTICE_BLOCK && <TopbarMeter block={block} />}
          <div className="topbar-actions">
            <SyncBadge />
            <button className="search-mini" onClick={() => setCmdOpen(true)}>
              <IconSearch size={15} />
              <span>Buscar</span>
              <kbd>⌘K</kbd>
            </button>
            {tts.supported && (
              <button
                className={"speed-btn" + (tts.speed === "slow" ? " slow" : "")}
                onClick={toggleSpeed}
                title={
                  tts.speed === "slow"
                    ? "Audio lento — pulsa para velocidad normal"
                    : "Audio a velocidad normal — pulsa para lento"
                }
                aria-label="Velocidad del audio"
              >
                {tts.speed === "slow" ? <IconTurtle size={15} /> : <IconSpeaker size={15} />}
                <span>{tts.speed === "slow" ? "Lento" : "Normal"}</span>
              </button>
            )}
            <button
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
              title={isDark ? "Modo claro" : "Modo oscuro"}
            >
              {isDark ? <IconSun size={17} /> : <IconMoon size={17} />}
            </button>
          </div>
        </header>

        <div
          className={
            "page" +
            (current === "home" || current === "journey" || current === "temario" ? " page-wide" : "") +
            (block && !PANELS.has(current) && current !== PRACTICE_BLOCK && !loadingBlock ? " has-rail" : "")
          }
        >
          <MacImportBanner />
          <Suspense fallback={<Skeleton />}>
          {!loaded || loadingBlock ? (
            <Skeleton />
          ) : current === "home" ? (
            <HomePanel index={index} stats={stats} dueCount={dueCount} lastBlock={lastBlock} onSelectBlock={selectBlock} />
          ) : current === "journey" ? (
            <JourneyPanel index={index} stats={stats} onSelectBlock={selectBlock} />
          ) : current === "temario" ? (
            <TemarioPanel index={index} stats={stats} onSelectBlock={selectBlock} />
          ) : current === "highlights" ? (
            <HighlightsPanel index={index} onGoToSection={goToSection} />
          ) : current === "review" ? (
            <ReviewPanel blocks={allBlocks} onGoToSection={goToSection} />
          ) : current === "verbs" ? (
            <VerbsPanel initialVerb={verbTarget} />
          ) : EXTRA_TITLES[current] ? (
            <ExtraPanel id={current} index={index} dueCount={dueCount} />
          ) : !block ? (
            <div className="empty-state load-error" role="alert">
              <p>No se pudo cargar este capítulo. Puede que no haya conexión.</p>
              <button className="btn-pill" onClick={() => setRetry((n) => n + 1)}>
                Reintentar
              </button>
            </div>
          ) : current === PRACTICE_BLOCK ? (
            <PracticePage block={block} index={index} prev={prev} next={next} onSelectBlock={selectBlock} />
          ) : (
            <BlockPage
              block={block}
              onReset={handleReset}
              prev={prev}
              next={next}
              onSelectBlock={selectBlock}
              index={index}
              stats={stats}
            />
          )}
          </Suspense>
        </div>
        <BackToTop />
        <MiniPlayer />
      </main>

      <WordTip />

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        index={index}
        blocks={allBlocks}
        onSelectBlock={selectBlock}
        onGoToSection={goToSection}
      />
    </div>
  );
}

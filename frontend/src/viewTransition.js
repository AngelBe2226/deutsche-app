import { flushSync } from "react-dom";

// Cambios de sección con la View Transitions API: el contenido saliente se
// desvanece y el nuevo entra subiendo; los elementos con el mismo
// view-transition-name (p. ej. la carpeta de una etapa) se transforman uno
// en otro. Sin soporte, o con «reducir movimiento», el cambio es directo.
// El tipo de transición va en <html data-vt="…"> (ver gateway.css).
let running = null;

export function viewTransition(update) {
  const html = document.documentElement;
  const kind = html.dataset.vtKind || "page";
  delete html.dataset.vtKind;
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduce || document.hidden) {
    update();
    return;
  }
  running?.skipTransition?.();
  html.dataset.vt = kind;
  const t = document.startViewTransition(() => flushSync(update));
  running = t;
  t.finished.finally(() => {
    if (running === t) {
      running = null;
      delete html.dataset.vt;
    }
  });
}

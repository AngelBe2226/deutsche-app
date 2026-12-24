import { useEffect, useMemo, useRef, useState } from "react";

// El corrector y su lista de palabras (~140 KB) se descargan al pulsar
// «Revisar» por primera vez, no al abrir la página.
let engine = null;
const loadEngine = () => (engine ??= import("../writecheck"));

// Revisión automática de un texto escrito (reglas, sin IA). Subraya en el
// propio texto los posibles errores, explica cada uno en español y, cuando
// el arreglo es seguro, ofrece aplicarlo con un clic.
const countWords = (t) => (t.match(/[A-Za-zÄÖÜäöüß]+/g) || []).length;

export default function WriteCheck({ text, onApply, compact = false, label = "Revisar el texto" }) {
  const [res, setRes] = useState(null); // { text, issues, stats }
  const [ignored, setIgnored] = useState(() => new Set());
  const [active, setActive] = useState(null);
  const autoRef = useRef(false);
  const boxRef = useRef(null);

  const engineRef = useRef(null);
  const run = async (t = text) => {
    engineRef.current ??= await loadEngine();
    const r = engineRef.current.checkText(t);
    setRes({ text: t, ...r });
    setIgnored(new Set());
    setActive(null);
  };

  // Tras aplicar un arreglo, el padre cambia el texto: se revisa de nuevo.
  useEffect(() => {
    if (autoRef.current && res && text !== res.text) {
      autoRef.current = false;
      run(text);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  const stale = res && text !== res.text;
  const list = useMemo(() => (res ? res.issues.map((it, i) => ({ ...it, i })).filter((it) => !ignored.has(it.i)) : []), [res, ignored]);
  const nErr = list.filter((x) => x.kind === "error").length;
  const nTip = list.length - nErr;
  const enough = countWords(text) >= 2;

  const apply = (it) => {
    autoRef.current = true;
    onApply(engineRef.current.applyFix(res.text, it.fix));
  };
  const focus = (i) => {
    setActive(i);
    boxRef.current?.querySelector(`[data-wc="${i}"]`)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <div className={"wc" + (compact ? " is-compact" : "")} ref={boxRef}>
      <div className="wc-bar">
        <button className="btn-pill ghost wc-run" onClick={() => run()} disabled={!enough}>
          <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
            <path d="M4 7h10M4 12h7M4 17h5M14 15l3 3 5-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {res && !stale ? "Revisar de nuevo" : label}
        </button>
        {res && !stale && (
          <span className={"wc-sum" + (list.length ? "" : " is-clean")} role="status">
            {list.length === 0
              ? "✓ No he encontrado errores frecuentes"
              : [nErr && `${nErr} posible${nErr > 1 ? "s" : ""} error${nErr > 1 ? "es" : ""}`, nTip && `${nTip} consejo${nTip > 1 ? "s" : ""}`].filter(Boolean).join(" · ")}
          </span>
        )}
        {stale && <span className="wc-sum is-stale">Has cambiado el texto desde la última revisión.</span>}
      </div>

      {res && !stale && (
        <div className="wc-panel">
          {list.length > 0 && (
            <>
              <Marked text={res.text} issues={list} active={active} onPick={focus} />
              <ol className="wc-list">
                {list.map((it) => (
                  <li key={it.i} data-wc={it.i} className={`wc-item is-${it.kind}` + (active === it.i ? " is-active" : "")} onMouseEnter={() => setActive(it.i)}>
                    <div className="wc-item-head">
                      <span className="wc-cat">{it.cat}</span>
                      <b>{it.title}</b>
                    </div>
                    <p className="wc-msg">{it.msg}</p>
                    <div className="wc-item-actions">
                      {it.fix && (
                        <button className="wc-fix" onClick={() => apply(it)}>
                          <FixPreview text={res.text} fix={it.fix} />
                        </button>
                      )}
                      <button className="link-btn wc-ignore" onClick={() => setIgnored((s) => new Set(s).add(it.i))}>
                        {it.kind === "error" ? "Está bien así" : "Ignorar"}
                      </button>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          )}
          <Stats stats={res.stats} compact={compact} />
          <p className="wc-note">Revisión automática por reglas: detecta errores frecuentes, no todos, y a veces se equivoca. Compara siempre con el modelo.</p>
        </div>
      )}
    </div>
  );
}

// Texto con los fragmentos subrayados (los solapados se omiten en el texto,
// pero siguen en la lista).
function Marked({ text, issues, active, onPick }) {
  const parts = [];
  let pos = 0;
  for (const it of [...issues].sort((a, b) => a.s - b.s)) {
    if (it.s < pos || it.e <= it.s) continue;
    parts.push(text.slice(pos, it.s));
    parts.push(
      <mark key={it.i} className={`wc-mark is-${it.kind}` + (active === it.i ? " is-active" : "")} onClick={() => onPick(it.i)} title={it.title}>
        {text.slice(it.s, it.e)}
      </mark>
    );
    pos = it.e;
  }
  parts.push(text.slice(pos));
  return (
    <div className="wc-text" lang="de">
      {parts}
    </div>
  );
}

// «antes» → «después», con las palabras de alrededor para que se entienda.
function FixPreview({ text, fix }) {
  let a = fix.s;
  let b = fix.e;
  while (a > 0 && !/\s/.test(text[a - 1])) a--;
  while (b < text.length && !/\s/.test(text[b])) b++;
  if (fix.text === "" || fix.s === fix.e) {
    // Inserción o borrado: añade una palabra de contexto a cada lado.
    while (a > 0 && /\s/.test(text[a - 1])) a--;
    while (a > 0 && !/\s/.test(text[a - 1])) a--;
  }
  const before = text.slice(a, b).replace(/\n/g, " ⏎ ").trim();
  const after = (text.slice(a, fix.s) + fix.text + text.slice(fix.e, b)).replace(/\n/g, " ⏎ ").trim();
  return (
    <>
      <s lang="de">{before}</s>
      <span aria-hidden="true">→</span>
      <ins lang="de">{after}</ins>
    </>
  );
}

function Stats({ stats, compact }) {
  if (!stats.words) return null;
  return (
    <div className="wc-stats">
      <span>
        {stats.words} palabras · {stats.sentences} frase{stats.sentences === 1 ? "" : "s"}
        {stats.sentences > 1 && ` · ${stats.avg} por frase de media`}
      </span>
      {!compact &&
        (stats.connectors.length ? (
          <span>
            Conectores:{" "}
            {stats.connectors.map(([c, n]) => (
              <i key={c} lang="de">
                {c}
                {n > 1 ? ` ×${n}` : ""}
              </i>
            ))}
          </span>
        ) : stats.words >= 25 ? (
          <span>
            Aún no usas conectores. Prueba con <i lang="de">deshalb</i>, <i lang="de">trotzdem</i>, <i lang="de">außerdem</i> o <i lang="de">weil</i>.
          </span>
        ) : null)}
    </div>
  );
}

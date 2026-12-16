import RichText from "./RichText";
import SpeakButton from "./SpeakButton";
import HighlightButton from "./HighlightButton";
import { plainText, speakSequence, useTTS } from "../tts";
import { SpeakerIcon } from "./SpeakButton";
import { goTo } from "../navigate";

// Apuntes de un epígrafe (campo "lesson" del contenido): la explicación a
// fondo con piezas visuales. Cada elemento es un objeto con UNA clave:
//   h        subtítulo
//   p        párrafo (HTML)
//   list     lista de HTML
//   def      definición destacada («Qué es…»)
//   scene    { title?, lines: [{ de, es? }] }       mini-escena con audio
//   uses     [{ title, html?, ex: [de], gloss? }]    usos numerados
//   formula  ["Sujeto", "+", "Verbo", …]             fórmula en bloques de color
//            ("+", "→", "/", "…" son operadores)
//   table    { caption?, head: [], rows: [[]], rowHeads?, tone? }
//   signals  { title?, words: [] }                   palabras señal en chips
//   tip      { kind?: "ojo"|"truco"|"info", title?, html }
//   timeline { caption?, points: [{ at, label }], spans: [{ from, to, label, dashed? }] }
//            (at/from/to de -100 a 100; 0 = ahora)
//   bars     { caption?, unit?, items: [[label, valor]] }
//   compare  [{ idx, label }]                        «Compara con…» (cualquier capítulo)
//   model    { title?, parts: [{ label, text }] }    texto modelo anotado por partes
//   cards    [{ title, sub?, html?, ex?, timeline? }]
//   phrases  { title?, items: [[de, es]] }           frases útiles con audio
//
// Orden de una lección: qué es (def) → escena → usos → forma (tabla) →
// palabras señal → ¡ojo! → compara con.
// Todo el alemán de scene, uses, model, cards y phrases tiene MP3: lo reúne
// lessonTexts() de audio/texts.js para el generador.
// En los paneles de guía (tiempos verbales, escritura, cultura) se usa con
// otra etiqueta y sin botón de destacar (Destacados solo lista el temario).
export default function Lesson({ lesson, idx, tag = "apuntes", highlight = true }) {
  return (
    <div className="lesson">
      <span className="lesson-tag">{tag}</span>
      {highlight && <HighlightButton id={`hl:${idx}-lesson`} label="apuntes destacados" />}
      {lesson.map((it, i) => (
        <Item key={i} it={it} id={`lx-${idx}-${i}`} />
      ))}
    </div>
  );
}

function Item({ it, id }) {
  if (it.h) return <h4 className="lesson-h">{it.h}</h4>;
  if (it.p) return <RichText as="p" className="lesson-p" html={it.p} de="mixed" />;
  if (it.def) return <RichText as="p" className="lesson-def" html={it.def} de="mixed" />;
  if (it.list)
    return (
      <ul className="lesson-list">
        {it.list.map((li, j) => (
          <RichText as="li" key={j} html={li} de="mixed" />
        ))}
      </ul>
    );
  if (it.scene) return <Scene scene={it.scene} id={id} />;
  if (it.uses) return <Uses uses={it.uses} id={id} />;
  if (it.formula) return <Formula parts={it.formula} />;
  if (it.table) return <LTable t={it.table} />;
  if (it.signals) return <Signals s={it.signals} />;
  if (it.tip) return <Tip t={it.tip} />;
  if (it.timeline) return <Timeline t={it.timeline} />;
  if (it.bars) return <Bars b={it.bars} />;
  if (it.compare) return <Compare items={it.compare} />;
  if (it.model) return <Model m={it.model} id={id} />;
  if (it.cards) return <Cards cards={it.cards} id={id} />;
  if (it.phrases) return <Phrases ph={it.phrases} id={id} />;
  return null;
}

// Botón que lee varias frases seguidas (escena, modelo).
function SpeakAll({ id, texts, label }) {
  const { playing, supported } = useTTS();
  if (!supported || !texts.length) return null;
  const on = playing === id;
  return (
    <button
      type="button"
      className={"speak-btn lx-speak-all" + (on ? " on" : "")}
      onClick={() => speakSequence(id, texts.map((text, i) => ({ text, alt: i % 2 === 1 })))}
      aria-pressed={on}
      aria-label={on ? "Detener audio" : label}
      title={on ? "Detener" : label}
    >
      <SpeakerIcon playing={on} />
    </button>
  );
}

function Scene({ scene, id }) {
  return (
    <figure className="lx-scene">
      <figcaption>
        <span>{scene.title || "En contexto"}</span>
        <SpeakAll id={id} texts={scene.lines.map((l) => plainText(l.de))} label="Escuchar la escena" />
      </figcaption>
      {scene.lines.map((l, j) => (
        <p key={j} className="lx-scene-line">
          <RichText html={l.de} de="de" className="lx-de" />
          {l.es && <span className="lx-es">{l.es}</span>}
        </p>
      ))}
    </figure>
  );
}

function Uses({ uses, id }) {
  return (
    <ol className="lx-uses">
      {uses.map((u, j) => (
        <li key={j} className="lx-use">
          <span className="lx-use-n">{j + 1}</span>
          <div>
            <b className="lx-use-title">{u.title}</b>
            {u.html && <RichText as="p" className="lx-use-p" html={u.html} de="mixed" />}
            {(u.ex || []).map((e, k) => (
              <p key={k} className="lx-use-ex">
                <RichText html={e} de="de" className="lx-de" />
                <SpeakButton id={`${id}-${j}-${k}`} text={plainText(e)} label="Escuchar" />
              </p>
            ))}
            {u.gloss && <RichText as="p" className="lx-use-gloss" html={u.gloss} de="mixed" />}
          </div>
        </li>
      ))}
    </ol>
  );
}

const OPS = new Set(["+", "→", "/", "…", "="]);
function Formula({ parts }) {
  let k = 0;
  return (
    <div className="lx-formula" role="img" aria-label={parts.map(plainText).join(" ")}>
      {parts.map((p, j) =>
        OPS.has(p) ? (
          <span key={j} className="lx-op">
            {p}
          </span>
        ) : (
          <RichText key={j} className={"lx-chunk lx-chunk--" + (k++ % 5)} html={p} />
        )
      )}
    </div>
  );
}

function LTable({ t }) {
  return (
    <figure className={"lx-table" + (t.tone ? " lx-table--" + t.tone : "")}>
      {t.caption && <figcaption>{t.caption}</figcaption>}
      <div className="table-wrap">
        <table className="ref-table">
          {t.head && (
            <thead>
              <tr>
                {t.head.map((h, j) => (
                  <RichText as="th" key={j} html={h} />
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {t.rows.map((r, j) => (
              <tr key={j}>
                {r.map((c, k) => (
                  <RichText as={k === 0 && t.rowHeads ? "th" : "td"} key={k} html={c} de="mixed" />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function Signals({ s }) {
  return (
    <div className="lx-signals">
      <span className="lx-label">{s.title || "Palabras señal"}</span>
      <div className="lx-signals-w">
        {s.words.map((w) => (
          <RichText key={w} className="lx-sig" html={w} de="de" />
        ))}
      </div>
    </div>
  );
}

const TIP_LABEL = { ojo: "¡ojo!", truco: "truco", info: "info" };
function Tip({ t }) {
  const kind = t.kind || "ojo";
  return (
    <aside className={"lx-tip lx-tip--" + kind}>
      <span className="lx-tip-k">{t.title || TIP_LABEL[kind]}</span>
      <RichText as="div" className="lx-tip-body" html={t.html} de="mixed" />
    </aside>
  );
}

// Línea del tiempo en SVG: pasado ← AHORA → futuro.
function Timeline({ t, mini = false }) {
  const W = 640;
  const nSpans = t.spans?.length || 0;
  const axisY = 34 + nSpans * 30;
  const H = axisY + (mini ? 40 : 62);
  const x = (v) => 30 + ((v + 100) / 200) * (W - 60);
  return (
    <figure className={"lx-timeline" + (mini ? " is-mini" : "")}>
      {t.caption && <figcaption>{t.caption}</figcaption>}
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t.caption || "Línea del tiempo"}>
        <line x1={x(-100)} y1={axisY} x2={x(100) - 6} y2={axisY} className="lx-tl-axis" />
        <path d={`M${x(100)} ${axisY} l-12 -6 v12 z`} className="lx-tl-head" />
        <text x={x(-100)} y={axisY + 30} className="lx-tl-lbl">
          pasado
        </text>
        <text x={x(100) - 4} y={axisY + 30} className="lx-tl-lbl" textAnchor="end">
          futuro
        </text>
        <line x1={x(0)} y1={axisY - 22 - nSpans * 30} x2={x(0)} y2={axisY + 14} className="lx-tl-now" />
        <text x={x(0)} y={axisY + 30} className="lx-tl-nowt" textAnchor="middle">
          AHORA
        </text>
        {(t.spans || []).map((s, j) => {
          const y = axisY - 22 - j * 30;
          return (
            <g key={"s" + j}>
              <rect
                x={x(s.from)}
                y={y - 6}
                width={Math.max(4, x(s.to) - x(s.from))}
                height="12"
                rx="6"
                className={"lx-tl-span lx-tl-span--" + (j % 4) + (s.dashed ? " is-dashed" : "")}
              />
              {s.label && (
                <text x={(x(s.from) + x(s.to)) / 2} y={y - 10} textAnchor="middle" className="lx-tl-slbl">
                  {s.label}
                </text>
              )}
            </g>
          );
        })}
        {(t.points || []).map((p, j) => (
          <g key={"p" + j}>
            <circle cx={x(p.at)} cy={axisY} r="8" className="lx-tl-pt" />
            {p.label && (
              <text x={x(p.at)} y={axisY + 48} textAnchor="middle" className="lx-tl-plbl">
                {p.label}
              </text>
            )}
          </g>
        ))}
      </svg>
    </figure>
  );
}

function Bars({ b }) {
  const max = Math.max(...b.items.map(([, v]) => v));
  return (
    <figure className="lx-bars">
      {b.caption && <figcaption>{b.caption}</figcaption>}
      {b.items.map(([label, v]) => (
        <div key={label} className="lx-bar">
          <RichText className="lx-bar-l" html={label} />
          <span className="lx-bar-track">
            <span className="lx-bar-fill" style={{ width: (v / max) * 100 + "%" }} />
          </span>
          <span className="lx-bar-v">
            {v}
            {b.unit || ""}
          </span>
        </div>
      ))}
    </figure>
  );
}

// «Compara con…»: abre otro epígrafe, de este o de otro capítulo.
const blockOf = (idx) => String(idx).split(".")[0].padStart(2, "0");
function Compare({ items }) {
  return (
    <nav className="lx-compare" aria-label="Compara con">
      <span className="lx-label">Compara con</span>
      {items.map((c) => (
        <button key={c.idx} className="lx-cmp" onClick={() => goTo(blockOf(c.idx), c.idx)}>
          <span className="lx-cmp-idx">{c.idx}</span> {c.label} →
        </button>
      ))}
    </nav>
  );
}

// Texto modelo (email, informe…) con cada parte etiquetada en el margen.
function Model({ m, id }) {
  return (
    <figure className="lx-model">
      <figcaption>
        <span>{m.title || "Modelo"}</span>
        <SpeakAll id={id} texts={m.parts.map((p) => plainText(p.text))} label="Escuchar el modelo" />
      </figcaption>
      {m.parts.map((p, j) => (
        <div key={j} className="lx-model-part">
          <span className="lx-model-label">{p.label}</span>
          <RichText as="div" className="lx-model-text lx-de" html={p.text} de="de" />
        </div>
      ))}
    </figure>
  );
}

function Cards({ cards, id }) {
  return (
    <div className="lx-cards">
      {cards.map((c, j) => (
        <div key={j} className={"lx-card lx-card--" + (j % 5)}>
          <b className="lx-card-title">{c.title}</b>
          {c.sub && <RichText className="lx-card-sub" html={c.sub} de="mixed" />}
          {c.timeline && <Timeline t={c.timeline} mini />}
          {c.html && <RichText as="p" className="lx-card-p" html={c.html} de="mixed" />}
          {c.ex && (
            <p className="lx-card-ex">
              <RichText html={c.ex} de="de" className="lx-de" />
              <SpeakButton id={`${id}-${j}`} text={plainText(c.ex)} label="Escuchar" />
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

function Phrases({ ph, id }) {
  return (
    <div className="lx-phrases">
      <span className="lx-label">{ph.title || "Frases útiles"}</span>
      <ul>
        {ph.items.map(([de, es], j) => (
          <li key={j}>
            <SpeakButton id={`${id}-${j}`} text={plainText(de)} label="Escuchar" />
            <RichText className="lx-ph-de lx-de" html={de} de="de" />
            {es && <span className="lx-es">{es}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

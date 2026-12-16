import { useEffect, useState } from "react";
import { LITERATURE } from "../data/literature";
import { speakSequence, stop, useTTS } from "../tts";
import { useProgress } from "../progress";
import { goTo } from "../navigate";
import RichText from "../components/RichText";
import SpeakButton from "../components/SpeakButton";

// Literatura en lengua alemana (dominio público): línea del tiempo, fichas
// por obra y, dentro, texto con audio línea a línea, glosario, análisis y
// preguntas con respuesta desplegable.
const sorted = [...LITERATURE].sort((a, b) => a.year - b.year);

export default function LiteraturePanel() {
  const { getVal, setVal } = useProgress();
  const [openId, setOpenId] = useState(null);
  const open = LITERATURE.find((w) => w.id === openId);
  if (open)
    return (
      <Work
        work={open}
        read={getVal("lit:" + open.id)}
        onRead={() => setVal("lit:" + open.id, "1")}
        onBack={() => {
          stop();
          setOpenId(null);
          document.querySelector(".content")?.scrollTo({ top: 0 });
        }}
      />
    );

  const min = sorted[0].year - 5;
  const max = sorted[sorted.length - 1].year + 5;
  return (
    <div className="xp-body">
      <div className="lit-timeline" aria-hidden="true">
        <div className="lit-axis" />
        {sorted.map((w) => (
          <span key={w.id} className="lit-tick" style={{ left: `${((w.year - min) / (max - min)) * 100}%` }} title={`${w.year} · ${w.author}`} />
        ))}
        <span className="lit-year lit-year--min">{min + 5}</span>
        <span className="lit-year lit-year--max">{max - 5}</span>
      </div>
      <div className="xp-list">
        {sorted.map((w) => (
          <button key={w.id} className="xp-card lit-card" onClick={() => setOpenId(w.id)}>
            <span className="xp-card-top">
              <span className="lit-year-chip">{w.year}</span>
              <span className="level-chip">{w.level}</span>
            </span>
            <span className="xp-card-title">{w.work}</span>
            <span className="xp-card-es">{w.author}</span>
            <span className="xp-card-kind">{w.genre}</span>
            {getVal("lit:" + w.id) && <span className="xp-card-done">✓ estudiada</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

function Work({ work, onBack, read, onRead }) {
  const { playing, cursor, supported } = useTTS();
  const [shown, setShown] = useState({});
  useEffect(() => () => stop(), []);
  const pid = "lit-" + work.id;
  // Índices de las líneas con texto (las vacías separan estrofas).
  const spoken = work.text.map((l, i) => [l, i]).filter(([l]) => l && l !== "[…]");
  const nowIdx = playing === pid && cursor !== null ? spoken[cursor]?.[1] : -1;

  return (
    <article className="xp-body lit-work">
      <button className="xp-back" onClick={onBack}>
        ← Todas las obras
      </button>
      <header className="xp-head">
        <span className="lit-year-chip">
          {work.year} · {work.period}
        </span>
        <h2>{work.work}</h2>
        <span className="xp-card-es">
          {work.author} · {work.genre} · {work.level}
        </span>
      </header>

      <div className="panel-note">
        <RichText html={work.context} />
      </div>

      <figure className={"lit-text" + (work.verse ? " is-verse" : "")}>
        <figcaption className="lx-label">
          <span>texto original</span>
          {supported && (
            <button className={"lit-play" + (playing === pid ? " is-on" : "")} onClick={() => speakSequence(pid, spoken.map(([text]) => ({ text })))}>
              {playing === pid ? "■ Parar" : "▶ Escuchar todo"}
            </button>
          )}
        </figcaption>
        {work.text.map((line, i) =>
          !line ? (
            <div key={i} className="lit-gap" />
          ) : line === "[…]" ? (
            <p key={i} className="lit-omit">[…]</p>
          ) : (
            <p key={i} className={"lit-line" + (i === nowIdx ? " is-now" : "")}>
              <RichText html={line} de="de" />
              <SpeakButton id={`${pid}-${i}`} text={line} label="Escuchar esta línea" />
            </p>
          )
        )}
      </figure>

      <div className="table-wrap comp-gloss">
        <table className="ref-table">
          <thead>
            <tr>
              <th>Palabra</th>
              <th>Significado</th>
            </tr>
          </thead>
          <tbody>
            {work.glossary.map(([de, es]) => (
              <tr key={de}>
                <td className="comp-gloss-de">{de}</td>
                <td>{es}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="lit-analysis">
        {work.analysis.map(([title, html]) => (
          <section key={title} className="lit-an">
            <h3>{title}</h3>
            <RichText as="p" html={html} />
          </section>
        ))}
      </div>

      <div className="lit-qs">
        <span className="lx-label">preguntas</span>
        {work.questions.map(([qq, a], i) => (
          <div key={i} className="lit-q">
            <p className="lit-q-text">
              <b>{i + 1}.</b> {qq}
            </p>
            {shown[i] ? (
              <p className="lit-q-answer">{a}</p>
            ) : (
              <button className="vocab-peek" onClick={() => setShown((s) => ({ ...s, [i]: true }))}>
                ver respuesta
              </button>
            )}
          </div>
        ))}
      </div>

      {work.compare && (
        <button className="lit-compare" onClick={() => goTo(work.compare.idx.split(".")[0].padStart(2, "0"), work.compare.idx)}>
          Compara con… <b>{work.compare.idx}</b> {work.compare.label} →
        </button>
      )}

      <div className="lit-done">
        {read ? (
          <span className="xp-card-done">✓ Obra estudiada</span>
        ) : (
          <button className="shadow-btn is-main" onClick={onRead}>
            Marcar como estudiada
          </button>
        )}
      </div>
    </article>
  );
}

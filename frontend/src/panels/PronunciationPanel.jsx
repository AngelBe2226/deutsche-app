import { useState } from "react";
import { SOUNDS } from "../data/pronunciation";
import { speak, stop, useTTS } from "../tts";
import { goTo } from "../navigate";
import RichText from "../components/RichText";
import SpeakButton from "../components/SpeakButton";
import SpeechCheck, { speechCheckSupported } from "../components/SpeechCheck";

// Pronunciación a fondo: un grupo de sonidos por pestaña; pares mínimos con
// audio, juego «¿cuál has oído?» y frases para decir con «Dilo tú».
export default function PronunciationPanel() {
  const [id, setId] = useState(() => localStorage.getItem("pron:last") || SOUNDS[0].id);
  const cur = SOUNDS.find((s) => s.id === id) || SOUNDS[0];
  const pick = (x) => {
    stop();
    setId(x);
    try {
      localStorage.setItem("pron:last", x);
    } catch {
      /* sin almacenamiento */
    }
  };
  return (
    <div className="xp-body">
      <div className="sec-chips pron-chips" role="tablist">
        {SOUNDS.map((s) => (
          <button key={s.id} role="tab" aria-selected={s.id === cur.id} className={"sec-chip" + (s.id === cur.id ? " active" : "")} onClick={() => pick(s.id)}>
            <span className="sec-chip-title">{s.title}</span>
            <span className="sec-chip-idx">{s.level}</span>
          </button>
        ))}
      </div>
      <Group key={cur.id} g={cur} />
    </div>
  );
}

function Group({ g }) {
  const { supported } = useTTS();
  return (
    <section className="section-card pron-card">
      <h2 className="pron-title">{g.title}</h2>
      <RichText as="p" className="pron-intro" html={g.html} />
      <div className="panel-note">
        <b>Truco: </b>
        <RichText html={g.tip} />
      </div>

      <span className="lx-label">pares mínimos</span>
      <ul className="pron-pairs">
        {g.pairs.map(([a, aEs, b, bEs]) => (
          <li key={a + b} className="pron-pair">
            <Word id={"pr-" + a} de={a} es={aEs} />
            <span className="pron-vs">vs</span>
            <Word id={"pr-" + b} de={b} es={bEs} />
          </li>
        ))}
      </ul>

      {supported && <Quiz g={g} />}

      <span className="lx-label">dilo tú</span>
      <ul className="pron-sents">
        {g.sentences.map((s) => (
          <li key={s}>
            <SpeakButton id={"prs-" + s} text={s} label="Escuchar la frase" />
            <RichText className="pron-sent" html={s} de="de" />
            <SpeechCheck text={s} />
          </li>
        ))}
      </ul>
      {!speechCheckSupported() && <p className="pron-nosr">Tu navegador no permite comprobar la pronunciación; escucha y repite en voz alta (o grábate en Shadowing).</p>}

      {g.compare && (
        <button className="lit-compare" onClick={() => goTo(g.compare.idx.split(".")[0].padStart(2, "0"), g.compare.idx)}>
          Teoría: <b>{g.compare.idx}</b> {g.compare.label} →
        </button>
      )}
    </section>
  );
}

function Word({ id, de, es }) {
  return (
    <div className="pron-word">
      <SpeakButton id={id} text={de} label={"Escuchar " + de} />
      <div>
        <span className="pron-de">{de}</span>
        <span className="pron-es">{es}</span>
      </div>
      <SpeechCheck text={de} compact />
    </div>
  );
}

// «¿Cuál has oído?»: suena una palabra al azar de un par y eliges.
function Quiz({ g }) {
  const [round, setRound] = useState(null); // { pair, side, answer }
  const [score, setScore] = useState({ ok: 0, n: 0 });
  const next = () => {
    const pair = g.pairs[Math.floor(Math.random() * g.pairs.length)];
    const side = Math.random() < 0.5 ? 0 : 2;
    setRound({ pair, side, answer: null });
    speak("pron-quiz", pair[side]);
  };
  const choose = (s) => {
    if (!round || round.answer !== null) return;
    setRound({ ...round, answer: s });
    setScore((x) => ({ ok: x.ok + (s === round.side ? 1 : 0), n: x.n + 1 }));
  };
  return (
    <div className="pron-quiz">
      <div className="pron-quiz-head">
        <b>¿Cuál has oído?</b>
        {score.n > 0 && (
          <span className="pron-score">
            {score.ok}/{score.n}
          </span>
        )}
      </div>
      {!round ? (
        <button className="shadow-btn is-main" onClick={next}>
          ▶ Empezar
        </button>
      ) : (
        <div className="pron-quiz-body">
          <button className="comp-play" onClick={() => speak("pron-quiz", round.pair[round.side])} aria-label="Repetir la palabra">
            ▶
          </button>
          <div className="pron-quiz-opts">
            {[0, 2].map((s) => {
              const cls = round.answer === null ? "" : s === round.side ? " is-right" : s === round.answer ? " is-wrong" : "";
              return (
                <button key={s} className={"pron-opt" + cls} onClick={() => choose(s)}>
                  {round.pair[s]}
                  <small>{round.pair[s + 1]}</small>
                </button>
              );
            })}
          </div>
          {round.answer !== null && (
            <button className="shadow-btn" onClick={next}>
              Siguiente →
            </button>
          )}
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import { FVG, PREFIXES, THEMES, WORD_FORMATION } from "../data/vocabulary";
import SpeakButton from "../components/SpeakButton";
import RichText from "../components/RichText";
import Lesson from "../components/Lesson";
import { useProgress } from "../progress";
import Quiz from "../components/Quiz";
import { VOCAB_ITEMS, itemsForWord } from "../data/vocabQuiz";
import { seedVocab, stateOf } from "../srs";

// Vocabulario A1–C1: temas (filtro de nivel, «tapar el español», «la sé»),
// Funktionsverbgefüge, verbos por prefijo y formación de palabras.
const TABS = [
  ["themes", "Por temas"],
  ["fvg", "Funktionsverbgefüge"],
  ["prefix", "Verbos por prefijo"],
  ["form", "Formación de palabras"],
];
const ART = /^(der|die|das) /;
const say = (de) => de.replace(/\s*\(.*?\)/g, "").replace(/\s*\/\s*/g, ", ");

export default function VocabularyPanel() {
  const [tab, setTab] = useState(() => localStorage.getItem("vocab:tab") || "themes");
  const pick = (id) => {
    setTab(id);
    try {
      localStorage.setItem("vocab:tab", id);
    } catch {
      /* sin almacenamiento */
    }
  };
  return (
    <div className="vocab-panel">
      <div className="pill-tabs" role="tablist">
        {TABS.map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={"pill" + (tab === id ? " active" : "")} onClick={() => pick(id)}>
            {label}
          </button>
        ))}
      </div>
      {tab === "themes" && <Themes />}
      {tab === "fvg" && <Fvg />}
      {tab === "prefix" && <Prefixes />}
      {tab === "form" && <Lesson lesson={WORD_FORMATION} idx="vocab-form" tag="formación" highlight={false} />}
    </div>
  );
}

const LVL = ["A1", "A2", "B1", "B2", "C1"];
const ALL = "all";
const store = (k, v) => {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* sin almacenamiento */
  }
};
const PAGE = 60;

function Themes() {
  const { progress, getVal, setVal, setMany, delVal } = useProgress();
  const [level, setLevel] = useState(() => localStorage.getItem("vocab:level") || "A1");
  const [themeId, setThemeId] = useState(() => localStorage.getItem("vocab:theme") || ALL);
  const [hide, setHide] = useState(false);
  const [shown, setShown] = useState({});
  const [limit, setLimit] = useState(PAGE);
  const [test, setTest] = useState(null); // lista de preguntas de la tanda
  const [msg, setMsg] = useState("");
  const key = (de) => "vk:" + de;
  const inLevel = (w) => level === "Todos" || w[2] === level;

  const themes = THEMES.filter((t) => t.words.some(inLevel));
  const cur = themeId === ALL ? null : THEMES.find((t) => t.id === themeId);
  const words = (cur ? [cur] : themes).flatMap((t) => t.words.filter(inLevel));
  const known = words.filter((w) => getVal(key(w[0])) === "1").length;
  const pool = VOCAB_ITEMS.filter((it) => words.some((w) => w[0] === it.word));
  const notInReview = pool.filter((it) => !stateOf(progress, it.q, Date.now())).length;

  const pickLevel = (l) => {
    setLevel(l);
    store("vocab:level", l);
    setShown({});
    setLimit(PAGE);
    setTest(null);
    if (cur && !cur.words.some((w) => l === "Todos" || w[2] === l)) pickTheme(ALL);
  };
  const pickTheme = (id) => {
    setThemeId(id);
    store("vocab:theme", id);
    setShown({});
    setLimit(PAGE);
    setTest(null);
  };
  const addAll = () => {
    const n = seedVocab(progress, setMany, pool);
    setMsg(n ? `${n} preguntas añadidas: las tienes hoy en Repaso.` : "Ya estaban todas en el repaso.");
  };
  const newTest = () => {
    // Primero lo que nunca has respondido; luego, al azar.
    const fresh = pool.filter((it) => getVal(it.q.id) === null);
    const src = fresh.length >= 10 ? fresh : pool;
    const pick = [...src].sort(() => Math.random() - 0.5).slice(0, 10);
    setTest(pick);
    setMsg("");
  };
  const toggleKnown = (de, isKnown) => {
    if (isKnown) return delVal(key(de));
    setVal(key(de), "1");
    // «La sé»: entra en el repaso para comprobarlo dentro de unos días.
    seedVocab(progress, setMany, itemsForWord(de), 2);
  };

  return (
    <>
      <div className="pill-tabs vocab-levels" role="tablist" aria-label="Nivel">
        {["Todos", ...LVL].map((l) => {
          const n = l === "Todos" ? THEMES.reduce((a, t) => a + t.words.length, 0) : THEMES.reduce((a, t) => a + t.words.filter((w) => w[2] === l).length, 0);
          return (
            <button key={l} role="tab" aria-selected={level === l} className={"pill" + (level === l ? " active" : "")} onClick={() => pickLevel(l)}>
              {l} <small>· {n}</small>
            </button>
          );
        })}
      </div>

      <div className="sec-chips vocab-themes" role="tablist" aria-label="Tema">
        <button role="tab" aria-selected={!cur} className={"sec-chip" + (!cur ? " active" : "")} onClick={() => pickTheme(ALL)}>
          <span className="sec-chip-title">Todos los temas</span>
        </button>
        {themes.map((t) => {
          const ws = t.words.filter(inLevel);
          const k = ws.filter((w) => getVal(key(w[0])) === "1").length;
          return (
            <button key={t.id} role="tab" aria-selected={t.id === themeId} className={"sec-chip" + (t.id === themeId ? " active" : "") + (k === ws.length ? " is-done" : "")} onClick={() => pickTheme(t.id)}>
              <span className="sec-chip-title">{t.es}</span>
              <span className="sec-chip-idx">
                {k}/{ws.length}
              </span>
            </button>
          );
        })}
      </div>

      <div className="vocab-bar">
        <label className="vocab-hide">
          <input type="checkbox" checked={hide} onChange={(e) => (setHide(e.target.checked), setShown({}))} /> Tapar el español
        </label>
        <div className="vocab-actions">
          <button className="shadow-btn" onClick={addAll} disabled={!notInReview} title="Mete estas palabras en el repaso espaciado">
            + Añadir al repaso{notInReview ? ` (${notInReview})` : ""}
          </button>
          <button className="shadow-btn is-main" onClick={newTest}>
            Ponte a prueba
          </button>
        </div>
        <span className="vocab-known">
          {known}/{words.length} sabidas
        </span>
      </div>
      <div className="vocab-track">
        <span style={{ width: (words.length ? (known / words.length) * 100 : 0) + "%" }} />
      </div>
      {msg && <p className="vocab-msg">{msg}</p>}

      {test ? (
        <div className="vocab-test">
          <div className="quizzes">
            <div className="quizzes-head">
              <span className="quizzes-title">Ponte a prueba · {test.length} preguntas</span>
            </div>
            {test.map((it) => (
              <Quiz key={it.q.id} q={it.q} />
            ))}
          </div>
          <p className="vocab-msg">Cada respuesta entra en el repaso: lo que falles vuelve hoy; lo que aciertes, dentro de unos días.</p>
          <div className="vocab-actions">
            <button className="shadow-btn" onClick={() => setTest(null)}>
              ← Volver a las tarjetas
            </button>
            <button className="shadow-btn is-main" onClick={newTest}>
              Otra tanda
            </button>
          </div>
        </div>
      ) : (
        <>
          <ul className="vocab-grid">
            {words.slice(0, limit).map(([de, es, lvl, ex, pl]) => {
              const isKnown = getVal(key(de)) === "1";
              const reveal = !hide || shown[de];
              const m = de.match(ART);
              const st = stateOf(progress, itemsForWord(de)[0].q, Date.now());
              return (
                <li key={de} className={"vocab-card" + (isKnown ? " is-known" : "")}>
                  <div className="vocab-top">
                    <span className="vocab-de">
                      {m && <span className={"vocab-art art-" + m[1]}>{m[1]}</span>}
                      {m ? de.slice(m[0].length) : de}
                    </span>
                    <SpeakButton id={"vk-" + de} text={say(de)} label="Escuchar la palabra" />
                    <span className="level-chip">{lvl}</span>
                  </div>
                  {m && pl && <span className="vocab-pl">{pl === "—" ? "sin plural" : pl.startsWith("(") ? pl : "Pl. " + pl}</span>}
                  {reveal ? (
                    <span className="vocab-es">{es}</span>
                  ) : (
                    <button className="vocab-peek" onClick={() => setShown((x) => ({ ...x, [de]: true }))}>
                      ver significado
                    </button>
                  )}
                  {ex && (
                    <p className="vocab-ex">
                      <RichText html={ex} de="de" />
                      <SpeakButton id={"vkx-" + de} text={ex} label="Escuchar el ejemplo" />
                    </p>
                  )}
                  <div className="vocab-foot">
                    <button className={"vocab-mark" + (isKnown ? " on" : "")} aria-pressed={isKnown} onClick={() => toggleKnown(de, isKnown)}>
                      {isKnown ? "✓ La sé" : "Marcar como sabida"}
                    </button>
                    {st && <span className={"vocab-srs" + (st.due <= Date.now() ? " is-due" : "")}>{st.due <= Date.now() ? "repaso hoy" : "en repaso"}</span>}
                  </div>
                </li>
              );
            })}
          </ul>
          {words.length > limit && (
            <button className="comp-reveal vocab-more" onClick={() => setLimit((l) => l + PAGE)}>
              Ver más palabras ({words.length - limit})
            </button>
          )}
        </>
      )}
    </>
  );
}

function Fvg() {
  return (
    <>
      <p className="panel-note">
        Un <b>Funktionsverbgefüge</b> es un verbo casi vacío + un sustantivo que lleva el significado: <i>eine Entscheidung treffen</i> = <i>entscheiden</i>. Son típicos del registro formal y el verbo <b>no se puede cambiar</b>: nunca <s>eine Entscheidung machen</s>.
      </p>
      <div className="vocab-groups">
        {FVG.map((g) => (
          <section key={g.verb} className="vocab-group">
            <header>
              <b>{g.verb}</b>
              <span>{g.es}</span>
            </header>
            <ul>
              {g.items.map(([expr, es, ex, lvl]) => (
                <li key={expr}>
                  <SpeakButton id={"fvg-" + expr} text={ex} label="Escuchar el ejemplo" />
                  <div>
                    <span className="vg-de">
                      {expr} <span className="level-chip">{lvl}</span>
                    </span>
                    <span className="vg-es">{es}</span>
                    <RichText as="span" className="vg-ex" html={ex} de="de" />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

const TYPE = { sep: "separable", insep: "inseparable", both: "doble" };
function Prefixes() {
  return (
    <>
      <p className="panel-note">
        <b>Separables</b>: acento en el prefijo, que se va al final (<i>Ich rufe dich an</i>) y lleva <i>-ge-</i> dentro (<i>angerufen</i>). <b>Inseparables</b>: acento en la raíz, nunca se separan y no llevan <i>ge-</i> (<i>verstanden</i>).
      </p>
      <div className="vocab-groups">
        {PREFIXES.map((g) => (
          <section key={g.prefix} className={"vocab-group vg-" + g.type}>
            <header>
              <b>{g.prefix}</b>
              <span>
                <span className={"vg-type vg-type--" + g.type}>{TYPE[g.type]}</span> {g.idea}
              </span>
            </header>
            <ul>
              {g.items.map(([v, es, ex, lvl]) => (
                <li key={v}>
                  <SpeakButton id={"pre-" + v} text={ex} label="Escuchar el ejemplo" />
                  <div>
                    <span className="vg-de">
                      {v} <span className="level-chip">{lvl}</span>
                    </span>
                    <span className="vg-es">{es}</span>
                    <RichText as="span" className="vg-ex" html={ex} de="de" />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

import { useState } from "react";
import { FVG, PREFIXES, THEMES, WORD_FORMATION } from "../data/vocabulary";
import SpeakButton from "../components/SpeakButton";
import RichText from "../components/RichText";
import Lesson from "../components/Lesson";
import { useProgress } from "../progress";

// Vocabulario A1–C1: temas (filtro de nivel, «tapar el español», «la sé»),
// Funktionsverbgefüge, verbos por prefijo y formación de palabras.
const TABS = [
  ["themes", "Por temas"],
  ["fvg", "Funktionsverbgefüge"],
  ["prefix", "Verbos por prefijo"],
  ["form", "Formación de palabras"],
];
const LEVELS = ["Todos", "A1", "A2", "B1", "B2", "C1"];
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

function Themes() {
  const { getVal, setVal, delVal } = useProgress();
  const [themeId, setThemeId] = useState(THEMES[0].id);
  const [level, setLevel] = useState("Todos");
  const [hide, setHide] = useState(false);
  const [shown, setShown] = useState({});
  const theme = THEMES.find((t) => t.id === themeId);
  const words = theme.words.filter((w) => level === "Todos" || w[2] === level);
  const key = (de) => "vk:" + de;
  const known = theme.words.filter((w) => getVal(key(w[0])) === "1").length;

  return (
    <>
      <div className="sec-chips vocab-themes" role="tablist">
        {THEMES.map((t) => {
          const k = t.words.filter((w) => getVal(key(w[0])) === "1").length;
          return (
            <button key={t.id} role="tab" aria-selected={t.id === themeId} className={"sec-chip" + (t.id === themeId ? " active" : "") + (k === t.words.length ? " is-done" : "")} onClick={() => (setThemeId(t.id), setShown({}))}>
              <span className="sec-chip-title">{t.es}</span>
              <span className="sec-chip-idx">
                {k}/{t.words.length}
              </span>
            </button>
          );
        })}
      </div>

      <div className="vocab-bar">
        <div className="pill-tabs pill-tabs--sm" role="group" aria-label="Nivel">
          {LEVELS.map((l) => (
            <button key={l} className={"pill" + (level === l ? " active" : "")} onClick={() => setLevel(l)}>
              {l}
            </button>
          ))}
        </div>
        <label className="vocab-hide">
          <input type="checkbox" checked={hide} onChange={(e) => (setHide(e.target.checked), setShown({}))} /> Tapar el español
        </label>
        <span className="vocab-known">
          {known}/{theme.words.length} sabidas
        </span>
      </div>
      <div className="vocab-track">
        <span style={{ width: (known / theme.words.length) * 100 + "%" }} />
      </div>

      <ul className="vocab-grid">
        {words.map(([de, es, lvl, ex, pl]) => {
          const isKnown = getVal(key(de)) === "1";
          const reveal = !hide || shown[de];
          const m = de.match(ART);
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
                <button className="vocab-peek" onClick={() => setShown((s) => ({ ...s, [de]: true }))}>
                  ver significado
                </button>
              )}
              {ex && (
                <p className="vocab-ex">
                  <RichText html={ex} de="de" />
                  <SpeakButton id={"vkx-" + de} text={ex} label="Escuchar el ejemplo" />
                </p>
              )}
              <button className={"vocab-mark" + (isKnown ? " on" : "")} aria-pressed={isKnown} onClick={() => (isKnown ? delVal(key(de)) : setVal(key(de), "1"))}>
                {isKnown ? "✓ La sé" : "Marcar como sabida"}
              </button>
            </li>
          );
        })}
      </ul>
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

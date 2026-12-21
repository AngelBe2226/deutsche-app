import { useEffect, useMemo, useRef, useState } from "react";
import { COUNTRIES, TOPICS, TRIVIA } from "../data/trivia";
import { useProgress } from "../progress";
import RichText from "../components/RichText";
import SpeakButton from "../components/SpeakButton";

// Trivia de Alemania y Suiza: una tarjeta cada vez. Al responder se descubre
// la curiosidad y una frase en alemán con audio. Sin puntos: solo se cuenta
// lo descubierto (triv:<id> = "1" acertada a la primera, "0" fallada).
const key = (id) => `triv:${id}`;

function hash(s, seed = 0) {
  let h = seed >>> 0;
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}
function shuffled(list, seed) {
  return [...list].sort((a, b) => hash(a.id, seed) - hash(b.id, seed));
}
function optionOrder(id, n) {
  let h = hash(id, 7);
  const idx = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) >>> 0;
    const j = h % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}

export function Flag({ country, size = 18 }) {
  if (country === "ch")
    return (
      <svg className="tv-flag" viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
        <rect width="32" height="32" rx="4" fill="#d52b1e" />
        <path d="M13 6h6v7h7v6h-7v7h-6v-7H6v-6h7z" fill="#fff" />
      </svg>
    );
  return (
    <svg className="tv-flag" viewBox="0 0 30 20" width={size * 1.35} height={size * 0.9} aria-hidden="true">
      <rect width="30" height="20" rx="3" fill="#ffce00" />
      <path d="M3 0h24a3 3 0 0 1 3 3v4H0V3a3 3 0 0 1 3-3z" fill="#000" />
      <rect y="6.66" width="30" height="6.67" fill="#dd0000" />
    </svg>
  );
}

export default function TriviaPanel() {
  const { getVal, setVal } = useProgress();
  const [country, setCountry] = useState("all");
  const [topic, setTopic] = useState("all");
  const [view, setView] = useState("play");
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1e6));
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState(null);

  const filtered = useMemo(
    () => TRIVIA.filter((x) => (country === "all" || x.country === country) && (topic === "all" || x.topic === topic)),
    [country, topic]
  );
  // La baraja se fija al cambiar de filtro: primero lo que no has descubierto.
  // No se reordena al responder, para que la tarjeta no salte.
  const deck = useMemo(() => {
    const mix = shuffled(filtered, seed);
    return [...mix.filter((x) => getVal(key(x.id)) === null), ...mix.filter((x) => getVal(key(x.id)) !== null)];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtered, seed]);

  const found = (list) => list.filter((x) => getVal(key(x.id)) !== null).length;
  const allFound = found(TRIVIA);
  const card = deck[pos] || null;

  function resetDeck() {
    setPos(0);
    setPicked(null);
  }
  function choose(i) {
    if (picked !== null || !card) return;
    setPicked(i);
    if (getVal(key(card.id)) === null) setVal(key(card.id), i === card.answer ? "1" : "0");
  }
  function next() {
    setPicked(null);
    setPos((p) => p + 1);
  }
  function openCard(id) {
    const i = deck.findIndex((x) => x.id === id);
    setView("play");
    setPicked(null);
    setPos(i < 0 ? 0 : i);
  }

  return (
    <div className="tv">
      <div className="tv-head">
        <div className="tv-found">
          <span className="mono-label">Descubiertas</span>
          <span className="tv-found-n">
            {allFound} <span>de {TRIVIA.length}</span>
          </span>
          <span className="tv-found-bars">
            {Object.keys(COUNTRIES).map((c) => {
              const list = TRIVIA.filter((x) => x.country === c);
              return (
                <span key={c} className={"tv-found-bar is-" + c} title={`${COUNTRIES[c].label}: ${found(list)} de ${list.length}`}>
                  <Flag country={c} size={12} />
                  <span className="tv-track">
                    <span style={{ width: `${(found(list) / list.length) * 100}%` }} />
                  </span>
                  <span className="tv-found-c">
                    {found(list)}/{list.length}
                  </span>
                </span>
              );
            })}
          </span>
        </div>
        <div className="tv-filters">
          <div className="chip-row" role="group" aria-label="País">
            {[["all", "Los dos"], ["de", "Alemania"], ["ch", "Suiza"]].map(([id, label]) => (
              <button
                key={id}
                className={"chip-btn" + (country === id ? " on" : "")}
                aria-pressed={country === id}
                onClick={() => {
                  setCountry(id);
                  resetDeck();
                }}
              >
                {id !== "all" && <Flag country={id} size={12} />}
                {label}
              </button>
            ))}
          </div>
          <div className="chip-row" role="group" aria-label="Tema">
            {[["all", "Todo"], ...Object.entries(TOPICS).map(([id, t]) => [id, t.label])].map(([id, label]) => (
              <button
                key={id}
                className={"chip-btn" + (topic === id ? " on" : "")}
                aria-pressed={topic === id}
                onClick={() => {
                  setTopic(id);
                  resetDeck();
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="tv-views" role="tablist" aria-label="Vista">
            <button role="tab" aria-selected={view === "play"} className={view === "play" ? "on" : ""} onClick={() => setView("play")}>
              Jugar
            </button>
            <button role="tab" aria-selected={view === "all"} className={view === "all" ? "on" : ""} onClick={() => setView("all")}>
              Ver todas ({found(filtered)}/{filtered.length})
            </button>
          </div>
        </div>
      </div>

      {view === "all" ? (
        <AllCards list={filtered} getVal={getVal} onOpen={openCard} />
      ) : card ? (
        <PlayCard
          key={card.id}
          card={card}
          n={pos + 1}
          total={deck.length}
          picked={picked}
          wasKnown={getVal(key(card.id))}
          onChoose={choose}
          onNext={next}
          isLast={pos + 1 >= deck.length}
        />
      ) : (
        <div className="tv-end">
          <span className="tv-end-big">✓</span>
          <p>
            Has recorrido las {deck.length} curiosidades de esta selección
            {found(filtered) === filtered.length ? " y las tienes todas descubiertas" : ""}.
          </p>
          <div className="pl-actions">
            <button
              className="btn-pill"
              onClick={() => {
                setSeed((s) => s + 1);
                resetDeck();
              }}
            >
              Barajar y volver a empezar
            </button>
            <button className="btn-pill ghost" onClick={() => setView("all")}>
              Ver todas
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function PlayCard({ card, n, total, picked, wasKnown, onChoose, onNext, isLast }) {
  const ord = useMemo(() => optionOrder(card.id, card.options.length), [card.id]);
  const nextRef = useRef(null);
  const answered = picked !== null;
  const right = answered && picked === card.answer;

  useEffect(() => {
    if (answered) nextRef.current?.focus({ preventScroll: true });
  }, [answered]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      const k = e.key.toLowerCase();
      const i = "123".includes(k) ? "123".indexOf(k) : "abc".indexOf(k);
      if (!answered && i >= 0 && i < ord.length) onChoose(ord[i]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answered, ord, onChoose]);

  return (
    <article className={"quiz tv-card is-" + card.country + (answered ? " is-open" : "")}>
      <div className="tv-card-top">
        <span className="tv-tag">
          <Flag country={card.country} />
          {COUNTRIES[card.country].label}
          <span className="tv-dot">·</span>
          {TOPICS[card.topic].label}
        </span>
        <span className="mono-label">
          {n} / {total}
          {wasKnown !== null && !answered && <span className="tv-seen"> · ya descubierta</span>}
        </span>
      </div>
      <p className="q-question tv-q">{card.q}</p>
      <div className="opts">
        {ord.map((oi, i) => {
          let cls = "";
          if (answered && oi === card.answer) cls = "correct";
          else if (answered && oi === picked) cls = "wrong";
          return (
            <button key={oi} className={cls} disabled={answered} onClick={() => onChoose(oi)}>
              <span className="opt-key">{String.fromCharCode(65 + i)}</span>
              <span className="opt-text">{card.options[oi]}</span>
              {answered && oi === picked && <span className="opt-tag">tu respuesta</span>}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="tv-reveal">
          <span className={"tv-verdict " + (right ? "ok" : "no")}>{right ? "¡Bien visto!" : "Curioso, ¿verdad?"}</span>
          <span className="mono-label tv-know">¿Sabías que…?</span>
          <RichText as="p" className="tv-fact" html={card.fact} de="mixed" />
          <div className="tv-phrase">
            <SpeakButton id={`tv-${card.id}`} text={card.de} label="Escuchar la frase" />
            <span className="tv-phrase-txt">
              <span className="tv-de" lang="de">
                {card.de}
              </span>
              <span className="tv-es">{card.es}</span>
            </span>
          </div>
        </div>
      )}
      {answered && (
        <div className="pl-foot">
          <span />
          <button ref={nextRef} className="btn-pill pl-next" onClick={onNext}>
            {isLast ? "Terminar" : "Siguiente curiosidad"} →
          </button>
        </div>
      )}
    </article>
  );
}

function AllCards({ list, getVal, onOpen }) {
  return (
    <ul className="tv-grid">
      {list.map((x) => {
        const known = getVal(key(x.id)) !== null;
        return (
          <li key={x.id} className={"tv-mini is-" + x.country + (known ? " is-known" : "")}>
            <span className="tv-tag small">
              <Flag country={x.country} size={13} />
              {TOPICS[x.topic].label}
            </span>
            <p className="tv-mini-q">{x.q}</p>
            {known ? (
              <>
                <p className="tv-mini-a">{x.options[x.answer]}</p>
                <RichText as="p" className="tv-mini-fact" html={x.fact} de="mixed" />
                <div className="tv-phrase small">
                  <SpeakButton id={`tvm-${x.id}`} text={x.de} label="Escuchar la frase" />
                  <span className="tv-phrase-txt">
                    <span className="tv-de" lang="de">
                      {x.de}
                    </span>
                    <span className="tv-es">{x.es}</span>
                  </span>
                </div>
              </>
            ) : (
              <button className="tv-discover" onClick={() => onOpen(x.id)}>
                <span aria-hidden="true">?</span> Descubrir
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

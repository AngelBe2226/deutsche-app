import RichText from "./RichText";
import { useProgress } from "../progress";
import HighlightButton from "./HighlightButton";
import SpeakButton from "./SpeakButton";
import { quizSentence } from "../tts";
import { filledQuestion } from "../quizText";
import { next, parse, srsKey } from "../srs";

// Una pregunta de opción múltiple. Al responder se bloquea: la correcta se
// pone en verde y la elegida (si falla) en rojo, con la marca «tu respuesta».
// La respuesta correcta se escribe DENTRO del hueco y aparece un 🔊 para
// escuchar la frase completa (sin número ni pistas: quizSentence, el mismo
// texto que tiene MP3). El recuadro de explicación no repite la opción: solo
// ✓/✗ y el porqué.
export default function Quiz({ q }) {
  const { getVal, setVal } = useProgress();
  const saved = getVal(q.id);
  const chosen = saved === null ? null : parseInt(saved, 10);
  const answered = chosen !== null;

  function choose(i) {
    if (answered) return;
    setVal(q.id, String(i));
    // La respuesta alimenta el repaso espaciado (fallo = repasar hoy). Se
    // parte del estado previo para no perder el historial si se reinició.
    const prev = parse(getVal(srsKey(q.id)));
    setVal(srsKey(q.id), JSON.stringify(next(prev, i === q.correctIndex)));
  }

  const wasRight = answered && chosen === q.correctIndex;
  const answer = q.options[q.correctIndex];
  const filled = answered ? filledQuestion(q.question, answer) : null;
  const speech = answered ? q.say || quizSentence(q.question, answer) : "";

  return (
    <div className="quiz" data-qid={q.id}>
      <HighlightButton id={`hl:${q.id}`} label="quiz destacado" />
      <p className="q-question">
        <RichText html={filled || q.question} de="mixed" />
        {speech && <SpeakButton id={`${q.id}-say`} text={speech} label="Escuchar la frase" className="q-speak" />}
      </p>
      <div className="opts">
        {q.options.map((opt, i) => {
          const isCorrect = i === q.correctIndex;
          let cls = "";
          if (answered && isCorrect) cls = "correct";
          else if (answered && i === chosen) cls = "wrong";
          return (
            <button key={i} className={cls} disabled={answered} onClick={() => choose(i)}>
              <span className="opt-key">{String.fromCharCode(65 + i)}</span>
              <span className="opt-text">{opt}</span>
              {answered && i === chosen && <span className="opt-tag">tu respuesta</span>}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className={"fb show " + (wasRight ? "ok" : "no")}>
          <span className="why-mark" aria-hidden="true">
            {wasRight ? "✓" : "✗"}
          </span>
          <div className="fb-body">
            <p className="fb-head">
              {wasRight
                ? "¡Correcto!"
                : filled
                ? "No es esa: la correcta ya está en el hueco."
                : "No es esa: la correcta está en verde."}
            </p>
            {Array.isArray(q.explain) ? (
              <WhyList q={q} chosen={chosen} />
            ) : (
              q.explain && <RichText as="p" className="q-explain" html={q.explain} de="mixed" />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Si una pregunta trae una explicación por opción (lista), se muestran solo
// ✓/✗, «tu respuesta» y el porqué, sin repetir la palabra de la opción.
function WhyList({ q, chosen }) {
  return (
    <ul className="why-list">
      {q.explain.map((e, i) =>
        e ? (
          <li key={i} className={"why " + (i === q.correctIndex ? "why-ok" : "why-no")}>
            <span className="why-mark" aria-hidden="true">
              {i === q.correctIndex ? "✓" : "✗"}
            </span>
            <span>
              {i === chosen && <span className="why-tag">tu respuesta</span>} <RichText html={e} de="mixed" />
            </span>
          </li>
        ) : null
      )}
    </ul>
  );
}

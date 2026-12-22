import { useEffect, useRef, useState } from "react";
import WriteCheck from "../components/WriteCheck";

// Corrector de textos: escribe (o pega) un texto en alemán y la revisión por
// reglas marca los errores frecuentes. El borrador se queda en este navegador.
const KEY = "corrector-draft";

// Textos de ejemplo originales, con errores típicos a propósito.
const SAMPLES = [
  {
    id: "a2",
    level: "A2",
    label: "Email a una amiga",
    text: "Liebe Marta\n\nWie geht es dir? Ich bin jetzt in zürich und ich habe eine neue Wohnung. Die Wohnung ist mehr groß als meine alte Wohnung. Am samstag ich mache eine Party, weil ich habe Geburtstag. Ich habe 30 Jahre! Kannst du kommen? Ich habe nicht Zeit am Freitag, aber am Sonntag bin ich zu Hause.\n\nLiebe Grüße\nLaura",
  },
  {
    id: "b1",
    level: "B1",
    label: "Email formal: un piso",
    text: "Sehr geehrte Herr Becker,\n\nIch schreibe Ihnen, weil ich habe Ihre Anzeige im Internet gelesen. Ich interessiere mich für das Zimmer in der Goethestraße. Könntest du mir sagen ob das Zimmer noch frei ist? Ich möchte auch wissen, wie viel kostet die Miete. Ich bin gestern nach Berlin umgezogen und ich habe noch nicht eine Wohnung.\n\nMit freundlichen Grüßen,\nLaura Ruiz",
  },
  {
    id: "b2",
    level: "B2",
    label: "Opinión: teletrabajo",
    text: "Meiner Meinung nach ist das Homeoffice eine gute Idee. Einerseits man spart viel Zeit, weil man muss nicht ins Büro fahren. Andererseits ist es schwierig, wenn man allein ist und kennt nicht, wie es den Kollegen geht. Viele Leute denken dass die Arbeit zu Hause mehr langsam ist, aber das stimmt nicht. Deshalb ich finde, dass Firmen flexibel sein sollen.",
  },
];

const CHECKS = [
  ["Mayúsculas", "sustantivos, días y meses, idiomas, inicio de frase, minúscula tras el saludo"],
  ["Orden de palabras", "verbo en 2.ª posición (Heute gehe ich), verbo al final con weil/dass/wenn y en preguntas indirectas, participio e infinitivo al final"],
  ["Verbos", "concordancia (ich wohne, du kannst), haben o sein en el Perfekt, modales sin zu"],
  ["Casos y artículos", "dativo tras mit/bei/von/zu…, acusativo tras für/ohne…, einen tras haben o brauchen, género con ein/mein/kein"],
  ["Puntuación", "coma antes de dass/weil/ob/aber, coma tras el saludo y no tras la despedida, espacios, ¿ ¡"],
  ["Registro", "du y Sie mezclados, saludo y despedida según la carta, Ihnen con mayúscula"],
  ["Calcos del español", "Ich habe 30 Jahre, Ich bin Hunger, mehr groß, nicht + sustantivo (kein), kennen/wissen, in/nach + ciudad, zu/nach Hause, als/wenn"],
];

export default function CorrectorPanel() {
  const [text, setText] = useState(() => localStorage.getItem(KEY) || "");
  const saveT = useRef(null);
  const taRef = useRef(null);

  useEffect(() => {
    clearTimeout(saveT.current);
    saveT.current = setTimeout(() => {
      if (text) localStorage.setItem(KEY, text);
      else localStorage.removeItem(KEY);
    }, 400);
  }, [text]);

  const words = (text.match(/[A-Za-zÄÖÜäöüß]+/g) || []).length;

  return (
    <div className="cr">
      <div className="cr-samples">
        <span className="mono-label">Prueba con un ejemplo</span>
        {SAMPLES.map((s) => (
          <button
            key={s.id}
            className={"chip-btn" + (text === s.text ? " on" : "")}
            onClick={() => {
              setText(s.text);
              taRef.current?.focus();
            }}
          >
            {s.level} · {s.label}
          </button>
        ))}
      </div>

      <div className="cr-editor">
        <textarea
          ref={taRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
          lang="de"
          spellCheck={false}
          placeholder="Escribe o pega aquí tu texto en alemán: un email, una opinión, unas frases…"
          aria-label="Tu texto en alemán"
        />
        <div className="cr-foot">
          <span>{words} palabras</span>
          {text && (
            <button className="link-btn" onClick={() => setText("")}>
              Borrar
            </button>
          )}
        </div>
      </div>

      <WriteCheck text={text} onApply={setText} />

      <details className="cr-what">
        <summary>Qué revisa (y qué no)</summary>
        <ul>
          {CHECKS.map(([k, v]) => (
            <li key={k}>
              <b>{k}:</b> {v}.
            </li>
          ))}
        </ul>
        <p>
          No revisa todo: las terminaciones de los adjetivos, el vocabulario o si el contenido responde a la tarea necesitan tu criterio. Por eso, cuando una regla no está segura, se calla. Usa la revisión como una segunda lectura, no como una nota.
        </p>
      </details>
    </div>
  );
}

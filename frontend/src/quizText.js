// Pregunta de un ejercicio con la respuesta correcta escrita DENTRO del hueco
// (resaltada), para mostrarla al responder. El texto que se escucha es otro:
// quizSentence() de audio/texts.js, que además quita el número y las pistas
// entre paréntesis, y es exactamente el que tiene MP3 (lo usa el generador).
//
// El reparto de la respuesta entre varios huecos sigue la misma regla que
// quizSentence: «…» separa las partes («hat … gekauft»), y si hay tantos
// huecos como palabras, va una palabra en cada hueco.

const BLANK = /<span class="blank">[^<]*<\/span>/g;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function filledQuestion(questionHtml, answer) {
  let html = String(questionHtml || "");
  if (!/class="blank"/.test(html)) html = html.replace(/_{2,}/g, '<span class="blank">___</span>');
  const n = (html.match(BLANK) || []).length;
  if (!n) return null;
  const ans = String(answer || "");
  const parts = ans.includes("…")
    ? ans.split("…").map((x) => x.trim())
    : n > 1 && ans.split(/\s+/).length === n
    ? ans.split(/\s+/)
    : [ans];
  let i = 0;
  return html.replace(BLANK, () => {
    const v = parts.length === n ? parts[i] : i === 0 ? ans : "";
    i++;
    return v ? `<span class="blank filled">${esc(v)}</span>` : "";
  });
}

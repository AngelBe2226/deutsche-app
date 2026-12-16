// Pregunta de comprensión: se escribe con la correcta primero y se coloca
// en una posición fija según su id (así no está siempre en la A).
export function cq(id, question, options, explain) {
  const k = [...id].reduce((a, c) => a + c.charCodeAt(0), 0) % options.length;
  const opts = options.slice(1);
  opts.splice(k, 0, options[0]);
  return { id, question, options: opts, correctIndex: k, explain };
}

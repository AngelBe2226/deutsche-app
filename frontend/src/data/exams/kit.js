// Piezas para escribir los simulacros (data/exams/*.js).
// Todos los textos son originales; el formato imita los módulos de los
// certificados oficiales (Lesen, Hören, Sprachbausteine, Schreiben, Sprechen).

const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

// Opción múltiple: la correcta se escribe primero y se coloca según el texto.
export function mc(q, opts, why) {
  const k = hash(q) % opts.length;
  const o = opts.slice(1);
  o.splice(k, 0, opts[0]);
  return { q, o, a: k, why };
}
// richtig / falsch
export const rf = (q, yes, why) => ({ q, o: ["richtig", "falsch"], a: yes ? 0 : 1, why, fixed: true });
// ja / nein / Text sagt dazu nichts
export const jn = (q, v, why) => ({ q, o: ["ja", "nein", "Text sagt dazu nichts"], a: { ja: 0, nein: 1, nt: 2 }[v], why, fixed: true });
// Relacionar con un texto (A, B, C…): las letras las pone la parte.
export const pick = (q, letter, why) => ({ q, letter, why, fixed: true });

// Huecos de un texto: de opciones (la correcta primero) o abiertos.
export const gap = (seed, opts, why) => {
  const k = hash(seed + opts.join()) % opts.length;
  const o = opts.slice(1);
  o.splice(k, 0, opts[0]);
  return { o, a: k, why };
};
export const open = (ans, why) => ({ ans: [].concat(ans), why });

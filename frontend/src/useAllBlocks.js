import { useEffect, useMemo, useState } from "react";
import { api } from "./api";
import { useProgress } from "./progress";

// Contenido completo de todos los bloques, pedido una sola vez por sesión.
// Estándar de rendimiento: NO se pide al arrancar, solo cuando una vista lo
// necesita de verdad (buscador ⌘K, Repaso) — `enabled`.
let cache = null;

export function useAllBlocks(index, enabled = true) {
  const [blocks, setBlocks] = useState(null);

  useEffect(() => {
    if (!index.length || !enabled) return;
    if (!cache) {
      cache = Promise.all(index.map((b) => api.getBlock(b.block))).catch(() => {
        cache = null;
        return null;
      });
    }
    let alive = true;
    cache.then((b) => alive && b && setBlocks(b));
    return () => {
      alive = false;
    };
  }, [index, enabled]);

  return blocks;
}

// Índice ligero (ids de quiz por epígrafe, misma forma que los bloques) para
// las estadísticas y el repaso pendiente. `undefined` mientras carga; `null`
// si no hay índice ligero (modo backend) → la app usa los bloques completos.
let summaryP = null;
export function useBlockSummary() {
  const [summary, setSummary] = useState(undefined);
  useEffect(() => {
    summaryP ??= api.getSummary().catch(() => {
      summaryP = null;
      return null;
    });
    let alive = true;
    summaryP.then((s) => alive && setSummary(s ?? null));
    return () => {
      alive = false;
    };
  }, []);
  return summary;
}

// Aciertos / total de quizzes por bloque: { "03": { correct, total }, ... }.
export function useBlockStats(blocks) {
  const { progress } = useProgress();
  return useMemo(() => {
    const out = {};
    for (const blk of blocks || []) {
      let total = 0,
        correct = 0;
      for (const s of blk.sections || []) {
        for (const q of s.quiz || []) {
          total++;
          const saved = progress[q.id];
          if (saved != null && parseInt(saved, 10) === q.correctIndex) correct++;
        }
      }
      out[blk.block] = { correct, total };
    }
    return out;
  }, [blocks, progress]);
}

// Para vistas que solo necesitan la estructura (epígrafes, nivel, ids y
// respuesta correcta de los quizzes): el índice ligero si existe; si no, los
// bloques completos. Usar este hook salvo que haga falta el texto.
export function useBlocksLite(index) {
  const summary = useBlockSummary();
  const full = useAllBlocks(index, summary === null);
  return summary || full;
}

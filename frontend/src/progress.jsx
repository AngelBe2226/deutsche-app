import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { api, reportSaveError, reportSaveOk } from "./api";

// Cada escritura informa al indicador de sincronización: un fallo ya no se
// pierde en silencio (en la nube, además, queda en cola y se reintenta).
const track = (p) => p.then((r) => (reportSaveOk(), r), (e) => (reportSaveError(), undefined));

// Global progress store. Loads every saved key once, keeps it in memory,
// and writes through to the backend on each change (optimistic update).
const ProgressCtx = createContext(null);

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    api
      .getProgress()
      .then((data) => setProgress(data || {}))
      .catch(() => setProgress({}))
      .finally(() => setLoaded(true));
  }, []);

  const getVal = useCallback((key) => progress[key] ?? null, [progress]);

  const setVal = useCallback((key, value) => {
    setProgress((prev) => ({ ...prev, [key]: value }));
    track(api.setProgress(key, value));
  }, []);

  // Varias claves de una vez (una sola escritura en lote).
  const setMany = useCallback((items) => {
    if (!items || !Object.keys(items).length) return;
    setProgress((prev) => ({ ...prev, ...items }));
    track(api.importProgress(items));
  }, []);

  const delVal = useCallback((key) => {
    setProgress((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    return track(api.deleteProgress(key));
  }, []);

  // Deletes an explicit list of keys (not a prefix) — used to reset just
  // one epígrafe's quiz without risking a prefix collision (e.g. "s1"
  // matching "s10", "s11"...).
  const delMany = useCallback((keys) => {
    setProgress((prev) => {
      let changed = false;
      const next = { ...prev };
      for (const k of keys) {
        if (k in next) {
          delete next[k];
          changed = true;
        }
      }
      return changed ? next : prev;
    });
    return keys.length ? track(api.deleteMany(keys)) : Promise.resolve(); // una escritura en lote
  }, []);

  const resetPrefix = useCallback((prefix) => {
    setProgress((prev) => {
      const next = {};
      for (const k of Object.keys(prev)) if (!k.startsWith(prefix)) next[k] = prev[k];
      return next;
    });
    return track(api.resetPrefix(prefix));
  }, []);

  return (
    <ProgressCtx.Provider value={{ progress, loaded, getVal, setVal, setMany, delVal, delMany, resetPrefix }}>
      {children}
    </ProgressCtx.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressCtx);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}

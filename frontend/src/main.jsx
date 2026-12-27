import React, { Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { ProgressProvider } from "./progress.jsx";
import { AuthGate } from "./auth.jsx";
import "./styles/fonts.css";
import "./styles/tokens.css";
import "./styles/app.css";
import "./styles/gateway.css";

// La app va en su propio trozo: la pantalla de login no la descarga. Si ya hay
// una sesión guardada (lo normal), se empieza a descargar en el acto, en
// paralelo con la comprobación de la sesión.
const loadApp = () => import("./App.jsx");
const App = lazy(loadApp);
try {
  if (Object.keys(localStorage).some((k) => /^sb-.+-auth-token$/.test(k))) loadApp();
} catch {
  /* sin almacenamiento: se carga al entrar */
}

// AuthGate pide login (Supabase) en la WPA y en los Macs: un solo progreso.
// El `key` recarga el progreso cuando cambia la persona que ha entrado.
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthGate>
      {(session) => (
        <ProgressProvider key={session?.user?.id || "local"}>
          <Suspense fallback={<div className="app-boot" aria-busy="true" />}>
            <App />
          </Suspense>
        </ProgressProvider>
      )}
    </AuthGate>
  </React.StrictMode>
);

// Service worker solo en el build estático (PWA/GitHub Pages). En el modo
// backend no se registra, para no cachear respuestas de /api que cambian
// con cada sync.
if (import.meta.env.VITE_STATIC === "1" && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(import.meta.env.BASE_URL + "sw.js").catch(() => {});
  });
}


# Estándares del Índice de Alemán

Reglas para cualquier cambio de estructura, diseño o contenido. Nacen del
diagnóstico de diciembre de 2026 y de su corrección. Lo que se puede comprobar
automáticamente lo comprueba `npm run build` (vía `scripts/check-design.mjs`);
lo demás se revisa a mano antes de publicar.

## 1. Contenido

- **Original.** Nada copiado de deutsch.lingolia.com, Duden, Goethe-Institut ni
  editoriales. Literatura: solo dominio público.
- **Idioma.** Interfaz y explicaciones en español; ejemplos en alemán estándar
  (Hochdeutsch) con la traducción al lado.
- **Audio.** Cada frase alemana nueva debe poder escucharse: añádela al
  recolector `scripts/audio/collect.mjs`.
- **Offline-first.** Todo el contenido vive en archivos de datos del repo. Nada
  de llamadas a una IA en tiempo de ejecución.
- **Sin gamificar.** Nada de puntos, vidas ni rachas nuevas.
- **Formato.** Porcentajes con `fmtPct()` de `src/format.js` («80 %», espacio
  fino irrompible). Nada de emojis como iconos (✔ comprobado en el build):
  usa los SVG de `components/Icons.jsx` (24×24, trazo 1,8).

## 2. Diseño

- **No cambiar la identidad visual.** Las piezas nuevas usan los tokens y
  estilos existentes.
- **Tokens, no valores sueltos.** Colores, tamaños de letra, espaciados y
  movimiento salen de `src/styles/tokens.css`:
  - texto: `--ink`, `--ink-soft`, `--ink-faint`, `--ink-dim` (sobre superficies
    de color), `--red-text` (rojo para texto), `--ink-fixed`/`--paper-fixed`
    (piezas que no cambian en oscuro);
  - fondos rojos con texto blanco: `--red-fill`;
  - tipografía: `--fs-2xs` … `--fs-display`; espaciado: `--sp-1` … `--sp-12`;
  - movimiento: `--dur-fast|base|slow`, `--hover-t`, `--ease-out`, `--ease-spring`.
- **Trinquete (✔ build).** El número de `font-size` sin token, colores `#hex`
  literales y `!important` en `app.css`/`gateway.css` no puede subir
  (`scripts/design-baseline.json`). Si lo bajas, fíjalo con
  `npm run check -- --update`.
- **Modo oscuro (✔ build).** Los dos bloques oscuros de `tokens.css` (sistema e
  interruptor) deben ser idénticos: cambia los dos a la vez.
- **Comprobar siempre** en claro, oscuro y móvil 375 px, sin desbordes
  horizontales ni texto cortado.

## 3. Accesibilidad

- **Contraste AA (✔ build para los tokens).** Texto ≥ 4,5:1; iconos y la
  estrella ≥ 3:1. Nada de bajar el contraste con `opacity` en texto: usa
  `--ink-faint`/`--ink-dim` o mezcla el fondo (`color-mix`).
- **Foco visible.** Todo control muestra el contorno estándar (2,5 px, tinta).
  No quites `outline` sin sustituto.
- **Zonas táctiles.** En pantallas táctiles todo control mide ≥ 44×44 px: si
  creas un control pequeño, añádelo a la lista `(pointer: coarse)` de
  `gateway.css`.
- **Texto ≥ 12 px** (`--fs-2xs` es el mínimo).
- **Movimiento.** Toda animación respeta `prefers-reduced-motion`.

## 4. Rendimiento

- **Nada de contenido completo al arrancar.** Inicio solo pide `_summary.json`
  e `_index.json`. Para estructura (epígrafes, niveles, ids de quiz) usa
  `useBlocksLite`; `useAllBlocks(index, enabled)` solo cuando haga falta el
  texto de todos los bloques (buscador, Repaso, Destacados).
- **Paneles y datos nuevos, diferidos.** Toda sección nueva entra con
  `React.lazy` (ver `panels/ExtraPanel.jsx`); sus datos, con `import()`. No
  importes datos grandes desde módulos que carga Inicio.
- **Bloques versionados.** `block_XX.json?v=<hash>` se genera en el build
  (`scripts/copy-content.mjs`) y el service worker lo guarda para siempre. Si
  cambias la estrategia de caché, sube `CACHE` en `public/sw.js`.
- **Presupuesto.** JS de la pantalla de login ≤ 90 KiB gz; paquete principal
  tras el login ≤ 200 KiB gz. Mídelo en la salida de `npm run build`.
- **Fuentes propias.** Instrument Serif, Geist y Geist Mono se sirven desde
  `src/assets/fonts/` (`src/styles/fonts.css`, solo latin y latin-ext, OFL).
  Nada de Google Fonts ni otras peticiones a terceros para la interfaz. Una
  fuente nueva se añade igual, con su licencia al lado.
- **Supabase ligero.** Solo `@supabase/auth-js` y `@supabase/postgrest-js`
  (`src/supabase.js`). No vuelvas a `@supabase/supabase-js`.

## 5. Fiabilidad

- **Ningún fallo silencioso.** Las escrituras de progreso pasan por `track()`
  (`progress.jsx`) y alimentan el indicador de guardado. Nada de
  `.catch(() => {})` en guardados.
- **Escrituras en lote.** Varias claves: `setMany` / `delMany` (una petición).
- **Errores de carga con salida.** Cualquier carga que pueda fallar ofrece
  «Reintentar».

- **Tests (`npm test`, Vitest).** Lógica del repaso espaciado, la ruta y el
  plan, el corrector, los formatos y la integridad de TODO el contenido (ids
  de quiz únicos, respuesta correcta válida, niveles CEFR). Corren en cada
  despliegue: si fallan, no se publica. Lógica nueva → test nuevo en
  `frontend/tests/`.

## 6. Seguridad y operaciones

- Claves solo en `.env.local` (nunca en git ni por chat). Nunca la clave
  `service_role` de Supabase.
- Parar procesos solo por PID y solo los de german-index.
- Pedir permiso antes de descargar paquetes, fuentes o herramientas, indicando
  cuánto ocupan.
- Tras cada pieza: `npm test` y `npm run build` → vista previa (claro, oscuro, 375 px) →
  commit → push → comprobar el despliegue.

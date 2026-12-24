// Service worker de la PWA (solo se registra en el build estático de Pages).
//  - Página y contenido (HTML, JSON, manifest): red primero → cada cambio
//    publicado se ve en la siguiente apertura; la caché solo se usa sin red.
//  - /assets/ (nombres con hash, inmutables): caché primero.
//  - Bloques versionados (content/block_XX.json?v=<hash>): caché primero; el
//    hash cambia cuando cambia el bloque, así que nunca se sirve uno viejo.
//    Al guardar uno nuevo se borran sus versiones anteriores.
//  - Otros orígenes (Supabase, fuentes) no se tocan.
const CACHE = "german-index-v3";
// Audios de voz (MP3 en R2): su nombre es el hash del texto, así que nunca
// cambian. Caché primero y en una caché aparte que sobrevive a las versiones.
// 2026-12-21: renombrada al rehacer todo a 64 kbps; la de 48 kbps se borra al
// activarse y cada MP3 se pide saltándose la caché HTTP del navegador.
const VOICE_CACHE = "voice-audio-64";
const VOICE_RE = /\/[\w-]+\/[0-9a-f]{2}\/[0-9a-f]{14}\.mp3$/;

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== VOICE_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function networkFirst(req) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(req, { cache: "no-store" });
    if (res && res.ok) cache.put(req, res.clone());
    return res;
  } catch {
    const cached = await cache.match(req, { ignoreSearch: req.mode === "navigate" });
    if (cached) return cached;
    if (req.mode === "navigate") {
      const shell = await cache.match(self.registration.scope);
      if (shell) return shell;
    }
    return Response.error();
  }
}

async function cacheFirst(req) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(req);
  if (cached) return cached;
  const res = await fetch(req);
  if (res && res.ok) cache.put(req, res.clone());
  return res;
}

async function voiceFirst(req) {
  const cache = await caches.open(VOICE_CACHE);
  const cached = await cache.match(req.url);
  if (cached) return cached;
  const res = await fetch(req, { cache: "reload" });
  if (res && res.ok) cache.put(req.url, res.clone());
  return res;
}

async function versionedBlock(req) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(req);
  if (cached) return cached;
  const res = await fetch(req);
  if (res && res.ok) {
    const path = new URL(req.url).pathname;
    for (const k of await cache.keys()) {
      const u = new URL(k.url);
      if (u.pathname === path && u.search !== new URL(req.url).search) cache.delete(k);
    }
    cache.put(req, res.clone());
  }
  return res;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (VOICE_RE.test(url.pathname)) {
    event.respondWith(voiceFirst(req));
    return;
  }
  if (url.origin !== self.location.origin) return;

  if (url.pathname.includes("/assets/")) event.respondWith(cacheFirst(req));
  else if (/\/content\/block_\w+\.json$/.test(url.pathname) && url.searchParams.has("v")) event.respondWith(versionedBlock(req));
  else event.respondWith(networkFirst(req));
});

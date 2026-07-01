/* ═══════════════════════════════════════════════
   FLOOS — Service Worker
   Permet l'installation sur l'écran d'accueil
   (Android/iPhone) et un fonctionnement hors-ligne
   minimal de l'interface (jamais des transactions :
   toute opération financière DOIT exiger une
   connexion active, voir index.html → offline listener).
═══════════════════════════════════════════════ */

const CACHE_NAME = 'floos-cache-v1';
const APP_SHELL = [
  './index.html',
  './config.js',
  './manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(names =>
      Promise.all(names.filter(n => n !== CACHE_NAME).map(n => caches.delete(n)))
    ).then(() => self.clients.claim())
  );
});

// Stratégie : cache-first pour le shell statique, network-first pour tout le reste.
// Jamais de cache pour des appels d'API financiers (aucun endpoint /v1/ ne doit être mis en cache).
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  if (url.pathname.includes('/v1/')) {
    // Ne jamais servir de données financières depuis le cache
    event.respondWith(fetch(event.request).catch(() =>
      new Response(JSON.stringify({error: 'offline'}), {headers: {'Content-Type': 'application/json'}, status: 503})
    ));
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => {
      const fetchPromise = fetch(event.request).then(networkResp => {
        if (networkResp && networkResp.status === 200) {
          const clone = networkResp.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return networkResp;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});

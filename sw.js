/**
 * CHO Marawi Portal — Service Worker
 * Keeps core app shell icons/offline view cached and safely bypasses
 * authenticated API routes, POST requests, and Vite dev HMR traffic.
 */

const SHELL_CACHE = 'cho-marawi-shell-v1';
const STATIC_CACHE = 'cho-marawi-static-v1';

const SCOPE_URL = new URL(self.registration.scope);
const resolveScopeUrl = (path) => new URL(path, SCOPE_URL).href;

const PRECACHE_URLS = [
  resolveScopeUrl('offline.html'),
  resolveScopeUrl('manifest.webmanifest'),
  resolveScopeUrl('frontend/assets/images/pwa/icon-192.png'),
  resolveScopeUrl('frontend/assets/images/pwa/icon-512.png'),
  resolveScopeUrl('frontend/assets/images/pwa/apple-touch-icon.png'),
];

const DEV_OR_API_PATTERN = /(\/api\/|\/backend\/|\/@vite|\/@fs|\/@id|\/__vite_ping|\/node_modules\/)/;
const DEV_QUERY_PATTERN = /[?&](t|import|raw|url|inline|direct)(?:[=&]|$)/;
const STATIC_PATH_PATTERN = /(\/dist\/assets\/|\/frontend\/assets\/images\/|\/frontend\/assets\/locales\/|\.(?:png|jpg|jpeg|webp|svg|woff2?|ico)(?:\?|$))/i;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_URLS.map((url) =>
            fetch(url, { cache: 'reload' }).then((res) => {
              if (res.ok) return cache.put(url, res);
              return null;
            })
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('cho-marawi-') && key !== SHELL_CACHE && key !== STATIC_CACHE)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (DEV_OR_API_PATTERN.test(url.pathname)) return;
  if (DEV_QUERY_PATTERN.test(url.search)) return;

  // Navigation requests: network-first, offline fallback only (never cache auth HTML)
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(() =>
        caches.match(resolveScopeUrl('offline.html')).then((cached) => {
          return cached || new Response('Offline', { status: 503, statusText: 'Offline' });
        })
      )
    );
    return;
  }

  // Static production bundles, images, fonts, locales: stale-while-revalidate
  if (STATIC_PATH_PATTERN.test(url.pathname + url.search)) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then((response) => {
            if (response && response.ok && response.type === 'basic') {
              cache.put(request, response.clone());
            }
            return response;
          })
          .catch(() => cached);

        return cached || networkPromise;
      })
    );
  }
});

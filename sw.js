/* ============================================================
   KUNCI VMS · PWA Service Worker (Offline-First App Shell)
   Precaches core shell assets, logos, mascot, and screens; uses
   stale-while-revalidate for fast mobile startup & offline use.
   ============================================================ */
const CACHE_NAME = 'kunci-pwa-v5';

const PRECACHE_URLS = [
  './',
  './index.html',
  './login.html',
  './visitor-dashboard.html',
  './visitor-new-visit.html',
  './visitor-my-visit.html',
  './visitor-my-account.html',
  './guard-checkin.html',
  './guard-visits.html',
  './guard-visit-history.html',
  './staff-dashboard.html',
  './staff-approvals.html',
  './staff-visits.html',
  './staff-my-visit.html',
  './staff-new-visit.html',
  './staff-my-account.html',
  './systemadmin-users.html',
  './superadmin-users.html',
  './superadmin-guards.html',
  './superadmin-configuration.html',
  './superadmin-workflow.html',
  './admin-delegation.html',
  './admin-audit.html',
  './helpdesk.html',
  './admin-tickets.html',
  './tailwind.css',
  './theme.js',
  './mascot.js',
  './shell.js',
  './notifications.js',
  './script.js',
  './manifest.webmanifest',
  './assets/kunci-logo.svg',
  './assets/kunci-logo-reversed.svg',
  './assets/kunci-mascot-sprite.png',
  './assets/kunci-mascot-frame1.png',
  './assets/kunci-mascot.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-512.png',
  './assets/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        PRECACHE_URLS.map((url) => cache.add(url))
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Ignore query cache-busters when matching precached local assets
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: true });
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            cache.put(req, res.clone());
          }
          return res;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});

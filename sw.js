/* ============================================================
   KUNCI VMS · service worker — offline-first app shell.
   Strategy:
   - Precache every page + shared asset at install so the whole
     mockup works offline after the first visit.
   - Runtime: cache-first for same-origin GETs (HTML, CSS, JS,
     icons, fonts), network-falling-back-to-cache otherwise.
   - Stale-while-revalidate for Google Fonts CSS (needs fresh
     font files at runtime) with a soft cache for the font files.
   ============================================================ */
var CACHE = 'kunci-vms-pwa-v1';
var PRECACHE = [
  'index.html',
  'login.html',
  'visitor-dashboard.html',
  'visitor-new-visit.html',
  'visitor-my-visit.html',
  'visitor-my-account.html',
  'guard-checkin.html',
  'guard-visits.html',
  'guard-visit-history.html',
  'staff-dashboard.html',
  'staff-approvals.html',
  'staff-visits.html',
  'staff-my-visit.html',
  'staff-new-visit.html',
  'staff-my-account.html',
  'superadmin-users.html',
  'superadmin-configuration.html',
  'systemadmin-users.html',
  'admin-audit.html',
  'helpdesk.html',
  'tailwind.css',
  'script.js',
  'shell.js',
  'theme.js',
  'pwa.js',
  'assets/kunci-logo.svg',
  'assets/kunci-logo-reversed.svg',
  'assets/icon-192.png',
  'assets/icon-512.png',
  'assets/maskable-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(
        PRECACHE.map(function (url) {
          // request with cache-bust-free plain fetch; failures are
          // logged but never fail the install (page set is additive)
          return cache.add(new Request(url, { cache: 'reload' })).catch(function (err) {
            console.warn('KUNCI SW: precache miss', url, err);
          });
        })
      );
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE; })
            .map(function (k) { return caches.delete(k); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);

  // Google Fonts stylesheet: stale-while-revalidate
  if (url.hostname === 'fonts.googleapis.com') {
    e.respondWith(staleWhileRevalidate(req));
    return;
  }
  // font files: cache-first (they are content-addressed and immutable)
  if (url.hostname === 'fonts.gstatic.com') {
    e.respondWith(cacheFirst(req));
    return;
  }
  // same-origin app shell + assets: cache-first with network fill
  if (url.origin === location.origin) {
    e.respondWith(cacheFirst(req));
    return;
  }
  // everything else (none in this mockup): plain network
});

function cacheFirst(req) {
  return caches.match(req).then(function (hit) {
    if (hit) return hit;
    return fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      // offline and no cache: navigation requests fall back to the
      // cached start page so the app never dead-ends
      if (req.mode === 'navigate') {
        return caches.match('login.html');
      }
    });
  });
}

function staleWhileRevalidate(req) {
  return caches.match(req).then(function (hit) {
    var refresh = fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () { return hit; });
    return hit || refresh;
  });
}

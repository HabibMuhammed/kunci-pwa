/* ============================================================
   KUNCI VMS • service worker — offline-capable app shell.
   Strategy:
   - Precache every page + shared asset at install so the whole
     mockup works offline after the first visit.
   - Runtime: NETWORK-FIRST for navigations and CSS/JS (users get
     updates as soon as they're published; cache covers offline),
     cache-first for immutable assets (icons, fonts).
   - Offline navigation fallback: the role-agnostic shell cache
     keeps the app usable; never bounce a signed-in user to login.
   ============================================================ */
var CACHE = 'kunci-vms-pwa-v12';
/* must match the icons declared in manifest.json so an installed,
   offline app never shows a broken icon */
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
  'superadmin-guards.html',
  'superadmin-workflow.html',
  'superadmin-configuration.html',
  'systemadmin-users.html',
  'admin-audit.html',
  'admin-delegation.html',
  'helpdesk.html',
  'tailwind.css',
  'script.js',
  'shell.js',
  'notifications.js',
  'theme.js',
  'mascot.js',
  'pwa.js',
  'manifest.json',
  'assets/kunci-font.woff2',
  'assets/kunci-logo.svg',
  'assets/kunci-logo-reversed.svg',
  'assets/kunci-logo-lockup.svg',
  'assets/kunci-logo-lockup-reversed.svg',
  'assets/kunci-kiko.svg',
  'assets/kunci-mascot-sprite.png',
  'assets/prod-icon-192.png',
  'assets/prod-icon-512.png',
  'assets/prod-icon-maskable-512.png'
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

/* update flow: pwa.js shows a "Refresh" prompt and posts this message
   when the user accepts — activate the waiting SW immediately */
self.addEventListener('message', function (e) {
  if (e.data === 'skip-waiting') {
    self.skipWaiting().then(function () {
      self.clients.matchAll({ type: 'window' }).then(function (clients) {
        clients.forEach(function (client) { client.postMessage('reload-for-update'); });
      });
    });
  }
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
  if (url.origin === location.origin) {
    // navigations + CSS/JS: network-first so updates reach users on
    // the first load after publish; the cache covers offline use
    var isNav = req.mode === 'navigate';
    var isDoc = /\.html(\?|$)/.test(url.pathname) || isNav;
    var isLive = isDoc || /\.(css|js)(\?|$)/.test(url.pathname);
    if (isLive) {
      e.respondWith(networkFirst(req));
      return;
    }
    // icons/images/fonts: cache-first (immutable in practice)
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
      return offlineNavFallback(req);
    });
  });
}

function networkFirst(req) {
  return fetch(req).then(function (res) {
    if (res && res.ok) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
    }
    return res;
  }).catch(function () {
    return caches.match(req).then(function (hit) {
      return hit || offlineNavFallback(req);
    });
  });
}

/* offline and uncached: serve a cached page so the app never
   dead-ends. Login is the LAST resort — bounce a signed-in user
   to a page they already have instead of implying "signed out". */
function offlineNavFallback(req) {
  if (req.mode !== 'navigate' && !/\.html(\?|$)/.test(new URL(req.url).pathname)) return;
  return caches.match('visitor-dashboard.html')
    .then(function (hit) { return hit || caches.match('login.html'); });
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

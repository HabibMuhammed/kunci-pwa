/* ============================================================
   KUNCI VMS • PWA runtime — service worker registration +
   install prompt wiring + offline/connectivity feedback.
   - Registers sw.js (offline shell cache) on every page and
     surfaces a visible "update available → refresh" prompt when
     a new service worker takes over (never silently hijack).
   - Listens for beforeinstallprompt: when captured, the
     "Install app" row inside the "More" sheet becomes visible
     and clicking it triggers the native install dialog.
   - Shows a fixed offline banner when navigator.onLine goes
     false (guard posts run on flaky remote connections).
   - Keeps the <meta name="theme-color"> in sync with the active
     theme so the browser/OS chrome (app bar area) matches.
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- service worker + update flow ---------------- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        // a waiting SW means a new version is ready but held back:
        // tell the user instead of silently skipWaiting-ing over them
        function notifyUpdate() {
          if (!reg.waiting) return;
          var bar = document.createElement('div');
          bar.className = 'offline-banner';
          bar.setAttribute('role', 'status');
          bar.style.background = 'var(--k-blue-bg)';
          bar.style.color = 'var(--k-blue-deep)';
          bar.style.borderColor = 'rgba(29,95,138,.3)';
          bar.innerHTML = '<span>A new version of the app is available.</span>';
          var refresh = document.createElement('button');
          refresh.type = 'button';
          refresh.className = 'btn btn-sm';
          refresh.textContent = 'Refresh';
          refresh.addEventListener('click', function () {
            reg.waiting.postMessage('skip-waiting');
          });
          bar.appendChild(refresh);
          document.body.appendChild(bar);
        }
        if (reg.waiting && navigator.serviceWorker.controller) notifyUpdate();
        reg.addEventListener('updatefound', function () {
          reg.installing && reg.installing.addEventListener('statechange', function () {
            if (this.state === 'installed' && navigator.serviceWorker.controller) notifyUpdate();
          });
        });
      }).catch(function (err) {
        console.warn('KUNCI PWA: service worker registration failed', err);
      });

      navigator.serviceWorker.addEventListener('message', function (e) {
        if (e.data === 'reload-for-update') window.location.reload();
      });
    });
  }

  /* ---------------- offline / connectivity banner ---------------- */
  function setOfflineBanner(off) {
    var bar = document.getElementById('offline-banner');
    if (off && !bar) {
      bar = document.createElement('div');
      bar.id = 'offline-banner';
      bar.className = 'offline-banner';
      bar.setAttribute('role', 'status');
      bar.innerHTML = '<span aria-hidden="true">⚠</span><span>You\'re offline — showing cached data. Actions will sync when the connection returns.</span>';
      document.body.appendChild(bar);
    } else if (!off && bar) {
      bar.remove();
    }
  }
  window.addEventListener('online', function () { setOfflineBanner(false); });
  window.addEventListener('offline', function () { setOfflineBanner(true); });
  if (navigator.onLine === false) setOfflineBanner(true);

  /* ---------------- install prompt ---------------- */
  var deferredPrompt = null;

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    var row = document.getElementById('install-btn');
    if (row) row.hidden = false;
  });

  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    var row = document.getElementById('install-btn');
    if (row) row.hidden = true;
  });

  // the "More" sheet markup is injected by shell.js before this
  // script runs (script order: theme.js → shell.js → script.js →
  // pwa.js), so delegation is belt-and-braces for late injection
  document.addEventListener('click', function (e) {
    var row = e.target.closest ? e.target.closest('#install-btn') : null;
    if (!row || !deferredPrompt) return;
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then(function (choice) {
      if (choice && choice.outcome === 'accepted') {
        row.hidden = true;
        deferredPrompt = null;
      }
    });
  });

  /* ---------------- theme-color sync ----------------
     The meta tag is authored per-page (light + dark variants via
     media queries in supporting browsers); where only a single
     tag exists, keep it in sync with the active theme so the
     standalone-app chrome matches the page canvas (--k-canvas),
     not a foreign white surface. */
  function syncThemeColor() {
    var meta = document.querySelector('meta[name="theme-color"]:not([media])');
    if (!meta) return;
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    meta.setAttribute('content', dark ? '#0A0F1C' : '#FDF9FA');
  }
  syncThemeColor();
  new MutationObserver(syncThemeColor).observe(document.documentElement, {
    attributes: true, attributeFilter: ['data-theme']
  });
})();

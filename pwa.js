/* ============================================================
   KUNCI VMS · PWA runtime — service worker registration +
   install prompt wiring.
   - Registers sw.js (offline shell cache) on every page.
   - Listens for beforeinstallprompt: when captured, the
     "Install app" row inside the "More" sheet becomes visible
     and clicking it triggers the native install dialog.
   - Keeps the <meta name="theme-color"> in sync with the active
     theme so the browser/OS chrome (app bar area) matches.
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- service worker ---------------- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function (err) {
        console.warn('KUNCI PWA: service worker registration failed', err);
      });
    });
  }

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
     standalone-app chrome matches the app bar surface. */
  function syncThemeColor() {
    var meta = document.querySelector('meta[name="theme-color"]:not([media])');
    if (!meta) return;
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    meta.setAttribute('content', dark ? '#101828' : '#FFFFFF');
  }
  syncThemeColor();
  new MutationObserver(syncThemeColor).observe(document.documentElement, {
    attributes: true, attributeFilter: ['data-theme']
  });
})();

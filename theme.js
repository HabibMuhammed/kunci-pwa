/* ============================================================
   KUNCI · Mobile PWA Bootstrap — Theme (Light/Dark), Language
   (BM/EN), PWA Head Meta, Service Worker & Install Prompt.
   Runs synchronously in <head> before first paint to prevent FOUC.
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'kunci-theme';
  var LANG_KEY = 'kunci-lang';

  function injectPwaHead() {
    var head = document.head;
    if (!head) return;
    function ensure(sel, tag, attrs) {
      if (head.querySelector(sel)) return;
      var el = document.createElement(tag);
      Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
      head.appendChild(el);
    }
    ensure('link[rel="manifest"]', 'link', { rel: 'manifest', href: 'manifest.webmanifest' });
    ensure('link[rel="icon"]', 'link', { rel: 'icon', type: 'image/png', href: 'assets/icon-192.png' });
    ensure('link[rel="apple-touch-icon"]', 'link', { rel: 'apple-touch-icon', href: 'assets/apple-touch-icon.png' });
    ensure('meta[name="theme-color"]', 'meta', { name: 'theme-color', content: '#FDF9FA' });
    ensure('meta[name="apple-mobile-web-app-capable"]', 'meta', { name: 'apple-mobile-web-app-capable', content: 'yes' });
    ensure('meta[name="mobile-web-app-capable"]', 'meta', { name: 'mobile-web-app-capable', content: 'yes' });
    ensure('meta[name="apple-mobile-web-app-status-bar-style"]', 'meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'default' });
    ensure('meta[name="apple-mobile-web-app-title"]', 'meta', { name: 'apple-mobile-web-app-title', content: 'KUNCI' });
  }

  injectPwaHead();

  function initialTheme() {
    try {
      var saved = localStorage.getItem(KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {}
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function syncThemeColorMeta(theme) {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0A0F1C' : '#FDF9FA');
  }

  function apply(theme) {
    if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
    syncThemeColorMeta(theme);
  }

  apply(initialTheme());

  var SUN = '<svg class="ic-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg class="ic-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';

  function toggle(btnEl) {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Blurred icon morph transition (Visual Craft Rule 7)
    if (btnEl && !reduced) {
      btnEl.setAttribute('data-state', 'changing');
      setTimeout(function () {
        apply(next);
        btnEl.removeAttribute('data-state');
      }, 130);
    } else if (document.startViewTransition && !reduced) {
      document.startViewTransition(function () { apply(next); });
    } else {
      apply(next);
    }
    try { localStorage.setItem(KEY, next); } catch (e) {}
  }

  var lang = 'en';
  try { lang = localStorage.getItem(LANG_KEY) === 'bm' ? 'bm' : 'en'; } catch (e) {}

  function syncLogos() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('.logo-flip').forEach(function (img) {
      if (!img._origSrc) img._origSrc = img.getAttribute('src') || 'assets/kunci-logo.svg';
      img.setAttribute('src', dark ? 'assets/kunci-logo-reversed.svg' : img._origSrc);
    });
  }

  function mountControls() {
    syncLogos();
    new MutationObserver(syncLogos).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    // Mount into the topbar slot when inside the app shell, or login top strip
    var host = document.getElementById('topbar-controls') || document.getElementById('login-controls');
    if (!host) {
      host = document.createElement('div');
      host.className = 'floating-controls';
      host.id = 'floating-controls';
      document.body.appendChild(host);
    }

    if (!document.getElementById('lang-toggle')) {
      var langBtn = document.createElement('button');
      langBtn.type = 'button';
      langBtn.className = 'ctrl-btn lang-toggle';
      langBtn.id = 'lang-toggle';
      langBtn.setAttribute('aria-label', 'Toggle language — Bahasa Melayu / English');
      langBtn.setAttribute('aria-pressed', lang === 'bm' ? 'true' : 'false');
      langBtn.textContent = lang === 'bm' ? 'BM' : 'EN';
      langBtn.addEventListener('click', function () {
        lang = lang === 'bm' ? 'en' : 'bm';
        try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
        langBtn.textContent = lang === 'bm' ? 'BM' : 'EN';
        langBtn.setAttribute('aria-pressed', lang === 'bm' ? 'true' : 'false');
      });
      host.appendChild(langBtn);
    }

    if (!document.getElementById('theme-toggle')) {
      var themeBtn = document.createElement('button');
      themeBtn.type = 'button';
      themeBtn.className = 'ctrl-btn theme-toggle icon-swap';
      themeBtn.id = 'theme-toggle';
      themeBtn.setAttribute('aria-label', 'Toggle dark mode');
      themeBtn.innerHTML = MOON + SUN;
      themeBtn.addEventListener('click', function () { toggle(themeBtn); });
      host.appendChild(themeBtn);
    }
  }

  /* Deferred so shell.js (if present) creates #topbar-controls first */
  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(mountControls, 0);
  });

  /* PWA Service Worker & Install Prompt Manager */
  var deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    document.documentElement.setAttribute('data-pwa-installable', '1');
  });

  if ('serviceWorker' in navigator && /^https?:$/i.test(window.location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }

  window.KUNCI_PWA = {
    canInstall: function () { return !!deferredPrompt; },
    promptInstall: function () {
      if (!deferredPrompt) return Promise.resolve(false);
      deferredPrompt.prompt();
      return deferredPrompt.userChoice.then(function (choice) {
        deferredPrompt = null;
        document.documentElement.removeAttribute('data-pwa-installable');
        return choice && choice.outcome === 'accepted';
      });
    },
    mountControls: mountControls
  };
})();

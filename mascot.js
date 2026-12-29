/* ============================================================
   KUNCI · Pixel Mascot Component (kunci-mascot-sprite.png)
   Extends kunci-mascot-sprite-ai-spec.md for the 8-frame sheet:
     - 8 equal 512x512 frames in one horizontal strip (4096x512):
       the 4 authored idle+wave frames plus 4 generated in-between
       smear frames → background-size: 800% 100%,
       image-rendering: pixelated, 1.2s steps(8) infinite
       (double the framerate of the 4-frame cut).
     - Configurable sizes: 'sm' (48px), 'md' (80px), 'lg' (128px),
       or any custom numeric pixel size
     - Accessibility prefers-reduced-motion fallback freezing Frame 1
     - Neo-pixel state overlays for loading, success (QR Verified),
       guard portal, and alert (Access Denied)
     - Interactivity: hover/focus speeds the wave up, tap hops and
       rotates through per-role tips, double-tap does a happy spin.
   ============================================================ */
(function () {
  'use strict';

  var SIZE_PRESETS = { sm: 48, md: 80, lg: 128 };

  var TIPS = {
    visitor: [
      'Tap "QR Pass" at the guard post — use Brightness Boost for instant scanning!',
      'Sasaran Tinggi sites go through two approvals before your QR pass is issued.',
      'Your details are pre-filled on Step 1 so applying takes under a minute.'
    ],
    staff: [
      'Approvals with a badge are waiting for your decision.',
      'Swipe the status chips in Visits to filter before exporting CSV.',
      'Tap "More" on the bottom bar for My Visit, Account, and Admin tools.'
    ],
    guard: [
      'Passes are location-gated — verify the site matches your duty location.',
      'Adjust the Demo Clock to test visit-window gating live.',
      'Tap any visitor or vehicle thumbnail to inspect it full-size.'
    ],
    welcome: [
      'Hi! I’m Kunci — pick your role below to unlock your mobile pass workspace.'
    ],
    empty: [
      'Nothing here yet — new items will appear as visits move along.'
    ]
  };

  /* Crisp 16x16 neo-pixel badges matching the #0F172A pixel outline & palette */
  function pixelStar(color, pxSize) {
    pxSize = pxSize || 14;
    return (
      '<svg class="km-px-svg" width="' + pxSize + '" height="' + pxSize + '" viewBox="0 0 7 7" aria-hidden="true">' +
        '<path fill="#0F172A" d="M3 0h1v1h1v1h1v1h1v1H6v1H5v1H4v1H3V6H2V5H1V4H0V3h1V2h1V1h1V0z"/>' +
        '<path fill="' + color + '" d="M3 1h1v1h1v1h1v1H5v1H4v1H3V5H2V4H1V3h1V2h1V1z"/>' +
        '<rect x="3" y="3" width="1" height="1" fill="#FFFFFF"/>' +
      '</svg>'
    );
  }

  function pixelCheckBadge(badgePx) {
    return (
      '<span class="km-px-badge" aria-hidden="true">' +
        '<svg class="km-px-svg" width="' + badgePx + '" height="' + badgePx + '" viewBox="0 0 12 12">' +
          '<path fill="#0F172A" d="M3 0h6v1h2v2h1v6h-1v2H9v1H3v-1H1V9H0V3h1V1h2V0z"/>' +
          '<path fill="#15803D" d="M3 1h6v1h1v1h1v6h-1v1H9v1H3v-1H2V9H1V3h1V2h1V1z"/>' +
          '<path fill="#4ADE80" d="M3 1h6v1H3V1zM2 2h1v1H2V2z"/>' +
          '<path fill="#FFFFFF" d="M9 3h1v2H9v1H8v1H7v1H6v1H4V8H3V7H2V5h2v1h1v1h1V6h1V5h1V4h1V3z"/>' +
        '</svg>' +
      '</span>'
    );
  }

  function pixelAlertBadge(badgePx) {
    return (
      '<span class="km-px-badge" aria-hidden="true">' +
        '<svg class="km-px-svg" width="' + badgePx + '" height="' + badgePx + '" viewBox="0 0 12 12">' +
          '<path fill="#0F172A" d="M5 0h2v2h1v2h1v2h1v2h1v3H1V8h1V6h1V4h1V2h1V0z"/>' +
          '<path fill="#E11D48" d="M5 1h2v2h1v2h1v2h1v3H2V7h1V5h1V3h1V1z"/>' +
          '<rect x="5" y="3" width="2" height="4" fill="#FFFFFF"/>' +
          '<rect x="5" y="8" width="2" height="2" fill="#FFFFFF"/>' +
        '</svg>' +
      '</span>'
    );
  }

  function pixelGuardBadge(badgePx) {
    return (
      '<span class="km-px-badge" aria-hidden="true">' +
        '<svg class="km-px-svg" width="' + badgePx + '" height="' + badgePx + '" viewBox="0 0 12 12">' +
          '<path fill="#0F172A" d="M4 0h4v1h3v6h-1v2H8v2H6v1H5v-1H4V9H2V7H1V1h3V0z"/>' +
          '<path fill="#1E293B" d="M4 1h4v1h2v5H9v2H7v2H5V9H3V7H2V2h2V1z"/>' +
          '<path fill="#FF8FAB" d="M4 1h4v1H4V1zM4 5h4v2H4V5z"/>' +
        '</svg>' +
      '</span>'
    );
  }

  function resolveSize(sizeOpt) {
    if (!sizeOpt) return { px: 96, presetClass: '' };
    if (typeof sizeOpt === 'string' && SIZE_PRESETS[sizeOpt]) {
      return { px: SIZE_PRESETS[sizeOpt], presetClass: ' kunci-mascot--' + sizeOpt };
    }
    var n = parseInt(sizeOpt, 10);
    if (isNaN(n) || n <= 0) return { px: 96, presetClass: '' };
    if (n === 48) return { px: 48, presetClass: ' kunci-mascot--sm' };
    if (n === 80) return { px: 80, presetClass: ' kunci-mascot--md' };
    if (n === 128) return { px: 128, presetClass: ' kunci-mascot--lg' };
    return { px: n, presetClass: '' };
  }

  function render(pose, opts) {
    pose = pose || 'welcome';
    opts = opts || {};
    var sz = resolveSize(opts.size);
    var isOpen = pose === 'unlocked' || pose === 'success';
    var badgePx = Math.max(18, Math.round(sz.px * 0.30));

    var overlay = '';
    if (pose === 'loading' && sz.px >= 44) {
      overlay += '<span class="km-px-dots" aria-hidden="true"><span class="km-px-dot"></span><span class="km-px-dot"></span><span class="km-px-dot"></span></span>';
    } else if (pose === 'success' || pose === 'unlocked') {
      overlay += pixelCheckBadge(badgePx);
    } else if (pose === 'alert') {
      overlay += pixelAlertBadge(badgePx);
    } else if (pose === 'guard' && sz.px >= 52) {
      overlay += pixelGuardBadge(badgePx);
    }

    var sparkles =
      '<span class="km-px-sparkles" aria-hidden="true">' +
        '<span class="km-px-star s1">' + pixelStar('#FF8FAB', 15) + '</span>' +
        '<span class="km-px-star s2">' + pixelStar('#4ADE80', 13) + '</span>' +
        '<span class="km-px-star s3">' + pixelStar('#FFB3C6', 11) + '</span>' +
      '</span>';

    var inlineStyle = sz.presetClass ? '' : ' style="--km-size:' + sz.px + 'px"';
    var ariaLabel = opts.label || 'KUNCI Visitor Management mascot waving hello';

    return (
      '<span class="kunci-mascot-stage k-mascot kunci-mascot-stage--' + pose + (isOpen ? ' mascot-open' : '') + (opts.className ? ' ' + opts.className : '') + '"' +
      (opts.id ? ' id="' + opts.id + '"' : '') + '>' +
        '<span class="kunci-mascot' + sz.presetClass + '"' + inlineStyle + ' role="img" aria-label="' + ariaLabel + '"></span>' +
        overlay +
        sparkles +
      '</span>'
    );
  }

  function emptyCardHtml(title, subtitle, sizeOpt) {
    return (
      '<div class="empty-mascot-card">' +
        render('empty', { size: sizeOpt || 'md', label: 'KUNCI mascot empty state' }) +
        '<div class="font-display font-bold text-[15px] text-ink mt-2">' + title + '</div>' +
        (subtitle ? '<div class="text-[12.5px] text-ink-3 mt-1">' + subtitle + '</div>' : '') +
      '</div>'
    );
  }

  function wireInteractive(root) {
    root = root || document;
    var els = root.querySelectorAll('[data-mascot-pose]');
    Array.prototype.forEach.call(els, function (el) {
      if (el._mascotWired) return;
      el._mascotWired = true;
      var pose = el.getAttribute('data-mascot-pose') || 'welcome';
      var rawSize = el.getAttribute('data-mascot-size') || 'md';
      el.innerHTML = render(pose, { size: rawSize });

      if (!el.hasAttribute('data-mascot-interactive')) return;

      var tipIdx = 0;
      var lastTap = 0;
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      if (!el.getAttribute('aria-label')) {
        el.setAttribute('aria-label', 'Tap Kunci mascot for a quick tip');
      }

      function stage() { return el.querySelector('.kunci-mascot-stage'); }

      function restart(cls, ms) {
        var st = stage();
        if (!st) return;
        st.classList.remove(cls);
        void st.offsetWidth;
        st.classList.add(cls);
        setTimeout(function () { st.classList.remove(cls); }, ms);
      }

      /* hover / focus: excited — the wave doubles speed while hovered */
      el.addEventListener('pointerenter', function () { var st = stage(); if (st) st.classList.add('mascot-excited'); });
      el.addEventListener('pointerleave', function () { var st = stage(); if (st) st.classList.remove('mascot-excited'); });
      el.addEventListener('focus', function () { var st = stage(); if (st) st.classList.add('mascot-excited'); });
      el.addEventListener('blur', function () { var st = stage(); if (st) st.classList.remove('mascot-excited'); });

      function showTip() {
        var pool = TIPS[pose] || TIPS.visitor;
        var msg = pool[tipIdx % pool.length];
        tipIdx++;
        var hostCard = el.closest('.hero-greet, .mascot-stage, .login-hero-stage, .padlock-mobile');
        if (!hostCard) return;
        var bubble = hostCard.querySelector('.mascot-tip-bubble');
        if (!bubble) {
          bubble = document.createElement('div');
          bubble.className = 'mascot-tip-bubble';
          bubble.setAttribute('role', 'status');
          hostCard.appendChild(bubble);
        }
        bubble.textContent = msg;
        bubble.classList.remove('show');
        void bubble.offsetWidth;
        bubble.classList.add('show');
        clearTimeout(el._tipTimer);
        el._tipTimer = setTimeout(function () { bubble.classList.remove('show'); }, 3800);
      }

      function triggerTap() {
        /* double-tap within 320ms → happy spin instead of the hop */
        var now = Date.now();
        if (now - lastTap < 320) {
          lastTap = 0;
          restart('mascot-spin', 720);
          return;
        }
        lastTap = now;
        restart('mascot-hop', 560);
        showTip();
      }

      el.addEventListener('click', triggerTap);
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerTap();
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { wireInteractive(document); });
  } else {
    wireInteractive(document);
  }

  window.KUNCI_MASCOT = {
    render: render,
    emptyCardHtml: emptyCardHtml,
    wireInteractive: wireInteractive
  };
})();

/* ============================================================
   KUNCI · Mobile-First PWA App Shell
   Replaces the desktop sidebar drawer with an ergonomic mobile
   PWA shell:
     1. Branded one-shot cold-start Splash Loader with Kunci mascot
     2. Sticky glassmorphic Top App Bar (wordmark + role pill +
        contextual back button + bell / BM-EN / theme cluster)
     3. Touch Pull-to-Refresh with peeking Kunci mascot
     4. Thumb-zone Bottom Tab Bar (≤5 items per Hick's Law) +
        spring "More" Bottom Sheet for Staff / Admin / Super Admin
     5. Post-sign-in & first-nav mobile skeleton shimmer with Kunci
   ============================================================ */
(function () {
  'use strict';

  var NAV = [
    { id: 'dashboard', label: 'Home',      href: 'visitor-dashboard.html',  icon: '<path d="m3 10.5 9-7 9 7V20a1.5 1.5 0 0 1-1.5 1.5h-4.5v-6h-6v6H4.5A1.5 1.5 0 0 1 3 20v-9.5Z"/>' },
    { id: 'new-visit', label: 'Apply',     href: 'visitor-new-visit.html',  accent: true, icon: '<path d="M12 5v14M5 12h14"/>' },
    { id: 'my-visit',  label: 'My Visits', href: 'visitor-my-visit.html',   icon: '<rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M8 2v4M16 2v4M3 10h18M8 15h4"/>' },
    { id: 'account',   label: 'Account',   href: 'visitor-my-account.html', icon: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>' }
  ];

  var GUARD_NAV = [
    { id: 'guard-checkin', label: 'Scan QR', href: 'guard-checkin.html',       accent: true, icon: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 12h8"/>' },
    { id: 'guard-visits',  label: 'On-Site', href: 'guard-visits.html',        icon: '<rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M8 2v4M16 2v4M3 10h18"/><path d="m9 15 2 2 4-4"/>' },
    { id: 'guard-history', label: 'History', href: 'guard-visit-history.html', icon: '<circle cx="12" cy="12" r="9.5"/><path d="M12 7.5V12l3 2"/>' }
  ];

  var STAFF_TABS = [
    { id: 'staff-dashboard', label: 'Home',      href: 'staff-dashboard.html', icon: '<path d="m3 10.5 9-7 9 7V20a1.5 1.5 0 0 1-1.5 1.5h-4.5v-6h-6v6H4.5A1.5 1.5 0 0 1 3 20v-9.5Z"/>' },
    { id: 'staff-approvals', label: 'Approvals', href: 'staff-approvals.html', badgeDot: true, icon: '<path d="m9 12 2 2 4-4"/><rect x="3" y="3" width="18" height="18" rx="4"/>' },
    { id: 'staff-new-visit', label: 'Apply',     href: 'staff-new-visit.html', accent: true, icon: '<path d="M12 5v14M5 12h14"/>' },
    { id: 'staff-visits',    label: 'Visits',    href: 'staff-visits.html',    icon: '<rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M8 2v4M16 2v4M3 10h18"/><path d="m9 15 2 2 4-4"/>' }
  ];

  var STAFF_NAV = [
    { id: 'staff-dashboard',  label: 'Dashboard', href: 'staff-dashboard.html',  icon: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>' },
    { id: 'staff-approvals',  label: 'Approvals', href: 'staff-approvals.html',  icon: '<path d="m9 12 2 2 4-4"/><rect x="3" y="3" width="18" height="18" rx="4"/>' },
    { id: 'staff-visits',     label: 'Visits',    href: 'staff-visits.html',     icon: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/><path d="m9 15 2 2 4-4"/>' },
    { id: 'staff-my-visit',   label: 'My Visit',  href: 'staff-my-visit.html',   icon: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18M8 15h3"/>' },
    { id: 'staff-new-visit',  label: 'New Visit', href: 'staff-new-visit.html',  icon: '<path d="M12 5v14M5 12h14"/>' },
    { id: 'staff-my-account', label: 'My Account', href: 'staff-my-account.html', icon: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>' }
  ];

  var STAFF_MORE_PERSONAL = [
    { id: 'staff-my-visit',   label: 'My Visit & QR Pass', sub: 'Your personal visit passes', href: 'staff-my-visit.html',   icon: '<rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><path d="M14 14h3v3h-3zM18 18h3v3h-3z"/>' },
    { id: 'staff-my-account', label: 'My Account',         sub: 'Corporate Entra ID profile', href: 'staff-my-account.html', icon: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>' }
  ];

  var ADMIN_NAV = [
    { id: 'systemadmin-users',      label: 'User Management',     sub: 'Assign approver privileges', href: 'systemadmin-users.html', icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
    { id: 'systemadmin-guards',     label: 'Guard Management',    sub: 'Duty locations & post access', href: 'superadmin-guards.html', icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>' },
    { id: 'systemadmin-delegation', label: 'Approver Delegation', sub: 'Temporary leave cover', href: 'admin-delegation.html', icon: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>' },
    { id: 'systemadmin-workflow',   label: 'Approval Workflow',   sub: 'Sasaran Tinggi & site pairs', href: 'superadmin-workflow.html', icon: '<circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.6 7.5 15.4 16.5"/>' },
    { id: 'admin-audit',            label: 'Audit Log',           sub: 'Security & access trail', href: 'admin-audit.html', icon: '<circle cx="12" cy="12" r="9.5"/><path d="M12 7.5V12l3 2"/>' }
  ];
  var ADMIN_ONLY = { 'systemadmin-users': true, 'systemadmin-guards': true, 'systemadmin-delegation': true, 'admin-audit': true };

  var SUPER_ADMIN_NAV = [
    { id: 'superadmin-visits',        label: 'Visit Submissions',   sub: 'All site applications & CSV', href: 'staff-visits.html', icon: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/><path d="m9 15 2 2 4-4"/>' },
    { id: 'superadmin-users',         label: 'User Management',     sub: 'Entra ID staff & tier privileges', href: 'superadmin-users.html', icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
    { id: 'superadmin-guards',        label: 'Guard Management',    sub: 'Guard roster & duty locations', href: 'superadmin-guards.html', icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>' },
    { id: 'superadmin-configuration', label: 'Configuration',       sub: 'Reference lists & Sasaran Tinggi', href: 'superadmin-configuration.html', icon: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>' },
    { id: 'superadmin-delegation',    label: 'Approver Delegation', sub: 'Temporary leave cover', href: 'admin-delegation.html', icon: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>' },
    { id: 'superadmin-workflow',      label: 'Approval Workflow',   sub: 'Sasaran Tinggi & site pairs', href: 'superadmin-workflow.html', icon: '<circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.6 7.5 15.4 16.5"/>' },
    { id: 'admin-audit',              label: 'Audit Log',           sub: 'Security & access trail', href: 'admin-audit.html', icon: '<circle cx="12" cy="12" r="9.5"/><path d="M12 7.5V12l3 2"/>' }
  ];
  var SUPER_ADMIN_ONLY = { 'superadmin-visits': true, 'superadmin-users': true, 'superadmin-guards': true, 'superadmin-delegation': true, 'superadmin-workflow': true, 'superadmin-configuration': true };
  var APPROVER_ONLY = { 'staff-approvals': true, 'staff-visits': true };
  var SHARED_ADMIN_LINKS = { 'admin-audit': true, 'superadmin-workflow': true, 'systemadmin-workflow': true, 'superadmin-guards': true, 'systemadmin-guards': true, 'superadmin-delegation': true, 'systemadmin-delegation': true };

  function svg(path, size, sw) {
    size = size || 20;
    sw = sw || 2;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
  }

  function rememberClickedNav(section) {
    try { sessionStorage.setItem('kunci-nav-section', section); } catch (e) {}
  }
  function clickedNav() {
    try { return sessionStorage.getItem('kunci-nav-section'); } catch (e) { return null; }
  }

  /* Cold-start PWA Splash Screen — plays once per browser session */
  function maybeShowSplash() {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    var shown = null;
    try { shown = sessionStorage.getItem('kunci-pwa-splash'); } catch (e) {}
    if (shown) return;
    try { sessionStorage.setItem('kunci-pwa-splash', '1'); } catch (e) {}

    var mascotHtml = window.KUNCI_MASCOT ? window.KUNCI_MASCOT.render('loading', { size: 'lg' }) : '';
    var splash = document.createElement('div');
    splash.className = 'pwa-splash';
    splash.id = 'pwa-splash';
    splash.setAttribute('role', 'status');
    splash.setAttribute('aria-label', 'Launching KUNCI Mobile');
    splash.innerHTML =
      '<div class="pwa-splash-inner">' +
        '<div class="pwa-splash-mascot">' + mascotHtml + '</div>' +
        '<img src="assets/kunci-logo.svg" width="112" height="36" alt="KUNCI" class="logo-flip pwa-splash-logo">' +
        '<p class="pwa-splash-sub">Ranhill SAJ · Smart Visitor Pass</p>' +
        '<div class="pwa-splash-bar" aria-hidden="true"><span></span></div>' +
      '</div>';
    document.body.appendChild(splash);
    if (window.KUNCI_PWA && window.KUNCI_PWA.mountControls) {
      // ensure reversed logo syncs if dark mode
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (dark) {
        var img = splash.querySelector('.logo-flip');
        if (img) img.setAttribute('src', 'assets/kunci-logo-reversed.svg');
      }
    }
    setTimeout(function () {
      splash.classList.add('out');
      setTimeout(function () { splash.remove(); }, 340);
    }, 760);
  }

  document.addEventListener('DOMContentLoaded', maybeShowSplash);

  function topbarHtml(homeHref, roleLabel, backHref) {
    var leftHtml = backHref
      ? '<a class="topbar-back" href="' + backHref + '" aria-label="Back to overview">' +
          svg('<path d="m15 18-6-6 6-6"/>', 20, 2.2) +
        '</a>' +
        '<a class="topbar-brand" href="' + homeHref + '" aria-label="KUNCI home">' +
          '<img class="logo-flip" src="assets/kunci-logo.svg" width="84" height="28" alt="KUNCI">' +
        '</a>' +
        '<span class="role-pill">' + roleLabel + '</span>'
      : '<a class="topbar-brand" href="' + homeHref + '" aria-label="KUNCI home">' +
          '<img class="logo-flip" src="assets/kunci-logo.svg" width="88" height="29" alt="KUNCI">' +
        '</a>' +
        '<span class="role-pill">' + roleLabel + '</span>';

    return (
      '<header class="pwa-topbar" id="pwa-topbar">' +
        '<div class="pwa-topbar-left">' + leftHtml + '</div>' +
        '<div class="pwa-topbar-actions" id="topbar-controls"></div>' +
      '</header>' +
      '<div class="ptr-indicator" id="ptr-indicator" aria-hidden="true">' +
        '<div class="ptr-pill">' +
          (window.KUNCI_MASCOT ? window.KUNCI_MASCOT.render('loading', { size: 32 }) : '') +
          '<span id="ptr-text">Pull to refresh</span>' +
        '</div>' +
      '</div>'
    );
  }

  function buildTabLink(t, activeId) {
    var isActive = t.id === activeId;
    var cls = 'tab-item' + (isActive ? ' active' : '') + (t.accent ? ' tab-accent' : '');
    return (
      '<a class="' + cls + '" href="' + t.href + '" aria-current="' + (isActive ? 'page' : 'false') + '">' +
        '<span class="tab-ic">' +
          svg(t.icon, t.accent ? 21 : 20, isActive || t.accent ? 2.25 : 1.9) +
          (t.badgeDot ? '<span class="tab-dot" aria-hidden="true"></span>' : '') +
        '</span>' +
        '<span class="tab-lbl">' + t.label + '</span>' +
      '</a>'
    );
  }

  function buildMoreButton(isMoreActive) {
    return (
      '<button type="button" class="tab-item' + (isMoreActive ? ' active' : '') + '" id="btn-tab-more" aria-haspopup="dialog" aria-expanded="false">' +
        '<span class="tab-ic">' +
          svg('<circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/>', 20, 2.2) +
        '</span>' +
        '<span class="tab-lbl">More</span>' +
      '</button>'
    );
  }

  function moreItemHtml(item, isActive, sectionTag) {
    return (
      '<a class="more-link' + (isActive ? ' active' : '') + '" href="' + item.href + '"' +
      (sectionTag ? ' data-nav-sec="' + sectionTag + '"' : '') +
      ' aria-current="' + (isActive ? 'page' : 'false') + '">' +
        '<span class="more-ic">' + svg(item.icon, 19, 1.95) + '</span>' +
        '<span class="more-txt">' +
          '<span class="more-title">' + item.label + '</span>' +
          (item.sub ? '<span class="more-sub">' + item.sub + '</span>' : '') +
        '</span>' +
        '<span class="more-chev" aria-hidden="true">' + svg('<path d="m9 18 6-6-6-6"/>', 16, 2) + '</span>' +
      '</a>'
    );
  }

  function wireMoreSheet(mount) {
    var btn = document.getElementById('btn-tab-more');
    var veil = document.getElementById('more-sheet-veil');
    if (!btn || !veil) return;

    function setOpen(open) {
      veil.classList.toggle('hidden', !open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    btn.addEventListener('click', function () { setOpen(veil.classList.contains('hidden')); });
    veil.addEventListener('click', function (e) {
      if (e.target === veil || e.target.closest('#more-sheet-close')) {
        setOpen(false);
        return;
      }
      var link = e.target.closest('a[href]');
      if (link) {
        var sec = link.getAttribute('data-nav-sec') || '';
        rememberClickedNav(sec);
        setOpen(false);
      }
      var installBtn = e.target.closest('#btn-pwa-install');
      if (installBtn && window.KUNCI_PWA) {
        window.KUNCI_PWA.promptInstall();
        setOpen(false);
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !veil.classList.contains('hidden')) setOpen(false);
    });
  }

  /* Touch Pull-to-Refresh for mobile feel */
  function wirePullToRefresh() {
    var ind = document.getElementById('ptr-indicator');
    var txt = document.getElementById('ptr-text');
    if (!ind) return;
    var startY = 0, pulling = false, armed = false;

    window.addEventListener('touchstart', function (e) {
      if (window.scrollY <= 2 && e.touches && e.touches.length === 1) {
        startY = e.touches[0].clientY;
        pulling = true;
        armed = false;
      }
    }, { passive: true });

    window.addEventListener('touchmove', function (e) {
      if (!pulling || window.scrollY > 2) return;
      var dy = e.touches[0].clientY - startY;
      if (dy > 18) {
        // Stop the browser's native pull-to-refresh from also firing
        if (e.cancelable) e.preventDefault();
        var pull = Math.min(dy * 0.45, 58);
        ind.style.height = pull + 'px';
        ind.classList.add('visible');
        armed = dy > 92;
        if (txt) txt.textContent = armed ? 'Release to sync' : 'Pull to refresh';
      }
    }, { passive: false });

    window.addEventListener('touchend', function () {
      if (!pulling) return;
      pulling = false;
      if (armed) {
        if (txt) txt.textContent = 'Syncing with SAJ…';
        ind.style.height = '48px';
        setTimeout(function () {
          ind.style.height = '0px';
          // fully collapse + hide the pill so it never lingers over content
          setTimeout(function () { ind.classList.remove('visible'); }, 220);
          var tWrap = document.getElementById('toasts');
          if (tWrap) {
            var t = document.createElement('div');
            t.className = 'toast ok';
            t.innerHTML = '<div class="t-tt">Synced latest site passes</div>';
            tWrap.appendChild(t);
            setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 280); }, 1800);
          }
        }, 520);
      } else {
        ind.style.height = '0px';
        ind.classList.remove('visible');
      }
      armed = false;
    }, { passive: true });
  }

  /* VISITOR SHELL (4 tabs + Sign out inside Account or Top/Sheet) */
  function build(activeId) {
    var mount = document.getElementById('shell');
    if (!mount) return null;
    var backHref = activeId === 'new-visit' ? 'visitor-dashboard.html' : null;
    var tabsHtml =
      '<nav class="pwa-tabbar" id="pwa-tabbar" aria-label="Visitor navigation">' +
        NAV.map(function (t) { return buildTabLink(t, activeId); }).join('') +
      '</nav>';

    // Inject a clean mobile Sign Out & PWA card footer on My Account automatically
    mount.insertAdjacentHTML('afterbegin', topbarHtml('visitor-dashboard.html', 'Visitor', backHref));
    mount.insertAdjacentHTML('beforeend', tabsHtml);

    if (activeId === 'account') {
      var body = mount.querySelector('.shell-body');
      if (body && !body.querySelector('[data-signout]')) {
        body.insertAdjacentHTML('beforeend',
          '<div class="card p-4 mt-4 account-session-card">' +
            '<div class="flex items-center justify-between gap-3 flex-wrap">' +
              '<div>' +
                '<div class="font-display font-bold text-[14px]">KUNCI Mobile Session</div>' +
                '<div class="text-[12px] text-ink-3 mt-0.5">Google account · Ranhill SAJ Visitor Pass</div>' +
              '</div>' +
              '<button type="button" class="btn btn-cancel btn-sm" data-signout>' +
                svg('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>', 16, 2) +
                'Sign out' +
              '</button>' +
            '</div>' +
          '</div>'
        );
      }
    }

    wirePullToRefresh();
    wireSkeleton(document.getElementById('pwa-tabbar'));
    firstEntrySkeleton(mount.querySelector('.shell-body'));
    return mount;
  }

  /* GUARD SHELL (3 primary tabs + More sheet with post status & sign out) */
  function buildGuard(activeId) {
    var mount = document.getElementById('shell');
    if (!mount) return null;
    var tabsHtml =
      '<nav class="pwa-tabbar" id="pwa-tabbar" aria-label="Guard navigation">' +
        GUARD_NAV.map(function (t) { return buildTabLink(t, activeId); }).join('') +
        buildMoreButton(false) +
      '</nav>';

    var guardMascot = window.KUNCI_MASCOT ? window.KUNCI_MASCOT.render('guard', { size: 'sm' }) : '';
    var moreSheet =
      '<div class="modal-veil sheet-veil hidden" id="more-sheet-veil" role="dialog" aria-modal="true" aria-label="Guard menu">' +
        '<div class="modal more-sheet">' +
          '<div class="sheet-grab" aria-hidden="true"><span></span></div>' +
          '<div class="more-profile">' +
            '<div class="more-mascot">' + guardMascot + '</div>' +
            '<div class="flex-1 min-w-0">' +
              '<div class="font-display font-extrabold text-[15.5px]">Guard Post Duty</div>' +
              '<div class="text-[12px] text-ink-3">Ranhill SAJ Security · QR Verification</div>' +
            '</div>' +
            '<button type="button" class="modal-x" id="more-sheet-close" aria-label="Close menu">' +
              svg('<path d="M18 6 6 18M6 6l12 12"/>', 18, 2.2) +
            '</button>' +
          '</div>' +
          '<div class="more-body">' +
            '<div class="more-group-label">Guard Screens</div>' +
            '<div class="more-group">' +
              GUARD_NAV.map(function (g) {
                return moreItemHtml({ label: g.label, sub: g.id === 'guard-checkin' ? 'Camera QR scan & vehicle photo' : (g.id === 'guard-visits' ? 'Active on-site visitors & check-out' : 'Completed check-out archive'), href: g.href, icon: g.icon }, g.id === activeId);
              }).join('') +
            '</div>' +
            '<button type="button" class="btn btn-cancel btn-block btn-lg mt-4" data-signout>' +
              svg('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>', 18, 2) +
              'Sign out of Guard Post' +
            '</button>' +
            '<div class="more-version">© 2026 Ranhill SAJ Sdn Bhd · KUNCI PWA v2.7</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    mount.insertAdjacentHTML('afterbegin', topbarHtml('guard-checkin.html', 'Guard Post', null));
    mount.insertAdjacentHTML('beforeend', tabsHtml + moreSheet);

    wireMoreSheet(mount);
    wirePullToRefresh();
    wireSkeleton(document.getElementById('pwa-tabbar'));
    firstEntrySkeleton(mount.querySelector('.shell-body'));
    return mount;
  }

  /* STAFF + SYSTEM ADMIN + SUPER ADMIN SHELL (4 primary tabs + More sheet) */
  function buildStaff(activeId) {
    var mount = document.getElementById('shell');
    if (!mount) return null;

    var tier = 'both';
    try { tier = sessionStorage.getItem('kunci-staff-tier') || 'both'; } catch (e) {}
    var isAdmin = tier === 'both' || tier === 'systemadmin';
    var isSuperAdmin = tier === 'both' || tier === 'superadmin';
    var roleBadge = tier === 'superadmin' ? 'Super Admin' : (tier === 'systemadmin' ? 'System Admin' : 'Staff SAJ');

    var from = clickedNav();
    var auditActiveSuper = isSuperAdmin && (!from || from === 'super');
    var auditActiveSystem = isAdmin && from === 'system';

    var primaryIds = { 'staff-dashboard': true, 'staff-approvals': true, 'staff-new-visit': true, 'staff-visits': true };
    // When staff-visits is entered as Super Admin "Visit Submissions", highlight More tab!
    var isMoreActive = !!activeId && (!primaryIds[activeId] || activeId === 'superadmin-visits');
    var backHref = isMoreActive || activeId === 'staff-new-visit' ? 'staff-dashboard.html' : null;

    var tabsHtml =
      '<nav class="pwa-tabbar" id="pwa-tabbar" aria-label="Staff navigation">' +
        STAFF_TABS.map(function (t) {
          return buildTabLink(t, activeId === 'superadmin-visits' ? '' : activeId);
        }).join('') +
        buildMoreButton(isMoreActive) +
      '</nav>';

    var personalLinks = STAFF_MORE_PERSONAL.map(function (item) {
      return moreItemHtml(item, item.id === activeId, '');
    }).join('');

    var superAdminBlock = '';
    if (isSuperAdmin) {
      superAdminBlock =
        '<div class="more-group-label">Super Admin</div>' +
        '<div class="more-group" aria-label="Super admin pages">' +
          SUPER_ADMIN_NAV.map(function (n) {
            var active = n.id === activeId && (!SHARED_ADMIN_LINKS[n.id] || auditActiveSuper);
            return moreItemHtml(n, active, 'super');
          }).join('') +
        '</div>';
    }

    var systemAdminBlock = '';
    if (isAdmin) {
      systemAdminBlock =
        '<div class="more-group-label">System Admin</div>' +
        '<div class="more-group" aria-label="System admin pages">' +
          ADMIN_NAV.map(function (n) {
            var active = n.id === activeId && (!SHARED_ADMIN_LINKS[n.id] || auditActiveSystem);
            return moreItemHtml(n, active, 'system');
          }).join('') +
        '</div>';
    }

    var staffMascot = window.KUNCI_MASCOT ? window.KUNCI_MASCOT.render('staff', { size: 'sm' }) : '';
    var moreSheet =
      '<div class="modal-veil sheet-veil hidden" id="more-sheet-veil" role="dialog" aria-modal="true" aria-label="More navigation">' +
        '<div class="modal more-sheet">' +
          '<div class="sheet-grab" aria-hidden="true"><span></span></div>' +
          '<div class="more-profile">' +
            '<div class="more-mascot">' + staffMascot + '</div>' +
            '<div class="flex-1 min-w-0">' +
              '<div class="font-display font-extrabold text-[15.5px] truncate">Sample Staff A (Operations)</div>' +
              '<div class="text-[12px] text-ink-3 truncate">sample.staff.a@saj.com.my · ' + roleBadge + '</div>' +
            '</div>' +
            '<button type="button" class="modal-x" id="more-sheet-close" aria-label="Close menu">' +
              svg('<path d="M18 6 6 18M6 6l12 12"/>', 18, 2.2) +
            '</button>' +
          '</div>' +
          '<div class="more-body">' +
            '<div class="more-group-label">Personal & Passes</div>' +
            '<div class="more-group">' + personalLinks + '</div>' +
            superAdminBlock +
            systemAdminBlock +
            '<button type="button" class="btn btn-block mt-4 pwa-install-row" id="btn-pwa-install">' +
              svg('<path d="M12 3v12m0 0-4-4m4 4 4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>', 17, 2) +
              'Install KUNCI to Home Screen' +
            '</button>' +
            '<button type="button" class="btn btn-cancel btn-block btn-lg mt-3" data-signout>' +
              svg('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>', 18, 2) +
              'Sign out' +
            '</button>' +
            '<div class="more-version">© 2026 Ranhill SAJ Sdn Bhd · KUNCI PWA v2.7</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    mount.insertAdjacentHTML('afterbegin', topbarHtml('staff-dashboard.html', roleBadge, backHref));
    mount.insertAdjacentHTML('beforeend', tabsHtml + moreSheet);

    wireMoreSheet(mount);
    wirePullToRefresh();
    wireSkeleton(document.getElementById('pwa-tabbar'));
    firstEntrySkeleton(mount.querySelector('.shell-body'));
    return mount;
  }

  /* Mobile Skeleton Loader with animated Kunci mascot status pill */
  function showSkeleton() {
    var body = document.querySelector('.shell-body');
    if (!body || body.querySelector('.skeleton')) return;
    Array.prototype.slice.call(body.children).forEach(function (el) {
      if (el.classList.contains('skeleton')) return;
      el.style.display = 'none';
    });
    var miniMascot = window.KUNCI_MASCOT ? window.KUNCI_MASCOT.render('loading', { size: 'sm' }) : '';
    var sk = document.createElement('div');
    sk.className = 'skeleton';
    sk.setAttribute('role', 'status');
    sk.setAttribute('aria-label', 'Loading screen');
    sk.innerHTML =
      '<div class="sk-mascot-pill">' +
        miniMascot +
        '<span>Unlocking workspace…</span>' +
      '</div>' +
      '<div class="sk-hero" data-sk></div>' +
      '<div class="sk-kpis">' +
        '<div class="sk-kpi" data-sk></div>' +
        '<div class="sk-kpi" data-sk></div>' +
        '<div class="sk-kpi" data-sk></div>' +
        '<div class="sk-kpi" data-sk></div>' +
      '</div>' +
      '<div class="sk-rows">' +
        '<div class="sk-row" data-sk></div>' +
        '<div class="sk-row" data-sk></div>' +
        '<div class="sk-row" data-sk></div>' +
      '</div>';
    body.appendChild(sk);
  }

  var SK_NAV_MS = 620;

  function firstEntrySkeleton(body) {
    if (!body) return;
    var flag = null;
    try { flag = sessionStorage.getItem('kunci-signed-in'); } catch (e) {}
    if (!flag) return;
    try { sessionStorage.removeItem('kunci-signed-in'); } catch (e) {}
    var hidden = [];
    Array.prototype.slice.call(body.children).forEach(function (el) {
      if (el.classList.contains('skeleton')) return;
      var prev = el.style.display;
      el.style.display = 'none';
      hidden.push({ el: el, prev: prev });
    });
    showSkeleton();
    setTimeout(function () {
      var sk = body.querySelector('.skeleton');
      if (sk) sk.remove();
      hidden.forEach(function (h) { h.el.style.display = h.prev; });
    }, 680);
  }

  function wireSkeleton(root) {
    if (!root) return;
    root.querySelectorAll('a[href]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var href = a.getAttribute('href');
        if (!href || href.charAt(0) === '#' || a.target === '_blank') return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.defaultPrevented) return;
        var first = null;
        try { first = sessionStorage.getItem('kunci-nav-shown'); } catch (err) {}
        if (first) return;
        try { sessionStorage.setItem('kunci-nav-shown', '1'); } catch (err) {}
        showSkeleton();
        e.preventDefault();
        setTimeout(function () { window.location.href = href; }, SK_NAV_MS);
      });
    });
  }

  window.KUNCI_SHELL = {
    build: build,
    buildGuard: buildGuard,
    buildStaff: buildStaff,
    NAV: NAV,
    GUARD_NAV: GUARD_NAV,
    STAFF_NAV: STAFF_NAV,
    ADMIN_NAV: ADMIN_NAV,
    SUPER_ADMIN_NAV: SUPER_ADMIN_NAV,
    APPROVER_ONLY: APPROVER_ONLY,
    ADMIN_ONLY: ADMIN_ONLY,
    SUPER_ADMIN_ONLY: SUPER_ADMIN_ONLY
  };
})();

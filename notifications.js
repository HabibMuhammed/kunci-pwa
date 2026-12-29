/* ============================================================
   KUNCI · Mobile Notification Center (Bottom Sheet)
   Injects the bell button into the topbar control cluster with an
   unread badge (caps at 9+) and slides up a mobile bottom sheet
   with mark-read, clear-read, and Kunci mascot empty state.
   ============================================================ */
(function () {
  'use strict';

  var STORE_KEY = 'kunci-notifications-v1';
  var MAX_BADGE = 9;

  var SEEDS = {
    visitor: [
      { icon: 'ok',   title: 'Visit approved', body: 'KUNCI-DEMO-001 · QR pass sent by email — WTP Sg Layang, 17 Nov 2026 · 09:00 – 12:00', ts: '02 Dec · 09:15', read: false },
      { icon: 'in',   title: 'Reminder — visit today', body: 'KUNCI-DEMO-001 · WTP Sg Layang · arrive within the visit window', ts: 'Today · 07:30', read: false },
      { icon: 'info', title: 'Pass expires in 3 days', body: 'KUNCI-DEMO-002 · submit a new application to extend your visit', ts: '28 Nov · 16:48', read: true }
    ],
    staff: [
      { icon: 'new',  title: 'New visit awaiting your approval', body: 'KUNCI-DEMO-010 · Nurul Aina binti Hassan · WTP Sg Layang, 02 Dec', ts: '30 Nov · 14:22', read: false },
      { icon: 'new',  title: 'New visit awaiting your approval', body: 'KUNCI-DEMO-011 · Tan Weng Choon · WTP Semangar, 03 Dec', ts: '01 Dec · 09:10', read: false },
      { icon: 'info', title: 'Delegation ended', body: 'Approver duties for Finance returned to Sample Staff C', ts: '27 Nov · 17:00', read: true }
    ],
    guard: [
      { icon: 'in',   title: 'Visitor pre-registered today', body: 'KUNCI-DEMO-001 · Sample Visitor · WTP Sg Layang · window 09:00 – 12:00', ts: 'Today · 08:45', read: false },
      { icon: 'out',  title: 'Visit overdue check-out', body: 'KUNCI-DEMO-003 · still checked in past the visit window', ts: 'Yesterday · 17:05', read: true }
    ]
  };

  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return null;
  }
  function persist(list) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch (e) {}
  }

  var audience = (function () {
    try {
      var r = sessionStorage.getItem('kunci-role');
      if (r === 'guard' || r === 'staff' || r === 'visitor') return r;
    } catch (e) {}
    var p = (location.pathname.split('/').pop() || '');
    if (/^guard-/.test(p)) return 'guard';
    if (/^(staff-|admin-|superadmin-|systemadmin-)/.test(p)) return 'staff';
    return 'visitor';
  })();

  var items = load();
  if (!items) { items = (SEEDS[audience] || SEEDS.visitor).slice(); persist(items); }

  function unreadCount() {
    return items.filter(function (n) { return !n.read; }).length;
  }

  function push(n) {
    n.id = 'n' + Date.now() + Math.floor(Math.random() * 100);
    n.audience = audience;
    n.read = false;
    items.unshift(n);
    persist(items);
    if (els.badge) renderBadge();
    if (els.list) renderList();
  }

  var ICONS = {
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    ok:   '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>',
    err:  '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
    new:  '<path d="M16 3l5 5-1.4 1.4-3.6-3.6L16 3Z"/><path d="m15 4 5 5-9.5 9.5H5.5V15L15 4Z"/><path d="M9 21h11"/>',
    in:   '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="m10 17 5-5-5-5"/><path d="M15 12H3"/>',
    out:  '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'
  };

  function svg(name, size) {
    size = size || 18;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
  }

  var els = {};
  var panelOpen = false;

  function renderBadge() {
    if (!els.badge || !els.bell) return;
    var n = unreadCount();
    els.badge.hidden = n === 0;
    els.badge.textContent = n > MAX_BADGE ? MAX_BADGE + '+' : n;
    els.bell.classList.toggle('has-unread', n > 0);
    els.bell.setAttribute('aria-label', n ? n + ' unread notification' + (n > 1 ? 's' : '') : 'Notifications');
  }

  function renderList() {
    if (!els.list) return;
    var list = items;
    els.empty.hidden = list.length > 0;
    els.list.innerHTML = list.map(function (n, i) {
      return '<li class="notif-item' + (n.read ? ' read' : '') + '" data-i="' + i + '">' +
        '<span class="notif-ic ' + n.icon + '">' + svg(n.icon, 17) + '</span>' +
        '<span class="notif-body"><span class="notif-title">' + n.title + '</span>' +
        '<span class="notif-text">' + n.body + '</span>' +
        '<span class="notif-ts">' + n.ts + '</span></span>' +
        (n.read ? '' : '<span class="notif-dot" aria-hidden="true"></span>') +
      '</li>';
    }).join('');
    renderBadge();
  }

  function setOpen(open) {
    if (!els.veil) return;
    panelOpen = open;
    els.veil.classList.toggle('hidden', !open);
    els.bell.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) renderList();
  }

  var lastToggle = 0;
  function toggle() {
    var now = Date.now();
    if (now - lastToggle < 220) return;
    lastToggle = now;
    setOpen(!panelOpen);
  }

  function mount() {
    if (document.getElementById('notif-bell')) return;

    var host = document.getElementById('topbar-controls');
    var bellBtn = document.createElement('button');
    bellBtn.type = 'button';
    bellBtn.className = 'ctrl-btn notif-bell';
    bellBtn.id = 'notif-bell';
    bellBtn.setAttribute('aria-label', 'Notifications');
    bellBtn.setAttribute('aria-haspopup', 'dialog');
    bellBtn.setAttribute('aria-expanded', 'false');
    bellBtn.innerHTML = svg('bell', 19) + '<span class="notif-count" hidden></span>';

    if (host) {
      host.insertBefore(bellBtn, host.firstChild);
    } else {
      var wrap = document.createElement('div');
      wrap.className = 'notif-root';
      wrap.appendChild(bellBtn);
      document.body.appendChild(wrap);
    }

    var emptyMascot = window.KUNCI_MASCOT ? window.KUNCI_MASCOT.render('empty', { size: 'md' }) : '';
    var veil = document.createElement('div');
    veil.className = 'modal-veil sheet-veil hidden';
    veil.id = 'notif-veil';
    veil.setAttribute('role', 'dialog');
    veil.setAttribute('aria-modal', 'true');
    veil.setAttribute('aria-label', 'Notifications');
    veil.innerHTML =
      '<div class="modal notif-panel" id="notif-panel">' +
        '<div class="sheet-grab" aria-hidden="true"><span></span></div>' +
        '<div class="notif-head">' +
          '<div class="flex items-center gap-2">' +
            '<span>Notifications</span>' +
          '</div>' +
          '<div class="flex items-center gap-2">' +
            '<button type="button" class="notif-clear" id="notif-mark-all">Mark all read</button>' +
            '<button type="button" class="notif-clear" id="notif-clear">Clear read</button>' +
            '<button type="button" class="modal-x" id="notif-close" aria-label="Close notifications">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<ul class="notif-list" id="notif-list"></ul>' +
        '<div class="notif-empty" id="notif-empty" hidden>' +
          '<div class="notif-empty-mascot">' + emptyMascot + '</div>' +
          '<div class="font-display font-bold text-[15px] text-ink mt-2">All quiet for now</div>' +
          '<div class="text-[12.5px] text-ink-3 mt-1">Pass approvals and gate check-ins will pop up right here.</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(veil);

    els.bell = bellBtn;
    els.badge = bellBtn.querySelector('.notif-count');
    els.veil = veil;
    els.panel = veil.querySelector('#notif-panel');
    els.list = veil.querySelector('#notif-list');
    els.empty = veil.querySelector('#notif-empty');

    bellBtn.addEventListener('click', toggle);
    veil.addEventListener('click', function (e) {
      if (e.target === veil || e.target.closest('#notif-close')) {
        setOpen(false);
        return;
      }
      var item = e.target.closest('.notif-item');
      if (item) {
        var idx = parseInt(item.getAttribute('data-i'), 10);
        if (items[idx] && !items[idx].read) {
          items[idx].read = true;
          persist(items);
          renderList();
        }
        return;
      }
      if (e.target.closest('#notif-mark-all')) {
        items.forEach(function (n) { n.read = true; });
        persist(items);
        renderList();
        return;
      }
      if (e.target.closest('#notif-clear')) {
        items = items.filter(function (n) { return !n.read; });
        persist(items);
        renderList();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panelOpen) setOpen(false);
    });

    renderBadge();
  }

  function init() {
    setTimeout(mount, 0);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.KUNCI_NOTIF = { push: push, unreadCount: unreadCount, open: function () { setOpen(true); } };
})();

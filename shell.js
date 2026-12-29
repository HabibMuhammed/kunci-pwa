/* ============================================================
   KUNCI • PWA app shell — top app bar + bottom tab bar + "More"
   sheet. Shared by every app page so tab order/state stays
   identical across pages.
   Mobile-app layout: no sidebar, no drawer — the primary
   destinations live in a fixed bottom tab bar, everything else
   (account, helpdesk, admin tiers, install, sign out) lives in
   the "More" bottom sheet.
   Visitor tabs: Dashboard • My Visits • [+ New Visit FAB] •
   QR Pass • More (5 slots, FAB dead-center).
   Guard tabs: Check-in • Visits • History • More.
   Staff tabs: Dashboard • Approvals • Visits • More.
   Logo → role home (Dashboard / Check-in).
   Helpdesk is shared across roles (helpdesk.html) and lives in
   the More sheet. The staff More sheet adds the "Super Admin"
   and "System Admin" sections (badged "super admin" / "admin")
   when the Entra ID account carries those roles.
   ============================================================ */
(function () {
  'use strict';

  var VERSION = 'Kunci Visitor Pass • © ' + new Date().getFullYear() + ' Ranhill SAJ Sdn Bhd';

  var INSTALL_ICON = '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>';
  var HELPDESK_ICON = '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>';

  /* ---------------- shared markup helpers ---------------- */
  function svg(path, size) {
    size = size || 22;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
  }

  function tabLink(n, activeId) {
    /* aria-current is only rendered when true — ="false" is noise for AT */
    return '<a class="s-link tab-link' + (n.id === activeId ? ' active' : '') + '" href="' + n.href + '"' +
      (n.id === activeId ? ' aria-current="page"' : '') + '>' + svg(n.icon, 23) + '<span>' + n.label + '</span></a>';
  }

  /* Center FAB: raised circular primary action (New Visit) sitting in
     the middle slot of the 5-slot visitor tab bar. */
  function tabFab(href, label, activeId) {
    return '<a class="tab-fab' + (activeId === 'new-visit' ? ' active' : '') + '" href="' + href + '" aria-label="' + label + '">' +
      svg('<path d="M12 5v14M5 12h14"/>', 26) + '</a>';
  }

  function moreTab(active) {
    return '<button type="button" class="s-link tab-link tab-more' + (active ? ' active' : '') + '" id="tab-more"' +
      ' aria-expanded="false" aria-controls="more-sheet">' +
      svg('<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/><circle cx="5" cy="5" r="1.6"/><circle cx="12" cy="5" r="1.6"/><circle cx="19" cy="5" r="1.6"/><circle cx="5" cy="19" r="1.6"/><circle cx="12" cy="19" r="1.6"/><circle cx="19" cy="19" r="1.6"/>', 22) +
      '<span>More</span></button>';
  }

  function sheetLink(n, isActive, badgeHtml) {
    return '<a class="s-link sheet-link' + (isActive ? ' active' : '') + '" href="' + n.href + '"' +
      (isActive ? ' aria-current="page"' : '') + '>' + svg(n.icon, 20) + '<span>' + n.label + '</span>' + (badgeHtml || '') + '</a>';
  }

  /* Inline KUNCI wordmark per the Brand Guidelines: charcoal (light) /
     white (dark) uppercase wordmark with the Soft Rose Pink open
     shackle arc over the "U". currentColor text means no filter hacks
     and no image swap — theme flips are pure CSS. */
  function kunciWordmark(role) {
    return '<span class="kunci-wordmark">' +
      '<span class="kw-mark" aria-hidden="true">' +
        '<span class="kw-arc"></span>KUNCI' +
      '</span>' +
      (role ? '<span class="kw-role">' + role + '</span>' : '') +
    '</span>';
  }

  function appbar(homeHref, ariaLabel, adminHref) {
    /* production app bar: KUNCI wordmark + role line. Dark mode swaps
       the wordmark to white via a CSS variable — no JS involved.
       adminHref: when the signed-in account carries an admin tier, a
       visible entry point to the admin tools sits in the app bar
       (the More sheet remains the full list) so admins aren't buried
       2 taps deep for their primary job. */
    return '<header class="appbar">' +
        '<a class="appbar-brand" href="' + homeHref + '" aria-label="' + ariaLabel + '">' +
          kunciWordmark('Visitor') +
        '</a>' +
        '<div class="appbar-actions" id="appbar-actions">' +
          (adminHref
            ? '<a class="appbar-admin-link" href="' + adminHref + '" aria-label="Admin tools">' +
              svg('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>', 20) +
              '<span>Admin</span></a>'
            : '') +
        '</div>' +
      '</header>';
  }

  function moreSheet(inner, homeHref, ariaLabel) {
    return '<section class="more-sheet" id="more-sheet" role="dialog" aria-modal="true" aria-label="More menu">' +
        '<div class="sheet-grip" aria-hidden="true"></div>' +
        '<div class="sheet-scroll">' + inner +
          '<button type="button" class="s-link sheet-link install-row" id="install-btn" hidden>' +
            svg(INSTALL_ICON, 20) + '<span>Install app</span>' +
          '</button>' +
          '<div class="sheet-version">' + VERSION + '</div>' +
        '</div>' +
        '<button type="button" class="s-signout sheet-signout" data-signout>' +
          svg('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>', 20) + '<span>Sign out</span>' +
        '</button>' +
      '</section>' +
      '<div class="scrim" id="sheet-scrim"></div>';
  }

  /* Which nav entries sit in the tab bar (id → also used to mark the
     More tab active when a sheet-only page is open). */
  /* sheet-only visitor pages: My Account, Helpdesk and the New Visit
     application form keep the More tab highlighted */
  var MORE_ACTIVE = {
    'account': true, 'helpdesk': true, 'new-visit': true,
    'staff-my-visit': true, 'staff-new-visit': true, 'staff-my-account': true,
    'systemadmin-users': true, 'superadmin-users': true, 'superadmin-guards': true,
    'superadmin-workflow': true, 'superadmin-visits': true, 'systemadmin-workflow': true,
    'superadmin-configuration': true,
    'admin-audit': true, 'admin-tickets': true
  };

  /* ---------------- visitor shell ----------------
     5-slot tab bar: Dashboard | My Visits | [+ FAB New Visit] | QR Pass | More.
     The QR pass itself opens from My Visits (per-visit); the fourth tab
     was removed as a duplicate destination of My Visits and replaced by
     the account screen so all 5 slots are unique destinations. */
  var NAV = [
    { id: 'dashboard', label: 'Dashboard', href: 'visitor-dashboard.html', icon: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>' },
    { id: 'my-visit',  label: 'My Visits', href: 'visitor-my-visit.html', icon: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18M8 15h3"/>' },
    { id: 'account',   label: 'Account',   href: 'visitor-my-account.html', icon: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>' }
  ];
  /* sheet-only destinations: New Visit application + Helpdesk live in "More" */
  var VISITOR_SHEET = [
    { id: 'new-visit', label: 'New Visit Application', href: 'visitor-new-visit.html', icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M12 18v-6M9 15h6"/>' },
    { id: 'helpdesk',  label: 'Helpdesk', href: 'helpdesk.html', icon: HELPDESK_ICON }
  ];

  function build(activeId) {
    var moreActive = !!MORE_ACTIVE[activeId];
    var tabs =
      tabLink(NAV[0], activeId) +
      tabLink(NAV[1], activeId) +
      tabFab('visitor-new-visit.html', 'New Visit Application', activeId) +
      tabLink(NAV[2], activeId) +
      moreTab(moreActive);

    var sheetInner =
      '<nav class="flex flex-col gap-1" aria-label="More">' +
        VISITOR_SHEET.map(function (n) { return sheetLink(n, n.id === activeId); }).join('') +
      '</nav>';

    var tabbar = '<nav class="tabbar" aria-label="Visitor tabs">' + tabs + '</nav>';

    var mount = document.getElementById('shell');
    if (mount) {
      mount.insertAdjacentHTML('afterbegin',
        appbar('visitor-dashboard.html', 'KUNCI home — Dashboard', null) +
        tabbar + moreSheet(sheetInner));
      wireSheet();
      wireSkeleton(document);
      firstEntrySkeleton(document.querySelector('.shell-body'));
    }
    return mount;
  }

  /* ---------------- guard shell ---------------- */
  var GUARD_NAV = [
    { id: 'guard-checkin', label: 'Check-in', href: 'guard-checkin.html', icon: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 12h8"/>' },
    { id: 'guard-visits',  label: 'Visits', href: 'guard-visits.html', icon: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/><path d="m9 15 2 2 4-4"/>' },
    { id: 'guard-history', label: 'Visit History', href: 'guard-visit-history.html', icon: '<path d="M12 8v4l3 2"/><circle cx="12" cy="12" r="10"/><path d="M12 6V3"/><path d="M6 12H3"/><path d="M18 12h3"/>' }
  ];
  var GUARD_SHEET = [ { id: 'helpdesk', label: 'Helpdesk', href: 'helpdesk.html', icon: HELPDESK_ICON } ];

  function buildGuard(activeId) {
    var moreActive = !!MORE_ACTIVE[activeId];
    var tabs = GUARD_NAV.map(function (n) { return tabLink(n, activeId); }).join('') + moreTab(moreActive);

    var sheetInner =
      '<nav class="flex flex-col gap-1" aria-label="More">' +
        GUARD_SHEET.map(function (n) { return sheetLink(n, n.id === activeId); }).join('') +
      '</nav>';

    var tabbar = '<nav class="tabbar" aria-label="Guard tabs">' + tabs + '</nav>';

    var mount = document.getElementById('shell');
    if (mount) {
      mount.insertAdjacentHTML('afterbegin',
        appbar('guard-checkin.html', 'KUNCI guard home — Check-in', null) +
        tabbar + moreSheet(sheetInner));
      wireSheet();
      wireSkeleton(document);
      firstEntrySkeleton(document.querySelector('.shell-body'));
    }
    return mount;
  }

  /* ---------------- staff shell ---------------- */
  var STAFF_NAV = [
    { id: 'staff-dashboard',   label: 'Dashboard', href: 'staff-dashboard.html', icon: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>' },
    { id: 'staff-approvals',   label: 'Approvals', href: 'staff-approvals.html', icon: '<path d="M16 3l5 5-1.4 1.4-3.6-3.6L16 3Z"/><path d="m15 4 5 5-9.5 9.5H5.5V15L15 4Z"/><path d="M9 21h11"/><path d="M3.5 12.5 7 16"/><path d="M5 10.5 8.5 14"/>' },
    { id: 'staff-visits',      label: 'Visits', href: 'staff-visits.html', icon: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/><path d="m9 15 2 2 4-4"/>' },
    { id: 'staff-my-visit',    label: 'My Visit', href: 'staff-my-visit.html', icon: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18M8 15h3"/>' },
    { id: 'staff-new-visit',   label: 'New Visit', href: 'staff-new-visit.html', icon: '<path d="M12 5v14M5 12h14"/>' },
    { id: 'staff-my-account',  label: 'My Account', href: 'staff-my-account.html', icon: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>' }
  ];
  var STAFF_TABS = STAFF_NAV.slice(0, 3);
  var STAFF_SHEET = STAFF_NAV.slice(3);

  /* System Admin section — resolved from the Entra ID account after
     sign-in. Admins manage the approver assignment for internal SAJ
     staff (User Management) and read the audit log. Each item carries
     an "admin" shield badge; non-admin staff never see this section. */
  var ADMIN_NAV = [
    { id: 'systemadmin-users', label: 'User Management', href: 'systemadmin-users.html', icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
    { id: 'systemadmin-workflow', label: 'Approval Workflow', href: 'superadmin-workflow.html', icon: '<path d="M4 3h7l2 2h7a2 2 0 0 1 2 2v3"/><path d="M4 3v13a2 2 0 0 0 2 2h9"/><circle cx="6" cy="20" r="2"/><circle cx="18" cy="14" r="2"/><path d="M8 20h8"/><path d="M18 16v2a2 2 0 0 1-2 2h-2"/>' },
    { id: 'systemadmin-delegation', label: 'Approver Delegation', sub: 'Temporary leave cover', href: 'admin-delegation.html', icon: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>' },
    { id: 'admin-audit',  label: 'Audit Log',        href: 'admin-audit.html',  icon: '<path d="M12 8v4l3 2"/><circle cx="12" cy="12" r="10"/><path d="M12 6V3"/><path d="M6 12H3"/><path d="M18 12h3"/>' }
  ];
  var ADMIN_ONLY = { 'systemadmin-users': true, 'systemadmin-delegation': true, 'admin-audit': true };

  /* Super Admin section — a higher admin tier also resolved from the
     Entra ID account. Super admins manage internal SAJ users and their
     privileges (approver, admin), manage the guard-post accounts
     (Guard Management), assign the Sasaran Tinggi approver pairs
     (Approval Workflow — shared with the System Admin section), see
     every visit submission, read the audit log (same Audit Log screen
     as the system admin), and maintain the reference lists
     (Configuration) used across the visit application forms.
     Helpdesk Tickets is not part of this phase — hidden. */
  var SUPER_ADMIN_NAV = [
    { id: 'superadmin-visits', label: 'Visit Submissions',  href: 'staff-visits.html', icon: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/><path d="m9 15 2 2 4-4"/>' },
    { id: 'superadmin-users',  label: 'User Management',  href: 'superadmin-users.html',  icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
    { id: 'superadmin-guards', label: 'Guard Management', href: 'superadmin-guards.html', icon: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 12h8"/>' },
    { id: 'admin-audit',   label: 'Audit Log',        href: 'admin-audit.html',  icon: '<path d="M12 8v4l3 2"/><circle cx="12" cy="12" r="10"/><path d="M12 6V3"/><path d="M6 12H3"/><path d="M18 12h3"/>' },
    { id: 'superadmin-delegation', label: 'Approver Delegation', sub: 'Temporary leave cover', href: 'admin-delegation.html', icon: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>' },
    { id: 'superadmin-workflow', label: 'Approval Workflow', href: 'superadmin-workflow.html', icon: '<path d="M4 3h7l2 2h7a2 2 0 0 1 2 2v3"/><path d="M4 3v13a2 2 0 0 0 2 2h9"/><circle cx="6" cy="20" r="2"/><circle cx="18" cy="14" r="2"/><path d="M8 20h8"/><path d="M18 16v2a2 2 0 0 1-2 2h-2"/>' },
    { id: 'superadmin-configuration', label: 'Configuration', href: 'superadmin-configuration.html', icon: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>' }
  ];
  var SUPER_ADMIN_ONLY = { 'superadmin-visits': true, 'superadmin-users': true, 'superadmin-guards': true, 'superadmin-delegation': true, 'superadmin-workflow': true, 'superadmin-configuration': true };

  /* Staff sheet links: approver-only items show a small badge next to
     their label; buildStaffShell omits them entirely for non-approver
     staff (isAdmin/isSuperAdmin flags from the Entra account). */
  var APPROVER_ONLY = { 'staff-approvals': true, 'staff-visits': true };

  /* Which sheet link was actually clicked: when the same screen is
     reachable from two sections (Audit Log lives in both the Super
     Admin and System Admin sheets), the clicked link's section keeps
     the highlight — remembered across the shared page so the section
     you entered from stays selected. Falls back to the higher tier
     (Super Admin) on direct entry. */
  function rememberClickedNav(section) {
    try { sessionStorage.setItem('kunci-nav-section', section); } catch (e) {}
  }
  function clickedNav() {
    try { return sessionStorage.getItem('kunci-nav-section'); } catch (e) { return null; }
  }
  function wireNavSectionMemory(root) {
    if (!root) return;
    root.querySelectorAll('a[href]').forEach(function (a) {
      a.addEventListener('click', function () {
        var nav = a.closest('nav');
        var label = nav ? nav.getAttribute('aria-label') : '';
        rememberClickedNav(label === 'Super admin pages' ? 'super' : (label === 'System admin pages' ? 'system' : ''));
      });
    });
  }

  function buildStaffShell(activeId, navList, showBadges, homeHref, isAdmin, isSuperAdmin) {
    var moreActive = !!MORE_ACTIVE[activeId];
    var tabs = STAFF_TABS.map(function (n) { return tabLink(n, activeId); }).join('') + moreTab(moreActive);

    var staffSheet = STAFF_SHEET.map(function (n) {
      var badge = (showBadges && APPROVER_ONLY[n.id]) ? '<em class="nav-role-tag">approver only</em>' : '';
      return sheetLink(n, n.id === activeId, badge);
    }).join('');

    /* Which section's Audit Log link is highlighted: the section the
       user last clicked into (sessionStorage), defaulting to Super
       Admin for direct entry. */
    var from = clickedNav();
    var auditActiveSuper = isSuperAdmin && (!from || from === 'super');
    var auditActiveSystem = isAdmin && from === 'system';
    var superAdminSection = isSuperAdmin
      ? '<div class="s-group" aria-label="Super admin section">Super Admin</div>' +
        SUPER_ADMIN_NAV.map(function (n) {
          var isActive = n.id === activeId && (n.id !== 'admin-audit' || auditActiveSuper);
          return sheetLink(n, isActive);
        }).join('')
      : '';
    var adminSection = (isAdmin || isSuperAdmin)
      ? '<div class="s-group" aria-label="System admin section">System Admin</div>' +
        ADMIN_NAV.map(function (n) {
          var isActive = n.id === activeId && (n.id !== 'admin-audit' || auditActiveSystem);
          return sheetLink(n, isActive);
        }).join('')
      : '';

    var sheetInner =
      '<nav class="flex flex-col gap-1" aria-label="Staff pages">' + staffSheet +
        sheetLink({ id: 'helpdesk', label: 'Helpdesk', href: 'helpdesk.html', icon: HELPDESK_ICON }, activeId === 'helpdesk') +
      '</nav>' +
      '<nav class="flex flex-col gap-1" aria-label="Super admin pages">' + superAdminSection + '</nav>' +
      '<nav class="flex flex-col gap-1" aria-label="System admin pages">' + adminSection + '</nav>';

    var tabbar = '<nav class="tabbar" aria-label="Staff tabs">' + tabs + '</nav>';

    var mount = document.getElementById('shell');
    if (mount) {
      mount.insertAdjacentHTML('afterbegin',
        appbar(homeHref, 'KUNCI staff home — Dashboard', (isAdmin || isSuperAdmin) ? 'admin-audit.html' : null) +
        tabbar + moreSheet(sheetInner));
      wireSheet();
      wireSkeleton(document);
      firstEntrySkeleton(document.querySelector('.shell-body'));
      wireNavSectionMemory(document.getElementById('more-sheet'));
    }
    return mount;
  }

  /* Mock demo account: the staff tier picked on the login role screen
     (normal / system admin / super admin — sessionStorage 'kunci-staff-tier',
     cleared on sign-out) decides which admin sections show:
       · superadmin → Super Admin section only
       · systemadmin → System Admin section only
       · staff (default) → no admin section (approver nav only)
     The default when no tier is stored is both sections (the demo
     account is both an admin and a super admin — e.g. direct page
     opens). TODO(integration): pass the real isAdmin / isSuperAdmin
     flags resolved from the Entra ID token. */
  function buildStaff(activeId) {
    var tier = 'both';
    try { tier = sessionStorage.getItem('kunci-staff-tier') || 'both'; } catch (e) {}
    var isAdmin = tier === 'both' || tier === 'systemadmin';
    var isSuperAdmin = tier === 'both' || tier === 'superadmin';
    return buildStaffShell(activeId, STAFF_NAV, true, 'staff-dashboard.html', isAdmin, isSuperAdmin);
  }

  /* ---------------- "More" bottom sheet ---------------- */
  function wireSheet() {
    var moreBtn = document.getElementById('tab-more');
    var sheet = document.getElementById('more-sheet');
    var scrim = document.getElementById('sheet-scrim');
    if (!moreBtn || !sheet || !scrim) return;

    function setOpen(open) {
      sheet.classList.toggle('open', open);
      scrim.classList.toggle('show', open);
      moreBtn.classList.toggle('active', open || !!MORE_ACTIVE[currentActiveId()]);
      moreBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    moreBtn.addEventListener('click', function () { setOpen(!sheet.classList.contains('open')); });
    scrim.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sheet.classList.contains('open')) setOpen(false);
    });
    // close the sheet after navigating from it
    sheet.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
  }

  /* active tab id of the current page — reads the aria-current from
     the tab bar so the More tab keeps its active state on sheet-only
     pages (my account, admin screens, helpdesk) */
  function currentActiveId() {
    var active = document.querySelector('.tab-link[aria-current="page"]');
    return active ? active.getAttribute('href') : null;
  }

  /* Skeleton loading: when a tab/sheet link is clicked, swap the page
     content for a full-page skeleton that mirrors the destination
     layout — heading + CTA, filter card, and content rows that fill
     the remaining body height — then navigate after a short mock
     buffer (~800ms). A real deployment shows this while the next
     page's data loads; slow networks read as loading, not frozen. */
  function showSkeleton() {
    var body = document.querySelector('.shell-body');
    if (!body || body.querySelector('.skeleton')) return;
    // clear the page content so the skeleton is the whole layout
    // (hidden attribute keeps it out of the accessibility tree too)
    Array.prototype.slice.call(body.children).forEach(function (el) {
      if (el.classList.contains('skeleton')) return;
      el.setAttribute('hidden', '');
    });
    body.setAttribute('aria-busy', 'true');
    var sk = document.createElement('div');
    sk.className = 'skeleton';
    sk.setAttribute('role', 'status');
    sk.setAttribute('aria-label', 'Loading page');
    sk.innerHTML =
      '<div class="sk-head">' +
        '<div><div class="sk-title" data-sk></div><div class="sk-sub" data-sk></div></div>' +
        '<div class="sk-cta" data-sk></div>' +
      '</div>' +
      '<div class="sk-filter" data-sk></div>' +
      '<div class="sk-rows">' +
        '<div class="sk-row" data-sk></div>' +
        '<div class="sk-row" data-sk></div>' +
        '<div class="sk-row" data-sk></div>' +
        '<div class="sk-row" data-sk></div>' +
      '</div>';
    body.appendChild(sk);
  }
  /* the mock buffer: navigation holds briefly so the skeleton is
     visible; kept short (300ms) so the mock delay never reads as
     latency — wireSkeleton delays the actual jump */
  var SK_NAV_MS = 300;

  /* post-sign-in entry: the first page the user lands on buffers with
     the same skeleton while the profile + first data "load" (~900ms
     mock). One-shot — the flag clears after the first page, so
     ordinary navigation and reloads render immediately. */
  function firstEntrySkeleton(body) {
    if (!body) return;
    var flag = null;
    try { flag = sessionStorage.getItem('kunci-signed-in'); } catch (e) {}
    if (!flag) return;
    try { sessionStorage.removeItem('kunci-signed-in'); } catch (e) {}
    // hide the page content and show the skeleton for the entry buffer
    var hidden = [];
    Array.prototype.slice.call(body.children).forEach(function (el) {
      if (el.classList.contains('skeleton')) return;
      var prev = el.getAttribute('hidden');
      el.setAttribute('hidden', '');
      hidden.push({ el: el, prev: prev });
    });
    body.setAttribute('aria-busy', 'true');
    showSkeleton();
    setTimeout(function () {
      var sk = body.querySelector('.skeleton');
      if (sk) sk.remove();
      body.removeAttribute('aria-busy');
      hidden.forEach(function (h) {
        if (h.prev === null) h.el.removeAttribute('hidden');
      });
    }, 900);
  }
  function wireSkeleton(root) {
    if (!root) return;
    root.querySelectorAll('.tab-link[href], .more-sheet a[href]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var href = a.getAttribute('href');
        if (!href || href.charAt(0) === '#' || a.target === '_blank') return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.defaultPrevented) return;
        /* one-shot: only the FIRST tab/sheet navigation of the session
           buffers with the skeleton (mock demo of the load state);
           every later click navigates immediately */
        var first = null;
        try { first = sessionStorage.getItem('kunci-nav-shown'); } catch (err) {}
        if (first) return; // plain navigation — no skeleton
        try { sessionStorage.setItem('kunci-nav-shown', '1'); } catch (err) {}
        showSkeleton();
        e.preventDefault();
        setTimeout(function () { window.location.href = href; }, SK_NAV_MS);
      });
    });
  }

  window.KUNCI_SHELL = { build: build, buildGuard: buildGuard, buildStaff: buildStaff, NAV: NAV, GUARD_NAV: GUARD_NAV, STAFF_NAV: STAFF_NAV, ADMIN_NAV: ADMIN_NAV, SUPER_ADMIN_NAV: SUPER_ADMIN_NAV, APPROVER_ONLY: APPROVER_ONLY, ADMIN_ONLY: ADMIN_ONLY, SUPER_ADMIN_ONLY: SUPER_ADMIN_ONLY };
})();

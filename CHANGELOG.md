## [0.9.0] — 2026-12-29

### Added — KUNCI Pixel Mascot (8-frame sprite) + gemini dark-charcoal branding

- **`assets/kunci-mascot-sprite.png` (new, 4096×512)** — the official 4-frame
  neo-pixel Kunci sprite (per `kunci-mascot-sprite-ai-spec.md`: charcoal `#1E293B`
  body, rose `#FF8FAB` shackle/arms/feet, white face screen, rose keyhole) extended
  to **8 frames** by generating four in-between smear frames between the authored
  ones (50% cross-fade with alpha snapped crisp) — **double the framerate**, same
  idle + wave loop, locked keyhole/body center.
- **`mascot.js` (new) / `tailwind.css`** — reusable `.kunci-mascot` sprite component:
  `background-size: 800% 100%`, `image-rendering: pixelated`, `1.2s steps(8) infinite`
  (keyed by `calc(var(--km-size) * -8)`); sizes `sm` (48px) / `md` (80px) / default
  (96px) / `lg` (128px); `prefers-reduced-motion` freezes Frame 1. Neo-pixel overlays:
  loading dots, QR-verified check badge, sparkles, alert head-shake, guard-cap badge.
- **More interactive animation** — hover/focus "excited" state (wave doubles speed),
  tap = hop + rotating per-role tip bubble (visitor / staff / guard / welcome),
  double-tap within 320ms = happy 360° spin.
- **Page integrations**: login mobile header (replaces the static Kiko SVG beside the
  wordmark), visitor dashboard greeting hero (`.hero-greet` card), staff dashboard
  hero, staff approvals + guard check-in + guard visits page heads, My Account and
  My Visit heads (visitor + staff). mascot.js precached in `sw.js`.
- **Branding → gemini dark-charcoal default**: `theme.js` now defaults to **dark**
  (Deep Charcoal canvas) for first-time visitors — matching the gemini reference —
  while an explicit light choice is still remembered; `theme-color` meta now leads
  with `#1E293B`. Cache bumps: `tailwind.css?v=57`, `theme.js?v=34`, `shell.js?v=38`,
  `script.js?v=64`; service-worker cache `kunci-vms-pwa-v11`. New mascot = minor
  bump → **0.9.0**.

## [0.8.1] — 2026-12-29

### Added — Approver Delegation (sync from the web mockup's unreleased 0.7.0 batch)

- **`admin-delegation.html` (new) / `shell.js` / `script.js` / `tailwind.css`** —
  **Approver Delegation screen** shared by the System Admin and Super Admin More-sheet
  sections (nav entry "Approver Delegation", pencil icon, in both). Admins grant a
  temporary delegated approver to cover for an absent approver during a fixed period
  (start / end date-time).
- The approver roster on the page is **read-only** — one card per regular location
  (live from the shared `LOC_DATA`; Sasaran Tinggi locations are paired on Approval
  Workflow and not listed) showing the location's assigned approver in a read-only
  field; the approver privilege itself stays managed on User Management (notice links
  there).
- **Add delegation modal**: absent approver + delegated approver (any roster member
  other than the absent one) + start / end date-time — validated (end ≥ start) with
  the standard field-error pattern. "+ Delegated approver" on a card preselects that
  location's approver.
- Each delegation shows as a quiet chip (`.dlg-chip`, reuses `.wf-held`); expired
  delegations (end in the past) stay visible but are marked "— expired" and dimmed.
  Chip removal behind a confirm modal; delegations persist in localStorage
  (`kunci-delegation-data-v1`, seeded with one active example).
- Sidebar/More-sheet highlight follows the section entered from (sessionStorage
  nav-section memory), defaulting to the Super Admin copy — same shared-link rule as
  Guard Management / Approval Workflow / Audit Log.
- Cache bumps: `tailwind.css?v=56`, `script.js?v=63`, `shell.js?v=37` across all
  pages; service-worker cache `kunci-vms-pwa-v10` with `admin-delegation.html`
  precached. New page = minor bump → **0.8.1**.

## [0.8.0] — 2026-12-29

### Added — feature sync with the web mockup (mockup/ 0.6.1 unreleased batch)

- **`notifications.js` (new) / all pages / `script.js` / `tailwind.css`** — **notification
  center**: a bell with an unread-count badge floats left of the theme toggle on every page;
  the dropdown panel lists per-audience demo items (localStorage `kunci-notifications-v1`)
  with mark-read on click and a Clear-read action. Live pushes from the flow: visit
  submitted (approver), approved / rejected with remark (visitor), guard check-in and
  check-out (visitor). Precached in `sw.js` (cache `kunci-vms-pwa-v9`).
- **`superadmin-guards.html` / `script.js`** — **Guard Management rework**:
  - Guards persist to localStorage (`kunci-guard-data-v1`) instead of DOM-only rows.
  - **Location of Duty + any number of Additional Locations of Duty** per guard
    (`extraLocs`), editable with unlimited add/remove rows; the list shows every duty
    location tagged "(additional)".
  - Location dropdowns (add / edit / filter) fill from the shared `LOC_DATA` — the same
    list Configuration maintains.
  - **Manage Location** button beside Add guard: compact editor over the shared dataset
    (add / rename / district / Sasaran Tinggi flag / delete), with deletes blocked while
    any guard is assigned to the location.
- **`guard-checkin.html` / `script.js`** — **QR check-in location gate**: a Signed-in guard
  picker in the page head (roster-driven); the scan step shows the duty locations and denies
  passes issued for other locations (red mismatch panel) BEFORE the visit-window gate; the
  review step shows the signed-in guard line.
- **`superadmin-workflow.html` / `script.js`** — **All Approvers is location-based**: one
  card per regular location (single approver combobox, assigned badge) replacing the
  approver-user list; plus a **Search location** box filtering cards in BOTH sections with
  a live match hint.
- **`superadmin-configuration.html` / `script.js`** — **"Parked under" parents** in the
  Modify modal for every dependent list (District → Type of Location, Location → District,
  Department → Location, Users → Department optional); Users add-modal gains Email +
  Department fields; `CFG_USERS` roster added; "Type of Visit" renamed "Type of Visitor".
- **`staff-approvals.html` / `script.js`** — **approved/rejected requests move into the
  "Approved — history" section** (below the divider) instead of disappearing; chronology
  updates with the decision; the empty-state counts only pending rows; approve/reject now
  work through **delegated** handlers (rows re-render).
- Asset versions bumped (`script.js?v=62`, `tailwind.css?v=55`, `shell.js?v=36`,
  `notifications.js?v=1`); service-worker cache bumped to `kunci-vms-pwa-v9`.

### Fixed
- Row-level decision buttons now survive list re-renders (delegated instead of direct
  listeners that were lost on innerHTML swaps).

## [0.7.0] — 2026-12-28

### Added — feature parity with the web mockup (ports of mockup 0.6.x)

- **`superadmin-guards.html` (new) / `script.js` / `shell.js`** — **Guard
  Management** for the super admin (new More-sheet section item). Lists the SAJ
  accounts granted guard-post sign-in as two-line cards (name · email ·
  assigned location) with a text search + location filter + clear, an
  **Add guard** modal (validates the SAJ email `@saj.com.my` + location),
  an **Edit guard** modal pre-filled with the row's email and location, and a
  **Remove access** confirm modal. `TODO(integration)` markers for
  POST/PATCH/DELETE `/api/admin/guards`.
- **`superadmin-workflow.html` (new) / `script.js` / `tailwind.css`** —
  **Approval Workflow** for the Sasaran Tinggi dual-approver model: two
  collapsible sections (animated 0fr↔1fr, per-section counters).
  · *Sasaran Tinggi Approvers* — one card per high-security location
  (live from the shared LOC_DATA) with its Approver 1 → Approver 2 pair,
  each slot a **searchable combobox** (filter-as-you-type, ↑/↓+Enter,
  popup portaled to `<body>` so the collapse animation never clips it),
  completeness badges and a two-step chain preview note.
  · *All Approvers* — every approver and the slots they hold (chips).
  Assigning a person frees the slot's previous holder (one owner per slot).
  The page is shared by the System Admin and Super Admin sections — the
  nav highlight and subtitle follow the section entered from
  (`kunci-nav-section` memory, same rule as Audit Log).
- **`script.js` — Sasaran Tinggi data model** — `LOC_DATA` entries carry
  `st: true`; `stTag()` shield pill, `sasaranTinggiLocations()`,
  `isSasaranTinggi()`, `ST_ASSIGN`/`ST_SLOTS`/`stPairFor()`/`stNameFor()`,
  `ST_APPROVERS` roster, and localStorage persistence
  (`kunci-loc-data-v1`) with cross-tab `storage` re-render.
- **`superadmin-configuration.html` / `script.js`** — **Sasaran Tinggi
  checkbox** in the Add-location and Modify-location modals; the location
  table shows the shield tag on flagged rows; adds/edits/rename/district
  changes persist to the shared dataset (`stPersistLocData`) so the
  Approval Workflow page and visit-form data stay in sync across tabs.
- **`staff-approvals.html` / `script.js`** — the request-detail modal now
  shows the **approval chronology** timeline (`.chrono`, same style as the
  guard pages) and, for Sasaran Tinggi locations, the live
  **Approver 1 / Approver 2 rows** with the shield tag.
- **`guard-checkin.html` / `guard-visits.html` / `script.js`** —
  **visit-window gating**: a **Demo clock** (time input) in each page head
  simulates the guard-post time (default 10:30). Scans outside the 09:00–12:00
  demo window are rejected with an error toast and the wizard stays on the
  scan step; step 2 shows a live window status line; Check in is blocked
  outside the window and the success modal reports the check-in time. On the
  visits list, the check-out modal shows a red notice and keeps Check Out
  disabled while the demo clock is outside the visit's window (pass-returned
  checkbox still required); the checkout time in the success message uses the
  demo clock. `TODO(integration)`: replace the demo clock with the real
  guard-post time.
- **`visitor-new-visit.html` / `staff-new-visit.html` / `script.js` /
  `tailwind.css`** — **fluid dependent-dropdown cascade** (now the full
  5-level chain type → district → location → department → host).
  Locked levels keep readable contrast with a **⏱ Waiting on <parent>**
  hint; tapping a locked level gently pulses the prerequisite (gold ring,
  2 pulses), scrolls it into view and focuses it; unlocking plays a soft
  settle reveal; `prefers-reduced-motion` fallback replaces the pulse with a
  static ring.
- **`visitor-new-visit.html` / `staff-new-visit.html` / `script.js` /
  `tailwind.css`** — **search bar inside the host dropdown**
  (`.combo-search`): filters the same list, ArrowUp/Down + Enter selection,
  Escape clears the query before closing, preserved across re-renders.
- **`superadmin-users.html` / `script.js`** — one-time **privilege tier
  coherence pass** on load: super admin rows get Admin+Approver checked,
  admin rows get Approver checked (super admin ⇒ admin ⇒ approver).
- **`login.html` / `script.js`** — **staff-tier sub-step** (mockup-only):
  Internal Staff SAJ now opens a tier choice (Normal Staff / System Admin /
  Super Admin) before the Entra sign-in; the picked tier is stored in
  `sessionStorage` and drives which admin sections the shell shows.
- **`sw.js`** — the two new pages are precached; cache bumped to
  `kunci-vms-pwa-v5`.

### Changed — parity with the web mockup

- **`shell.js` / `tailwind.css`** — removed the "admin"/"super admin"
  shield badges from the System Admin and Super Admin sheet items (the
  section labels alone distinguish the tiers); dropped the unused
  `.nav-role-tag-admin` / `.nav-role-tag-superadmin` styles.
- **`shell.js`** — Super Admin section now also lists **Visit
  Submissions** (staff-visits.html, highlighted when entered from the Super
  Admin section), **Guard Management** and **Approval Workflow**; the System
  Admin section gains its own Approval Workflow link; `staff-visits.html`
  doubles as the Super Admin Visit Submissions screen.
- **`script.js`** — the visit-form cascade is now 5 levels (department
  unlocks from the chosen *location*); host combo disabled state handled by
  the cascade helpers.

### Fixed

- **`login.html`** — Internal Staff role card uses the `internalstaff`
  role id the tier flow expects (was `staff`, which skipped the tier step).
- **Version bumps** — `tailwind.css ?v=48`, `script.js ?v=48`,
  `shell.js ?v=35` on every page; `theme.js ?v=33`, `pwa.js ?v=2` unchanged.

## [0.6.0] — 2026-12-28

### Fixed — UI/UX audit fixes (critical bugs, accessibility, PWA, forms, content)

**Critical bugs**
- `guard-checkin.html` — removed stray "Vehicle photo (at the guard post)" text
  rendered outside the shell at the top of the page.
- `shell.js` — visitor tab bar: "QR Pass" tab duplicated "My Visits" (same URL);
  replaced with an "Account" tab so all five slots are unique destinations.
- `tailwind.css` — merged the two conflicting `[data-theme=dark] .btn-primary:hover`
  rules (the second silently won).
- `staff-approvals.html` + `script.js` — bulk-selection bar had both
  `style="display:none"` and `class="hidden"`; removed the inline style and the
  JS `style.display` mirror, the `hidden` class is now the single mechanism.
- `pwa.js` — theme-color sync wrote `#FFFFFF` while the page canvas is
  `#FDF9FA`; now syncs to the real canvas (`#FDF9FA` light / `#0A0F1C` dark).
- `index.html` — removed the JS `location.replace` that raced the meta refresh;
  the meta refresh is the single redirect path.
- `login.html` — decorative padlock SVG hardcoded rose/navy fills (invisible in
  dark mode); replaced with `.padlock-*` CSS classes themed via tokens.
- All pages — apple-touch-icon pointed at `icon-192.png` while the manifest uses
  the production `prod-icon-*` set; aligned to `prod-icon-192.png`.

**PWA**
- `sw.js` (cache bumped to `kunci-vms-pwa-v3`) — precache list now matches the
  manifest icons and adds the Kunci font, logo lockups, Kiko mascot and
  manifest.json (offline first-run no longer 404s these); navigations and
  CSS/JS are **network-first** (updates reach users on first load instead of
  cache-first stale HTML); offline navigation fallback serves a cached app page
  (visitor-dashboard → login as last resort) instead of implying "signed out";
  added `skip-waiting` message handler for the update prompt.
- `pwa.js` — visible "new version available → Refresh" prompt when a service
  worker is waiting (no more silent `skipWaiting` hijack); fixed offline banner
  shown when `navigator.onLine` goes false.
- `manifest.json` — absolute `scope: "/"`, `orientation: "any"` (guard tablets
  benefit from landscape), `display_override` added.
- All pages — cache-busters bumped (`tailwind.css ?v=44`, `script.js ?v=44`,
  `shell.js/theme.js ?v=33`, `pwa.js ?v=2`).

**Accessibility**
- `script.js` — global modal focus trap: Tab cycles inside any open
  `.modal-veil[aria-modal]` and focus returns to the trigger on close (one
  delegated listener covers every dialog).
- `script.js` — validation errors wired with `aria-describedby` + `role="alert"`
  when `markInvalid` fires (`.field-err` messages were invisible to AT).
- `script.js` — wizard steppers set `aria-current="step"` on the current step.
- `shell.js` — tabs/sheet links no longer emit `aria-current="false"` (attribute
  only rendered when true); "approver only" badge title dropped (visible text).
- `visitor-new-visit.html` / `staff-new-visit.html` / `guard-checkin.html` —
  photo fields got real `<label for>`; readonly account inputs announce
  `aria-readonly="true"` with a visible explanation.
- `superadmin-users.html` — read-only Super Admin privilege labels given
  aria-labels (title-only hints are unusable on touch).
- `tailwind.css` — `--k-slate` darkened `#94A3B8` → `#64748B` (table metadata
  now passes WCAG 1.4.3 4.5:1 on white).
- `theme.js` — BM/ENG language toggle hidden until translations are wired (a
  switch that flips but translates nothing is a broken promise); restore the
  block when i18n lands.
- `tailwind.css` — landscape short-screen tabbar keeps its labels (shrinks
  instead of hiding them; icon-only tabs have no tooltips in a PWA).
- Success modals show a check icon instead of an info icon.

**Forms & UX**
- Photo capture buttons ("Take photo") now mark the photo as captured in the
  mock — the required-photo error previously blocked reviewers with no way
  forward; hints explain the real app opens the camera.
- `visitor-new-visit.html` — policy "Read the policy" buttons moved outside the
  checkbox `<label>` (interactive-inside-label is invalid and toggles the
  checkbox in some browsers); each checkbox explains it unlocks after reading;
  disabled Submit explains the gate ("Submit unlocks once both policies are
  read and agreed to").
- `script.js` — Cancel on a partially-filled wizard confirms before discarding.
- `visitor-new-visit.html` — host combo toggle keyboard-accessible (removed
  `tabindex="-1"`) and the locked host field explains it needs a department.
- `shell.js` — navigation skeleton mock delay cut 800ms → 300ms; skeleton
  hides page content with the `hidden` attribute + `aria-busy` (was
  `style.display`, which stayed in the accessibility tree).

**Navigation & content**
- `shell.js` — visible "Admin" entry in the staff app bar for admin/super-admin
  accounts (admin tools were buried two taps deep in the More sheet); footer
  copyright year generated from the clock.
- `script.js` — dashboards compute the time-of-day greeting ("Selamat pagi /
  tengah hari / petang / malam") and today's date live instead of hardcoded
  stale strings.
- `login.html` — helpdesk email is a `mailto:` link; Guard SAJ role card got a
  distinct scan-frame icon (was identical to Internal Staff's monitor icon).
- "Mock only" copy softened to "Demo placeholder — loads here at integration"
  across photo modals/hints; `visitor-new-visit.html` dropdown comment
  numbering fixed (#3 duplicate); KPI label "Rejected (see remark)" →
  "Rejected — view remark".

---



---

## [Unreleased]

### Changed — production brand alignment (2026-12-22)
Explored the live PWA at `pwa-kunci.ranhillsaj.com.my` end-to-end (login role
select, visitor dashboard, apply form, visits list, entry-pass QR modal, inbox,
settings) and aligned this mockup's corporate identity with the production app:

- **`tailwind.css`** — design tokens now mirror the production stylesheet:
  brand ramp `--k-brand-50 #FFF5F7 / -100 #FFE9EE / -500 #FF8FAB / -600 #B94A63`,
  blush `#FFB3C6`, production card radius `--radius-card 24px`, control radius
  `--radius-control 14px`, card shadow `0 18px 50px #1E293B14`, primary-button
  shadow `0 10px 24px #B94A6338`. `.btn` becomes the production
  `kunci-button` look (48px min-height, 700 weight, Kunci font). `.btn-primary`
  is now the deep-rose fill with white text (was bright pink with dark text).
  `.card` and login `.role-card` use the production 24px radius + hairline
  `#D9DFE7` + soft shadow. `.role-ic` icon tiles are `brand-100` pink with
  deep-rose icons (was slate/blue).
- **Bottom tab bar** — now the production Deep Charcoal `#1E293B` surface with
  Soft Rose Pink active tab (glow + underline), matching the PWA theme-color;
  the top app bar stays light with a hairline border.
- **`@font-face Kunci`** — serves the production variable font
  (`assets/kunci-font.woff2`, pulled from the live PWA) with Manrope/Inter
  fallbacks; body and controls now render in the production typography.
- **`assets/kunci-logo-lockup.svg` / `-reversed.svg`** — new production logo
  lockup: rounded navy tile with white padlock body + rose open shackle, the
  KUNCI wordmark, and a small "VISITOR" role line. Used in the app bar
  (replaces the bare reversed wordmark) and the login mobile header.
- **`assets/kunci-kiko.svg`** — Kiko, the production padlock-panda mascot,
  copied from the live login page; appears beside the mobile wordmark with a
  gentle bob animation (`.kunci-kiko-animated`, respects reduced motion).
- **`shell.js`** — app bar brand now uses the lockup; version footer reads
  "Kunci Visitor Pass · © 2026 Ranhill SAJ Sdn Bhd".
- **`theme.js`** — `.logo-flip` dark-mode swap now understands the lockup
  variant (swaps to `kunci-logo-lockup-reversed.svg`).
- **`login.html`** — role order and copy match production exactly
  (Visitor → Guard SAJ → Internal Staff SAJ, production descriptions);
  footer line now points to the helpdesk address; mobile header shows the
  lockup + "Visitor pass for Ranhill SAJ sites" tagline with Kiko.
- **`visitor-dashboard.html`** — greeting restacked to the production
  "Selamat pagi" (small rose line) / "Hello, Name" (large) pattern.
- **`manifest.json`** — production identity: name "Kunci Visitor Pass",
  short name "Kunci", production description, theme-color `#1E293B`,
  and the real production icons (`prod-icon-*.png` downloaded from the PWA).
- **All pages** — `<title>` per page in the production "Page | Kunci" style;
  `theme-color` `#FDF9FA` light / `#1E293B` dark; apple-touch-icon and
  manifest icons point at the production icons; CSS cache-buster `?v=41`.

### Added
- **`assets/kunci-font.woff2`** — the production variable font, downloaded
  from the live PWA.
- **`assets/prod-icon-192/512 + maskable-512.png`** — production app icons,
  downloaded from the live PWA.

---

## [0.5.0] — 2026-12-13 (latest edits)

### Added
- **`guard-checkin.html`** — guard post check-in wizard: scan QR → review visit →
  capture vehicle photo → check in (one visitor per scan). Check-out remains on the
  visits list page.
- **`visitor-new-visit.html` / `staff-new-visit.html`** — 3-stage New Visit Application
  wizard (Step 1 Visitor Details, Step 2 Visit Details, Step 3 Review & Acknowledge).
  Includes the 4 dependent dropdowns (state → district → site → location), FROM-TO
  date/time, purpose of visit, visitor photo upload, visitor-type selection, and the
  dual policy-acknowledgement gating the Submit button. Staff version pre-fills
  Step 1 from the Entra ID corporate account (read-only fields).
- **`script.js`** — central page-behaviour script for every page: simulated auth
  (Google sign-in for Visitor/Guard, Entra ID for Staff), shell/nav wiring, QR and
  detail modals, wizard validation, guard check-in flow, visits sorting/chronology
  modals, approvals, CSV export, admin tables. Phase-1 only: no real backend.
- **`tailwind.css`** — compiled Tailwind stylesheet with the KUNCI design system
  (shell, cards, KPI tiles, buttons, tables, steppers, modals, dark-mode tokens).
  All pages reference it with cache-buster `?v=35` (35 revisions to date).

## [0.4.0] — 2026-12-11

### Added
- **`login.html`** — login page (start of the sitemap flow): role choice
  (Visitor / Guard via Google · Internal Staff via Microsoft Entra ID), animated
  brand panel with drifting key/lock/QR glyphs and the padlock hero that swings
  open on successful sign-in. Helpdesk ticket modal intentionally not part of
  this phase.
- **`shell.js`** — shared app-shell injector (sidebar + topbar) per role:
  visitor, guard, staff/approver (with tier-based System Admin and Super Admin
  sections), and helpdesk. Renders active nav, mobile drawer, theme toggle and
  the version footer (`v2.0 · © 2026 Ranhill SAJ`).
- **`visitor-dashboard.html`** — visitor app homepage: greeting, notification
  banner, pending/approved/completed/rejected KPI cards, upcoming visits.
- **`staff-approvals.html`** — staff (approver) pending-requests page: detailed
  request rows with request-detail modal, Approve action, Reject via remark
  modal, visitor photo expansion.
- **`superadmin-configuration.html`** — super admin system-configuration page.
- **`admin-tickets.html`** — super admin helpdesk-tickets page (data-driven
  table: filter, sort, resolve flow).

## [0.3.0] — 2026-12-10

### Added — core screens batch
- **`index.html`** — entry point; meta-refresh + JS redirect to `login.html`.
- **`staff-dashboard.html`** — approver homepage: pending-approvals KPIs,
  latest-requests table, today's visits, quick actions.
- **`staff-visits.html`** — staff visits list with search, from/to date-range
  filter, clear filter, and CSV export honouring current filters.
- **`staff-my-visit.html` / `staff-my-account.html`** — staff visit detail
  (QR pass) and account page (validate name/phone/address).
- **`guard-visits.html`** — guard post visits list: checked-in section (select a
  visit to check out) and in-shift history section (click to open full
  chronology: applied → approved → checked in → checked out). Sort bar orders
  both sections; visitor/vehicle photo thumbnails expand.
- **`guard-visit-history.html`** — full visit-history archive: search,
  date-range filter, clear filter, per-visit chronology (superset of the
  guard-visits history rows).
- **`visitor-my-visit.html` / `visitor-my-account.html`** — visitor QR-pass /
  visit detail and account pages.
- **`helpdesk.html`** — helpdesk ticket-submission page.
- **`superadmin-users.html`** — super admin user-privileges page (internal SAJ
  users: filter by privilege, add-user modal, assign approver/admin).
- **`systemadmin-users.html`** — system admin user management (approver
  assignment per site).
- **`admin-audit.html`** — system admin audit-log page (data-driven table,
  sort).

## [0.2.0] — 2026-12-07

### Added
- **`theme.js`** — light/dark theme bootstrap (persists choice, applies before
  paint to avoid flash). Referenced by all pages with cache-buster `?v=30`.

## [0.1.0] — 2026-11-24 — initial creation

### Added
- **`assets/kunci-logo.svg`** — KUNCI primary logo.
- **`assets/kunci-logo-reversed.svg`** — reversed (light-on-dark) logo variant
  used in the shell sidebar and login brand panel.

---

## Versioning / how to update this file

- **Patch bump** (0.x.**y**) — fixes, copy tweaks, styling corrections on
  existing screens.
- **Minor bump** (0.**x**.0) — new screens, new sections, or new behaviour.
- When bumping the `tailwind.css` / `theme.js` cache-buster (`?v=`) across
  pages, record the old → new version number here.
- Keep newest entries at the top, under `[Unreleased]` until a dated release is
  cut.

# Changelog — KUNCI VMS Mockup

All notable changes to the static multi-page mockup in this folder are documented here.
Format is based on [Keep a Changelog](https://keepachangelog.com/), dates are YYYY-MM-DD.

> **Note on history:** this folder was not under version control, so early entries
> below were reconstructed from file modification timestamps and code inspection.
> Every change made from now on must be added to this file.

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

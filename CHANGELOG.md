# Changelog — KUNCI VMS Mobile PWA Mockup (`gemini-pwa`)

All notable changes to the installable Mobile PWA mockup in this workspace are documented here.

---

## [0.8.1] — 2026-12-29

### Changed — Official 4-Frame Neo-Pixel Mascot Sprite Integration
- **Sprite sheet asset (`assets/kunci-mascot-sprite.png`, `2048×512 px`)**: Registered all 4 `512×512` frames horizontally to a locked keyhole/body center (eliminating sub-frame X-drift on Frame 4) and regenerated `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, and `apple-touch-icon.png` directly from Frame 1 using nearest-neighbor sampling.
- **Reusable `.kunci-mascot` sprite component (`tailwind.css`, `mascot.js`)**:
  - Uses `background-size: 400% 100%`, `image-rendering: pixelated`, and `kunci-idle-wave 0.9s steps(4) infinite` (computed via `calc(var(--km-size) * -4)` so every step lands cleanly on Frame 1–4).
  - Supports preset sizes `sm` (`48px`), `md` (`80px`), default (`96px`), and `lg` (`128px`), plus `prefers-reduced-motion: reduce` freezing on Frame 1 (`0 0`).
  - Integrated across the Login hero (`lg`), Splash & Skeleton loaders, Dashboards (`md`), Success/Alert sheets, and Empty State cards (`.empty-mascot-card`) throughout Visitor, Staff, Guard, and Admin screens.

---

## [0.8.0] — 2026-12-29

### Added — Mobile-First PWA Architecture & Offline App Shell
- **Installable PWA foundation**: Added `manifest.webmanifest` (standalone portrait mode, app shortcuts for New Visit, My QR Pass, Guard Check-In, and Staff Approvals), `sw.js` (offline-first precache + stale-while-revalidate Service Worker), and generated anti-aliased app icons (`assets/icon-192.png`, `assets/icon-512.png`, `assets/icon-maskable-512.png`, `assets/apple-touch-icon.png`).
- **Thumb-zone Mobile Shell (`shell.js`)**: Replaced the desktop left sidebar drawer with an ergonomic mobile PWA shell:
  - Sticky glassmorphic top app bar (`pwa-topbar`) with KUNCI wordmark, contextual Back chevron on wizards/admin sub-screens, role badge pill, and unified 44×44px top-right controls (Notification Bell, `BM/EN` pill, and Blurred-Swap Dark/Light Theme toggle).
  - Fixed bottom navigation bar (`pwa-tabbar`, ≤5 tabs per Hick's Law) with safe-area inset support and a tactile Soft Rose Pink action pill (`Apply` / `Scan QR`).
  - Spring **More** bottom sheet (`#more-sheet-veil`) for Staff, System Admin, Super Admin, and Guard roles, preserving tier-gated sections and shared-screen section memory (`sessionStorage`).
  - Touch **Pull-to-Refresh** gesture at the top of mobile views.
- **Bespoke Mascot ("Kunci" — Smart Padlock Guardian, `mascot.js` & `assets/kunci-mascot.svg`)**:
  - Multi-pose custom SVG character crafted directly from the KUNCI Deep Charcoal (`#1E293B`) body and Soft Rose Pink (`#FF8FAB`) shackle identity.
  - Contextual poses across the app: `welcome` (waving paw + natural eye blink), `unlocked` (spring shackle swing-open + sparkles on sign-in), `loading` (squash-and-stretch bounce + rhythmic shackle click), `visitor` / `staff` / `guard` (interactive dashboard companions with tap-to-hop tips), `success` (celebration modals), `empty` (filtered/empty states), and `alert` (guard location mismatch).
- **Loading & Transition Choreography**:
  - One-shot cold-start PWA Splash Loader (`#pwa-splash`) with bouncing Kunci mascot and rose progress indicator.
  - Post-sign-in and first-navigation mobile skeleton shimmer with floating Kunci status pill.
  - Apple Wallet-style Mobile QR Pass sheet with perforated ticket divider, live `"READY TO SCAN"` indicator, and one-tap **Gate Brightness Boost**.
- **1:1 Requirements Parity with `gemini-mockup` (v0.7.0)**:
  - Full parity across Visitor, Guard, Normal Staff, System Admin, and Super Admin workflows: 3-step New Visit wizard with 5-level fluid prerequisite cascade and searchable host combobox, scroll-to-agree Do & Don'ts + PDPA policies, location-gated and time-window-gated Guard QR check-in & check-out, Sasaran Tinggi dual-approver Approval Workflow, Approver Delegation, Guard Management with additional duty locations & Manage Location, Configuration with `"Parked under"` parent dependencies, and CSV exports.
  - Fixed `ReferenceError` on guard check-in notification location lookup in `script.js`.

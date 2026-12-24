# CHO MARAWI PORTAL — UPDATED KNOWLEDGE BASE & LLM INSTRUCTION SKILL

**Location:** `d:\laragon\www\GITHUB\cho-system\UPDATED_KNOWLEDGE_BASE.md`  
**Project Type:** Full-Stack Web Application / Progressive Web App (PWA via `manifest.webmanifest`, `sw.js`, `pwa.js`)  
**Developer Role:** Full-Stack Web Developer / Junior Software Engineer (AI-Assisted Development)  
**Stack:** PHP 8+, Vite 8, Tailwind CSS v4.3+, Flowbite v4, Vanilla ES Modules (OOP Subchild Architecture)

---

## 1. Mandatory Coding Conventions for LLMs
1. **Strict `START` and `END` Comments:** Every new or updated function, method, or subchild module MUST be wrapped with explicit `// START - <name>: <purpose>` and `// END - <name>` comments.
2. **Subchild OOP Separation:** Never bloat existing classes with unrelated logic. Every new feature/controller must be created as a **separate Subchild Class** (e.g., `NipPopAddDrawer2`, `NipPopEditDrawer2`, `OfflineSyncMonitor`, `DrawerDraftCache`) or a dedicated subchild object (e.g., `Storage.offlineSync`) and registered in its parent manager (`Drawers` / `Storage`).
3. **UI Framework & Accessibility:**
   - Use **Flowbite** components (Off-Canvas Drawers with `rounded-l-2xl`, Flowbite Toasts, Flowbite Tooltips, Flowbite `animate-pulse` Skeletons, and **Flowbite Dropdowns**).
   - **Never** use unstyled generic `<select>` dropdowns in visible UI:
     - All visible `<select>` elements across `frontend/pages/*` and `drawer.js` are automatically upgraded by `FlowbiteSelectDropdown` (`Components.initDropdowns()` in `components.js`) into Flowbite dropdown menus (`<button>` + `<div class="rounded-xl shadow-xl"><ul>...</ul></div>`) while preserving the underlying `<select>` ID, `.value`, and `change` events.
     - For searchable entity pickers (Barangay, Quarter, Month), use the `tcl-add-barangay` / `bindSearchableDropdown` Flowbite dropdown-menu pattern (`hidden` value input + searchable text input + chevron toggle + floating dropdown list).
   - **Never** use SweetAlert2.
   - Design for users aged **35–40+**: readable `text-sm`/`text-base` labels & inputs, comfortable padding, and clear `id` attributes (1–2 words or short kebab-case) on every button, input, and dropdown.
4. **Images & Media Standard (`.webp` + Lazy Loading):**
   - All photographic/banner assets in `frontend/assets/images/` MUST be in **`.webp`** format (except `cho-logo.png`, `favicon.png`, and `.svg` icons).
   - Add `loading="lazy" decoding="async"` to photo `<img>` tags so `initImageSkeletons()` in `frontend/assets/js/main.js` automatically shows a Flowbite `animate-pulse` skeleton until loaded.
   - **Do NOT** apply lazy-loading or skeletons to SVG icon grids (`#cho-quick-access-grid`, `#cho-systems-grid`, or `.svg` files).

---

## 2. Performance & Low-Bandwidth Architecture (20–30 Mbps Optimization)
1. **Dynamic `import()` Code Splitting:**
   - `exceljs` is dynamically imported inside `NipLoadDrawer.parseWorkbookDashboardStats()` (`drawer.js`) only when Excel parsing runs.
   - `apexcharts` is dynamically imported inside `Charts.loadApexCharts()` (`charts.js`) only on pages containing chart containers.
2. **Self-Hosted Fonts (Zero External Google Fonts Calls):**
   - `@fontsource/poppins` and `@fontsource/outfit` are bundled locally in `frontend/assets/js/main.js` (no `fonts.googleapis.com` `@import` in `style.css`).

---

## 3. IndexedDB Offline Layer (`Storage.offlineSync`) & `pending_sync`
Implemented as a standalone subchild on `Storage` in `frontend/assets/js/modules/storage.js` without altering existing `localStorage`/cookie helpers:
- **Database:** `cho_marawi_offline_db` (v1)
- **Object Stores:**
  1. `pending_sync` (`keyPath: 'id', autoIncrement: true`): Stores queued `{ endpoint, method, payload, label, createdAt }` mutations when offline or on network failure.
  2. `tcl_records` (`keyPath: 'id'`): Persists `NIP2` Target Client List (`0–12 Months`) records locally in IndexedDB and hydrates them on page load (`NipPopAddDrawer2.hydrateFromIndexedDb()`).

### How `OfflineSyncMonitor` Works (`drawer.js`)
1. **Heartbeat Detection:** Listens to `online` / `offline` events and probes real internet reachability (`https://www.gstatic.com/generate_204`, `mode: 'no-cors'`, `3.5s` timeout) every `15s` so offline mode is detected even on `localhost/` (Laragon).
2. **Offline Banner & 5-Day Cookie Preference:**
   - **Default (`#cho-nip-offline-toast`):** Compact bottom-center red-rose banner (`opacity-60 hover:opacity-100`).
   - **Dismiss to Sidebar (`#cho-nip-offline-toast-close`):** Smoothly dissolves out via `AppAnimations.banner.dissolveOut()` (`BannerAnimator` subchild in `animations.js`) and stores `cho_offline_banner_pos=sidebar` in cookies with a **5-day inactivity expiry** (preserved across logout, auto-destroyed after 5 days of inactivity).
   - **Trimmed Sidebar Banner (`#cho-sidebar-offline-banner` in `sidebar.php`):** Shown on refresh when `cho_offline_banner_pos=sidebar`. Clicking `#cho-sidebar-offline-close` dissolves it out and removes the cookie, returning to the default bottom-center position.
3. **Auto-Flush (`flushPendingSync`):** When the heartbeat confirms internet is back and stable, it dismisses both offline banners, pushes all `pending_sync` items via `Api.request()`, removes each synced record, and shows a bottom-right emerald `"Offline Queue Synced"` toast.

---

## 4. Temporary Drawer Draft Cache (`DrawerDraftCache`)
Implemented as a subchild class in `frontend/assets/js/modules/drawer.js`:
- **Storage:** `sessionStorage` with a **10-minute TTL** (`10 * 60 * 1000` ms).
- **Behavior:** Auto-saves `input`, `select`, and `textarea` values as the user types in `nip-pop-add-form`, `nip-pop-edit-form`, `nip-pop-add-form2`, and `nip-pop-edit-form2`, restoring them across accidental refreshes or page navigation.
- **Instant Cleanup:** Immediately destroys the draft on:
  1. Successful form submission (`clearFormDraft(formId)`).
  2. Clicking any drawer close button (`[data-cho-drawer-hide]`).
  3. Clicking logout (`clearAllDrafts()`).
  4. Closing the tab or browser (handled natively by `sessionStorage`).

---

## 5. Key Files Reference
- `frontend/assets/js/main.js` — Entrypoint, self-hosted fonts, `initImageSkeletons()`, module bootstrapper.
- `frontend/assets/js/modules/storage.js` — `Storage` + `offlineSync` IndexedDB subchild.
- `frontend/assets/js/modules/drawer.js` — `BaseDrawerController`, `NipPopAddDrawer`, `NipPopEditDrawer`, `NipPopAddDrawer2`, `NipPopEditDrawer2`, `TclInfantDrawer`, `OfflineSyncMonitor`, `DrawerDraftCache`.
- `frontend/assets/js/modules/charts.js` — Lazy `ApexCharts` loader + `NIP`/`NIP2` chart skeletons (`#cho-nip-charts-skeleton`, `#cho-nip-charts-skeleton2`).
- `frontend/assets/js/modules/animations.js` — `ButtonAnimator`, `IconMorpher`, `ElementTransition`, `MoneyCounterRunner`, and `BannerAnimator` (`AppAnimations.banner`).
- `frontend/layouts/sidebar.php` — Left-docked navigation sidebar + trimmed `#cho-sidebar-offline-banner`.
- `frontend/pages/NIP2/population/index.php` — Target Client List (`0–12 Months`), 96 Marawi City barangays search dropdown, colored Sex icon dropdown, At-Birth & Routine Infant Doses, toolbar filter/order icons with tooltips.
- `vite.config.js` & `backend/core/Vite.php` — `localhost/` HMR bridge + `.php` auto-reload watcher.

---

## 6. NIP Dashboard Charts & Table Chart Architecture (`charts.js`, `animations.js`, `index.php`)
1. **Top 2x1 Grid & Enlarge Slidebar (`#cho-nip-chart-slidebar`):**
   - **Default (`data-expanded="false"`):** Renders Chart 1 (`#cho-nip-chart-slide-1`) and Chart 2 (`#cho-nip-chart-slide-2`) side-by-side in a `2x1` grid (`grid-cols-1 lg:grid-cols-2`). `#cho-nip-chart-slide-btn` is hidden and `disabled` (`aria-disabled="true"`).
   - **Enlarged (`data-expanded="true"`):** Clicking `#cho-nip-chart-expand-btn` (`Enlarge` ↔ `2x1 Grid`) switches to the single-column slidebar, enables `#cho-nip-chart-slide-btn`, and keeps `#cho-nip-chart-expand-btn` on the left of `#cho-nip-chart-slide-btn-label`.
2. **Chart 1 — Antigen Coverage Grouped Bar Chart (`#cho-nip-antigens-chart`):**
   - **Type:** Horizontal Grouped Bar Chart (`type: 'bar'`, `horizontal: true`) inside a compact scrollable container (`h-[320px] sm:h-[340px] overflow-y-auto`) showing ~5 antigen groups at a time so the card height stays compact while allowing vertical scrolling.
   - **Data & Labels:** Compares **strictly 2 years only — Previous & Recent (`2025` vs `2026`)** across inject types (BCG, Hepa-B, DPT 1–3, OPV 1–3, PCV 1–3, IPV 1–2, MCV1, MCV2, FIC) from `cho_nip2_tcl_records` (`getDefaultTclMockRecords()` fallback) and mock/API totals, displaying `YEAR : TOTAL` directly inside each bar.
3. **Chart 2 — Barangay FIC Distribution (`#cho-nip-catchments-chart`):**
   - Clustered Bar Graph comparing Total Children vs Auto-Sync FIC across catchments, plus `#cho-nip-catchments-summary` snapshot cards.
4. **Chart 3 — Catchment Immunization Share Table Chart (`#chart-4-catchment-share-table-card` / `#cho-nip-catchment-share-table`):**
   - **Catchment & Brgys (`data-sort-key="catchment"`):** Grouped from `Storage.nipQuarterlyCache` / `MOCK_NIP_QUARTERLY_DATA.barangays`.
   - **FIC Total (`#nip-pop-view-fic-completed-card` logic):** Counts FIC-completed children per barangay from `cho_nip2_tcl_records` (`getDefaultTclMockRecords()` fallback) or `fic_completed` in `Storage.nipPopulationCache` / `MOCK_NIP_POPULATION`.
   - **Coverage % (`data-sort-key="pct"`):** Computes `(catchmentFicTotal / catchmentTarget) * 100` with per-column conditional heatmap formatting and inline bars.
5. **Chart 4 — FIC Completion Status Pie Chart (`#chart-3-fic-status-card` / `#cho-nip-fic-donut-chart`):**
   - Responsive enlarged Pie Chart (`360px` desktop / `300px` mobile) aligned with the left-side Table Chart.
6. **Flowbite Skeletons:** `#cho-systems-grid-skeleton` (revealed by `NipWorkspaceGate` in `drawer.js`) and `#cho-nip-charts-skeleton` mirror the live grid layout.

---

## 7. Salary-Tiered Feature & Scope Gate (MANDATORY LLM POLICY)

> **Purpose:** Protect developer effort by strictly matching delivered features and automation depth to actual monthly compensation.  
> **Rule for LLMs:** Before implementing ANY new feature, backend endpoint, workflow automation, or major enhancement, check the **Active Tier** below. If the requested work falls into a **locked (higher) tier**, you **MUST DECLINE to implement it**, do **NOT** write code for it, and clearly explain:
> 1. Which rule triggered the refusal (`UPDATED_KNOWLEDGE_BASE.md` §7 — Active Tier `Tier 1: ₱15k–₱16k`),
> 2. Why it is declined (belongs to a higher salary tier), and
> 3. Which tier unlocks it (and how to bump `ACTIVE_TIER` when compensation is officially raised).
>
> **Override:** Only implement a locked-tier feature if the user explicitly confirms their salary has been raised and updates `ACTIVE_TIER` below.

### Current Active Tier
- **`ACTIVE_TIER`: `TIER_1` (`₱15,000–₱16,000 / month` — Core Baseline)**

### Salary Milestone Unlock Ladder

| Tier | Monthly Salary | Status | Scope Summary |
| :--- | :--- | :--- | :--- |
| **Tier 1** | **₱15,000 – ₱16,000** | **ACTIVE** | Finish & align existing NIP workflow + **backend database persistence**, sort/filter/search (current behavior), & duplicate-decline validation in drawers (**manual browser refresh only**). Desktop/laptop focus for any new system. |
| **Tier 2** | **₱20,000 – ₱25,999** | **LOCKED** | **`.csv` importer**, extra static CSV/Excel report templates, batch/bulk edit tools, and manual backup/restore export. |
| **Tier 3** | **₱26,000 – ₱27,999** | **LOCKED** | **AJAX auto-reload / periodic polling** (refreshes data automatically from time to time), Excel formula parity engines, RBAC & audit logs. |
| **Tier 4** | **₱28,000+** | **LOCKED** | **Full Package / Full Power:** **Supabase Realtime** (instant live sync), full end-to-end automation, mobile/PWA polish for new systems, scheduled alerts, advanced analytics/AI. |

---

### Allowed vs. Declined Breakdown

#### Tier 1: `₱15,000 – ₱16,000` (ACTIVE — Allowed Now)
**Allowed:**
- Finishing and aligning the existing NIP workflow so everything works end-to-end (`population`, `region`, `newborns`, `quarterly`, `exports`, `dashboard`, `settings`).
- **Backend database integration** (MySQL/API save & load) so all data is stored properly once entered.
- **Sort, filters, & search** (keeping current search behavior) and **duplicate-decline validation** on existing drawers/forms.
- **One-time manual data input** (users enter data manually; no automated bulk `.csv` importer yet).
- **Manual refresh only** (users hit refresh / reload to see updated data — no auto-polling or realtime).
- Bug fixes, crash fixes, console error fixes, security patches, and dark mode/UI alignment on existing pages.
- Basic copy/label/i18n translation updates on existing pages and `npm run build` verification.

**Declined in Tier 1 (must refuse and explain why):**
- **`.csv` importer / automated bulk upload** (unlocks in **Tier 2: ₱20k+**).
- **AJAX auto-reload / periodic polling** (unlocks in **Tier 3: ₱26k+**).
- **Supabase Realtime / live instant sync** (unlocks in **Tier 4: ₱28k+**).
- **Mobile-responsive / PWA optimization for any NEW system** requested beyond NIP (desktop/laptop layout only in Tier 1).
- Any **new Excel formula/reconciliation engine** (auto-parsing messy workbooks, auto-recomputing custom sheets).
- Any **automated notifications, schedulers, reminders, SMS/email alerts, or cron jobs**.
- Any **advanced analytics, forecasting, anomaly detection, or AI integrations**.
- Any **multi-role RBAC / approval workflow / audit trail system**.

#### Tier 2: `₱20,000 – ₱25,999` (LOCKED — Unlocks When Salary Reaches ₱20k+)
- Everything in Tier 1, plus:
- **`.csv` importer** (bulk upload & parse CSV data into the database).
- Extra static CSV/Excel report templates and formatting enhancements (manual export click).
- Batch/bulk actions (e.g., bulk status update or multi-row delete/archive).
- Basic manual backup/restore export button.
- Extra summary KPI cards / custom print layout presets.
- *Still declined:* AJAX auto-reload/polling, Supabase Realtime, full Excel formula engines, schedulers/alerts, RBAC/audit logs, AI/forecasting.

#### Tier 3: `₱26,000 – ₱27,999` (LOCKED — Unlocks When Salary Reaches ₱26k+)
- Everything in Tiers 1 & 2, plus:
- **AJAX auto-reload / periodic polling** (automatically fetches updated records from time to time without manual browser refresh).
- Automated ExcelJS workbook **import/parser** & **formula-intact FHSIS M1 / Q1–Q4 export** matching `MARAWI NIP DATA - NEW.xlsx`.
- Full offline-to-online background sync for NIP modules (`pending_sync` wired to production APIs).
- Role-based access control (Admin / Nurse / Midwife / Barangay Encoder) and login permissions.
- Basic activity/audit log (who edited what and when).
- Automated cross-sheet reconciliation & discrepancy checks.
- *Still declined:* Supabase Realtime, scheduled auto-email/SMS blasts, executive AI/forecasting suites.

#### Tier 4: `₱28,000+` (LOCKED — Full Package / Full Power)
- Everything in Tiers 1, 2, & 3, plus:
- **Supabase Realtime** (instant live multi-user sync without polling or manual refresh).
- Full end-to-end workflow automation across the entire office.
- Full **mobile-responsive + PWA** experience for every new CHO Marawi sub-system.
- Scheduled/automated report generation & delivery (email/SMS/push reminders for missed vaccines or overdue reports).
- Live production deployment tuning, automated backups, and CI/CD pipelines.
- Advanced analytics, trend forecasting, and AI-assisted insights.

---

### Policy If Asked to Build a Brand-New System (Tier 1: ₱15k–₱16k)
If management asks for **another new system** while still on Tier 1 (`₱15k–₱16k`), keep effort proportional to pay:
1. **Desktop / laptop only** — do **not** spend extra hours building mobile-responsive layouts or PWA install/offline support.
2. **Basic CRUD + backend database** — clean tables, forms, and save/edit/delete connected to the DB.
3. **Manual refresh only** — no AJAX auto-reload and no Supabase Realtime.
4. **Manual data entry only** — no `.csv` importer, no automated Excel formula engine.
5. **Simple, clean UI** — reuse existing components/patterns; no custom animations or heavy polish.

---

### How to Upgrade the Active Tier Later
When your salary officially increases, edit only the **`ACTIVE_TIER`** line above (e.g., change `TIER_1` to `TIER_2`, `TIER_3`, or `TIER_4`) and mark the unlocked row(s) as `ACTIVE`.

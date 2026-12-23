<?php
/**
 * CHO MARAWI PORTAL - NIP QUARTERLY BARANGAY TALLY & REPORTS
 * Location: frontend/pages/NIP/quarterly/index.php
 */

declare(strict_types=1);

require dirname(dirname(dirname(dirname(__DIR__)))) . '/backend/bootstrap.php';

$pageTitle = 'Quarterly Reports | City Health Office - Marawi City';

require BASE_PATH . '/frontend/layouts/head.php';
require BASE_PATH . '/frontend/layouts/sidebar.php';
?>

<div id="cho-nip-quarterly-main-container" class="px-3.5 pt-3.5 pb-[calc(9.75rem+env(safe-area-inset-bottom,0px))] sm:p-4 sm:pb-6 sm:ml-72 transition-[margin] duration-200 space-y-4 sm:space-y-6">

    <!-- TOP HEADER -->
    <div id="cho-nip-quarterly-header" class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2.5 sm:gap-2">
        <div id="cho-nip-quarterly-header-title-wrap">
            <h1 id="cho-nip-quarterly-title" data-i18n="nip.quarterly.title" class="text-[21px] leading-tight sm:text-3xl font-black font-heading tracking-tight text-[#0b2a5b] dark:text-sky-300 sm:text-cho-blue-900">
                Quarterly Barangay Tally &amp; Reports
            </h1>
            <p id="cho-nip-quarterly-subtitle" data-i18n="nip.quarterly.subtitle" class="text-[11.5px] sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                Monthly tallies &amp; auto-calculated NIP reports.
            </p>
        </div>
        <div id="cho-nip-quarterly-header-actions" class="flex flex-wrap items-center gap-2">
            <button type="button"
                    id="cho-nip-q-btn-encode"
                    data-cho-drawer-target="drawer-nip-tally-encode"
                    aria-controls="drawer-nip-tally-encode"
                    class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-white bg-[#0c2854] hover:bg-[#091e40] sm:bg-cho-blue-900 sm:hover:bg-cho-blue-950 active:bg-cho-blue-950 focus:ring-4 focus:ring-cho-blue-300/40 rounded-full sm:rounded-xl shadow-xs transition-colors cursor-pointer cho-pressable">
                <svg id="cho-nip-q-btn-encode-icon" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                </svg>
                <span id="cho-nip-q-btn-encode-label" data-i18n="nip.quarterly.encodeMonthlyTally">Encode Monthly Tally</span>
            </button>
        </div>
    </div>

    <!-- COMPACT SUMMARY STATS -->
    <div id="cho-nip-q-stats-grid" class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">

        <!-- Card 1: Active Month / Barangays -->
        <div id="cho-nip-q-stat-card1" class="cho-kpi-card cho-kpi-blue group relative overflow-hidden rounded-[18px] sm:rounded-none p-3.5 sm:p-5 bg-[#005bf8] text-white shadow-xs cursor-default">
            <img id="cho-nip-q-stat-card1-img" loading="lazy" decoding="async" src="<?= asset('images/nip/nip1.webp') ?>" alt="Active Month"
                 class="absolute inset-0 w-full h-full object-cover object-center opacity-25 sm:opacity-45 mix-blend-luminosity sm:mix-blend-overlay pointer-events-none" />
            <div id="cho-nip-q-stat-card1-body" class="relative z-10">
                <div id="cho-nip-q-stat-card1-top" class="flex items-center justify-between">
                    <span id="cho-nip-q-stat-card1-label" data-i18n="nip.quarterly.activeMonth" class="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white/95 sm:text-white/90 truncate">Active Month</span>
                    <span id="cho-nip-q-stat-card1-num" class="hidden sm:inline text-xs font-black tracking-widest text-white/60">01</span>
                </div>
                <div id="cho-nip-q-stat-brgys-val" class="font-money text-[21px] leading-tight sm:text-3xl font-black text-white tracking-tight mt-2 sm:mt-1 uppercase truncate">JANUARY</div>
                <div id="cho-nip-q-stat-card1-divider" class="w-full border-t border-white/25 sm:border-white/20 my-2 sm:my-2.5"></div>
                <div id="cho-nip-q-stat-card1-bottom" class="flex items-center justify-between text-xs text-white/90">
                    <span id="cho-nip-q-stat-card1-sub" class="text-[10.5px] sm:text-[11px] font-medium text-white/90 sm:text-white/80 truncate">74 Barangays &bull; 8 Catchments</span>
                    <span id="cho-nip-q-stat-card1-badge" class="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-white">✓ Monthly Fetch</span>
                </div>
            </div>
        </div>

        <!-- Card 2: Active Catchment Scope -->
        <div id="cho-nip-q-stat-card2" class="cho-kpi-card cho-kpi-orange group relative overflow-hidden rounded-[18px] sm:rounded-none p-3.5 sm:p-5 bg-[#e66a00] text-white shadow-xs cursor-default">
            <img id="cho-nip-q-stat-card2-img" loading="lazy" decoding="async" src="<?= asset('images/nip/nip2.webp') ?>" alt="Active Catchment"
                 class="absolute inset-0 w-full h-full object-cover object-center opacity-25 sm:opacity-45 mix-blend-luminosity sm:mix-blend-overlay pointer-events-none" />
            <div id="cho-nip-q-stat-card2-body" class="relative z-10">
                <div id="cho-nip-q-stat-card2-top" class="flex items-center justify-between">
                    <span id="cho-nip-q-stat-card2-label" data-i18n="nip.quarterly.catchmentScope" class="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white/95 sm:text-white/90 truncate">Catchment Scope</span>
                    <span id="cho-nip-q-stat-card2-num" class="hidden sm:inline text-xs font-black tracking-widest text-white/60">02</span>
                </div>
                <div id="cho-nip-q-stat-catchment-val" class="font-money text-[21px] leading-tight sm:text-3xl font-black text-white tracking-tight mt-2 sm:mt-1 truncate">All (8 CHO)</div>
                <div id="cho-nip-q-stat-card2-divider" class="w-full border-t border-white/25 sm:border-white/20 my-2 sm:my-2.5"></div>
                <div id="cho-nip-q-stat-card2-bottom" class="flex items-center justify-between text-xs text-white/90">
                    <span id="cho-nip-q-stat-card2-sub" class="text-[10.5px] sm:text-[11px] font-medium text-white/90 sm:text-white/80 truncate">Target: -</span>
                    <span id="cho-nip-q-stat-card2-badge" class="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-white">📍 Catchment Filter</span>
                </div>
            </div>
        </div>

        <!-- Card 3: All Ages Local Pop (Populated on Row Hover) -->
        <div id="cho-nip-q-stat-card3" class="cho-kpi-card cho-kpi-green group relative overflow-hidden rounded-[18px] sm:rounded-none p-3.5 sm:p-5 bg-[#007a64] text-white shadow-xs cursor-default">
            <img id="cho-nip-q-stat-card3-img" loading="lazy" decoding="async" src="<?= asset('images/nip/nip3.webp') ?>" alt="All Ages Local Pop"
                 class="absolute inset-0 w-full h-full object-cover object-center opacity-25 sm:opacity-45 mix-blend-luminosity sm:mix-blend-overlay pointer-events-none" />
            <div id="cho-nip-q-stat-card3-body" class="relative z-10">
                <div id="cho-nip-q-stat-card3-top" class="flex items-center justify-between">
                    <span id="cho-nip-q-stat-card3-label" data-i18n="nip.quarterly.allAgesLocalPop" class="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white/95 sm:text-white/90 truncate">All Ages Local Pop</span>
                    <span id="cho-nip-q-stat-card3-num" class="hidden sm:inline text-xs font-black tracking-widest text-white/60">03</span>
                </div>
                <div id="cho-nip-q-stat-fic-val" class="font-money text-[24px] leading-none sm:text-4xl font-black text-white tracking-tight mt-2 sm:mt-1">&mdash;</div>
                <div id="cho-nip-q-stat-card3-divider" class="w-full border-t border-white/25 sm:border-white/20 my-2 sm:my-2.5"></div>
                <div id="cho-nip-q-stat-card3-bottom" class="flex items-center justify-between text-xs text-white/90">
                    <span id="cho-nip-q-stat-card3-sub" class="text-[10.5px] sm:text-[11px] font-medium text-white/90 sm:text-white/80 truncate"><span class="sm:hidden">Tap a barangay row</span><span class="hidden sm:inline" data-i18n="nip.common.hoverRow">Hover a barangay row</span></span>
                    <span id="cho-nip-q-stat-card3-badge" class="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-white shrink-0">👥 Local Pop</span>
                </div>
            </div>
        </div>

        <!-- Card 4: Under 1 Local Pop (Populated on Row Hover) -->
        <div id="cho-nip-q-stat-card4" class="cho-kpi-card cho-kpi-crimson group relative overflow-hidden rounded-[18px] sm:rounded-none p-3.5 sm:p-5 bg-[#c00030] text-white shadow-xs cursor-default">
            <img id="cho-nip-q-stat-card4-img" loading="lazy" decoding="async" src="<?= asset('images/nip/nip4.webp') ?>" alt="Under 1 Local Pop"
                 class="absolute inset-0 w-full h-full object-cover object-center opacity-25 sm:opacity-45 mix-blend-luminosity sm:mix-blend-overlay pointer-events-none" />
            <div id="cho-nip-q-stat-card4-body" class="relative z-10">
                <div id="cho-nip-q-stat-card4-top" class="flex items-center justify-between">
                    <span id="cho-nip-q-stat-card4-label" data-i18n="nip.quarterly.under1LocalPop" class="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white/95 sm:text-white/90 truncate">Under 1 Local Pop</span>
                    <span id="cho-nip-q-stat-card4-num" class="hidden sm:inline text-xs font-black tracking-widest text-white/60">04</span>
                </div>
                <div id="cho-nip-q-stat-cov-val" class="font-money text-[24px] leading-none sm:text-4xl font-black text-white tracking-tight mt-2 sm:mt-1">&mdash;</div>
                <div id="cho-nip-q-stat-card4-divider" class="w-full border-t border-white/25 sm:border-white/20 my-2 sm:my-2.5"></div>
                <div id="cho-nip-q-stat-card4-bottom" class="flex items-center justify-between text-xs text-white/90">
                    <span id="cho-nip-q-stat-card4-sub" class="text-[10.5px] sm:text-[11px] font-medium text-white/90 sm:text-white/80 truncate"><span class="sm:hidden">Tap a barangay row</span><span class="hidden sm:inline" data-i18n="nip.common.hoverRow">Hover a barangay row</span></span>
                    <span id="cho-nip-q-stat-card4-badge" class="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-white shrink-0">👶 Under 1</span>
                </div>
            </div>
        </div>

    </div>

    <!-- YEAR & VIEW SWITCHER -->
    <div id="cho-nip-q-switcher-bar" class="bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 sm:border-slate-200/90 rounded-2xl sm:rounded-xl p-3 sm:p-3.5 shadow-[0_4px_14px_rgba(11,42,91,0.06)] sm:shadow-xs flex flex-col xl:flex-row xl:items-center xl:justify-between gap-2.5 sm:gap-3">
        <!-- Year Selector (Quarter pills removed from header — Monthly & Year drive default view) -->
        <div id="cho-nip-q-year-wrap" class="flex flex-wrap items-center gap-2">
            <label for="cho-nip-q-year-filter" data-i18n="nip.quarterly.yearLabel" class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Year:</label>
            <select id="cho-nip-q-year-filter"
                    aria-label="Report Year"
                    class="bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs font-bold rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 px-3 py-1.5 cursor-pointer">
                <?php
                $curY = (int) date('Y');
                for ($y = 2024; $y <= 2028; $y++):
                ?>
                    <option value="<?= $y ?>" <?= $y === $curY ? 'selected' : '' ?>>Year: <?= $y ?></option>
                <?php endfor; ?>
            </select>
        </div>

        <!-- View Mode Tabs -->
        <div id="cho-nip-q-view-tabs" class="flex flex-nowrap sm:flex-wrap items-center gap-1.5 overflow-x-auto cho-no-scrollbar pb-0.5 sm:pb-0">
            <button type="button" id="cho-nip-q-btn-tab-monthly" data-nip-tab-btn="monthly" data-i18n="nip.quarterly.tabMonthly" class="px-3.5 py-2 text-xs font-bold rounded-lg bg-emerald-600 text-white shadow-xs transition-colors duration-150 cho-pressable cursor-pointer whitespace-nowrap">1. Monthly Tally Input</button>
            <button type="button" id="cho-nip-q-btn-tab-top" data-nip-tab-btn="top" data-i18n="nip.quarterly.tabTop" class="px-3.5 py-2 text-xs font-semibold rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-150 cho-pressable cursor-pointer whitespace-nowrap">2. Quarterly TOP</button>
            <button type="button" id="cho-nip-q-btn-tab-annual" data-nip-tab-btn="annual" data-i18n="nip.quarterly.tabAnnual" class="px-3.5 py-2 text-xs font-semibold rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-150 cho-pressable cursor-pointer whitespace-nowrap">3. Annual (Jan&ndash;Dec)</button>
            <button type="button" id="cho-nip-q-btn-tab-hl" data-nip-tab-btn="hl" data-i18n="nip.quarterly.tabHl" class="px-3.5 py-2 text-xs font-semibold rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-150 cho-pressable cursor-pointer whitespace-nowrap">4. High&ndash;Low Ranking</button>
        </div>
    </div>

    <!-- TABLE CARD -->
    <div id="cho-nip-quarterly-table-card" class="relative bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 sm:border-slate-200/90 rounded-2xl sm:rounded-xl shadow-[0_6px_20px_rgba(11,42,91,0.06)] sm:shadow-xs overflow-visible">

        <!-- Toolbar: Search + Month + Catchment + Mobile Sort -->
        <div id="cho-nip-q-toolbar" class="p-3.5 sm:p-4 rounded-t-2xl sm:rounded-t-xl border-b border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col xl:flex-row xl:items-center gap-2.5 sm:gap-3">
            <div id="cho-nip-q-search-wrap" class="relative flex-1 min-w-0">
                <label id="cho-nip-q-search-label" for="cho-nip-q-search" class="sr-only">Search Barangay or Indicator</label>
                <div id="cho-nip-q-search-icon-wrap" class="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none">
                    <svg id="cho-nip-q-search-icon" class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>
                    </svg>
                </div>
                <input type="text"
                       id="cho-nip-q-search"
                       data-i18n-placeholder="nip.quarterly.searchPlaceholder"
                       class="block w-full ps-10 pe-9 py-2.5 text-sm text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl sm:rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 placeholder-slate-400"
                       placeholder="Search barangay name, catchment, or antigen indicator..." />
                <button type="button"
                        id="cho-nip-q-search-clear"
                        data-i18n-title="nip.common.clearSearch"
                        class="hidden absolute inset-y-0 end-0 flex items-center pe-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                        title="Clear search">
                    <svg id="cho-nip-q-search-clear-icon" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>

            <div id="cho-nip-q-filters-wrap" class="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-2 shrink-0">
                <select id="cho-nip-q-month-filter"
                        class="bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-medium rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 px-3 py-2.5 cursor-pointer">
                </select>
                <select id="cho-nip-q-catchment-filter"
                        class="bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-medium rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 px-3 py-2.5 cursor-pointer">
                </select>
                <button type="button"
                        id="cho-nip-q-mobile-sort-btn"
                        data-mobile-sheet-trigger="cho-nip-q-mobile-sort-sheet"
                        aria-controls="cho-nip-q-mobile-sort-sheet"
                        aria-expanded="false"
                        class="col-span-2 sm:hidden inline-flex items-center justify-between gap-2 min-h-[42px] bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-cho-blue-50 dark:hover:bg-slate-700 text-xs font-semibold rounded-xl px-3 py-2 transition-colors cursor-pointer cho-pressable">
                    <span class="inline-flex items-center gap-2 min-w-0">
                        <svg class="w-4 h-4 text-slate-500 dark:text-slate-300 shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
                            <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M10 14H2m6-4H2m4-4H2m10 12H2m17 2V4m0 16l3-3m-3 3l-3-3m3-13l3 3m-3-3l-3 3"/>
                        </svg>
                        <span class="text-slate-500 dark:text-slate-400 font-medium">Sort:</span>
                        <span id="cho-nip-q-mobile-sort-label" class="font-bold text-slate-800 dark:text-slate-100 truncate">Default Order (#)</span>
                    </span>
                    <svg class="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m19 9-7 7-7-7"/></svg>
                </button>
            </div>
        </div>

        <!-- Desktop Infinite Scroll Table (>= 640px) -->
        <div id="cho-nip-quarterly-desktop-table" class="hidden sm:block">
            <div id="cho-nip-quarterly-scroll-container" class="relative overflow-x-auto overflow-y-auto max-h-[58dvh] sm:max-h-[62dvh] bg-white dark:bg-slate-900">
                <table id="cho-nip-quarterly-table" class="w-full text-sm text-center text-slate-600 dark:text-slate-300">
                    <thead id="cho-nip-quarterly-thead" class="text-xs text-white uppercase bg-cho-blue-900 sticky top-0 z-10 border-b border-cho-blue-800"></thead>
                    <tbody id="cho-nip-quarterly-tbody"></tbody>
                </table>
                <div id="cho-nip-quarterly-scroll-sentinel" class="h-4"></div>
            </div>
        </div>

        <!-- Mobile Clinical Coverage Ledger (< 640px) -->
        <div id="cho-nip-quarterly-mobile-wrap" class="sm:hidden bg-white dark:bg-slate-900">
            <div id="cho-nip-quarterly-mobile-list" class="max-h-[62dvh] overflow-y-auto overscroll-contain">
                <div id="cho-nip-quarterly-mobile-rows" class="divide-y divide-slate-200/80 dark:divide-slate-800"></div>
                <div id="cho-nip-quarterly-mobile-sentinel" class="h-4 w-full"></div>
            </div>
        </div>

        <!-- Table Footer -->
        <div id="cho-nip-q-table-footer" class="px-4 pr-16 sm:pr-4 py-3 rounded-b-2xl sm:rounded-b-xl bg-slate-50 dark:bg-slate-900/90 border-t border-slate-200/90 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span id="cho-nip-q-source-label">Source: MySQL / Mock Quarterly Tallies (MARAWI NIP DATA - UPGRADED)</span>
            <span id="cho-nip-q-count-status" class="font-semibold text-slate-700 dark:text-slate-200">Showing 0 records</span>
        </div>
    </div>

</div>

<!-- RIGHT DRAWER: VIEW BARANGAY ANTIGEN TALLY DETAILS (#drawer-nip-tally-view) -->
<div id="drawer-nip-tally-view"
     data-cho-nip-drawer
     class="fixed top-0 right-0 z-50 h-dvh p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 overflow-y-auto transition-transform translate-x-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-l border-slate-200 dark:border-slate-800 rounded-l-2xl w-full sm:w-[540px] md:w-[600px] max-w-full shadow-2xl flex flex-col justify-between"
     tabindex="-1"
     aria-labelledby="drawer-nip-tally-view-label"
     aria-hidden="true">

    <div id="nip-tally-view-body" class="space-y-4">
        <div id="nip-tally-view-header" class="pb-3 border-b border-slate-200 dark:border-slate-800 space-y-2.5">
            <div class="flex items-center justify-between gap-3">
                <h5 id="drawer-nip-tally-view-label" class="text-lg sm:text-xl font-black text-slate-900 dark:text-white truncate">
                    Barangay Name
                </h5>
                <button type="button"
                        id="nip-tally-view-close-btn"
                        data-cho-drawer-hide="drawer-nip-tally-view"
                        aria-controls="drawer-nip-tally-view"
                        class="text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-sm w-8 h-8 inline-flex items-center justify-center transition-colors cursor-pointer shrink-0">
                    <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                    </svg>
                    <span class="sr-only">Close drawer</span>
                </button>
            </div>
            <!-- Left / Right Non-Wrapping Metadata Bar -->
            <div id="nip-tally-view-meta-bar" class="flex items-center justify-between gap-2 flex-nowrap text-xs">
                <div class="inline-flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap shrink-0">
                    <svg class="w-3.5 h-3.5 text-cho-blue-800 dark:text-sky-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                    <span id="nip-tally-view-period">JANUARY 2026</span>
                </div>
                <div class="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
                    <span id="nip-tally-view-quarter" class="hidden inline-flex items-center px-2 py-0.5 text-[11px] font-extrabold uppercase rounded-full bg-cho-blue-900 text-white whitespace-nowrap">
                    </span>
                    <span id="nip-tally-view-catchment" class="inline-flex items-center px-2 py-0.5 text-[11px] font-bold uppercase rounded-full bg-sky-100 dark:bg-sky-900/50 text-sky-800 dark:text-sky-300 whitespace-nowrap">
                        CHO A
                    </span>
                </div>
            </div>
        </div>

        <!-- Antigen Summary Carousel (Flowbite-style overlapping, draggable & wheel-scrollable, no visible scrollbar) -->
        <div id="nip-tally-view-stats" class="space-y-2">
            <div class="flex items-center justify-between gap-2 text-[11px]">
                <span class="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Antigen Breakdown</span>
                <div class="inline-flex items-center gap-2">
                    <span id="nip-tally-view-carousel-meta" class="font-semibold text-slate-500 dark:text-slate-400">0 antigens</span>
                    <span class="hidden sm:inline-flex items-center gap-1 text-[10px] font-medium text-slate-400">
                        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7l-5 5 5 5m8-10l5 5-5 5"/>
                        </svg>
                        Drag / Scroll
                    </span>
                </div>
            </div>

            <div id="nip-tally-view-carousel" class="relative group" data-carousel="static" aria-roledescription="carousel" aria-label="Antigen totals carousel">
                <!-- Carousel Track (hidden scrollbar, mouse drag + wheel scroll) -->
                <div id="nip-tally-view-carousel-track"
                     class="cho-no-scrollbar flex items-stretch gap-3 overflow-x-auto snap-x snap-mandatory py-1.5 px-1 cursor-grab active:cursor-grabbing select-none">
                </div>

                <!-- Flowbite Slider Controls -->
                <button type="button"
                        id="nip-tally-view-carousel-prev"
                        aria-label="Previous antigen slide"
                        class="absolute top-1/2 -translate-y-1/2 start-1 z-30 flex items-center justify-center w-8 h-8 rounded-full bg-white/85 dark:bg-slate-800/90 hover:bg-white dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-md border border-slate-200/80 dark:border-slate-700 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer disabled:opacity-0 disabled:pointer-events-none">
                    <svg class="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 1 1 5l4 4"/>
                    </svg>
                </button>
                <button type="button"
                        id="nip-tally-view-carousel-next"
                        aria-label="Next antigen slide"
                        class="absolute top-1/2 -translate-y-1/2 end-1 z-30 flex items-center justify-center w-8 h-8 rounded-full bg-white/85 dark:bg-slate-800/90 hover:bg-white dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-md border border-slate-200/80 dark:border-slate-700 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer disabled:opacity-0 disabled:pointer-events-none">
                    <svg class="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 9 4-4-4-4"/>
                    </svg>
                </button>
            </div>
        </div>

        <!-- Clickable Toggle: Compare with Local Population -->
        <div id="nip-tally-view-compare-wrap" class="space-y-2.5">
            <div class="flex items-center justify-between gap-2">
                <button type="button"
                        id="nip-tally-view-compare-btn"
                        aria-expanded="false"
                        aria-controls="nip-tally-view-compare-panel"
                        class="inline-flex items-center gap-1.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300 hover:text-indigo-900 dark:hover:text-indigo-200 hover:underline underline-offset-4 cursor-pointer transition-colors">
                    <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0-4-4m4 4-4 4m0 6H4m0 0 4 4m-4-4 4-4"/>
                    </svg>
                    <span id="nip-tally-view-compare-btn-text">Compare with Local Population</span>
                </button>
                <span id="nip-tally-view-compare-badge" class="hidden text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-800 dark:text-indigo-300 whitespace-nowrap">
                    Local Pop Basis
                </span>
            </div>

            <!-- Collapsible Local Population Comparison Strip (Unique Colors, Same Card Design & Watermark SVGs) -->
            <div id="nip-tally-view-compare-panel" class="hidden space-y-2.5">
                <div id="nip-tally-view-compare-stats" class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <div class="relative overflow-hidden p-3 rounded-xl bg-indigo-600 border border-indigo-700 text-white shadow-xs">
                        <svg class="absolute -right-1.5 -bottom-1.5 w-12 h-12 text-[#e5e5e0]/35 pointer-events-none transform -rotate-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M15.5 2a1.5 1.5 0 1 0 0 3h1.379l-3.09 3.09a6.5 6.5 0 1 0 2.121 2.121L19 7.121V8.5a1.5 1.5 0 0 0 3 0V3.5A1.5 1.5 0 0 0 20.5 2h-5ZM10.5 18a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Z"/>
                        </svg>
                        <div class="relative z-10">
                            <div class="text-[10px] font-bold uppercase tracking-wider text-indigo-100">Local Male</div>
                            <div id="nip-tally-cmp-male" class="font-money text-lg font-black text-white mt-0.5">&mdash;</div>
                        </div>
                    </div>
                    <div class="relative overflow-hidden p-3 rounded-xl bg-fuchsia-600 border border-fuchsia-700 text-white shadow-xs">
                        <svg class="absolute -right-1.5 -bottom-1.5 w-12 h-12 text-[#e5e5e0]/35 pointer-events-none transform -rotate-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 2a6.5 6.5 0 0 0-1.5 12.826V17H9a1.5 1.5 0 0 0 0 3h1.5v1.5a1.5 1.5 0 0 0 3 0V20H15a1.5 1.5 0 0 0 0-3h-1.5v-2.174A6.5 6.5 0 0 0 12 2Zm0 3a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z"/>
                        </svg>
                        <div class="relative z-10">
                            <div class="text-[10px] font-bold uppercase tracking-wider text-fuchsia-100">Local Female</div>
                            <div id="nip-tally-cmp-female" class="font-money text-lg font-black text-white mt-0.5">&mdash;</div>
                        </div>
                    </div>
                    <div class="relative overflow-hidden p-3 rounded-xl bg-teal-700 border border-teal-800 text-white shadow-xs">
                        <svg class="absolute -right-1.5 -bottom-1.5 w-12 h-12 text-[#e5e5e0]/35 pointer-events-none transform -rotate-6" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                            <path d="M13 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM18 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM14 15a4 4 0 0 0-8 0v3h8v-3ZM6 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM16 18v-3a5.972 5.972 0 0 0-.75-2.906A3.005 3.005 0 0 1 19 15v3h-3ZM4.75 12.094A5.973 5.973 0 0 0 4 15v3H1v-3a3 3 0 0 1 3.75-2.906Z"/>
                        </svg>
                        <div class="relative z-10">
                            <div class="text-[10px] font-bold uppercase tracking-wider text-teal-100">All Ages Pop</div>
                            <div id="nip-tally-cmp-all" class="font-money text-lg font-black text-white mt-0.5">&mdash;</div>
                        </div>
                    </div>
                    <div class="relative overflow-hidden p-3 rounded-xl bg-amber-600 border border-amber-700 text-white shadow-xs">
                        <svg class="absolute -right-1.5 -bottom-1.5 w-12 h-12 text-[#e5e5e0]/35 pointer-events-none transform -rotate-6" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                            <path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm0-3a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-3a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" clip-rule="evenodd"/>
                        </svg>
                        <div class="relative z-10">
                            <div class="text-[10px] font-bold uppercase tracking-wider text-amber-100">Annual / Q Tgt</div>
                            <div id="nip-tally-cmp-target" class="font-money text-lg font-black text-white mt-0.5">&mdash;</div>
                        </div>
                    </div>
                </div>
                <div id="nip-tally-view-compare-summary" class="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800/80 space-y-2">
                    <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-indigo-900 dark:text-indigo-200">
                        <span>FIC Progress vs Local Population</span>
                        <span id="nip-tally-cmp-delta" class="font-money font-extrabold text-indigo-950 dark:text-white">&mdash;</span>
                    </div>
                    <div class="w-full h-2.5 bg-indigo-100 dark:bg-indigo-900/60 rounded-full overflow-hidden border border-indigo-200/80 dark:border-indigo-800">
                        <div id="nip-tally-cmp-progress-bar" class="h-full w-full bg-indigo-600 rounded-full cho-progress-fill" style="transform: scaleX(0)"></div>
                    </div>
                    <div class="flex items-center justify-between text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
                        <span id="nip-tally-cmp-pct">0.0% FIC of local population</span>
                        <span id="nip-tally-cmp-remaining">&mdash; pending</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Antigen Breakdown Table -->
        <div id="nip-tally-view-table-wrap" class="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
            <div class="px-3.5 py-2 bg-cho-blue-900 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-between">
                <span>Antigen Breakdown</span>
                <span id="nip-tally-view-antigen-count" class="text-sky-200 font-semibold">0 antigens</span>
            </div>
            <div class="overflow-x-auto max-h-[50dvh] sm:max-h-[52dvh] overflow-y-auto bg-white dark:bg-slate-900">
                <table class="w-full text-xs text-center border-collapse">
                    <thead class="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 uppercase text-[10px] font-bold sticky top-0 border-b border-slate-200 dark:border-slate-700">
                        <tr>
                            <th class="px-3 py-2 text-left">Antigen</th>
                            <th class="px-2 py-2">Male</th>
                            <th class="px-2 py-2">Female</th>
                            <th class="px-2 py-2">Total</th>
                            <th class="px-2 py-2">Cov. %</th>
                        </tr>
                    </thead>
                    <tbody id="nip-tally-view-tbody" class="divide-y divide-slate-100 dark:divide-slate-800"></tbody>
                </table>
            </div>
        </div>

        <button type="button"
                id="nip-tally-view-encode-btn"
                class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-cho-blue-900 hover:bg-cho-blue-950 rounded-xl shadow-xs transition-colors duration-150 cho-pressable cursor-pointer">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
            </svg>
            <span>Edit / Encode Tallies</span>
        </button>
    </div>

    <div id="nip-tally-view-footer" class="border-t border-slate-200 dark:border-slate-800 pt-3 text-[11px] text-slate-400 text-center">
        City Health Office Marawi &bull; NIP Quarterly Tally Viewer
    </div>
</div>

<!-- RIGHT DRAWER: ENCODE MONTHLY BARANGAY TALLY (#drawer-nip-tally-encode) -->
<div id="drawer-nip-tally-encode"
     data-cho-nip-drawer
     class="fixed top-0 right-0 z-50 h-dvh p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 overflow-y-auto transition-transform duration-[240ms] ease-[var(--cho-ease-drawer)] translate-x-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-l border-slate-200 dark:border-slate-800 rounded-l-2xl w-full sm:w-[600px] md:w-[680px] lg:w-[740px] max-w-full shadow-2xl flex flex-col justify-between"
     tabindex="-1"
     aria-labelledby="drawer-nip-tally-label"
     aria-hidden="true">

    <div id="nip-tally-drawer-body" class="space-y-4">
        <div id="nip-tally-drawer-header" class="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <h5 id="drawer-nip-tally-label" class="inline-flex items-center gap-2 text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                <svg id="nip-tally-drawer-title-icon" class="w-5 h-5 text-cho-blue-900 dark:text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                </svg>
                <span id="nip-tally-drawer-title-text" data-i18n="nip.tallyDrawer.title">Encode Monthly Barangay Tally</span>
            </h5>
            <div id="nip-tally-drawer-header-actions" class="inline-flex items-center gap-1.5">
                <button type="button"
                        id="nip-tally-drawer-expand-btn"
                        aria-label="Toggle drawer width"
                        title="Expand / Collapse drawer width"
                        class="hidden sm:inline-flex items-center justify-center text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-sm w-8 h-8 transition-colors cursor-pointer">
                    <svg id="nip-tally-drawer-expand-icon" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/>
                    </svg>
                </button>
                <button type="button"
                        id="nip-tally-drawer-close-btn"
                        data-cho-drawer-hide="drawer-nip-tally-encode"
                        aria-controls="drawer-nip-tally-encode"
                        class="text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-sm w-8 h-8 inline-flex items-center justify-center transition-colors cursor-pointer">
                    <svg id="nip-tally-drawer-close-icon" class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                    </svg>
                    <span id="nip-tally-drawer-close-sr" class="sr-only">Close drawer</span>
                </button>
            </div>
        </div>

        <p id="nip-tally-drawer-subtitle" data-i18n="nip.tallyDrawer.subtitle" class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Input Male &amp; Female counts; Total, Coverage %, TOP, FHSIS M1, and H-L recalculate automatically.
        </p>

        <form id="nip-drawer-tally-form" class="space-y-4">
            <div id="nip-tally-period-grid" class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <!-- Year Selector -->
                <div id="nip-tally-year-wrap">
                    <label id="nip-tally-year-label" for="nip-tally-year-select" data-i18n="nip.tallyDrawer.year" class="block mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">Year</label>
                    <select id="nip-tally-year-select"
                            class="bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
                        <?php for ($y = 2024; $y <= 2028; $y++): ?>
                            <option value="<?= $y ?>" <?= $y === (int) date('Y') ? 'selected' : '' ?>><?= $y ?></option>
                        <?php endfor; ?>
                    </select>
                </div>

                <!-- Optional Quarter Assignment (Radio Chips — Default None) -->
                <div id="nip-tally-quarter-wrap" class="relative sm:col-span-3 order-last">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <span id="nip-tally-quarter-label" class="text-xs font-semibold text-slate-700 dark:text-slate-200"><span data-i18n="nip.tallyDrawer.assignQuarter">Assign to Quarter</span> <span data-i18n="nip.tallyDrawer.optional" class="text-slate-400 font-normal">(Optional)</span></span>
                        <span id="nip-tally-quarter-selected-hint" data-i18n="nip.tallyDrawer.noneMonthly" class="text-[10px] font-bold uppercase tracking-wider text-slate-400">None (Monthly Only)</span>
                    </div>
                    <input type="hidden" id="nip-tally-quarter-select" value="" />
                    <div id="nip-tally-quarter-input-wrap" class="grid grid-cols-5 gap-1.5" role="radiogroup" aria-label="Optional Quarter assignment">
                        <label class="flex items-center justify-center px-2 py-1.5 text-xs font-bold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 has-[:checked]:bg-cho-blue-900 has-[:checked]:text-white has-[:checked]:border-cho-blue-900 cursor-pointer transition-colors">
                            <input type="radio" name="nip_tally_quarter_radio" value="" checked class="sr-only" />
                            <span>None</span>
                        </label>
                        <label class="flex items-center justify-center px-2 py-1.5 text-xs font-bold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 has-[:checked]:bg-cho-blue-900 has-[:checked]:text-white has-[:checked]:border-cho-blue-900 cursor-pointer transition-colors">
                            <input type="radio" name="nip_tally_quarter_radio" value="Q1" class="sr-only" />
                            <span>Q1</span>
                        </label>
                        <label class="flex items-center justify-center px-2 py-1.5 text-xs font-bold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 has-[:checked]:bg-cho-blue-900 has-[:checked]:text-white has-[:checked]:border-cho-blue-900 cursor-pointer transition-colors">
                            <input type="radio" name="nip_tally_quarter_radio" value="Q2" class="sr-only" />
                            <span>Q2</span>
                        </label>
                        <label class="flex items-center justify-center px-2 py-1.5 text-xs font-bold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 has-[:checked]:bg-cho-blue-900 has-[:checked]:text-white has-[:checked]:border-cho-blue-900 cursor-pointer transition-colors">
                            <input type="radio" name="nip_tally_quarter_radio" value="Q3" class="sr-only" />
                            <span>Q3</span>
                        </label>
                        <label class="flex items-center justify-center px-2 py-1.5 text-xs font-bold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 has-[:checked]:bg-cho-blue-900 has-[:checked]:text-white has-[:checked]:border-cho-blue-900 cursor-pointer transition-colors">
                            <input type="radio" name="nip_tally_quarter_radio" value="Q4" class="sr-only" />
                            <span>Q4</span>
                        </label>
                    </div>
                </div>

                <!-- Searchable Month Dropdown (mirrors tcl-add-barangay design) -->
                <div id="nip-tally-month-wrap" class="relative">
                    <label id="nip-tally-month-label" for="nip-tally-month-search" data-i18n="nip.tallyDrawer.month" class="block mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">Month</label>
                    <input type="hidden" id="nip-tally-month-select" value="JANUARY" />
                    <div id="nip-tally-month-input-wrap" class="relative">
                        <div id="nip-tally-month-icon-wrap" class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg id="nip-tally-month-icon" class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"/>
                            </svg>
                        </div>
                        <input type="text"
                               id="nip-tally-month-search"
                               autocomplete="off"
                               data-i18n-placeholder="nip.tallyDrawer.searchMonth"
                               placeholder="Search month..."
                               value="JANUARY"
                               required
                               class="bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full ps-9 pe-8 py-2" />
                        <button type="button"
                                id="nip-tally-month-toggle"
                                aria-label="Toggle month list"
                                class="absolute inset-y-0 end-0 flex items-center pe-2.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer">
                            <svg id="nip-tally-month-toggle-icon" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                            </svg>
                        </button>
                    </div>
                    <div id="nip-tally-month-dropdown"
                         class="hidden absolute left-0 right-0 mt-1 z-30 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg max-h-48 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700/80">
                    </div>
                </div>

                <!-- Catchment Filter / Display -->
                <div id="nip-tally-catchment-wrap">
                    <label id="nip-tally-catchment-label" for="nip-tally-catchment-select" data-i18n="nip.tallyDrawer.catchment" class="block mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">Catchment</label>
                    <select id="nip-tally-catchment-select"
                            class="bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
                        <option value="ALL">All (8 CHO)</option>
                    </select>
                </div>
            </div>

            <!-- Searchable Marawi City Barangay with Flowbite Dropdown -->
            <div id="nip-tally-brgy-wrap" class="relative">
                <label id="nip-tally-brgy-label" for="nip-tally-brgy-search" data-i18n="nip.tallyDrawer.barangayLabel" class="block mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">Barangay / Locality (Marawi City)</label>
                <input type="hidden" id="nip-tally-brgy-select" value="" />
                <div id="nip-tally-brgy-input-wrap" class="relative">
                    <div id="nip-tally-brgy-icon-wrap" class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg id="nip-tally-brgy-icon" class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"/>
                        </svg>
                    </div>
                    <input type="text"
                           id="nip-tally-brgy-search"
                           autocomplete="off"
                           data-i18n-placeholder="nip.tallyDrawer.searchBarangays"
                           placeholder="Search Marawi City barangays..."
                           required
                           class="bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full ps-9 pe-8 py-2" />
                    <button type="button"
                            id="nip-tally-brgy-toggle"
                            aria-label="Toggle barangay list"
                            class="absolute inset-y-0 end-0 flex items-center pe-2.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer">
                        <svg id="nip-tally-brgy-toggle-icon" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                        </svg>
                    </button>
                </div>
                <div id="nip-tally-brgy-dropdown"
                     class="hidden absolute left-0 right-0 mt-1 z-30 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg max-h-48 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700/80">
                </div>
            </div>

            <!-- HIDDEN MINI 3-BOX STAT (Revealed automatically once a Barangay is selected) -->
            <div id="nip-tally-brgy-mini-stats" class="hidden grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <!-- Mini Stat 1: Total Local Pop All Ages -->
                <div id="nip-tally-mini-stat-all" class="relative overflow-hidden rounded-xl p-3 bg-[#007a64] text-white shadow-xs">
                    <div id="nip-tally-mini-stat-all-top" class="flex items-center justify-between">
                        <span id="nip-tally-mini-stat-all-label" class="text-[10px] font-bold uppercase tracking-wider text-white/90">All Ages Local Pop</span>
                        <span id="nip-tally-mini-stat-all-num" class="text-[10px] font-black tracking-widest text-white/60">01</span>
                    </div>
                    <div id="nip-tally-mini-stat-all-val" class="font-money text-lg sm:text-xl font-black text-white tracking-tight mt-0.5">&mdash;</div>
                    <div id="nip-tally-mini-stat-all-sub" class="text-[10px] font-medium text-white/85 truncate mt-0.5">&mdash;</div>
                </div>

                <!-- Mini Stat 2: Q Target (from NIP Population q_target) -->
                <div id="nip-tally-mini-stat-u1" class="relative overflow-hidden rounded-xl p-3 bg-[#c00030] text-white shadow-xs">
                    <div id="nip-tally-mini-stat-u1-top" class="flex items-center justify-between">
                        <span id="nip-tally-mini-stat-u1-label" class="text-[10px] font-bold uppercase tracking-wider text-white/90">Q Target</span>
                        <span id="nip-tally-mini-stat-u1-num" class="text-[10px] font-black tracking-widest text-white/60">02</span>
                    </div>
                    <div id="nip-tally-mini-stat-u1-val" class="font-money text-lg sm:text-xl font-black text-white tracking-tight mt-0.5">&mdash;</div>
                    <div id="nip-tally-mini-stat-u1-sub" class="text-[10px] font-medium text-white/85 truncate mt-0.5">&mdash;</div>
                </div>

                <!-- Mini Stat 3: Annual Target (Monthly = Annual / 12) -->
                <div id="nip-tally-mini-stat-unknown" class="relative overflow-hidden rounded-xl p-3 bg-cho-blue-900 text-white shadow-xs">
                    <div id="nip-tally-mini-stat-unknown-top" class="flex items-center justify-between">
                        <span id="nip-tally-mini-stat-unknown-label" class="text-[10px] font-bold uppercase tracking-wider text-white/90">Annual Target</span>
                        <span id="nip-tally-mini-stat-unknown-num" class="text-[10px] font-black tracking-widest text-white/60">03</span>
                    </div>
                    <div id="nip-tally-mini-stat-unknown-val" class="font-money text-lg sm:text-xl font-black text-white tracking-tight mt-0.5">&mdash;</div>
                    <div id="nip-tally-mini-stat-unknown-sub" class="text-[10px] font-medium text-white/80 truncate mt-0.5">Monthly: &mdash;</div>
                </div>
            </div>

            <div id="nip-tally-antigens-header" class="grid grid-cols-12 items-center gap-2 px-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <div id="nip-tally-col-antigen" data-i18n="nip.tallyDrawer.colAntigen" class="col-span-4">Antigen Indicator</div>
                <div id="nip-tally-col-male" data-i18n="nip.tallyDrawer.colMale" class="col-span-2 text-right">Male</div>
                <div id="nip-tally-col-female" data-i18n="nip.tallyDrawer.colFemale" class="col-span-2 text-right">Female</div>
                <div id="nip-tally-col-total" data-i18n="nip.tallyDrawer.colTotal" class="col-span-2 text-right">Total</div>
                <div id="nip-tally-col-pct" class="col-span-2 text-right">%</div>
            </div>

            <div id="nip-tally-antigens-list" class="space-y-2 max-h-[42dvh] sm:max-h-[44dvh] overflow-y-auto pr-1"></div>

            <button type="submit"
                    id="nip-tally-submit-btn"
                    data-i18n="nip.tallyDrawer.submit"
                    class="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold text-white bg-cho-blue-900 hover:bg-cho-blue-950 rounded-xl shadow-xs transition-colors duration-150 cho-pressable cursor-pointer">
                Save Tallies &amp; Recalculate Reports
            </button>
        </form>
    </div>

    <div id="nip-tally-drawer-footer" data-i18n="nip.tallyDrawer.footer" class="border-t border-slate-200 dark:border-slate-800 pt-3 text-[11px] text-slate-400 text-center">
        City Health Office Marawi &bull; NIP Quarterly Engine
    </div>
</div>

<!-- Mobile-Only Sort Bottom Sheet (< 640px) -->
<div id="cho-nip-q-mobile-sort-sheet"
     data-cho-mobile-sheet
     data-sheet-open="false"
     role="dialog"
     aria-modal="true"
     aria-labelledby="cho-nip-q-mobile-sort-title"
     aria-hidden="true"
     class="sm:hidden fixed inset-x-0 bottom-0 z-[45] overflow-y-auto rounded-t-[26px] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-t border-slate-200/80 dark:border-slate-700/80 shadow-2xl px-4 pt-2.5 hidden cho-mobile-sheet print:hidden">
    <div class="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto mb-2.5" aria-hidden="true"></div>
    <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
        <h2 id="cho-nip-q-mobile-sort-title" class="text-base font-extrabold text-[#0b2a5b] dark:text-sky-300">Sort Records</h2>
        <button type="button" data-mobile-sheet-close aria-label="Close sort sheet" class="w-9 h-9 rounded-full inline-flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer cho-pressable">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
        </button>
    </div>
    <div id="cho-nip-q-mobile-sort-options" class="py-3 space-y-1"></div>
</div>

<?php
require BASE_PATH . '/frontend/layouts/footer.php';

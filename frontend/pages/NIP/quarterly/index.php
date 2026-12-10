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

<div id="cho-nip-quarterly-main-container" class="p-4 sm:ml-72 transition-all space-y-6">

    <!-- TOP HEADER -->
    <div id="cho-nip-quarterly-header" class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
            <h1 id="cho-nip-quarterly-title" class="text-2xl sm:text-3xl font-black font-heading tracking-tight text-cho-blue-900">
                Quarterly Barangay Tally &amp; Reports
            </h1>
            <p id="cho-nip-quarterly-subtitle" class="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
                Q1&ndash;Q4 Monthly Inputs (per brgy) &bull; Auto-Calculated TOP, FHSIS M1 &amp; High&ndash;Low Outputs
            </p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
            <span id="cho-nip-q-completion-pill"
                  class="inline-flex items-center px-3 py-1.5 text-xs font-bold rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">
                FINISHED: 74/74 (JANUARY)
            </span>
            <button type="button"
                    id="cho-nip-q-btn-encode"
                    data-cho-drawer-target="drawer-nip-tally-encode"
                    aria-controls="drawer-nip-tally-encode"
                    class="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-white bg-cho-blue-900 hover:bg-cho-blue-950 active:bg-cho-blue-950 focus:ring-4 focus:ring-cho-blue-300/40 rounded-xl shadow-xs transition-all cursor-pointer">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                </svg>
                <span>Encode Monthly Tally</span>
            </button>
        </div>
    </div>

    <!-- COMPACT SUMMARY STATS (Mirrors NIP Population #cho-nip-pop-stats-grid) -->
    <div id="cho-nip-q-stats-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <!-- Card 1: Active Barangays -->
        <div class="group relative overflow-hidden rounded-none p-5 bg-[#005bf8] text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
            <img loading="lazy" decoding="async" src="<?= asset('images/nip/nip1.webp') ?>" alt="Active Barangays"
                 class="absolute inset-0 w-full h-full object-cover object-center opacity-45 mix-blend-overlay group-hover:opacity-75 group-hover:mix-blend-normal group-hover:scale-105 transition-all duration-500 ease-out pointer-events-none" />
            <div class="relative z-10">
                <div class="flex items-center justify-between">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-white/90">Active Barangays</span>
                    <span class="text-xs font-black tracking-widest text-white/60">01</span>
                </div>
                <div id="cho-nip-q-stat-brgys-val" class="font-money text-3xl sm:text-4xl font-black text-white tracking-tight mt-1">74</div>
                <div class="w-full border-t border-white/20 my-2.5"></div>
                <div class="flex items-center justify-between text-xs text-white/90">
                    <span class="text-[11px] font-medium text-white/80">8 CHO Catchments</span>
                    <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-white">✓ Per Brgy Matrix</span>
                </div>
            </div>
        </div>

        <!-- Card 2: Quarterly Eligible Target -->
        <div class="group relative overflow-hidden rounded-none p-5 bg-[#e66a00] text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
            <img loading="lazy" decoding="async" src="<?= asset('images/nip/nip2.webp') ?>" alt="Quarterly Eligible Target"
                 class="absolute inset-0 w-full h-full object-cover object-center opacity-45 mix-blend-overlay group-hover:opacity-75 group-hover:mix-blend-normal group-hover:scale-105 transition-all duration-500 ease-out pointer-events-none" />
            <div class="relative z-10">
                <div class="flex items-center justify-between">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-white/90">Quarter Eligible Target</span>
                    <span class="text-xs font-black tracking-widest text-white/60">02</span>
                </div>
                <div id="cho-nip-q-stat-target-val" class="font-money text-3xl sm:text-4xl font-black text-white tracking-tight mt-1">-</div>
                <div class="w-full border-t border-white/20 my-2.5"></div>
                <div class="flex items-center justify-between text-xs text-white/90">
                    <span class="text-[11px] font-medium text-white/80">Q Target (Year / 4)</span>
                    <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-white">🎯 Cohort Quota</span>
                </div>
            </div>
        </div>

        <!-- Card 3: Quarter FIC Accomplished -->
        <div class="group relative overflow-hidden rounded-none p-5 bg-[#007a64] text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
            <img loading="lazy" decoding="async" src="<?= asset('images/nip/nip3.webp') ?>" alt="Quarter FIC Accomplished"
                 class="absolute inset-0 w-full h-full object-cover object-center opacity-45 mix-blend-overlay group-hover:opacity-75 group-hover:mix-blend-normal group-hover:scale-105 transition-all duration-500 ease-out pointer-events-none" />
            <div class="relative z-10">
                <div class="flex items-center justify-between">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-white/90">Quarter FIC Accomplished</span>
                    <span class="text-xs font-black tracking-widest text-white/60">03</span>
                </div>
                <div id="cho-nip-q-stat-fic-val" class="font-money text-3xl sm:text-4xl font-black text-white tracking-tight mt-1">-</div>
                <div class="w-full border-t border-white/20 my-2.5"></div>
                <div class="flex items-center justify-between text-xs text-white/90">
                    <span class="text-[11px] font-medium text-white/80">Auto-Summed (M + F)</span>
                    <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-white">✓ 17. FIC Total</span>
                </div>
            </div>
        </div>

        <!-- Card 4: Quarter FIC Coverage % -->
        <div class="group relative overflow-hidden rounded-none p-5 bg-[#c00030] text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
            <img loading="lazy" decoding="async" src="<?= asset('images/nip/nip4.webp') ?>" alt="Quarter FIC Coverage"
                 class="absolute inset-0 w-full h-full object-cover object-center opacity-45 mix-blend-overlay group-hover:opacity-75 group-hover:mix-blend-normal group-hover:scale-105 transition-all duration-500 ease-out pointer-events-none" />
            <div class="relative z-10">
                <div class="flex items-center justify-between">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-white/90">Quarter FIC Coverage</span>
                    <span class="text-xs font-black tracking-widest text-white/60">04</span>
                </div>
                <div id="cho-nip-q-stat-cov-val" class="font-money text-3xl sm:text-4xl font-black text-white tracking-tight mt-1">-</div>
                <div class="w-full border-t border-white/20 my-2.5"></div>
                <div class="flex items-center justify-between text-xs text-white/90">
                    <span class="text-[11px] font-medium text-white/80">Benchmark: 95.0%</span>
                    <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-white">📊 Live Rollup</span>
                </div>
            </div>
        </div>

    </div>

    <!-- QUARTER & VIEW SWITCHER -->
    <div class="bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-xs flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <!-- Quarter Pills -->
        <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1.5">Quarter:</span>
            <button type="button" data-nip-quarter-btn="Q1" class="px-3.5 py-1.5 text-xs font-bold rounded-lg bg-cho-blue-900 text-white shadow-xs transition-all cursor-pointer">Q1 (Jan&ndash;Mar)</button>
            <button type="button" data-nip-quarter-btn="Q2" class="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all cursor-pointer">Q2 (Apr&ndash;Jun)</button>
            <button type="button" data-nip-quarter-btn="Q3" class="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all cursor-pointer">Q3 (Jul&ndash;Sep)</button>
            <button type="button" data-nip-quarter-btn="Q4" class="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all cursor-pointer">Q4 (Oct&ndash;Dec)</button>
            <button type="button" data-nip-quarter-btn="ANNUAL" class="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all cursor-pointer">Annual</button>
        </div>

        <!-- View Mode Tabs -->
        <div class="flex flex-wrap items-center gap-1.5 overflow-x-auto">
            <button type="button" data-nip-tab-btn="monthly" class="px-3.5 py-2 text-xs font-bold rounded-lg bg-emerald-600 text-white shadow-xs transition-all cursor-pointer whitespace-nowrap">1. Monthly Tally Input</button>
            <button type="button" data-nip-tab-btn="top" class="px-3.5 py-2 text-xs font-semibold rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all cursor-pointer whitespace-nowrap">2. Quarterly TOP</button>
            <button type="button" data-nip-tab-btn="fhsis" class="px-3.5 py-2 text-xs font-semibold rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all cursor-pointer whitespace-nowrap">3. FHSIS M1 Summary</button>
            <button type="button" data-nip-tab-btn="hl" class="px-3.5 py-2 text-xs font-semibold rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all cursor-pointer whitespace-nowrap">4. High&ndash;Low Ranking</button>
        </div>
    </div>

    <!-- TABLE CARD -->
    <div id="cho-nip-quarterly-table-card" class="relative bg-white border border-slate-200/90 rounded-xl shadow-xs overflow-hidden">

        <!-- Toolbar: Search + Month + Catchment + Antigen Filters -->
        <div class="p-4 border-b border-slate-200/90 bg-white flex flex-col xl:flex-row xl:items-center gap-3">
            <div class="relative flex-1 min-w-0">
                <label for="cho-nip-q-search" class="sr-only">Search Barangay or Indicator</label>
                <div class="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none">
                    <svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>
                    </svg>
                </div>
                <input type="text"
                       id="cho-nip-q-search"
                       class="block w-full ps-10 pe-9 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 placeholder-slate-400"
                       placeholder="Search barangay name, catchment, or antigen indicator..." />
                <button type="button"
                        id="cho-nip-q-search-clear"
                        class="hidden absolute inset-y-0 end-0 flex items-center pe-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                        title="Clear search">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
                <select id="cho-nip-q-month-filter"
                        class="bg-slate-50 border border-slate-300 text-slate-800 text-xs sm:text-sm font-medium rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 px-3 py-2.5 cursor-pointer">
                </select>
                <select id="cho-nip-q-catchment-filter"
                        class="bg-slate-50 border border-slate-300 text-slate-800 text-xs sm:text-sm font-medium rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 px-3 py-2.5 cursor-pointer">
                </select>
                <select id="cho-nip-q-antigen-filter"
                        class="bg-slate-50 border border-slate-300 text-slate-800 text-xs sm:text-sm font-medium rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 px-3 py-2.5 cursor-pointer max-w-[230px]">
                </select>
            </div>
        </div>

        <!-- Infinite Scroll Table -->
        <div id="cho-nip-quarterly-scroll-container" class="relative overflow-x-auto overflow-y-auto max-h-[62vh] bg-white">
            <table id="cho-nip-quarterly-table" class="w-full text-sm text-center text-slate-600">
                <thead id="cho-nip-quarterly-thead" class="text-xs text-white uppercase bg-cho-blue-900 sticky top-0 z-10 border-b border-cho-blue-800"></thead>
                <tbody id="cho-nip-quarterly-tbody"></tbody>
            </table>
            <div id="cho-nip-quarterly-scroll-sentinel" class="h-4"></div>
        </div>

        <!-- Table Footer -->
        <div class="px-4 py-3 bg-slate-50 border-t border-slate-200/90 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
            <span>Source: MySQL / Mock Quarterly Tallies (MARAWI NIP DATA - UPGRADED)</span>
            <span id="cho-nip-q-count-status" class="font-semibold text-slate-700">Showing 0 records</span>
        </div>
    </div>

</div>

<!-- RIGHT DRAWER: ENCODE MONTHLY BARANGAY TALLY (#drawer-nip-tally-encode) -->
<div id="drawer-nip-tally-encode"
     data-cho-nip-drawer
     class="fixed top-0 right-0 z-50 h-screen p-5 sm:p-6 overflow-y-auto transition-transform translate-x-full bg-white border-l border-slate-200 rounded-l-2xl w-full sm:w-[520px] md:w-[560px] max-w-full shadow-2xl flex flex-col justify-between"
     tabindex="-1"
     aria-labelledby="drawer-nip-tally-label"
     aria-hidden="true">

    <div class="space-y-4">
        <div class="flex items-center justify-between pb-3 border-b border-slate-200">
            <h5 id="drawer-nip-tally-label" class="inline-flex items-center gap-2 text-lg sm:text-xl font-bold text-slate-900">
                <svg class="w-5 h-5 text-cho-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                </svg>
                Encode Monthly Barangay Tally
            </h5>
            <button type="button"
                    data-cho-drawer-hide="drawer-nip-tally-encode"
                    aria-controls="drawer-nip-tally-encode"
                    class="text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-lg text-sm w-8 h-8 inline-flex items-center justify-center transition-colors cursor-pointer">
                <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                </svg>
                <span class="sr-only">Close drawer</span>
            </button>
        </div>

        <p class="text-xs text-slate-500 leading-relaxed">
            Input Male &amp; Female counts; TOP, FHSIS M1, and H-L recalculate automatically.
        </p>

        <form id="nip-drawer-tally-form" class="space-y-4">
            <div class="grid grid-cols-2 gap-3">
                <div>
                    <label for="nip-tally-quarter-select" class="block text-xs font-semibold text-slate-700 mb-1">Quarter</label>
                    <select id="nip-tally-quarter-select" class="w-full bg-slate-50 border border-slate-300 text-slate-800 text-xs rounded-lg p-2.5">
                        <option value="Q1">Q1 (Jan&ndash;Mar)</option>
                        <option value="Q2">Q2 (Apr&ndash;Jun)</option>
                        <option value="Q3">Q3 (Jul&ndash;Sep)</option>
                        <option value="Q4">Q4 (Oct&ndash;Dec)</option>
                    </select>
                </div>
                <div>
                    <label for="nip-tally-month-select" class="block text-xs font-semibold text-slate-700 mb-1">Month</label>
                    <select id="nip-tally-month-select" class="w-full bg-slate-50 border border-slate-300 text-slate-800 text-xs rounded-lg p-2.5"></select>
                </div>
            </div>

            <!-- Searchable Marawi City Barangay with Flowbite Dropdown -->
            <div class="relative">
                <label for="nip-tally-brgy-search" class="block mb-1.5 text-sm font-semibold text-slate-700">Barangay / Locality (Marawi City)</label>
                <input type="hidden" id="nip-tally-brgy-select" value="1" />
                <div class="relative">
                    <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"/>
                        </svg>
                    </div>
                    <input type="text"
                           id="nip-tally-brgy-search"
                           autocomplete="off"
                           placeholder="Search Marawi City barangays..."
                           required
                           class="bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full ps-9 pe-8 py-2" />
                    <button type="button"
                            id="nip-tally-brgy-toggle"
                            aria-label="Toggle barangay list"
                            class="absolute inset-y-0 end-0 flex items-center pe-2.5 text-slate-400 hover:text-slate-700 cursor-pointer">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                        </svg>
                    </button>
                </div>
                <div id="nip-tally-brgy-dropdown"
                     class="hidden absolute left-0 right-0 mt-1 z-30 bg-white border border-slate-200 rounded-lg shadow-lg max-h-48 overflow-y-auto divide-y divide-slate-100">
                </div>
            </div>

            <div class="grid grid-cols-12 gap-2 px-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <div class="col-span-6">Antigen Indicator</div>
                <div class="col-span-3 text-right">Male</div>
                <div class="col-span-3 text-right">Female</div>
            </div>

            <div id="nip-tally-antigens-list" class="space-y-2 max-h-[48vh] overflow-y-auto pr-1"></div>

            <button type="submit"
                    class="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold text-white bg-cho-blue-900 hover:bg-cho-blue-950 rounded-xl shadow-xs transition-all cursor-pointer">
                Save Tallies &amp; Recalculate Reports
            </button>
        </form>
    </div>

    <div class="border-t border-slate-200 pt-3 text-[11px] text-slate-400 text-center">
        City Health Office Marawi &bull; NIP Quarterly Engine
    </div>
</div>

<?php
require BASE_PATH . '/frontend/layouts/footer.php';

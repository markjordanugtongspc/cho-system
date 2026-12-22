<?php
/**
 * CHO MARAWI PORTAL - NIP PROGRAM DASHBOARD
 * Location: frontend/pages/NIP/dashboard/index.php
 */

declare(strict_types=1);

require dirname(dirname(dirname(dirname(__DIR__)))) . '/backend/bootstrap.php';

$pageTitle = 'NIP Program Dashboard | City Health Office - Marawi City';

require BASE_PATH . '/frontend/layouts/head.php';
require BASE_PATH . '/frontend/layouts/sidebar.php';
?>

<div id="cho-nip-dashboard-main-container" class="px-3.5 pt-3.5 pb-[calc(9.75rem+env(safe-area-inset-bottom,0px))] sm:p-4 sm:pb-6 sm:ml-72 transition-all space-y-4 sm:space-y-6">

    <!-- =========================================================================
         PRESERVED BUTTON FUNCTIONALITY FROM PREVIOUS HEADER:
         <a href="<?= url('/api/v1/nip/download?file=MARAWI+NIP+DATA+-+UPGRADED.xlsx') ?>" 
            id="cho-nip-btn-download-preserved" 
            class="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-xs transition-all">
             <svg class="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
             </svg>
             Download Master (.xlsx)
         </a>
         Note: This exact direct-download action is also fully integrated into Quick Access Action #4 below.
         ========================================================================= -->

    <div id="cho-nip-dashboard-header2" class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-0.5 sm:gap-x-3">
        <h1 id="cho-nip-dashboard-title2" data-i18n="nip.dashboard.title" class="col-start-1 row-start-1 text-[23px] leading-tight sm:text-3xl font-black font-heading tracking-tight text-[#0b2a5b] dark:text-sky-300 sm:text-cho-blue-900">
            NIP Dashboard
        </h1>

        <!-- Flowbite Global Period Filter Dropdown (Affects KPI Cards, Expandable Cards, and Charts) -->
        <div class="col-start-2 row-start-1 sm:row-span-2 sm:self-center relative shrink-0">
            <button id="cho-nip2-period-btn"
                    data-dropdown-toggle="cho-nip2-period-dropdown"
                    data-dropdown-placement="bottom-end"
                    type="button"
                    class="inline-flex items-center justify-between gap-1.5 sm:gap-2.5 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700 sm:border-slate-300 text-[#0b2a5b] dark:text-slate-100 sm:text-slate-800 text-[11px] sm:text-sm font-bold sm:font-semibold rounded-full sm:rounded-xl shadow-[0_3px_12px_rgba(11,42,91,0.08)] sm:shadow-xs focus:ring-2 focus:ring-cho-blue-600 focus:border-cho-blue-600 px-3 py-1.5 sm:px-3.5 sm:py-2.5 cursor-pointer transition-colors cho-pressable">
                <span class="inline-flex items-center gap-1.5 sm:gap-2">
                    <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0b2a5b] dark:text-sky-400 sm:text-cho-blue-800 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                    <span id="cho-nip2-period-label" data-i18n="nip.common.allYearsOverall" class="whitespace-nowrap">All Years (Overall)</span>
                </span>
                <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/>
                </svg>
            </button>

            <div id="cho-nip2-period-dropdown"
                 class="z-40 hidden right-0 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl w-[min(18rem,calc(100vw-2rem))] sm:w-72 p-3.5 space-y-3">
                <button type="button"
                        id="cho-nip2-period-overall"
                        class="w-full inline-flex items-center justify-between px-3 py-2 text-xs font-bold text-cho-blue-900 bg-cho-blue-50 hover:bg-cho-blue-100 rounded-lg cursor-pointer transition-colors">
                    <span data-i18n="nip.common.allYearsOverall">All Years (Overall)</span>
                    <span data-i18n="nip.common.default" class="text-[10px] font-semibold uppercase tracking-wider text-cho-blue-700">Default</span>
                </button>
                <div>
                    <label for="cho-nip2-period-year" data-i18n="nip.common.yearAnnually" class="block mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">Year (Annually)</label>
                    <select id="cho-nip2-period-year"
                            class="bg-slate-50 border border-slate-300 text-slate-900 text-xs sm:text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-2.5 py-2">
                        <option value="all" selected>All Years (2024 &ndash; 2026)</option>
                        <option value="2026">2026 (Latest)</option>
                        <option value="2025">2025</option>
                        <option value="2024">2024</option>
                    </select>
                </div>
                <div>
                    <label for="cho-nip2-period-month" data-i18n="nip.common.monthMonthly" class="block mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">Month (Monthly)</label>
                    <select id="cho-nip2-period-month"
                            class="bg-slate-50 border border-slate-300 text-slate-900 text-xs sm:text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-2.5 py-2">
                        <option value="all" selected>All Months (Entire Year)</option>
                        <option value="01">January</option>
                        <option value="02">February</option>
                        <option value="03">March</option>
                        <option value="04">April</option>
                        <option value="05">May</option>
                        <option value="06">June</option>
                        <option value="07">July</option>
                        <option value="08">August</option>
                        <option value="09">September</option>
                        <option value="10">October</option>
                        <option value="11">November</option>
                        <option value="12">December</option>
                    </select>
                </div>
                <div class="flex items-center gap-2 pt-1">
                    <button type="button"
                            id="cho-nip2-period-apply"
                            data-i18n="nip.common.applyFilter"
                            class="flex-1 inline-flex items-center justify-center text-white bg-cho-blue-900 hover:bg-cho-blue-950 font-semibold rounded-lg text-xs px-3 py-2 cursor-pointer transition-colors">
                        Apply Filter
                    </button>
                    <button type="button"
                            id="cho-nip2-period-reset"
                            data-i18n="nip.common.reset"
                            class="inline-flex items-center justify-center text-slate-700 bg-slate-100 hover:bg-slate-200 font-semibold rounded-lg text-xs px-3 py-2 cursor-pointer transition-colors">
                        Reset
                    </button>
                </div>
            </div>
        </div>

        <p id="cho-nip-dashboard-subtitle2" data-i18n="nip.dashboard.subtitle" class="col-span-2 row-start-2 sm:col-span-1 sm:col-start-1 text-[11.5px] sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
            18 Antigen Indicators &amp; 74 Barangays Monitoring
        </p>
    </div>

    <!-- =========================================================================
         QUICK STAT CARDS: INFLUENCED BY IMAGE 1
         - Zero border radius (rounded-none)
         - Every single div carries an id
         - Font Money integrated for larger numerical values
         - Horizontal separator line with bottom metadata
         - Slightly tilted SVG icon as watermark background (Barangays, Infants, Childrens, Coverage)
         ========================================================================= -->
    <div id="cho-nip-stats-grid2" class="relative mt-2 sm:!mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <!-- Card 4 Mode Switcher positioned above #cho-stat-card-coverage2 on desktop; on mobile tap Card 4 directly -->
        <button type="button"
                id="cho-stat-toggle-coverage2"
                aria-label="Switch between Fully Injected and Not Yet Completed"
                data-i18n-title="nip.dashboard.switchNotCompleted"
                title="Switch to Not Yet Completed"
                class="hidden sm:inline-flex absolute right-0 -top-8 z-20 items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer">
            <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"/>
            </svg>
            <span id="cho-stat-toggle-coverage2-text" data-i18n="nip.dashboard.switchNotCompleted">Switch to Not Yet Completed</span>
        </button>

        <!-- Card 1: Barangays Population (Blue Theme with Integrated Background Photo) -->
        <div id="cho-stat-card-barangays2" data-mobile-href="<?= url('/frontend/pages/NIP/population/') ?>" class="cho-kpi-card cho-kpi-blue cho-pressable group relative overflow-hidden rounded-[18px] sm:rounded-none p-3.5 sm:p-5 bg-[#005bf8] text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-pointer sm:cursor-default">
            <!-- Background Photo from assets/images/nip/nip1.webp -->
            <img loading="lazy" decoding="async" id="cho-stat-bg-img-barangays2" 
                 src="<?= asset('images/nip/nip1.webp') ?>" 
                 alt="Barangays Health Workers" 
                 class="absolute inset-0 w-full h-full object-cover object-center opacity-25 sm:opacity-45 mix-blend-luminosity sm:mix-blend-overlay group-hover:opacity-75 group-hover:mix-blend-normal group-hover:scale-105 group-hover:brightness-105 transition-all duration-500 ease-out pointer-events-none" />

            <!-- Dark gradient protective vignette on hover for maximum text contrast -->
            <div id="cho-stat-overlay-barangays2" class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[4]"></div>

            <!-- Background Slightly Tilted SVG Watermark: Location Pin (Desktop only) -->
            <svg id="cho-stat-bg-icon-barangays2" class="hidden sm:block absolute right-2 bottom-1.5 w-24 h-24 text-white/20 pointer-events-none transform -rotate-6 group-hover:scale-110 group-hover:rotate-0 transition-transform duration-500 ease-out z-[5]" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" d="M11.906 1.994a8.002 8.002 0 0 1 8.09 8.421 7.996 7.996 0 0 1-1.297 3.957.996.996 0 0 1-.133.204l-.108.129c-.178.243-.37.477-.573.699l-5.112 6.224a1 1 0 0 1-1.545 0L5.982 15.26l-.002-.002a18.146 18.146 0 0 1-.309-.38l-.133-.163a.999.999 0 0 1-.13-.202 7.995 7.995 0 0 1 6.498-12.518ZM15 9.997a3 3 0 1 1-5.999 0 3 3 0 0 1 5.999 0Z" clip-rule="evenodd"/>
            </svg>

            <!-- Card Content -->
            <div id="cho-stat-content-barangays2" class="relative z-10">
                <!-- Top Row: Mobile Icon + Label & Desktop Index -->
                <div id="cho-stat-header-barangays2" class="flex items-center justify-between gap-1.5">
                    <span class="flex items-center gap-1.5 min-w-0">
                        <svg class="sm:hidden w-4 h-4 text-white shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M5 12a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0v-6a1 1 0 0 1 1-1Zm7-7a1 1 0 0 1 1 1v13a1 1 0 1 1-2 0V6a1 1 0 0 1 1-1Zm7 4a1 1 0 0 1 1 1v9a1 1 0 1 1-2 0v-9a1 1 0 0 1 1-1Z"/>
                        </svg>
                        <span id="cho-stat-label-barangays2" data-i18n="nip.dashboard.cityTotalPop" class="text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.03em] sm:tracking-wider text-white/95 leading-tight">
                            City Total Pop
                        </span>
                    </span>
                    <span id="cho-stat-idx-barangays2" class="hidden sm:inline text-xs font-black tracking-widest text-white/60">
                        01
                    </span>
                </div>

                <!-- Big Value with Money Font -->
                <div id="cho-stat-val-barangays2" class="font-money text-[26px] leading-none sm:text-4xl font-black text-white tracking-tight mt-2 sm:mt-1">
                    <div role="status" class="animate-pulse py-1.5">
                        <div class="h-7 sm:h-8 bg-white/30 rounded-md w-24 sm:w-28"></div>
                        <span class="sr-only">Loading...</span>
                    </div>
                </div>

                <!-- Horizontal Divider Line -->
                <div id="cho-stat-divider-barangays2" class="w-full border-t border-white/25 sm:border-white/20 my-2 sm:my-2.5"></div>

                <!-- Bottom Row: Subtitle & Status Badge / Mobile Chevron -->
                <div id="cho-stat-footer-barangays2" class="flex items-center justify-between text-xs text-white/90">
                    <span id="cho-stat-sub-barangays2" data-i18n="nip.dashboard.localCensusPop" class="text-[10.5px] sm:text-[11px] font-medium text-white/90 sm:text-white/80 truncate pr-1">
                        Local Census Pop
                    </span>
                    <span id="cho-stat-pill-barangays2" class="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-white">
                        <span>👥</span> Master Pop
                    </span>
                    <svg class="sm:hidden w-3.5 h-3.5 text-white/90 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/>
                    </svg>
                </div>
            </div>
        </div>

        <!-- Card 2: Eligible Infants (Orange/Amber Theme with Integrated Background Photo) -->
        <div id="cho-stat-card-infants2" data-mobile-href="<?= url('/frontend/pages/NIP/population/') ?>" class="cho-kpi-card cho-kpi-orange cho-pressable group relative overflow-hidden rounded-[18px] sm:rounded-none p-3.5 sm:p-5 bg-[#e66a00] text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-pointer sm:cursor-default">
            <!-- Background Photo from assets/images/nip/nip2.webp -->
            <img loading="lazy" decoding="async" id="cho-stat-bg-img-infants2" 
                 src="<?= asset('images/nip/nip2.webp') ?>" 
                 alt="Infants Immunization" 
                 class="absolute inset-0 w-full h-full object-cover object-center opacity-25 sm:opacity-45 mix-blend-luminosity sm:mix-blend-overlay group-hover:opacity-75 group-hover:mix-blend-normal group-hover:scale-105 group-hover:brightness-105 transition-all duration-500 ease-out pointer-events-none" />

            <!-- Dark gradient protective vignette on hover for maximum text contrast -->
            <div id="cho-stat-overlay-infants2" class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[4]"></div>

            <!-- Background Slightly Tilted SVG Watermark: Family / Children Group (Desktop only) -->
            <svg id="cho-stat-bg-icon-infants2" class="hidden sm:block absolute right-2 bottom-1.5 w-24 h-24 text-white/20 pointer-events-none transform -rotate-6 z-[5] group-hover:scale-110 group-hover:rotate-0 transition-transform duration-500 ease-out" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" d="M12 6a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm-1.5 8a4 4 0 0 0-4 4 2 2 0 0 0 2 2h7a2 2 0 0 0 2-2 4 4 0 0 0-4-4h-3Zm6.82-3.096a5.51 5.51 0 0 0-2.797-6.293 3.5 3.5 0 1 1 2.796 6.292ZM19.5 18h.5a2 2 0 0 0 2-2 4 4 0 0 0-4-4h-1.1a5.503 5.503 0 0 1-.471.762A5.998 5.998 0 0 1 19.5 18ZM4 7.5a3.5 3.5 0 0 1 5.477-2.889 5.5 5.5 0 0 0-2.796 6.293A3.501 3.501 0 0 1 4 7.5ZM7.1 12H6a4 4 0 0 0-4 4 2 2 0 0 0 2 2h.5a5.998 5.998 0 0 1 3.071-5.238A5.505 5.505 0 0 1 7.1 12Z" clip-rule="evenodd"/>
            </svg>

            <!-- Card Content -->
            <div id="cho-stat-content-infants2" class="relative z-10">
                <!-- Top Row: Mobile Icon + Label & Desktop Index -->
                <div id="cho-stat-header-infants2" class="flex items-center justify-between gap-1.5">
                    <span class="flex items-center gap-1.5 min-w-0">
                        <svg class="sm:hidden w-4 h-4 text-white shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M5 10a1 1 0 0 1 1 1v8a1 1 0 1 1-2 0v-8a1 1 0 0 1 1-1Zm7-5a1 1 0 0 1 1 1v13a1 1 0 1 1-2 0V6a1 1 0 0 1 1-1Zm7 8a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0v-5a1 1 0 0 1 1-1Z"/>
                        </svg>
                        <span id="cho-stat-label-infants2" data-i18n="nip.dashboard.barangayRecords" class="text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.03em] sm:tracking-wider text-white/95 leading-tight">
                            Barangay Records
                        </span>
                    </span>
                    <span id="cho-stat-idx-infants2" class="hidden sm:inline text-xs font-black tracking-widest text-white/60">
                        02
                    </span>
                </div>

                <!-- Big Value with Money Font -->
                <div id="cho-stat-val-infants2" class="font-money text-[26px] leading-none sm:text-4xl font-black text-white tracking-tight mt-2 sm:mt-1">
                    <div role="status" class="animate-pulse py-1.5">
                        <div class="h-7 sm:h-8 bg-white/30 rounded-md w-16 sm:w-28"></div>
                        <span class="sr-only">Loading...</span>
                    </div>
                </div>

                <!-- Horizontal Divider Line -->
                <div id="cho-stat-divider-infants2" class="w-full border-t border-white/25 sm:border-white/20 my-2 sm:my-2.5"></div>

                <!-- Bottom Row: Subtitle & Status Badge / Mobile Chevron -->
                <div id="cho-stat-footer-infants2" class="flex items-center justify-between text-xs text-white/90">
                    <span id="cho-stat-sub-infants2" data-i18n="nip.dashboard.marawiCityCensus" class="text-[10.5px] sm:text-[11px] font-medium text-white/90 sm:text-white/80 truncate pr-1">
                        Marawi City Census
                    </span>
                    <span id="cho-stat-pill-infants2" class="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-white">
                        <span>↑</span> <span data-i18n="nip.dashboard.activeRegistry">Active Registry</span>
                    </span>
                    <svg class="sm:hidden w-3.5 h-3.5 text-white/90 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/>
                    </svg>
                </div>
            </div>
        </div>

        <!-- Card 3: Childrens Immunized / FIC (Deep Teal/Emerald Theme with Integrated Background Photo) -->
        <div id="cho-stat-card-childrens2" data-mobile-href="<?= url('/frontend/pages/NIP/newborns/') ?>" class="cho-kpi-card cho-kpi-green cho-pressable group relative overflow-hidden rounded-[18px] sm:rounded-none p-3.5 sm:p-5 bg-[#007a64] text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-pointer sm:cursor-default">
            <!-- Background Photo from assets/images/nip/nip3.webp -->
            <img loading="lazy" decoding="async" id="cho-stat-bg-img-childrens2" 
                 src="<?= asset('images/nip/nip3.webp') ?>" 
                 alt="Childrens Immunization" 
                 class="absolute inset-0 w-full h-full object-cover object-[center_20%] opacity-25 sm:opacity-45 mix-blend-luminosity sm:mix-blend-overlay group-hover:opacity-75 group-hover:mix-blend-normal group-hover:scale-105 group-hover:brightness-105 transition-all duration-500 ease-out pointer-events-none" />

            <!-- Dark gradient protective vignette on hover for maximum text contrast -->
            <div id="cho-stat-overlay-childrens2" class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[4]"></div>

            <!-- Background Slightly Tilted SVG Watermark: Baby Stroller (Desktop only) -->
            <svg id="cho-stat-bg-icon-childrens2" class="hidden sm:block absolute right-2 bottom-4 w-24 h-24 text-white/25 pointer-events-none transform -rotate-6 z-[5] group-hover:scale-110 group-hover:rotate-0 transition-transform duration-500 ease-out" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
                <path d="M6 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                <path d="M16 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                <path d="M2 5h2.5l1.632 4.897a6 6 0 0 0 5.693 4.103h2.675a5.5 5.5 0 0 0 0 -11h-.5v6" />
                <path d="M6 9h14" />
                <path d="M9 17l1 -3" />
                <path d="M16 14l1 3" />
            </svg>

            <!-- Card Content -->
            <div id="cho-stat-content-childrens2" class="relative z-10">
                <!-- Top Row: Mobile Icon + Label & Desktop Index -->
                <div id="cho-stat-header-childrens2" class="flex items-center justify-between gap-1.5">
                    <span class="flex items-center gap-1.5 min-w-0">
                        <svg class="sm:hidden w-4 h-4 text-white shrink-0" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"/>
                        </svg>
                        <span id="cho-stat-label-childrens2" class="text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.03em] sm:tracking-wider text-white/95 leading-tight">
                            Total Added Children
                        </span>
                    </span>
                    <span id="cho-stat-idx-childrens2" class="hidden sm:inline text-xs font-black tracking-widest text-white/60">
                        03
                    </span>
                </div>

                <!-- Big Value with Money Font -->
                <div id="cho-stat-val-childrens2" class="font-money text-[26px] leading-none sm:text-4xl font-black text-white tracking-tight mt-2 sm:mt-1">
                    <div role="status" class="animate-pulse py-1.5">
                        <div class="h-7 sm:h-8 bg-white/30 rounded-md w-16 sm:w-28"></div>
                        <span class="sr-only">Loading...</span>
                    </div>
                </div>

                <!-- Horizontal Divider Line -->
                <div id="cho-stat-divider-childrens2" class="w-full border-t border-white/25 sm:border-white/20 my-2 sm:my-2.5"></div>

                <!-- Bottom Row: Subtitle & Status Badge / Mobile Chevron -->
                <div id="cho-stat-footer-childrens2" class="flex items-center justify-between text-xs text-white/90">
                    <span id="cho-stat-sub-childrens2" class="text-[10.5px] sm:text-[11px] font-medium text-white/90 sm:text-white/80 truncate pr-1">
                        Newborns TCL Table
                    </span>
                    <span id="cho-stat-pill-childrens2" class="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-white">
                        <span>👶</span> Registered TCL
                    </span>
                    <svg class="sm:hidden w-3.5 h-3.5 text-white/90 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/>
                    </svg>
                </div>
            </div>
        </div>

        <!-- Card 4: Fully Injected / Not Yet Completed Switchable Card -->
        <div id="cho-stat-card-coverage2" data-card-mode="completed" data-mobile-toggle-coverage="1" role="button" tabindex="0" aria-label="Toggle between Fully Injected and Not Yet Completed" class="cho-kpi-card cho-kpi-cyan cho-pressable group relative overflow-hidden rounded-[18px] sm:rounded-none p-3.5 sm:p-5 bg-[#0284c7] text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-pointer sm:cursor-default">
            <!-- Background Photo from assets/images/nip/nip4.webp -->
            <img loading="lazy" decoding="async" id="cho-stat-bg-img-coverage2" 
                 src="<?= asset('images/nip/nip4.webp') ?>" 
                 alt="Immunization Completion Status" 
                 class="absolute inset-0 w-full h-full object-cover object-center opacity-25 sm:opacity-45 mix-blend-luminosity sm:mix-blend-overlay group-hover:opacity-75 group-hover:mix-blend-normal group-hover:scale-105 group-hover:brightness-105 transition-all duration-500 ease-out pointer-events-none" />

            <!-- Dark gradient protective vignette on hover for maximum text contrast -->
            <div id="cho-stat-overlay-coverage2" class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[4]"></div>

            <!-- Background Slightly Tilted SVG Watermark (Desktop only) -->
            <svg id="cho-stat-bg-icon-coverage2" class="hidden sm:block absolute right-2 bottom-1.5 w-24 h-24 text-white/25 pointer-events-none transform -rotate-6 z-[5] group-hover:scale-110 group-hover:rotate-0 transition-transform duration-500 ease-out" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>

            <!-- Card Content -->
            <div id="cho-stat-content-coverage2" class="relative z-10">
                <!-- Top Row: Mobile Icon + Label & Desktop Index -->
                <div id="cho-stat-header-coverage2" class="flex items-center justify-between gap-1.5">
                    <span class="flex items-center gap-1.5 min-w-0">
                        <svg id="cho-stat-mobile-icon-coverage2" class="sm:hidden w-4 h-4 text-white shrink-0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="m18 2 4 4M17 7l3-3M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5M9 11l4 4M5 19l-3 3M14 4l6 6"/>
                        </svg>
                        <span id="cho-stat-label-coverage2" class="text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.03em] sm:tracking-wider text-white/95 leading-tight">
                            Fully Injected
                        </span>
                    </span>
                    <span id="cho-stat-idx-coverage2" class="hidden sm:inline text-xs font-black tracking-widest text-white/60">
                        04
                    </span>
                </div>

                <!-- Big Value with Money Font -->
                <div id="cho-stat-val-coverage2" class="font-money text-[26px] leading-none sm:text-4xl font-black text-white tracking-tight mt-2 sm:mt-1">
                    <div role="status" class="animate-pulse py-1.5">
                        <div class="h-7 sm:h-8 bg-white/30 rounded-md w-14 sm:w-24"></div>
                        <span class="sr-only">Loading...</span>
                    </div>
                </div>

                <!-- Horizontal Divider Line -->
                <div id="cho-stat-divider-coverage2" class="w-full border-t border-white/25 sm:border-white/20 my-2 sm:my-2.5"></div>

                <!-- Bottom Row: Subtitle & Status Badge / Mobile Chevron -->
                <div id="cho-stat-footer-coverage2" class="flex items-center justify-between text-xs text-white/90">
                    <span id="cho-stat-sub-coverage2" class="text-[10.5px] sm:text-[11px] font-medium text-white/90 sm:text-white/80 truncate pr-1">
                        100% All Doses Injected
                    </span>
                    <span id="cho-stat-pill-coverage2" class="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-white">
                        <span>✓</span> Fully Immunized
                    </span>
                    <svg class="sm:hidden w-3.5 h-3.5 text-white/90 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/>
                    </svg>
                </div>
            </div>
        </div>

    </div>

    <!-- EXPANDABLE DUPLICATED STATS GRID (Revealed by clicking SEE MORE below) -->
    <div id="cho-nip-stats-expandable2" class="grid grid-rows-[0fr] opacity-0 transition-all duration-300 ease-out overflow-hidden">
        <div id="cho-nip-stats-expandable-inner2" class="min-h-0">
            <div id="cho-nip-stats-grid-extra2" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-1">

                <!-- Extra Card 05 (Plain with Photo - General Stats Highlight) -->
                <div id="cho-stat-card-barangays-extra2" class="group relative overflow-hidden rounded-2xl sm:rounded-none p-3.5 sm:p-4 bg-slate-900 border-t-4 border-t-amber-400 text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
                    <img loading="lazy" decoding="async" id="cho-stat-bg-img-barangays-extra2"
                         src="<?= asset('images/nip/nip1.webp') ?>"
                         alt="Indicator 05"
                         class="absolute inset-0 w-full h-full object-cover object-center opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-out pointer-events-none" />
                    <div class="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors duration-500 pointer-events-none z-[2]"></div>
                    <div id="cho-stat-overlay-barangays-extra2" class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[4]"></div>
                    <svg id="cho-stat-bg-icon-barangays-extra2" class="absolute right-2 bottom-1.5 w-16 h-16 text-white/25 pointer-events-none transform -rotate-6 group-hover:scale-110 group-hover:rotate-0 transition-transform duration-500 ease-out z-[5]" fill="currentColor" viewBox="0 0 24 24">
                        <path fill-rule="evenodd" d="M11.906 1.994a8.002 8.002 0 0 1 8.09 8.421 7.996 7.996 0 0 1-1.297 3.957.996.996 0 0 1-.133.204l-.108.129c-.178.243-.37.477-.573.699l-5.112 6.224a1 1 0 0 1-1.545 0L5.982 15.26l-.002-.002a18.146 18.146 0 0 1-.309-.38l-.133-.163a.999.999 0 0 1-.13-.202 7.995 7.995 0 0 1 6.498-12.518ZM15 9.997a3 3 0 1 1-5.999 0 3 3 0 0 1 5.999 0Z" clip-rule="evenodd"/>
                    </svg>
                    <div id="cho-stat-content-barangays-extra2" class="relative z-10 flex flex-col justify-between h-full">
                        <div>
                            <div id="cho-stat-header-barangays-extra2" class="flex items-center justify-between gap-1">
                                <span id="cho-stat-label-barangays-extra2" class="inline-flex items-baseline gap-1.5 min-w-0 truncate">
                                    <span class="text-xs font-black uppercase tracking-wider text-white bg-white/20 px-1.5 py-0.5 rounded">FIC</span>
                                    <span class="text-[9px] font-semibold uppercase tracking-wide text-white/75 truncate">Fully Completed</span>
                                </span>
                                <span id="cho-stat-idx-barangays-extra2" class="text-xs font-black tracking-widest text-white/60 shrink-0">
                                    05
                                </span>
                            </div>
                            <div id="cho-stat-val-barangays-extra2" class="font-money text-3xl sm:text-4xl font-black leading-none text-white tracking-tight mt-1.5">
                                1
                            </div>
                        </div>
                        <div>
                            <div id="cho-stat-divider-barangays-extra2" class="w-full border-t border-white/20 my-1.5"></div>
                            <div id="cho-stat-footer-barangays-extra2" class="flex items-center justify-between text-xs text-white/90 gap-1">
                                <span id="cho-stat-sub-barangays-extra2" class="text-[10px] font-medium text-white/80 truncate">
                                    100% All Doses
                                </span>
                                <span id="cho-stat-pill-barangays-extra2" class="inline-flex items-center gap-1 text-[10px] font-semibold text-white shrink-0">
                                    <span>✓</span> Done
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Extra Card 06 (Plain with Photo - General Stats Highlight) -->
                <div id="cho-stat-card-infants-extra2" class="group relative overflow-hidden rounded-2xl sm:rounded-none p-3.5 sm:p-4 bg-slate-900 border-t-4 border-t-amber-400 text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
                    <img loading="lazy" decoding="async" id="cho-stat-bg-img-infants-extra2"
                         src="<?= asset('images/nip/nip2.webp') ?>"
                         alt="Indicator 06"
                         class="absolute inset-0 w-full h-full object-cover object-center opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-out pointer-events-none" />
                    <div class="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors duration-500 pointer-events-none z-[2]"></div>
                    <div id="cho-stat-overlay-infants-extra2" class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[4]"></div>
                    <svg id="cho-stat-bg-icon-infants-extra2" class="absolute right-2 bottom-1.5 w-16 h-16 text-white/25 pointer-events-none transform -rotate-6 z-[5] group-hover:scale-110 group-hover:rotate-0 transition-transform duration-500 ease-out" fill="currentColor" viewBox="0 0 24 24">
                        <path fill-rule="evenodd" d="M12 6a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm-1.5 8a4 4 0 0 0-4 4 2 2 0 0 0 2 2h7a2 2 0 0 0 2-2 4 4 0 0 0-4-4h-3Zm6.82-3.096a5.51 5.51 0 0 0-2.797-6.293 3.5 3.5 0 1 1 2.796 6.292ZM19.5 18h.5a2 2 0 0 0 2-2 4 4 0 0 0-4-4h-1.1a5.503 5.503 0 0 1-.471.762A5.998 5.998 0 0 1 19.5 18ZM4 7.5a3.5 3.5 0 0 1 5.477-2.889 5.5 5.5 0 0 0-2.796 6.293A3.501 3.501 0 0 1 4 7.5ZM7.1 12H6a4 4 0 0 0-4 4 2 2 0 0 0 2 2h.5a5.998 5.998 0 0 1 3.071-5.238A5.505 5.505 0 0 1 7.1 12Z" clip-rule="evenodd"/>
                    </svg>
                    <div id="cho-stat-content-infants-extra2" class="relative z-10 flex flex-col justify-between h-full">
                        <div>
                            <div id="cho-stat-header-infants-extra2" class="flex items-center justify-between gap-1">
                                <span id="cho-stat-label-infants-extra2" class="text-[11px] font-bold uppercase tracking-wider text-white/90 truncate">
                                    Total Male Infants
                                </span>
                                <span id="cho-stat-idx-infants-extra2" class="text-xs font-black tracking-widest text-white/60 shrink-0">
                                    06
                                </span>
                            </div>
                            <div id="cho-stat-val-infants-extra2" class="font-money text-3xl sm:text-4xl font-black leading-none text-white tracking-tight mt-1.5">
                                5
                            </div>
                        </div>
                        <div>
                            <div id="cho-stat-divider-infants-extra2" class="w-full border-t border-white/20 my-1.5"></div>
                            <div id="cho-stat-footer-infants-extra2" class="flex items-center justify-between text-xs text-white/90 gap-1">
                                <span id="cho-stat-sub-infants-extra2" class="text-[10px] font-medium text-white/80 truncate">
                                    Male Gender Total
                                </span>
                                <span id="cho-stat-pill-infants-extra2" class="inline-flex items-center gap-1 text-[10px] font-semibold text-white shrink-0">
                                    <span>♂</span> Male
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Extra Card 07 (Plain with Photo - General Stats Highlight) -->
                <div id="cho-stat-card-childrens-extra2" class="group relative overflow-hidden rounded-2xl sm:rounded-none p-3.5 sm:p-4 bg-slate-900 border-t-4 border-t-amber-400 text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
                    <img loading="lazy" decoding="async" id="cho-stat-bg-img-childrens-extra2"
                         src="<?= asset('images/nip/nip3.webp') ?>"
                         alt="Indicator 07"
                         class="absolute inset-0 w-full h-full object-cover object-[center_20%] opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-out pointer-events-none" />
                    <div class="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors duration-500 pointer-events-none z-[2]"></div>
                    <div id="cho-stat-overlay-childrens-extra2" class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[4]"></div>
                    <svg id="cho-stat-bg-icon-childrens-extra2" class="absolute right-2 bottom-2 w-16 h-16 text-white/25 pointer-events-none transform -rotate-6 z-[5] group-hover:scale-110 group-hover:rotate-0 transition-transform duration-500 ease-out" fill="currentColor" viewBox="0 0 24 24">
                        <path d="m12.75 20.66 6.184-7.098c2.677-2.884 2.559-6.506.754-8.705-.898-1.095-2.206-1.816-3.72-1.855-1.293-.034-2.652.43-3.963 1.442-1.315-1.012-2.678-1.476-3.973-1.442-1.515.04-2.825.76-3.724 1.855-1.806 2.201-1.915 5.823.772 8.706l6.183 7.097c.19.216.46.34.743.34a.985.985 0 0 0 .743-.34Z"/>
                    </svg>
                    <div id="cho-stat-content-childrens-extra2" class="relative z-10 flex flex-col justify-between h-full">
                        <div>
                            <div id="cho-stat-header-childrens-extra2" class="flex items-center justify-between gap-1">
                                <span id="cho-stat-label-childrens-extra2" class="text-[11px] font-bold uppercase tracking-wider text-white/90 truncate">
                                    Total Female Infants
                                </span>
                                <span id="cho-stat-idx-childrens-extra2" class="text-xs font-black tracking-widest text-white/60 shrink-0">
                                    07
                                </span>
                            </div>
                            <div id="cho-stat-val-childrens-extra2" class="font-money text-3xl sm:text-4xl font-black leading-none text-white tracking-tight mt-1.5">
                                5
                            </div>
                        </div>
                        <div>
                            <div id="cho-stat-divider-childrens-extra2" class="w-full border-t border-white/20 my-1.5"></div>
                            <div id="cho-stat-footer-childrens-extra2" class="flex items-center justify-between text-xs text-white/90 gap-1">
                                <span id="cho-stat-sub-childrens-extra2" class="text-[10px] font-medium text-white/80 truncate">
                                    Female Gender Total
                                </span>
                                <span id="cho-stat-pill-childrens-extra2" class="inline-flex items-center gap-1 text-[10px] font-semibold text-white shrink-0">
                                    <span>♀</span> Female
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Extra Card 08 (Plain with Photo - General Stats Highlight) -->
                <div id="cho-stat-card-coverage-extra2" class="group relative overflow-hidden rounded-2xl sm:rounded-none p-3.5 sm:p-4 bg-slate-900 border-t-4 border-t-amber-400 text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
                    <img loading="lazy" decoding="async" id="cho-stat-bg-img-coverage-extra2"
                         src="<?= asset('images/nip/nip4.webp') ?>"
                         alt="Indicator 08"
                         class="absolute inset-0 w-full h-full object-cover object-center opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-out pointer-events-none" />
                    <div class="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors duration-500 pointer-events-none z-[2]"></div>
                    <div id="cho-stat-overlay-coverage-extra2" class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[4]"></div>
                    <svg id="cho-stat-bg-icon-coverage-extra2" class="absolute right-2 bottom-1.5 w-16 h-16 text-white/25 pointer-events-none transform -rotate-6 z-[5] group-hover:scale-110 group-hover:rotate-0 transition-transform duration-500 ease-out" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-width="2" d="M8.737 8.737a21.49 21.49 0 0 1 3.308-2.724m0 0c3.063-2.026 5.99-2.641 7.331-1.3 1.827 1.828.026 6.591-4.023 10.64-4.049 4.049-8.812 5.85-10.64 4.023-1.33-1.33-.736-4.218 1.249-7.253m6.083-6.11c-3.063-2.026-5.99-2.641-7.331-1.3-1.827 1.828-.026 6.591 4.023 10.64m3.308-9.34a21.497 21.497 0 0 1 3.308 2.724m2.775 3.386c1.985 3.035 2.579 5.923 1.248 7.253-1.336 1.337-4.245.732-7.295-1.275M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"/>
                    </svg>
                    <div id="cho-stat-content-coverage-extra2" class="relative z-10 flex flex-col justify-between h-full">
                        <div>
                            <div id="cho-stat-header-coverage-extra2" class="flex items-center justify-between gap-1">
                                <span id="cho-stat-label-coverage-extra2" class="text-[11px] font-bold uppercase tracking-wider text-white/90 truncate">
                                    Not Yet Completed
                                </span>
                                <span id="cho-stat-idx-coverage-extra2" class="text-xs font-black tracking-widest text-white/60 shrink-0">
                                    08
                                </span>
                            </div>
                            <div id="cho-stat-val-coverage-extra2" class="font-money text-3xl sm:text-4xl font-black leading-none text-white tracking-tight mt-1.5">
                                9
                            </div>
                        </div>
                        <div>
                            <div id="cho-stat-divider-coverage-extra2" class="w-full border-t border-white/20 my-1.5"></div>
                            <div id="cho-stat-footer-coverage-extra2" class="flex items-center justify-between text-xs text-white/90 gap-1">
                                <span id="cho-stat-sub-coverage-extra2" class="text-[10px] font-medium text-white/80 truncate">
                                    Pending ≥1 Dose
                                </span>
                                <span id="cho-stat-pill-coverage-extra2" class="inline-flex items-center gap-1 text-[10px] font-semibold text-white shrink-0">
                                    <span>⏳</span> Pending
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <?php
                $topAntigenCards = [
                    ['id' => 'bcg',  'idx' => '09', 'label' => 'BCG',      'sub' => 'Injected Infants', 'pill' => 'At-Birth', 'img' => 'images/nip/nip1.webp', 'svg' => '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>'],
                    ['id' => 'hepa', 'idx' => '10', 'label' => 'Hepa - B', 'sub' => 'Injected Infants', 'pill' => 'At-Birth', 'img' => 'images/nip/nip2.webp', 'svg' => '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>'],
                ];
                foreach ($topAntigenCards as $card):
                ?>
                <div id="cho-nip2-calc-card-<?= $card['id'] ?>" class="group relative overflow-hidden rounded-2xl sm:rounded-none p-3.5 sm:p-4 bg-slate-900 text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
                    <img loading="lazy" decoding="async"
                         src="<?= asset($card['img']) ?>"
                         alt="<?= e($card['label']) ?>"
                         class="absolute inset-0 w-full h-full object-cover object-center opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-out pointer-events-none" />
                    <div class="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors duration-500 pointer-events-none z-[2]"></div>
                    <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[4]"></div>
                    <svg class="absolute right-2 bottom-1.5 w-16 h-16 text-white/25 pointer-events-none transform -rotate-6 group-hover:scale-110 group-hover:rotate-0 transition-transform duration-500 ease-out z-[5]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <?= $card['svg'] ?>
                    </svg>
                    <div class="relative z-10 flex flex-col justify-between h-full">
                        <div>
                            <div class="flex items-center justify-between gap-1">
                                <span class="text-[11px] font-bold uppercase tracking-wider text-white/90 truncate"><?= e($card['label']) ?></span>
                                <span class="text-xs font-black tracking-widest text-white/60 shrink-0"><?= $card['idx'] ?></span>
                            </div>
                            <div id="cho-nip2-calc-<?= $card['id'] ?>" class="font-money text-3xl sm:text-4xl font-black leading-none text-white tracking-tight mt-1.5">0</div>
                        </div>
                        <div>
                            <div class="w-full border-t border-white/20 my-1.5"></div>
                            <div class="flex items-center justify-between text-xs text-white/90 gap-1">
                                <span class="text-[10px] font-medium text-white/80 truncate"><?= e($card['sub']) ?></span>
                                <span class="inline-flex items-center gap-1 text-[10px] font-semibold text-white shrink-0"><span>💉</span> <?= e($card['pill']) ?></span>
                            </div>
                        </div>
                    </div>
                </div>
                <?php endforeach; ?>

            </div>

            <!-- Row 2: Per-Immunization Injected Calculations (Synced from NIP2 Population TCL) -->
            <div id="cho-nip-stats-grid-antigens2" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-3">
                <?php
                $antigenCards = [
                    ['id' => 'dpt',  'idx' => '11', 'label' => 'DPT-HiB-HepB', 'sub' => 'Injected Doses (1st–3rd)', 'pill' => '3 Doses',  'img' => 'images/nip/nip3.webp', 'svg' => '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 3l4 4M19 5l-4.5 4.5M11.5 6.5l6 6M16.5 11.5l-6.5 6.5H6v-4l6.5-6.5M3 21l3-3"/>'],
                    ['id' => 'opv',  'idx' => '12', 'label' => 'OPV',          'sub' => 'Injected Doses (1st–3rd)', 'pill' => '3 Doses',  'img' => 'images/nip/nip4.webp', 'svg' => '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7.5 19.4c2.6 2.1 6.4 2.1 9 0 2.6-2.1 3.3-5.7 1.6-8.5L13.2 3.6a1.4 1.4 0 00-2.4 0L5.9 10.9c-1.7 2.8-1 6.4 1.6 8.5z"/>'],
                    ['id' => 'pcv',  'idx' => '13', 'label' => 'PCV',          'sub' => 'Injected Doses (1st–3rd)', 'pill' => '3 Doses',  'img' => 'images/nip/nip1.webp', 'svg' => '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>'],
                    ['id' => 'ipv',  'idx' => '14', 'label' => 'IPV',          'sub' => 'Injected Doses (1st–2nd)', 'pill' => '2 Doses',  'img' => 'images/nip/nip2.webp', 'svg' => '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3a12 12 0 008.5 3A12 12 0 0112 21 12 12 0 013.5 6 12 12 0 0012 3zm-3 9l2 2 4-4"/>'],
                    ['id' => 'mcv1', 'idx' => '15', 'label' => 'MCV1 (9 mos)', 'sub' => 'Injected Infants',        'pill' => '1 Dose',   'img' => 'images/nip/nip3.webp', 'svg' => '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>'],
                    ['id' => 'mcv2', 'idx' => '16', 'label' => 'MCV2 (12 mos)','sub' => 'Injected Infants',        'pill' => '1 Dose',   'img' => 'images/nip/nip4.webp', 'svg' => '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"/>'],
                ];
                foreach ($antigenCards as $card):
                ?>
                <div id="cho-nip2-calc-card-<?= $card['id'] ?>" class="group relative overflow-hidden rounded-2xl sm:rounded-none p-3.5 sm:p-4 bg-slate-900 text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
                    <img loading="lazy" decoding="async"
                         src="<?= asset($card['img']) ?>"
                         alt="<?= e($card['label']) ?>"
                         class="absolute inset-0 w-full h-full object-cover object-center opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 ease-out pointer-events-none" />
                    <div class="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors duration-500 pointer-events-none z-[2]"></div>
                    <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[4]"></div>
                    <svg class="absolute right-2 bottom-1.5 w-16 h-16 text-white/25 pointer-events-none transform -rotate-6 group-hover:scale-110 group-hover:rotate-0 transition-transform duration-500 ease-out z-[5]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <?= $card['svg'] ?>
                    </svg>
                    <div class="relative z-10 flex flex-col justify-between h-full">
                        <div>
                            <div class="flex items-center justify-between gap-1">
                                <span class="text-[11px] font-bold uppercase tracking-wider text-white/90 truncate"><?= e($card['label']) ?></span>
                                <span class="text-xs font-black tracking-widest text-white/60 shrink-0"><?= $card['idx'] ?></span>
                            </div>
                            <div id="cho-nip2-calc-<?= $card['id'] ?>" class="font-money text-3xl sm:text-4xl font-black leading-none text-white tracking-tight mt-1.5">0</div>
                        </div>
                        <div>
                            <div class="w-full border-t border-white/20 my-1.5"></div>
                            <div class="flex items-center justify-between text-xs text-white/90 gap-1">
                                <span class="text-[10px] font-medium text-white/80 truncate"><?= e($card['sub']) ?></span>
                                <span class="inline-flex items-center gap-1 text-[10px] font-semibold text-white shrink-0"><span>💉</span> <?= e($card['pill']) ?></span>
                            </div>
                        </div>
                    </div>
                </div>
                <?php endforeach; ?>
            </div>
        </div>
    </div>

    <!-- WIDED BARANGAY SEARCH BAR ON TOP OF SEE MORE (Hidden by default, shown when SEE MORE is clicked) -->
    <div id="cho-nip2-brgy-search-wrap" class="hidden w-full max-w-3xl mx-auto pt-1 relative">
        <label for="cho-nip2-brgy-search" class="sr-only">Search Barangay for Immunization Calculations</label>
        <div class="relative">
            <div class="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-slate-400">
                <svg class="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>
                </svg>
            </div>
            <input type="text"
                   id="cho-nip2-brgy-search"
                   autocomplete="off"
                   class="block w-full ps-10 pe-40 py-3 text-sm text-slate-900 bg-white border border-slate-300 rounded-xl shadow-xs focus:ring-2 focus:ring-cho-blue-600 focus:border-cho-blue-600 placeholder-slate-400"
                   placeholder="Search barangay..." />
            <button type="button"
                    id="cho-nip2-brgy-search-clear"
                    class="hidden absolute inset-y-0 end-[122px] flex items-center px-2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    aria-label="Clear barangay search">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
            </button>
            <button type="button"
                    id="cho-nip2-brgy-toggle"
                    class="absolute inset-y-0 end-[98px] flex items-center px-2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    aria-label="Toggle barangay list">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/>
                </svg>
            </button>
            <button type="button"
                    id="cho-nip2-brgy-search-btn"
                    class="absolute inset-y-1.5 end-1.5 inline-flex items-center justify-center gap-1.5 px-3.5 text-xs font-semibold text-white bg-cho-blue-800 hover:bg-cho-blue-900 focus:ring-4 focus:ring-cho-blue-300/40 rounded-lg shadow-xs hover:shadow-sm active:scale-[0.98] transition-all cursor-pointer">
                <svg class="w-3.5 h-3.5 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>
                </svg>
                <span>Search</span>
            </button>
        </div>
        <div id="cho-nip2-brgy-dropdown"
             class="hidden absolute z-40 mt-1.5 w-full max-h-60 overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-xl divide-y divide-slate-100">
        </div>
    </div>

    <!-- CLICKABLE & HOVERABLE SEE MORE TOGGLE BELOW STATS GRID -->
    <div id="cho-nip-stats-more-wrap2" class="flex items-center justify-center -mt-1 sm:-mt-3">
        <button type="button"
                id="cho-nip-stats-see-more2"
                aria-expanded="false"
                aria-controls="cho-nip-stats-expandable2"
                class="group inline-flex items-center gap-1.5 px-5 py-1.5 sm:px-3 sm:py-1 rounded-full sm:rounded-none bg-white dark:bg-slate-900 sm:bg-transparent border border-slate-200/70 dark:border-slate-700 sm:border-0 shadow-[0_4px_14px_rgba(11,42,91,0.08)] sm:shadow-none text-[11px] sm:text-xs font-extrabold tracking-widest uppercase text-[#0b2a5b] dark:text-sky-300 sm:text-slate-500 hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors duration-200 cursor-pointer select-none cho-pressable">
            <span id="cho-nip-stats-see-more-text2">SEE MORE</span>
            <svg id="cho-nip-stats-see-more-icon2" class="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="m19 9-7 7-7-7"/>
            </svg>
        </button>
    </div>

    <!-- =========================================================================
         NIP QUICK ACCESS INTERACTION GRID: COPIED FROM CHO-SYSTEMS-GRID
         Decreased height for tight, professional action workflows
         ========================================================================= -->
    <div id="cho-nip-systems-section" class="space-y-3 pt-2">
        <!-- Section Header -->
        <div id="cho-nip-systems-header" class="flex items-center justify-between gap-2 px-0.5 sm:px-1">
            <div class="flex items-center gap-2 min-w-0">
                <span aria-hidden="true" class="sm:hidden w-1 self-stretch min-h-[1.8rem] rounded-full bg-[#1d63e6] shrink-0"></span>
                <h2 id="cho-nip-systems-heading" class="text-[11px] leading-tight sm:text-sm font-black sm:font-extrabold font-heading tracking-wide uppercase text-[#0b2a5b] dark:text-sky-300 sm:text-cho-blue-900">
                    NIP Program Data Management &amp; Excel Actions
                </h2>
            </div>
            <span id="cho-nip-systems-sub" class="text-right text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 shrink-0 leading-tight">
                <span class="block sm:inline">Uploaded Workbook:</span>
                <button type="button" id="cho-nip-active-file-btn" title="Click to copy workbook path" class="cursor-pointer hover:underline"><code id="cho-nip-active-file-code" class="text-[#1360b3] dark:text-sky-400 font-semibold sm:font-mono font-sans">None</code></button>
            </span>
        </div>

        <!-- Flowbite Loading Skeleton for #cho-systems-grid -->
        <div id="cho-systems-grid-skeleton" role="status" class="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5 animate-pulse">
            <div class="overflow-hidden h-full flex items-center justify-between gap-1.5 sm:gap-3 p-2.5 sm:p-4 bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 rounded-2xl shadow-xs">
                <div class="flex-1 min-w-0 space-y-2">
                    <div class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-slate-200 dark:bg-slate-700"></div>
                    <div class="h-3 sm:h-3.5 bg-slate-200 dark:bg-slate-700 rounded-full w-3/4"></div>
                    <div class="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full w-5/6"></div>
                </div>
                <div class="shrink-0 w-9 h-9 sm:w-18 sm:h-16 rounded-xl bg-slate-100 dark:bg-slate-800"></div>
            </div>
            <div class="overflow-hidden h-full flex items-center justify-between gap-1.5 sm:gap-3 p-2.5 sm:p-4 bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 rounded-2xl shadow-xs">
                <div class="flex-1 min-w-0 space-y-2">
                    <div class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-slate-200 dark:bg-slate-700"></div>
                    <div class="h-3 sm:h-3.5 bg-slate-200 dark:bg-slate-700 rounded-full w-2/3"></div>
                    <div class="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full w-4/5"></div>
                </div>
                <div class="shrink-0 w-9 h-9 sm:w-18 sm:h-16 rounded-xl bg-slate-100 dark:bg-slate-800"></div>
            </div>
            <div class="hidden lg:flex overflow-hidden h-full items-center justify-between gap-3 p-4 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-xs">
                <div class="flex-1 min-w-0 space-y-2.5">
                    <div class="w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-700"></div>
                    <div class="h-3.5 bg-slate-200 dark:bg-slate-700 rounded-full w-3/4"></div>
                    <div class="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full w-5/6"></div>
                </div>
                <div class="shrink-0 w-18 h-16 rounded-xl bg-slate-100 dark:bg-slate-800"></div>
            </div>
            <span class="sr-only">Loading NIP program actions...</span>
        </div>

        <!-- 2-Column Mobile / 3-Column Desktop Grid matching reference & cho-systems-grid -->
        <div id="cho-systems-grid" class="hidden grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5">

            <!-- Card 1 (Left): Update Regional Population Registry via CSV Import -->
            <button type="button" 
                    id="cho-nip-action-generate-card" 
                    data-cho-drawer-target="drawer-nip-generate" 
                    data-drawer-placement="right" 
                    aria-controls="drawer-nip-generate" 
                    class="group relative overflow-hidden h-full flex items-center justify-between gap-1.5 sm:gap-3 p-2.5 sm:p-4 bg-white dark:bg-slate-900 hover:bg-slate-50/80 dark:hover:bg-slate-800/80 border border-slate-200/70 dark:border-slate-800 sm:border-slate-200/90 hover:border-slate-300 rounded-2xl shadow-[0_4px_14px_rgba(11,42,91,0.06)] sm:shadow-xs hover:shadow-md transition-[background-color,border-color,box-shadow,transform] duration-200 ease-out text-left w-full cursor-pointer cho-pressable">
                <div id="cho-nip-action-left-generate" class="flex items-start sm:flex-col sm:items-stretch gap-1.5 sm:gap-2 flex-1 min-w-0">
                    <div id="cho-nip-action-icon-generate" class="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-sky-50 dark:bg-sky-900/50 text-sky-600 dark:text-sky-300 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                        <svg class="w-3.5 h-3.5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2 1.5 3 3.5 3h9c2 0 3.5-1 3.5-3V7c0-2-1.5-3-3.5-3h-9C5.5 4 4 5 4 7z"/>
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m-6-8h2"/>
                        </svg>
                    </div>
                    <div id="cho-nip-action-text-generate" class="min-w-0 flex-1 sm:flex-none w-full">
                        <h3 id="cho-nip-action-title-generate" class="text-[10.5px] leading-[1.2] sm:text-[15px] xl:text-base sm:leading-snug font-bold text-[#0b2a5b] dark:text-white sm:text-slate-900 group-hover:text-cho-blue-700 dark:group-hover:text-sky-300 transition-colors line-clamp-2">
                            Update Population Registry
                        </h3>
                        <p id="cho-nip-action-desc-generate" class="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 leading-snug mt-0.5 sm:mt-1 line-clamp-1 sm:line-clamp-2">
                            Import .csv to update Regional Population table
                        </p>
                    </div>
                </div>
                <div id="cho-nip-action-img-wrap-generate" class="shrink-0 w-8 h-8 sm:w-20 sm:h-14 xl:w-24 xl:h-16 rounded-lg sm:rounded-xl bg-slate-50/80 dark:bg-slate-800/70 sm:bg-transparent flex items-center justify-center p-0.5 sm:p-1">
                    <img id="cho-nip-action-img-generate" src="<?= asset('images/systems/nip-preview.svg') ?>" alt="Update Population Registry" class="w-full h-full object-contain rounded-lg group-hover:scale-105 transition-transform duration-200 ease-out" />
                </div>
            </button>

            <!-- Card 2 (Right): Fetch Regional Data & Update Local Population Table -->
            <button type="button" 
                    id="cho-nip-action-load-card" 
                    data-cho-drawer-target="drawer-nip-load" 
                    data-drawer-placement="right" 
                    aria-controls="drawer-nip-load" 
                    class="group relative overflow-hidden h-full flex items-center justify-between gap-1.5 sm:gap-3 p-2.5 sm:p-4 bg-white dark:bg-slate-900 hover:bg-slate-50/80 dark:hover:bg-slate-800/80 border border-slate-200/70 dark:border-slate-800 sm:border-slate-200/90 hover:border-slate-300 rounded-2xl shadow-[0_4px_14px_rgba(11,42,91,0.06)] sm:shadow-xs hover:shadow-md transition-[background-color,border-color,box-shadow,transform] duration-200 ease-out text-left w-full cursor-pointer cho-pressable">
                <div id="cho-nip-action-left-load" class="flex items-start sm:flex-col sm:items-stretch gap-1.5 sm:gap-2 flex-1 min-w-0">
                    <div id="cho-nip-action-icon-load" class="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-emerald-50 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                        <svg class="w-3.5 h-3.5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/>
                        </svg>
                    </div>
                    <div id="cho-nip-action-text-load" class="min-w-0 flex-1 sm:flex-none w-full">
                        <h3 id="cho-nip-action-title-load" class="text-[10.5px] leading-[1.2] sm:text-[15px] xl:text-base sm:leading-snug font-bold text-[#0b2a5b] dark:text-white sm:text-slate-900 group-hover:text-cho-blue-700 dark:group-hover:text-sky-300 transition-colors line-clamp-2">
                            Fetch Regional to Population
                        </h3>
                        <p id="cho-nip-action-desc-load" class="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 leading-snug mt-0.5 sm:mt-1 line-clamp-1 sm:line-clamp-2">
                            Fetch Regional data and update Local Population table
                        </p>
                    </div>
                </div>
                <div id="cho-nip-action-img-wrap-load" class="shrink-0 w-8 h-8 sm:w-16 sm:h-16 xl:w-18 xl:h-18 rounded-lg sm:rounded-xl bg-slate-50/80 dark:bg-slate-800/70 sm:bg-transparent flex items-center justify-center p-0.5 sm:p-1">
                    <img id="cho-nip-action-img-load" src="<?= asset('images/icons/generate.svg') ?>" alt="Fetch Regional to Population" class="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200 ease-out" />
                </div>
            </button>

            <!-- Card 3: Reset Quarter Raw Inputs -->
            <button type="button" 
                    id="cho-nip-action-reset-card" 
                    data-cho-drawer-target="drawer-nip-reset" 
                    data-drawer-placement="right" 
                    aria-controls="drawer-nip-reset" 
                    class="group relative overflow-hidden h-full flex items-center justify-between gap-1.5 sm:gap-3 p-2.5 sm:p-4 bg-white dark:bg-slate-900 hover:bg-slate-50/80 dark:hover:bg-slate-800/80 border border-slate-200/70 dark:border-slate-800 sm:border-slate-200/90 hover:border-slate-300 rounded-2xl shadow-[0_4px_14px_rgba(11,42,91,0.06)] sm:shadow-xs hover:shadow-md transition-[background-color,border-color,box-shadow,transform] duration-200 ease-out text-left w-full cursor-pointer cho-pressable">
                <div id="cho-nip-action-left-reset" class="flex items-start sm:flex-col sm:items-stretch gap-1.5 sm:gap-2 flex-1 min-w-0">
                    <div id="cho-nip-action-icon-reset" class="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-amber-50 dark:bg-amber-900/50 text-amber-600 dark:text-amber-300 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                        <svg class="w-3.5 h-3.5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                        </svg>
                    </div>
                    <div id="cho-nip-action-text-reset" class="min-w-0 flex-1 sm:flex-none w-full">
                        <h3 id="cho-nip-action-title-reset" class="text-[10.5px] leading-[1.2] sm:text-[15px] xl:text-base sm:leading-snug font-bold text-[#0b2a5b] dark:text-white sm:text-slate-900 group-hover:text-cho-blue-700 dark:group-hover:text-sky-300 transition-colors line-clamp-2">
                            Quarter Input Reset Tool
                        </h3>
                        <p id="cho-nip-action-desc-reset" class="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 leading-snug mt-0.5 sm:mt-1 line-clamp-1 sm:line-clamp-2">
                            Clear Q1–Q4 raw entries safely by date
                        </p>
                    </div>
                </div>
                <div id="cho-nip-action-img-wrap-reset" class="shrink-0 w-8 h-8 sm:w-16 sm:h-16 xl:w-18 xl:h-18 rounded-lg sm:rounded-xl bg-slate-50/80 dark:bg-slate-800/70 sm:bg-transparent flex items-center justify-center p-0.5 sm:p-1">
                    <img id="cho-nip-action-img-reset" src="<?= asset('images/icons/reset.svg') ?>" alt="Reset Quarter" class="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200 ease-out" />
                </div>
            </button>

            <!-- Card 4: Direct Export Master Workbook (Formula Intact Download) -->
            <a href="<?= url('/api/v1/nip/download?file=MARAWI+NIP+DATA+-+UPGRADED.xlsx') ?>" 
               id="cho-nip-action-download-card" 
               class="group relative overflow-hidden h-full flex items-center justify-between gap-1.5 sm:gap-3 p-2.5 sm:p-4 bg-white dark:bg-slate-900 hover:bg-slate-50/80 dark:hover:bg-slate-800/80 border border-slate-200/70 dark:border-slate-800 sm:border-slate-200/90 hover:border-slate-300 rounded-2xl shadow-[0_4px_14px_rgba(11,42,91,0.06)] sm:shadow-xs hover:shadow-md transition-[background-color,border-color,box-shadow,transform] duration-200 ease-out cho-pressable">
                <div id="cho-nip-action-left-download" class="flex items-start sm:flex-col sm:items-stretch gap-1.5 sm:gap-2 flex-1 min-w-0">
                    <div id="cho-nip-action-icon-download" class="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-blue-50 dark:bg-blue-900/50 text-blue-600 dark:text-sky-300 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                        <svg class="w-3.5 h-3.5 sm:w-5 sm:h-5 text-blue-600 dark:text-sky-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                        </svg>
                    </div>
                    <div id="cho-nip-action-text-download" class="min-w-0 flex-1 sm:flex-none w-full">
                        <h3 id="cho-nip-action-title-download" class="text-[10.5px] leading-[1.2] sm:text-[15px] xl:text-base sm:leading-snug font-bold text-[#0b2a5b] dark:text-white sm:text-slate-900 group-hover:text-cho-blue-700 dark:group-hover:text-sky-300 transition-colors line-clamp-2">
                            Save Workbook (.xlsx)
                        </h3>
                        <p id="cho-nip-action-desc-download" class="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 leading-snug mt-0.5 sm:mt-1 line-clamp-1 sm:line-clamp-2">
                            Save updated formula-intact Excel file
                        </p>
                    </div>
                </div>
                <div id="cho-nip-action-img-wrap-download" class="shrink-0 w-8 h-8 sm:w-16 sm:h-16 xl:w-18 xl:h-18 rounded-lg sm:rounded-xl bg-slate-50/80 dark:bg-slate-800/70 sm:bg-transparent flex items-center justify-center p-0.5 sm:p-1">
                    <img id="cho-nip-action-img-download" src="<?= asset('images/icons/export.svg') ?>" alt="Export Master" class="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200 ease-out" />
                </div>
            </a>

            <!-- Card 5: Upload Updated Field Sheet -->
            <button type="button" 
                    id="cho-nip-action-upload-card" 
                    data-cho-drawer-target="drawer-nip-upload" 
                    data-drawer-placement="right" 
                    aria-controls="drawer-nip-upload" 
                    class="group relative overflow-hidden h-full flex items-center justify-between gap-1.5 sm:gap-3 p-2.5 sm:p-4 bg-white dark:bg-slate-900 hover:bg-slate-50/80 dark:hover:bg-slate-800/80 border border-slate-200/70 dark:border-slate-800 sm:border-slate-200/90 hover:border-slate-300 rounded-2xl shadow-[0_4px_14px_rgba(11,42,91,0.06)] sm:shadow-xs hover:shadow-md transition-[background-color,border-color,box-shadow,transform] duration-200 ease-out text-left w-full cursor-pointer cho-pressable">
                <div id="cho-nip-action-left-upload" class="flex items-start sm:flex-col sm:items-stretch gap-1.5 sm:gap-2 flex-1 min-w-0">
                    <div id="cho-nip-action-icon-upload" class="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-teal-50 dark:bg-teal-900/50 text-teal-600 dark:text-teal-300 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                        <svg class="w-3.5 h-3.5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
                        </svg>
                    </div>
                    <div id="cho-nip-action-text-upload" class="min-w-0 flex-1 sm:flex-none w-full">
                        <h3 id="cho-nip-action-title-upload" class="text-[10.5px] leading-[1.2] sm:text-[15px] xl:text-base sm:leading-snug font-bold text-[#0b2a5b] dark:text-white sm:text-slate-900 group-hover:text-cho-blue-700 dark:group-hover:text-sky-300 transition-colors line-clamp-2">
                            Upload Updated Workbook
                        </h3>
                        <p id="cho-nip-action-desc-upload" class="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 leading-snug mt-0.5 sm:mt-1 line-clamp-1 sm:line-clamp-2">
                            Sync raw inputs from health stations
                        </p>
                    </div>
                </div>
                <div id="cho-nip-action-img-wrap-upload" class="shrink-0 w-8 h-8 sm:w-16 sm:h-16 xl:w-18 xl:h-18 rounded-lg sm:rounded-xl bg-slate-50/80 dark:bg-slate-800/70 sm:bg-transparent flex items-center justify-center p-0.5 sm:p-1">
                    <img id="cho-nip-action-img-upload" src="<?= asset('images/icons/upload.svg') ?>" alt="Upload Workbook" class="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200 ease-out" />
                </div>
            </button>

            <!-- Card 6: 74 Barangay Population Baseline Master -->
            <div id="cho-nip-action-census-card" 
                 class="group relative overflow-hidden h-full flex items-center justify-between gap-1.5 sm:gap-3 p-2.5 sm:p-4 bg-white dark:bg-slate-900 hover:bg-slate-50/80 dark:hover:bg-slate-800/80 border border-slate-200/70 dark:border-slate-800 sm:border-slate-200/90 hover:border-slate-300 rounded-2xl shadow-[0_4px_14px_rgba(11,42,91,0.06)] sm:shadow-xs transition-[background-color,border-color,box-shadow] duration-200 ease-out">
                <div id="cho-nip-action-left-census" class="flex items-start sm:flex-col sm:items-stretch gap-1.5 sm:gap-2 flex-1 min-w-0">
                    <div id="cho-nip-action-icon-census" class="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-rose-50 dark:bg-rose-900/50 text-rose-600 dark:text-rose-300 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                        <svg class="w-3.5 h-3.5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                        </svg>
                    </div>
                    <div id="cho-nip-action-text-census" class="min-w-0 flex-1 sm:flex-none w-full">
                        <h3 id="cho-nip-action-title-census" class="text-[10.5px] leading-[1.2] sm:text-[15px] xl:text-base sm:leading-snug font-bold text-[#0b2a5b] dark:text-white sm:text-slate-900 group-hover:text-cho-blue-700 dark:group-hover:text-sky-300 transition-colors line-clamp-2">
                            74 Barangay Cohorts
                        </h3>
                        <p id="cho-nip-action-desc-census" class="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 leading-snug mt-0.5 sm:mt-1 line-clamp-1 sm:line-clamp-2">
                            4 CHO Catchments &amp; Target Matrix
                        </p>
                    </div>
                </div>
                <div id="cho-nip-action-img-wrap-census" class="shrink-0 w-8 h-8 sm:w-16 sm:h-16 xl:w-18 xl:h-18 rounded-lg sm:rounded-xl bg-slate-50/80 dark:bg-slate-800/70 sm:bg-transparent flex items-center justify-center p-0.5 sm:p-1">
                    <img id="cho-nip-action-img-census" src="<?= asset('images/icons/census.svg') ?>" alt="Barangay Master" class="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200 ease-out" />
                </div>
            </div>

        </div>
    </div>

    <!-- =========================================================================
         ANALYTICS CANVAS & WORKSPACE PREVIEW
         Default: Empty Placeholder Canvas (#cho-nip-canvas-card)
         When Excel Loaded: Swapped with Dynamic Interactive Charts Grid (#cho-nip-charts-container)
         ========================================================================= -->
    <!-- Placeholder Canvas (Kept hidden by default; dashboard hydrates directly from MySQL/mock state) -->
    <div id="cho-nip-canvas-card" class="hidden min-h-[44dvh] flex flex-col items-center justify-center p-6 sm:p-8 bg-slate-50/70 dark:bg-slate-900/70 border border-slate-200/90 dark:border-slate-800 rounded-2xl sm:rounded-xl shadow-xs text-center space-y-3">
        <div id="cho-nip-canvas-icon-wrap" class="w-12 h-12 rounded-xl bg-white text-slate-600 border border-slate-200/80 shadow-xs flex items-center justify-center">
            <svg id="cho-nip-canvas-icon" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
            </svg>
        </div>
        <div id="cho-nip-canvas-heading-wrap">
            <h2 id="cho-nip-canvas-heading" class="text-base sm:text-lg font-bold text-slate-800">
                NIP Specialized Analytics & Antigen Coverage Canvas
            </h2>
            <p id="cho-nip-canvas-text" class="text-xs sm:text-sm text-slate-500 max-w-lg mt-1">
                Connected to <code class="px-1.5 py-0.5 bg-white text-slate-700 border border-slate-200 rounded font-mono text-xs">d:/laragon/www/SHEETS</code>. Load or drop an Excel workbook using <strong class="text-slate-700 font-semibold">Load Active Sheet</strong> to inspect 18 antigens, quarter trends, and catchment quotas.
            </p>
        </div>
        <button type="button" 
                data-cho-drawer-target="drawer-nip-load" 
                class="mt-2 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-cho-blue-900 bg-white hover:bg-slate-50 border border-slate-200/90 rounded-lg shadow-xs transition-colors cursor-pointer">
            <svg class="w-4 h-4 text-cho-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/>
            </svg>
            <span>Scan & Load Excel Sheet</span>
        </button>
    </div>

    <!-- Flowbite Charts Skeleton (Mirrors Enlarged Full-Width Default | Switches to 2x1 Grid if preferred) -->
    <div id="cho-nip-charts-skeleton" class="hidden grid grid-cols-1 lg:grid-cols-12 gap-4">
        <!-- Top Action Button Skeleton -->
        <div role="status" class="lg:col-span-12 hidden sm:flex justify-end animate-pulse">
            <div class="h-8 bg-slate-200 rounded-lg w-24"></div>
            <span class="sr-only">Loading chart controls...</span>
        </div>

        <!-- Top Charts Skeleton: Enlarged Full-Width (default) or 2x1 Grid -->
        <div id="cho-nip-charts-skeleton-top" class="lg:col-span-12 flex flex-col gap-4">
            <!-- Chart 1 Skeleton: 18 Antigens -->
            <div id="cho-nip-charts-skeleton-1" role="status" class="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-6 shadow-xs animate-pulse space-y-4">
                <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div class="space-y-2">
                        <div class="h-4 bg-slate-200 rounded-full w-56"></div>
                        <div class="h-2.5 bg-slate-100 rounded-full w-40"></div>
                    </div>
                    <div class="h-6 bg-slate-200 rounded-lg w-28"></div>
                </div>
                <div class="space-y-4 py-4">
                    <div class="flex items-center gap-3"><div class="h-2.5 bg-slate-200 rounded-full w-20 shrink-0"></div><div class="flex-1 flex items-center pl-10"><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div><div class="h-0.5 bg-slate-200 flex-1"></div><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div></div></div>
                    <div class="flex items-center gap-3"><div class="h-2.5 bg-slate-200 rounded-full w-24 shrink-0"></div><div class="flex-1 flex items-center pl-6"><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div><div class="h-0.5 bg-slate-200 flex-1"></div><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div></div></div>
                    <div class="flex items-center gap-3"><div class="h-2.5 bg-slate-200 rounded-full w-20 shrink-0"></div><div class="flex-1 flex items-center pl-14"><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div><div class="h-0.5 bg-slate-200 flex-1"></div><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div></div></div>
                    <div class="flex items-center gap-3"><div class="h-2.5 bg-slate-200 rounded-full w-24 shrink-0"></div><div class="flex-1 flex items-center pl-8"><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div><div class="h-0.5 bg-slate-200 flex-1"></div><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div></div></div>
                    <div class="flex items-center gap-3"><div class="h-2.5 bg-slate-200 rounded-full w-20 shrink-0"></div><div class="flex-1 flex items-center pl-12"><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div><div class="h-0.5 bg-slate-200 flex-1"></div><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div></div></div>
                    <div class="flex items-center gap-3"><div class="h-2.5 bg-slate-200 rounded-full w-24 shrink-0"></div><div class="flex-1 flex items-center pl-16"><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div><div class="h-0.5 bg-slate-200 flex-1"></div><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div></div></div>
                </div>
                <div class="pt-3 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    <div class="h-16 bg-slate-200 rounded-xl"></div>
                    <div class="h-16 bg-slate-200 rounded-xl"></div>
                    <div class="h-16 bg-slate-200 rounded-xl hidden sm:block"></div>
                </div>
                <span class="sr-only">Loading dumbbell chart...</span>
            </div>

            <!-- Chart 2 Skeleton: Barangay FIC Cluster Bar -->
            <div id="cho-nip-charts-skeleton-2" role="status" class="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-6 shadow-xs animate-pulse space-y-4">
                <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div class="space-y-2">
                        <div class="h-4 bg-slate-200 rounded-full w-48"></div>
                        <div class="h-2.5 bg-slate-100 rounded-full w-36"></div>
                    </div>
                    <div class="h-6 bg-slate-200 rounded-lg w-24"></div>
                </div>
                <div class="flex items-end justify-between gap-3 h-52 pt-4 px-2">
                    <div class="flex-1 flex items-end gap-1 h-full"><div class="w-1/2 bg-slate-200 rounded-t-md h-3/4"></div><div class="w-1/2 bg-slate-300 rounded-t-md h-2/3"></div></div>
                    <div class="flex-1 flex items-end gap-1 h-full"><div class="w-1/2 bg-slate-200 rounded-t-md h-5/6"></div><div class="w-1/2 bg-slate-300 rounded-t-md h-3/4"></div></div>
                    <div class="flex-1 flex items-end gap-1 h-full"><div class="w-1/2 bg-slate-200 rounded-t-md h-full"></div><div class="w-1/2 bg-slate-300 rounded-t-md h-4/5"></div></div>
                    <div class="flex-1 flex items-end gap-1 h-full"><div class="w-1/2 bg-slate-200 rounded-t-md h-1/2"></div><div class="w-1/2 bg-slate-300 rounded-t-md h-2/5"></div></div>
                    <div class="flex-1 flex items-end gap-1 h-full"><div class="w-1/2 bg-slate-200 rounded-t-md h-4/5"></div><div class="w-1/2 bg-slate-300 rounded-t-md h-3/5"></div></div>
                </div>
                <div class="pt-3 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <div class="h-16 bg-slate-200 rounded-xl"></div>
                    <div class="h-16 bg-slate-200 rounded-xl"></div>
                    <div class="h-16 bg-slate-200 rounded-xl hidden sm:block"></div>
                    <div class="h-16 bg-slate-200 rounded-xl hidden sm:block"></div>
                </div>
                <span class="sr-only">Loading cluster bar chart...</span>
            </div>
        </div>

        <!-- Bottom Grid Skeleton: Table Chart (lg:col-span-8) + Enlarged Pie Chart (lg:col-span-4) -->
        <div class="lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div role="status" class="lg:col-span-8 bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 shadow-xs animate-pulse space-y-3">
                <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div><div class="h-4 bg-slate-200 rounded-full w-52 mb-2"></div><div class="h-2.5 bg-slate-100 rounded-full w-44"></div></div>
                    <div class="h-6 bg-slate-200 rounded-lg w-24"></div>
                </div>
                <div class="space-y-2 pt-1">
                    <div class="h-9 bg-slate-200 rounded-lg w-full"></div>
                    <div class="h-8 bg-slate-100 rounded-md w-full"></div>
                    <div class="h-8 bg-slate-100 rounded-md w-full"></div>
                    <div class="h-8 bg-slate-100 rounded-md w-full"></div>
                    <div class="h-8 bg-slate-100 rounded-md w-full"></div>
                    <div class="h-8 bg-slate-100 rounded-md w-full"></div>
                    <div class="h-8 bg-slate-200/80 rounded-lg w-full"></div>
                </div>
                <span class="sr-only">Loading catchment share table chart...</span>
            </div>
            <div role="status" class="lg:col-span-4 bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 shadow-xs animate-pulse flex flex-col justify-between space-y-4">
                <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div><div class="h-4 bg-slate-200 rounded-full w-40 mb-2"></div><div class="h-2.5 bg-slate-100 rounded-full w-28"></div></div>
                    <div class="h-6 bg-slate-200 rounded-lg w-12"></div>
                </div>
                <div class="flex-1 flex flex-col items-center justify-center gap-5 py-6">
                    <div class="w-48 h-48 rounded-full bg-slate-200"></div>
                    <div class="flex items-center gap-5"><div class="h-3 bg-slate-200 rounded-full w-24"></div><div class="h-3 bg-slate-200 rounded-full w-20"></div></div>
                </div>
                <span class="sr-only">Loading pie chart...</span>
            </div>
        </div>
    </div>

    <!-- Charts Container (Visible immediately when hydrated from Database / Mock state) -->
    <div id="cho-nip-charts-container" class="space-y-4">

        <!-- Main Charts Grid -->
        <div id="cho-nip-charts-grid" class="grid grid-cols-1 lg:grid-cols-12 items-start gap-4">
            <!-- Top Chart Switcher Container (Default: Enlarged Full-Width | Optional: 2x1 Grid) -->
            <div id="cho-nip-chart-slidebar" data-expanded="true" class="lg:col-span-12 w-full min-w-0 space-y-2.5">
                <!-- Chart Switcher Button Row -->
                <div id="chart-switcher-bar" class="hidden sm:flex flex-wrap items-center justify-end gap-2">
                    <button type="button"
                            id="cho-nip-chart-expand-btn"
                            aria-expanded="true"
                            aria-label="Switch back to 2x1 grid view"
                            title="Back to 2x1 Grid"
                            class="group inline-flex items-center gap-1.5 px-3.5 sm:px-3 py-1.5 rounded-full sm:rounded-lg bg-[#0c254a] hover:bg-[#081a36] sm:bg-slate-800 sm:hover:bg-slate-900 text-white border border-[#0c254a] sm:border-slate-800 text-[11px] sm:text-xs font-bold shadow-[0_6px_16px_rgba(12,37,74,0.22)] sm:shadow-xs transition-colors duration-200 cursor-pointer cho-pressable">
                        <svg id="cho-nip-chart-expand-icon" class="w-3.5 h-3.5 hidden shrink-0 text-current group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/>
                        </svg>
                        <svg id="cho-nip-chart-collapse-icon" class="w-3.5 h-3.5 shrink-0 text-current group-hover:scale-95 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M9 9V4m0 5H4m5 0L3 3m12 6V4m0 5h5m-5 0l6-6M9 15v5m0-5H4m5 0l-6 6m12-6v5m0-5h5m-5 0l6 6"/>
                        </svg>
                        <span id="cho-nip-chart-expand-btn-label">2x1 Grid</span>
                    </button>
                </div>

                <!-- Slides Wrapper: Enlarged Full-Width in default, 2x1 Grid when toggled -->
                <div id="cho-nip-chart-slides-wrap" class="flex flex-col gap-4">
                <!-- Chart 1 Card: 18 Antigens Coverage Performance (Grouped Bar Chart) -->
                <div id="cho-nip-chart-slide-1"
                     aria-hidden="false"
                     class="w-full min-w-0 overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 sm:border-slate-200/90 rounded-2xl sm:rounded-xl p-3.5 sm:p-6 shadow-[0_6px_20px_rgba(11,42,91,0.06)] sm:shadow-xs flex flex-col gap-3.5 sm:gap-4 transition-all duration-300 ease-out opacity-100">
                    <!-- Chart 1 Header -->
                    <div id="chart-1-antigens-header" class="flex flex-row items-start justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                        <div class="flex items-start gap-2 min-w-0">
                            <svg class="sm:hidden w-5 h-5 text-[#0b2a5b] dark:text-sky-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M5 12a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0v-6a1 1 0 0 1 1-1Zm7-7a1 1 0 0 1 1 1v13a1 1 0 1 1-2 0V6a1 1 0 0 1 1-1Zm7 4a1 1 0 0 1 1 1v9a1 1 0 1 1-2 0v-9a1 1 0 0 1 1-1Z"/>
                            </svg>
                            <div id="chart-1-antigens-title-wrap" class="min-w-0">
                                <h3 data-i18n="nip.charts.antigensTitle" class="text-[13px] leading-snug sm:text-base font-extrabold sm:font-bold text-[#0b2a5b] dark:text-white sm:text-slate-800">
                                    18 Antigens Routine Immunization Performance
                                </h3>
                                <p data-i18n="nip.charts.antigensSubtitle" class="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                    Grouped Bar Chart &bull; Yearly Antigen Comparison (2025 vs 2026)
                                </p>
                            </div>
                        </div>
                        <span class="self-start text-[10px] sm:text-xs font-bold sm:font-semibold px-2.5 py-1 bg-[#e9effc] dark:bg-sky-900/50 text-[#173b82] dark:text-sky-200 sm:bg-slate-100 sm:text-slate-700 rounded-full sm:rounded-lg whitespace-nowrap shrink-0">
                            Coverage Benchmark: 95%
                        </span>
                    </div>

                    <!-- Chart 1 Canvas: Scrollable Grouped Bar Chart (expanded to fill gap, scroll for more) -->
                    <div id="cho-nip-antigens-chart" style="height: 430px; max-height: 430px; min-height: 430px; overflow-y: auto; overflow-x: hidden;" class="w-full min-w-0 pr-1">
                        <!-- Chart 1 Initial Dumbbell Skeleton -->
                        <div id="chart-1-antigens-skeleton" role="status" class="animate-pulse space-y-4 py-4">
                            <div class="flex items-center gap-4"><div class="h-2.5 bg-slate-200 rounded-full w-24 sm:w-28 shrink-0"></div><div class="flex-1 flex items-center pl-12 sm:pl-24"><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div><div class="h-0.5 bg-slate-200 flex-1"></div><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div></div></div>
                            <div class="flex items-center gap-4"><div class="h-2.5 bg-slate-200 rounded-full w-20 sm:w-28 shrink-0"></div><div class="flex-1 flex items-center pl-8 sm:pl-16"><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div><div class="h-0.5 bg-slate-200 flex-1"></div><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div></div></div>
                            <div class="flex items-center gap-4"><div class="h-2.5 bg-slate-200 rounded-full w-24 sm:w-28 shrink-0"></div><div class="flex-1 flex items-center pl-16 sm:pl-32"><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div><div class="h-0.5 bg-slate-200 flex-1"></div><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div></div></div>
                            <div class="flex items-center gap-4"><div class="h-2.5 bg-slate-200 rounded-full w-20 sm:w-28 shrink-0"></div><div class="flex-1 flex items-center pl-6 sm:pl-12"><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div><div class="h-0.5 bg-slate-200 flex-1"></div><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div></div></div>
                            <div class="flex items-center gap-4"><div class="h-2.5 bg-slate-200 rounded-full w-24 sm:w-28 shrink-0"></div><div class="flex-1 flex items-center pl-20 sm:pl-36"><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div><div class="h-0.5 bg-slate-200 flex-1"></div><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div></div></div>
                            <div class="flex items-center gap-4"><div class="h-2.5 bg-slate-200 rounded-full w-20 sm:w-28 shrink-0"></div><div class="flex-1 flex items-center pl-10 sm:pl-20"><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div><div class="h-0.5 bg-slate-200 flex-1"></div><div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div></div></div>
                            <span class="sr-only">Loading dumbbell chart...</span>
                        </div>
                    </div>

                    <!-- Chart 1 Snapshot Section: Vaccine Coverage (2025 vs 2026) by Age Group -->
                    <div id="cho-nip-annual-target-section" class="mt-auto pt-3 border-t border-slate-100 space-y-3">
                        <div id="chart-1-annual-target-header" class="flex items-center justify-between gap-2">
                            <span id="cho-nip-coverage-title" class="text-[11px] font-bold uppercase tracking-wider text-slate-700">Vaccine Coverage &mdash; 2025 vs 2026</span>
                            <span class="text-[11px] font-medium text-slate-400">By Infant Age Group</span>
                        </div>
                        <div id="cho-nip-annual-target-grid" class="space-y-4 max-h-[460px] overflow-y-auto pr-1">
                            <!-- Chart 1 Snapshot Cards Skeleton -->
                            <div class="h-4 bg-slate-200 rounded-full w-44 animate-pulse"></div>
                            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <div id="chart-1-snap-skel-1" role="status" class="animate-pulse h-28 bg-slate-200 rounded-xl"><span class="sr-only">Loading...</span></div>
                                <div id="chart-1-snap-skel-2" class="animate-pulse h-28 bg-slate-200 rounded-xl"></div>
                                <div id="chart-1-snap-skel-3" class="animate-pulse h-28 bg-slate-200 rounded-xl"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Chart 2 Card: Barangay FIC Distribution (Cluster Bar Graph) -->
                <div id="cho-nip-chart-slide-2"
                     aria-hidden="false"
                     class="w-full min-w-0 overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 sm:border-slate-200/90 rounded-2xl sm:rounded-xl p-3.5 sm:p-6 shadow-[0_6px_20px_rgba(11,42,91,0.06)] sm:shadow-xs flex flex-col gap-3.5 sm:gap-4 transition-all duration-300 ease-out opacity-100">
                    <!-- Chart 2 Header -->
                    <div id="chart-2-catchments-header" class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-slate-100">
                        <div id="chart-2-catchments-title-wrap" class="min-w-0">
                            <h3 data-i18n="nip.charts.catchmentsTitle" class="text-sm sm:text-base font-bold text-slate-800">
                                Barangay FIC Distribution
                            </h3>
                            <p data-i18n="nip.charts.catchmentsSubtitle" class="text-xs text-slate-500 mt-0.5">
                                Cluster Bar Graph &bull; Children Count &amp; Auto-Sync FIC
                            </p>
                        </div>
                        <span class="self-start sm:self-auto text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap shrink-0">
                            Auto-Sync FIC
                        </span>
                    </div>

                    <!-- Chart 2 Switch-Time Loading Skeleton (Cluster Bar + 2x4 Snapshot Cards) -->
                    <div id="cho-nip-slide2-skeleton" role="status" class="hidden animate-pulse space-y-4">
                        <div id="chart-2-cluster-skel-bars" class="flex items-end justify-between gap-4 sm:gap-6 h-72 sm:h-96 pt-8 pb-4 px-2">
                            <div class="flex-1 flex items-end gap-1.5 h-full"><div class="w-1/2 bg-slate-200 rounded-t-md h-3/4"></div><div class="w-1/2 bg-slate-300 rounded-t-md h-2/3"></div></div>
                            <div class="flex-1 flex items-end gap-1.5 h-full"><div class="w-1/2 bg-slate-200 rounded-t-md h-5/6"></div><div class="w-1/2 bg-slate-300 rounded-t-md h-3/4"></div></div>
                            <div class="flex-1 flex items-end gap-1.5 h-full"><div class="w-1/2 bg-slate-200 rounded-t-md h-full"></div><div class="w-1/2 bg-slate-300 rounded-t-md h-5/6"></div></div>
                            <div class="flex-1 flex items-end gap-1.5 h-full"><div class="w-1/2 bg-slate-200 rounded-t-md h-1/2"></div><div class="w-1/2 bg-slate-300 rounded-t-md h-2/5"></div></div>
                            <div class="flex-1 flex items-end gap-1.5 h-full"><div class="w-1/2 bg-slate-200 rounded-t-md h-4/5"></div><div class="w-1/2 bg-slate-300 rounded-t-md h-3/5"></div></div>
                            <div class="flex-1 flex items-end gap-1.5 h-full hidden sm:flex"><div class="w-1/2 bg-slate-200 rounded-t-md h-2/3"></div><div class="w-1/2 bg-slate-300 rounded-t-md h-1/2"></div></div>
                            <div class="flex-1 flex items-end gap-1.5 h-full hidden md:flex"><div class="w-1/2 bg-slate-200 rounded-t-md h-3/4"></div><div class="w-1/2 bg-slate-300 rounded-t-md h-3/5"></div></div>
                            <div class="flex-1 flex items-end gap-1.5 h-full hidden md:flex"><div class="w-1/2 bg-slate-200 rounded-t-md h-1/2"></div><div class="w-1/2 bg-slate-300 rounded-t-md h-2/5"></div></div>
                        </div>
                        <div id="chart-2-cluster-skel-snap-wrap" class="pt-3 border-t border-slate-100 space-y-2.5">
                            <div id="chart-2-cluster-skel-snap-header" class="flex items-center justify-between gap-2">
                                <div class="h-2.5 bg-slate-200 rounded-full w-40"></div>
                                <div class="h-2.5 bg-slate-200 rounded-full w-28"></div>
                            </div>
                            <div id="chart-2-cluster-skel-snap-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
                                <div class="h-20 bg-slate-200 rounded-xl"></div>
                                <div class="h-20 bg-slate-200 rounded-xl"></div>
                                <div class="h-20 bg-slate-200 rounded-xl"></div>
                                <div class="h-20 bg-slate-200 rounded-xl"></div>
                                <div class="h-20 bg-slate-200 rounded-xl"></div>
                                <div class="h-20 bg-slate-200 rounded-xl"></div>
                                <div class="h-20 bg-slate-200 rounded-xl"></div>
                                <div class="h-20 bg-slate-200 rounded-xl"></div>
                            </div>
                        </div>
                        <span class="sr-only">Loading cluster bar chart...</span>
                    </div>

                    <!-- Chart 2 Live Content -->
                    <div id="cho-nip-slide2-content" class="flex-1 flex flex-col justify-between gap-4">
                        <div id="cho-nip-catchments-chart" class="w-full min-w-0 min-h-[420px] sm:min-h-[500px] lg:min-h-[520px]"></div>

                        <!-- Chart 2 Snapshot Section: 2x4 Catchment FIC Cards -->
                        <div id="chart-2-summary-section" class="mt-auto pt-3 border-t border-slate-100 space-y-2.5">
                            <div id="chart-2-summary-header" class="flex items-center justify-between gap-2">
                                <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Catchment FIC Snapshot</span>
                                <span class="text-[11px] font-medium text-slate-400">FIC vs Total Children</span>
                            </div>
                            <div id="cho-nip-catchments-summary" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                                <!-- Populated dynamically by charts.js -->
                            </div>
                        </div>
                    </div>
                </div>
                </div>

                <!-- CLICKABLE & HOVERABLE SEE MORE TOGGLE BELOW CHARTS (Triggered by default in Enlarged View) -->
                <div id="cho-nip-chart-more-wrap" class="flex items-center justify-center pt-0.5">
                    <button type="button"
                            id="cho-nip-chart-see-more"
                            aria-expanded="true"
                            aria-controls="cho-nip-chart-slide-2"
                            class="group inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs sm:text-sm font-black tracking-widest uppercase text-slate-600 hover:text-slate-900 hover:underline underline-offset-4 transition-all duration-200 cursor-pointer select-none">
                        <span id="cho-nip-chart-see-more-text">SEE LESS</span>
                        <svg id="cho-nip-chart-see-more-icon" class="w-4 h-4 rotate-180 transition-transform duration-300 group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.75" d="m19 9-7 7-7-7"/>
                        </svg>
                    </button>
                </div>
            </div>

            <!-- Bottom Charts Grid: Catchment Immunization Share Table Chart (lg:col-span-8) + Pie (lg:col-span-4) -->
            <div id="charts-bottom-pie-grid" class="lg:col-span-12 min-w-0 grid grid-cols-1 lg:grid-cols-12 gap-4">
                <!-- Chart 3 Card: Catchment Immunization Share (Table Chart with Per-Column Conditional Formatting) -->
                <div id="chart-4-catchment-share-table-card" class="lg:col-span-8 min-w-0 overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 sm:border-slate-200/90 rounded-2xl sm:rounded-xl p-3.5 sm:p-5 shadow-[0_6px_20px_rgba(11,42,91,0.06)] sm:shadow-xs flex flex-col justify-between">
                    <div id="chart-4-catchment-share-table-header" class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 pb-3 border-b border-slate-100">
                        <div id="chart-4-catchment-share-table-title-wrap">
                            <h3 data-i18n="nip.charts.shareTitle" class="text-sm sm:text-base font-bold text-slate-800">
                                Catchment Immunization Share
                            </h3>
                            <p data-i18n="nip.charts.shareSubtitle" class="text-xs text-slate-500 mt-0.5">
                                Table Chart &bull; Per-Column Conditional Heatmap &amp; Share % Bars
                            </p>
                        </div>
                        <span class="self-start sm:self-auto text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-teal-50 text-teal-700 border border-teal-200 whitespace-nowrap">
                            Table Chart
                        </span>
                    </div>
                    <div id="cho-nip-catchment-share-table" class="w-full min-w-0 pt-3">
                        <div id="chart-4-catchment-share-table-skeleton" role="status" class="animate-pulse space-y-2.5 py-2">
                            <div class="h-8 bg-slate-200 rounded-lg w-full"></div>
                            <div class="h-7 bg-slate-100 rounded-md w-full"></div>
                            <div class="h-7 bg-slate-100 rounded-md w-full"></div>
                            <div class="h-7 bg-slate-100 rounded-md w-full"></div>
                            <div class="h-7 bg-slate-100 rounded-md w-full"></div>
                            <div class="h-7 bg-slate-100 rounded-md w-full"></div>
                            <span class="sr-only">Loading catchment share table chart...</span>
                        </div>
                    </div>
                </div>

                <!-- Chart 4 Card: FIC Completion Status (Pie Chart) -->
                <div id="chart-3-fic-status-card" class="lg:col-span-4 min-w-0 overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 sm:border-slate-200/90 rounded-2xl sm:rounded-xl p-3.5 sm:p-5 shadow-[0_6px_20px_rgba(11,42,91,0.06)] sm:shadow-xs flex flex-col justify-between">
                    <div id="chart-3-fic-status-header" class="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
                        <div id="chart-3-fic-status-title-wrap">
                            <h3 data-i18n="nip.charts.ficStatusTitle" class="text-sm sm:text-base font-bold text-slate-800">
                                FIC Completion Status
                            </h3>
                            <p data-i18n="nip.charts.ficStatusSubtitle" class="text-xs text-slate-500 mt-0.5">
                                FIC (Completed) vs Not Yet
                            </p>
                        </div>
                        <span class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
                            Pie
                        </span>
                    </div>
                    <div id="cho-nip-fic-donut-chart" class="w-full min-h-[340px] sm:min-h-[380px] flex-1 pt-3 flex items-center justify-center">
                        <div id="chart-3-fic-status-skeleton" role="status" class="animate-pulse flex flex-col items-center gap-4 py-6">
                            <div class="w-48 h-48 rounded-full bg-slate-200"></div>
                            <div class="flex gap-4"><div class="h-3 bg-slate-200 rounded-full w-24"></div><div class="h-3 bg-slate-200 rounded-full w-18"></div></div>
                            <span class="sr-only">Loading pie chart...</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

</div>

<!-- =============================================================================
     SEPARATED FLOWBITE RIGHT DRAWERS: NIP EXCEL ACTIONS
     Follows Flowbite specifications:
     - Independent drawer per action
     - High z-index (z-50) so sidebar remains strictly behind
     - Medium button sizes & medium form text inputs
     - Widened drawer width (w-full sm:w-[480px] md:w-[520px])
     - Subchild OOP handlers registered in drawer.js
     - Clean light-mode slate styling (no dark / primary color clashes)
     ============================================================================= -->

<!-- DRAWER 1: LOAD ACTIVE EXCEL WORKBOOK -->
<div id="drawer-nip-load" 
     data-cho-nip-drawer 
     class="fixed top-0 right-0 z-50 h-dvh p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 overflow-y-auto transition-transform translate-x-full bg-white border-l border-slate-200 w-full sm:w-[480px] md:w-[520px] max-w-full shadow-2xl flex flex-col justify-between" 
     tabindex="-1" 
     aria-labelledby="drawer-nip-load-label" 
     aria-hidden="true">

    <div id="drawer-nip-load-top-section" class="space-y-4">
        <!-- Drawer Header (Styled after #drawer-nip-pop-add) -->
        <div id="drawer-nip-load-header" class="border-b border-slate-200 pb-3 flex items-center justify-between">
            <h5 id="drawer-nip-load-label" class="inline-flex items-center gap-2 text-base font-bold text-slate-900">
                <span>Fetch Regional to Population</span>
                <span class="inline-flex items-center px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider rounded-full bg-emerald-600 text-white">REGION &rarr; LOCAL</span>
            </h5>

            <!-- Close Drawer Button -->
            <button type="button" 
                    id="drawer-nip-load-close-btn" 
                    data-cho-drawer-hide="drawer-nip-load" 
                    aria-controls="drawer-nip-load" 
                    class="text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-lg text-sm w-8 h-8 inline-flex items-center justify-center transition-colors cursor-pointer">
                <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                </svg>
                <span class="sr-only">Close drawer</span>
            </button>
        </div>

        <div class="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5">
            <p class="text-xs text-slate-600 leading-relaxed">
                Fetch barangay census data from <strong class="text-slate-800">Regional Population</strong> and import it into the <strong class="text-slate-800">Local Population</strong> table. By default, <strong class="text-emerald-700">Fetch All</strong> is selected.
            </p>
        </div>

        <!-- Form: Fetch Regional Data to Local Population -->
        <form id="nip-drawer-load-form" class="space-y-4">
            <!-- Radio Button Selection (Default: Mark All / Fetch All) -->
            <div class="space-y-2">
                <label class="block text-sm font-semibold text-slate-700">Fetch Mode</label>
                <div class="grid grid-cols-1 gap-2">
                    <label class="flex items-center gap-2.5 p-2.5 rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-slate-100/80 cursor-pointer transition-colors">
                        <input type="radio" name="nip_fetch_scope" value="all" checked class="w-4 h-4 text-cho-blue-900 border-slate-300 focus:ring-cho-blue-500 cursor-pointer" />
                        <div class="min-w-0">
                            <span class="block text-xs font-bold text-slate-900">Mark All &amp; Fetch All (Default)</span>
                            <span class="block text-[11px] text-slate-500">Include both All Ages &amp; Under 1 datasets</span>
                        </div>
                    </label>
                    <label class="flex items-center gap-2.5 p-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 cursor-pointer transition-colors">
                        <input type="radio" name="nip_fetch_scope" value="all_ages" class="w-4 h-4 text-cho-blue-900 border-slate-300 focus:ring-cho-blue-500 cursor-pointer" />
                        <div class="min-w-0">
                            <span class="block text-xs font-bold text-slate-900">All Ages Only</span>
                            <span class="block text-[11px] text-slate-500">Update Male, Female, All Ages Total &amp; Annual Target</span>
                        </div>
                    </label>
                    <label class="flex items-center gap-2.5 p-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 cursor-pointer transition-colors">
                        <input type="radio" name="nip_fetch_scope" value="under1" class="w-4 h-4 text-cho-blue-900 border-slate-300 focus:ring-cho-blue-500 cursor-pointer" />
                        <div class="min-w-0">
                            <span class="block text-xs font-bold text-slate-900">Under 1 (Babies) Only</span>
                            <span class="block text-[11px] text-slate-500">Update Under 1 Male, Female, Total &amp; Target</span>
                        </div>
                    </label>
                </div>
            </div>

            <!-- Separate Under 1 Separation Button & Dropdown -->
            <div id="nip-fetch-under1-dropdown-wrap" class="relative space-y-1.5">
                <label class="block text-sm font-semibold text-slate-700">Under 1 Separation Option</label>
                <button type="button"
                        id="nip-fetch-under1-btn"
                        aria-expanded="false"
                        class="w-full inline-flex items-center justify-between px-3 py-2 text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer">
                    <span id="nip-fetch-under1-label">Under 1: Select All (Default)</span>
                    <svg class="w-4 h-4 text-slate-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/></svg>
                </button>
                <div id="nip-fetch-under1-menu" class="hidden absolute z-20 mt-1 w-full bg-white border border-slate-200 rounded-xl shadow-lg p-1.5 space-y-0.5">
                    <button type="button" data-under1-mode="all" class="nip-under1-opt w-full text-left px-3 py-2 text-xs font-semibold text-cho-blue-900 bg-sky-50 rounded-lg cursor-pointer">Under 1: Select All (Default)</button>
                    <button type="button" data-under1-mode="mf_only" class="nip-under1-opt w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer">Under 1: Male &amp; Female Only</button>
                    <button type="button" data-under1-mode="exclude" class="nip-under1-opt w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer">Exclude Under 1 Dataset</button>
                </div>
            </div>

            <!-- Barangay Selection Checklist with Quick Select All / Uncheck All -->
            <div class="space-y-2">
                <div class="flex items-center justify-between gap-2">
                    <label class="text-sm font-semibold text-slate-700">
                        Select Barangays <span id="nip-fetch-selected-count" class="text-xs font-bold text-emerald-700">(0 / 0)</span>
                    </label>
                    <div class="inline-flex items-center gap-1.5">
                        <button type="button" id="nip-fetch-select-all-btn" class="px-2 py-1 text-[11px] font-bold text-cho-blue-900 bg-sky-50 hover:bg-cho-blue-900 hover:text-white rounded-md transition-colors cursor-pointer">Select All</button>
                        <button type="button" id="nip-fetch-uncheck-all-btn" class="px-2 py-1 text-[11px] font-bold text-slate-600 bg-slate-100 hover:bg-rose-600 hover:text-white rounded-md transition-colors cursor-pointer">Uncheck All</button>
                    </div>
                </div>
                <input type="text"
                       id="nip-fetch-brgy-search"
                       placeholder="Filter barangays..."
                       class="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cho-blue-500 focus:border-cho-blue-500 outline-none" />
                <div id="nip-fetch-brgy-list" class="max-h-48 overflow-y-auto border border-slate-200 rounded-xl divide-y divide-slate-100 bg-white p-1 space-y-0.5">
                    <!-- Populated dynamically by NipLoadDrawer -->
                </div>
            </div>

            <!-- Feedback Display Box -->
            <div id="nip-load-feedback" class="hidden"></div>

            <!-- Submit Button -->
            <button type="submit" 
                    id="nip-btn-submit-fetch-region" 
                    class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-cho-blue-900 hover:bg-cho-blue-950 active:bg-cho-blue-950 focus:ring-4 focus:ring-cho-blue-300/40 rounded-xl shadow-xs transition-all cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed">
                <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                </svg>
                <span id="nip-btn-submit-fetch-region-text">Fetch &amp; Import Regional Data</span>
            </button>
        </form>
    </div>

    <!-- Drawer Footer Note -->
    <div id="drawer-nip-load-footer" class="border-t border-slate-200 pt-3 text-[11px] text-slate-400 text-center">
        City Health Office Marawi &bull; NIP Data Engine v2.0
    </div>

</div>

<!-- FLOWBITE CONFIRMATION POPUP MODAL: Fetch Regional to Local Population -->
<div id="cho-nip-fetch-confirm-modal"
     tabindex="-1"
     aria-hidden="true"
     class="hidden fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
    <div class="relative w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 space-y-4">
        <div class="flex flex-col items-center text-center space-y-3">
            <div class="w-12 h-12 rounded-full bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"/>
                </svg>
            </div>
            <h3 class="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                ARE YOU SURE TO FETCH and IMPORT <span id="cho-nip-fetch-confirm-label" class="text-cho-blue-900 underline decoration-amber-400 decoration-2 underline-offset-2">ALL REGIONAL BARANGAYS</span> at LOCAL POPULATION?
            </h3>
            <p class="text-xs text-slate-500 leading-relaxed">
                This action will overwrite the current <strong class="text-slate-700">Local Population</strong> table dataset with the selected Regional records. You will have <strong class="text-slate-700">5 seconds</strong> to undo after confirming.
            </p>
        </div>

        <!-- 2-Column Left & Right Grid Buttons (Hover + Click Filled-In Color) -->
        <div class="grid grid-cols-2 gap-3 pt-2">
            <button type="button"
                    id="cho-nip-fetch-cancel-btn"
                    class="w-full px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl border border-slate-300 bg-slate-100 text-slate-700 hover:bg-rose-600 hover:text-white hover:border-rose-600 active:bg-rose-700 transition-all duration-200 cursor-pointer">
                NO, CANCEL
            </button>
            <button type="button"
                    id="cho-nip-fetch-confirm-btn"
                    class="w-full px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl border border-emerald-600 bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white active:bg-emerald-700 shadow-xs transition-all duration-200 cursor-pointer">
                I AM SURE
            </button>
        </div>
    </div>
</div>

<!-- FLOWBITE BOTTOM-RIGHT 5-SECOND UNDO TOAST -->
<div id="cho-nip-fetch-undo-toast"
     role="alert"
     class="hidden fixed bottom-[calc(5rem+env(safe-area-inset-bottom,0px))] sm:bottom-5 inset-x-3 sm:inset-x-auto sm:right-5 z-[70] w-auto sm:w-[calc(100%-2.5rem)] max-w-lg bg-white border-2 border-slate-200 rounded-2xl shadow-2xl overflow-hidden transition-opacity duration-200">
    <div class="flex items-center justify-between gap-4 p-4">
        <div class="flex items-center gap-3.5 min-w-0">
            <div class="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
                <svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                </svg>
            </div>
            <div class="min-w-0">
                <p id="cho-nip-fetch-undo-msg" class="text-sm sm:text-base font-extrabold text-slate-900 truncate">Importing Regional data in 5s...</p>
                <p class="text-xs font-semibold text-slate-500 mt-0.5">Click UNDO to cancel before overwrite</p>
            </div>
        </div>
        <button type="button"
                id="cho-nip-fetch-undo-btn"
                class="shrink-0 px-4 py-2 text-xs sm:text-sm font-black uppercase tracking-wider rounded-xl bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white shadow-sm transition-colors cursor-pointer">
            UNDO
        </button>
    </div>
    <div class="w-full h-1.5 bg-slate-100">
        <div id="cho-nip-fetch-undo-progress" class="h-full bg-emerald-600 transition-all duration-1000 ease-linear" style="width: 100%"></div>
    </div>
</div>

<!-- DRAWER 2: UPDATE & REPLACE MARAWI POPULATION TABLE -->
<div id="drawer-nip-generate" 
     data-cho-nip-drawer 
     class="fixed top-0 right-0 z-50 h-dvh p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 overflow-y-auto transition-transform translate-x-full bg-white border-l border-slate-200 rounded-l-2xl w-full sm:w-[480px] md:w-[520px] max-w-full shadow-2xl flex flex-col justify-between" 
     tabindex="-1" 
     aria-labelledby="drawer-nip-generate-label" 
     aria-hidden="true">

    <div id="drawer-nip-generate-top-section" class="space-y-4">
        <!-- Drawer Header -->
        <div id="drawer-nip-generate-header" class="border-b border-slate-200 pb-3 flex items-center justify-between">
            <div id="drawer-nip-generate-title-group" class="flex items-center gap-2">
                <div id="drawer-nip-generate-icon-wrap" class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/>
                    </svg>
                </div>
                <h5 id="drawer-nip-generate-label" class="text-base font-bold text-slate-900">
                    Update &amp; Replace Population Data
                </h5>
            </div>

            <!-- Close Drawer Button -->
            <button type="button" 
                    id="drawer-nip-generate-close-btn" 
                    data-cho-drawer-hide="drawer-nip-generate" 
                    aria-controls="drawer-nip-generate" 
                    class="text-slate-400 bg-transparent hover:bg-slate-100 hover:text-slate-900 rounded-lg text-sm w-8 h-8 inline-flex items-center justify-center transition-colors cursor-pointer">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
                <span class="sr-only">Close drawer</span>
            </button>
        </div>

        <p class="text-xs text-slate-500 leading-relaxed">
            Upload a <code class="px-1 py-0.5 bg-slate-100 rounded font-mono text-slate-700">.csv</code> or <code class="px-1 py-0.5 bg-slate-100 rounded font-mono text-slate-700">.xlsx</code> population file (<code class="px-1 py-0.5 bg-slate-100 rounded font-mono text-slate-700">PSGC_10_Code</code>, <code class="px-1 py-0.5 bg-slate-100 rounded font-mono text-slate-700">Area_Name</code>, <code class="px-1 py-0.5 bg-slate-100 rounded font-mono text-slate-700">All_Ages_Total</code>). Rows without a barangay or population input and City summary rows are automatically skipped.
        </p>

        <!-- Form: Replace Population Table -->
        <form id="nip-drawer-generate-form" class="space-y-4">
            <div class="space-y-1.5">
                <label for="nip-pop-replace-year" class="block text-xs font-semibold text-slate-700">
                    Target Census Year
                </label>
                <select id="nip-pop-replace-year"
                        required
                        class="w-full text-xs sm:text-sm bg-slate-50 border border-slate-300 text-slate-900 rounded-lg p-2.5 focus:ring-cho-blue-600 focus:border-cho-blue-600 cursor-pointer">
                    <option value="<?= e(date('Y')) ?>" selected><?= e(date('Y')) ?> (Current)</option>
                    <option value="<?= e((string) ((int) date('Y') - 1)) ?>"><?= e((string) ((int) date('Y') - 1)) ?></option>
                    <option value="<?= e((string) ((int) date('Y') - 2)) ?>"><?= e((string) ((int) date('Y') - 2)) ?></option>
                </select>
            </div>

            <div class="space-y-1.5">
                <label for="nip-pop-replace-file" class="block text-xs font-semibold text-slate-700">
                    Population Estimates File (.csv or .xlsx)
                </label>
                <input type="file"
                       id="nip-pop-replace-file"
                       accept=".csv,.xlsx,.xls,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                       required
                       class="block w-full text-xs text-slate-700 bg-slate-50 border border-slate-300 rounded-lg cursor-pointer focus:outline-none file:mr-3 file:py-2.5 file:px-4 file:border-0 file:text-xs file:font-bold file:bg-cho-blue-900 file:text-white hover:file:bg-cho-blue-950" />
            </div>

            <!-- Double-Check Diff Preview Box -->
            <div id="nip-pop-replace-preview" class="hidden"></div>

            <!-- Feedback Display Box -->
            <div id="nip-generate-feedback" class="hidden"></div>

            <!-- Submit Button -->
            <button type="submit" 
                    id="nip-btn-submit-generate" 
                    disabled
                    class="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold text-white bg-cho-blue-900 hover:bg-cho-blue-950 active:bg-cho-blue-950 focus:ring-4 focus:ring-cho-blue-300/40 rounded-xl shadow-xs transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                Agree &amp; Overwrite Population Table
            </button>
        </form>
    </div>

    <!-- Drawer Footer Note -->
    <div id="drawer-nip-generate-footer" class="border-t border-slate-200 pt-3 text-[11px] text-slate-400 text-center">
        City Health Office Marawi &bull; NIP Population Registry Engine
    </div>

</div>

<!-- DRAWER 3: RESET QUARTER RAW INPUTS -->
<div id="drawer-nip-reset" 
     data-cho-nip-drawer 
     class="fixed top-0 right-0 z-50 h-dvh p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 overflow-y-auto transition-transform translate-x-full bg-white border-l border-slate-200 w-full sm:w-[480px] md:w-[520px] max-w-full shadow-2xl flex flex-col justify-between" 
     tabindex="-1" 
     aria-labelledby="drawer-nip-reset-label" 
     aria-hidden="true">

    <div id="drawer-nip-reset-top-section" class="space-y-4">
        <!-- Drawer Header -->
        <div id="drawer-nip-reset-header" class="border-b border-slate-200 pb-3 flex items-center justify-between">
            <div id="drawer-nip-reset-title-group" class="flex items-center gap-2">
                <div id="drawer-nip-reset-icon-wrap" class="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                    </svg>
                </div>
                <h5 id="drawer-nip-reset-label" class="text-base font-bold text-slate-900">
                    Reset Quarter Inputs
                </h5>
            </div>

            <!-- Close Drawer Button -->
            <button type="button" 
                    id="drawer-nip-reset-close-btn" 
                    data-cho-drawer-hide="drawer-nip-reset" 
                    aria-controls="drawer-nip-reset" 
                    class="text-slate-400 bg-transparent hover:bg-slate-100 hover:text-slate-900 rounded-lg text-sm w-8 h-8 inline-flex items-center justify-center transition-colors cursor-pointer">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
                <span class="sr-only">Close drawer</span>
            </button>
        </div>

        <p class="text-xs text-slate-500 leading-relaxed">
            Zero raw cell tallies for a chosen quarter or date range across all 74 barangays. Calculated columns (FIC, Coverage %, Cumulative Totals) recalculate automatically.
        </p>

        <!-- Form: Reset Quarter Inputs -->
        <form id="nip-drawer-reset-form" class="space-y-4">
            <!-- Flowbite Wided Dropdown Component for Target Quarter -->
            <div id="nip-drawer-reset-field" class="space-y-1.5">
                <label class="block text-xs font-semibold text-slate-700">
                    Select Target Quarter
                </label>
                <div class="relative w-full">
                    <button id="nip-dropdown-btn-reset-period" 
                            data-dropdown-toggle="nip-dropdown-menu-reset-period" 
                            type="button" 
                            class="cursor-pointer w-full flex items-center justify-between text-slate-800 bg-slate-50 border border-slate-300 hover:bg-slate-100 font-medium rounded-lg text-xs sm:text-sm px-3.5 py-2.5 focus:outline-none focus:ring-4 focus:ring-slate-200 shadow-xs text-left transition-colors">
                        <span id="nip-dropdown-label-reset-period" class="truncate">Q1 (January – March)</span>
                        <svg class="w-4 h-4 ms-2 shrink-0 text-slate-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/></svg>
                    </button>

                    <!-- Dropdown Menu (Wided) -->
                    <div id="nip-dropdown-menu-reset-period" class="z-50 hidden bg-white border border-slate-200 rounded-xl shadow-lg w-full">
                        <ul id="nip-dropdown-list-reset-period" class="p-2 text-xs sm:text-sm text-slate-700 font-medium space-y-1" aria-labelledby="nip-dropdown-btn-reset-period">
                            <li>
                                <button type="button" data-val="Q1" class="nip-period-dropdown-item inline-flex items-center w-full p-2 hover:bg-slate-100 text-slate-800 rounded-lg text-left cursor-pointer transition-colors">
                                    Q1 (January – March)
                                </button>
                            </li>
                            <li>
                                <button type="button" data-val="Q2" class="nip-period-dropdown-item inline-flex items-center w-full p-2 hover:bg-slate-100 text-slate-800 rounded-lg text-left cursor-pointer transition-colors">
                                    Q2 (April – June)
                                </button>
                            </li>
                            <li>
                                <button type="button" data-val="Q3" class="nip-period-dropdown-item inline-flex items-center w-full p-2 hover:bg-slate-100 text-slate-800 rounded-lg text-left cursor-pointer transition-colors">
                                    Q3 (July – September)
                                </button>
                            </li>
                            <li>
                                <button type="button" data-val="Q4" class="nip-period-dropdown-item inline-flex items-center w-full p-2 hover:bg-slate-100 text-slate-800 rounded-lg text-left cursor-pointer transition-colors">
                                    Q4 (October – December)
                                </button>
                            </li>
                            <li>
                                <button type="button" data-val="ALL" class="nip-period-dropdown-item inline-flex items-center w-full p-2 hover:bg-slate-100 text-rose-700 font-semibold rounded-lg text-left cursor-pointer transition-colors">
                                    Entire Year (Full Reset)
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>

                <!-- Hidden Select for form serialization & value reading -->
                <select id="nip-select-reset-period" 
                        name="period" 
                        class="hidden cursor-pointer">
                    <option value="Q1" selected>Q1 (January – March)</option>
                    <option value="Q2">Q2 (April – June)</option>
                    <option value="Q3">Q3 (July – September)</option>
                    <option value="Q4">Q4 (October – December)</option>
                    <option value="ALL">Entire Year (Full Reset)</option>
                </select>
            </div>

            <!-- Flowbite Datepicker with Calendar Icon -->
            <div id="nip-drawer-reset-date-field" class="space-y-1.5">
                <label for="nip-input-reset-effective-date" class="block text-xs font-semibold text-slate-700">
                    Effective Action Date
                </label>
                <div class="relative w-full">
                    <div class="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-slate-500">
                        <svg class="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                        </svg>
                    </div>
                    <input datepicker 
                           datepicker-autohide 
                           datepicker-format="yyyy-mm-dd" 
                           type="text" 
                           id="nip-input-reset-effective-date" 
                           name="effective_date" 
                           value="<?= date('Y-m-d') ?>" 
                           class="bg-slate-50 border border-slate-300 text-slate-900 text-xs sm:text-sm rounded-lg focus:ring-slate-500 focus:border-slate-500 block w-full ps-10 p-2.5 shadow-xs transition-colors cursor-pointer" 
                           placeholder="Select date" />
                </div>
            </div>

            <div class="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800">
                <span class="font-bold">⚠️ Warning:</span> This operation will clear raw immunization input tallies for the selected period. An automatic timestamped backup is generated prior to modification.
            </div>

            <!-- Feedback Display Box -->
            <div id="nip-reset-feedback" class="hidden"></div>

            <!-- Submit Button (Medium Size with cho-nip-dashboard-title text color bg-cho-blue-900) -->
            <button type="submit" 
                    id="nip-btn-submit-reset" 
                    class="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold text-white bg-cho-blue-900 hover:bg-cho-blue-950 active:bg-cho-blue-950 focus:ring-4 focus:ring-cho-blue-300/40 rounded-xl shadow-xs transition-all cursor-pointer">
                Confirm & Reset Quarter Raw Inputs
            </button>
        </form>
    </div>

    <!-- Drawer Footer Note -->
    <div id="drawer-nip-reset-footer" class="border-t border-slate-200 pt-3 text-[11px] text-slate-400 text-center">
        City Health Office Marawi &bull; NIP Data Engine v2.0
    </div>

</div>

<!-- DRAWER 4: UPLOAD UPDATED EXCEL WORKBOOK -->
<div id="drawer-nip-upload" 
     data-cho-nip-drawer 
     class="fixed top-0 right-0 z-50 h-dvh p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 overflow-y-auto transition-transform translate-x-full bg-white border-l border-slate-200 w-full sm:w-[480px] md:w-[520px] max-w-full shadow-2xl flex flex-col justify-between" 
     tabindex="-1" 
     aria-labelledby="drawer-nip-upload-label" 
     aria-hidden="true">

    <div id="drawer-nip-upload-top-section" class="space-y-4">
        <!-- Drawer Header -->
        <div id="drawer-nip-upload-header" class="border-b border-slate-200 pb-3 flex items-center justify-between">
            <div id="drawer-nip-upload-title-group" class="flex items-center gap-2">
                <div id="drawer-nip-upload-icon-wrap" class="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
                    </svg>
                </div>
                <h5 id="drawer-nip-upload-label" class="text-base font-bold text-slate-900">
                    Upload Field Sheet
                </h5>
            </div>

            <!-- Close Drawer Button -->
            <button type="button" 
                    id="drawer-nip-upload-close-btn" 
                    data-cho-drawer-hide="drawer-nip-upload" 
                    aria-controls="drawer-nip-upload" 
                    class="text-slate-400 bg-transparent hover:bg-slate-100 hover:text-slate-900 rounded-lg text-sm w-8 h-8 inline-flex items-center justify-center transition-colors cursor-pointer">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
                <span class="sr-only">Close drawer</span>
            </button>
        </div>

        <p class="text-xs text-slate-500 leading-relaxed">
            Upload field-compiled quarterly data from rural health stations. The system verifies header schemas, validates cell ranges, and synchronizes real-time metrics.
        </p>

        <!-- Form: Upload Field Workbook with Flowbite File Input styling -->
        <form id="nip-drawer-upload-form" class="space-y-4" enctype="multipart/form-data">
            <div id="nip-drawer-upload-field" class="space-y-2">
                <label for="nip-upload-file-input" class="block text-xs sm:text-sm font-semibold text-slate-700">
                    Upload file
                </label>
                <input type="file" 
                       id="nip-upload-file-input" 
                       name="workbook" 
                       accept=".xlsx,.xlsm" 
                       required 
                       class="cursor-pointer bg-slate-50 border border-slate-300 text-slate-800 text-xs sm:text-sm rounded-lg focus:ring-slate-500 focus:border-slate-500 block w-full shadow-xs file:mr-4 file:py-2.5 file:ps-5 file:pe-4 file:rounded-s-md file:border-0 file:text-xs file:font-semibold file:bg-slate-200 file:text-slate-800 hover:file:bg-slate-300 transition-colors" />
                <p class="text-[11px] text-slate-500">Supported formats: Microsoft Excel OpenXML (.xlsx, .xlsm), Max size: 25MB.</p>
            </div>

            <!-- Feedback Display Box -->
            <div id="nip-upload-feedback" class="hidden"></div>

            <!-- Submit Button (Medium Size with cho-nip-dashboard-title text color bg-cho-blue-900) -->
            <button type="submit" 
                    id="nip-btn-submit-upload" 
                    class="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold text-white bg-cho-blue-900 hover:bg-cho-blue-950 active:bg-cho-blue-950 focus:ring-4 focus:ring-cho-blue-300/40 rounded-xl shadow-xs transition-all cursor-pointer">
                Upload Excel Workbook
            </button>
        </form>
    </div>

    <!-- Drawer Footer Note -->
    <div id="drawer-nip-upload-footer" class="border-t border-slate-200 pt-3 text-[11px] text-slate-400 text-center">
        City Health Office Marawi &bull; NIP Data Engine v2.0
    </div>

</div>

<!-- MODAL: EXCEL VS MYSQL DATABASE SYNC COMPARATOR (#modal-nip-sync-compare) -->
<div id="modal-nip-sync-compare"
     tabindex="-1"
     aria-hidden="true"
     aria-labelledby="nip-sync-modal-title"
     class="hidden fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-slate-900/60 backdrop-blur-xs p-4">
    <div class="relative w-full max-w-lg">
        <div class="relative bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
            <!-- Modal Header -->
            <div class="flex items-start justify-between gap-3 p-5 border-b border-slate-200">
                <div class="flex items-start gap-3 min-w-0">
                    <div id="nip-sync-modal-icon-wrap" class="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                        </svg>
                    </div>
                    <div class="min-w-0">
                        <span id="nip-sync-modal-badge" class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wide bg-sky-100 text-sky-800 mb-1">
                            Sync Check
                        </span>
                        <h3 id="nip-sync-modal-title" class="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                            Excel vs. MySQL Comparison
                        </h3>
                    </div>
                </div>
                <button type="button"
                        id="nip-sync-modal-close-btn"
                        aria-label="Close modal"
                        class="text-slate-400 hover:bg-slate-100 hover:text-slate-900 rounded-lg text-sm w-8 h-8 inline-flex items-center justify-center transition-colors cursor-pointer shrink-0">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>

            <!-- Modal Body -->
            <div class="p-5 space-y-4">
                <p id="nip-sync-modal-desc" class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Comparing uploaded workbook against current MySQL database state.
                </p>

                <!-- Side-by-side Comparison Cards -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                        <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Uploaded Excel Sheet</div>
                        <div id="nip-sync-excel-name" class="text-xs font-bold text-slate-900 truncate">-</div>
                        <div id="nip-sync-excel-date" class="text-[11px] text-slate-500">Modified: -</div>
                        <div id="nip-sync-excel-stats" class="text-[11px] font-semibold text-cho-blue-800 pt-1">FIC: - &bull; Rows: -</div>
                    </div>

                    <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                        <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">MySQL Database</div>
                        <div id="nip-sync-db-name" class="text-xs font-bold text-slate-900 truncate">-</div>
                        <div id="nip-sync-db-date" class="text-[11px] text-slate-500">Updated: -</div>
                        <div id="nip-sync-db-stats" class="text-[11px] font-semibold text-emerald-700 pt-1">FIC: - &bull; Rows: -</div>
                    </div>
                </div>
            </div>

            <!-- Modal Footer -->
            <div class="flex items-center justify-end gap-2.5 px-5 py-4 bg-slate-50 border-t border-slate-200">
                <button type="button"
                        id="nip-sync-modal-cancel-btn"
                        class="px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-colors cursor-pointer">
                    Cancel
                </button>
                <button type="button"
                        id="nip-sync-modal-confirm-btn"
                        class="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-cho-blue-900 hover:bg-cho-blue-950 rounded-xl shadow-xs transition-colors cursor-pointer">
                    Update Database
                </button>
            </div>
        </div>
    </div>
</div>

<?php
require BASE_PATH . '/frontend/layouts/footer.php';

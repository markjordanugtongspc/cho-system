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

<div id="cho-nip-dashboard-main-container" class="p-4 sm:ml-72 transition-all space-y-6">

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

    <div id="cho-nip-dashboard-header2" class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
            <h1 id="cho-nip-dashboard-title2" class="text-2xl sm:text-3xl font-black font-heading tracking-tight text-cho-blue-900 dark:text-cho-blue-400">
                NIP Dashboard
            </h1>
            <p id="cho-nip-dashboard-subtitle2" class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                18 Antigen Indicators &amp; 74 Barangays Monitoring
            </p>
        </div>

        <!-- Flowbite Global Period Filter Dropdown (Affects KPI Cards, Expandable Cards, and Charts) -->
        <div class="relative shrink-0">
            <button id="cho-nip2-period-btn"
                    data-dropdown-toggle="cho-nip2-period-dropdown"
                    data-dropdown-placement="bottom-end"
                    type="button"
                    class="inline-flex items-center justify-between gap-2.5 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs sm:text-sm font-semibold rounded-xl shadow-xs focus:ring-2 focus:ring-cho-blue-600 focus:border-cho-blue-600 px-3.5 py-2.5 cursor-pointer transition-colors">
                <span class="inline-flex items-center gap-2">
                    <svg class="w-4 h-4 text-cho-blue-800 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                    <span id="cho-nip2-period-label">All Years (Overall)</span>
                </span>
                <svg class="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/>
                </svg>
            </button>

            <div id="cho-nip2-period-dropdown"
                 class="z-40 hidden bg-white border border-slate-200 rounded-xl shadow-xl w-72 p-3.5 space-y-3">
                <button type="button"
                        id="cho-nip2-period-overall"
                        class="w-full inline-flex items-center justify-between px-3 py-2 text-xs font-bold text-cho-blue-900 bg-cho-blue-50 hover:bg-cho-blue-100 rounded-lg cursor-pointer transition-colors">
                    <span>All Years (Overall)</span>
                    <span class="text-[10px] font-semibold uppercase tracking-wider text-cho-blue-700">Default</span>
                </button>
                <div>
                    <label for="cho-nip2-period-year" class="block mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">Year (Annually)</label>
                    <select id="cho-nip2-period-year"
                            class="bg-slate-50 border border-slate-300 text-slate-900 text-xs sm:text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-2.5 py-2">
                        <option value="all" selected>All Years (2024 &ndash; 2026)</option>
                        <option value="2026">2026 (Latest)</option>
                        <option value="2025">2025</option>
                        <option value="2024">2024</option>
                    </select>
                </div>
                <div>
                    <label for="cho-nip2-period-month" class="block mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">Month (Monthly)</label>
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
                            class="flex-1 inline-flex items-center justify-center text-white bg-cho-blue-900 hover:bg-cho-blue-950 font-semibold rounded-lg text-xs px-3 py-2 cursor-pointer transition-colors">
                        Apply Filter
                    </button>
                    <button type="button"
                            id="cho-nip2-period-reset"
                            class="inline-flex items-center justify-center text-slate-700 bg-slate-100 hover:bg-slate-200 font-semibold rounded-lg text-xs px-3 py-2 cursor-pointer transition-colors">
                        Reset
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- =========================================================================
         QUICK STAT CARDS: INFLUENCED BY IMAGE 1
         - Zero border radius (rounded-none)
         - Every single div carries an id
         - Font Money integrated for larger numerical values
         - Horizontal separator line with bottom metadata
         - Slightly tilted SVG icon as watermark background (Barangays, Infants, Childrens, Coverage)
         ========================================================================= -->
    <div id="cho-nip-stats-grid2" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <!-- Card 1: Barangays Population (Blue Theme with Integrated Background Photo) -->
        <div id="cho-stat-card-barangays2" class="group relative overflow-hidden rounded-none p-5 bg-[#005bf8] text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
            <!-- Background Photo from assets/images/nip/nip1.webp: Resting color/opacity returned, Enhanced on hover -->
            <img loading="lazy" decoding="async" id="cho-stat-bg-img-barangays2" 
                 src="<?= asset('images/nip/nip1.webp') ?>" 
                 alt="Barangays Health Workers" 
                 class="absolute inset-0 w-full h-full object-cover object-center opacity-45 mix-blend-overlay group-hover:opacity-75 group-hover:mix-blend-normal group-hover:scale-105 group-hover:brightness-105 transition-all duration-500 ease-out pointer-events-none" />

            <!-- Dark gradient protective vignette on hover for maximum text contrast -->
            <div id="cho-stat-overlay-barangays2" class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[4]"></div>

            <!-- Background Slightly Tilted SVG Watermark: Location Pin (Overlaps on front of image) -->
            <svg id="cho-stat-bg-icon-barangays2" class="absolute right-2 bottom-1.5 w-24 h-24 text-white/20 pointer-events-none transform -rotate-6 group-hover:scale-110 group-hover:rotate-0 transition-transform duration-500 ease-out z-[5]" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" d="M11.906 1.994a8.002 8.002 0 0 1 8.09 8.421 7.996 7.996 0 0 1-1.297 3.957.996.996 0 0 1-.133.204l-.108.129c-.178.243-.37.477-.573.699l-5.112 6.224a1 1 0 0 1-1.545 0L5.982 15.26l-.002-.002a18.146 18.146 0 0 1-.309-.38l-.133-.163a.999.999 0 0 1-.13-.202 7.995 7.995 0 0 1 6.498-12.518ZM15 9.997a3 3 0 1 1-5.999 0 3 3 0 0 1 5.999 0Z" clip-rule="evenodd"/>
            </svg>

            <!-- Card Content -->
            <div id="cho-stat-content-barangays2" class="relative z-10">
                <!-- Top Row: Label & Index -->
                <div id="cho-stat-header-barangays2" class="flex items-center justify-between">
                    <span id="cho-stat-label-barangays2" class="text-[11px] font-bold uppercase tracking-wider text-white/90">
                        Total Population
                    </span>
                    <span id="cho-stat-idx-barangays2" class="text-xs font-black tracking-widest text-white/60">
                        01
                    </span>
                </div>

                <!-- Big Value with Money Font (Flowbite Skeleton while awaiting data) -->
                <div id="cho-stat-val-barangays2" class="font-money text-3xl sm:text-4xl font-black text-white tracking-tight mt-1">
                    <div role="status" class="animate-pulse py-1.5">
                        <div class="h-8 bg-white/30 rounded-md w-28"></div>
                        <span class="sr-only">Loading...</span>
                    </div>
                </div>

                <!-- Horizontal Divider Line -->
                <div id="cho-stat-divider-barangays2" class="w-full border-t border-white/20 my-2.5"></div>

                <!-- Bottom Row: Subtitle & Status Badge -->
                <div id="cho-stat-footer-barangays2" class="flex items-center justify-between text-xs text-white/90">
                    <span id="cho-stat-sub-barangays2" class="text-[11px] font-medium text-white/80">
                        Database Synced
                    </span>
                    <span id="cho-stat-pill-barangays2" class="inline-flex items-center gap-1 text-[11px] font-semibold text-white">
                        <span>↑</span> Active Cohort
                    </span>
                </div>
            </div>
        </div>

        <!-- Card 2: Eligible Infants (Orange/Amber Theme with Integrated Background Photo) -->
        <div id="cho-stat-card-infants2" class="group relative overflow-hidden rounded-none p-5 bg-[#e66a00] text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
            <!-- Background Photo from assets/images/nip/nip2.webp: Resting color/opacity returned, Enhanced on hover -->
            <img loading="lazy" decoding="async" id="cho-stat-bg-img-infants2" 
                 src="<?= asset('images/nip/nip2.webp') ?>" 
                 alt="Infants Immunization" 
                 class="absolute inset-0 w-full h-full object-cover object-center opacity-45 mix-blend-overlay group-hover:opacity-75 group-hover:mix-blend-normal group-hover:scale-105 group-hover:brightness-105 transition-all duration-500 ease-out pointer-events-none" />

            <!-- Dark gradient protective vignette on hover for maximum text contrast -->
            <div id="cho-stat-overlay-infants2" class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[4]"></div>

            <!-- Background Slightly Tilted SVG Watermark: Family / Children Group -->
            <svg id="cho-stat-bg-icon-infants2" class="absolute right-2 bottom-1.5 w-24 h-24 text-white/20 pointer-events-none transform -rotate-6 z-[5] group-hover:scale-110 group-hover:rotate-0 transition-transform duration-500 ease-out" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" d="M12 6a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm-1.5 8a4 4 0 0 0-4 4 2 2 0 0 0 2 2h7a2 2 0 0 0 2-2 4 4 0 0 0-4-4h-3Zm6.82-3.096a5.51 5.51 0 0 0-2.797-6.293 3.5 3.5 0 1 1 2.796 6.292ZM19.5 18h.5a2 2 0 0 0 2-2 4 4 0 0 0-4-4h-1.1a5.503 5.503 0 0 1-.471.762A5.998 5.998 0 0 1 19.5 18ZM4 7.5a3.5 3.5 0 0 1 5.477-2.889 5.5 5.5 0 0 0-2.796 6.293A3.501 3.501 0 0 1 4 7.5ZM7.1 12H6a4 4 0 0 0-4 4 2 2 0 0 0 2 2h.5a5.998 5.998 0 0 1 3.071-5.238A5.505 5.505 0 0 1 7.1 12Z" clip-rule="evenodd"/>
            </svg>

            <!-- Card Content -->
            <div id="cho-stat-content-infants2" class="relative z-10">
                <!-- Top Row: Label & Index -->
                <div id="cho-stat-header-infants2" class="flex items-center justify-between">
                    <span id="cho-stat-label-infants2" class="text-[11px] font-bold uppercase tracking-wider text-white/90">
                        Eligible Population
                    </span>
                    <span id="cho-stat-idx-infants2" class="text-xs font-black tracking-widest text-white/60">
                        02
                    </span>
                </div>

                <!-- Big Value with Money Font (Flowbite Skeleton while awaiting data) -->
                <div id="cho-stat-val-infants2" class="font-money text-3xl sm:text-4xl font-black text-white tracking-tight mt-1">
                    <div role="status" class="animate-pulse py-1.5">
                        <div class="h-8 bg-white/30 rounded-md w-28"></div>
                        <span class="sr-only">Loading...</span>
                    </div>
                </div>

                <!-- Horizontal Divider Line -->
                <div id="cho-stat-divider-infants2" class="w-full border-t border-white/20 my-2.5"></div>

                <!-- Bottom Row: Subtitle & Status Badge -->
                <div id="cho-stat-footer-infants2" class="flex items-center justify-between text-xs text-white/90">
                    <span id="cho-stat-sub-infants2" class="text-[11px] font-medium text-white/80">
                        Database Synced
                    </span>
                    <span id="cho-stat-pill-infants2" class="inline-flex items-center gap-1 text-[11px] font-semibold text-white">
                        <span>👥</span> Eligible Pop
                    </span>
                </div>
            </div>
        </div>

        <!-- Card 3: Childrens Immunized / FIC (Deep Teal/Emerald Theme with Integrated Background Photo) -->
        <div id="cho-stat-card-childrens2" class="group relative overflow-hidden rounded-none p-5 bg-[#007a64] text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
            <!-- Background Photo from assets/images/nip/nip3.webp: Resting color/opacity returned, Enhanced on hover -->
            <img loading="lazy" decoding="async" id="cho-stat-bg-img-childrens2" 
                 src="<?= asset('images/nip/nip3.webp') ?>" 
                 alt="Childrens Immunization" 
                 class="absolute inset-0 w-full h-full object-cover object-[center_20%] opacity-45 mix-blend-overlay group-hover:opacity-75 group-hover:mix-blend-normal group-hover:scale-105 group-hover:brightness-105 transition-all duration-500 ease-out pointer-events-none" />

            <!-- Dark gradient protective vignette on hover for maximum text contrast -->
            <div id="cho-stat-overlay-childrens2" class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[4]"></div>

            <!-- Background Slightly Tilted SVG Watermark: Heart Shield (Adjusted to move higher up to the top) -->
            <svg id="cho-stat-bg-icon-childrens2" class="absolute right-2 bottom-5 w-24 h-24 text-white/20 pointer-events-none transform -rotate-6 z-[5] group-hover:scale-110 group-hover:rotate-0 transition-transform duration-500 ease-out" fill="currentColor" viewBox="0 0 24 24">
                <path d="m12.75 20.66 6.184-7.098c2.677-2.884 2.559-6.506.754-8.705-.898-1.095-2.206-1.816-3.72-1.855-1.293-.034-2.652.43-3.963 1.442-1.315-1.012-2.678-1.476-3.973-1.442-1.515.04-2.825.76-3.724 1.855-1.806 2.201-1.915 5.823.772 8.706l6.183 7.097c.19.216.46.34.743.34a.985.985 0 0 0 .743-.34Z"/>
            </svg>

            <!-- Card Content -->
            <div id="cho-stat-content-childrens2" class="relative z-10">
                <!-- Top Row: Label & Index -->
                <div id="cho-stat-header-childrens2" class="flex items-center justify-between">
                    <span id="cho-stat-label-childrens2" class="text-[11px] font-bold uppercase tracking-wider text-white/90">
                        FIC Accomplished
                    </span>
                    <span id="cho-stat-idx-childrens2" class="text-xs font-black tracking-widest text-white/60">
                        03
                    </span>
                </div>

                <!-- Big Value with Money Font (Flowbite Skeleton while awaiting data) -->
                <div id="cho-stat-val-childrens2" class="font-money text-3xl sm:text-4xl font-black text-white tracking-tight mt-1">
                    <div role="status" class="animate-pulse py-1.5">
                        <div class="h-8 bg-white/30 rounded-md w-28"></div>
                        <span class="sr-only">Loading...</span>
                    </div>
                </div>

                <!-- Horizontal Divider Line -->
                <div id="cho-stat-divider-childrens2" class="w-full border-t border-white/20 my-2.5"></div>

                <!-- Bottom Row: Subtitle & Status Badge -->
                <div id="cho-stat-footer-childrens2" class="flex items-center justify-between text-xs text-white/90">
                    <span id="cho-stat-sub-childrens2" class="text-[11px] font-medium text-white/80">
                        Database Synced
                    </span>
                    <span id="cho-stat-pill-childrens2" class="inline-flex items-center gap-1 text-[11px] font-semibold text-white">
                        <span>✓</span> Verified FIC
                    </span>
                </div>
            </div>
        </div>

        <!-- Card 4: FIC Coverage Rate (Crimson/Red Theme with Integrated Background Photo) -->
        <div id="cho-stat-card-coverage2" class="group relative overflow-hidden rounded-none p-5 bg-[#c00030] text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
            <!-- Background Photo from assets/images/nip/nip4.webp: Resting color/opacity returned, Enhanced on hover -->
            <img loading="lazy" decoding="async" id="cho-stat-bg-img-coverage2" 
                 src="<?= asset('images/nip/nip4.webp') ?>" 
                 alt="Coverage Benchmark" 
                 class="absolute inset-0 w-full h-full object-cover object-center opacity-45 mix-blend-overlay group-hover:opacity-75 group-hover:mix-blend-normal group-hover:scale-105 group-hover:brightness-105 transition-all duration-500 ease-out pointer-events-none" />

            <!-- Dark gradient protective vignette on hover for maximum text contrast -->
            <div id="cho-stat-overlay-coverage2" class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[4]"></div>

            <!-- Background Slightly Tilted SVG Watermark: Orbit Target -->
            <svg id="cho-stat-bg-icon-coverage2" class="absolute right-2 bottom-1.5 w-24 h-24 text-white/20 pointer-events-none transform -rotate-6 z-[5] group-hover:scale-110 group-hover:rotate-0 transition-transform duration-500 ease-out" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-width="2" d="M8.737 8.737a21.49 21.49 0 0 1 3.308-2.724m0 0c3.063-2.026 5.99-2.641 7.331-1.3 1.827 1.828.026 6.591-4.023 10.64-4.049 4.049-8.812 5.85-10.64 4.023-1.33-1.33-.736-4.218 1.249-7.253m6.083-6.11c-3.063-2.026-5.99-2.641-7.331-1.3-1.827 1.828-.026 6.591 4.023 10.64m3.308-9.34a21.497 21.497 0 0 1 3.308 2.724m2.775 3.386c1.985 3.035 2.579 5.923 1.248 7.253-1.336 1.337-4.245.732-7.295-1.275M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"/>
            </svg>

            <!-- Card Content -->
            <div id="cho-stat-content-coverage2" class="relative z-10">
                <!-- Top Row: Label & Index -->
                <div id="cho-stat-header-coverage2" class="flex items-center justify-between">
                    <span id="cho-stat-label-coverage2" class="text-[11px] font-bold uppercase tracking-wider text-white/90">
                        FIC Coverage
                    </span>
                    <span id="cho-stat-idx-coverage2" class="text-xs font-black tracking-widest text-white/60">
                        04
                    </span>
                </div>

                <!-- Big Value with Money Font (Flowbite Skeleton while awaiting data) -->
                <div id="cho-stat-val-coverage2" class="font-money text-3xl sm:text-4xl font-black text-white tracking-tight mt-1">
                    <div role="status" class="animate-pulse py-1.5">
                        <div class="h-8 bg-white/30 rounded-md w-24"></div>
                        <span class="sr-only">Loading...</span>
                    </div>
                </div>

                <!-- Horizontal Divider Line -->
                <div id="cho-stat-divider-coverage2" class="w-full border-t border-white/20 my-2.5"></div>

                <!-- Bottom Row: Subtitle & Status Badge -->
                <div id="cho-stat-footer-coverage2" class="flex items-center justify-between text-xs text-white/90">
                    <span id="cho-stat-sub-coverage2" class="text-[11px] font-medium text-white/80">
                        Database Synced
                    </span>
                    <span id="cho-stat-pill-coverage2" class="inline-flex items-center gap-1 text-[11px] font-semibold text-white">
                        <span>📊</span> Gap: 21.3%
                    </span>
                </div>
            </div>
        </div>

    </div>

    <!-- EXPANDABLE DUPLICATED STATS GRID (Revealed by clicking SEE MORE below) -->
    <div id="cho-nip-stats-expandable2" class="grid grid-rows-[0fr] opacity-0 transition-all duration-300 ease-out overflow-hidden">
        <div id="cho-nip-stats-expandable-inner2" class="min-h-0">
            <div id="cho-nip-stats-grid-extra2" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-1">

                <!-- Extra Card 05 (Plain with Photo - General Stats Highlight) -->
                <div id="cho-stat-card-barangays-extra2" class="group relative overflow-hidden rounded-none p-4 bg-slate-900 border-t-4 border-t-amber-400 text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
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
                                <span id="cho-stat-label-barangays-extra2" class="text-[11px] font-bold uppercase tracking-wider text-white/90 truncate">
                                    Fully Completed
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
                <div id="cho-stat-card-infants-extra2" class="group relative overflow-hidden rounded-none p-4 bg-slate-900 border-t-4 border-t-amber-400 text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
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
                <div id="cho-stat-card-childrens-extra2" class="group relative overflow-hidden rounded-none p-4 bg-slate-900 border-t-4 border-t-amber-400 text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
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
                <div id="cho-stat-card-coverage-extra2" class="group relative overflow-hidden rounded-none p-4 bg-slate-900 border-t-4 border-t-amber-400 text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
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
                <div id="cho-nip2-calc-card-<?= $card['id'] ?>" class="group relative overflow-hidden rounded-none p-4 bg-slate-900 text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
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
                <div id="cho-nip2-calc-card-<?= $card['id'] ?>" class="group relative overflow-hidden rounded-none p-4 bg-slate-900 text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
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
    <div id="cho-nip-stats-more-wrap2" class="flex items-center justify-center -mt-3">
        <button type="button"
                id="cho-nip-stats-see-more2"
                aria-expanded="false"
                aria-controls="cho-nip-stats-expandable2"
                class="group inline-flex items-center gap-1.5 px-3 py-1 text-[11px] sm:text-xs font-extrabold tracking-widest uppercase text-slate-500 hover:text-slate-900 hover:underline underline-offset-4 transition-all duration-200 cursor-pointer select-none">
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
        <div id="cho-nip-systems-header" class="flex items-center justify-between px-1">
            <h2 id="cho-nip-systems-heading" class="text-xs sm:text-sm font-extrabold font-heading tracking-wide uppercase text-cho-blue-900 dark:text-cho-blue-400">
                NIP Program Data Management & Excel Actions
            </h2>
            <span id="cho-nip-systems-sub" class="text-xs text-slate-400">
                Uploaded Workbook: <button type="button" id="cho-nip-active-file-btn" title="Click to copy workbook path" class="cursor-pointer hover:underline"><code id="cho-nip-active-file-code" class="text-cho-blue-700 dark:text-cho-blue-400 font-mono">None</code></button>
            </span>
        </div>

        <!-- 3-Column Responsive Grid matching cho-systems-grid with Decreased Height -->
        <div id="cho-systems-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">

            <!-- Card 1: Load / Switch Excel Workbook (Opens Dedicated Right Drawer #drawer-nip-load) -->
            <button type="button" 
                    id="cho-nip-action-load-card" 
                    data-cho-drawer-target="drawer-nip-load" 
                    data-drawer-placement="right" 
                    aria-controls="drawer-nip-load" 
                    class="group relative flex items-center justify-between p-3.5 sm:p-4 bg-white hover:bg-slate-50/80 border border-slate-200/90 hover:border-slate-300 rounded-2xl shadow-xs hover:shadow-md transition-all duration-200 text-left w-full cursor-pointer">
                <div id="cho-nip-action-left-load" class="flex-1 pr-3 space-y-1.5 min-w-0">
                    <div id="cho-nip-action-icon-load" class="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2 1.5 3 3.5 3h9c2 0 3.5-1 3.5-3V7c0-2-1.5-3-3.5-3h-9C5.5 4 4 5 4 7z"/>
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m-6-8h2"/>
                        </svg>
                    </div>
                    <div id="cho-nip-action-text-load" class="min-w-0">
                        <h3 id="cho-nip-action-title-load" class="text-sm sm:text-base font-bold text-slate-900 group-hover:text-cho-blue-700 transition-colors truncate">
                            Load Active Excel Sheet
                        </h3>
                        <p id="cho-nip-action-desc-load" class="text-xs text-slate-500 leading-relaxed mt-1 line-clamp-1">
                            Switch workbook or inspect server repo
                        </p>
                    </div>
                </div>
                <!-- Right Side Graphic / Preview Thumbnail (Decreased Height) -->
                <div id="cho-nip-action-img-wrap-load" class="shrink-0 w-24 h-16 sm:w-28 sm:h-18 bg-transparent flex items-center justify-center p-1.5">
                    <img id="cho-nip-action-img-load" src="<?= asset('images/systems/nip-preview.svg') ?>" alt="Load Excel Sheet" class="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
            </button>

            <!-- Card 2: Update & Replace Marawi Population Table (Opens Dedicated Right Drawer #drawer-nip-generate) -->
            <button type="button" 
                    id="cho-nip-action-generate-card" 
                    data-cho-drawer-target="drawer-nip-generate" 
                    data-drawer-placement="right" 
                    aria-controls="drawer-nip-generate" 
                    class="group relative flex items-center justify-between p-3.5 sm:p-4 bg-white hover:bg-slate-50/80 border border-slate-200/90 hover:border-slate-300 rounded-2xl shadow-xs hover:shadow-md transition-all duration-200 text-left w-full cursor-pointer">
                <div id="cho-nip-action-left-generate" class="flex-1 pr-3 space-y-1.5 min-w-0">
                    <div id="cho-nip-action-icon-generate" class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/>
                        </svg>
                    </div>
                    <div id="cho-nip-action-text-generate" class="min-w-0">
                        <h3 id="cho-nip-action-title-generate" class="text-sm sm:text-base font-bold text-slate-900 group-hover:text-cho-blue-700 transition-colors truncate">
                            Update Population Registry
                        </h3>
                        <p id="cho-nip-action-desc-generate" class="text-xs text-slate-500 leading-relaxed mt-1 line-clamp-1">
                            Import .csv or .xlsx to replace Marawi Population table
                        </p>
                    </div>
                </div>
                <!-- Right Side Graphic / Preview Thumbnail (Decreased Height) -->
                <div id="cho-nip-action-img-wrap-generate" class="shrink-0 w-24 h-16 sm:w-28 sm:h-18 bg-transparent flex items-center justify-center p-2">
                    <img id="cho-nip-action-img-generate" src="<?= asset('images/icons/generate.svg') ?>" alt="Update Population Registry" class="w-full h-full object-contain group-hover:scale-105 transition-transform" />
                </div>
            </button>

            <!-- Card 3: Reset Quarter Raw Inputs (Opens Dedicated Right Drawer #drawer-nip-reset) -->
            <button type="button" 
                    id="cho-nip-action-reset-card" 
                    data-cho-drawer-target="drawer-nip-reset" 
                    data-drawer-placement="right" 
                    aria-controls="drawer-nip-reset" 
                    class="group relative flex items-center justify-between p-3.5 sm:p-4 bg-white hover:bg-slate-50/80 border border-slate-200/90 hover:border-slate-300 rounded-2xl shadow-xs hover:shadow-md transition-all duration-200 text-left w-full cursor-pointer">
                <div id="cho-nip-action-left-reset" class="flex-1 pr-3 space-y-1.5 min-w-0">
                    <div id="cho-nip-action-icon-reset" class="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                        </svg>
                    </div>
                    <div id="cho-nip-action-text-reset" class="min-w-0">
                        <h3 id="cho-nip-action-title-reset" class="text-sm sm:text-base font-bold text-slate-900 group-hover:text-cho-blue-700 transition-colors truncate">
                            Quarter Input Reset Tool
                        </h3>
                        <p id="cho-nip-action-desc-reset" class="text-xs text-slate-500 leading-relaxed mt-1 line-clamp-1">
                            Clear Q1–Q4 raw entries safely by date
                        </p>
                    </div>
                </div>
                <!-- Right Side Graphic / Preview Thumbnail (Decreased Height) -->
                <div id="cho-nip-action-img-wrap-reset" class="shrink-0 w-24 h-16 sm:w-28 sm:h-18 bg-transparent flex items-center justify-center p-2">
                    <img id="cho-nip-action-img-reset" src="<?= asset('images/icons/reset.svg') ?>" alt="Reset Quarter" class="w-full h-full object-contain group-hover:scale-105 transition-transform" />
                </div>
            </button>

            <!-- Card 4: Direct Export Master Workbook (Formula Intact Download) -->
            <a href="<?= url('/api/v1/nip/download?file=MARAWI+NIP+DATA+-+UPGRADED.xlsx') ?>" 
               id="cho-nip-action-download-card" 
               class="group relative flex items-center justify-between p-3.5 sm:p-4 bg-white hover:bg-slate-50/80 border border-slate-200/90 hover:border-slate-300 rounded-2xl shadow-xs hover:shadow-md transition-all duration-200">
                <div id="cho-nip-action-left-download" class="flex-1 pr-3 space-y-1.5 min-w-0">
                    <div id="cho-nip-action-icon-download" class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                        <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                        </svg>
                    </div>
                    <div id="cho-nip-action-text-download" class="min-w-0">
                        <h3 id="cho-nip-action-title-download" class="text-sm sm:text-base font-bold text-slate-900 group-hover:text-cho-blue-700 transition-colors truncate">
                            Save Workbook (.xlsx)
                        </h3>
                        <p id="cho-nip-action-desc-download" class="text-xs text-slate-500 leading-relaxed mt-1 line-clamp-1">
                            Save updated formula-intact Excel file
                        </p>
                    </div>
                </div>
                <!-- Right Side Graphic / Preview Thumbnail (Decreased Height) -->
                <div id="cho-nip-action-img-wrap-download" class="shrink-0 w-24 h-16 sm:w-28 sm:h-18 bg-transparent flex items-center justify-center p-2">
                    <img id="cho-nip-action-img-download" src="<?= asset('images/icons/export.svg') ?>" alt="Export Master" class="w-full h-full object-contain group-hover:scale-105 transition-transform" />
                </div>
            </a>

            <!-- Card 5: Upload Updated Field Sheet (Opens Dedicated Right Drawer #drawer-nip-upload) -->
            <button type="button" 
                    id="cho-nip-action-upload-card" 
                    data-cho-drawer-target="drawer-nip-upload" 
                    data-drawer-placement="right" 
                    aria-controls="drawer-nip-upload" 
                    class="group relative flex items-center justify-between p-3.5 sm:p-4 bg-white hover:bg-slate-50/80 border border-slate-200/90 hover:border-slate-300 rounded-2xl shadow-xs hover:shadow-md transition-all duration-200 text-left w-full cursor-pointer">
                <div id="cho-nip-action-left-upload" class="flex-1 pr-3 space-y-1.5 min-w-0">
                    <div id="cho-nip-action-icon-upload" class="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
                        </svg>
                    </div>
                    <div id="cho-nip-action-text-upload" class="min-w-0">
                        <h3 id="cho-nip-action-title-upload" class="text-sm sm:text-base font-bold text-slate-900 group-hover:text-cho-blue-700 transition-colors truncate">
                            Upload Updated Workbook
                        </h3>
                        <p id="cho-nip-action-desc-upload" class="text-xs text-slate-500 leading-relaxed mt-1 line-clamp-1">
                            Sync raw inputs from health stations
                        </p>
                    </div>
                </div>
                <!-- Right Side Graphic / Preview Thumbnail (Decreased Height) -->
                <div id="cho-nip-action-img-wrap-upload" class="shrink-0 w-24 h-16 sm:w-28 sm:h-18 bg-transparent flex items-center justify-center p-2">
                    <img id="cho-nip-action-img-upload" src="<?= asset('images/icons/upload.svg') ?>" alt="Upload Workbook" class="w-full h-full object-contain group-hover:scale-105 transition-transform" />
                </div>
            </button>

            <!-- Card 6: 74 Barangay Population Baseline Master -->
            <div id="cho-nip-action-census-card" 
                 class="group relative flex items-center justify-between p-3.5 sm:p-4 bg-white hover:bg-slate-50/80 border border-slate-200/90 hover:border-slate-300 rounded-2xl shadow-xs transition-all duration-200">
                <div id="cho-nip-action-left-census" class="flex-1 pr-3 space-y-1.5 min-w-0">
                    <div id="cho-nip-action-icon-census" class="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                        </svg>
                    </div>
                    <div id="cho-nip-action-text-census" class="min-w-0">
                        <h3 id="cho-nip-action-title-census" class="text-sm sm:text-base font-bold text-slate-900 group-hover:text-cho-blue-700 transition-colors truncate">
                            74 Barangay Cohorts
                        </h3>
                        <p id="cho-nip-action-desc-census" class="text-xs text-slate-500 leading-relaxed mt-1 line-clamp-1">
                            4 CHO Catchments & Target Matrix
                        </p>
                    </div>
                </div>
                <!-- Right Side Graphic / Preview Thumbnail (Decreased Height) -->
                <div id="cho-nip-action-img-wrap-census" class="shrink-0 w-24 h-16 sm:w-28 sm:h-18 bg-transparent flex items-center justify-center p-2">
                    <img id="cho-nip-action-img-census" src="<?= asset('images/icons/census.svg') ?>" alt="Barangay Master" class="w-full h-full object-contain group-hover:scale-105 transition-transform" />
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
    <div id="cho-nip-canvas-card" class="hidden min-h-[44vh] flex flex-col items-center justify-center p-8 bg-slate-50/70 border border-slate-200/90 rounded-xl shadow-xs text-center space-y-3">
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

    <!-- Flowbite Charts Skeleton (Shown briefly while charts initialize) -->
    <div id="cho-nip-charts-skeleton" class="hidden grid grid-cols-1 lg:grid-cols-12 gap-4">
        <!-- Dumbbell Chart Widget Placeholder Skeleton -->
        <div role="status" class="lg:col-span-8 bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 shadow-xs animate-pulse flex flex-col justify-between">
            <div>
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-slate-100">
                    <div>
                        <div class="h-3.5 bg-slate-200 rounded-full w-64 mb-2"></div>
                        <div class="h-2.5 bg-slate-200 rounded-full w-48"></div>
                    </div>
                    <div class="h-6 bg-slate-200 rounded-lg w-36"></div>
                </div>
                <div class="flex justify-end gap-4 mt-4 mb-5">
                    <div class="flex items-center gap-1.5">
                        <div class="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                        <div class="h-2.5 bg-slate-200 rounded-full w-24"></div>
                    </div>
                    <div class="flex items-center gap-1.5">
                        <div class="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                        <div class="h-2.5 bg-slate-200 rounded-full w-20"></div>
                    </div>
                </div>
                <div class="space-y-4 py-1">
                    <div class="flex items-center gap-4">
                        <div class="h-2.5 bg-slate-200 rounded-full w-24 sm:w-28 shrink-0"></div>
                        <div class="flex-1 flex items-center pl-16 sm:pl-24">
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                            <div class="h-0.5 bg-slate-200 flex-1"></div>
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="h-2.5 bg-slate-200 rounded-full w-20 sm:w-28 shrink-0"></div>
                        <div class="flex-1 flex items-center pl-12 sm:pl-20">
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                            <div class="h-0.5 bg-slate-200 flex-1"></div>
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="h-2.5 bg-slate-200 rounded-full w-28 shrink-0"></div>
                        <div class="flex-1 flex items-center pl-8 sm:pl-14">
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                            <div class="h-0.5 bg-slate-200 flex-1"></div>
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="h-2.5 bg-slate-200 rounded-full w-24 sm:w-28 shrink-0"></div>
                        <div class="flex-1 flex items-center pl-24 sm:pl-36">
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                            <div class="h-0.5 bg-slate-200 flex-1"></div>
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="h-2.5 bg-slate-200 rounded-full w-24 sm:w-28 shrink-0"></div>
                        <div class="flex-1 flex items-center pl-24 sm:pl-36">
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                            <div class="h-0.5 bg-slate-200 flex-1"></div>
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="h-2.5 bg-slate-200 rounded-full w-20 sm:w-28 shrink-0"></div>
                        <div class="flex-1 flex items-center pl-16 sm:pl-28">
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                            <div class="h-0.5 bg-slate-200 flex-1"></div>
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="h-2.5 bg-slate-200 rounded-full w-20 sm:w-28 shrink-0"></div>
                        <div class="flex-1 flex items-center pl-14 sm:pl-24">
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                            <div class="h-0.5 bg-slate-200 flex-1"></div>
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="h-2.5 bg-slate-200 rounded-full w-20 sm:w-28 shrink-0"></div>
                        <div class="flex-1 flex items-center pl-4 sm:pl-8">
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                            <div class="h-0.5 bg-slate-200 flex-1"></div>
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="h-2.5 bg-slate-200 rounded-full w-20 sm:w-28 shrink-0"></div>
                        <div class="flex-1 flex items-center pl-4 sm:pl-6">
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                            <div class="h-0.5 bg-slate-200 flex-1"></div>
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="h-2.5 bg-slate-200 rounded-full w-20 sm:w-28 shrink-0"></div>
                        <div class="flex-1 flex items-center pl-20 sm:pl-32">
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                            <div class="h-0.5 bg-slate-200 flex-1"></div>
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="h-2.5 bg-slate-200 rounded-full w-20 sm:w-28 shrink-0"></div>
                        <div class="flex-1 flex items-center pl-20 sm:pl-32">
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                            <div class="h-0.5 bg-slate-200 flex-1"></div>
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="h-2.5 bg-slate-200 rounded-full w-16 sm:w-28 shrink-0"></div>
                        <div class="flex-1 flex items-center pl-2">
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                            <div class="h-0.5 bg-slate-200 flex-1"></div>
                            <div class="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="flex justify-between pl-28 sm:pl-32 pt-4 mt-2 border-t border-slate-100">
                <div class="h-2 bg-slate-200 rounded-full w-6"></div>
                <div class="h-2 bg-slate-200 rounded-full w-8"></div>
                <div class="h-2 bg-slate-200 rounded-full w-8"></div>
                <div class="h-2 bg-slate-200 rounded-full w-8"></div>
                <div class="h-2 bg-slate-200 rounded-full w-8"></div>
                <div class="h-2 bg-slate-200 rounded-full w-8"></div>
            </div>
            <span class="sr-only">Loading dumbbell chart...</span>
        </div>

        <!-- Donut Chart Widget Placeholder Skeleton -->
        <div role="status" class="lg:col-span-4 bg-white border border-slate-200/90 rounded-xl p-5 shadow-xs animate-pulse flex flex-col justify-between">
            <div>
                <div class="h-3 bg-slate-200 rounded-full w-40 mb-2.5"></div>
                <div class="h-2.5 bg-slate-200 rounded-full w-32 mb-6"></div>
                <div class="flex items-center justify-center py-4">
                    <div class="w-40 h-40 rounded-full border-[18px] border-slate-200"></div>
                </div>
            </div>
            <div class="space-y-2.5 pt-4 border-t border-slate-100">
                <div class="flex justify-between"><div class="h-2.5 bg-slate-200 rounded-full w-24"></div><div class="h-2.5 bg-slate-200 rounded-full w-16"></div></div>
                <div class="flex justify-between"><div class="h-2.5 bg-slate-200 rounded-full w-24"></div><div class="h-2.5 bg-slate-200 rounded-full w-16"></div></div>
                <div class="flex justify-between"><div class="h-2.5 bg-slate-200 rounded-full w-24"></div><div class="h-2.5 bg-slate-200 rounded-full w-16"></div></div>
                <div class="flex justify-between"><div class="h-2.5 bg-slate-200 rounded-full w-28"></div><div class="h-2.5 bg-slate-200 rounded-full w-16"></div></div>
            </div>
            <span class="sr-only">Loading donut chart...</span>
        </div>
    </div>

    <!-- Charts Container (Visible immediately when hydrated from Database / Mock state) -->
    <div id="cho-nip-charts-container" class="space-y-4">

        <!-- 2-Column Responsive Charts Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <!-- Chart 1: 18 Antigens Coverage Performance (Dumbbell / Lollipop Chart from ANNUAL!A11:F28) -->
            <div class="lg:col-span-8 min-w-0 overflow-hidden bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 shadow-xs space-y-3">
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-2 border-b border-slate-100">
                    <div>
                        <h3 class="text-sm sm:text-base font-bold text-slate-800">
                            18 Antigens Routine Immunization Performance
                        </h3>
                        <p class="text-xs text-slate-500 mt-0.5">
                            Dumbbell / Lollipop Comparison (ANNUAL A11:F28 &bull; Target vs Accomplished)
                        </p>
                    </div>
                    <span class="self-start sm:self-auto text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-lg whitespace-nowrap">
                        Coverage Benchmark: 95%
                    </span>
                </div>
                <div id="cho-nip-antigens-chart" class="w-full min-w-0 min-h-[560px] sm:min-h-[640px]"></div>
            </div>

            <!-- Chart 2: Catchment Area Quotas / FIC Contribution (Donut Chart) -->
            <div class="lg:col-span-4 min-w-0 overflow-hidden bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 shadow-xs flex flex-col justify-between gap-3">
                <div class="space-y-3">
                    <div class="flex items-center justify-between pb-2 border-b border-slate-100">
                        <div>
                            <h3 class="text-sm sm:text-base font-bold text-slate-800">
                                CHO Catchment Shares
                            </h3>
                            <p class="text-xs text-slate-500 mt-0.5">
                                FIC distribution across City Catchments
                            </p>
                        </div>
                    </div>
                    <div id="cho-nip-catchments-chart" class="w-full min-h-[290px] sm:min-h-[300px] flex items-center justify-center"></div>
                    <div id="cho-nip-catchments-legend" class="grid grid-cols-2 gap-x-4 gap-y-2 p-2.5 bg-slate-50/80 border border-slate-100 rounded-xl text-xs"></div>
                </div>

                <!-- Quick Catchment Quota Summary Table -->
                <div id="cho-nip-catchments-summary" class="border-t border-slate-100 pt-2.5 text-xs divide-y divide-slate-100/80">
                    <!-- Populated dynamically by charts.js -->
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
     class="fixed top-0 right-0 z-50 h-screen p-5 sm:p-6 overflow-y-auto transition-transform translate-x-full bg-white border-l border-slate-200 w-full sm:w-[480px] md:w-[520px] max-w-full shadow-2xl flex flex-col justify-between" 
     tabindex="-1" 
     aria-labelledby="drawer-nip-load-label" 
     aria-hidden="true">

    <div id="drawer-nip-load-top-section" class="space-y-4">
        <!-- Drawer Header -->
        <div id="drawer-nip-load-header" class="border-b border-slate-200 pb-3 flex items-center justify-between">
            <div id="drawer-nip-load-title-group" class="flex items-center gap-2">
                <div id="drawer-nip-load-icon-wrap" class="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2 1.5 3 3.5 3h9c2 0 3.5-1 3.5-3V7c0-2-1.5-3-3.5-3h-9C5.5 4 4 5 4 7z"/>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m-6-8h2"/>
                    </svg>
                </div>
                <h5 id="drawer-nip-load-label" class="text-base font-bold text-slate-900">
                    Load Active Sheet
                </h5>
            </div>

            <!-- Close Drawer Button -->
            <button type="button" 
                    id="drawer-nip-load-close-btn" 
                    data-cho-drawer-hide="drawer-nip-load" 
                    aria-controls="drawer-nip-load" 
                    class="text-slate-400 bg-transparent hover:bg-slate-100 hover:text-slate-900 rounded-lg text-sm w-8 h-8 inline-flex items-center justify-center transition-colors cursor-pointer">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
                <span class="sr-only">Close drawer</span>
            </button>
        </div>

        <p class="text-xs text-slate-500 leading-relaxed">
            Select an Excel workbook from the server repository (<code class="px-1 py-0.5 bg-slate-100 rounded font-mono text-[11px]">d:/laragon/www/SHEETS</code>) or upload a new sheet below to bind with the dashboard charts and coverage counters.
        </p>

        <!-- Form: Load Workbook -->
        <form id="nip-drawer-load-form" class="space-y-4">
            <div id="nip-drawer-load-field" class="hidden space-y-2">
                <label for="nip-select-active-file" class="block text-xs font-semibold text-slate-700">
                    Discovered Workbooks (Auto-Detected)
                </label>
                <!-- Dynamic Dropdown from Storage.nipWorkbooks -->
                <div id="nip-drawer-load-files-list" class="relative"></div>
            </div>

            <!-- Flowbite Medium Dropzone File Upload -->
            <div id="nip-load-dropzone-container" class="flex flex-col items-center justify-center w-full">
                <label for="nip-load-dropzone-file" class="flex flex-col items-center justify-center w-full h-36 bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:bg-slate-100/80 hover:border-slate-400 transition-colors">
                    <div class="flex flex-col items-center justify-center text-slate-500 pt-3 pb-3 px-4 text-center">
                        <svg class="w-7 h-7 mb-2 text-slate-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h3a3 3 0 0 0 0-6h-.025a5.56 5.56 0 0 0 .025-.5A5.5 5.5 0 0 0 7.207 9.021C7.137 9.017 7.071 9 7 9a4 4 0 1 0 0 8h2.167M12 19v-9m0 0-2 2m2-2 2 2"/>
                        </svg>
                        <p class="mb-1 text-xs text-slate-700"><span class="font-bold">Click to upload</span> or drag and drop</p>
                        <p class="text-[11px] text-slate-400">Excel files: .xlsx, .xlsm (Max 25MB)</p>
                        <div id="nip-load-dropzone-filename" class="text-xs font-semibold text-cho-blue-900 mt-1 hidden truncate max-w-xs"></div>
                    </div>
                    <input id="nip-load-dropzone-file" name="dropzone_workbook" type="file" accept=".xlsx,.xlsm" class="hidden" />
                </label>
            </div>

            <!-- Feedback Display Box -->
            <div id="nip-load-feedback" class="hidden"></div>

            <!-- Submit Button (Medium Size with cho-nip-dashboard-title text color bg-cho-blue-900) -->
            <button type="submit" 
                    id="nip-btn-submit-load" 
                    class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-cho-blue-900 hover:bg-cho-blue-950 active:bg-cho-blue-950 focus:ring-4 focus:ring-cho-blue-300/40 rounded-xl shadow-xs transition-all cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed">
                <div id="nip-btn-submit-load-spinner" role="status" class="hidden text-center">
                    <svg aria-hidden="true" class="inline w-5 h-5 text-cho-blue-200/40 animate-spin fill-white" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                        <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
                    </svg>
                    <span class="sr-only">Loading...</span>
                </div>
                <span id="nip-btn-submit-load-text">Switch Active Sheet</span>
            </button>
        </form>
    </div>

    <!-- Drawer Footer Note -->
    <div id="drawer-nip-load-footer" class="border-t border-slate-200 pt-3 text-[11px] text-slate-400 text-center">
        City Health Office Marawi &bull; NIP Data Engine v2.0
    </div>

</div>

<!-- DRAWER 2: UPDATE & REPLACE MARAWI POPULATION TABLE -->
<div id="drawer-nip-generate" 
     data-cho-nip-drawer 
     class="fixed top-0 right-0 z-50 h-screen p-5 sm:p-6 overflow-y-auto transition-transform translate-x-full bg-white border-l border-slate-200 rounded-l-2xl w-full sm:w-[480px] md:w-[520px] max-w-full shadow-2xl flex flex-col justify-between" 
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
     class="fixed top-0 right-0 z-50 h-screen p-5 sm:p-6 overflow-y-auto transition-transform translate-x-full bg-white border-l border-slate-200 w-full sm:w-[480px] md:w-[520px] max-w-full shadow-2xl flex flex-col justify-between" 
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
     class="fixed top-0 right-0 z-50 h-screen p-5 sm:p-6 overflow-y-auto transition-transform translate-x-full bg-white border-l border-slate-200 w-full sm:w-[480px] md:w-[520px] max-w-full shadow-2xl flex flex-col justify-between" 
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

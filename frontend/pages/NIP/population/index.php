<?php
/**
 * CHO MARAWI PORTAL - MARAWI POPULATION MASTER TABLE
 * Location: frontend/pages/NIP/population/index.php
 */

declare(strict_types=1);

require dirname(dirname(dirname(dirname(__DIR__)))) . '/backend/bootstrap.php';

$pageTitle = 'Marawi Population | City Health Office - Marawi City';

require BASE_PATH . '/frontend/layouts/head.php';
require BASE_PATH . '/frontend/layouts/sidebar.php';
?>

<div id="cho-nip-population-main-container" data-pop-scope="local" class="overflow-x-clip px-3.5 pt-3.5 pb-[calc(9.75rem+env(safe-area-inset-bottom,0px))] sm:p-4 sm:pb-6 sm:ml-72 transition-all space-y-4 sm:space-y-6">

    <!-- TOP HEADER -->
    <div id="cho-nip-population-header" class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2.5 sm:gap-2">
        <div>
            <div class="flex flex-wrap items-center gap-2 sm:gap-2.5">
                <h1 id="cho-nip-population-title" data-i18n="nip.population.title" class="text-[21px] leading-tight sm:text-3xl font-black font-heading tracking-tight text-[#0b2a5b] dark:text-sky-300 sm:text-cho-blue-900">
                    Marawi Population
                </h1>
                <button type="button"
                        id="cho-nip-pop-age-badge"
                        data-age-mode="all_ages"
                        data-tooltip-target="cho-nip-pop-age-badge-tooltip"
                        data-tooltip-placement="right"
                        data-tooltip-trigger="hover"
                        class="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 text-xs sm:text-sm font-extrabold uppercase tracking-wider rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition-colors cursor-pointer cho-pressable">
                    <svg id="cho-nip-pop-age-badge-icon" class="w-4 h-4 text-emerald-100 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M13 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM18 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM14 15a4 4 0 0 0-8 0v3h8v-3ZM6 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM16 18v-3a5.972 5.972 0 0 0-.75-2.906A3.005 3.005 0 0 1 19 15v3h-3ZM4.75 12.094A5.973 5.973 0 0 0 4 15v3H1v-3a3 3 0 0 1 3.75-2.906Z"/>
                    </svg>
                    <span id="cho-nip-pop-age-badge-text" data-i18n="nip.population.allAges">ALL AGES</span>
                </button>
                <div id="cho-nip-pop-age-badge-tooltip" role="tooltip" class="pointer-events-none absolute z-50 invisible hidden sm:inline-block px-3 py-1.5 text-xs font-semibold text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-lg opacity-0 tooltip whitespace-nowrap">
                    <span id="cho-nip-pop-age-badge-tooltip-text" data-i18n="nip.population.ageTooltip">Click to switch to UNDER 1 (Babies) population</span>
                    <div class="tooltip-arrow" data-popper-arrow></div>
                </div>
            </div>
            <p id="cho-nip-population-subtitle" class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                Census Year <span id="cho-nip-pop-subtitle-year" class="font-bold text-cho-blue-800 dark:text-sky-300"><?= e(date('Y')) ?></span> &bull; Barangay Population &amp; NIP Target Registry
            </p>
        </div>
        <div id="cho-nip-pop-badge-wrap" class="flex items-center gap-2">
            <button type="button"
                    id="cho-nip-pop-btn-add"
                    data-cho-drawer-target="drawer-nip-pop-add"
                    data-drawer-placement="right"
                    aria-controls="drawer-nip-pop-add"
                    class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-white bg-[#0c2854] hover:bg-[#091e40] sm:bg-cho-blue-900 sm:hover:bg-cho-blue-950 active:bg-cho-blue-950 focus:ring-4 focus:ring-cho-blue-300/40 rounded-full sm:rounded-xl shadow-xs transition-colors cursor-pointer cho-pressable">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                </svg>
                <span data-i18n="buttons.addBarangay">Add Barangay Entry</span>
            </button>
        </div>
    </div>

    <!-- COMPACT SUMMARY STATS -->
    <div id="cho-nip-pop-stats-grid" class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">

        <!-- Card 1: Barangay Records (Blue Theme with Integrated Background Photo) -->
        <div id="cho-nip-pop-stat-records" class="cho-kpi-card cho-kpi-blue group relative overflow-hidden rounded-[18px] sm:rounded-none p-3.5 sm:p-5 bg-[#005bf8] text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
            <img loading="lazy" decoding="async" src="<?= asset('images/nip/nip1.webp') ?>"
                 alt="Barangays Population"
                 class="absolute inset-0 w-full h-full object-cover object-center opacity-25 sm:opacity-45 mix-blend-luminosity sm:mix-blend-overlay group-hover:opacity-75 group-hover:mix-blend-normal group-hover:scale-105 group-hover:brightness-105 transition-all duration-500 ease-out pointer-events-none" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[4]"></div>
            <svg class="hidden sm:block absolute right-2 bottom-1.5 w-24 h-24 text-white/20 pointer-events-none transform -rotate-6 group-hover:scale-110 group-hover:rotate-0 transition-transform duration-500 ease-out z-[5]" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" d="M11.906 1.994a8.002 8.002 0 0 1 8.09 8.421 7.996 7.996 0 0 1-1.297 3.957.996.996 0 0 1-.133.204l-.108.129c-.178.243-.37.477-.573.699l-5.112 6.224a1 1 0 0 1-1.545 0L5.982 15.26l-.002-.002a18.146 18.146 0 0 1-.309-.38l-.133-.163a.999.999 0 0 1-.13-.202 7.995 7.995 0 0 1 6.498-12.518ZM15 9.997a3 3 0 1 1-5.999 0 3 3 0 0 1 5.999 0Z" clip-rule="evenodd"/>
            </svg>
            <div class="relative z-10">
                <div class="flex items-center justify-between">
                    <span class="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white/95 sm:text-white/90 truncate">Barangay Records</span>
                    <span class="hidden sm:inline text-xs font-black tracking-widest text-white/60">01</span>
                </div>
                <div id="cho-nip-pop-stat-records-val" class="font-money text-[24px] leading-none sm:text-4xl font-black text-white tracking-tight mt-2 sm:mt-1">
                    <div role="status" class="animate-pulse py-1.5"><div class="h-7 sm:h-8 bg-white/30 rounded-md w-16 sm:w-20"></div><span class="sr-only">Loading...</span></div>
                </div>
                <div class="w-full border-t border-white/25 sm:border-white/20 my-2 sm:my-2.5"></div>
                <div class="flex items-center justify-between text-xs text-white/90">
                    <span class="text-[10.5px] sm:text-[11px] font-medium text-white/90 sm:text-white/80 truncate">Marawi City Census</span>
                    <span class="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-white"><span>↑</span> Active Registry</span>
                </div>
            </div>
        </div>

        <!-- Card 2: City Total Pop - C4 (Orange Theme with Integrated Background Photo) -->
        <div id="cho-nip-pop-stat-total" class="cho-kpi-card cho-kpi-orange group relative overflow-hidden rounded-[18px] sm:rounded-none p-3.5 sm:p-5 bg-[#e66a00] text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
            <img loading="lazy" decoding="async" src="<?= asset('images/nip/nip2.webp') ?>"
                 alt="City Total Population"
                 class="absolute inset-0 w-full h-full object-cover object-center opacity-25 sm:opacity-45 mix-blend-luminosity sm:mix-blend-overlay group-hover:opacity-75 group-hover:mix-blend-normal group-hover:scale-105 group-hover:brightness-105 transition-all duration-500 ease-out pointer-events-none" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[4]"></div>
            <svg class="hidden sm:block absolute right-2 bottom-1.5 w-24 h-24 text-white/20 pointer-events-none transform -rotate-6 z-[5] group-hover:scale-110 group-hover:rotate-0 transition-transform duration-500 ease-out" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" d="M12 6a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm-1.5 8a4 4 0 0 0-4 4 2 2 0 0 0 2 2h7a2 2 0 0 0 2-2 4 4 0 0 0-4-4h-3Zm6.82-3.096a5.51 5.51 0 0 0-2.797-6.293 3.5 3.5 0 1 1 2.796 6.292ZM19.5 18h.5a2 2 0 0 0 2-2 4 4 0 0 0-4-4h-1.1a5.503 5.503 0 0 1-.471.762A5.998 5.998 0 0 1 19.5 18ZM4 7.5a3.5 3.5 0 0 1 5.477-2.889 5.5 5.5 0 0 0-2.796 6.293A3.501 3.501 0 0 1 4 7.5ZM7.1 12H6a4 4 0 0 0-4 4 2 2 0 0 0 2 2h.5a5.998 5.998 0 0 1 3.071-5.238A5.505 5.505 0 0 1 7.1 12Z" clip-rule="evenodd"/>
            </svg>
            <div class="relative z-10">
                <div class="flex items-center justify-between">
                    <span class="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white/95 sm:text-white/90 truncate">City Total Pop</span>
                    <span class="hidden sm:inline text-xs font-black tracking-widest text-white/60">02</span>
                </div>
                <div id="cho-nip-pop-stat-total-val" class="font-money text-[24px] leading-none sm:text-4xl font-black text-white tracking-tight mt-2 sm:mt-1">
                    <div role="status" class="animate-pulse py-1.5"><div class="h-7 sm:h-8 bg-white/30 rounded-md w-20 sm:w-28"></div><span class="sr-only">Loading...</span></div>
                </div>
                <div class="w-full border-t border-white/25 sm:border-white/20 my-2 sm:my-2.5"></div>
                <div class="flex items-center justify-between text-xs text-white/90">
                    <span class="text-[10.5px] sm:text-[11px] font-medium text-white/90 sm:text-white/80 truncate">PSA Master Census</span>
                    <span class="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-white"><span>👥</span> Master Pop</span>
                </div>
            </div>
        </div>

        <!-- Card 3: Regional Total Barangays (Emerald Theme with Integrated Background Photo) -->
        <div id="cho-nip-pop-stat-regional-records" class="cho-kpi-card cho-kpi-green group relative overflow-hidden rounded-[18px] sm:rounded-none p-3.5 sm:p-4 sm:self-end bg-[#007a64] text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
            <img loading="lazy" decoding="async" src="<?= asset('images/nip/nip3.webp') ?>"
                 alt="Regional Total Barangays"
                 class="absolute inset-0 w-full h-full object-cover object-[center_20%] opacity-25 sm:opacity-45 mix-blend-luminosity sm:mix-blend-overlay group-hover:opacity-75 group-hover:mix-blend-normal group-hover:scale-105 group-hover:brightness-105 transition-all duration-500 ease-out pointer-events-none" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[4]"></div>
            <svg class="hidden sm:block absolute right-2 bottom-3 w-20 h-20 text-white/20 pointer-events-none transform -rotate-6 z-[5] group-hover:scale-110 group-hover:rotate-0 transition-transform duration-500 ease-out" fill="currentColor" viewBox="0 0 24 24">
                <path d="m12.75 20.66 6.184-7.098c2.677-2.884 2.559-6.506.754-8.705-.898-1.095-2.206-1.816-3.72-1.855-1.293-.034-2.652.43-3.963 1.442-1.315-1.012-2.678-1.476-3.973-1.442-1.515.04-2.825.76-3.724 1.855-1.806 2.201-1.915 5.823.772 8.706l6.183 7.097c.19.216.46.34.743.34a.985.985 0 0 0 .743-.34Z"/>
            </svg>
            <div class="relative z-10">
                <div class="flex items-center justify-between">
                    <span class="text-[10px] font-bold uppercase tracking-wider text-white/95 sm:text-white/90 truncate pr-1 sm:pr-2"><span class="sm:hidden">Regional Brgys</span><span class="hidden sm:inline">Eligible Pop (Regional Barangays)</span></span>
                    <span class="hidden sm:inline text-[11px] font-black tracking-widest text-white/60 shrink-0">03</span>
                </div>
                <div id="cho-nip-pop-stat-regional-records-val" class="font-money text-[24px] leading-none sm:text-3xl font-black text-white tracking-tight mt-2 sm:mt-1">
                    <div role="status" class="animate-pulse py-1"><div class="h-7 bg-white/30 rounded-md w-16 sm:w-24"></div><span class="sr-only">Loading...</span></div>
                </div>
                <div class="w-full border-t border-white/25 sm:border-white/20 my-2"></div>
                <div class="flex items-center justify-between text-xs text-white/90">
                    <span class="text-[10px] font-medium text-white/90 sm:text-white/80 truncate"><span class="sm:hidden">Regional Registry</span><span class="hidden sm:inline">Regional Eligible Barangays</span></span>
                    <span class="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-600 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-2xs"><span>✓</span> Regional</span>
                </div>
            </div>
        </div>

        <!-- Card 4: Regional City Total Pop (Crimson Theme with Integrated Background Photo) -->
        <div id="cho-nip-pop-stat-regional-total" class="cho-kpi-card cho-kpi-crimson group relative overflow-hidden rounded-[18px] sm:rounded-none p-3.5 sm:p-4 sm:self-end bg-[#c00030] text-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl cursor-default">
            <img loading="lazy" decoding="async" src="<?= asset('images/nip/nip4.webp') ?>"
                 alt="Regional City Total Pop"
                 class="absolute inset-0 w-full h-full object-cover object-center opacity-25 sm:opacity-45 mix-blend-luminosity sm:mix-blend-overlay group-hover:opacity-75 group-hover:mix-blend-normal group-hover:scale-105 group-hover:brightness-105 transition-all duration-500 ease-out pointer-events-none" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-[4]"></div>
            <svg class="hidden sm:block absolute right-2 bottom-1.5 w-20 h-20 text-white/20 pointer-events-none transform -rotate-6 z-[5] group-hover:scale-110 group-hover:rotate-0 transition-transform duration-500 ease-out" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-width="2" d="M8.737 8.737a21.49 21.49 0 0 1 3.308-2.724m0 0c3.063-2.026 5.99-2.641 7.331-1.3 1.827 1.828.026 6.591-4.023 10.64-4.049 4.049-8.812 5.85-10.64 4.023-1.33-1.33-.736-4.218 1.249-7.253m6.083-6.11c-3.063-2.026-5.99-2.641-7.331-1.3-1.827 1.828-.026 6.591 4.023 10.64m3.308-9.34a21.497 21.497 0 0 1 3.308 2.724m2.775 3.386c1.985 3.035 2.579 5.923 1.248 7.253-1.336 1.337-4.245.732-7.295-1.275M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"/>
            </svg>
            <div class="relative z-10">
                <div class="flex items-center justify-between">
                    <span class="text-[10px] font-bold uppercase tracking-wider text-white/95 sm:text-white/90 truncate pr-1 sm:pr-2"><span class="sm:hidden">Regional Total Pop</span><span class="hidden sm:inline">Eligible Pop (Regional Total)</span></span>
                    <span class="hidden sm:inline text-[11px] font-black tracking-widest text-white/60 shrink-0">04</span>
                </div>
                <div id="cho-nip-pop-stat-regional-total-val" class="font-money text-[24px] leading-none sm:text-3xl font-black text-white tracking-tight mt-2 sm:mt-1">
                    <div role="status" class="animate-pulse py-1"><div class="h-7 bg-white/30 rounded-md w-20 sm:w-24"></div><span class="sr-only">Loading...</span></div>
                </div>
                <div class="w-full border-t border-white/25 sm:border-white/20 my-2"></div>
                <div class="flex items-center justify-between text-xs text-white/90">
                    <span class="text-[10px] font-medium text-white/90 sm:text-white/80 truncate"><span class="sm:hidden">Regional Census</span><span class="hidden sm:inline">Regional Eligible Pop</span></span>
                    <span class="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-600 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-2xs"><span>📊</span> Regional</span>
                </div>
            </div>
        </div>

    </div>

    <!-- FLOWBITE TABLE CARD: Striped Columns + Hover State + Sortable Head + Wided Search + Filter + Infinite Scroll -->
    <div id="cho-nip-population-table-card"
         data-sheets-base-url="<?= e(url('/SHEETS/')) ?>"
         class="relative bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 sm:border-slate-200/90 rounded-2xl sm:rounded-xl shadow-[0_6px_20px_rgba(11,42,91,0.06)] sm:shadow-xs overflow-visible">

        <div class="px-4 pt-3 pb-0 flex items-center gap-2">
            <span id="cho-nip-pop-scope-badge" class="inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider rounded-full bg-cho-blue-900 text-white shadow-xs">
                <svg class="w-3 h-3 text-amber-300 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fill-rule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z" clip-rule="evenodd"/>
                </svg>
                <span>LOCAL (PRIORITY)</span>
            </span>
        </div>

        <!-- Table Toolbar: Left Search + Right Filter/Sort/Year -->
        <div id="cho-nip-pop-toolbar" class="p-3.5 sm:p-4 border-b border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5 sm:gap-3">
            <!-- Left Side: Table Search (Stretches to Filter button on desktop, responsive on mobile) -->
            <div class="relative w-full lg:flex-1 min-w-0">
                <label for="cho-nip-pop-search" class="sr-only">Search Marawi Population</label>
                <div class="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none">
                    <svg class="w-4 h-4 text-slate-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>
                    </svg>
                </div>
                <input type="text"
                       id="cho-nip-pop-search"
                       data-i18n-placeholder="nip.population.searchPlaceholder"
                       class="block w-full ps-10 pe-9 py-2.5 text-sm text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl sm:rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 placeholder-slate-400"
                       placeholder="Search barangay name, PSGC10 code, or population count..." />
                <button type="button"
                        id="cho-nip-pop-search-clear"
                        data-i18n-title="nip.common.clearSearch"
                        class="hidden absolute inset-y-0 end-0 flex items-center pe-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                        title="Clear search">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>

            <!-- Right Controls: Year, Filter, Sort (3-col row on mobile), Options (desktop only) -->
            <div class="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5 shrink-0">
                <!-- Year Dropdown (Defaults to Current Year) -->
                <?php $currentYear = date('Y'); ?>
                <div class="relative min-w-0">
                    <button id="cho-nip-pop-year-btn"
                            data-dropdown-toggle="cho-nip-pop-year-dropdown"
                            type="button"
                            class="group inline-flex w-full sm:w-auto items-center justify-between gap-1.5 sm:gap-2.5 min-w-0 sm:min-w-[136px] bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-cho-blue-50 dark:hover:bg-slate-700 hover:border-cho-blue-400 hover:text-cho-blue-900 dark:hover:text-white aria-expanded:bg-cho-blue-50 dark:aria-expanded:bg-slate-700 aria-expanded:border-cho-blue-500 aria-expanded:text-cho-blue-900 dark:aria-expanded:text-white focus:ring-2 focus:ring-cho-blue-300/40 text-xs sm:text-sm font-semibold rounded-xl sm:rounded-lg px-2.5 py-2.5 sm:px-4 transition-colors cursor-pointer cho-pressable">
                        <span class="inline-flex items-center gap-1.5 sm:gap-2 min-w-0">
                            <svg class="w-4 h-4 text-slate-600 dark:text-slate-300 group-hover:text-cho-blue-800 dark:group-hover:text-sky-300 group-aria-expanded:text-cho-blue-800 dark:group-aria-expanded:text-sky-300 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 10h16m-8-3V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z"/>
                            </svg>
                            <span id="cho-nip-pop-year-label" class="truncate"><?= e($currentYear) ?></span>
                        </span>
                        <svg class="w-3.5 h-3.5 text-slate-400 group-hover:text-cho-blue-700 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/>
                        </svg>
                    </button>

                    <div id="cho-nip-pop-year-dropdown" class="z-30 hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl w-48 max-w-[calc(100vw-2rem)]">
                        <ul class="p-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium space-y-0.5" aria-labelledby="cho-nip-pop-year-btn">
                            <li>
                                <button type="button" data-pop-year="<?= e($currentYear) ?>" class="inline-flex items-center justify-between w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cho-blue-900 dark:hover:text-sky-300 rounded-lg cursor-pointer text-left font-semibold text-cho-blue-900 dark:text-sky-300">
                                    <span><?= e($currentYear) ?></span>
                                    <span class="text-[10px] font-bold uppercase text-cho-blue-600 dark:text-sky-400">Current</span>
                                </button>
                            </li>
                            <li><button type="button" data-pop-year="<?= e((string) ((int) $currentYear - 1)) ?>" class="inline-flex items-center w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cho-blue-900 dark:hover:text-sky-300 rounded-lg cursor-pointer text-left"><?= e((string) ((int) $currentYear - 1)) ?></button></li>
                            <li><button type="button" data-pop-year="<?= e((string) ((int) $currentYear - 2)) ?>" class="inline-flex items-center w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cho-blue-900 dark:hover:text-sky-300 rounded-lg cursor-pointer text-left"><?= e((string) ((int) $currentYear - 2)) ?></button></li>
                            <li><button type="button" data-pop-year="all" class="inline-flex items-center w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cho-blue-900 dark:hover:text-sky-300 rounded-lg cursor-pointer text-left border-t border-slate-100 dark:border-slate-800 mt-1 pt-2">All Years</button></li>
                        </ul>
                    </div>
                </div>

                <!-- Multi-level Filter Dropdown -->
                <div class="relative min-w-0">
                    <button id="cho-nip-pop-filter-btn"
                            data-dropdown-toggle="cho-nip-pop-filter-dropdown"
                            type="button"
                            class="group inline-flex w-full sm:w-auto items-center justify-between gap-1.5 sm:gap-2.5 min-w-0 sm:min-w-[156px] bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-cho-blue-50 dark:hover:bg-slate-700 hover:border-cho-blue-400 hover:text-cho-blue-900 dark:hover:text-white aria-expanded:bg-cho-blue-50 dark:aria-expanded:bg-slate-700 aria-expanded:border-cho-blue-500 aria-expanded:text-cho-blue-900 dark:aria-expanded:text-white focus:ring-2 focus:ring-cho-blue-300/40 text-xs sm:text-sm font-semibold rounded-xl sm:rounded-lg px-2.5 py-2.5 sm:px-4 transition-colors cursor-pointer cho-pressable">
                        <span class="inline-flex items-center gap-1.5 sm:gap-2 min-w-0">
                            <svg class="w-4 h-4 text-slate-600 dark:text-slate-300 group-hover:hidden group-aria-expanded:hidden shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                                <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M18.796 4H5.204a1 1 0 0 0-.753 1.659l5.302 6.058a1 1 0 0 1 .247.659v4.874a.5.5 0 0 0 .2.4l3 2.25a.5.5 0 0 0 .8-.4v-7.124a1 1 0 0 1 .247-.659l5.302-6.059c.566-.646.106-1.658-.753-1.658Z"/>
                            </svg>
                            <svg class="hidden w-4 h-4 text-cho-blue-800 dark:text-sky-300 group-hover:block group-aria-expanded:block shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M5.05 3C3.291 3 2.352 5.024 3.51 6.317l5.422 6.059v4.874c0 .472.227.917.613 1.2l3.069 2.25c1.01.742 2.454.036 2.454-1.2v-7.124l5.422-6.059C21.647 5.024 20.708 3 18.95 3H5.05Z"/>
                            </svg>
                            <span id="cho-nip-pop-filter-label" data-i18n="buttons.filter" class="truncate">Filter</span>
                            <span id="cho-nip-pop-filter-badge" class="hidden sm:hidden inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-extrabold rounded-full bg-cho-blue-800 dark:bg-sky-500 text-white leading-none shrink-0"></span>
                        </span>
                        <svg class="w-3.5 h-3.5 text-slate-400 group-hover:text-cho-blue-700 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/>
                        </svg>
                    </button>

                    <!-- Primary Filter Multi-Dropdown Menu -->
                    <div id="cho-nip-pop-filter-dropdown" class="z-30 hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl w-[min(19rem,calc(100vw-2rem))] sm:w-64 max-h-[65dvh] overflow-y-auto sm:max-h-none sm:overflow-visible">
                        <ul class="p-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium space-y-0.5" aria-labelledby="cho-nip-pop-filter-btn">
                            <li>
                                <button type="button" data-pop-filter="all" class="inline-flex items-center justify-between w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cho-blue-900 dark:hover:text-sky-300 rounded-lg cursor-pointer text-left">
                                    <span>All Records</span>
                                    <span class="text-[10px] font-bold uppercase text-slate-400">Default</span>
                                </button>
                            </li>
                            <li>
                                <button type="button" data-pop-filter="nip_only" class="inline-flex items-center w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cho-blue-900 dark:hover:text-sky-300 rounded-lg cursor-pointer text-left">
                                    73 Brgy + Shelter Only
                                </button>
                            </li>
                            <li>
                                <button id="cho-nip-pop-filter-brgy-btn" data-dropdown-toggle="cho-nip-pop-filter-brgy-sub" data-dropdown-placement="right-start" type="button" aria-expanded="false" class="inline-flex items-center w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cho-blue-900 dark:hover:text-sky-300 rounded-lg cursor-pointer text-left">
                                    <span>Barangay</span>
                                    <svg class="h-4 w-4 ms-auto rtl:rotate-180 text-slate-400 transition-transform duration-150 ease-out" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 5 7 7-7 7"/></svg>
                                </button>
                                <div id="cho-nip-pop-filter-brgy-sub" class="z-40 hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl w-72 max-w-[calc(100vw-2rem)]">
                                    <div class="p-2 border-b border-slate-100 dark:border-slate-800">
                                        <input type="text" id="cho-nip-pop-filter-brgy-search" autocomplete="off" placeholder="Search barangay..." class="w-full px-2.5 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600" />
                                    </div>
                                    <ul id="cho-nip-pop-filter-brgy-list" class="p-2 text-xs text-slate-700 dark:text-slate-200 font-medium max-h-56 overflow-y-auto space-y-0.5"></ul>
                                </div>
                            </li>
                            <li>
                                <button id="cho-nip-pop-filter-hh-btn" data-dropdown-toggle="cho-nip-pop-filter-hh-sub" data-dropdown-placement="right-start" type="button" aria-expanded="false" class="inline-flex items-center w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cho-blue-900 dark:hover:text-sky-300 rounded-lg cursor-pointer text-left">
                                    <span>Household</span>
                                    <svg class="h-4 w-4 ms-auto rtl:rotate-180 text-slate-400 transition-transform duration-150 ease-out" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 5 7 7-7 7"/></svg>
                                </button>
                                <div id="cho-nip-pop-filter-hh-sub" class="z-40 hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl w-64 max-w-[calc(100vw-2rem)]">
                                    <ul class="p-2 text-xs text-slate-700 dark:text-slate-200 font-medium space-y-0.5">
                                        <li class="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">By Male Population</li>
                                        <li><button type="button" data-pop-filter="pop_high" class="inline-flex items-center w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cho-blue-900 dark:hover:text-sky-300 rounded-lg cursor-pointer text-left">Male &ge; 1,500</button></li>
                                        <li><button type="button" data-pop-filter="pop_mid" class="inline-flex items-center w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cho-blue-900 dark:hover:text-sky-300 rounded-lg cursor-pointer text-left">Male 750 &ndash; 1,499</button></li>
                                        <li><button type="button" data-pop-filter="pop_low" class="inline-flex items-center w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cho-blue-900 dark:hover:text-sky-300 rounded-lg cursor-pointer text-left">Male &lt; 750</button></li>
                                    </ul>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <!-- Merged Sort Dropdown (Matches Filter Dropdown) -->
                <div class="relative min-w-0">
                    <button id="cho-nip-pop-sort-btn"
                            data-dropdown-toggle="cho-nip-pop-sort"
                            data-dropdown-placement="bottom-end"
                            type="button"
                            class="group inline-flex w-full sm:w-auto items-center justify-between gap-1.5 sm:gap-2.5 min-w-0 sm:min-w-[156px] bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-cho-blue-50 dark:hover:bg-slate-700 hover:border-cho-blue-400 hover:text-cho-blue-900 dark:hover:text-white aria-expanded:bg-cho-blue-50 dark:aria-expanded:bg-slate-700 aria-expanded:border-cho-blue-500 aria-expanded:text-cho-blue-900 dark:aria-expanded:text-white focus:ring-2 focus:ring-cho-blue-300/40 text-xs sm:text-sm font-semibold rounded-xl sm:rounded-lg px-2.5 py-2.5 sm:px-4 transition-colors cursor-pointer cho-pressable">
                        <span class="inline-flex items-center gap-1.5 sm:gap-2 min-w-0">
                            <svg class="w-4 h-4 text-slate-600 dark:text-slate-300 group-hover:text-cho-blue-800 dark:group-hover:text-sky-300 group-aria-expanded:text-cho-blue-800 dark:group-aria-expanded:text-sky-300 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                                <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.50" d="M10 14H2m6-4H2m4-4H2m10 12H2m17 2V4m0 16l3-3m-3 3l-3-3m3-13l3 3m-3-3l-3 3"/>
                            </svg>
                            <span id="cho-nip-pop-sort-label" data-i18n="buttons.sort" class="truncate">Sort</span>
                        </span>
                        <svg class="w-3.5 h-3.5 text-slate-400 group-hover:text-cho-blue-700 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/>
                        </svg>
                    </button>

                    <div id="cho-nip-pop-sort" class="z-30 hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl w-64 max-w-[calc(100vw-2rem)]">
                        <ul class="p-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium space-y-0.5" aria-labelledby="cho-nip-pop-sort-btn">
                            <li>
                                <button type="button" data-pop-sort="row_index:asc" data-pop-sort-label="Default Order (#)" class="inline-flex items-center justify-between w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cho-blue-900 dark:hover:text-sky-300 rounded-lg cursor-pointer text-left">
                                    <span>Default Order (#)</span>
                                    <span class="text-[10px] font-bold uppercase text-slate-400">Default</span>
                                </button>
                            </li>
                            <li><button type="button" data-pop-sort="barangay:asc" data-pop-sort-label="Barangay (A → Z)" class="inline-flex items-center w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cho-blue-900 dark:hover:text-sky-300 rounded-lg cursor-pointer text-left">Barangay (A &rarr; Z)</button></li>
                            <li><button type="button" data-pop-sort="barangay:desc" data-pop-sort-label="Barangay (Z → A)" class="inline-flex items-center w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cho-blue-900 dark:hover:text-sky-300 rounded-lg cursor-pointer text-left">Barangay (Z &rarr; A)</button></li>
                            <li><button type="button" data-pop-sort="total_pop:desc" data-pop-sort-label="Male (High → Low)" class="inline-flex items-center w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cho-blue-900 dark:hover:text-sky-300 rounded-lg cursor-pointer text-left">Male (High &rarr; Low)</button></li>
                            <li><button type="button" data-pop-sort="total_pop:asc" data-pop-sort-label="Male (Low → High)" class="inline-flex items-center w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cho-blue-900 dark:hover:text-sky-300 rounded-lg cursor-pointer text-left">Male (Low &rarr; High)</button></li>
                            <li><button type="button" data-pop-sort="household_pop:desc" data-pop-sort-label="Female (High → Low)" class="inline-flex items-center w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cho-blue-900 dark:hover:text-sky-300 rounded-lg cursor-pointer text-left">Female (High &rarr; Low)</button></li>
                            <li><button type="button" data-pop-sort="nip_target:desc" data-pop-sort-label="Annual Target (High → Low)" class="inline-flex items-center w-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cho-blue-900 dark:hover:text-sky-300 rounded-lg cursor-pointer text-left">Annual Target (High &rarr; Low)</button></li>
                        </ul>
                    </div>
                </div>

                <!-- Column Options Dropdown (Desktop table columns only) -->
                <div class="hidden sm:block relative">
                    <button id="cho-nip-pop-options-btn"
                            data-dropdown-toggle="cho-nip-pop-options-dropdown"
                            data-dropdown-placement="bottom-end"
                            type="button"
                            class="group inline-flex items-center justify-between gap-2.5 min-w-[132px] sm:min-w-[144px] bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-cho-blue-50 dark:hover:bg-slate-700 hover:border-cho-blue-400 hover:text-cho-blue-900 dark:hover:text-white aria-expanded:bg-cho-blue-50 dark:aria-expanded:bg-slate-700 aria-expanded:border-cho-blue-500 aria-expanded:text-cho-blue-900 dark:aria-expanded:text-white focus:ring-2 focus:ring-cho-blue-300/40 text-xs sm:text-sm font-semibold rounded-lg px-4 py-2.5 transition-colors cursor-pointer">
                        <span class="inline-flex items-center gap-2 min-w-0">
                            <svg class="w-4 h-4 text-slate-600 dark:text-slate-300 group-hover:text-cho-blue-800 dark:group-hover:text-sky-300 group-aria-expanded:text-cho-blue-800 dark:group-aria-expanded:text-sky-300 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M5 13.17a3.001 3.001 0 0 0 0 5.66V20a1 1 0 1 0 2 0v-1.17a3.001 3.001 0 0 0 0-5.66V4a1 1 0 0 0-2 0v9.17ZM11 20v-9.17a3.001 3.001 0 0 1 0-5.66V4a1 1 0 1 1 2 0v1.17a3.001 3.001 0 0 1 0 5.66V20a1 1 0 1 1-2 0Zm6-1.17V20a1 1 0 1 0 2 0v-1.17a3.001 3.001 0 0 0 0-5.66V4a1 1 0 1 0-2 0v9.17a3.001 3.001 0 0 0 0 5.66Z"/>
                            </svg>
                            <span id="cho-nip-pop-options-label" data-i18n="buttons.options" class="truncate">Options</span>
                        </span>
                        <svg class="w-3.5 h-3.5 text-slate-400 group-hover:text-cho-blue-700 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/>
                        </svg>
                    </button>

                    <div id="cho-nip-pop-options-dropdown" class="z-30 hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl w-64 max-w-[calc(100vw-2rem)]">
                        <div class="p-2 space-y-1">
                            <button type="button" id="cho-nip-pop-toggle-edit-cols"
                                    class="inline-flex items-center justify-between w-full p-2 text-xs sm:text-sm font-semibold text-cho-blue-900 dark:text-sky-200 bg-cho-blue-50/70 dark:bg-sky-950/60 hover:bg-cho-blue-100 dark:hover:bg-sky-900/60 rounded-lg cursor-pointer text-left transition-colors">
                                <span class="inline-flex items-center gap-2">
                                    <svg class="w-4 h-4 text-cho-blue-700 dark:text-sky-300" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                        <path d="M13.586 3.586a2 2 0 1 1 2.828 2.828l-.793.793-2.828-2.828.793-.793ZM11.379 5.793 3 14.172V17h2.828l8.38-8.379-2.83-2.828Z"/>
                                    </svg>
                                    <span id="cho-nip-pop-edit-cols-text" data-i18n="nip.common.editTableColumns">Edit Table Columns</span>
                                </span>
                                <span id="cho-nip-pop-edit-cols-badge" class="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">Off</span>
                            </button>
                            <div class="px-2 pt-1.5 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-t border-slate-100 dark:border-slate-800">
                                Visible Columns
                            </div>
                            <ul id="cho-nip-pop-col-list" class="space-y-0.5 text-xs text-slate-700 dark:text-slate-200 font-medium max-h-56 overflow-y-auto"></ul>
                            <div class="pt-1 border-t border-slate-100 dark:border-slate-800">
                                <button type="button" id="cho-nip-pop-reset-cols"
                                        data-i18n="nip.common.showAllColumns"
                                        class="inline-flex items-center justify-center w-full p-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-cho-blue-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer transition-colors">
                                    Show All Columns
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Mobile Active Filter Chips (< 640px) -->
            <div id="cho-nip-pop-active-chips" class="hidden sm:hidden flex flex-wrap items-center gap-1.5 pt-0.5 lg:basis-full" aria-live="polite"></div>
        </div>

        <!-- Desktop Table Views (>= 640px) -->
        <div id="cho-nip-pop-desktop-tables" class="hidden sm:block">
        <!-- Infinite Scrollable Table Wrapper -->
        <div id="cho-nip-pop-scroll-container" class="relative overflow-x-auto overflow-y-auto max-h-[58dvh] sm:max-h-[62dvh] bg-white dark:bg-slate-900">
            <table id="cho-nip-pop-table" class="w-full text-sm text-center text-slate-600">
                <thead class="text-xs text-white uppercase bg-cho-blue-900 sticky top-0 z-10 border-b border-cho-blue-800">
                    <tr>
                        <?php
                        $sortSvg = '<span class="cho-sort-icon inline-flex items-center">'
                            . '<svg class="cho-sort-icon-outline w-4 h-4 text-white/60 group-hover:hidden" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m8 10 4-6 4 6H8Zm8 4-4 6-4-6h8Z"/></svg>'
                            . '<svg class="cho-sort-icon-solid hidden w-4 h-4 text-white group-hover:block" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12.832 3.445a1 1 0 0 0-1.664 0l-4 6A1 1 0 0 0 8 11h8a1 1 0 0 0 .832-1.555l-4-6Zm-1.664 17.11a1 1 0 0 0 1.664 0l4-6A1 1 0 0 0 16 13H8a1 1 0 0 0-.832 1.555l4 6Z" clip-rule="evenodd"/></svg>'
                            . '</span>';
                        ?>
                        <th scope="col" data-sort-key="row_index" data-col-key="row_index" class="group px-4 py-3.5 font-bold cursor-pointer select-none whitespace-nowrap text-center hover:bg-cho-blue-800/70 transition-colors">
                            <div class="flex items-center justify-center gap-1.5">
                                <span>#</span>
                                <?= $sortSvg ?>
                            </div>
                        </th>
                        <th scope="col" data-sort-key="psgc10" data-col-key="psgc10" class="group px-4 py-3.5 font-bold cursor-pointer select-none whitespace-nowrap text-center bg-cho-blue-950/35 hover:bg-cho-blue-800/80 transition-colors">
                            <div class="flex items-center justify-center gap-1.5">
                                <svg class="w-4 h-4 text-cyan-300 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                    <path fill-rule="evenodd" d="M17.707 9.293a1 1 0 0 1 0 1.414l-7 7a1 1 0 0 1-1.414 0l-7-7A.997.997 0 0 1 2 10V5a3 3 0 0 1 3-3h5c.256 0 .512.098.707.293l7 7ZM5 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clip-rule="evenodd"/>
                                </svg>
                                <span>PSGC10</span>
                                <?= $sortSvg ?>
                            </div>
                        </th>
                        <th scope="col" data-sort-key="barangay" data-col-key="barangay" class="group px-4 py-3.5 font-bold cursor-pointer select-none whitespace-nowrap text-center hover:bg-cho-blue-800/70 transition-colors">
                            <div class="flex items-center justify-center gap-1.5">
                                <svg class="w-4 h-4 text-teal-300 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                    <path d="M10.707 2.293a1 1 0 0 0-1.414 0l-7 7a1 1 0 0 0 1.414 1.414L4 10.414V17a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-6.586l.293.293a1 1 0 0 0 1.414-1.414l-7-7Z"/>
                                </svg>
                                <span>Barangay / Locality</span>
                                <?= $sortSvg ?>
                            </div>
                        </th>
                        <th scope="col" data-sort-key="total_pop" data-col-key="total_pop" class="group px-4 py-3.5 font-bold cursor-pointer select-none whitespace-nowrap text-center bg-cho-blue-950/35 hover:bg-cho-blue-800/80 transition-colors">
                            <div class="flex items-center justify-center gap-1.5">
                                <svg class="w-4 h-4 text-sky-400 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M15.5 2a1.5 1.5 0 1 0 0 3h1.379l-3.09 3.09a6.5 6.5 0 1 0 2.121 2.121L19 7.121V8.5a1.5 1.5 0 0 0 3 0V3.5A1.5 1.5 0 0 0 20.5 2h-5ZM10.5 18a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Z"/>
                                </svg>
                                <span>Male</span>
                                <?= $sortSvg ?>
                            </div>
                        </th>
                        <th scope="col" data-sort-key="household_pop" data-col-key="household_pop" class="group px-4 py-3.5 font-bold cursor-pointer select-none whitespace-nowrap text-center hover:bg-cho-blue-800/70 transition-colors">
                            <div class="flex items-center justify-center gap-1.5">
                                <svg class="w-4 h-4 text-pink-400 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M12 2a6.5 6.5 0 0 0-1.5 12.826V17H9a1.5 1.5 0 0 0 0 3h1.5v1.5a1.5 1.5 0 0 0 3 0V20H15a1.5 1.5 0 0 0 0-3h-1.5v-2.174A6.5 6.5 0 0 0 12 2Zm0 3a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z"/>
                                </svg>
                                <span>Female</span>
                                <?= $sortSvg ?>
                            </div>
                        </th>
                        <th scope="col" data-sort-key="nip_pop" data-col-key="nip_pop" data-tooltip-target="cho-nip-pop-all-ages-tooltip" data-tooltip-placement="top" class="group px-4 py-3.5 font-bold cursor-pointer select-none whitespace-nowrap text-center bg-cho-blue-950/35 hover:bg-cho-blue-800/80 transition-colors">
                            <div class="flex items-center justify-center gap-1.5">
                                <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                    <path d="M13 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM18 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM14 15a4 4 0 0 0-8 0v3h8v-3ZM6 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM16 18v-3a5.972 5.972 0 0 0-.75-2.906A3.005 3.005 0 0 1 19 15v3h-3ZM4.75 12.094A5.973 5.973 0 0 0 4 15v3H1v-3a3 3 0 0 1 3.75-2.906Z"/>
                                </svg>
                                <span>ALL AGES - TOTAL POP</span>
                                <?= $sortSvg ?>
                            </div>
                        </th>
                        <th scope="col" data-sort-key="q_target" data-col-key="q_target" class="group px-4 py-3.5 font-bold cursor-pointer select-none whitespace-nowrap text-center hover:bg-cho-blue-800/70 transition-colors">
                            <div class="flex items-center justify-center gap-1.5">
                                <svg class="w-4 h-4 text-sky-300 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                    <path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm0-3a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-3a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" clip-rule="evenodd"/>
                                </svg>
                                <span>Q TARGET</span>
                                <?= $sortSvg ?>
                            </div>
                        </th>
                        <th scope="col" data-sort-key="nip_target" data-col-key="nip_target" data-tooltip-target="cho-nip-pop-annual-target-tooltip" data-tooltip-placement="top" class="group px-4 py-3.5 font-bold cursor-pointer select-none whitespace-nowrap text-center hover:bg-cho-blue-800/70 transition-colors">
                            <div class="flex items-center justify-center gap-1.5">
                                <svg class="w-4 h-4 text-amber-400 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                    <path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm0-3a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-3a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" clip-rule="evenodd"/>
                                </svg>
                                <span>ANNUAL TARGET</span>
                                <?= $sortSvg ?>
                            </div>
                        </th>
                        <th scope="col" data-col-key="actions" class="px-4 py-3.5 font-bold whitespace-nowrap text-center">
                            <span>Actions</span>
                        </th>
                    </tr>
                </thead>
                <tbody id="cho-nip-pop-tbody" class="divide-y divide-slate-200/80 dark:divide-slate-800 bg-white dark:bg-slate-900">
                    <?php for ($s = 0; $s < 6; $s++): ?>
                    <tr class="animate-pulse">
                        <td data-col-key="row_index" class="px-4 py-3.5"><div class="h-3 bg-slate-200 rounded-full w-6"></div></td>
                        <td data-col-key="psgc10" class="px-4 py-3.5 bg-slate-50/80"><div class="h-3 bg-slate-200 rounded-full w-24"></div></td>
                        <td data-col-key="barangay" class="px-4 py-3.5"><div class="h-3 bg-slate-200 rounded-full w-36"></div></td>
                        <td data-col-key="total_pop" class="px-4 py-3.5 bg-slate-50/80"><div class="h-3 bg-slate-200 rounded-full w-16 ms-auto"></div></td>
                        <td data-col-key="household_pop" class="px-4 py-3.5"><div class="h-3 bg-slate-200 rounded-full w-16 ms-auto"></div></td>
                        <td data-col-key="nip_pop" class="px-4 py-3.5 bg-slate-50/80"><div class="h-3 bg-slate-200 rounded-full w-16 ms-auto"></div></td>
                        <td data-col-key="q_target" class="px-4 py-3.5"><div class="h-3 bg-slate-200 rounded-full w-14 ms-auto"></div></td>
                        <td data-col-key="nip_target" class="px-4 py-3.5"><div class="h-3 bg-slate-200 rounded-full w-14 ms-auto"></div></td>
                        <td data-col-key="actions" class="px-4 py-3.5">
                            <div class="inline-flex items-center justify-center gap-1.5">
                                <div class="h-5 bg-slate-200 rounded-lg w-6"></div>
                                <div class="h-5 bg-slate-200 rounded-lg w-6"></div>
                            </div>
                        </td>
                    </tr>
                    <?php endfor; ?>
                </tbody>
            </table>

            <!-- Infinite Scroll Sentinel -->
            <div id="cho-nip-pop-scroll-sentinel" class="h-4 w-full"></div>
        </div>

        <!-- UNDER 1 (BABIES) Infinite Scrollable Table Wrapper -->
        <div id="cho-nip-under1-scroll-container" class="hidden relative overflow-x-auto overflow-y-auto max-h-[58dvh] sm:max-h-[62dvh] bg-white dark:bg-slate-900">
            <table id="cho-nip-under1-table" class="w-full text-sm text-center text-slate-600">
                <thead class="text-xs text-white uppercase bg-cho-blue-900 sticky top-0 z-10 border-b border-cho-blue-800">
                    <tr>
                        <th scope="col" data-sort-key="row_index" data-col-key="row_index" class="group px-4 py-3.5 font-bold cursor-pointer select-none whitespace-nowrap text-center hover:bg-cho-blue-800/70 transition-colors">
                            <div class="flex items-center justify-center gap-1.5">
                                <span>#</span>
                                <?= $sortSvg ?>
                            </div>
                        </th>
                        <th scope="col" data-sort-key="psgc10" data-col-key="psgc10" class="group px-4 py-3.5 font-bold cursor-pointer select-none whitespace-nowrap text-center bg-cho-blue-950/35 hover:bg-cho-blue-800/80 transition-colors">
                            <div class="flex items-center justify-center gap-1.5">
                                <svg class="w-4 h-4 text-cyan-300 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                    <path fill-rule="evenodd" d="M17.707 9.293a1 1 0 0 1 0 1.414l-7 7a1 1 0 0 1-1.414 0l-7-7A.997.997 0 0 1 2 10V5a3 3 0 0 1 3-3h5c.256 0 .512.098.707.293l7 7ZM5 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clip-rule="evenodd"/>
                                </svg>
                                <span>PSGC10</span>
                                <?= $sortSvg ?>
                            </div>
                        </th>
                        <th scope="col" data-sort-key="barangay" data-col-key="barangay" class="group px-4 py-3.5 font-bold cursor-pointer select-none whitespace-nowrap text-center hover:bg-cho-blue-800/70 transition-colors">
                            <div class="flex items-center justify-center gap-1.5">
                                <svg class="w-4 h-4 text-teal-300 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                    <path d="M10.707 2.293a1 1 0 0 0-1.414 0l-7 7a1 1 0 0 0 1.414 1.414L4 10.414V17a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-6.586l.293.293a1 1 0 0 0 1.414-1.414l-7-7Z"/>
                                </svg>
                                <span>Barangay / Locality</span>
                                <?= $sortSvg ?>
                            </div>
                        </th>
                        <th scope="col" data-sort-key="male" data-col-key="total_pop" class="group px-4 py-3.5 font-bold cursor-pointer select-none whitespace-nowrap text-center bg-cho-blue-950/35 hover:bg-cho-blue-800/80 transition-colors">
                            <div class="flex items-center justify-center gap-1.5">
                                <svg class="w-4 h-4 text-sky-400 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M15.5 2a1.5 1.5 0 1 0 0 3h1.379l-3.09 3.09a6.5 6.5 0 1 0 2.121 2.121L19 7.121V8.5a1.5 1.5 0 0 0 3 0V3.5A1.5 1.5 0 0 0 20.5 2h-5ZM10.5 18a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Z"/>
                                </svg>
                                <span>Male (Under 1)</span>
                                <?= $sortSvg ?>
                            </div>
                        </th>
                        <th scope="col" data-sort-key="female" data-col-key="household_pop" class="group px-4 py-3.5 font-bold cursor-pointer select-none whitespace-nowrap text-center hover:bg-cho-blue-800/70 transition-colors">
                            <div class="flex items-center justify-center gap-1.5">
                                <svg class="w-4 h-4 text-pink-400 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M12 2a6.5 6.5 0 0 0-1.5 12.826V17H9a1.5 1.5 0 0 0 0 3h1.5v1.5a1.5 1.5 0 0 0 3 0V20H15a1.5 1.5 0 0 0 0-3h-1.5v-2.174A6.5 6.5 0 0 0 12 2Zm0 3a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z"/>
                                </svg>
                                <span>Female (Under 1)</span>
                                <?= $sortSvg ?>
                            </div>
                        </th>
                        <th scope="col" data-sort-key="total" data-col-key="nip_pop" class="group px-4 py-3.5 font-bold cursor-pointer select-none whitespace-nowrap text-center bg-cho-blue-950/35 hover:bg-cho-blue-800/80 transition-colors">
                            <div class="flex items-center justify-center gap-1.5">
                                <svg class="w-4 h-4 text-sky-300 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path d="M6 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                                    <path d="M16 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                                    <path d="M2 5h2.5l1.632 4.897a6 6 0 0 0 5.693 4.103h2.675a5.5 5.5 0 0 0 0 -11h-.5v6" />
                                    <path d="M6 9h14" />
                                    <path d="M9 17l1 -3" />
                                    <path d="M16 14l1 3" />
                                </svg>
                                <span>UNDER 1 - TOTAL POP</span>
                                <?= $sortSvg ?>
                            </div>
                        </th>
                        <th scope="col" data-sort-key="q_target" data-col-key="q_target" class="group px-4 py-3.5 font-bold cursor-pointer select-none whitespace-nowrap text-center hover:bg-cho-blue-800/70 transition-colors">
                            <div class="flex items-center justify-center gap-1.5">
                                <svg class="w-4 h-4 text-sky-300 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                    <path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm0-3a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-3a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" clip-rule="evenodd"/>
                                </svg>
                                <span>Q TARGET</span>
                                <?= $sortSvg ?>
                            </div>
                        </th>
                        <th scope="col" data-sort-key="annual_target" data-col-key="nip_target" data-tooltip-target="cho-nip-pop-annual-target-tooltip" data-tooltip-placement="top" class="group px-4 py-3.5 font-bold cursor-pointer select-none whitespace-nowrap text-center hover:bg-cho-blue-800/70 transition-colors">
                            <div class="flex items-center justify-center gap-1.5">
                                <svg class="w-4 h-4 text-amber-400 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                    <path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm0-3a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-3a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" clip-rule="evenodd"/>
                                </svg>
                                <span>ANNUAL TARGET</span>
                                <?= $sortSvg ?>
                            </div>
                        </th>
                        <th scope="col" data-col-key="actions" class="px-4 py-3.5 font-bold whitespace-nowrap text-center bg-cho-blue-950/35">
                            <span>Actions</span>
                        </th>
                    </tr>
                </thead>
                <tbody id="cho-nip-under1-tbody" class="divide-y divide-slate-200/80 dark:divide-slate-800 bg-white dark:bg-slate-900"></tbody>
            </table>

            <!-- Infinite Scroll Sentinel -->
            <div id="cho-nip-under1-scroll-sentinel" class="h-4 w-full"></div>
        </div>
        </div>

        <!-- Mobile Barangay Card List (< 640px) -->
        <div id="cho-nip-pop-mobile-wrap" class="sm:hidden bg-[#f8fafd] dark:bg-slate-950/60">
            <div id="cho-nip-pop-mobile-list" class="p-3 max-h-[60dvh] overflow-y-auto overscroll-contain">
                <div id="cho-nip-pop-mobile-cards" class="space-y-2.5">
                    <?php for ($mc = 0; $mc < 4; $mc++): ?>
                    <div class="animate-pulse rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-2.5">
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2 min-w-0">
                                <div class="h-5 w-8 rounded-lg bg-slate-200 dark:bg-slate-700"></div>
                                <div class="h-4 w-32 rounded-full bg-slate-200 dark:bg-slate-700"></div>
                            </div>
                            <div class="h-4 w-4 rounded bg-slate-200 dark:bg-slate-700"></div>
                        </div>
                        <div class="grid grid-cols-2 gap-2">
                            <div class="h-12 rounded-xl bg-slate-100 dark:bg-slate-800"></div>
                            <div class="h-12 rounded-xl bg-slate-100 dark:bg-slate-800"></div>
                        </div>
                    </div>
                    <?php endfor; ?>
                </div>
                <div id="cho-nip-pop-mobile-sentinel" class="h-4 w-full"></div>
            </div>
            <div id="cho-nip-under1-mobile-list" class="hidden p-3 max-h-[60dvh] overflow-y-auto overscroll-contain">
                <div id="cho-nip-under1-mobile-cards" class="space-y-2.5"></div>
                <div id="cho-nip-under1-mobile-sentinel" class="h-4 w-full"></div>
            </div>
        </div>

        <!-- Column Header Hover Tooltips -->
        <div id="cho-nip-pop-all-ages-tooltip" role="tooltip" class="absolute z-50 invisible hidden sm:inline-block px-3 py-1.5 text-xs font-semibold text-white normal-case transition-opacity duration-200 bg-slate-900 rounded-lg shadow-lg opacity-0 tooltip whitespace-nowrap">
            Total population across all ages (Male + Female)
            <div class="tooltip-arrow" data-popper-arrow></div>
        </div>
        <div id="cho-nip-pop-annual-target-tooltip" role="tooltip" class="absolute z-50 invisible hidden sm:inline-block px-3 py-1.5 text-xs font-semibold text-white normal-case transition-opacity duration-200 bg-slate-900 rounded-lg shadow-lg opacity-0 tooltip whitespace-nowrap">
            Annual eligible target population (Under 1)
            <div class="tooltip-arrow" data-popper-arrow></div>
        </div>

        <!-- Top-Center Column Edit Mode Toast -->
        <div id="cho-nip-pop-col-edit-toast" role="alert" class="hidden fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-1.5rem)] flex items-center gap-3 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-amber-600 border border-amber-400 rounded-full shadow-xl">
            <span class="inline-flex h-2.5 w-2.5 rounded-full bg-white animate-pulse shrink-0"></span>
            <span class="truncate">Column Edit Mode: Click any table header to hide it</span>
            <button type="button" id="cho-nip-pop-col-edit-done"
                    class="shrink-0 px-2.5 py-1 text-xs font-bold text-amber-900 bg-white hover:bg-amber-50 rounded-full cursor-pointer transition-colors">
                Done
            </button>
        </div>

        <!-- Table Footer Status -->
        <div id="cho-nip-pop-footer" class="px-4 pr-16 sm:pr-4 py-3 rounded-b-2xl sm:rounded-b-xl border-t border-slate-200/90 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/90 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span id="cho-nip-pop-count-status" class="font-medium">Awaiting workbook upload...</span>
            <span id="cho-nip-pop-source-status" class="text-[11px] text-slate-400 dark:text-slate-500">Source: None (Upload via NIP Dashboard)</span>
        </div>
    </div>

</div>

<!-- =============================================================================
     RESPONSIVE DRAWER / BOTTOM SHEET: VIEW BARANGAY ENTRY DETAILS
     ============================================================================= -->
<div id="drawer-nip-pop-view"
     data-cho-nip-drawer
     data-drawer-open="false"
     class="cho-responsive-sheet fixed top-0 right-0 z-50 h-dvh w-full sm:w-[520px] md:w-[560px] max-w-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 sm:rounded-l-2xl shadow-2xl translate-x-full flex flex-col overflow-hidden"
     tabindex="-1"
     aria-labelledby="drawer-nip-pop-view-label"
     aria-hidden="true">

    <!-- Pinned Header -->
    <div class="shrink-0 px-4 sm:px-6 pt-2.5 sm:pt-5 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div class="sm:hidden w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto mb-2.5" aria-hidden="true"></div>
        <div class="flex items-center justify-between gap-2">
            <h5 id="drawer-nip-pop-view-label" class="min-w-0 inline-flex items-center gap-2 text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                <svg class="w-5 h-5 text-cho-blue-900 dark:text-blue-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
                <span class="truncate">Barangay Entry Details</span>
                <span id="nip-pop-view-scope-badge" class="inline-flex items-center px-2 py-0.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider rounded-full bg-emerald-600 text-white whitespace-nowrap shrink-0">ALL AGES</span>
            </h5>
            <button type="button"
                    data-cho-drawer-hide="drawer-nip-pop-view"
                    aria-controls="drawer-nip-pop-view"
                    class="cho-pressable shrink-0 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-sm w-10 h-10 inline-flex items-center justify-center transition-colors cursor-pointer">
                <svg class="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                </svg>
                <span class="sr-only">Close drawer</span>
            </button>
        </div>
    </div>

    <!-- Scrollable Body -->
    <div data-drawer-scroll class="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 sm:px-6 py-4 space-y-3">
        <!-- Barangay Identity Block -->
        <div id="nip-pop-view-header-block" class="space-y-2 pb-1">
            <div id="nip-pop-view-header-top" class="flex items-start justify-between gap-3">
                <div id="nip-pop-view-brgy-wrap" class="min-w-0">
                    <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Barangay / Locality</span>
                    <h4 id="nip-pop-view-barangay" class="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5 leading-tight break-words">—</h4>
                </div>
                <span id="nip-pop-view-row-index" class="inline-flex items-center px-3 py-1 rounded-lg bg-[#005bf8] text-white font-money text-xs font-extrabold shadow-xs shrink-0">#—</span>
            </div>
            <div id="nip-pop-view-psgc-wrap" class="flex flex-wrap items-center gap-2">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 dark:bg-slate-700 text-white text-xs font-bold shadow-2xs">
                    <span class="text-white/75 uppercase tracking-wider text-[10px]">PSGC10:</span>
                    <span id="nip-pop-view-psgc10" class="font-mono font-bold">—</span>
                </span>
            </div>
        </div>

        <!-- 2-Column FIC Comparison Grid -->
        <div class="grid grid-cols-2 gap-2.5 sm:gap-3">
            <!-- FIC Completed -->
            <div id="nip-pop-view-fic-completed-card" class="relative overflow-hidden rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-800 text-white p-3.5 sm:p-4 shadow-sm flex flex-col justify-between">
                <svg class="absolute right-2 bottom-1 w-14 h-14 sm:w-16 sm:h-16 text-white/15 pointer-events-none transform -rotate-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <div class="relative z-10 flex items-start justify-between gap-1.5">
                    <span class="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wide text-white/90 leading-tight min-w-0">
                        <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                        </svg>
                        <span>FIC Done</span>
                    </span>
                    <span id="nip-pop-view-fic-completed-pct" class="inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded-md bg-white/20 text-white font-money text-[11px] font-extrabold backdrop-blur-xs shrink-0">0.0%</span>
                </div>
                <div class="relative z-10 mt-2">
                    <div id="nip-pop-view-fic-completed" class="font-money text-2xl sm:text-3xl font-black text-white leading-none">0</div>
                    <span class="block text-[11px] text-white/85 mt-1 leading-tight">Completed doses</span>
                </div>
            </div>

            <!-- Not Completed FIC -->
            <div id="nip-pop-view-fic-pending-card" class="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#c00030] to-rose-900 text-white p-3.5 sm:p-4 shadow-sm flex flex-col justify-between">
                <svg class="absolute right-2 bottom-1 w-14 h-14 sm:w-16 sm:h-16 text-white/15 pointer-events-none transform -rotate-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <div class="relative z-10 flex items-start justify-between gap-1.5">
                    <span class="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wide text-white/90 leading-tight min-w-0">
                        <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01M10.29 3.86l-7.5 13A1 1 0 003.66 18.5h16.68a1 1 0 00.87-1.5l-7.5-13a1 1 0 00-1.74 0z"/>
                        </svg>
                        <span>Not FIC</span>
                    </span>
                    <span id="nip-pop-view-fic-pending-pct" class="inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded-md bg-white/20 text-white font-money text-[11px] font-extrabold backdrop-blur-xs shrink-0">0.0%</span>
                </div>
                <div class="relative z-10 mt-2">
                    <div id="nip-pop-view-fic-pending" class="font-money text-2xl sm:text-3xl font-black text-white leading-none">0</div>
                    <span class="block text-[11px] text-white/85 mt-1 leading-tight">Pending / incomplete</span>
                </div>
            </div>
        </div>

        <!-- 2x2 Population Grid: Male, Female, All Ages / Under 1 Pop, Annual Target -->
        <div id="nip-pop-view-grid" class="grid grid-cols-2 gap-2.5 sm:gap-3">
            <!-- Male Card -->
            <div id="nip-pop-view-male-card" class="relative overflow-hidden rounded-xl bg-[#0369a1] text-white p-3.5 sm:p-4 shadow-xs">
                <svg class="absolute right-1.5 bottom-1 w-14 h-14 sm:w-16 sm:h-16 text-white/20 pointer-events-none transform -rotate-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 14a5 5 0 1 0 10 0a5 5 0 1 0 -10 0" />
                    <path d="M19 5l-5.4 5.4" />
                    <path d="M19 5h-5" />
                    <path d="M19 5v5" />
                </svg>
                <div class="relative z-10">
                    <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/90">
                        <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M5 14a5 5 0 1 0 10 0a5 5 0 1 0 -10 0" /><path d="M19 5l-5.4 5.4" /><path d="M19 5h-5" /><path d="M19 5v5" />
                        </svg>
                        <span>Male</span>
                    </span>
                    <div id="nip-pop-view-male" class="font-money text-2xl sm:text-3xl font-black text-white mt-1.5 leading-none">0</div>
                    <span class="block text-[11px] text-white/85 mt-1 leading-tight">Male Population</span>
                </div>
            </div>

            <!-- Female Card -->
            <div id="nip-pop-view-female-card" class="relative overflow-hidden rounded-xl bg-[#be185d] text-white p-3.5 sm:p-4 shadow-xs">
                <svg class="absolute right-1.5 bottom-1 w-14 h-14 sm:w-16 sm:h-16 text-white/20 pointer-events-none transform -rotate-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 9a5 5 0 1 0 10 0a5 5 0 1 0 -10 0" />
                    <path d="M12 14v7" />
                    <path d="M9 18h6" />
                </svg>
                <div class="relative z-10">
                    <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/90">
                        <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M7 9a5 5 0 1 0 10 0a5 5 0 1 0 -10 0" /><path d="M12 14v7" /><path d="M9 18h6" />
                        </svg>
                        <span>Female</span>
                    </span>
                    <div id="nip-pop-view-female" class="font-money text-2xl sm:text-3xl font-black text-white mt-1.5 leading-none">0</div>
                    <span class="block text-[11px] text-white/85 mt-1 leading-tight">Female Population</span>
                </div>
            </div>

            <!-- All Ages / Under 1 Pop Card -->
            <div id="nip-pop-view-total-card" class="relative overflow-hidden rounded-xl bg-green-900 text-white p-3.5 sm:p-4 shadow-xs">
                <svg class="absolute right-1.5 bottom-1 w-14 h-14 sm:w-16 sm:h-16 text-white/20 pointer-events-none transform -rotate-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill-rule="evenodd" d="M12 6a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm-1.5 8a4 4 0 0 0-4 4 2 2 0 0 0 2 2h7a2 2 0 0 0 2-2 4 4 0 0 0-4-4h-3Zm6.82-3.096a5.51 5.51 0 0 0-2.797-6.293 3.5 3.5 0 1 1 2.796 6.292ZM19.5 18h.5a2 2 0 0 0 2-2 4 4 0 0 0-4-4h-1.1a5.503 5.503 0 0 1-.471.762A5.998 5.998 0 0 1 19.5 18ZM4 7.5a3.5 3.5 0 0 1 5.477-2.889 5.5 5.5 0 0 0-2.796 6.293A3.501 3.501 0 0 1 4 7.5ZM7.1 12H6a4 4 0 0 0-4 4 2 2 0 0 0 2 2h.5a5.998 5.998 0 0 1 3.071-5.238A5.505 5.505 0 0 1 7.1 12Z" clip-rule="evenodd"/>
                </svg>
                <div class="relative z-10">
                    <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/90">
                        <svg class="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path fill-rule="evenodd" d="M12 6a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm-1.5 8a4 4 0 0 0-4 4 2 2 0 0 0 2 2h7a2 2 0 0 0 2-2 4 4 0 0 0-4-4h-3Z" clip-rule="evenodd"/>
                        </svg>
                        <span id="nip-pop-view-total-label">All Ages Pop</span>
                    </span>
                    <div id="nip-pop-view-total" class="font-money text-2xl sm:text-3xl font-black text-white mt-1.5 leading-none">0</div>
                    <span class="block text-[11px] text-white/85 mt-1 leading-tight">Eligible Cohort</span>
                </div>
            </div>

            <!-- Annual Target Card -->
            <div id="nip-pop-view-annual-card" class="relative overflow-hidden rounded-xl bg-[#c2410c] text-white p-3.5 sm:p-4 shadow-xs">
                <svg class="absolute right-1.5 bottom-1 w-14 h-14 sm:w-16 sm:h-16 text-white/20 pointer-events-none transform -rotate-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" d="M8.737 8.737a21.49 21.49 0 0 1 3.308-2.724m0 0c3.063-2.026 5.99-2.641 7.331-1.3 1.827 1.828.026 6.591-4.023 10.64-4.049 4.049-8.812 5.85-10.64 4.023-1.33-1.33-.736-4.218 1.249-7.253m6.083-6.11c-3.063-2.026-5.99-2.641-7.331-1.3-1.827 1.828-.026 6.591 4.023 10.64m3.308-9.34a21.497 21.497 0 0 1 3.308 2.724m2.775 3.386c1.985 3.035 2.579 5.923 1.248 7.253-1.336 1.337-4.245.732-7.295-1.275M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"/>
                </svg>
                <div class="relative z-10">
                    <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/90">
                        <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor"/>
                        </svg>
                        <span>Annual Target</span>
                    </span>
                    <div id="nip-pop-view-annual" class="font-money text-2xl sm:text-3xl font-black text-white mt-1.5 leading-none">0</div>
                    <span class="block text-[11px] text-white/85 mt-1 leading-tight">Yearly Target</span>
                </div>
            </div>
        </div>
    </div>

    <!-- Pinned Footer -->
    <div id="nip-pop-view-footer" class="shrink-0 px-4 sm:px-6 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:py-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 grid grid-cols-2 gap-2.5">
        <button type="button"
                id="nip-pop-view-edit-btn"
                class="cho-pressable min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-cho-blue-900 hover:bg-cho-blue-950 rounded-xl shadow-xs transition-colors cursor-pointer">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
            </svg>
            <span>Edit Entry</span>
        </button>
        <button type="button"
                id="nip-pop-view-close-btn"
                data-cho-drawer-hide="drawer-nip-pop-view"
                class="cho-pressable min-h-[44px] w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/70 hover:bg-rose-600 hover:text-white hover:border-rose-600 rounded-xl transition-colors cursor-pointer">
            Close
        </button>
    </div>
</div>

<!-- =============================================================================
     RESPONSIVE DRAWER / BOTTOM SHEET: ADD BARANGAY POPULATION ENTRY
     ============================================================================= -->
<div id="drawer-nip-pop-add"
     data-cho-nip-drawer
     data-drawer-open="false"
     class="cho-responsive-sheet fixed top-0 right-0 z-50 h-dvh w-full sm:w-[520px] md:w-[560px] max-w-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 sm:rounded-l-2xl shadow-2xl translate-x-full flex flex-col overflow-hidden"
     tabindex="-1"
     aria-labelledby="drawer-nip-pop-add-label"
     aria-hidden="true">

    <!-- Pinned Header -->
    <div class="shrink-0 px-4 sm:px-6 pt-2.5 sm:pt-5 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div class="sm:hidden w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto mb-2.5" aria-hidden="true"></div>
        <div class="flex items-center justify-between gap-2">
            <h5 id="drawer-nip-pop-add-label" class="min-w-0 inline-flex items-center gap-2 text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                <svg class="w-5 h-5 text-cho-blue-900 dark:text-blue-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                </svg>
                <span class="truncate" data-i18n="buttons.addBarangay">Add Barangay Entry</span>
                <span id="nip-pop-add-scope-badge" class="inline-flex items-center px-2 py-0.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider rounded-full bg-emerald-600 text-white whitespace-nowrap shrink-0">ALL AGES</span>
            </h5>
            <button type="button"
                    data-cho-drawer-hide="drawer-nip-pop-add"
                    aria-controls="drawer-nip-pop-add"
                    class="cho-pressable shrink-0 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-sm w-10 h-10 inline-flex items-center justify-center transition-colors cursor-pointer">
                <svg class="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                </svg>
                <span class="sr-only">Close drawer</span>
            </button>
        </div>
    </div>

    <form id="nip-pop-add-form" class="flex-1 min-h-0 flex flex-col overflow-hidden">
        <!-- Scrollable Fields -->
        <div data-drawer-scroll class="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 sm:px-6 py-4 space-y-3.5">
            <div class="flex items-center justify-between gap-3 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5">
                <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <span data-i18n="nip.popDrawer.addGuidePrefix">Add a barangay census entry or attach a</span> <code class="px-1 py-0.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded text-slate-700 dark:text-slate-200 font-mono">.csv</code> <span data-i18n="nip.popDrawer.addGuideSuffix">file to auto-fill.</span>
                </p>
                <div class="shrink-0">
                    <input type="file" id="nip-pop-add-csv-input" accept=".csv,text/csv" class="hidden" />
                    <button type="button"
                            id="nip-pop-add-csv-btn"
                            data-tooltip-target="nip-pop-add-csv-tooltip"
                            data-tooltip-placement="left"
                            aria-label="Attach CSV file"
                            class="cho-pressable inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-cho-blue-900 dark:text-blue-400 hover:bg-cho-blue-900 hover:text-white hover:border-cho-blue-900 shadow-xs transition-colors cursor-pointer">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M12 4v16m8-8H4"/>
                        </svg>
                    </button>
                    <div id="nip-pop-add-csv-tooltip" role="tooltip" class="hidden sm:inline-block absolute z-50 invisible px-2.5 py-1.5 text-xs font-semibold text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-lg opacity-0 tooltip whitespace-nowrap">
                        Attach a CSV file to auto-fill form
                        <div class="tooltip-arrow" data-popper-arrow></div>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-2 gap-2.5 sm:gap-3 items-end">
                <div>
                    <div class="flex items-center min-h-[24px] mb-1.5">
                        <label for="nip-pop-add-psgc10" class="block text-sm font-semibold text-slate-700 dark:text-slate-200">PSGC10 Code</label>
                    </div>
                    <input type="text" id="nip-pop-add-psgc10" placeholder="e.g. 1903617144" required
                           class="h-[42px] bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base sm:text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3" />
                </div>
                <div class="relative">
                    <div class="flex items-center justify-between gap-2 min-h-[24px] mb-1.5">
                        <label for="nip-pop-add-year-btn" class="block text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">Census Year</label>
                        <button type="button" id="nip-pop-add-year-trigger-btn"
                                data-tooltip-target="nip-pop-add-year-tooltip"
                                data-tooltip-placement="top"
                                aria-label="Add New Census Year"
                                class="cho-pressable inline-flex items-center justify-center w-6 h-6 rounded-md bg-emerald-600 hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-300/60 text-white shadow-2xs transition-colors cursor-pointer shrink-0">
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/>
                            </svg>
                        </button>
                        <div id="nip-pop-add-year-tooltip"
                             role="tooltip"
                             class="hidden sm:inline-block absolute z-50 invisible px-2.5 py-1 text-xs font-semibold text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-sm opacity-0 tooltip">
                            Add New Census Year
                            <div class="tooltip-arrow" data-popper-arrow></div>
                        </div>
                    </div>
                    <input type="text" id="nip-pop-add-year" required value="" tabindex="-1" aria-hidden="true" class="sr-only" />
                    <button type="button" id="nip-pop-add-year-btn"
                            aria-haspopup="listbox"
                            aria-expanded="false"
                            class="h-[42px] bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm rounded-lg focus:ring-2 focus:ring-cho-blue-600 focus:border-cho-blue-600 w-full px-3 flex items-center justify-between gap-2 cursor-pointer transition-colors">
                        <span id="nip-pop-add-year-display" class="truncate text-slate-400 dark:text-slate-500">Select year...</span>
                        <svg class="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                        </svg>
                    </button>
                    <div id="nip-pop-add-year-dropdown"
                         class="hidden absolute left-0 right-0 mt-1 z-30 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg max-h-56 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700">
                    </div>
                    <div id="nip-pop-add-year-custom-wrap" class="hidden mt-2 flex items-center gap-1.5">
                        <input type="number" id="nip-pop-add-year-custom-input" min="2000" max="2100" step="1"
                               placeholder="e.g. <?= e((string) ((int) $currentYear + 1)) ?>"
                               class="bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 text-slate-900 dark:text-white text-sm rounded-lg focus:ring-emerald-600 focus:border-emerald-600 block w-full px-3 py-1.5" />
                        <button type="button" id="nip-pop-add-year-custom-save"
                                class="px-3 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors cursor-pointer shrink-0">
                            Add
                        </button>
                        <button type="button" id="nip-pop-add-year-custom-cancel"
                                class="px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg transition-colors cursor-pointer shrink-0">
                            Cancel
                        </button>
                    </div>
                </div>
            </div>

            <!-- Searchable Marawi City Barangay with Dropdown -->
            <div class="relative">
                <label for="nip-pop-add-barangay" class="block mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">Barangay / Locality (Marawi City)</label>
                <div class="relative">
                    <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                        <svg class="w-4 h-4 text-slate-400 dark:text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"/>
                        </svg>
                    </div>
                    <input type="text"
                           id="nip-pop-add-barangay"
                           autocomplete="off"
                           placeholder="Search Marawi barangays..."
                           required
                           class="h-[42px] bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base sm:text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full ps-9 pe-9" />
                    <button type="button"
                            id="nip-pop-add-brgy-toggle"
                            aria-label="Toggle barangay list"
                            class="absolute inset-y-0 end-0 flex items-center pe-2.5 text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                        </svg>
                    </button>
                </div>
                <div id="nip-pop-add-brgy-dropdown"
                     class="hidden absolute left-0 right-0 mt-1 z-30 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg max-h-48 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700">
                </div>
            </div>

            <div class="grid grid-cols-2 gap-2.5 sm:gap-3">
                <div>
                    <label id="nip-pop-add-total-pop-label" for="nip-pop-add-total-pop" class="block mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">Male</label>
                    <input type="number" min="0" id="nip-pop-add-total-pop" placeholder="e.g. 625" required
                           class="h-[42px] font-money bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base sm:text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3" />
                </div>
                <div>
                    <label id="nip-pop-add-household-pop-label" for="nip-pop-add-household-pop" class="block mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">Female</label>
                    <input type="number" min="0" id="nip-pop-add-household-pop" placeholder="e.g. 672" required
                           class="h-[42px] font-money bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base sm:text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3" />
                </div>
            </div>

            <input type="hidden" id="nip-pop-add-households" value="0" />

            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 items-end">
                <div class="col-span-2 sm:col-span-1">
                    <label id="nip-pop-add-nip-pop-label" for="nip-pop-add-nip-pop" class="block mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">All Ages - Total Pop (Optional)</label>
                    <input type="number" min="0" id="nip-pop-add-nip-pop" value="0"
                           class="h-[42px] font-money bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-base sm:text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3" />
                </div>
                <div>
                    <label id="nip-pop-add-q-target-label" for="nip-pop-add-q-target" class="block mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">Q Target (Optional)</label>
                    <input type="number" min="0" step="1" id="nip-pop-add-q-target" value="0" placeholder="e.g. 2"
                           class="h-[42px] font-money bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base sm:text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3" />
                </div>
                <div>
                    <label id="nip-pop-add-annual-target-label" for="nip-pop-add-annual-target" class="block mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">Annual Target (Optional)</label>
                    <input type="number" min="0" step="any" id="nip-pop-add-annual-target" value="0" placeholder="e.g. 9"
                           class="h-[42px] font-money bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base sm:text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3" />
                </div>
            </div>

            <div id="nip-pop-add-feedback" class="hidden"></div>
        </div>

        <!-- Pinned Footer -->
        <div class="shrink-0 px-4 sm:px-6 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:py-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 grid grid-cols-2 gap-2.5">
            <button type="button"
                    data-cho-drawer-hide="drawer-nip-pop-add"
                    class="cho-pressable min-h-[44px] w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer">
                Cancel
            </button>
            <button type="submit"
                    id="nip-btn-submit-pop-add"
                    disabled
                    class="cho-pressable min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-cho-blue-900 hover:bg-cho-blue-950 focus:ring-4 focus:ring-cho-blue-300/40 rounded-xl shadow-xs transition-[background-color,box-shadow,transform,opacity] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                <div id="nip-btn-submit-pop-add-spinner" role="status" class="hidden text-center">
                    <svg aria-hidden="true" class="inline w-4 h-4 text-cho-blue-200/40 animate-spin fill-white" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                        <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
                    </svg>
                    <span class="sr-only">Loading...</span>
                </div>
                <span id="nip-btn-submit-pop-add-text" class="truncate">Save Entry</span>
            </button>
        </div>
    </form>
</div>

<!-- =============================================================================
     RESPONSIVE DRAWER / BOTTOM SHEET: EDIT BARANGAY POPULATION ENTRY
     ============================================================================= -->
<div id="drawer-nip-pop-edit"
     data-cho-nip-drawer
     data-drawer-open="false"
     class="cho-responsive-sheet fixed top-0 right-0 z-50 h-dvh w-full sm:w-[520px] md:w-[560px] max-w-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 sm:rounded-l-2xl shadow-2xl translate-x-full flex flex-col overflow-hidden"
     tabindex="-1"
     aria-labelledby="drawer-nip-pop-edit-label"
     aria-hidden="true">

    <!-- Pinned Header -->
    <div class="shrink-0 px-4 sm:px-6 pt-2.5 sm:pt-5 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div class="sm:hidden w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto mb-2.5" aria-hidden="true"></div>
        <div class="flex items-center justify-between gap-2">
            <h5 id="drawer-nip-pop-edit-label" class="min-w-0 inline-flex items-center gap-2 text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                <svg class="w-5 h-5 text-cho-blue-900 dark:text-blue-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
                </svg>
                <span class="truncate">Edit Barangay Entry</span>
                <span id="nip-pop-edit-scope-badge" class="inline-flex items-center px-2 py-0.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider rounded-full bg-emerald-600 text-white whitespace-nowrap shrink-0">ALL AGES</span>
            </h5>
            <button type="button"
                    data-cho-drawer-hide="drawer-nip-pop-edit"
                    aria-controls="drawer-nip-pop-edit"
                    class="cho-pressable shrink-0 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-sm w-10 h-10 inline-flex items-center justify-center transition-colors cursor-pointer">
                <svg class="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                </svg>
                <span class="sr-only">Close drawer</span>
            </button>
        </div>
    </div>

    <form id="nip-pop-edit-form" class="flex-1 min-h-0 flex flex-col overflow-hidden">
        <input type="hidden" id="nip-pop-edit-excel-row" />
        <input type="hidden" id="nip-pop-edit-nip-row" />
        <input type="hidden" id="nip-pop-edit-row-index" />

        <!-- Scrollable Fields -->
        <div data-drawer-scroll class="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 sm:px-6 py-4 space-y-3.5">
            <p class="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 leading-relaxed">
                Modifies the exact Excel cells in <code class="px-1 py-0.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded text-slate-700 dark:text-slate-200 font-mono">MARAWI POP 2024</code> (<span id="nip-pop-edit-row-badge" class="font-semibold text-slate-800 dark:text-slate-100">Row --</span>) while preserving all workbook formulas.
            </p>

            <div class="grid grid-cols-2 gap-2.5 sm:gap-3 items-end">
                <div>
                    <label for="nip-pop-edit-psgc10" class="block mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">PSGC10 Code</label>
                    <input type="text" id="nip-pop-edit-psgc10" required
                           class="h-[42px] bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-base sm:text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3" />
                </div>
                <div>
                    <label for="nip-pop-edit-year" class="block mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">Census Year</label>
                    <select id="nip-pop-edit-year" required
                            class="h-[42px] bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-base sm:text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 cursor-pointer">
                        <option value="" disabled>Select census year...</option>
                        <option value="<?= e($currentYear) ?>"><?= e($currentYear) ?> (Current)</option>
                        <option value="<?= e((string) ((int) $currentYear - 1)) ?>"><?= e((string) ((int) $currentYear - 1)) ?></option>
                        <option value="<?= e((string) ((int) $currentYear - 2)) ?>"><?= e((string) ((int) $currentYear - 2)) ?></option>
                    </select>
                </div>
            </div>
            <div>
                <label for="nip-pop-edit-barangay" class="block mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">Barangay / Locality</label>
                <input type="text" id="nip-pop-edit-barangay" required
                       class="h-[42px] bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-base sm:text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3" />
            </div>
            <div class="grid grid-cols-2 gap-2.5 sm:gap-3">
                <div>
                    <label id="nip-pop-edit-total-pop-label" for="nip-pop-edit-total-pop" class="block mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">Male</label>
                    <input type="number" min="0" id="nip-pop-edit-total-pop" placeholder="e.g. 625" required
                           class="h-[42px] font-money bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base sm:text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3" />
                </div>
                <div>
                    <label id="nip-pop-edit-household-pop-label" for="nip-pop-edit-household-pop" class="block mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">Female</label>
                    <input type="number" min="0" id="nip-pop-edit-household-pop" placeholder="e.g. 672" required
                           class="h-[42px] font-money bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base sm:text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3" />
                </div>
            </div>
            <input type="hidden" id="nip-pop-edit-households" value="0" />
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3 items-end">
                <div class="col-span-2 sm:col-span-1">
                    <label id="nip-pop-edit-nip-pop-label" for="nip-pop-edit-nip-pop" class="block mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">All Ages - Total Pop</label>
                    <input type="number" min="0" id="nip-pop-edit-nip-pop"
                           class="h-[42px] font-money bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-base sm:text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3" />
                </div>
                <div>
                    <label id="nip-pop-edit-q-target-label" for="nip-pop-edit-q-target" class="block mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">Q Target</label>
                    <input type="number" min="0" step="1" id="nip-pop-edit-q-target" placeholder="e.g. 2"
                           class="h-[42px] font-money bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base sm:text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3" />
                </div>
                <div>
                    <label id="nip-pop-edit-annual-target-label" for="nip-pop-edit-annual-target" class="block mb-1.5 text-sm font-semibold text-slate-700 dark:text-slate-200">Annual Target</label>
                    <input type="number" min="0" step="any" id="nip-pop-edit-annual-target" placeholder="e.g. 15"
                           class="h-[42px] font-money bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base sm:text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3" />
                </div>
            </div>

            <div id="nip-pop-edit-feedback" class="hidden"></div>
        </div>

        <!-- Pinned Footer -->
        <div class="shrink-0 px-4 sm:px-6 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:py-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 grid grid-cols-2 gap-2.5">
            <button type="button"
                    data-cho-drawer-hide="drawer-nip-pop-edit"
                    class="cho-pressable min-h-[44px] w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer">
                Cancel
            </button>
            <button type="submit"
                    id="nip-btn-submit-pop-edit"
                    class="cho-pressable min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-cho-blue-900 hover:bg-cho-blue-950 focus:ring-4 focus:ring-cho-blue-300/40 rounded-xl shadow-xs transition-[background-color,box-shadow,transform,opacity] cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed">
                <div id="nip-btn-submit-pop-edit-spinner" role="status" class="hidden text-center">
                    <svg aria-hidden="true" class="inline w-4 h-4 text-cho-blue-200/40 animate-spin fill-white" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                        <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
                    </svg>
                    <span class="sr-only">Loading...</span>
                </div>
                <span id="nip-btn-submit-pop-edit-text" class="truncate">Save Changes</span>
            </button>
        </div>
    </form>
</div>

<!-- =============================================================================
     CONFIRMATION MODAL: ARCHIVE BARANGAY POPULATION DATA
     ============================================================================= -->
<div id="modal-nip-pop-delete"
     role="dialog"
     aria-modal="true"
     aria-labelledby="nip-pop-delete-modal-title"
     data-modal-open="false"
     tabindex="-1"
     aria-hidden="true"
     class="hidden fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/55 backdrop-blur-xs cho-modal-backdrop">
    <div class="cho-modal-panel relative w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
        <div class="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
            <div class="inline-flex items-center gap-2.5 text-sm font-bold text-slate-900 dark:text-white">
                <span class="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 shrink-0">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/>
                    </svg>
                </span>
                <span id="nip-pop-delete-modal-title">Archive Barangay Data</span>
            </div>
            <button type="button"
                    id="nip-pop-delete-close-btn"
                    aria-label="Close modal"
                    class="cho-pressable text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-sm w-9 h-9 inline-flex items-center justify-center transition-colors cursor-pointer">
                <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                </svg>
            </button>
        </div>

        <div class="p-5 space-y-3">
            <p class="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                Are you sure you want to archive <strong id="nip-pop-delete-barangay-name" class="text-slate-900 dark:text-white">--</strong> (<span id="nip-pop-delete-row-badge" class="font-mono text-xs text-slate-600 dark:text-slate-400">Row --</span>)?
            </p>
            <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                This removes the entry from the active registry table while preserving any detected Excel formulas. You can add a new entry into this slot anytime.
            </p>

            <input type="hidden" id="nip-pop-delete-row-index" />
            <input type="hidden" id="nip-pop-delete-excel-row" />
            <input type="hidden" id="nip-pop-delete-nip-row" />

            <div id="nip-pop-delete-feedback" class="hidden"></div>
        </div>

        <div class="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 sm:flex sm:items-center sm:justify-end gap-2.5">
            <button type="button"
                    id="nip-pop-delete-cancel-btn"
                    class="cho-pressable min-h-[42px] inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer">
                Cancel
            </button>
            <button type="button"
                    id="nip-btn-submit-pop-delete"
                    class="cho-pressable min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-bold text-white bg-amber-700 hover:bg-amber-800 focus:ring-4 focus:ring-amber-300/40 rounded-xl shadow-xs transition-[background-color,box-shadow,transform,opacity] cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed">
                <div id="nip-btn-submit-pop-delete-spinner" role="status" class="hidden text-center">
                    <svg aria-hidden="true" class="inline w-4 h-4 text-amber-200/40 animate-spin fill-white" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                        <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
                    </svg>
                </div>
                <span id="nip-btn-submit-pop-delete-text">Archive Data</span>
            </button>
        </div>
    </div>
</div>

<!-- Mobile-Only Filter Bottom Sheet (< 640px) -->
<div id="cho-nip-pop-mobile-filter-sheet"
     data-cho-mobile-sheet
     data-sheet-open="false"
     role="dialog"
     aria-modal="true"
     aria-labelledby="cho-nip-pop-mobile-filter-title"
     aria-hidden="true"
     class="sm:hidden fixed inset-x-0 bottom-0 z-[45] flex flex-col overflow-hidden rounded-t-[26px] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-t border-slate-200/80 dark:border-slate-700/80 shadow-2xl hidden cho-mobile-sheet cho-mobile-sheet-flex print:hidden">
    <div class="shrink-0 px-4 pt-2.5 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div class="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto mb-2.5" aria-hidden="true"></div>
        <div class="flex items-center justify-between gap-2">
            <h2 id="cho-nip-pop-mobile-filter-title" class="text-base font-extrabold text-[#0b2a5b] dark:text-sky-300">Filter Population</h2>
            <div class="flex items-center gap-1.5">
                <button type="button" id="cho-nip-pop-mobile-filter-reset" class="px-2.5 py-1.5 rounded-lg text-xs font-bold text-cho-blue-800 dark:text-sky-300 hover:bg-cho-blue-50 dark:hover:bg-slate-800 transition-colors cursor-pointer cho-pressable">Reset</button>
                <button type="button" data-mobile-sheet-close aria-label="Close filter sheet" class="w-9 h-9 rounded-full inline-flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer cho-pressable">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
                </button>
            </div>
        </div>
    </div>

    <div class="shrink-0 px-4 pt-3 pb-2.5 space-y-2.5 border-b border-slate-100 dark:border-slate-800">
        <div>
            <p class="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Record Scope</p>
            <div class="flex flex-wrap gap-1.5">
                <button type="button" data-mobile-pop-filter="all" class="min-h-[36px] px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer cho-pressable">All Records</button>
                <button type="button" data-mobile-pop-filter="nip_only" class="min-h-[36px] px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer cho-pressable">73 Brgy + Shelter</button>
            </div>
        </div>
        <div>
            <p class="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Male Population Range</p>
            <div class="flex flex-wrap gap-1.5">
                <button type="button" data-mobile-pop-filter="pop_high" class="min-h-[36px] px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer cho-pressable">&ge; 1,500</button>
                <button type="button" data-mobile-pop-filter="pop_mid" class="min-h-[36px] px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer cho-pressable">750 &ndash; 1,499</button>
                <button type="button" data-mobile-pop-filter="pop_low" class="min-h-[36px] px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer cho-pressable">&lt; 750</button>
            </div>
        </div>
    </div>

    <div class="shrink-0 px-4 pt-3 pb-2 bg-white dark:bg-slate-900">
        <div class="flex items-center justify-between gap-2 mb-1.5">
            <label for="cho-nip-pop-mobile-brgy-search" class="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Barangay</label>
            <span id="cho-nip-pop-mobile-brgy-count" class="text-[11px] font-semibold text-slate-500 dark:text-slate-400 font-money">0 total</span>
        </div>
        <div class="relative">
            <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/></svg>
            </div>
            <input type="search"
                   id="cho-nip-pop-mobile-brgy-search"
                   inputmode="search"
                   autocomplete="off"
                   placeholder="Search barangay name..."
                   class="block w-full ps-9 pe-10 py-2.5 text-base text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-cho-blue-600 focus:border-cho-blue-600 placeholder-slate-400" />
            <button type="button"
                    id="cho-nip-pop-mobile-brgy-search-clear"
                    aria-label="Clear barangay search"
                    class="hidden absolute inset-y-0 end-0 flex items-center pe-3 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
            </button>
        </div>
    </div>

    <div class="flex-1 min-h-0 overflow-y-auto overscroll-contain px-3 pb-3">
        <ul id="cho-nip-pop-mobile-brgy-list" class="divide-y divide-slate-100 dark:divide-slate-800" role="listbox" aria-label="Barangay filter options"></ul>
    </div>

    <div class="shrink-0 px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-2.5">
        <button type="button"
                id="cho-nip-pop-mobile-filter-clear-btn"
                class="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer cho-pressable">
            Reset
        </button>
        <button type="button"
                id="cho-nip-pop-mobile-filter-done-btn"
                data-mobile-sheet-close
                class="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-[#0c2854] hover:bg-[#091e40] text-white text-sm font-bold shadow-xs transition-colors cursor-pointer cho-pressable">
            Show Records
        </button>
    </div>
</div>

<?php
require BASE_PATH . '/frontend/layouts/footer.php';

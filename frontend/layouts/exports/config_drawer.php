<?php
/**
 * CHO MARAWI PORTAL - EXPORTS CONFIGURATION RIGHT DRAWER
 * Location: frontend/layouts/exports/config_drawer.php
 * Controlled by ExportsConfigDrawer subchild class in frontend/assets/js/modules/drawer.js.
 * Simplified 3-step user-friendly wizard:
 *   1. What do you want?
 *   2. For which?
 *   3. Download
 * Preview Row Limit & Sex Columns are tucked under a collapsed Advanced Options toggle.
 */
?>
<div id="drawer-exports-config"
     data-cho-nip-drawer
     data-drawer-open="false"
     class="cho-responsive-sheet fixed top-0 right-0 z-50 h-dvh w-full sm:w-[500px] md:w-[540px] max-w-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-l border-slate-200 dark:border-slate-800 sm:rounded-l-2xl shadow-2xl translate-x-full flex flex-col overflow-hidden"
     tabindex="-1"
     aria-labelledby="drawer-exports-config-label"
     aria-hidden="true">

    <!-- Pinned Header (Matches #drawer-nip-pop-add bottom-sheet pattern on mobile) -->
    <div id="exports-config-drawer-header" class="shrink-0 px-4 sm:px-6 pt-2.5 sm:pt-5 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div class="sm:hidden w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto mb-2.5" aria-hidden="true"></div>
        <div class="flex items-center justify-between gap-2">
            <h5 id="drawer-exports-config-label" class="min-w-0 inline-flex items-center gap-2 text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                <svg class="w-5 h-5 text-cho-blue-900 dark:text-sky-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065Z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
                </svg>
                <span class="truncate" data-i18n="exports.drawer.title">Export Configuration</span>
            </h5>
            <button type="button"
                    id="exports-config-close-btn"
                    data-cho-drawer-hide="drawer-exports-config"
                    aria-controls="drawer-exports-config"
                    class="cho-pressable shrink-0 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-sm w-10 h-10 inline-flex items-center justify-center transition-colors cursor-pointer">
                <svg class="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                </svg>
                <span class="sr-only">Close drawer</span>
            </button>
        </div>
    </div>

    <form id="exports-config-form" class="flex-1 min-h-0 flex flex-col overflow-hidden">
        <!-- Scrollable Middle Body -->
        <div id="exports-config-drawer-body" data-drawer-scroll class="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 sm:px-6 py-4 space-y-4">
            <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                <span data-i18n="exports.drawer.subtitlePrefix">Pick</span> <span data-i18n="exports.drawer.subtitleHighlight" class="font-bold text-slate-700 dark:text-slate-200">one category</span> <span data-i18n="exports.drawer.subtitleMid">to preview and export. Defaults to</span> <span data-i18n="exports.drawer.subtitleDefault" class="font-bold text-cho-blue-800 dark:text-sky-400">All / General Report</span> <span data-i18n="exports.drawer.subtitleSuffix">(lightweight preview, full rows on export).</span>
            </p>

            <!-- STEP 1: WHAT DO YOU WANT? -->
            <div class="space-y-2">
                <label class="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    <span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-cho-blue-900 text-white text-[10px]">1</span>
                    <span>What do you want?</span>
                </label>
                <div id="exports-config-category-list" class="space-y-2">
                    <label class="flex items-start gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 hover:bg-sky-50/60 dark:hover:bg-slate-800 hover:border-cho-blue-300 dark:hover:border-sky-500/60 has-[:checked]:border-cho-blue-600 dark:has-[:checked]:border-sky-500 has-[:checked]:bg-sky-50 dark:has-[:checked]:bg-sky-900/25 transition-colors cursor-pointer">
                        <input type="radio" name="export_category" value="all" checked
                               class="mt-0.5 w-4 h-4 text-cho-blue-900 bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 focus:ring-cho-blue-600 cursor-pointer" />
                        <div class="min-w-0">
                            <div class="flex items-center gap-2">
                                <span class="text-sm font-bold text-slate-900 dark:text-white">All / General Report</span>
                                <span class="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300">All Data</span>
                            </div>
                            <div class="text-[11px] text-slate-500 dark:text-slate-400">Local Pop, Regional Pop, Newborns (TCL) &amp; Quarterly Reports combined</div>
                        </div>
                    </label>

                    <label class="flex items-start gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 hover:bg-sky-50/60 dark:hover:bg-slate-800 hover:border-cho-blue-300 dark:hover:border-sky-500/60 has-[:checked]:border-cho-blue-600 dark:has-[:checked]:border-sky-500 has-[:checked]:bg-sky-50 dark:has-[:checked]:bg-sky-900/25 transition-colors cursor-pointer">
                        <input type="radio" name="export_category" value="regional"
                               class="mt-0.5 w-4 h-4 text-cho-blue-900 bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 focus:ring-cho-blue-600 cursor-pointer" />
                        <div class="min-w-0">
                            <div class="flex items-center gap-2">
                                <span data-i18n="exports.drawer.regionalTitle" class="text-sm font-bold text-slate-900 dark:text-white">Regional Population</span>
                                <span data-i18n="exports.drawer.defaultBadge" class="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-cho-blue-100 dark:bg-sky-900/50 text-cho-blue-800 dark:text-sky-300">Default</span>
                            </div>
                            <div data-i18n="exports.drawer.regionalDesc" class="text-[11px] text-slate-500 dark:text-slate-400">All Ages &amp; Under 1 (Babies) regional table list</div>
                        </div>
                    </label>

                    <label class="flex items-start gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 hover:bg-sky-50/60 dark:hover:bg-slate-800 hover:border-cho-blue-300 dark:hover:border-sky-500/60 has-[:checked]:border-cho-blue-600 dark:has-[:checked]:border-sky-500 has-[:checked]:bg-sky-50 dark:has-[:checked]:bg-sky-900/25 transition-colors cursor-pointer">
                        <input type="radio" name="export_category" value="population"
                               class="mt-0.5 w-4 h-4 text-cho-blue-900 bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 focus:ring-cho-blue-600 cursor-pointer" />
                        <div class="min-w-0">
                            <div data-i18n="exports.drawer.localTitle" class="text-sm font-bold text-slate-900 dark:text-white">Local Population</div>
                            <div data-i18n="exports.drawer.localDesc" class="text-[11px] text-slate-500 dark:text-slate-400">Marawi barangay All Ages &amp; Under 1 (Babies) table list</div>
                        </div>
                    </label>

                    <label class="flex items-start gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 hover:bg-sky-50/60 dark:hover:bg-slate-800 hover:border-cho-blue-300 dark:hover:border-sky-500/60 has-[:checked]:border-cho-blue-600 dark:has-[:checked]:border-sky-500 has-[:checked]:bg-sky-50 dark:has-[:checked]:bg-sky-900/25 transition-colors cursor-pointer">
                        <input type="radio" name="export_category" value="charts"
                               class="mt-0.5 w-4 h-4 text-cho-blue-900 bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 focus:ring-cho-blue-600 cursor-pointer" />
                        <div class="min-w-0">
                            <div data-i18n="exports.drawer.chartsTitle" class="text-sm font-bold text-slate-900 dark:text-white">Dashboard Charts</div>
                            <div data-i18n="exports.drawer.chartsDesc" class="text-[11px] text-slate-500 dark:text-slate-400">Live ApexCharts from charts.js with Specific Day snapshot</div>
                        </div>
                    </label>

                    <label class="flex items-start gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 hover:bg-sky-50/60 dark:hover:bg-slate-800 hover:border-cho-blue-300 dark:hover:border-sky-500/60 has-[:checked]:border-cho-blue-600 dark:has-[:checked]:border-sky-500 has-[:checked]:bg-sky-50 dark:has-[:checked]:bg-sky-900/25 transition-colors cursor-pointer">
                        <input type="radio" name="export_category" value="quarterly"
                               class="mt-0.5 w-4 h-4 text-cho-blue-900 bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 focus:ring-cho-blue-600 cursor-pointer" />
                        <div class="min-w-0">
                            <div data-i18n="exports.drawer.quarterlyTitle" class="text-sm font-bold text-slate-900 dark:text-white">Quarterly Reports (FHSIS M1 &amp; TOP)</div>
                            <div data-i18n="exports.drawer.quarterlyDesc" class="text-[11px] text-slate-500 dark:text-slate-400">Combine Monthly, Quarterly &amp; Annual periods with Year &amp; Catchment</div>
                        </div>
                    </label>

                    <label class="flex items-start gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 hover:bg-sky-50/60 dark:hover:bg-slate-800 hover:border-cho-blue-300 dark:hover:border-sky-500/60 has-[:checked]:border-cho-blue-600 dark:has-[:checked]:border-sky-500 has-[:checked]:bg-sky-50 dark:has-[:checked]:bg-sky-900/25 transition-colors cursor-pointer">
                        <input type="radio" name="export_category" value="newborns"
                               class="mt-0.5 w-4 h-4 text-cho-blue-900 bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 focus:ring-cho-blue-600 cursor-pointer" />
                        <div class="min-w-0">
                            <div data-i18n="exports.drawer.newbornsTitle" class="text-sm font-bold text-slate-900 dark:text-white">Newborns Data Table (TCL)</div>
                            <div data-i18n="exports.drawer.newbornsDesc" class="text-[11px] text-slate-500 dark:text-slate-400">Filter by Sex, Age group, Year &amp; Registration Date</div>
                        </div>
                    </label>
                </div>
            </div>

            <!-- STEP 2: FOR WHICH? -->
            <div class="space-y-2.5">
                <label class="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    <span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-cho-blue-900 text-white text-[10px]">2</span>
                    <span>For which?</span>
                </label>

                <!-- STEP 2A: Population Options (Sex Columns moved to Advanced toggle) -->
                <div id="exports-cfg-panel-pop" data-exports-cfg-panel="pop" class="space-y-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                    <div>
                        <label for="exports-cfg-pop-scope" data-i18n="exports.drawer.ageGroup" class="block mb-1 text-xs font-semibold text-slate-700 dark:text-slate-200">Age Group</label>
                        <select id="exports-cfg-pop-scope"
                                class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
                            <option value="both" selected>All Ages + Under 1</option>
                            <option value="all_ages">All Ages Only</option>
                            <option value="under_1">Under 1 (Babies) Only</option>
                        </select>
                    </div>
                </div>

                <!-- STEP 2B: Dashboard Charts Options + Specific Day Filter -->
                <div id="exports-cfg-panel-charts" data-exports-cfg-panel="charts" class="hidden space-y-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                    <div class="space-y-1.5">
                        <label for="exports-cfg-charts-day" class="block text-xs font-semibold text-slate-700 dark:text-slate-200">Specific Day (Optional)</label>
                        <div class="flex items-center gap-2">
                            <input type="date" id="exports-cfg-charts-day"
                                   class="flex-1 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-xs rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 px-3 py-2" />
                            <button type="button" id="exports-cfg-charts-day-clear"
                                    class="px-2.5 py-2 text-xs font-semibold text-slate-600 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg cursor-pointer">
                                Overall
                            </button>
                        </div>
                    </div>
                    <div class="space-y-2 pt-1 border-t border-slate-200 dark:border-slate-700">
                        <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Included Charts</div>
                        <label class="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
                            <input type="checkbox" name="export_charts" value="outpatient" checked class="w-4 h-4 text-cho-blue-900 rounded border-slate-300 dark:border-slate-600 focus:ring-cho-blue-600" />
                            Outpatient &amp; Maternal Care Trend
                        </label>
                        <label class="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
                            <input type="checkbox" name="export_charts" value="barangay" checked class="w-4 h-4 text-cho-blue-900 rounded border-slate-300 dark:border-slate-600 focus:ring-cho-blue-600" />
                            Barangay Health Services
                        </label>
                        <label class="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
                            <input type="checkbox" name="export_charts" value="services" checked class="w-4 h-4 text-cho-blue-900 rounded border-slate-300 dark:border-slate-600 focus:ring-cho-blue-600" />
                            Services Breakdown
                        </label>
                        <label class="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
                            <input type="checkbox" name="export_charts" value="antigens" checked class="w-4 h-4 text-cho-blue-900 rounded border-slate-300 dark:border-slate-600 focus:ring-cho-blue-600" />
                            NIP Antigen Coverage by Year
                        </label>
                    </div>
                </div>

                <!-- STEP 2C: Quarterly Multi-Period & Flowbite Dropdowns -->
                <div id="exports-cfg-panel-quarterly" data-exports-cfg-panel="quarterly" class="hidden space-y-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                    <div class="space-y-1.5">
                        <span class="block text-xs font-semibold text-slate-700 dark:text-slate-200">Export Periods (Select one or combine)</span>
                        <div class="grid grid-cols-3 gap-2">
                            <label class="flex items-center justify-center gap-1.5 p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-cho-blue-400 has-[:checked]:border-cho-blue-600 has-[:checked]:bg-sky-50 dark:has-[:checked]:bg-sky-900/30 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer">
                                <input type="checkbox" name="export_q_periods" value="monthly" class="w-3.5 h-3.5 text-cho-blue-900 rounded border-slate-300 dark:border-slate-600 focus:ring-cho-blue-600" />
                                <span>Monthly</span>
                            </label>
                            <label class="flex items-center justify-center gap-1.5 p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-cho-blue-400 has-[:checked]:border-cho-blue-600 has-[:checked]:bg-sky-50 dark:has-[:checked]:bg-sky-900/30 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer">
                                <input type="checkbox" name="export_q_periods" value="quarterly" checked class="w-3.5 h-3.5 text-cho-blue-900 rounded border-slate-300 dark:border-slate-600 focus:ring-cho-blue-600" />
                                <span>Quarterly</span>
                            </label>
                            <label class="flex items-center justify-center gap-1.5 p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-cho-blue-400 has-[:checked]:border-cho-blue-600 has-[:checked]:bg-sky-50 dark:has-[:checked]:bg-sky-900/30 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer">
                                <input type="checkbox" name="export_q_periods" value="annual" class="w-3.5 h-3.5 text-cho-blue-900 rounded border-slate-300 dark:border-slate-600 focus:ring-cho-blue-600" />
                                <span>Annually</span>
                            </label>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label for="exports-cfg-q-year" class="block mb-1 text-xs font-semibold text-slate-700 dark:text-slate-200">Year</label>
                            <select id="exports-cfg-q-year"
                                    class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
                                <?php
                                $curExpY = (int) date('Y');
                                for ($y = 2024; $y <= 2028; $y++):
                                ?>
                                    <option value="<?= $y ?>" <?= $y === $curExpY ? 'selected' : '' ?>><?= $y ?></option>
                                <?php endfor; ?>
                            </select>
                        </div>
                        <div>
                            <label for="exports-cfg-q-quarter" class="block mb-1 text-xs font-semibold text-slate-700 dark:text-slate-200">Quarter (for Quarterly)</label>
                            <select id="exports-cfg-q-quarter"
                                    class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
                                <option value="Q1" selected>Q1 (Jan&ndash;Mar)</option>
                                <option value="Q2">Q2 (Apr&ndash;Jun)</option>
                                <option value="Q3">Q3 (Jul&ndash;Sep)</option>
                                <option value="Q4">Q4 (Oct&ndash;Dec)</option>
                            </select>
                        </div>
                        <div>
                            <label for="exports-cfg-q-month" class="block mb-1 text-xs font-semibold text-slate-700 dark:text-slate-200">Month (for Monthly)</label>
                            <select id="exports-cfg-q-month"
                                    class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
                                <option value="JANUARY" selected>JANUARY</option>
                                <option value="FEBRUARY">FEBRUARY</option>
                                <option value="MARCH">MARCH</option>
                                <option value="APRIL">APRIL</option>
                                <option value="MAY">MAY</option>
                                <option value="JUNE">JUNE</option>
                                <option value="JULY">JULY</option>
                                <option value="AUGUST">AUGUST</option>
                                <option value="SEPTEMBER">SEPTEMBER</option>
                                <option value="OCTOBER">OCTOBER</option>
                                <option value="NOVEMBER">NOVEMBER</option>
                                <option value="DECEMBER">DECEMBER</option>
                            </select>
                        </div>
                        <div>
                            <label for="exports-cfg-q-catchment" class="block mb-1 text-xs font-semibold text-slate-700 dark:text-slate-200">Catchment</label>
                            <select id="exports-cfg-q-catchment"
                                    class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
                                <option value="ALL" selected>All Catchments (8)</option>
                                <option value="CHO A">CHO A</option>
                                <option value="CHO B">CHO B</option>
                                <option value="CHO C">CHO C</option>
                                <option value="BASAK MALUTLUT CATHMENT">Basak Malutlut Catchment</option>
                                <option value="DIMALNA CATCHMENT">Dimalna Catchment</option>
                                <option value="SUGOD CATCHMENT">Sugod Catchment</option>
                                <option value="OLO AMBOLONG CATCHMENT">Olo Ambolong Catchment</option>
                                <option value="WAWALAYAN CATCHMENT">Wawalayan Catchment</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label for="exports-cfg-q-format" class="block mb-1 text-xs font-semibold text-slate-700 dark:text-slate-200">Report Sheet</label>
                        <select id="exports-cfg-q-format"
                                class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
                            <option value="both" selected>FHSIS M1 + TOP</option>
                            <option value="fhsis_m1">FHSIS M1 Template Only</option>
                            <option value="top">Quarterly TOP Only</option>
                        </select>
                    </div>
                </div>

                <!-- STEP 2D: Newborns (TCL) Filters -->
                <div id="exports-cfg-panel-newborns" data-exports-cfg-panel="newborns" class="hidden space-y-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <div>
                            <label for="exports-cfg-nb-sex" class="block mb-1 text-xs font-semibold text-slate-700 dark:text-slate-200">Sex</label>
                            <select id="exports-cfg-nb-sex"
                                    class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-xs rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-2.5 py-2 cursor-pointer">
                                <option value="ALL" selected>All</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                            </select>
                        </div>
                        <div>
                            <label for="exports-cfg-nb-age" class="block mb-1 text-xs font-semibold text-slate-700 dark:text-slate-200">Age (mos)</label>
                            <select id="exports-cfg-nb-age"
                                    class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-xs rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-2.5 py-2 cursor-pointer">
                                <option value="ALL" selected>All Ages</option>
                                <option value="0-5">0&ndash;5 mos</option>
                                <option value="6-11">6&ndash;11 mos</option>
                                <option value="12-59">12&ndash;59 mos</option>
                            </select>
                        </div>
                        <div>
                            <label for="exports-cfg-nb-year" class="block mb-1 text-xs font-semibold text-slate-700 dark:text-slate-200">Year</label>
                            <select id="exports-cfg-nb-year"
                                    class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-xs rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-2.5 py-2 cursor-pointer">
                                <option value="ALL" selected>All Years</option>
                                <option value="2026">2026</option>
                                <option value="2025">2025</option>
                                <option value="2024">2024</option>
                            </select>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                            <label for="exports-cfg-nb-from" class="block mb-1 text-xs font-semibold text-slate-700 dark:text-slate-200">Date From</label>
                            <input type="date" id="exports-cfg-nb-from"
                                   class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-xs rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-2.5 py-2" />
                        </div>
                        <div>
                            <label for="exports-cfg-nb-to" class="block mb-1 text-xs font-semibold text-slate-700 dark:text-slate-200">Date To</label>
                            <input type="date" id="exports-cfg-nb-to"
                                   class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-xs rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-2.5 py-2" />
                        </div>
                    </div>
                </div>
            </div>

            <!-- ADVANCED TOGGLE (Collapsed by default: Sex Columns & Preview Row Limit) -->
            <div id="exports-config-advanced-wrap" class="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden bg-slate-50/60 dark:bg-slate-800/40">
                <button type="button"
                        id="exports-config-advanced-toggle"
                        aria-expanded="false"
                        aria-controls="exports-config-advanced-panel"
                        class="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800 transition-colors cursor-pointer">
                    <span class="inline-flex items-center gap-1.5">
                        <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/>
                        </svg>
                        <span>Advanced Options</span>
                    </span>
                    <svg id="exports-config-advanced-chevron" class="w-4 h-4 text-slate-400 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/>
                    </svg>
                </button>
                <div id="exports-config-advanced-panel" class="hidden px-3.5 pb-3.5 pt-2 border-t border-slate-200/80 dark:border-slate-700 space-y-3">
                    <!-- Hidden Sex Columns Option (shown when Population category is active) -->
                    <div id="exports-cfg-adv-pop-sex-wrap" class="space-y-1">
                        <label for="exports-cfg-pop-sex" data-i18n="exports.drawer.sexColumns" class="block text-xs font-semibold text-slate-700 dark:text-slate-200">Sex Columns (All Ages &amp; Under 1)</label>
                        <select id="exports-cfg-pop-sex"
                                class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
                            <option value="both" selected>Male &amp; Female</option>
                            <option value="male">Male Only</option>
                            <option value="female">Female Only</option>
                        </select>
                    </div>

                    <!-- Hidden Newborns Print Mode (shown when Newborns or All is active) -->
                    <div id="exports-cfg-adv-nb-mode-wrap" class="hidden space-y-2.5">
                        <div class="space-y-1">
                            <label for="exports-cfg-nb-print-mode" class="block text-xs font-semibold text-slate-700 dark:text-slate-200">Newborns Print Layout</label>
                            <select id="exports-cfg-nb-print-mode"
                                    class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
                                <option value="table" selected>Compact Table View (Default)</option>
                                <option value="cards">Personal Immunization Data Sheet (Per Child)</option>
                            </select>
                            <p class="text-[11px] text-slate-400">
                                Shows the child&rsquo;s full personal info on top with their vaccine status table directly below.
                            </p>
                        </div>

                        <!-- Child Search & Select (Personal Data Sheet picker) -->
                        <div id="exports-cfg-nb-child-wrap" class="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-700">
                            <label for="exports-cfg-nb-child-search" class="block text-xs font-semibold text-slate-700 dark:text-slate-200">Search / Select Specific Child (Optional)</label>
                            <input type="text"
                                   id="exports-cfg-nb-child-search"
                                   autocomplete="off"
                                   placeholder="Search child ID or barangay..."
                                   class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-xs rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2" />
                            <select id="exports-cfg-nb-child-id"
                                    data-no-flowbite-dropdown
                                    class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-xs rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-2.5 py-2 cursor-pointer">
                                <option value="ALL" selected>All Children (Filtered)</option>
                            </select>
                        </div>
                    </div>

                    <!-- Hidden Preview Row Limit -->
                    <div id="exports-config-preview-limit-wrap" class="space-y-1">
                        <label for="exports-config-preview-limit" class="block text-xs font-semibold text-slate-700 dark:text-slate-200">Preview Row Limit</label>
                        <select id="exports-config-preview-limit"
                                class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
                            <option value="15" selected>First 15 rows (Fast Preview)</option>
                            <option value="25">First 25 rows</option>
                            <option value="50">First 50 rows</option>
                        </select>
                        <p class="text-[11px] text-slate-400">
                            Keeps preview fast &amp; light. Downloaded Excel &amp; CSV files always contain <span class="font-semibold text-slate-600 dark:text-slate-300">all matching rows</span>.
                        </p>
                    </div>
                </div>
            </div>

        </div>

        <!-- Pinned Footer: STEP 3 DOWNLOAD -->
        <div class="shrink-0 px-4 sm:px-6 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:py-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
            <div id="exports-config-btn-row" class="grid grid-cols-2 gap-2.5">
                <button type="button"
                        id="exports-config-reset-btn"
                        data-i18n="exports.drawer.resetDefault"
                        class="cho-pressable min-h-[44px] w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer">
                    Reset Default
                </button>
                <button type="submit"
                        id="exports-config-apply-btn"
                        data-i18n="exports.drawer.applyRefresh"
                        class="cho-pressable min-h-[44px] w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold text-white bg-cho-blue-900 hover:bg-cho-blue-950 rounded-xl shadow-xs transition-colors cursor-pointer">
                    Apply &amp; Refresh
                </button>
            </div>
            <div id="exports-config-drawer-footer" data-i18n="exports.drawer.footer" class="text-[11px] text-slate-400 text-center">
                City Health Office Marawi &bull; Exports Data Configuration
            </div>
        </div>
    </form>
</div>

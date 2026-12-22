<?php
/**
 * CHO MARAWI PORTAL - EXPORTS CONFIGURATION RIGHT DRAWER
 * Location: frontend/layouts/exports/config_drawer.php
 * Controlled by ExportsConfigDrawer subchild class in frontend/assets/js/modules/drawer.js.
 * Single-category export selector defaulting to Regional Population (regional).
 */
?>
<div id="drawer-exports-config"
     data-cho-nip-drawer
     class="fixed top-0 right-0 z-50 h-dvh p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 overflow-y-auto transition-transform translate-x-full bg-white border-l border-slate-200 rounded-l-2xl w-full sm:w-[500px] max-w-full shadow-2xl flex flex-col justify-between"
     tabindex="-1"
     aria-labelledby="drawer-exports-config-label"
     aria-hidden="true">

    <div id="exports-config-drawer-body" class="space-y-5">
        <div id="exports-config-drawer-header" class="flex items-center justify-between pb-3 border-b border-slate-200">
            <h5 id="drawer-exports-config-label" class="inline-flex items-center gap-2 text-lg sm:text-xl font-bold text-slate-900">
                <svg class="w-5 h-5 text-cho-blue-900 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065Z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
                </svg>
                <span>Export Configuration</span>
            </h5>
            <button type="button"
                    id="exports-config-close-btn"
                    data-cho-drawer-hide="drawer-exports-config"
                    aria-controls="drawer-exports-config"
                    class="text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-lg text-sm w-8 h-8 inline-flex items-center justify-center transition-colors cursor-pointer">
                <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                </svg>
                <span class="sr-only">Close drawer</span>
            </button>
        </div>

        <p class="text-xs text-slate-500 leading-relaxed">
            Pick <span class="font-bold text-slate-700">one category</span> to preview and export. Defaults to <span class="font-bold text-cho-blue-800">Regional Population</span> (lightweight preview, full rows on export).
        </p>

        <form id="exports-config-form" class="space-y-4">

            <!-- STEP 1: Single Category Selector -->
            <div class="space-y-2">
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-500">1. Export Category</label>
                <div id="exports-config-category-list" class="space-y-2">
                    <label class="flex items-start gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-sky-50/60 hover:border-cho-blue-300 has-[:checked]:border-cho-blue-600 has-[:checked]:bg-sky-50 transition-colors cursor-pointer">
                        <input type="radio" name="export_category" value="regional" checked
                               class="mt-0.5 w-4 h-4 text-cho-blue-900 bg-white border-slate-300 focus:ring-cho-blue-600 cursor-pointer" />
                        <div class="min-w-0">
                            <div class="flex items-center gap-2">
                                <span class="text-sm font-bold text-slate-900">Regional Population</span>
                                <span class="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-cho-blue-100 text-cho-blue-800">Default</span>
                            </div>
                            <div class="text-[11px] text-slate-500">All Ages &amp; Under 1 (Babies) regional table list</div>
                        </div>
                    </label>

                    <label class="flex items-start gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-sky-50/60 hover:border-cho-blue-300 has-[:checked]:border-cho-blue-600 has-[:checked]:bg-sky-50 transition-colors cursor-pointer">
                        <input type="radio" name="export_category" value="population"
                               class="mt-0.5 w-4 h-4 text-cho-blue-900 bg-white border-slate-300 focus:ring-cho-blue-600 cursor-pointer" />
                        <div class="min-w-0">
                            <div class="text-sm font-bold text-slate-900">Local Population</div>
                            <div class="text-[11px] text-slate-500">Marawi barangay All Ages &amp; Under 1 (Babies) table list</div>
                        </div>
                    </label>

                    <label class="flex items-start gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-sky-50/60 hover:border-cho-blue-300 has-[:checked]:border-cho-blue-600 has-[:checked]:bg-sky-50 transition-colors cursor-pointer">
                        <input type="radio" name="export_category" value="charts"
                               class="mt-0.5 w-4 h-4 text-cho-blue-900 bg-white border-slate-300 focus:ring-cho-blue-600 cursor-pointer" />
                        <div class="min-w-0">
                            <div class="text-sm font-bold text-slate-900">Dashboard Charts</div>
                            <div class="text-[11px] text-slate-500">Live ApexCharts from charts.js with Specific Day snapshot</div>
                        </div>
                    </label>

                    <label class="flex items-start gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-sky-50/60 hover:border-cho-blue-300 has-[:checked]:border-cho-blue-600 has-[:checked]:bg-sky-50 transition-colors cursor-pointer">
                        <input type="radio" name="export_category" value="quarterly"
                               class="mt-0.5 w-4 h-4 text-cho-blue-900 bg-white border-slate-300 focus:ring-cho-blue-600 cursor-pointer" />
                        <div class="min-w-0">
                            <div class="text-sm font-bold text-slate-900">Quarterly Reports (FHSIS M1 &amp; TOP)</div>
                            <div class="text-[11px] text-slate-500">Combine Monthly, Quarterly &amp; Annual periods with Year &amp; Catchment</div>
                        </div>
                    </label>

                    <label class="flex items-start gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-sky-50/60 hover:border-cho-blue-300 has-[:checked]:border-cho-blue-600 has-[:checked]:bg-sky-50 transition-colors cursor-pointer">
                        <input type="radio" name="export_category" value="newborns"
                               class="mt-0.5 w-4 h-4 text-cho-blue-900 bg-white border-slate-300 focus:ring-cho-blue-600 cursor-pointer" />
                        <div class="min-w-0">
                            <div class="text-sm font-bold text-slate-900">Newborns Data Table (TCL)</div>
                            <div class="text-[11px] text-slate-500">Filter by Sex, Age group, Year &amp; Registration Date</div>
                        </div>
                    </label>
                </div>
            </div>

            <!-- STEP 2A: Population Options (Shared by Regional & Local: Age Group + Sex Columns) -->
            <div id="exports-cfg-panel-pop" data-exports-cfg-panel="pop" class="space-y-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div class="text-xs font-bold uppercase tracking-wider text-slate-500">2. Population Table Options</div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label for="exports-cfg-pop-scope" class="block mb-1 text-xs font-semibold text-slate-700">Age Group</label>
                        <select id="exports-cfg-pop-scope"
                                class="bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
                            <option value="both" selected>All Ages + Under 1</option>
                            <option value="all_ages">All Ages Only</option>
                            <option value="under_1">Under 1 (Babies) Only</option>
                        </select>
                    </div>
                    <div>
                        <label for="exports-cfg-pop-sex" class="block mb-1 text-xs font-semibold text-slate-700">Sex Columns (All Ages &amp; Under 1)</label>
                        <select id="exports-cfg-pop-sex"
                                class="bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
                            <option value="both" selected>Male &amp; Female</option>
                            <option value="male">Male Only</option>
                            <option value="female">Female Only</option>
                        </select>
                    </div>
                </div>
            </div>

            <!-- STEP 2B: Dashboard Charts Options + Specific Day Filter -->
            <div id="exports-cfg-panel-charts" data-exports-cfg-panel="charts" class="hidden space-y-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div class="text-xs font-bold uppercase tracking-wider text-slate-500">2. Dashboard Charts &amp; Day Scope</div>
                <div class="space-y-1.5">
                    <label for="exports-cfg-charts-day" class="block text-xs font-semibold text-slate-700">Specific Day (Optional)</label>
                    <div class="flex items-center gap-2">
                        <input type="date" id="exports-cfg-charts-day"
                               class="flex-1 bg-white border border-slate-300 text-slate-900 text-xs rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 px-3 py-2" />
                        <button type="button" id="exports-cfg-charts-day-clear"
                                class="px-2.5 py-2 text-xs font-semibold text-slate-600 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg cursor-pointer">
                            Overall
                        </button>
                    </div>
                </div>
                <div class="space-y-2 pt-1 border-t border-slate-200">
                    <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Included Charts</div>
                    <label class="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                        <input type="checkbox" name="export_charts" value="outpatient" checked class="w-4 h-4 text-cho-blue-900 rounded border-slate-300 focus:ring-cho-blue-600" />
                        Outpatient &amp; Maternal Care Trend
                    </label>
                    <label class="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                        <input type="checkbox" name="export_charts" value="barangay" checked class="w-4 h-4 text-cho-blue-900 rounded border-slate-300 focus:ring-cho-blue-600" />
                        Barangay Health Services
                    </label>
                    <label class="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                        <input type="checkbox" name="export_charts" value="services" checked class="w-4 h-4 text-cho-blue-900 rounded border-slate-300 focus:ring-cho-blue-600" />
                        Services Breakdown
                    </label>
                    <label class="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                        <input type="checkbox" name="export_charts" value="antigens" checked class="w-4 h-4 text-cho-blue-900 rounded border-slate-300 focus:ring-cho-blue-600" />
                        NIP Antigen Coverage by Year
                    </label>
                </div>
            </div>

            <!-- STEP 2C: Quarterly Multi-Period Magic & Flowbite Dropdowns -->
            <div id="exports-cfg-panel-quarterly" data-exports-cfg-panel="quarterly" class="hidden space-y-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div class="text-xs font-bold uppercase tracking-wider text-slate-500">2. Quarterly Period Magic</div>
                <div class="space-y-1.5">
                    <span class="block text-xs font-semibold text-slate-700">Export Periods (Select one or combine)</span>
                    <div class="grid grid-cols-3 gap-2">
                        <label class="flex items-center justify-center gap-1.5 p-2 rounded-lg border border-slate-200 bg-white hover:border-cho-blue-400 has-[:checked]:border-cho-blue-600 has-[:checked]:bg-sky-50 text-xs font-bold text-slate-700 cursor-pointer">
                            <input type="checkbox" name="export_q_periods" value="monthly" class="w-3.5 h-3.5 text-cho-blue-900 rounded border-slate-300 focus:ring-cho-blue-600" />
                            <span>Monthly</span>
                        </label>
                        <label class="flex items-center justify-center gap-1.5 p-2 rounded-lg border border-slate-200 bg-white hover:border-cho-blue-400 has-[:checked]:border-cho-blue-600 has-[:checked]:bg-sky-50 text-xs font-bold text-slate-700 cursor-pointer">
                            <input type="checkbox" name="export_q_periods" value="quarterly" checked class="w-3.5 h-3.5 text-cho-blue-900 rounded border-slate-300 focus:ring-cho-blue-600" />
                            <span>Quarterly</span>
                        </label>
                        <label class="flex items-center justify-center gap-1.5 p-2 rounded-lg border border-slate-200 bg-white hover:border-cho-blue-400 has-[:checked]:border-cho-blue-600 has-[:checked]:bg-sky-50 text-xs font-bold text-slate-700 cursor-pointer">
                            <input type="checkbox" name="export_q_periods" value="annual" class="w-3.5 h-3.5 text-cho-blue-900 rounded border-slate-300 focus:ring-cho-blue-600" />
                            <span>Annually</span>
                        </label>
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label for="exports-cfg-q-year" class="block mb-1 text-xs font-semibold text-slate-700">Year</label>
                        <select id="exports-cfg-q-year"
                                class="bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
                            <?php
                            $curExpY = (int) date('Y');
                            for ($y = 2024; $y <= 2028; $y++):
                            ?>
                                <option value="<?= $y ?>" <?= $y === $curExpY ? 'selected' : '' ?>><?= $y ?></option>
                            <?php endfor; ?>
                        </select>
                    </div>
                    <div>
                        <label for="exports-cfg-q-quarter" class="block mb-1 text-xs font-semibold text-slate-700">Quarter (for Quarterly)</label>
                        <select id="exports-cfg-q-quarter"
                                class="bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
                            <option value="Q1" selected>Q1 (Jan&ndash;Mar)</option>
                            <option value="Q2">Q2 (Apr&ndash;Jun)</option>
                            <option value="Q3">Q3 (Jul&ndash;Sep)</option>
                            <option value="Q4">Q4 (Oct&ndash;Dec)</option>
                        </select>
                    </div>
                    <div>
                        <label for="exports-cfg-q-month" class="block mb-1 text-xs font-semibold text-slate-700">Month (for Monthly)</label>
                        <select id="exports-cfg-q-month"
                                class="bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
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
                        <label for="exports-cfg-q-catchment" class="block mb-1 text-xs font-semibold text-slate-700">Catchment</label>
                        <select id="exports-cfg-q-catchment"
                                class="bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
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
                    <label for="exports-cfg-q-format" class="block mb-1 text-xs font-semibold text-slate-700">Report Sheet</label>
                    <select id="exports-cfg-q-format"
                            class="bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
                        <option value="both" selected>FHSIS M1 + TOP</option>
                        <option value="fhsis_m1">FHSIS M1 Template Only</option>
                        <option value="top">Quarterly TOP Only</option>
                    </select>
                </div>
            </div>

            <!-- STEP 2D: Newborns (TCL) Filters -->
            <div id="exports-cfg-panel-newborns" data-exports-cfg-panel="newborns" class="hidden space-y-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div class="text-xs font-bold uppercase tracking-wider text-slate-500">2. Newborns (TCL) Filters</div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div>
                        <label for="exports-cfg-nb-sex" class="block mb-1 text-xs font-semibold text-slate-700">Sex</label>
                        <select id="exports-cfg-nb-sex"
                                class="bg-white border border-slate-300 text-slate-900 text-xs rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-2.5 py-2 cursor-pointer">
                            <option value="ALL" selected>All</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                    </div>
                    <div>
                        <label for="exports-cfg-nb-age" class="block mb-1 text-xs font-semibold text-slate-700">Age (mos)</label>
                        <select id="exports-cfg-nb-age"
                                class="bg-white border border-slate-300 text-slate-900 text-xs rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-2.5 py-2 cursor-pointer">
                            <option value="ALL" selected>All Ages</option>
                            <option value="0-5">0&ndash;5 mos</option>
                            <option value="6-11">6&ndash;11 mos</option>
                            <option value="12-59">12&ndash;59 mos</option>
                        </select>
                    </div>
                    <div>
                        <label for="exports-cfg-nb-year" class="block mb-1 text-xs font-semibold text-slate-700">Year</label>
                        <select id="exports-cfg-nb-year"
                                class="bg-white border border-slate-300 text-slate-900 text-xs rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-2.5 py-2 cursor-pointer">
                            <option value="ALL" selected>All Years</option>
                            <option value="2026">2026</option>
                            <option value="2025">2025</option>
                            <option value="2024">2024</option>
                        </select>
                    </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                        <label for="exports-cfg-nb-from" class="block mb-1 text-xs font-semibold text-slate-700">Date From</label>
                        <input type="date" id="exports-cfg-nb-from"
                               class="bg-white border border-slate-300 text-slate-900 text-xs rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-2.5 py-2" />
                    </div>
                    <div>
                        <label for="exports-cfg-nb-to" class="block mb-1 text-xs font-semibold text-slate-700">Date To</label>
                        <input type="date" id="exports-cfg-nb-to"
                               class="bg-white border border-slate-300 text-slate-900 text-xs rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-2.5 py-2" />
                    </div>
                </div>
            </div>

            <!-- STEP 3: Lightweight Preview Limit -->
            <div id="exports-config-preview-limit-wrap" class="space-y-1.5">
                <label for="exports-config-preview-limit" class="block text-xs font-bold uppercase tracking-wider text-slate-500">3. Preview Row Limit</label>
                <select id="exports-config-preview-limit"
                        class="bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2 cursor-pointer">
                    <option value="15" selected>First 15 rows (Fast Preview)</option>
                    <option value="25">First 25 rows</option>
                    <option value="50">First 50 rows</option>
                </select>
                <p class="text-[11px] text-slate-400">
                    Keeps preview fast &amp; light. Downloaded Excel &amp; CSV files always contain <span class="font-semibold text-slate-600">all matching rows</span>.
                </p>
            </div>

            <div id="exports-config-btn-row" class="flex flex-col sm:flex-row gap-2 pt-2">
                <button type="submit"
                        id="exports-config-apply-btn"
                        class="flex-1 inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold text-white bg-cho-blue-900 hover:bg-cho-blue-950 rounded-xl shadow-xs transition-colors duration-150 cho-pressable cursor-pointer">
                    Apply &amp; Refresh Previews
                </button>
                <button type="button"
                        id="exports-config-reset-btn"
                        class="inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors duration-150 cho-pressable cursor-pointer">
                    Reset Default
                </button>
            </div>
        </form>
    </div>

    <div id="exports-config-drawer-footer" class="border-t border-slate-200 pt-3 text-[11px] text-slate-400 text-center">
        City Health Office Marawi &bull; Exports Data Configuration
    </div>
</div>

<?php
/**
 * CHO MARAWI PORTAL - EXPORTS PRINT PREVIEW LAYOUT
 * Location: frontend/layouts/exports/print_preview.php
 * Exclusive print-ready document layout used both for on-screen preview and window.print().
 */
?>
<section id="cho-exports-panel-print"
         data-export-panel="print"
         class="cho-print-area space-y-4">

    <div id="cho-exports-print-sheet"
         class="w-full max-w-full sm:max-w-[960px] xl:max-w-[1180px] mx-auto bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 border-t-4 border-t-cho-blue-900 dark:border-t-sky-500 rounded-none shadow-sm p-4 sm:p-7 lg:p-8 space-y-5 sm:space-y-6 transition-[max-width] duration-200 print:border-0 print:shadow-none print:rounded-none print:p-0 print:max-w-none print:bg-white print:text-slate-900">

        <!-- Official Straight Report Header -->
        <div id="cho-exports-print-header" class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b-2 border-cho-blue-900 dark:border-sky-500 pb-4">
            <!-- Top-Left: Enhanced HD CHO Seal + Official ALL-CAPS Title -->
            <div class="flex items-center gap-3.5 sm:gap-4 min-w-0">
                <img id="cho-exports-print-logo"
                     src="<?= e(asset('images/cho-logo.png')) ?>"
                     alt="City Health Office Marawi Official Seal"
                     class="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0 drop-shadow-sm [image-rendering:-webkit-optimize-contrast]" />
                <div class="space-y-0.5 min-w-0">
                    <p class="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-slate-600 dark:text-slate-300">
                        REPUBLIC OF THE PHILIPPINES &bull; MINISTRY OF HEALTH &ndash; BARMM
                    </p>
                    <h2 id="cho-exports-print-title" class="text-base sm:text-xl lg:text-2xl font-black font-heading uppercase tracking-tight text-cho-blue-900 dark:text-sky-300 leading-tight">
                        NATIONAL IMMUNIZATION PROGRAM (NIP)
                    </h2>
                    <p id="cho-exports-print-subtitle" class="text-xs sm:text-sm font-extrabold uppercase tracking-wide text-cho-blue-800 dark:text-slate-200">
                        CITY HEALTH OFFICE &mdash; ISLAMIC CITY OF MARAWI
                    </p>
                </div>
            </div>

            <!-- Top-Right: Official Report Label + Full Date (GMT+08) -->
            <div class="text-left sm:text-right shrink-0 space-y-1 border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-slate-700 pt-3 sm:pt-0 sm:pl-4">
                <div class="inline-block px-2.5 py-0.5 bg-cho-blue-900 dark:bg-sky-600 text-white text-[10px] font-black uppercase tracking-widest rounded-none">
                    OFFICIAL REPORT
                </div>
                <div id="cho-exports-print-date" class="text-xs font-bold uppercase text-slate-800 dark:text-slate-100 whitespace-nowrap">&mdash;</div>
                <div class="text-[11px] text-slate-600 dark:text-slate-400">
                    <span class="font-bold text-slate-800 dark:text-slate-200">Scope:</span> <span id="cho-exports-print-scope">Local Population</span>
                    &bull; <span class="font-bold text-slate-800 dark:text-slate-200">Records:</span> <span id="cho-exports-print-total-rows" class="font-money font-bold text-cho-blue-900 dark:text-sky-300">0</span>
                </div>
            </div>
        </div>

        <!-- Executive 2x2 Filled KPI Grid -->
        <div id="cho-exports-print-kpis" class="grid grid-cols-2 gap-3 sm:gap-4">
            <!-- Populated dynamically by ExportsPreviewRenderer -->
        </div>

        <!-- Live ApexCharts Visual Section (Rendered from charts.js) -->
        <div id="cho-exports-print-charts" class="space-y-4 break-inside-avoid">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 dark:border-slate-700 pb-2">
                <h3 class="text-sm font-black uppercase tracking-wide text-cho-blue-900 dark:text-sky-300">
                    Visual Analytics &amp; Dashboard Charts
                </h3>
                <span id="cho-exports-print-charts-badge" class="text-[11px] font-semibold px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-none">Overall • Rendered from CHO Charts Module</span>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div class="border border-slate-300 dark:border-slate-700 rounded-none p-4 bg-white dark:bg-slate-800/40 break-inside-avoid">
                    <h4 class="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">Outpatient &amp; Maternal Care Trend</h4>
                    <div id="cho-chart-outpatient-area" class="w-full min-h-[260px]"></div>
                </div>
                <div class="border border-slate-300 dark:border-slate-700 rounded-none p-4 bg-white dark:bg-slate-800/40 break-inside-avoid">
                    <h4 class="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">Barangay Health Services</h4>
                    <div id="cho-chart-barangay-bar" class="w-full min-h-[260px]"></div>
                </div>
                <div class="border border-slate-300 dark:border-slate-700 rounded-none p-4 bg-white dark:bg-slate-800/40 break-inside-avoid">
                    <h4 class="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">Services Breakdown</h4>
                    <div id="cho-chart-services-donut" class="w-full min-h-[260px]"></div>
                </div>
                <div class="border border-slate-300 dark:border-slate-700 rounded-none p-4 bg-white dark:bg-slate-800/40 break-inside-avoid">
                    <h4 class="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">NIP Antigen Coverage by Year</h4>
                    <div id="cho-exports-nip-antigens-chart" class="w-full min-h-[260px]"></div>
                </div>
            </div>
        </div>

        <!-- Dynamic Print Sections (Flowbite straight tables) -->
        <div id="cho-exports-print-sections" class="space-y-6">
            <div class="py-12 text-center text-sm text-slate-400">
                Preparing print preview from portal data...
            </div>
        </div>

        <!-- Print Footer -->
        <div id="cho-exports-print-footer" class="pt-4 border-t border-slate-300 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <span>City Health Office &mdash; Islamic City of Marawi &bull; Automated Export Engine</span>
            <span>Preview Only &bull; Use &ldquo;Direct Print&rdquo; to print or save as PDF</span>
        </div>
    </div>
</section>

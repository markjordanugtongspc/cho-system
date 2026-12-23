<?php
/**
 * CHO MARAWI PORTAL - EXPORTS EXCEL PREVIEW LAYOUT
 * Location: frontend/layouts/exports/excel_preview.php
 * Read-only spreadsheet preview mirroring the generated .xlsx workbook sheets.
 */
?>
<section id="cho-exports-panel-excel"
         data-export-panel="excel"
         class="hidden space-y-3">

    <div id="cho-exports-excel-shell"
         data-cho-logo-url="<?= e(asset('images/cho-logo.png')) ?>"
         class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-none shadow-sm overflow-hidden">

        <!-- Spreadsheet Title & Formula Bar -->
        <div id="cho-exports-excel-bar" class="px-4 py-3 bg-gradient-to-r from-emerald-800 to-emerald-700 text-white flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
                <span class="inline-flex items-center justify-center w-6 h-6 rounded-md bg-white/15 border border-white/20 text-xs font-black">X</span>
                <span id="cho-exports-excel-filename" class="text-xs sm:text-sm font-bold truncate">
                    CHO_Marawi_Export_Overall.xlsx
                </span>
            </div>
            <span id="cho-exports-excel-meta" class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/15 text-emerald-50">
                Read-only workbook preview
            </span>
        </div>

        <div id="cho-exports-excel-formula-bar" class="px-3.5 py-2 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-300">
            <span id="cho-exports-excel-active-cell" class="px-2 py-0.5 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md font-bold text-slate-800 dark:text-slate-100 shrink-0">A1</span>
            <span class="text-slate-400 font-bold shrink-0">fx</span>
            <span id="cho-exports-excel-cell-value" class="truncate text-slate-700 dark:text-slate-200">Previewing consolidated workbook sheets</span>
        </div>

        <!-- Grid Area -->
        <div id="cho-exports-excel-grid-wrap" class="overflow-x-auto overflow-y-auto max-h-[58dvh] sm:max-h-[60dvh] bg-white dark:bg-slate-900">
            <table id="cho-exports-excel-grid" class="w-full border-collapse text-xs text-slate-700 dark:text-slate-200">
                <thead id="cho-exports-excel-thead" class="bg-slate-100 dark:bg-slate-800 sticky top-0 z-10"></thead>
                <tbody id="cho-exports-excel-tbody"></tbody>
            </table>
        </div>

        <!-- Bottom Sheet Tabs -->
        <div id="cho-exports-excel-sheet-tabs" class="px-3 py-2 bg-slate-100 dark:bg-slate-800/90 border-t border-slate-200 dark:border-slate-700 flex items-center gap-1.5 overflow-x-auto cho-no-scrollbar">
            <!-- Populated dynamically by ExportsPreviewRenderer -->
        </div>
    </div>
</section>

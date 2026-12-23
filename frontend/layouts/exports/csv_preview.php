<?php
/**
 * CHO MARAWI PORTAL - EXPORTS CSV PREVIEW LAYOUT
 * Location: frontend/layouts/exports/csv_preview.php
 * Read-only raw CSV text preview with dataset switcher and copy button.
 */
?>
<section id="cho-exports-panel-csv"
         data-export-panel="csv"
         class="hidden space-y-3">

    <div id="cho-exports-csv-shell" class="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-none shadow-sm overflow-hidden">

        <!-- CSV Header Toolbar -->
        <div id="cho-exports-csv-bar" class="px-4 py-3 bg-gradient-to-r from-slate-950 to-slate-900 text-white flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
                <span class="inline-flex items-center px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-300 border border-sky-400/30 text-[10px] font-black uppercase tracking-wider">CSV</span>
                <span id="cho-exports-csv-filename" class="text-xs sm:text-sm font-mono font-semibold truncate">
                    CHO_Marawi_Export_Overall.csv
                </span>
            </div>
            <div class="flex items-center gap-2 shrink-0">
                <span id="cho-exports-csv-stats" class="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-slate-200">0 lines &bull; 0 KB</span>
                <button type="button"
                        id="cho-exports-csv-copy-btn"
                        class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors cho-pressable cursor-pointer">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2m-6 12h8a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2Z"/>
                    </svg>
                    <span id="cho-exports-csv-copy-label">Copy</span>
                </button>
            </div>
        </div>

        <!-- View-only CSV Text Field -->
        <div id="cho-exports-csv-body" class="p-3.5 sm:p-4 bg-slate-50 dark:bg-slate-950/60">
            <label for="cho-exports-csv-textarea" class="sr-only">CSV raw output preview</label>
            <textarea id="cho-exports-csv-textarea"
                      readonly
                      spellcheck="false"
                      rows="20"
                      class="w-full font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 focus:ring-cho-blue-600 focus:border-cho-blue-600 resize-y cursor-text"
                      placeholder="Generating CSV preview..."></textarea>
            <p class="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
                View-only preview (UTF-8, comma-delimited). Click <span class="font-semibold text-slate-700 dark:text-slate-200">Export as CSV</span> above to download the file.
            </p>
        </div>
    </div>
</section>

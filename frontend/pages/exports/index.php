<?php
/**
 * CHO MARAWI PORTAL - EXPORTS DATA & PREVIEW CENTER
 * Location: frontend/pages/exports/index.php
 */

declare(strict_types=1);

require dirname(dirname(dirname(__DIR__))) . '/backend/bootstrap.php';

$pageTitle = 'Exports Data | City Health Office - Marawi City';

require BASE_PATH . '/frontend/layouts/head.php';
require BASE_PATH . '/frontend/layouts/sidebar.php';
?>

<div id="cho-exports-main-container" class="px-3.5 pt-3.5 pb-[calc(9.75rem+env(safe-area-inset-bottom,0px))] sm:p-4 sm:pb-6 sm:ml-72 transition-[margin] duration-200 space-y-4 sm:space-y-5 print:m-0 print:p-0">

    <!-- TOP HEADER + ACTION BUTTONS (Top-Right) -->
    <div id="cho-exports-header" class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 print:hidden">
        <div id="cho-exports-title-wrap">
            <h1 id="cho-exports-title" data-i18n="exports.title" class="text-[22px] leading-tight sm:text-3xl font-black font-heading tracking-tight text-[#0b2a5b] dark:text-sky-300 sm:text-cho-blue-900">
                Exports Data
            </h1>
            <p id="cho-exports-subtitle" class="text-[11.5px] sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                <span data-i18n="exports.subtitlePrefix">Preview &amp; export consolidated portal reports &bull;</span> <span id="cho-exports-scope-pill" data-i18n="exports.defaultScope" class="font-bold text-cho-blue-800">All Datasets (Overall)</span>
            </p>
        </div>

        <!-- Top-Right Action Buttons (Mobile 2x2 grid -> Desktop inline) -->
        <div id="cho-exports-actions" class="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full lg:w-auto shrink-0">
            <button type="button"
                    id="cho-exports-btn-config"
                    data-cho-drawer-target="drawer-exports-config"
                    data-drawer-placement="right"
                    aria-controls="drawer-exports-config"
                    class="inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 rounded-xl shadow-xs transition-colors duration-150 cho-pressable cursor-pointer">
                <svg class="w-4 h-4 text-slate-600 dark:text-slate-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 1 0 0 4m0-4a2 2 0 1 1 0 4m-6 8a2 2 0 1 0 0-4m0 4a2 2 0 1 1 0-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 1 0 0-4m0 4a2 2 0 1 1 0-4m0 4v2m0-6V4"/>
                </svg>
                <span data-i18n="exports.configure">Configure</span>
            </button>

            <button type="button"
                    id="cho-exports-btn-print"
                    class="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-bold text-white bg-cho-blue-900 hover:bg-cho-blue-950 rounded-xl shadow-xs transition-colors duration-150 cho-pressable cursor-pointer">
                <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linejoin="round" stroke-width="2" d="M16.444 18H19a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h2.556M17 11V5a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v6h10ZM7 15h10v4a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-4Z"/>
                </svg>
                <span data-i18n="exports.directPrint">Direct Print</span>
            </button>

            <button type="button"
                    id="cho-exports-btn-excel"
                    class="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-xs transition-colors duration-150 cho-pressable cursor-pointer">
                <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>
                </svg>
                <span data-i18n="exports.exportExcel">Export as Excel</span>
            </button>

            <button type="button"
                    id="cho-exports-btn-csv"
                    class="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-bold text-white bg-sky-600 hover:bg-sky-700 rounded-xl shadow-xs transition-colors duration-150 cho-pressable cursor-pointer">
                <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2Z"/>
                </svg>
                <span data-i18n="exports.exportCsv">Export as CSV</span>
            </button>
        </div>
    </div>

    <!-- PREVIEW MODE SWITCHER (Matches Logger clean open feel) -->
    <div id="cho-exports-toolbar" class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 print:hidden">
        <div id="cho-exports-mode-tabs" role="tablist" aria-label="Export preview formats" class="w-full sm:w-auto flex flex-nowrap sm:inline-flex sm:flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200/80 dark:border-slate-700 overflow-x-auto cho-no-scrollbar">
            <button type="button"
                    id="cho-exports-tab-print"
                    data-export-tab="print"
                    data-i18n="exports.tabPrint"
                    role="tab"
                    aria-selected="true"
                    class="px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg bg-cho-blue-900 text-white shadow-xs transition-colors duration-150 cho-pressable cursor-pointer">
                Print Layout Preview
            </button>
            <button type="button"
                    id="cho-exports-tab-excel"
                    data-export-tab="excel"
                    data-i18n="exports.tabExcel"
                    role="tab"
                    aria-selected="false"
                    class="px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg text-slate-600 dark:text-slate-300 hover:text-cho-blue-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-700 transition-colors duration-150 cho-pressable cursor-pointer whitespace-nowrap">
                Excel Preview
            </button>
            <button type="button"
                    id="cho-exports-tab-csv"
                    data-export-tab="csv"
                    data-i18n="exports.tabCsv"
                    role="tab"
                    aria-selected="false"
                    class="px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg text-slate-600 dark:text-slate-300 hover:text-cho-blue-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-700 transition-colors duration-150 cho-pressable cursor-pointer whitespace-nowrap">
                CSV Preview
            </button>
        </div>

        <span id="cho-exports-status-text" data-i18n="exports.loadingSnapshot" class="text-xs font-medium text-slate-500 dark:text-slate-400">
            Loading portal data snapshot...
        </span>
    </div>

    <!-- FLOWBITE CATEGORY TABS (Default: Local Population) -->
    <div id="cho-exports-category-tabs-wrap" class="border-b border-slate-300 dark:border-slate-700 print:hidden">
        <ul id="cho-exports-category-tabs"
            role="tablist"
            aria-label="Export report categories"
            class="flex flex-nowrap -mb-px text-xs sm:text-sm font-bold text-center overflow-x-auto cho-no-scrollbar">
            <li role="presentation">
                <button type="button" id="cho-exports-cat-tab-all" data-export-cat-tab="all" role="tab" aria-selected="true"
                        class="inline-flex items-center px-4 py-2.5 border-b-2 border-cho-blue-900 text-cho-blue-900 dark:border-sky-400 dark:text-sky-300 whitespace-nowrap cursor-pointer transition-colors">
                    All / General
                </button>
            </li>
            <li role="presentation">
                <button type="button" id="cho-exports-cat-tab-population" data-export-cat-tab="population" role="tab" aria-selected="false"
                        class="inline-flex items-center px-4 py-2.5 border-b-2 border-transparent text-slate-500 hover:text-cho-blue-900 hover:border-slate-300 dark:text-slate-400 dark:hover:text-white dark:hover:border-slate-600 whitespace-nowrap cursor-pointer transition-colors">
                    Local Population
                </button>
            </li>
            <li role="presentation">
                <button type="button" id="cho-exports-cat-tab-regional" data-export-cat-tab="regional" role="tab" aria-selected="false"
                        class="inline-flex items-center px-4 py-2.5 border-b-2 border-transparent text-slate-500 hover:text-cho-blue-900 hover:border-slate-300 dark:text-slate-400 dark:hover:text-white dark:hover:border-slate-600 whitespace-nowrap cursor-pointer transition-colors">
                    Regional Population
                </button>
            </li>
            <li role="presentation">
                <button type="button" id="cho-exports-cat-tab-charts" data-export-cat-tab="charts" role="tab" aria-selected="false"
                        class="inline-flex items-center px-4 py-2.5 border-b-2 border-transparent text-slate-500 hover:text-cho-blue-900 hover:border-slate-300 dark:text-slate-400 dark:hover:text-white dark:hover:border-slate-600 whitespace-nowrap cursor-pointer transition-colors">
                    Dashboard Charts
                </button>
            </li>
            <li role="presentation">
                <button type="button" id="cho-exports-cat-tab-newborns" data-export-cat-tab="newborns" role="tab" aria-selected="false"
                        class="inline-flex items-center px-4 py-2.5 border-b-2 border-transparent text-slate-500 hover:text-cho-blue-900 hover:border-slate-300 dark:text-slate-400 dark:hover:text-white dark:hover:border-slate-600 whitespace-nowrap cursor-pointer transition-colors">
                    Newborns (TCL)
                </button>
            </li>
            <li role="presentation">
                <button type="button" id="cho-exports-cat-tab-quarterly" data-export-cat-tab="quarterly" role="tab" aria-selected="false"
                        class="inline-flex items-center px-4 py-2.5 border-b-2 border-transparent text-slate-500 hover:text-cho-blue-900 hover:border-slate-300 dark:text-slate-400 dark:hover:text-white dark:hover:border-slate-600 whitespace-nowrap cursor-pointer transition-colors">
                    Quarterly Reports
                </button>
            </li>
        </ul>
    </div>

    <!-- MODULAR EXPORT PREVIEW LAYOUTS (Responsive frame adapting to print-sheet size) -->
    <div id="cho-exports-preview-stage" class="w-full overflow-x-auto rounded-none border border-slate-300 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-900/60 p-2 sm:p-4 space-y-4 print:p-0 print:m-0 print:border-0 print:bg-transparent print:overflow-visible">
        <?php require BASE_PATH . '/frontend/layouts/exports/print_preview.php'; ?>
        <?php require BASE_PATH . '/frontend/layouts/exports/excel_preview.php'; ?>
        <?php require BASE_PATH . '/frontend/layouts/exports/csv_preview.php'; ?>
    </div>

</div>

<!-- EXPORTS CONFIGURATION RIGHT DRAWER -->
<?php require BASE_PATH . '/frontend/layouts/exports/config_drawer.php'; ?>

<?php
require BASE_PATH . '/frontend/layouts/footer.php';

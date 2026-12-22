<?php
/**
 * CHO MARAWI PORTAL - SYSTEM ACTIVITY LOGGER
 * Location: frontend/pages/logger/index.php
 */

declare(strict_types=1);

require dirname(dirname(dirname(__DIR__))) . '/backend/bootstrap.php';

$pageTitle = 'Activity Logger | City Health Office - Marawi City';

require BASE_PATH . '/frontend/layouts/head.php';
require BASE_PATH . '/frontend/layouts/sidebar.php';
?>

<div id="cho-logger-main-container" class="px-3.5 pt-3.5 pb-[calc(9.75rem+env(safe-area-inset-bottom,0px))] sm:p-4 sm:pb-6 sm:ml-72 transition-[margin] duration-200 space-y-4 sm:space-y-5">

    <!-- TOP HEADER -->
    <div id="cho-logger-header">
        <h1 id="cho-logger-title" data-i18n="logger.title" class="text-[22px] leading-tight sm:text-3xl font-black font-heading tracking-tight text-[#0b2a5b] dark:text-sky-300 sm:text-cho-blue-900">
            Activity Logger
        </h1>
        <p id="cho-logger-subtitle" data-i18n="logger.subtitle" class="text-[11.5px] sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-0.5">
            Audit trail of user actions
        </p>
    </div>

    <!-- OPEN AUTO-SCROLLABLE LOGGER FEED -->
    <div id="cho-logger-card" class="space-y-4">

        <!-- Search & Filters -->
        <div id="cho-logger-toolbar" class="flex flex-col xl:flex-row xl:items-center gap-3">
            <div id="cho-logger-search-wrap" class="relative flex-1 min-w-0">
                <label id="cho-logger-search-label" for="cho-logger-search" class="sr-only">Search activity logs</label>
                <div id="cho-logger-search-icon-wrap" class="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none">
                    <svg id="cho-logger-search-icon" class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>
                    </svg>
                </div>
                <input type="text"
                       id="cho-logger-search"
                       data-i18n-placeholder="logger.searchPlaceholder"
                       class="block w-full ps-10 pe-9 py-2.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-xl focus:ring-cho-blue-600 focus:border-cho-blue-600 placeholder-slate-400"
                       placeholder="Search user, barangay, NIP module, action, or date..." />
                <button type="button"
                        id="cho-logger-search-clear"
                        data-i18n-title="nip.common.clearSearch"
                        class="hidden absolute inset-y-0 end-0 flex items-center pe-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                        title="Clear search">
                    <svg id="cho-logger-search-clear-icon" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>

            <div id="cho-logger-filters-wrap" class="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 shrink-0">
                <select id="cho-logger-user-filter"
                        aria-label="Filter by user or role"
                        class="bg-white border border-slate-200 text-slate-800 text-xs sm:text-sm font-medium rounded-xl focus:ring-cho-blue-600 focus:border-cho-blue-600 px-3 py-2.5 cursor-pointer">
                </select>
                <select id="cho-logger-action-filter"
                        aria-label="Filter by action"
                        class="bg-white border border-slate-200 text-slate-800 text-xs sm:text-sm font-medium rounded-xl focus:ring-cho-blue-600 focus:border-cho-blue-600 px-3 py-2.5 cursor-pointer">
                    <option value="ALL" data-i18n="logger.allActions">All Actions</option>
                    <option value="Edited">Edited</option>
                    <option value="Added">Added</option>
                    <option value="Archived">Archived</option>
                    <option value="Deleted">Deleted</option>
                    <option value="Synced">Synced</option>
                    <option value="Exported">Exported</option>
                    <option value="Login">Login</option>
                </select>
                <select id="cho-logger-status-filter"
                        aria-label="Filter by archive status"
                        class="bg-white border border-slate-200 text-slate-800 text-xs sm:text-sm font-medium rounded-xl focus:ring-cho-blue-600 focus:border-cho-blue-600 px-3 py-2.5 cursor-pointer">
                    <option value="active" data-i18n="logger.activeLogs">Active Logs</option>
                    <option value="archived" data-i18n="logger.archivedOnly">Archived Only</option>
                    <option value="all" data-i18n="logger.allLogs">All Logs</option>
                </select>
            </div>
        </div>

        <!-- Open Auto-Scrollable Log List (10 default, auto-fetches 10 by 10 on scroll, no table/borders) -->
        <div id="cho-logger-scroll-container" class="relative overflow-y-auto max-h-[60dvh] sm:max-h-[70dvh] pr-1">
            <div id="cho-logger-feed-list" class="space-y-2.5"></div>
            <div id="cho-logger-scroll-sentinel" class="h-4"></div>
        </div>

        <!-- Minimal Status Line -->
        <div id="cho-logger-footer" class="flex items-center justify-between text-xs text-slate-400 pt-1">
            <span id="cho-logger-count-status" class="font-medium text-slate-500">Showing 0 logs</span>
        </div>
    </div>

</div>

<!-- RIGHT DRAWER: SUPERADMIN EDIT & ARCHIVE LOG ENTRY (#drawer-logger-edit) -->
<div id="drawer-logger-edit"
     data-cho-nip-drawer
     class="fixed top-0 right-0 z-50 h-dvh p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 overflow-y-auto transition-transform translate-x-full bg-white border-l border-slate-200 rounded-l-2xl w-full sm:w-[480px] max-w-full shadow-2xl flex flex-col justify-between"
     tabindex="-1"
     aria-labelledby="drawer-logger-edit-label"
     aria-hidden="true">

    <div id="logger-edit-drawer-body" class="space-y-4">
        <div id="logger-edit-drawer-header" class="flex items-center justify-between pb-3 border-b border-slate-200">
            <h5 id="drawer-logger-edit-label" class="inline-flex items-center gap-2 text-lg sm:text-xl font-bold text-slate-900">
                <span id="logger-edit-title-text" data-i18n="logger.editTitle">Edit Activity Log</span>
                <span id="logger-edit-id-badge" class="px-2 py-0.5 text-xs font-mono font-bold rounded-lg bg-slate-100 text-slate-700">LOG-0000</span>
            </h5>
            <button type="button"
                    id="logger-edit-close-btn"
                    data-cho-drawer-hide="drawer-logger-edit"
                    aria-controls="drawer-logger-edit"
                    class="text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-lg text-sm w-8 h-8 inline-flex items-center justify-center transition-colors cursor-pointer">
                <svg id="logger-edit-close-icon" class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                </svg>
                <span id="logger-edit-close-sr" class="sr-only">Close drawer</span>
            </button>
        </div>

        <form id="logger-edit-form" class="space-y-4">
            <div id="logger-edit-action-wrap">
                <label id="logger-edit-action-label" data-i18n="logger.actionType" for="logger-edit-action" class="block mb-1.5 text-sm font-semibold text-slate-700">Action Type</label>
                <select id="logger-edit-action"
                        class="bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3 py-2.5">
                    <option value="Edited">Edited</option>
                    <option value="Added">Added</option>
                    <option value="Archived">Archived</option>
                    <option value="Deleted">Deleted</option>
                    <option value="Synced">Synced</option>
                    <option value="Exported">Exported</option>
                    <option value="Login">Login</option>
                </select>
            </div>

            <div id="logger-edit-target-wrap">
                <label id="logger-edit-target-label" data-i18n="logger.targetLabel" for="logger-edit-target" class="block mb-1.5 text-sm font-semibold text-slate-700">Target / What Changed</label>
                <input type="text"
                       id="logger-edit-target"
                       required
                       class="bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3.5 py-2.5" />
            </div>

            <div id="logger-edit-where-wrap">
                <label id="logger-edit-where-label" data-i18n="logger.whereLabel" for="logger-edit-where" class="block mb-1.5 text-sm font-semibold text-slate-700">Where (Location / Module)</label>
                <input type="text"
                       id="logger-edit-where"
                       required
                       class="bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3.5 py-2.5" />
            </div>

            <div id="logger-edit-notes-wrap">
                <label id="logger-edit-notes-label" data-i18n="logger.notesLabel" for="logger-edit-notes" class="block mb-1.5 text-sm font-semibold text-slate-700">Audit Notes (Optional)</label>
                <textarea id="logger-edit-notes"
                          rows="3"
                          class="bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600 block w-full px-3.5 py-2.5"></textarea>
            </div>

            <div id="logger-edit-btn-row" class="flex flex-col sm:flex-row gap-2 pt-2">
                <button type="submit"
                        id="logger-edit-save-btn"
                        data-i18n="logger.saveChanges"
                        class="flex-1 inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold text-white bg-cho-blue-900 hover:bg-cho-blue-950 rounded-xl shadow-xs transition-colors duration-150 cho-pressable cursor-pointer">
                    Save Changes
                </button>
                <button type="button"
                        id="logger-edit-archive-btn"
                        data-i18n="logger.archiveLog"
                        class="inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold text-amber-800 bg-amber-100 hover:bg-amber-200 rounded-xl transition-colors duration-150 cho-pressable cursor-pointer">
                    Archive Log
                </button>
            </div>
        </form>
    </div>

    <div id="logger-edit-drawer-footer" data-i18n="logger.footer" class="border-t border-slate-200 pt-3 text-[11px] text-slate-400 text-center">
        City Health Office Marawi &bull; Superadmin Audit Control
    </div>
</div>

<?php
require BASE_PATH . '/frontend/layouts/footer.php';

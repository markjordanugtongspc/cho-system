/**
 * CHO MARAWI PORTAL - ACTIVITY LOGGER MODULE
 * Logs all user activities (Superadmin, Co-Admin / Semi-Admin, Encoders) with
 * userID, full name (omitted for Superadmin), action, target, location, full date, and local time.
 *
 * Architecture: Object-Oriented (OOP) with PARENT class (`BaseActivityLogger`)
 * and SUBCHILD class (`LoggerFeedController`).
 * All subchild functions contain strict START and END comments.
 */

import { Storage } from './storage.js';
import { Notifications } from './notifications.js';
import { initTooltips } from 'flowbite';

export const LOGGER_USERS = [
  { userId: 'SUPERADMIN', fullName: '', role: 'superadmin', roleLabel: 'Superadmin' },
  { userId: 'USER-002', fullName: 'Sittie Aisah B. Pangandaman', role: 'co_admin', roleLabel: 'Co-Admin' },
  { userId: 'USER-003', fullName: 'Norhainie D. Marohombsar', role: 'staff', roleLabel: 'NIP Encoder' },
  { userId: 'USER-004', fullName: 'Al-Amin L. Dipatuan', role: 'staff', roleLabel: 'TCL Encoder' },
  { userId: 'USER-005', fullName: 'Johaira R. Lucman', role: 'staff', roleLabel: 'Records Staff' }
];

// =============================================================================
// SAMPLE MOCK LOGS (24 entries across NIP Newborns, Population, Quarterly & Region)
// =============================================================================
export const MOCK_ACTIVITY_LOGS = [
  {
    id: 'LOG-1025',
    userId: 'SUPERADMIN',
    fullName: '',
    role: 'superadmin',
    action: 'Login',
    target: 'Successful login for username "admin"',
    where: 'Login Portal',
    module: 'Authentication',
    fullDate: 'December 17, 2026',
    localTime: '03:05:12 PM',
    timestampIso: '2026-12-17T15:05:12+08:00',
    notes: 'Authenticated session started.',
    archived: false
  },
  {
    id: 'LOG-1024',
    userId: 'SUPERADMIN',
    fullName: '',
    role: 'superadmin',
    action: 'Edited',
    target: 'CPAB Male (2 → 3) and Female (0 → 1)',
    where: 'NIP Quarterly (Bubong Lumbac)',
    module: 'NIP Quarterly',
    fullDate: 'December 17, 2026',
    localTime: '02:55:10 PM',
    timestampIso: '2026-12-17T14:55:10+08:00',
    notes: 'Verified Q1 TOP tally against January masterlist.',
    archived: false
  },
  {
    id: 'LOG-1023',
    userId: 'USER-002',
    fullName: 'Sittie Aisah B. Pangandaman',
    role: 'co_admin',
    action: 'Synced',
    target: 'Regional Fetch (All Ages & Under 1) — ALL BARANGAY',
    where: 'NIP Dashboard (#drawer-nip-load)',
    module: 'NIP Regional',
    fullDate: 'December 17, 2026',
    localTime: '02:41:22 PM',
    timestampIso: '2026-12-17T14:41:22+08:00',
    notes: 'Imported all 74 barangays.',
    archived: false
  },
  {
    id: 'LOG-1022',
    userId: 'USER-003',
    fullName: 'Norhainie D. Marohombsar',
    role: 'staff',
    action: 'Added',
    target: 'Bubong Lumbac (PSGC10: 1903617021, Male: 283, Female: 306, All Ages: 589, Q Target: 2, Annual Target: 9)',
    where: 'NIP Population (Local — All Ages)',
    module: 'NIP Population',
    fullDate: 'December 17, 2026',
    localTime: '02:28:40 PM',
    timestampIso: '2026-12-17T14:28:40+08:00',
    notes: 'Updated Under 1 targets.',
    archived: false
  },
  {
    id: 'LOG-1021',
    userId: 'USER-004',
    fullName: 'Al-Amin L. Dipatuan',
    role: 'staff',
    action: 'Added',
    target: 'Child: Al-Amin M. Macaraya | Brgy: Bubong Lumbac | Sex: Male | DOB: 2026-08-14 | BCG: INJECTED',
    where: 'NIP Newborns (TCL 0–12 Months)',
    module: 'NIP Newborns',
    fullDate: 'December 17, 2026',
    localTime: '02:10:15 PM',
    timestampIso: '2026-12-17T14:10:15+08:00',
    notes: 'Synced from IndexedDB.',
    archived: false
  },
  {
    id: 'LOG-1020',
    userId: 'SUPERADMIN',
    fullName: '',
    role: 'superadmin',
    action: 'Synced',
    target: 'Replaced Population Workbook (Year: 2026, File: MARAWI_POP_2026.xlsx, 74 rows)',
    where: 'NIP Dashboard (#drawer-nip-generate)',
    module: 'NIP Population',
    fullDate: 'December 17, 2026',
    localTime: '01:48:03 PM',
    timestampIso: '2026-12-17T13:48:03+08:00',
    notes: 'Workbook replace & diff confirmed.',
    archived: false
  },
  {
    id: 'LOG-1019',
    userId: 'USER-005',
    fullName: 'Johaira R. Lucman',
    role: 'staff',
    action: 'Synced',
    target: 'Regional Fetch (Under 1 Only) — ALL except for 4 barangays',
    where: 'NIP Regional (#drawer-nip-load)',
    module: 'NIP Regional',
    fullDate: 'December 17, 2026',
    localTime: '01:19:44 PM',
    timestampIso: '2026-12-17T13:19:44+08:00',
    tooltipText: 'Excluded: Bacolod Chico Proper, Banga, Buadi Itowa, Bubong Lumbac',
    notes: 'Partial regional fetch.',
    archived: false
  },
  {
    id: 'LOG-1018',
    userId: 'USER-003',
    fullName: 'Norhainie D. Marohombsar',
    role: 'staff',
    action: 'Login',
    target: 'Attempted login with incorrect password for username "admin"',
    where: 'Login Portal',
    module: 'Authentication',
    fullDate: 'December 17, 2026',
    localTime: '12:35:21 PM',
    timestampIso: '2026-12-17T12:35:21+08:00',
    notes: 'Failed password check.',
    archived: false
  },
  {
    id: 'LOG-1017',
    userId: 'USER-002',
    fullName: 'Sittie Aisah B. Pangandaman',
    role: 'co_admin',
    action: 'Synced',
    target: 'Regional vs Local Population (74 Barangays)',
    where: 'NIP Regional (Marawi City)',
    module: 'NIP Regional',
    fullDate: 'December 17, 2026',
    localTime: '11:42:09 AM',
    timestampIso: '2026-12-17T11:42:09+08:00',
    notes: 'Verified regional sync.',
    archived: false
  },
  {
    id: 'LOG-1016',
    userId: 'USER-004',
    fullName: 'Al-Amin L. Dipatuan',
    role: 'staff',
    action: 'Edited',
    target: 'Hepa-B Birth Dose Date and Child Weight',
    where: 'NIP Newborns (Mipaga)',
    module: 'NIP Newborns',
    fullDate: 'December 17, 2026',
    localTime: '10:50:19 AM',
    timestampIso: '2026-12-17T10:50:19+08:00',
    notes: 'Corrected birth dose date.',
    archived: false
  },
  {
    id: 'LOG-1015',
    userId: 'SUPERADMIN',
    fullName: '',
    role: 'superadmin',
    action: 'Archived',
    target: 'Duplicate Census Row (PSGC10 1903617099)',
    where: 'NIP Population (Local)',
    module: 'NIP Population',
    fullDate: 'December 17, 2026',
    localTime: '09:30:55 AM',
    timestampIso: '2026-12-17T09:30:55+08:00',
    notes: 'Archived duplicate entry.',
    archived: true
  },
  {
    id: 'LOG-1014',
    userId: 'USER-005',
    fullName: 'Johaira R. Lucman',
    role: 'staff',
    action: 'Exported',
    target: 'FHSIS M1 Summary (Q1)',
    where: 'NIP Quarterly (All Catchments)',
    module: 'NIP Quarterly',
    fullDate: 'December 16, 2026',
    localTime: '04:40:08 PM',
    timestampIso: '2026-12-16T16:40:08+08:00',
    notes: 'Prepared report for CHO meeting.',
    archived: false
  },
  {
    id: 'LOG-1013',
    userId: 'USER-003',
    fullName: 'Norhainie D. Marohombsar',
    role: 'staff',
    action: 'Edited',
    target: 'DPT1 Male (9 → 11) and DPT3 Female (7 → 8)',
    where: 'NIP Quarterly (Rorogagus Proper)',
    module: 'NIP Quarterly',
    fullDate: 'December 16, 2026',
    localTime: '03:14:30 PM',
    timestampIso: '2026-12-16T15:14:30+08:00',
    notes: 'Encoded January catch-up tallies.',
    archived: false
  },
  {
    id: 'LOG-1012',
    userId: 'USER-002',
    fullName: 'Sittie Aisah B. Pangandaman',
    role: 'co_admin',
    action: 'Synced',
    target: 'Regional Under-1 Population Reference',
    where: 'NIP Regional (Marawi City)',
    module: 'NIP Regional',
    fullDate: 'December 16, 2026',
    localTime: '02:05:11 PM',
    timestampIso: '2026-12-16T14:05:11+08:00',
    notes: 'Compared regional vs local targets.',
    archived: false
  },
  {
    id: 'LOG-1011',
    userId: 'USER-004',
    fullName: 'Al-Amin L. Dipatuan',
    role: 'staff',
    action: 'Added',
    target: '3 Infant Entries via CSV Import',
    where: 'NIP Newborns (Malimono)',
    module: 'NIP Newborns',
    fullDate: 'December 16, 2026',
    localTime: '11:20:00 AM',
    timestampIso: '2026-12-16T11:20:00+08:00',
    notes: 'Batch import from BHS Malimono.',
    archived: false
  },
  {
    id: 'LOG-1010',
    userId: 'USER-005',
    fullName: 'Johaira R. Lucman',
    role: 'staff',
    action: 'Edited',
    target: 'FIC Male (4 → 5) and FIC Female (3 → 5)',
    where: 'NIP Quarterly (Dulay Proper)',
    module: 'NIP Quarterly',
    fullDate: 'December 16, 2026',
    localTime: '10:02:49 AM',
    timestampIso: '2026-12-16T10:02:49+08:00',
    notes: 'Recalculated FIC coverage.',
    archived: false
  },
  {
    id: 'LOG-1009',
    userId: 'SUPERADMIN',
    fullName: '',
    role: 'superadmin',
    action: 'Edited',
    target: 'Annual Target (35 → 36) and Q Target (9 → 9)',
    where: 'NIP Population (Buadi Parba)',
    module: 'NIP Population',
    fullDate: 'December 15, 2026',
    localTime: '04:51:15 PM',
    timestampIso: '2026-12-15T16:51:15+08:00',
    notes: 'Aligned target with 2026 semi-annual sheet.',
    archived: false
  },
  {
    id: 'LOG-1008',
    userId: 'USER-003',
    fullName: 'Norhainie D. Marohombsar',
    role: 'staff',
    action: 'Added',
    target: 'January Monthly Tally (18 Antigens)',
    where: 'NIP Quarterly (Tampilong)',
    module: 'NIP Quarterly',
    fullDate: 'December 15, 2026',
    localTime: '03:17:42 PM',
    timestampIso: '2026-12-15T15:17:42+08:00',
    notes: 'Initial Q1 encoding.',
    archived: false
  },
  {
    id: 'LOG-1007',
    userId: 'USER-002',
    fullName: 'Sittie Aisah B. Pangandaman',
    role: 'co_admin',
    action: 'Exported',
    target: 'High–Low Barangay Ranking (Q1)',
    where: 'NIP Quarterly (H-L Tab)',
    module: 'NIP Quarterly',
    fullDate: 'December 15, 2026',
    localTime: '02:09:33 PM',
    timestampIso: '2026-12-15T14:09:33+08:00',
    notes: 'Flagged low-coverage barangays.',
    archived: false
  },
  {
    id: 'LOG-1006',
    userId: 'USER-005',
    fullName: 'Johaira R. Lucman',
    role: 'staff',
    action: 'Edited',
    target: 'IPV1 Male (6 → 8) and IPV2 Female (5 → 6)',
    where: 'NIP Quarterly (Panggao Saduc)',
    module: 'NIP Quarterly',
    fullDate: 'December 15, 2026',
    localTime: '11:44:10 AM',
    timestampIso: '2026-12-15T11:44:10+08:00',
    notes: 'Updated after outreach immunization.',
    archived: false
  },
  {
    id: 'LOG-1005',
    userId: 'USER-004',
    fullName: 'Al-Amin L. Dipatuan',
    role: 'staff',
    action: 'Deleted',
    target: 'Test Draft Newborn #992',
    where: 'NIP Newborns (TCL 0–12 Months)',
    module: 'NIP Newborns',
    fullDate: 'December 15, 2026',
    localTime: '10:30:27 AM',
    timestampIso: '2026-12-15T10:30:27+08:00',
    notes: 'Removed test entry.',
    archived: true
  },
  {
    id: 'LOG-1004',
    userId: 'SUPERADMIN',
    fullName: '',
    role: 'superadmin',
    action: 'Synced',
    target: 'Regional Barangay Masterlist (96 Barangays)',
    where: 'NIP Regional (Marawi City)',
    module: 'NIP Regional',
    fullDate: 'December 15, 2026',
    localTime: '09:15:54 AM',
    timestampIso: '2026-12-15T09:15:54+08:00',
    notes: 'Auto-flushed after reconnect.',
    archived: false
  },
  {
    id: 'LOG-1003',
    userId: 'USER-003',
    fullName: 'Norhainie D. Marohombsar',
    role: 'staff',
    action: 'Edited',
    target: 'PCV1 Male (3 → 4) and PCV3 Female (2 → 3)',
    where: 'NIP Quarterly (Saduc Proper)',
    module: 'NIP Quarterly',
    fullDate: 'December 14, 2026',
    localTime: '04:05:19 PM',
    timestampIso: '2026-12-14T16:05:19+08:00',
    notes: 'Monthly verification pass.',
    archived: false
  },
  {
    id: 'LOG-1002',
    userId: 'USER-004',
    fullName: 'Al-Amin L. Dipatuan',
    role: 'staff',
    action: 'Added',
    target: 'OPV1 & DPT1 Immunization Dates',
    where: 'NIP Newborns (Cabasaran)',
    module: 'NIP Newborns',
    fullDate: 'December 14, 2026',
    localTime: '01:20:44 PM',
    timestampIso: '2026-12-14T13:20:44+08:00',
    notes: 'Updated infant TCL record.',
    archived: false
  },
  {
    id: 'LOG-1001',
    userId: 'SUPERADMIN',
    fullName: '',
    role: 'superadmin',
    action: 'Added',
    target: '2026 Barangay Population Baseline',
    where: 'NIP Population (Local)',
    module: 'NIP Population',
    fullDate: 'December 14, 2026',
    localTime: '08:00:00 AM',
    timestampIso: '2026-12-14T08:00:00+08:00',
    notes: 'Initialized 2026 baseline.',
    archived: false
  }
];

// =============================================================================
// PARENT CLASS: BaseActivityLogger
// Manages Storage.activityLogs persistence, actor resolution, and log mutations
// =============================================================================
export class BaseActivityLogger {
  constructor() {
    this.logs = [];
    this.roleMode = 'superadmin';
  }

  // START - loadLogs: Loads activity logs from Storage.activityLogs or seeds from MOCK_ACTIVITY_LOGS
  loadLogs() {
    let cached = Storage.activityLogs?.get?.();
    if (!Array.isArray(cached) || cached.length === 0) {
      cached = structuredClone(MOCK_ACTIVITY_LOGS);
      Storage.activityLogs?.save?.(cached);
    }
    this.logs = cached;
    this.roleMode = Storage.activityLogs?.getRoleMode?.() || 'superadmin';
    return this.logs;
  }
  // END - loadLogs

  // START - persistLogs: Saves current log entries to Storage.activityLogs
  persistLogs() {
    Storage.activityLogs?.save?.(this.logs);
    this.syncSidebarBadge();
  }
  // END - persistLogs

  // START - syncSidebarBadge: Updates desktop & mobile logger badges and notification dot with active (non-archived) log count
  syncSidebarBadge() {
    const activeCount = this.logs.filter((l) => !l.archived).length;
    const badge = document.getElementById('cho-sidebar-logger-badge');
    if (badge) badge.textContent = String(activeCount);
    const mobileBadge = document.getElementById('cho-mobile-logger-badge');
    if (mobileBadge) mobileBadge.textContent = String(activeCount);
    const mobileNotifCount = document.getElementById('cho-mobile-notif-logger-count');
    if (mobileNotifCount) mobileNotifCount.textContent = String(activeCount);
    const mobileDot = document.getElementById('cho-mobile-notif-dot');
    if (mobileDot) mobileDot.classList.toggle('hidden', activeCount <= 0);
  }
  // END - syncSidebarBadge

  // START - getCurrentActor: Resolves current user's userId, fullName (empty for Superadmin), and role
  getCurrentActor() {
    const creds = Storage.credentials?.load?.();
    const username = String(creds?.username || 'admin').trim().toLowerCase();
    if (username === 'admin' || this.roleMode === 'superadmin') {
      return LOGGER_USERS[0];
    }
    const matched = LOGGER_USERS.find((u) => u.userId.toLowerCase() === username || u.fullName.toLowerCase().includes(username));
    return matched || { userId: username.toUpperCase(), fullName: username, role: 'staff', roleLabel: 'Staff' };
  }
  // END - getCurrentActor

  // START - isSuperadmin: Returns true only when active role is superadmin (can Edit & Archive)
  isSuperadmin() {
    return this.roleMode === 'superadmin';
  }
  // END - isSuperadmin

  // START - formatTimestamp: Formats a Date into fullDate and localTime strings
  formatTimestamp(date = new Date()) {
    const fullDate = date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    const localTime = date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
    return { fullDate, localTime, timestampIso: date.toISOString() };
  }
  // END - formatTimestamp

  // START - formatHighlightedLogHtml: Builds log sentence with broken-line highlight underlines
  formatHighlightedLogHtml(entry) {
    const isSuper = entry.role === 'superadmin' || !entry.fullName;
    const actorLabel = isSuper ? 'SUPERADMIN' : entry.fullName;
    const actionWord = entry.action || 'Updated';
    const targetText = entry.target || 'record';
    const whereText = entry.where || entry.module || 'CHO Portal';
    const dateTimeText = `${entry.fullDate} at ${entry.localTime}`;

    const actionColorMap = {
      edited: 'text-sky-700 decoration-sky-500',
      added: 'text-emerald-700 decoration-emerald-500',
      archived: 'text-amber-700 decoration-amber-500',
      deleted: 'text-rose-700 decoration-rose-500',
      synced: 'text-indigo-700 decoration-indigo-500',
      exported: 'text-teal-700 decoration-teal-500',
      login: 'text-violet-700 decoration-violet-500'
    };
    const actionCls = actionColorMap[String(actionWord).toLowerCase()] || 'text-slate-800 decoration-slate-400';

    const tooltipHtml = entry.tooltipText
      ? `
        <span id="cho-logger-brgy-tip-trigger-${this.escapeHtml(entry.id)}"
              data-tooltip-target="cho-logger-brgy-tip-${this.escapeHtml(entry.id)}"
              data-tooltip-placement="top"
              class="inline-flex items-center px-1.5 py-0.5 text-[11px] font-semibold text-cho-blue-800 bg-sky-50 border border-sky-200 rounded-md cursor-help ms-1">
          View list
        </span>
        <div id="cho-logger-brgy-tip-${this.escapeHtml(entry.id)}"
             role="tooltip"
             class="absolute z-50 invisible inline-block px-3 py-2 text-xs font-medium text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-lg opacity-0 tooltip max-w-xs whitespace-normal break-words">
          ${this.escapeHtml(entry.tooltipText)}
          <div class="tooltip-arrow" data-popper-arrow></div>
        </div>
      `
      : '';

    return `
      <span class="font-bold text-cho-blue-900 underline decoration-dashed decoration-2 decoration-cho-blue-500 underline-offset-4">${this.escapeHtml(actorLabel)}</span>
      <span class="text-slate-500"> just </span>
      <span class="font-bold underline decoration-dashed decoration-2 underline-offset-4 ${actionCls}">${this.escapeHtml(actionWord)}</span>
      <span class="text-slate-700"> the ${this.escapeHtml(targetText)}${tooltipHtml} </span>
      <span class="text-slate-500">at </span>
      <span class="font-semibold text-teal-800 underline decoration-dashed decoration-2 decoration-teal-500 underline-offset-4">${this.escapeHtml(whereText)}</span>
      <span class="text-slate-500"> on </span>
      <span class="font-mono text-xs sm:text-sm font-semibold text-slate-700 underline decoration-dotted decoration-2 decoration-slate-400 underline-offset-4">${this.escapeHtml(dateTimeText)}</span>
    `;
  }
  // END - formatHighlightedLogHtml

  // START - recordActivity: Appends a new activity log entry for the current (or specified) user
  recordActivity({ userId, fullName, role, action, target, where, module, notes = '', tooltipText = '' }) {
    if (!this.logs.length) this.loadLogs();
    const actor = this.getCurrentActor();
    const { fullDate, localTime, timestampIso } = this.formatTimestamp(new Date());
    const nextNum = 1001 + this.logs.length;
    const resolvedRole = role || actor.role;
    const entry = {
      id: `LOG-${nextNum}`,
      userId: userId || actor.userId,
      fullName: resolvedRole === 'superadmin' ? '' : (fullName ?? actor.fullName),
      role: resolvedRole,
      action: action || 'Edited',
      target: target || 'Portal Record',
      where: where || 'CHO Marawi Portal',
      module: module || 'System',
      fullDate,
      localTime,
      timestampIso,
      tooltipText,
      notes,
      archived: false
    };
    this.logs.unshift(entry);
    this.persistLogs();
    return entry;
  }
  // END - recordActivity

  // START - updateLog: Edits an existing log entry (Superadmin only)
  updateLog(logId, updates) {
    if (!this.isSuperadmin()) return null;
    const idx = this.logs.findIndex((l) => l.id === logId);
    if (idx === -1) return null;
    this.logs[idx] = {
      ...this.logs[idx],
      ...updates,
      editedAt: new Date().toISOString()
    };
    this.persistLogs();
    return this.logs[idx];
  }
  // END - updateLog

  // START - toggleArchive: Archives or restores a log entry (Superadmin only)
  toggleArchive(logId) {
    if (!this.isSuperadmin()) return null;
    const idx = this.logs.findIndex((l) => l.id === logId);
    if (idx === -1) return null;
    this.logs[idx].archived = !this.logs[idx].archived;
    this.persistLogs();
    return this.logs[idx];
  }
  // END - toggleArchive

  // START - escapeHtml: Sanitizes text before rendering HTML
  escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  // END - escapeHtml
}

// =============================================================================
// SUBCHILD CLASS: LoggerFeedController
// Manages Search, Filters, Role-Based Controls, and 10-by-10 Auto-Scroll Feed
// =============================================================================
export class LoggerFeedController extends BaseActivityLogger {
  constructor() {
    super();
    this.feedEl = null;
    this.scrollContainer = null;
    this.sentinelEl = null;
    this.observer = null;
    this.filteredLogs = [];
    this.renderedCount = 0;
    this.lastGroupLabel = null;
    this.batchSize = 10; // Default 10 logs, then auto-fetch 10 by 10 on scroll
    this.searchQuery = '';
    this.userFilter = 'ALL';
    this.actionFilter = 'ALL';
    this.statusFilter = 'active';
  }

  // START - init: Initializes the Logger feed page if #cho-logger-feed-list exists
  init() {
    this.loadLogs();
    this.syncSidebarBadge();

    this.feedEl = document.getElementById('cho-logger-feed-list');
    this.scrollContainer = document.getElementById('cho-logger-scroll-container');
    this.sentinelEl = document.getElementById('cho-logger-scroll-sentinel');
    if (!this.feedEl) return;

    this.populateUserFilter();
    this.bindControls();
    this.bindInfiniteScroll();
    this.refresh();
  }
  // END - init

  // START - populateUserFilter: Populates the User / Role dropdown filter
  populateUserFilter() {
    const sel = document.getElementById('cho-logger-user-filter');
    if (!sel) return;
    sel.innerHTML = [
      `<option value="ALL">All Users &amp; Roles</option>`,
      `<option value="ROLE:superadmin">SUPERADMIN</option>`,
      `<option value="ROLE:co_admin">Role: Co-Admin (View Only)</option>`,
      `<option value="ROLE:staff">Role: Staff / Encoders</option>`,
      ...LOGGER_USERS.filter((u) => u.fullName).map(
        (u) => `<option value="${this.escapeHtml(u.userId)}">${this.escapeHtml(u.fullName)}</option>`
      )
    ].join('');
  }
  // END - populateUserFilter

  // START - bindControls: Attaches search, filter, and Superadmin card action listeners
  bindControls() {
    const searchInput = document.getElementById('cho-logger-search');
    const searchClear = document.getElementById('cho-logger-search-clear');
    const userSel = document.getElementById('cho-logger-user-filter');
    const actionSel = document.getElementById('cho-logger-action-filter');
    const statusSel = document.getElementById('cho-logger-status-filter');

    searchInput?.addEventListener('input', () => {
      this.searchQuery = searchInput.value.trim().toLowerCase();
      searchClear?.classList.toggle('hidden', this.searchQuery === '');
      this.applyFilters();
    });

    searchClear?.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      this.searchQuery = '';
      searchClear.classList.add('hidden');
      this.applyFilters();
      searchInput?.focus();
    });

    userSel?.addEventListener('change', () => {
      this.userFilter = userSel.value || 'ALL';
      this.applyFilters();
    });

    actionSel?.addEventListener('change', () => {
      this.actionFilter = actionSel.value || 'ALL';
      this.applyFilters();
    });

    statusSel?.addEventListener('change', () => {
      this.statusFilter = statusSel.value || 'active';
      this.applyFilters();
    });

    // Delegated Edit & Archive actions (Superadmin only)
    this.feedEl.addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-logger-edit]');
      if (editBtn) {
        if (!this.isSuperadmin()) {
          Notifications.warning?.('Co-Admin access is view-only.');
          return;
        }
        window.CHO?.Drawers?.loggerEdit?.openForLog?.(editBtn.dataset.loggerEdit);
        return;
      }

      const archiveBtn = e.target.closest('[data-logger-archive]');
      if (archiveBtn) {
        if (!this.isSuperadmin()) {
          Notifications.warning?.('Co-Admin access is view-only.');
          return;
        }
        const updated = this.toggleArchive(archiveBtn.dataset.loggerArchive);
        if (updated) {
          Notifications.success?.(
            updated.archived ? `Archived ${updated.id}.` : `Restored ${updated.id} to Active Logs.`
          );
          this.refresh();
        }
      }
    });
  }
  // END - bindControls

  // START - bindInfiniteScroll: Uses IntersectionObserver to auto-fetch next 10 logs on scroll
  bindInfiniteScroll() {
    if (!this.sentinelEl || !this.scrollContainer) return;
    if (this.observer) this.observer.disconnect();

    this.observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.some((entry) => entry.isIntersecting);
        if (hit && this.renderedCount < this.filteredLogs.length) {
          this.renderNextBatch();
        }
      },
      { root: this.scrollContainer, rootMargin: '120px', threshold: 0.05 }
    );
    this.observer.observe(this.sentinelEl);
  }
  // END - bindInfiniteScroll

  // START - refresh: Re-applies filters and re-renders the open feed
  refresh() {
    this.applyFilters();
  }
  // END - refresh

  // START - applyFilters: Filters logs by search, user/role, action, and archive status
  applyFilters() {
    this.filteredLogs = this.logs.filter((entry) => {
      if (this.statusFilter === 'active' && entry.archived) return false;
      if (this.statusFilter === 'archived' && !entry.archived) return false;

      if (this.userFilter !== 'ALL') {
        if (this.userFilter.startsWith('ROLE:')) {
          const targetRole = this.userFilter.replace('ROLE:', '');
          if (entry.role !== targetRole) return false;
        } else if (entry.userId !== this.userFilter) {
          return false;
        }
      }

      if (this.actionFilter !== 'ALL' && entry.action.toLowerCase() !== this.actionFilter.toLowerCase()) {
        return false;
      }

      if (this.searchQuery) {
        const haystack = [
          entry.id,
          entry.userId,
          entry.fullName,
          entry.role,
          entry.action,
          entry.target,
          entry.where,
          entry.module,
          entry.fullDate,
          entry.localTime,
          entry.notes
        ].join(' ').toLowerCase();
        if (!haystack.includes(this.searchQuery)) return false;
      }

      return true;
    });

    this.renderedCount = 0;
    this.lastGroupLabel = null;
    this.feedEl.innerHTML = '';
    if (this.scrollContainer) this.scrollContainer.scrollTop = 0;

    if (this.filteredLogs.length === 0) {
      this.feedEl.innerHTML = `
        <div id="cho-logger-empty-state" class="py-12 text-center text-sm text-slate-400 font-medium">
          No matching activity logs found.
        </div>
      `;
      this.updateCountStatus();
      return;
    }

    this.renderNextBatch();
  }
  // END - applyFilters

  // START - getDateGroupLabel: Returns 'Today', 'Yesterday', or fullDate for timeline section dividers
  getDateGroupLabel(entry) {
    const now = new Date();
    const todayStr = this.formatTimestamp(now).fullDate;
    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    const yesterdayStr = this.formatTimestamp(yesterday).fullDate;

    if (entry.fullDate === todayStr) return 'Today';
    if (entry.fullDate === yesterdayStr) return 'Yesterday';
    return entry.fullDate || 'Earlier';
  }
  // END - getDateGroupLabel

  // START - getRelativeTimeLabel: Formats relative time for Today/Yesterday or full date+time for older logs
  getRelativeTimeLabel(entry, groupLabel) {
    if (entry.timestampIso) {
      const diffMs = Date.now() - new Date(entry.timestampIso).getTime();
      if (diffMs >= 0 && diffMs < 60 * 60 * 1000 && groupLabel === 'Today') {
        const mins = Math.max(1, Math.floor(diffMs / 60000));
        return `${mins} Minute${mins === 1 ? '' : 's'} Ago`;
      }
      if (diffMs >= 0 && diffMs < 24 * 60 * 60 * 1000 && groupLabel === 'Today') {
        const hrs = Math.max(1, Math.floor(diffMs / 3600000));
        return `${hrs} Hour${hrs === 1 ? '' : 's'} Ago`;
      }
    }
    if (groupLabel === 'Yesterday') {
      return `Yesterday at ${entry.localTime}`;
    }
    return `${entry.fullDate} at ${entry.localTime}`;
  }
  // END - getRelativeTimeLabel

  // START - getIconBadgeHtml: Renders circular action icon + bottom-right role indicator dot
  getIconBadgeHtml(entry) {
    const key = String(entry.action || '').toLowerCase();
    const palette = {
      added: { bg: 'bg-emerald-500', ring: 'border-emerald-500 text-emerald-500', path: 'M12 4v16m8-8H4' },
      edited: { bg: 'bg-blue-600', ring: 'border-blue-600 text-blue-600', path: 'M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z' },
      archived: { bg: 'bg-orange-500', ring: 'border-orange-500 text-orange-500', path: 'M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4' },
      deleted: { bg: 'bg-rose-500', ring: 'border-rose-500 text-rose-500', path: 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16' },
      synced: { bg: 'bg-indigo-500', ring: 'border-indigo-500 text-indigo-500', path: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' },
      exported: { bg: 'bg-amber-400', ring: 'border-amber-400 text-amber-500', path: 'M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
      login: { bg: 'bg-violet-600', ring: 'border-violet-600 text-violet-600', path: 'M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1' }
    };
    const cfg = palette[key] || palette.edited;
    const roleDotColor = entry.role === 'superadmin'
      ? 'bg-cho-blue-900'
      : (entry.role === 'co_admin' ? 'bg-amber-500' : 'bg-emerald-600');
    const roleLetter = entry.role === 'superadmin' ? 'S' : (entry.role === 'co_admin' ? 'C' : 'U');

    return {
      iconHtml: `
        <div class="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full ${cfg.bg} text-white flex items-center justify-center shrink-0 shadow-xs">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${cfg.path}"/>
          </svg>
          <span class="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full ${roleDotColor} text-white text-[9px] font-black flex items-center justify-center ring-2 ring-white">${roleLetter}</span>
        </div>
      `,
      ringClass: cfg.ring
    };
  }
  // END - getIconBadgeHtml

  // START - renderNextBatch: Appends the next 10 grouped timeline items to #cho-logger-feed-list
  renderNextBatch() {
    if (this.renderedCount >= this.filteredLogs.length) return;

    const slice = this.filteredLogs.slice(this.renderedCount, this.renderedCount + this.batchSize);
    const canManage = this.isSuperadmin();

    const html = slice.map((entry, idx) => {
      const globalIdx = this.renderedCount + idx;
      const groupLabel = this.getDateGroupLabel(entry);
      const timeLabel = this.getRelativeTimeLabel(entry, groupLabel);
      const sentenceHtml = this.formatHighlightedLogHtml(entry);
      const { iconHtml, ringClass } = this.getIconBadgeHtml(entry);
      const isHighlightedCard = globalIdx < 3 && groupLabel === 'Today';

      let dividerHtml = '';
      if (groupLabel !== this.lastGroupLabel) {
        this.lastGroupLabel = groupLabel;
        dividerHtml = `
          <div id="cho-logger-group-${this.escapeHtml(groupLabel.replace(/\s+/g, '-').toLowerCase())}-${globalIdx}"
               class="flex items-center gap-4 py-2 my-1">
            <div class="h-px flex-1 bg-slate-200/80"></div>
            <span class="text-xs sm:text-sm font-semibold text-slate-600 whitespace-nowrap">${this.escapeHtml(groupLabel)}</span>
            <div class="h-px flex-1 bg-slate-200/80"></div>
          </div>
        `;
      }

      const actionsHtml = canManage
        ? `
          <div id="cho-logger-card-actions-${entry.id}" class="flex items-center gap-1 shrink-0">
            <button type="button"
                    id="cho-logger-edit-btn-${entry.id}"
                    data-logger-edit="${this.escapeHtml(entry.id)}"
                    title="Edit log"
                    aria-label="Edit ${this.escapeHtml(entry.id)}"
                    class="p-1.5 text-slate-400 hover:text-cho-blue-900 hover:bg-sky-50 rounded-lg transition-colors cursor-pointer">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
              </svg>
            </button>
            <button type="button"
                    id="cho-logger-archive-btn-${entry.id}"
                    data-logger-archive="${this.escapeHtml(entry.id)}"
                    title="${entry.archived ? 'Restore log' : 'Archive log'}"
                    aria-label="${entry.archived ? 'Restore' : 'Archive'} ${this.escapeHtml(entry.id)}"
                    class="p-1.5 text-slate-400 ${entry.archived ? 'hover:text-emerald-700 hover:bg-emerald-50' : 'hover:text-amber-700 hover:bg-amber-50'} rounded-lg transition-colors cursor-pointer">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/>
              </svg>
            </button>
          </div>
        `
        : '';

      const ringDotHtml = isHighlightedCard
        ? `<span class="inline-flex items-center justify-center w-4 h-4 rounded-full border-2 ${ringClass} shrink-0"><span class="w-1.5 h-1.5 rounded-full bg-current"></span></span>`
        : '';

      return `
        ${dividerHtml}
        <div id="cho-logger-card-${entry.id}"
             data-logger-id="${this.escapeHtml(entry.id)}"
             class="px-3.5 sm:px-5 py-3.5 rounded-2xl transition-colors flex items-start sm:items-center justify-between gap-3 ${isHighlightedCard ? 'bg-slate-50/95 hover:bg-slate-100/80' : 'bg-transparent hover:bg-slate-50/70'} ${entry.archived ? 'opacity-65' : ''}">
          <div class="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
            ${iconHtml}
            <div id="cho-logger-card-body-${entry.id}" class="min-w-0 flex-1 space-y-0.5">
              <div id="cho-logger-card-meta-${entry.id}" class="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                <span class="font-semibold text-slate-800">${this.escapeHtml(entry.module)} ${this.escapeHtml(entry.action)}</span>
                <span class="text-slate-400">&bull;</span>
                <span class="text-slate-500">${this.escapeHtml(timeLabel)}</span>
                ${entry.archived ? '<span class="ms-1 px-1.5 py-0.5 text-[10px] font-bold uppercase rounded bg-amber-100 text-amber-800">Archived</span>' : ''}
              </div>
              <div id="cho-logger-card-sentence-${entry.id}" class="text-[13px] sm:text-sm leading-relaxed text-slate-700 break-words">
                ${sentenceHtml}
              </div>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0 pt-1 sm:pt-0">
            ${ringDotHtml}
            ${actionsHtml}
          </div>
        </div>
      `;
    }).join('');

    this.feedEl.insertAdjacentHTML('beforeend', html);
    this.renderedCount += slice.length;
    this.updateCountStatus();
    initTooltips();
  }
  // END - renderNextBatch

  // START - updateCountStatus: Updates the footer counter showing rendered vs total filtered logs
  updateCountStatus() {
    const statusEl = document.getElementById('cho-logger-count-status');
    if (!statusEl) return;
    statusEl.textContent = `Showing ${this.renderedCount} of ${this.filteredLogs.length} logs`;
  }
  // END - updateCountStatus
}

// =============================================================================
// ORCHESTRATOR: ActivityLogger
// =============================================================================
export const ActivityLogger = {
  feed: new LoggerFeedController(),

  init() {
    this.feed.init();
  },

  log(payload) {
    return this.feed.recordActivity(payload);
  },

  refresh() {
    this.feed.refresh();
  }
};

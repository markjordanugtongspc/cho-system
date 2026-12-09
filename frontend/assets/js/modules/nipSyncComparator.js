/**
 * CHO MARAWI PORTAL - NIP EXCEL VS MYSQL SYNC COMPARATOR
 * Compares uploaded Excel workbooks against the active MySQL/Mock database state
 * and orchestrates the Flowbite Confirmation Modal (#modal-nip-sync-compare).
 *
 * Architecture: Object-Oriented (OOP) with a PARENT base class (`BaseSyncComparator`)
 * and specialized SUBCHILD class (`NipExcelMysqlSyncModal`).
 * All subchild functions contain strict START and END comments.
 */

import { Api } from './api.js';
import { Storage } from './storage.js';
import { Notifications } from './notifications.js';
import { MOCK_NIP_DASHBOARD, MOCK_NIP_POPULATION } from './nipMockData.js';

// =============================================================================
// PARENT CLASS: BaseSyncComparator
// Provides shared workbook parsing, timestamp comparison, and date formatting
// =============================================================================
export class BaseSyncComparator {
  constructor(modalId) {
    this.modalId = modalId;
    this.modalEl = null;
  }

  // START - formatDateLabel: Formats ISO strings or epoch timestamps into readable local dates
  formatDateLabel(isoOrMs) {
    if (!isoOrMs) return 'Unknown';
    const d = new Date(isoOrMs);
    if (Number.isNaN(d.getTime())) return 'Unknown';
    return d.toLocaleString('en-PH', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
  // END - formatDateLabel

  // START - compareTimestamps: Determines whether uploaded Excel or Database is more recent
  compareTimestamps(excelDateMs, dbDateMs) {
    const eMs = Number(excelDateMs || 0);
    const dMs = Number(dbDateMs || 0);
    // If Excel modified time is strictly newer than DB updatedAt, Excel is newer; otherwise DB is newer/up-to-date
    return eMs > dMs ? 'excel_newer' : 'db_newer';
  }
  // END - compareTimestamps

  // START - extractWorkbookStats: Parses ExcelJS workbook into dashboard + population payloads without mutating Storage
  async extractWorkbookStats(file, popResolver) {
    const { default: ExcelJS } = await import('exceljs');
    const buffer = await file.arrayBuffer();
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load(buffer);

    const getNum = (val) => {
      const raw = typeof val === 'object' && val !== null ? (val.result ?? 0) : val;
      const num = Number(raw || 0);
      return Number.isNaN(num) ? 0 : num;
    };

    const getText = (val, fallback = '') => {
      if (val === null || val === undefined) return fallback;
      const raw = typeof val === 'object' ? (val.result ?? val.text ?? '') : val;
      const str = String(raw).trim();
      return str !== '' ? str : fallback;
    };

    const dashSheet = wb.getWorksheet('DASHBOARD');
    const annualSheet = wb.getWorksheet('ANNUAL');
    const hlSheet = wb.getWorksheet('H-L');
    const { sheet: popSheet, name: popSheetName } = popResolver.resolve(wb);

    // 1. Total Population
    const popC4 = popSheet ? Math.round(getNum(popSheet.getCell('C4').value)) : 0;
    const dashB8 = dashSheet ? Math.round(getNum(dashSheet.getCell('B8').value)) : 0;
    const annualF5 = annualSheet ? Math.round(getNum(annualSheet.getCell('F5').value)) : 0;
    const barangayVal = popC4 > 0 ? popC4 : (dashB8 > 0 ? dashB8 : annualF5);
    const barangaySub = popSheetName
      ? `${popSheetName} (C4)`
      : (dashSheet ? getText(dashSheet.getCell('B9').value, 'Marawi City Census') : 'Marawi City Census');

    // 2. Annual Eligible Target
    const popI4 = popSheet ? Math.round(getNum(popSheet.getCell('I4').value)) : 0;
    const dashD8 = dashSheet ? Math.round(getNum(dashSheet.getCell('D8').value)) : 0;
    const annualC27 = annualSheet ? Math.round(getNum(annualSheet.getCell('C27').value)) : 0;
    let totalPop = popI4 > 0 ? popI4 : (dashD8 > 0 ? dashD8 : annualC27);
    if (totalPop === 0 && hlSheet) {
      for (let r = 3; r <= 76; r++) {
        totalPop += getNum(hlSheet.getCell(`B${r}`).value);
      }
      totalPop = Math.round(totalPop);
    }
    const popSub = popSheetName
      ? `Annual Eligible Target (${popSheetName} I4)`
      : (dashSheet ? getText(dashSheet.getCell('D9').value, 'Annual Eligible Target') : 'Annual Eligible Target');

    // 3. FIC Accomplished
    let ficAccomplished = annualSheet ? Math.round(getNum(annualSheet.getCell('F27').value)) : 0;
    if (annualSheet && ficAccomplished === 0) {
      const d27 = getNum(annualSheet.getCell('D27').value);
      const e27 = getNum(annualSheet.getCell('E27').value);
      if (d27 > 0 || e27 > 0) {
        ficAccomplished = Math.round(d27 + e27);
      }
    } else if (!annualSheet && dashSheet) {
      ficAccomplished = Math.round(getNum(dashSheet.getCell('F8').value));
    }
    const ficSub = dashSheet ? getText(dashSheet.getCell('F9').value, 'Fully Immunized Children') : 'Fully Immunized Children';

    // 4. FIC Coverage
    const rawCoverage = annualSheet
      ? getNum(annualSheet.getCell('G27').value)
      : (dashSheet ? getNum(dashSheet.getCell('H8').value) : 0);
    let coveragePct = rawCoverage > 0 && rawCoverage <= 1 ? (rawCoverage * 100).toFixed(1) : rawCoverage.toFixed(1);
    if (totalPop > 0 && ficAccomplished > 0) {
      coveragePct = ((ficAccomplished / totalPop) * 100).toFixed(1);
    }
    const covSub = dashSheet ? getText(dashSheet.getCell('H9').value, 'Annual Coverage Rate') : 'Annual Coverage Rate';

    // 5. 18 Antigens Performance
    const antigens = [];
    if (annualSheet) {
      const qSheets = ['Q1', 'Q2', 'Q3', 'Q4'].map((qName) => wb.getWorksheet(qName)).filter(Boolean);
      const sharedTarget = Math.round(getNum(annualSheet.getCell('C27').value));

      for (let r = 11; r <= 28; r++) {
        const rawName = getText(annualSheet.getCell(`A${r}`).value);
        const name = rawName.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
        if (!name) continue;

        const rowTarget = Math.round(getNum(annualSheet.getCell(`C${r}`).value)) || sharedTarget;
        let male = Math.round(getNum(annualSheet.getCell(`D${r}`).value));
        let female = Math.round(getNum(annualSheet.getCell(`E${r}`).value));
        let total = Math.round(getNum(annualSheet.getCell(`F${r}`).value));

        if (male === 0 && female === 0 && total === 0 && qSheets.length > 0) {
          const qRow = 103 + (r - 11);
          for (const qs of qSheets) {
            male += Math.round(getNum(qs.getCell(`D${qRow}`).value));
            female += Math.round(getNum(qs.getCell(`E${qRow}`).value));
          }
        }
        if (total === 0 && (male > 0 || female > 0)) {
          total = male + female;
        }

        antigens.push({ name, target: rowTarget, male, female, total });
      }
    } else if (dashSheet) {
      for (let r = 16; r <= 33; r++) {
        const name = getText(dashSheet.getCell(`B${r}`).value);
        if (name) {
          antigens.push({
            name,
            target: Math.round(getNum(dashSheet.getCell(`C${r}`).value)),
            total: Math.round(getNum(dashSheet.getCell(`H${r}`).value))
          });
        }
      }
    }

    // 6. Catchments Share
    const catchments = [];
    if (dashSheet) {
      for (let r = 22; r <= 30; r++) {
        const name = getText(dashSheet.getCell(`J${r}`).value);
        if (name) {
          const ficTotal = Math.round(getNum(dashSheet.getCell(`L${r}`).value));
          const rawShare = getNum(dashSheet.getCell(`M${r}`).value);
          let sharePct = rawShare > 0 && rawShare <= 1 ? (rawShare * 100).toFixed(1) : rawShare.toFixed(1);
          if (ficAccomplished > 0) {
            sharePct = ((ficTotal / ficAccomplished) * 100).toFixed(1);
          }
          catchments.push({
            name,
            barangays: Math.round(getNum(dashSheet.getCell(`K${r}`).value)),
            fic_total: ficTotal,
            share_pct: sharePct
          });
        }
      }
    }

    // 7. Population Rows
    let populationData = null;
    if (popSheet) {
      const cityTotalPop = Math.round(getNum(popSheet.getCell('C4').value));
      const cityHouseholdPop = Math.round(getNum(popSheet.getCell('D4').value));
      const cityHouseholds = Math.round(getNum(popSheet.getCell('E4').value));

      const nipMap = new Map();
      for (let r = 5; r <= popSheet.rowCount; r++) {
        const nipName = getText(popSheet.getCell(`G${r}`).value);
        if (!nipName) continue;
        const nipPop = Math.round(getNum(popSheet.getCell(`H${r}`).value));
        const rawTarget = getNum(popSheet.getCell(`I${r}`).value);
        const nipTarget = rawTarget > 0 ? Number(rawTarget.toFixed(1)) : Number((nipPop * 0.02056).toFixed(1));
        nipMap.set(nipName.toLowerCase(), { nipPop, nipTarget, nipRow: r });
      }

      const popRows = [];
      for (let r = 5; r <= popSheet.rowCount; r++) {
        const psgc10 = getText(popSheet.getCell(`A${r}`).value);
        const barangay = getText(popSheet.getCell(`B${r}`).value);
        if (!psgc10 && !barangay) continue;

        const rTotalPop = Math.round(getNum(popSheet.getCell(`C${r}`).value));
        const rHouseholdPop = Math.round(getNum(popSheet.getCell(`D${r}`).value));
        const rHouseholds = Math.round(getNum(popSheet.getCell(`E${r}`).value));
        const nipEntry = nipMap.get(barangay.toLowerCase()) || { nipPop: 0, nipTarget: 0, nipRow: null };

        popRows.push({
          row_index: popRows.length + 1,
          excel_row: r,
          nip_row: nipEntry.nipRow,
          psgc10: psgc10 || '-',
          barangay,
          total_pop: rTotalPop,
          household_pop: rHouseholdPop,
          households: rHouseholds,
          nip_pop: nipEntry.nipPop,
          nip_target: nipEntry.nipTarget
        });
      }

      populationData = {
        source_file: file.name,
        sheet_name: popSheetName || 'MARAWI POP 2024',
        meta: {
          updatedAt: new Date(file.lastModified || Date.now()).toISOString(),
          totalRows: popRows.length
        },
        citySummary: { totalPop: cityTotalPop, householdPop: cityHouseholdPop, households: cityHouseholds },
        rows: popRows
      };
    }

    const updatedIso = new Date(file.lastModified || Date.now()).toISOString();
    const dashboardData = {
      source_file: file.name,
      active_year: dashSheet ? getText(dashSheet.getCell('C5').value, '2026') : '2026',
      active_quarter: dashSheet ? getText(dashSheet.getCell('E5').value, 'Q1') : 'Q1',
      meta: {
        updatedAt: updatedIso,
        version: 1,
        recordCount: populationData ? populationData.rows.length : 0,
        ficAccomplished
      },
      stats: {
        barangayVal,
        barangaySub,
        totalPop,
        popSub: totalPop > 0 ? popSub : 'No Population Data',
        ficAccomplished,
        ficSub: ficAccomplished > 0 ? ficSub : 'No Accomplished Data',
        coveragePct,
        covSub
      },
      antigens,
      catchments
    };

    return {
      file,
      dashboardData,
      populationData,
      excelModifiedMs: file.lastModified || Date.now()
    };
  }
  // END - extractWorkbookStats
}

// =============================================================================
// SUBCHILD CLASS: NipExcelMysqlSyncModal
// Compares uploaded Excel against MySQL/Mock DB and drives #modal-nip-sync-compare
// =============================================================================
export class NipExcelMysqlSyncModal extends BaseSyncComparator {
  constructor() {
    super('modal-nip-sync-compare');
    this.pendingComparison = null;
    this.onAppliedCallback = null;
  }

  // START - init: Caches modal DOM elements and attaches close/cancel/confirm listeners
  init() {
    this.modalEl = document.getElementById(this.modalId);
    if (!this.modalEl) return;

    const closeBtn = document.getElementById('nip-sync-modal-close-btn');
    const cancelBtn = document.getElementById('nip-sync-modal-cancel-btn');
    const confirmBtn = document.getElementById('nip-sync-modal-confirm-btn');

    closeBtn?.addEventListener('click', () => this.closeModal());
    cancelBtn?.addEventListener('click', () => this.closeModal());

    // Close when clicking outside the dialog card
    this.modalEl.addEventListener('click', (e) => {
      if (e.target === this.modalEl) {
        this.closeModal();
      }
    });

    confirmBtn?.addEventListener('click', () => {
      this.applyCandidateToState();
    });
  }
  // END - init

  // START - parseWorkbookCandidate: Parses uploaded file into candidate payloads via BaseSyncComparator
  async parseWorkbookCandidate(file, popResolver) {
    return this.extractWorkbookStats(file, popResolver);
  }
  // END - parseWorkbookCandidate

  // START - compareWithDatabase: Compares candidate Excel payload with current MySQL/Mock database state
  async compareWithDatabase(candidate) {
    const currentDb = Storage.nipDashboardCache?.get?.() || MOCK_NIP_DASHBOARD;
    const currentPop = Storage.nipPopulationCache?.get?.() || MOCK_NIP_POPULATION;

    const dbUpdatedAt = currentDb?.meta?.updatedAt || MOCK_NIP_DASHBOARD.meta.updatedAt;
    const dbMs = new Date(dbUpdatedAt).getTime();
    const excelMs = Number(candidate.excelModifiedMs || Date.now());

    // Future-ready hook for PHP/MySQL endpoint (/api/v1/nip/sync/compare)
    let status = this.compareTimestamps(excelMs, dbMs);
    try {
      const res = await Api.post('/api/v1/nip/sync/compare', {
        filename: candidate.file.name,
        excel_updated_at: candidate.dashboardData.meta.updatedAt,
        excel_fic: candidate.dashboardData.meta.ficAccomplished,
        db_updated_at: dbUpdatedAt
      });
      if (res && res.success && res.data?.status) {
        status = res.data.status;
      }
    } catch {
      // Offline / Mock DB mode: timestamp comparison above is authoritative
    }

    return {
      status,
      candidate,
      excelSummary: {
        name: candidate.file.name,
        updatedAt: candidate.dashboardData.meta.updatedAt,
        fic: candidate.dashboardData.stats.ficAccomplished,
        rows: candidate.populationData?.rows?.length ?? 0
      },
      dbSummary: {
        name: currentDb.source_file || 'MySQL Database (Synced)',
        updatedAt: dbUpdatedAt,
        fic: currentDb.stats?.ficAccomplished ?? 0,
        rows: currentPop?.rows?.length ?? currentDb.meta?.recordCount ?? 0
      }
    };
  }
  // END - compareWithDatabase

  // START - openComparisonModal: Populates #modal-nip-sync-compare for Scenario A (excel_newer) or Scenario B (db_newer)
  openComparisonModal(comparison, callbacks = {}) {
    if (!this.modalEl) this.modalEl = document.getElementById(this.modalId);
    if (!this.modalEl) return;

    this.pendingComparison = comparison;
    this.onAppliedCallback = callbacks.onApplied || null;

    const badgeEl = document.getElementById('nip-sync-modal-badge');
    const iconWrap = document.getElementById('nip-sync-modal-icon-wrap');
    const titleEl = document.getElementById('nip-sync-modal-title');
    const descEl = document.getElementById('nip-sync-modal-desc');
    const confirmBtn = document.getElementById('nip-sync-modal-confirm-btn');

    const excelNameEl = document.getElementById('nip-sync-excel-name');
    const excelDateEl = document.getElementById('nip-sync-excel-date');
    const excelStatsEl = document.getElementById('nip-sync-excel-stats');
    const dbNameEl = document.getElementById('nip-sync-db-name');
    const dbDateEl = document.getElementById('nip-sync-db-date');
    const dbStatsEl = document.getElementById('nip-sync-db-stats');

    if (excelNameEl) excelNameEl.textContent = comparison.excelSummary.name;
    if (excelDateEl) excelDateEl.textContent = `Modified: ${this.formatDateLabel(comparison.excelSummary.updatedAt)}`;
    if (excelStatsEl) excelStatsEl.textContent = `FIC: ${Number(comparison.excelSummary.fic).toLocaleString()} • Rows: ${comparison.excelSummary.rows}`;

    if (dbNameEl) dbNameEl.textContent = comparison.dbSummary.name;
    if (dbDateEl) dbDateEl.textContent = `Updated: ${this.formatDateLabel(comparison.dbSummary.updatedAt)}`;
    if (dbStatsEl) dbStatsEl.textContent = `FIC: ${Number(comparison.dbSummary.fic).toLocaleString()} • Rows: ${comparison.dbSummary.rows}`;

    if (comparison.status === 'excel_newer') {
      // Scenario A: Excel is More Updated than MySQL
      if (badgeEl) {
        badgeEl.textContent = 'Excel Update Available';
        badgeEl.className = 'inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wide bg-emerald-100 text-emerald-800 mb-1';
      }
      if (iconWrap) {
        iconWrap.className = 'w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0';
      }
      if (titleEl) titleEl.textContent = 'Excel Sheet is More Updated than MySQL Database';
      if (descEl) {
        descEl.textContent = 'The uploaded Excel workbook has newer modifications than the current MySQL database. Do you want to update the database with this Excel data?';
      }
      if (confirmBtn) {
        confirmBtn.textContent = 'Update Database';
        confirmBtn.className = 'px-4 py-2 text-xs sm:text-sm font-bold text-white bg-cho-blue-900 hover:bg-cho-blue-950 rounded-xl shadow-xs transition-colors cursor-pointer';
      }
    } else {
      // Scenario B: MySQL Database is More Updated than Excel
      if (badgeEl) {
        badgeEl.textContent = 'Outdated Excel Detected';
        badgeEl.className = 'inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wide bg-amber-100 text-amber-800 mb-1';
      }
      if (iconWrap) {
        iconWrap.className = 'w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0';
      }
      if (titleEl) titleEl.textContent = 'MySQL Database is More Updated than Excel Sheet';
      if (descEl) {
        descEl.textContent = 'Warning: The uploaded Excel sheet is older/outdated compared to your MySQL database. Proceeding will roll back the database to this older Excel snapshot.';
      }
      if (confirmBtn) {
        confirmBtn.textContent = 'Proceed to Rollback';
        confirmBtn.className = 'px-4 py-2 text-xs sm:text-sm font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-xl shadow-xs transition-colors cursor-pointer';
      }
    }

    this.modalEl.classList.remove('hidden');
    this.modalEl.removeAttribute('aria-hidden');
    this.modalEl.setAttribute('aria-modal', 'true');
    document.body.classList.add('overflow-hidden');
  }
  // END - openComparisonModal

  // START - closeModal: Hides #modal-nip-sync-compare and resets pending comparison state
  closeModal() {
    if (!this.modalEl) return;
    this.modalEl.classList.add('hidden');
    this.modalEl.setAttribute('aria-hidden', 'true');
    this.modalEl.removeAttribute('aria-modal');
    document.body.classList.remove('overflow-hidden');
    this.pendingComparison = null;
    this.onAppliedCallback = null;
  }
  // END - closeModal

  // START - applyCandidateToState: Persists confirmed Excel payload (Update or Rollback) to Storage & refreshes UI
  applyCandidateToState() {
    if (!this.pendingComparison) return;
    const { status, candidate } = this.pendingComparison;
    const { file, dashboardData, populationData } = candidate;

    // Update meta timestamp on confirmed sync
    dashboardData.meta.updatedAt = status === 'excel_newer'
      ? new Date().toISOString()
      : dashboardData.meta.updatedAt;

    Storage.nipWorkbooks?.saveUploadedWorkbook?.(file);
    Storage.nipDashboardCache?.save?.(dashboardData);
    if (populationData) {
      Storage.nipPopulationCache?.save?.(populationData);
    }

    if (window.CHO?.Tables?.marawiPopulation) {
      window.CHO.Tables.marawiPopulation.loadFromStorage();
    }

    if (typeof this.onAppliedCallback === 'function') {
      this.onAppliedCallback(dashboardData);
    }

    if (status === 'excel_newer') {
      Notifications.success?.(`Database updated from "${file.name}".`);
    } else {
      Notifications.warning?.(`Database rolled back to older Excel snapshot "${file.name}".`);
    }

    this.closeModal();
  }
  // END - applyCandidateToState
}

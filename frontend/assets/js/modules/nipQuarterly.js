/**
 * CHO MARAWI PORTAL - NIP QUARTERLY BARANGAY TALLY & AUTO-CALCULATED REPORTS
 * Connects raw monthly Male/Female inputs (per brgy & Q1-Q4) to auto-calculated
 * Q# TOP, FHSIS M1 Summary, and High-Low (H-L) Barangay Ranking tables.
 *
 * Architecture: Object-Oriented (OOP) with PARENT class (`BaseQuarterlyEngine`)
 * and SUBCHILD classes (`QuarterlyReportsTable`, `NipTallyEncodeDrawer`).
 * All subchild functions contain strict START and END comments.
 */

import { Storage } from './storage.js';
import { Notifications } from './notifications.js';
import { AppAnimations } from './animations.js';
import { NIP_ANTIGENS, NIP_CATCHMENTS, MOCK_NIP_QUARTERLY_DATA } from './nipQuarterlyMockData.js';

export const QUARTER_MONTHS = {
  Q1: ['JANUARY', 'FEBRUARY', 'MARCH'],
  Q2: ['APRIL', 'MAY', 'JUNE'],
  Q3: ['JULY', 'AUGUST', 'SEPTEMBER'],
  Q4: ['OCTOBER', 'NOVEMBER', 'DECEMBER'],
  ANNUAL: [
    'JANUARY', 'FEBRUARY', 'MARCH',
    'APRIL', 'MAY', 'JUNE',
    'JULY', 'AUGUST', 'SEPTEMBER',
    'OCTOBER', 'NOVEMBER', 'DECEMBER'
  ]
};

// =============================================================================
// PARENT CLASS: BaseQuarterlyEngine
// Pure JS calculation engine & Storage.nipQuarterlyCache persistence
// =============================================================================
export class BaseQuarterlyEngine {
  constructor() {
    this.data = null;
    this.activeQuarter = 'Q1';
    this.activeTab = 'monthly'; // 'monthly' | 'top' | 'fhsis' | 'hl'
    this.activeMonth = 'JANUARY';
    this.activeCatchment = 'ALL';
    this.activeAntigenId = 17; // Default: 17. FIC - Total
  }

  // START - loadFromStorage: Loads quarterly data from Storage.nipQuarterlyCache or seeds from MOCK_NIP_QUARTERLY_DATA
  loadFromStorage() {
    let cached = Storage.nipQuarterlyCache?.get?.();
    if (!cached || !Array.isArray(cached.barangays) || cached.barangays.length === 0) {
      cached = structuredClone(MOCK_NIP_QUARTERLY_DATA);
      Storage.nipQuarterlyCache?.save?.(cached);
    }
    this.data = cached;
    return this.data;
  }
  // END - loadFromStorage

  // START - persistToStorage: Saves updated tallies to Storage.nipQuarterlyCache
  persistToStorage() {
    if (!this.data) return;
    this.data.updatedAt = new Date().toISOString();
    Storage.nipQuarterlyCache?.save?.(this.data);
  }
  // END - persistToStorage

  // START - getMonthsForQuarter: Returns month list and quarter keys for Q1-Q4 or ANNUAL
  getMonthsForQuarter(quarter = this.activeQuarter) {
    if (quarter === 'ANNUAL') {
      return [
        { q: 'Q1', m: 'JANUARY' }, { q: 'Q1', m: 'FEBRUARY' }, { q: 'Q1', m: 'MARCH' },
        { q: 'Q2', m: 'APRIL' }, { q: 'Q2', m: 'MAY' }, { q: 'Q2', m: 'JUNE' },
        { q: 'Q3', m: 'JULY' }, { q: 'Q3', m: 'AUGUST' }, { q: 'Q3', m: 'SEPTEMBER' },
        { q: 'Q4', m: 'OCTOBER' }, { q: 'Q4', m: 'NOVEMBER' }, { q: 'Q4', m: 'DECEMBER' }
      ];
    }
    return (QUARTER_MONTHS[quarter] || QUARTER_MONTHS.Q1).map((m) => ({ q: quarter, m }));
  }
  // END - getMonthsForQuarter

  // START - getTallyPair: Safely extracts [male, female] for a given (quarter, month, barangayId, antigenId)
  getTallyPair(quarter, month, barangayId, antigenId) {
    const pair = this.data?.tallies?.[quarter]?.[month]?.[barangayId]?.[antigenId];
    if (!Array.isArray(pair)) return [0, 0];
    return [Number(pair[0] || 0), Number(pair[1] || 0)];
  }
  // END - getTallyPair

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

  // START - computeQuarterKpis: Calculates the 4 top KPI cards + completion count for activeQuarter
  computeQuarterKpis() {
    const barangays = this.data?.barangays || [];
    const monthPairs = this.getMonthsForQuarter(this.activeQuarter);
    const totalBarangays = barangays.length;
    const isAnnual = this.activeQuarter === 'ANNUAL';

    let targetSum = 0;
    let ficAccomplished = 0;

    for (const brgy of barangays) {
      targetSum += isAnnual ? Number(brgy.year_target || 0) : Number(brgy.q_target || 0);
      for (const { q, m } of monthPairs) {
        const [male, female] = this.getTallyPair(q, m, brgy.id, 17); // 17 = FIC
        ficAccomplished += male + female;
      }
    }

    const coveragePct = targetSum > 0 ? Number(((ficAccomplished / targetSum) * 100).toFixed(1)) : 0;

    // Completion tracker: how many barangays have any tally recorded in activeMonth
    const activeQ = this.activeQuarter === 'ANNUAL'
      ? (monthPairs.find((p) => p.m === this.activeMonth)?.q || 'Q1')
      : this.activeQuarter;
    let finishedCount = 0;
    for (const brgy of barangays) {
      const rec = this.data?.tallies?.[activeQ]?.[this.activeMonth]?.[brgy.id];
      if (rec && Object.keys(rec).length > 0) {
        finishedCount++;
      }
    }

    return {
      totalBarangays,
      catchmentsCount: NIP_CATCHMENTS.length,
      targetSum: Math.round(targetSum),
      ficAccomplished,
      coveragePct,
      finishedCount
    };
  }
  // END - computeQuarterKpis

  // START - computeMonthlyRows: Computes Tab 1 (per brgy & Q# Monthly Tally Input)
  computeMonthlyRows() {
    const barangays = this.data?.barangays || [];
    const monthPairs = this.getMonthsForQuarter(this.activeQuarter);
    const matched = monthPairs.find((p) => p.m === this.activeMonth) || monthPairs[0];
    const qKey = matched.q;
    const mKey = matched.m;

    return barangays.map((brgy, idx) => {
      const [male, female] = this.getTallyPair(qKey, mKey, brgy.id, this.activeAntigenId);
      const total = male + female;
      const target = Number(brgy.month_target || 0);
      const pct = target > 0 ? Number(((total / target) * 100).toFixed(1)) : 0;
      return {
        row_index: idx + 1,
        barangay_id: brgy.id,
        barangay: brgy.name,
        catchment: brgy.catchment,
        quarter: qKey,
        month: mKey,
        target,
        male,
        female,
        total,
        pct
      };
    });
  }
  // END - computeMonthlyRows

  // START - computeQuarterlyTopRows: Computes Tab 2 (Q# TOP per-barangay rollup across 3 months)
  computeQuarterlyTopRows() {
    const barangays = this.data?.barangays || [];
    const monthPairs = this.getMonthsForQuarter(this.activeQuarter);
    const isAnnual = this.activeQuarter === 'ANNUAL';

    return barangays.map((brgy, idx) => {
      let male = 0;
      let female = 0;
      for (const { q, m } of monthPairs) {
        const [mVal, fVal] = this.getTallyPair(q, m, brgy.id, this.activeAntigenId);
        male += mVal;
        female += fVal;
      }
      const total = male + female;
      const qTarget = isAnnual ? Number(brgy.year_target || 0) : Number(brgy.q_target || 0);
      const pct = qTarget > 0 ? Number(((total / qTarget) * 100).toFixed(1)) : 0;
      return {
        row_index: idx + 1,
        barangay_id: brgy.id,
        barangay: brgy.name,
        catchment: brgy.catchment,
        total_pop: brgy.total_pop,
        q_target: qTarget,
        year_target: brgy.year_target,
        male,
        female,
        total,
        pct
      };
    });
  }
  // END - computeQuarterlyTopRows

  // START - computeFhsisSummaryRows: Computes Tab 3 (Q# FHSIS M1 18-antigen city-wide report)
  computeFhsisSummaryRows() {
    const barangays = this.data?.barangays || [];
    const monthPairs = this.getMonthsForQuarter(this.activeQuarter);
    const isAnnual = this.activeQuarter === 'ANNUAL';

    const eligiblePop = barangays.reduce(
      (sum, b) => sum + (isAnnual ? Number(b.year_target || 0) : Number(b.q_target || 0)),
      0
    );

    return NIP_ANTIGENS.map((antigen) => {
      let male = 0;
      let female = 0;
      for (const brgy of barangays) {
        if (this.activeCatchment !== 'ALL' && brgy.catchment !== this.activeCatchment) continue;
        for (const { q, m } of monthPairs) {
          const [mVal, fVal] = this.getTallyPair(q, m, brgy.id, antigen.id);
          male += mVal;
          female += fVal;
        }
      }
      const total = male + female;
      const pct = eligiblePop > 0 ? Number(((total / eligiblePop) * 100).toFixed(1)) : 0;
      let interpretation = 'Needs Catch-Up (<80%)';
      let badgeTone = 'rose';
      if (pct >= 95) {
        interpretation = 'Achieved Benchmark (≥95%)';
        badgeTone = 'emerald';
      } else if (pct >= 80) {
        interpretation = 'On Track (80%–94.9%)';
        badgeTone = 'amber';
      }

      return {
        row_index: antigen.id,
        antigen_id: antigen.id,
        indicator: antigen.label,
        eligible_pop: Math.round(eligiblePop),
        male,
        female,
        total,
        pct,
        interpretation,
        badgeTone
      };
    });
  }
  // END - computeFhsisSummaryRows

  // START - computeHighLowRows: Computes Tab 4 (H-L High-to-Low Barangay Ranking across tracer antigens)
  computeHighLowRows() {
    const barangays = this.data?.barangays || [];
    const monthPairs = this.getMonthsForQuarter(this.activeQuarter);
    const isAnnual = this.activeQuarter === 'ANNUAL';
    const tracers = [
      { key: 'dpt1', id: 4 },
      { key: 'dpt3', id: 6 },
      { key: 'mcv1', id: 15 },
      { key: 'mcv2', id: 16 },
      { key: 'fic', id: 17 }
    ];

    const rows = barangays.map((brgy) => {
      const target = isAnnual ? Number(brgy.year_target || 0) : Number(brgy.q_target || 0);
      const metrics = {};
      for (const tr of tracers) {
        let count = 0;
        for (const { q, m } of monthPairs) {
          const [mVal, fVal] = this.getTallyPair(q, m, brgy.id, tr.id);
          count += mVal + fVal;
        }
        metrics[tr.key] = count;
        metrics[`${tr.key}_pct`] = target > 0 ? Number(((count / target) * 100).toFixed(1)) : 0;
      }
      return {
        barangay_id: brgy.id,
        barangay: brgy.name,
        catchment: brgy.catchment,
        total_pop: brgy.total_pop,
        q_target: target,
        ...metrics
      };
    });

    // Sort high-to-low by FIC coverage by default
    rows.sort((a, b) => b.fic_pct - a.fic_pct);
    return rows.map((r, i) => ({ ...r, row_index: i + 1 }));
  }
  // END - computeHighLowRows
}

// =============================================================================
// SUBCHILD CLASS 1: QuarterlyReportsTable
// Renders KPI cards, handles Quarter/Tab/Month/Catchment/Antigen filters,
// column sorting, search, and infinite scroll
// =============================================================================
export class QuarterlyReportsTable extends BaseQuarterlyEngine {
  constructor() {
    super();
    this.searchQuery = '';
    this.sortKey = 'row_index';
    this.sortDir = 'asc';
    this.filteredRows = [];
    this.renderedCount = 0;
    this.batchSize = 25;
    this.scrollObserver = null;
  }

  // START - init: Mounts DOM elements, populates filter dropdowns, binds events, and renders initial data
  init() {
    this.tableEl = document.getElementById('cho-nip-quarterly-table');
    this.theadEl = document.getElementById('cho-nip-quarterly-thead');
    this.tbodyEl = document.getElementById('cho-nip-quarterly-tbody');
    this.scrollContainer = document.getElementById('cho-nip-quarterly-scroll-container');
    this.sentinelEl = document.getElementById('cho-nip-quarterly-scroll-sentinel');
    if (!this.tableEl || !this.tbodyEl) return;

    this.loadFromStorage();
    this.populateFilterOptions();
    this.bindControls();
    this.bindInfiniteScroll();
    this.refreshAll();
  }
  // END - init

  // START - populateFilterOptions: Populates Catchment and Antigen select controls from extracted constants
  populateFilterOptions() {
    const catchmentSel = document.getElementById('cho-nip-q-catchment-filter');
    if (catchmentSel) {
      catchmentSel.innerHTML = `<option value="ALL">Catchment: All (8)</option>` +
        NIP_CATCHMENTS.map((c) => `<option value="${this.escapeHtml(c)}">${this.escapeHtml(c)}</option>`).join('');
    }

    const antigenSel = document.getElementById('cho-nip-q-antigen-filter');
    if (antigenSel) {
      antigenSel.innerHTML = NIP_ANTIGENS.map(
        (a) => `<option value="${a.id}" ${a.id === this.activeAntigenId ? 'selected' : ''}>${this.escapeHtml(a.label)}</option>`
      ).join('');
    }

    this.syncMonthDropdown();
  }
  // END - populateFilterOptions

  // START - syncMonthDropdown: Updates Month dropdown options whenever activeQuarter changes
  syncMonthDropdown() {
    const monthSel = document.getElementById('cho-nip-q-month-filter');
    if (!monthSel) return;

    const months = QUARTER_MONTHS[this.activeQuarter] || QUARTER_MONTHS.Q1;
    if (!months.includes(this.activeMonth)) {
      this.activeMonth = months[0];
    }

    monthSel.innerHTML = months.map(
      (m) => `<option value="${m}" ${m === this.activeMonth ? 'selected' : ''}>Month: ${m}</option>`
    ).join('');

    // Disable month selector when viewing Q# TOP / FHSIS / H-L (which aggregate the whole quarter)
    monthSel.disabled = this.activeTab !== 'monthly';
    monthSel.classList.toggle('opacity-50', this.activeTab !== 'monthly');
  }
  // END - syncMonthDropdown

  // START - bindControls: Attaches listeners to Quarter pills, View tabs, filters, search, and row Edit buttons
  bindControls() {
    document.querySelectorAll('[data-nip-quarter-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeQuarter = btn.dataset.nipQuarterBtn || 'Q1';
        this.updateQuarterButtonsUI();
        this.syncMonthDropdown();
        this.refreshAll();
      });
    });

    document.querySelectorAll('[data-nip-tab-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeTab = btn.dataset.nipTabBtn || 'monthly';
        this.sortKey = this.activeTab === 'hl' ? 'fic_pct' : 'row_index';
        this.sortDir = this.activeTab === 'hl' ? 'desc' : 'asc';
        this.updateTabButtonsUI();
        this.syncMonthDropdown();
        this.refreshTableOnly();
      });
    });

    const monthSel = document.getElementById('cho-nip-q-month-filter');
    monthSel?.addEventListener('change', () => {
      this.activeMonth = monthSel.value;
      this.refreshAll();
    });

    const catchmentSel = document.getElementById('cho-nip-q-catchment-filter');
    catchmentSel?.addEventListener('change', () => {
      this.activeCatchment = catchmentSel.value || 'ALL';
      this.refreshTableOnly();
    });

    const antigenSel = document.getElementById('cho-nip-q-antigen-filter');
    antigenSel?.addEventListener('change', () => {
      this.activeAntigenId = Number(antigenSel.value || 17);
      this.refreshTableOnly();
    });

    const searchInput = document.getElementById('cho-nip-q-search');
    const searchClear = document.getElementById('cho-nip-q-search-clear');
    searchInput?.addEventListener('input', () => {
      this.searchQuery = searchInput.value.trim().toLowerCase();
      searchClear?.classList.toggle('hidden', this.searchQuery === '');
      this.refreshTableOnly();
    });

    searchClear?.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      this.searchQuery = '';
      searchClear.classList.add('hidden');
      this.refreshTableOnly();
      searchInput?.focus();
    });

    // Delegated click handler for Edit Tally button in Monthly Tally view
    this.tbodyEl.addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-q-edit-brgy]');
      if (!editBtn) return;
      const brgyId = Number(editBtn.dataset.qEditBrgy);
      const qKey = editBtn.dataset.qEditQuarter || (this.activeQuarter === 'ANNUAL' ? 'Q1' : this.activeQuarter);
      const mKey = editBtn.dataset.qEditMonth || this.activeMonth;
      window.CHO?.Drawers?.tallyEncode?.openForBarangay?.(brgyId, qKey, mKey);
    });
  }
  // END - bindControls

  // START - updateQuarterButtonsUI: Highlights active Quarter pill
  updateQuarterButtonsUI() {
    document.querySelectorAll('[data-nip-quarter-btn]').forEach((btn) => {
      const active = btn.dataset.nipQuarterBtn === this.activeQuarter;
      btn.className = active
        ? 'px-3.5 py-1.5 text-xs font-bold rounded-lg bg-cho-blue-900 text-white shadow-xs transition-all cursor-pointer'
        : 'px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all cursor-pointer';
    });
  }
  // END - updateQuarterButtonsUI

  // START - updateTabButtonsUI: Highlights active View tab pill
  updateTabButtonsUI() {
    document.querySelectorAll('[data-nip-tab-btn]').forEach((btn) => {
      const active = btn.dataset.nipTabBtn === this.activeTab;
      btn.className = active
        ? 'px-3.5 py-2 text-xs font-bold rounded-lg bg-emerald-600 text-white shadow-xs transition-all cursor-pointer whitespace-nowrap'
        : 'px-3.5 py-2 text-xs font-semibold rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all cursor-pointer whitespace-nowrap';
    });

    const antigenSel = document.getElementById('cho-nip-q-antigen-filter');
    if (antigenSel) {
      const hideAntigen = this.activeTab === 'fhsis' || this.activeTab === 'hl';
      antigenSel.disabled = hideAntigen;
      antigenSel.classList.toggle('opacity-50', hideAntigen);
    }
  }
  // END - updateTabButtonsUI

  // START - refreshAll: Recomputes KPIs and re-renders table
  refreshAll() {
    this.updateKpiCards();
    this.refreshTableOnly();
  }
  // END - refreshAll

  // START - updateKpiCards: Updates the 4 top KPI cards & Completion Tracker pill
  updateKpiCards() {
    const kpi = this.computeQuarterKpis();
    const elBrgys = document.getElementById('cho-nip-q-stat-brgys-val');
    const elTarget = document.getElementById('cho-nip-q-stat-target-val');
    const elFic = document.getElementById('cho-nip-q-stat-fic-val');
    const elCov = document.getElementById('cho-nip-q-stat-cov-val');
    const elDonePill = document.getElementById('cho-nip-q-completion-pill');

    if (elBrgys) AppAnimations.counter.rollTo(elBrgys, kpi.totalBarangays, { duration: 600 });
    if (elTarget) AppAnimations.counter.rollTo(elTarget, kpi.targetSum, { duration: 750 });
    if (elFic) AppAnimations.counter.rollTo(elFic, kpi.ficAccomplished, { duration: 750 });
    if (elCov) AppAnimations.counter.rollTo(elCov, kpi.coveragePct, { duration: 750, decimals: 1, suffix: '%' });
    if (elDonePill) {
      elDonePill.textContent = `FINISHED: ${kpi.finishedCount}/${kpi.totalBarangays} (${this.activeMonth})`;
    }
  }
  // END - updateKpiCards

  // START - refreshTableOnly: Computes rows for activeTab, filters, sorts, builds thead, and renders first batch
  refreshTableOnly() {
    let rawRows = [];
    if (this.activeTab === 'monthly') rawRows = this.computeMonthlyRows();
    else if (this.activeTab === 'top') rawRows = this.computeQuarterlyTopRows();
    else if (this.activeTab === 'fhsis') rawRows = this.computeFhsisSummaryRows();
    else rawRows = this.computeHighLowRows();

    const q = this.searchQuery;
    const filtered = rawRows.filter((row) => {
      if (this.activeTab !== 'fhsis' && this.activeCatchment !== 'ALL' && row.catchment !== this.activeCatchment) {
        return false;
      }
      if (!q) return true;
      return (
        String(row.barangay || row.indicator || '').toLowerCase().includes(q) ||
        String(row.catchment || '').toLowerCase().includes(q)
      );
    });

    const mult = this.sortDir === 'desc' ? -1 : 1;
    this.filteredRows = [...filtered].sort((a, b) => {
      const av = a[this.sortKey];
      const bv = b[this.sortKey];
      if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * mult;
      return String(av ?? '').localeCompare(String(bv ?? ''), undefined, { numeric: true, sensitivity: 'base' }) * mult;
    });

    this.renderTableHeader();
    this.renderedCount = 0;
    this.tbodyEl.innerHTML = '';
    if (this.scrollContainer) this.scrollContainer.scrollTop = 0;

    if (this.filteredRows.length === 0) {
      this.tbodyEl.innerHTML = `<tr><td colspan="9" class="px-4 py-10 text-center text-sm text-slate-500">No matching records found.</td></tr>`;
    } else {
      this.renderNextBatch();
    }

    const countEl = document.getElementById('cho-nip-q-count-status');
    if (countEl) {
      countEl.textContent = `Showing ${this.filteredRows.length} records (${this.activeQuarter} • ${this.activeTab.toUpperCase()})`;
    }
  }
  // END - refreshTableOnly

  // START - renderTableHeader: Builds sortable thead columns matching the active view tab
  renderTableHeader() {
    if (!this.theadEl) return;
    let cols = [];
    if (this.activeTab === 'monthly') {
      cols = [
        { key: 'row_index', label: '#', align: 'left' },
        { key: 'barangay', label: 'Barangay', align: 'left' },
        { key: 'catchment', label: 'Catchment', align: 'left' },
        { key: 'target', label: 'Monthly Target', align: 'right' },
        { key: 'male', label: 'Male', align: 'right' },
        { key: 'female', label: 'Female', align: 'right' },
        { key: 'total', label: 'Total', align: 'right' },
        { key: 'pct', label: 'Coverage %', align: 'right' },
        { key: null, label: 'Action', align: 'center' }
      ];
    } else if (this.activeTab === 'top') {
      cols = [
        { key: 'row_index', label: '#', align: 'left' },
        { key: 'barangay', label: 'Barangay', align: 'left' },
        { key: 'catchment', label: 'Catchment', align: 'left' },
        { key: 'total_pop', label: 'Total Pop', align: 'right' },
        { key: 'q_target', label: this.activeQuarter === 'ANNUAL' ? 'Year Target' : 'Q Target', align: 'right' },
        { key: 'male', label: 'Male', align: 'right' },
        { key: 'female', label: 'Female', align: 'right' },
        { key: 'total', label: 'Total', align: 'right' },
        { key: 'pct', label: 'Coverage %', align: 'right' }
      ];
    } else if (this.activeTab === 'fhsis') {
      cols = [
        { key: 'row_index', label: '#', align: 'left' },
        { key: 'indicator', label: 'Antigen Indicator (FHSIS M1)', align: 'left' },
        { key: 'eligible_pop', label: 'Eligible Target', align: 'right' },
        { key: 'male', label: 'Male', align: 'right' },
        { key: 'female', label: 'Female', align: 'right' },
        { key: 'total', label: 'Total', align: 'right' },
        { key: 'pct', label: 'Coverage %', align: 'right' },
        { key: 'interpretation', label: 'Auto-Interpretation', align: 'left' }
      ];
    } else {
      cols = [
        { key: 'row_index', label: 'Rank', align: 'left' },
        { key: 'barangay', label: 'Barangay', align: 'left' },
        { key: 'catchment', label: 'Catchment', align: 'left' },
        { key: 'q_target', label: 'Target', align: 'right' },
        { key: 'dpt1_pct', label: 'DPT1 %', align: 'right' },
        { key: 'dpt3_pct', label: 'DPT3 %', align: 'right' },
        { key: 'mcv1_pct', label: 'MCV1 %', align: 'right' },
        { key: 'mcv2_pct', label: 'MCV2 %', align: 'right' },
        { key: 'fic_pct', label: 'FIC %', align: 'right' }
      ];
    }

    this.theadEl.innerHTML = `<tr>${cols.map((c, idx) => {
      const isSorted = c.key && c.key === this.sortKey;
      const stripeCls = idx % 2 === 1 ? 'bg-cho-blue-950/35 hover:bg-cho-blue-800/80' : 'hover:bg-cho-blue-800/70';
      const icon = c.key
        ? `<span class="cho-sort-icon inline-flex items-center">
             <svg class="cho-sort-icon-outline w-4 h-4 text-white/60 group-hover:hidden ${isSorted ? 'hidden' : ''}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m8 10 4-6 4 6H8Zm8 4-4 6-4-6h8Z"/></svg>
             <svg class="cho-sort-icon-solid w-4 h-4 ${isSorted ? 'text-amber-300' : 'hidden text-white group-hover:block'}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12.832 3.445a1 1 0 0 0-1.664 0l-4 6A1 1 0 0 0 8 11h8a1 1 0 0 0 .832-1.555l-4-6Zm-1.664 17.11a1 1 0 0 0 1.664 0l4-6A1 1 0 0 0 16 13H8a1 1 0 0 0-.832 1.555l4 6Z" clip-rule="evenodd"/></svg>
           </span>`
        : '';
      return `<th scope="col" ${c.key ? `data-sort-key="${c.key}"` : ''} class="group px-4 py-3.5 font-bold whitespace-nowrap text-center ${c.key ? `cursor-pointer select-none ${stripeCls}` : (idx % 2 === 1 ? 'bg-cho-blue-950/35' : '')} transition-colors"><div class="flex items-center justify-center gap-1.5"><span>${this.escapeHtml(c.label)}</span>${icon}</div></th>`;
    }).join('')}</tr>`;

    this.theadEl.querySelectorAll('th[data-sort-key]').forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.dataset.sortKey;
        if (!key) return;
        if (this.sortKey === key) {
          this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
        } else {
          this.sortKey = key;
          this.sortDir = key === 'fic_pct' ? 'desc' : 'asc';
        }
        this.refreshTableOnly();
      });
    });
  }
  // END - renderTableHeader

  // START - formatCoverageBadge: Returns color-coded Flowbite pill for coverage percentage
  formatCoverageBadge(pct) {
    const val = Number(pct || 0);
    let cls = 'bg-rose-100 text-rose-800';
    if (val >= 95) cls = 'bg-emerald-100 text-emerald-800';
    else if (val >= 80) cls = 'bg-amber-100 text-amber-800';
    return `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold ${cls}">${val.toFixed(1)}%</span>`;
  }
  // END - formatCoverageBadge

  // START - renderNextBatch: Appends next 25 rows to tbody for smooth infinite scroll
  renderNextBatch() {
    if (this.renderedCount >= this.filteredRows.length) return;
    const slice = this.filteredRows.slice(this.renderedCount, this.renderedCount + this.batchSize);
    this.renderedCount += slice.length;

    const html = slice.map((r) => {
      if (this.activeTab === 'monthly') {
        return `
          <tr class="bg-white border-b border-slate-100 hover:bg-blue-50/70 transition-colors">
            <td class="px-4 py-3 text-center font-mono text-xs text-slate-500">${r.row_index}</td>
            <td class="px-4 py-3 text-center font-bold text-slate-900 whitespace-nowrap bg-slate-50/80">${this.escapeHtml(r.barangay)}</td>
            <td class="px-4 py-3 text-center text-xs text-slate-600 whitespace-nowrap">${this.escapeHtml(r.catchment)}</td>
            <td class="px-4 py-3 text-center font-money text-slate-700 bg-slate-50/80">${r.target.toFixed(1)}</td>
            <td class="px-4 py-3 text-center font-money text-slate-800">${r.male.toLocaleString()}</td>
            <td class="px-4 py-3 text-center font-money text-slate-800 bg-slate-50/80">${r.female.toLocaleString()}</td>
            <td class="px-4 py-3 text-center font-money font-bold text-cho-blue-900">${r.total.toLocaleString()}</td>
            <td class="px-4 py-3 text-center bg-slate-50/80">${this.formatCoverageBadge(r.pct)}</td>
            <td class="px-4 py-3 text-center">
              <button type="button" data-q-edit-brgy="${r.barangay_id}" data-q-edit-quarter="${r.quarter}" data-q-edit-month="${r.month}"
                      class="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-cho-blue-900 bg-sky-50 hover:bg-sky-100 rounded-lg cursor-pointer transition-colors">
                Encode
              </button>
            </td>
          </tr>
        `;
      }

      if (this.activeTab === 'top') {
        return `
          <tr class="bg-white border-b border-slate-100 hover:bg-blue-50/70 transition-colors">
            <td class="px-4 py-3 text-center font-mono text-xs text-slate-500">${r.row_index}</td>
            <td class="px-4 py-3 text-center font-bold text-slate-900 whitespace-nowrap bg-slate-50/80">${this.escapeHtml(r.barangay)}</td>
            <td class="px-4 py-3 text-center text-xs text-slate-600 whitespace-nowrap">${this.escapeHtml(r.catchment)}</td>
            <td class="px-4 py-3 text-center font-money text-slate-700 bg-slate-50/80">${r.total_pop.toLocaleString()}</td>
            <td class="px-4 py-3 text-center font-money text-slate-700">${r.q_target.toFixed(1)}</td>
            <td class="px-4 py-3 text-center font-money text-slate-800 bg-slate-50/80">${r.male.toLocaleString()}</td>
            <td class="px-4 py-3 text-center font-money text-slate-800">${r.female.toLocaleString()}</td>
            <td class="px-4 py-3 text-center font-money font-bold text-cho-blue-900 bg-slate-50/80">${r.total.toLocaleString()}</td>
            <td class="px-4 py-3 text-center">${this.formatCoverageBadge(r.pct)}</td>
          </tr>
        `;
      }

      if (this.activeTab === 'fhsis') {
        const badgeCls = r.badgeTone === 'emerald'
          ? 'bg-emerald-100 text-emerald-800'
          : (r.badgeTone === 'amber' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800');
        return `
          <tr class="bg-white border-b border-slate-100 hover:bg-blue-50/70 transition-colors">
            <td class="px-4 py-3 text-center font-mono text-xs text-slate-500">${r.row_index}</td>
            <td class="px-4 py-3 text-center font-bold text-slate-900 bg-slate-50/80">${this.escapeHtml(r.indicator)}</td>
            <td class="px-4 py-3 text-center font-money text-slate-700">${r.eligible_pop.toLocaleString()}</td>
            <td class="px-4 py-3 text-center font-money text-slate-800 bg-slate-50/80">${r.male.toLocaleString()}</td>
            <td class="px-4 py-3 text-center font-money text-slate-800">${r.female.toLocaleString()}</td>
            <td class="px-4 py-3 text-center font-money font-bold text-cho-blue-900 bg-slate-50/80">${r.total.toLocaleString()}</td>
            <td class="px-4 py-3 text-center">${this.formatCoverageBadge(r.pct)}</td>
            <td class="px-4 py-3 text-center bg-slate-50/80"><span class="inline-flex px-2.5 py-0.5 rounded-md text-xs font-semibold ${badgeCls}">${this.escapeHtml(r.interpretation)}</span></td>
          </tr>
        `;
      }

      return `
        <tr class="bg-white border-b border-slate-100 hover:bg-blue-50/70 transition-colors">
          <td class="px-4 py-3 text-center font-mono text-xs font-bold text-slate-600">#${r.row_index}</td>
          <td class="px-4 py-3 text-center font-bold text-slate-900 whitespace-nowrap bg-slate-50/80">${this.escapeHtml(r.barangay)}</td>
          <td class="px-4 py-3 text-center text-xs text-slate-600 whitespace-nowrap">${this.escapeHtml(r.catchment)}</td>
          <td class="px-4 py-3 text-center font-money text-slate-700 bg-slate-50/80">${r.q_target.toFixed(1)}</td>
          <td class="px-4 py-3 text-center">${this.formatCoverageBadge(r.dpt1_pct)}</td>
          <td class="px-4 py-3 text-center bg-slate-50/80">${this.formatCoverageBadge(r.dpt3_pct)}</td>
          <td class="px-4 py-3 text-center">${this.formatCoverageBadge(r.mcv1_pct)}</td>
          <td class="px-4 py-3 text-center bg-slate-50/80">${this.formatCoverageBadge(r.mcv2_pct)}</td>
          <td class="px-4 py-3 text-center">${this.formatCoverageBadge(r.fic_pct)}</td>
        </tr>
      `;
    }).join('');

    this.tbodyEl.insertAdjacentHTML('beforeend', html);
  }
  // END - renderNextBatch

  // START - bindInfiniteScroll: Observes bottom sentinel inside scroll container
  bindInfiniteScroll() {
    if (!this.scrollContainer || !this.sentinelEl || typeof IntersectionObserver === 'undefined') return;
    if (this.scrollObserver) this.scrollObserver.disconnect();
    this.scrollObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) this.renderNextBatch();
      },
      { root: this.scrollContainer, rootMargin: '120px', threshold: 0.01 }
    );
    this.scrollObserver.observe(this.sentinelEl);
  }
  // END - bindInfiniteScroll
}

// =============================================================================
// SUBCHILD CLASS 2: NipTallyEncodeDrawer
// Slide-over drawer (#drawer-nip-tally-encode) for encoding Male/Female tallies
// =============================================================================
export class NipTallyEncodeDrawer {
  constructor(tableController) {
    this.drawerId = 'drawer-nip-tally-encode';
    this.drawerEl = null;
    this.backdropEl = null;
    this.tableController = tableController;
    this.isOpen = false;
  }

  // START - init: Binds drawer triggers, selects, and form submission
  init() {
    this.drawerEl = document.getElementById(this.drawerId);
    if (!this.drawerEl) return;

    this.createBackdrop();
    this.populateBarangaySelect();
    this.bindEvents();
  }
  // END - init

  // START - createBackdrop: Creates dismissible translucent backdrop for the encode drawer
  createBackdrop() {
    let backdrop = document.getElementById(`${this.drawerId}-backdrop`);
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = `${this.drawerId}-backdrop`;
      backdrop.className = 'fixed inset-0 z-45 bg-slate-900/50 backdrop-blur-xs transition-opacity opacity-0 pointer-events-none hidden';
      backdrop.addEventListener('click', () => this.hide());
      document.body.appendChild(backdrop);
    }
    this.backdropEl = backdrop;
  }
  // END - createBackdrop

  // START - populateBarangaySelect: Binds searchable Barangay dropdown inside #drawer-nip-tally-encode
  populateBarangaySelect() {
    const hiddenInput = document.getElementById('nip-tally-brgy-select');
    const searchInput = document.getElementById('nip-tally-brgy-search');
    const toggleBtn = document.getElementById('nip-tally-brgy-toggle');
    const dropdown = document.getElementById('nip-tally-brgy-dropdown');
    if (!hiddenInput || !searchInput || !dropdown) return;

    const data = this.tableController.loadFromStorage();
    const barangays = data.barangays || [];

    const renderList = (query = '') => {
      const q = query.trim().toLowerCase();
      const matches = q
        ? barangays.filter((b) =>
            b.name.toLowerCase().includes(q) || (b.catchment || '').toLowerCase().includes(q)
          )
        : barangays;

      dropdown.innerHTML = matches.length
        ? matches.map((b) => `
            <button type="button" data-tally-brgy-id="${b.id}" data-tally-brgy-name="${this.tableController.escapeHtml(b.name)}"
                    class="w-full text-left px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 flex items-center justify-between cursor-pointer">
              <span>${this.tableController.escapeHtml(b.name)}</span>
              <span class="text-xs text-slate-400">${this.tableController.escapeHtml(b.catchment || 'Marawi City')}</span>
            </button>
          `).join('')
        : `<div class="px-3.5 py-3 text-sm text-slate-400 text-center">No matching barangay found</div>`;

      dropdown.querySelectorAll('[data-tally-brgy-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          hiddenInput.value = btn.dataset.tallyBrgyId || '1';
          searchInput.value = btn.dataset.tallyBrgyName || '';
          dropdown.classList.add('hidden');
          this.renderAntigenInputs();
        });
      });
    };

    searchInput.addEventListener('focus', () => {
      renderList('');
      dropdown.classList.remove('hidden');
    });

    searchInput.addEventListener('input', () => {
      renderList(searchInput.value);
      dropdown.classList.remove('hidden');
    });

    toggleBtn?.addEventListener('click', () => {
      const isHidden = dropdown.classList.contains('hidden');
      if (isHidden) {
        renderList('');
        dropdown.classList.remove('hidden');
        searchInput.focus();
      } else {
        dropdown.classList.add('hidden');
      }
    });

    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target) && e.target !== searchInput && !toggleBtn?.contains(e.target)) {
        dropdown.classList.add('hidden');
      }
    });

    if (barangays.length > 0 && !searchInput.value) {
      hiddenInput.value = String(barangays[0].id);
      searchInput.value = barangays[0].name;
    }
  }
  // END - populateBarangaySelect

  // START - bindEvents: Attaches open/close, selector change, and save handlers
  bindEvents() {
    document.querySelectorAll(`[data-cho-drawer-target="${this.drawerId}"]`).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const q = this.tableController.activeQuarter === 'ANNUAL' ? 'Q1' : this.tableController.activeQuarter;
        const m = this.tableController.activeMonth;
        const firstId = this.tableController.data?.barangays?.[0]?.id || 1;
        this.openForBarangay(firstId, q, m);
      });
    });

    document.querySelectorAll(`[data-cho-drawer-hide="${this.drawerId}"]`).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.hide();
      });
    });

    const qSel = document.getElementById('nip-tally-quarter-select');
    const mSel = document.getElementById('nip-tally-month-select');
    const bSel = document.getElementById('nip-tally-brgy-select');

    qSel?.addEventListener('change', () => {
      this.syncDrawerMonthOptions(qSel.value);
      this.renderAntigenInputs();
    });
    mSel?.addEventListener('change', () => this.renderAntigenInputs());
    bSel?.addEventListener('change', () => this.renderAntigenInputs());

    const form = document.getElementById('nip-drawer-tally-form');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.saveTallies();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.hide();
      }
    });
  }
  // END - bindEvents

  // START - syncDrawerMonthOptions: Syncs month options inside the drawer based on selected quarter
  syncDrawerMonthOptions(quarter, preferredMonth = null) {
    const mSel = document.getElementById('nip-tally-month-select');
    if (!mSel) return;
    const months = QUARTER_MONTHS[quarter] || QUARTER_MONTHS.Q1;
    const selected = preferredMonth && months.includes(preferredMonth) ? preferredMonth : months[0];
    mSel.innerHTML = months.map((m) => `<option value="${m}" ${m === selected ? 'selected' : ''}>${m}</option>`).join('');
  }
  // END - syncDrawerMonthOptions

  // START - openForBarangay: Opens the encode drawer pre-selected to a specific Barangay, Quarter, and Month
  openForBarangay(barangayId, quarter = 'Q1', month = 'JANUARY') {
    const qSel = document.getElementById('nip-tally-quarter-select');
    const bSel = document.getElementById('nip-tally-brgy-select');
    const bSearch = document.getElementById('nip-tally-brgy-search');
    if (qSel) qSel.value = quarter;
    this.syncDrawerMonthOptions(quarter, month);
    if (bSel) bSel.value = String(barangayId);
    if (bSearch) {
      const match = (this.tableController.data?.barangays || []).find((b) => String(b.id) === String(barangayId));
      bSearch.value = match ? match.name : '';
    }
    this.renderAntigenInputs();
    this.show();
  }
  // END - openForBarangay

  // START - renderAntigenInputs: Renders 18 Male/Female input pairs for the selected Barangay & Month
  renderAntigenInputs() {
    const container = document.getElementById('nip-tally-antigens-list');
    const qSel = document.getElementById('nip-tally-quarter-select');
    const mSel = document.getElementById('nip-tally-month-select');
    const bSel = document.getElementById('nip-tally-brgy-select');
    if (!container || !qSel || !mSel || !bSel) return;

    const q = qSel.value;
    const m = mSel.value;
    const brgyId = Number(bSel.value);

    container.innerHTML = NIP_ANTIGENS.map((ag) => {
      const [male, female] = this.tableController.getTallyPair(q, m, brgyId, ag.id);
      return `
        <div class="grid grid-cols-12 items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
          <div class="col-span-6 text-xs font-semibold text-slate-800 truncate" title="${this.tableController.escapeHtml(ag.label)}">
            ${this.tableController.escapeHtml(ag.label)}
          </div>
          <div class="col-span-3">
            <input type="number" min="0" data-tally-ag="${ag.id}" data-tally-sex="m" value="${male}"
                   class="w-full px-2 py-1.5 text-xs font-mono text-right bg-white border border-slate-300 rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600"
                   aria-label="${this.tableController.escapeHtml(ag.name)} Male" />
          </div>
          <div class="col-span-3">
            <input type="number" min="0" data-tally-ag="${ag.id}" data-tally-sex="f" value="${female}"
                   class="w-full px-2 py-1.5 text-xs font-mono text-right bg-white border border-slate-300 rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600"
                   aria-label="${this.tableController.escapeHtml(ag.name)} Female" />
          </div>
        </div>
      `;
    }).join('');
  }
  // END - renderAntigenInputs

  // START - saveTallies: Saves Male/Female tallies to Storage.nipQuarterlyCache and recalculates all reports
  saveTallies() {
    const q = document.getElementById('nip-tally-quarter-select')?.value || 'Q1';
    const m = document.getElementById('nip-tally-month-select')?.value || 'JANUARY';
    const brgyId = Number(document.getElementById('nip-tally-brgy-select')?.value || 1);

    const data = this.tableController.data;
    if (!data.tallies[q]) data.tallies[q] = {};
    if (!data.tallies[q][m]) data.tallies[q][m] = {};
    const record = {};

    document.querySelectorAll('#nip-tally-antigens-list input[data-tally-ag]').forEach((inp) => {
      const agId = Number(inp.dataset.tallyAg);
      const sex = inp.dataset.tallySex;
      const val = Math.max(0, Math.round(Number(inp.value || 0)));
      if (!record[agId]) record[agId] = [0, 0];
      if (sex === 'm') record[agId][0] = val;
      else record[agId][1] = val;
    });

    const cleaned = {};
    Object.entries(record).forEach(([agId, [male, female]]) => {
      if (male > 0 || female > 0) cleaned[agId] = [male, female];
    });
    data.tallies[q][m][brgyId] = cleaned;

    this.tableController.persistToStorage();
    this.tableController.refreshAll();
    this.hide();

    const brgyName = data.barangays.find((b) => b.id === brgyId)?.name || 'Barangay';
    Notifications.success?.(`Saved ${m} (${q}) tallies for ${brgyName}. All quarterly reports recalculated.`);
  }
  // END - saveTallies

  // START - show: Slides the encode drawer into view
  show() {
    if (!this.drawerEl) return;

    document.querySelectorAll('[data-cho-nip-drawer]').forEach((el) => {
      if (el.id !== this.drawerId) {
        el.classList.add('translate-x-full');
        el.classList.remove('transform-none');
        el.setAttribute('aria-hidden', 'true');
        el.removeAttribute('aria-modal');
        const otherBackdrop = document.getElementById(`${el.id}-backdrop`);
        if (otherBackdrop) {
          otherBackdrop.classList.add('hidden', 'opacity-0', 'pointer-events-none');
          otherBackdrop.classList.remove('opacity-100');
        }
      }
    });

    this.drawerEl.classList.remove('translate-x-full');
    this.drawerEl.classList.add('transform-none');
    this.drawerEl.removeAttribute('aria-hidden');
    this.drawerEl.setAttribute('aria-modal', 'true');
    if (this.backdropEl) {
      this.backdropEl.classList.remove('hidden', 'opacity-0', 'pointer-events-none');
      this.backdropEl.classList.add('opacity-100');
    }
    this.isOpen = true;
    document.body.classList.add('overflow-hidden');
  }
  // END - show

  // START - hide: Closes the encode drawer and backdrop
  hide() {
    if (!this.drawerEl) return;
    this.drawerEl.classList.remove('transform-none');
    this.drawerEl.classList.add('translate-x-full');
    this.drawerEl.setAttribute('aria-hidden', 'true');
    this.drawerEl.removeAttribute('aria-modal');
    if (this.backdropEl) {
      this.backdropEl.classList.remove('opacity-100');
      this.backdropEl.classList.add('opacity-0', 'pointer-events-none');
      setTimeout(() => {
        if (!this.isOpen && this.backdropEl) this.backdropEl.classList.add('hidden');
      }, 200);
    }
    this.isOpen = false;
    document.body.classList.remove('overflow-hidden');
  }
  // END - hide
}

// =============================================================================
// ORCHESTRATOR: NipQuarterlyModule
// =============================================================================
export const NipQuarterlyModule = {
  table: new QuarterlyReportsTable(),
  drawer: null,

  init() {
    this.table.init();
    this.drawer = new NipTallyEncodeDrawer(this.table);
    this.drawer.init();

    window.CHO = window.CHO || {};
    window.CHO.Drawers = window.CHO.Drawers || {};
    window.CHO.Drawers.tallyEncode = this.drawer;
  }
};

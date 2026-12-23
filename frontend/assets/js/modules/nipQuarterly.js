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
import { ActivityLogger } from './logger.js';
import { NIP_ANTIGENS, NIP_CATCHMENTS, MOCK_NIP_QUARTERLY_DATA } from './nipQuarterlyMockData.js';
import { MOCK_NIP_POPULATION, MOCK_NIP_UNDER1_POPULATION } from './nipMockData.js';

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

// START - computeAutoFicPair: Auto-computes FIC [male, female] from BCG (2) + PENTA (4/5/6) + (OPV (7/8/9) or MCV1 (15)) while preserving higher manual inputs
export function computeAutoFicPair(record = {}) {
  const getSex = (agId, sexIdx) => {
    const pair = record?.[agId];
    return Array.isArray(pair) ? Math.max(0, Number(pair[sexIdx] || 0)) : 0;
  };
  const computeForSex = (sexIdx) => {
    const bcg = getSex(2, sexIdx);
    const penta = Math.max(getSex(4, sexIdx), getSex(5, sexIdx), getSex(6, sexIdx));
    const opv = Math.max(getSex(7, sexIdx), getSex(8, sexIdx), getSex(9, sexIdx));
    const mcv1 = getSex(15, sexIdx);
    const third = Math.max(opv, mcv1);
    const autoFic = (bcg > 0 && penta > 0 && third > 0) ? Math.min(bcg, penta, third) : 0;
    const manualFic = getSex(17, sexIdx);
    return Math.max(manualFic, autoFic);
  };
  return [computeForSex(0), computeForSex(1)];
}
// END - computeAutoFicPair

// =============================================================================
// PARENT CLASS: BaseQuarterlyEngine
// Pure JS calculation engine & Storage.nipQuarterlyCache persistence
// =============================================================================
export class BaseQuarterlyEngine {
  constructor() {
    this.data = null;
    this.activeYear = String(new Date().getFullYear());
    this.activeQuarter = 'Q1';
    this.activeTab = 'monthly'; // 'monthly' | 'top' | 'fhsis' | 'hl'
    this.activeMonth = 'JANUARY';
    this.activeCatchment = 'ALL';
  }

  // START - loadFromStorage: Loads quarterly data from Storage.nipQuarterlyCache or seeds empty-start year-scoped structure
  loadFromStorage() {
    let cached = Storage.nipQuarterlyCache?.get?.();
    const isStaleSeed = cached?.source_file !== MOCK_NIP_QUARTERLY_DATA.source_file;

    if (!cached || !Array.isArray(cached.barangays) || cached.barangays.length === 0 || isStaleSeed) {
      cached = structuredClone(MOCK_NIP_QUARTERLY_DATA);
      if (!cached.talliesByYear) {
        cached.talliesByYear = {};
        if (cached.year && cached.tallies && Object.keys(cached.tallies).length > 0) {
          cached.talliesByYear[String(cached.year)] = structuredClone(cached.tallies);
        }
      }
      Storage.nipQuarterlyCache?.save?.(cached);
    }
    if (!cached.talliesByYear) {
      cached.talliesByYear = {};
    }
    this.data = cached;
    return this.data;
  }
  // END - loadFromStorage

  // START - getYearTalliesBucket: Returns the quarter-month-barangay tally map for the selected year
  getYearTalliesBucket(year = this.activeYear) {
    const yr = String(year || this.activeYear || new Date().getFullYear());
    if (this.data?.talliesByYear?.[yr]) {
      return this.data.talliesByYear[yr];
    }
    if (String(this.data?.year || '') === yr && this.data?.tallies) {
      return this.data.tallies;
    }
    return {};
  }
  // END - getYearTalliesBucket

  // START - persistToStorage: Saves updated tallies to Storage.nipQuarterlyCache and session IndexedDB store
  persistToStorage() {
    if (!this.data) return;
    this.data.updatedAt = new Date().toISOString();
    Storage.nipQuarterlyCache?.save?.(this.data);
    Storage.offlineSync?.saveQuarterlySession?.(this.data.talliesByYear || {}).catch(() => {});
  }
  // END - persistToStorage

  // START - hydrateSessionFromIndexedDb: Restores user-encoded test tallies from IndexedDB if present
  async hydrateSessionFromIndexedDb() {
    try {
      const saved = await Storage.offlineSync?.getQuarterlySession?.();
      if (saved && typeof saved === 'object' && Object.keys(saved).length > 0 && this.data) {
        this.data.talliesByYear = saved;
        Storage.nipQuarterlyCache?.save?.(this.data);
        return true;
      }
    } catch {}
    return false;
  }
  // END - hydrateSessionFromIndexedDb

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

  // START - getTallyPair: Safely extracts [male, female] for a given (quarter, month, barangayId, antigenId, year), auto-computing FIC (id 17) when applicable
  getTallyPair(quarter, month, barangayId, antigenId, year = this.activeYear) {
    const yrTallies = this.getYearTalliesBucket(year);
    const rec = yrTallies?.[quarter]?.[month]?.[barangayId];
    if (!rec || typeof rec !== 'object') return [0, 0];
    if (Number(antigenId) === 17) {
      return computeAutoFicPair(rec);
    }
    const pair = rec[antigenId];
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

  // START - findPopulationMatch: Matches a quarterly barangay name against Local Pop / Under 1 rows
  findPopulationMatch(rows, rawName) {
    const normalize = (name) => String(name || '')
      .toLowerCase()
      .replace(/\b(proper|host|bo\.?)\b/g, '')
      .replace(/[^a-z0-9]/g, '');

    const aliases = {
      buadiitowa: 'bitobuadiitowa',
      buadiparba: 'bitobuadiparba',
      bubonglumbac: 'bubonglumbac',
      bubongpunud: 'bubongapunod',
      bubongpagalamatan: 'bubongapagalamatan',
      bubongcadayonan: 'bubongacadayonan',
      sagonsonhost: 'sagonsongan',
      sagonsonganshelter: 'sagonsonganshelter',
      mipantao: 'gadonganmapantao',
      mipantaogadongan: 'gadonganmapantao',
      tongantongan: 'tongantongan',
      oloambolong: 'olawaambolong',
      caloocaneast: 'calocaneast',
      calooocanwest: 'calocanwest',
      wawalayancaloocan: 'wawalayancalocan',
      dimalna: 'dimaluna',
      rapasun: 'rapasunmsu',
      luksadatu: 'moriataoloksadato',
      bacolodchico: 'bacolodchicoproper',
      fort: 'fort',
      sugod: 'sugodproper',
      beyabadamag: 'beyabadamag'
    };

    const norm = normalize(rawName);
    const targetNorm = aliases[norm] || norm;
    return (rows || []).find((r) => {
      const rn = normalize(r.barangay);
      return rn === targetNorm || rn.includes(targetNorm) || targetNorm.includes(rn);
    });
  }
  // END - findPopulationMatch

  // START - getUnder1TotalForBarangay: Returns the Under 1 Total Pop from NIP Population cache/mock for a barangay
  getUnder1TotalForBarangay(brgyName) {
    if (!brgyName) return 0;
    const under1Data = Storage.nipUnderOnePopulationCache?.get?.() || MOCK_NIP_UNDER1_POPULATION;
    const u1Row = this.findPopulationMatch(under1Data?.rows || [], brgyName);
    return Number(u1Row?.total || 0);
  }
  // END - getUnder1TotalForBarangay

  // START - getTargetsForBarangay: Resolves Q Target and Annual Target from NIP Population cache/mock, falling back to quarterly brgy record
  getTargetsForBarangay(brgy) {
    const fallbackQ = Number(brgy?.q_target || 0);
    const fallbackYear = Number(brgy?.year_target || 0);
    if (!brgy?.name) return { qTarget: fallbackQ, yearTarget: fallbackYear };

    const u1Data = Storage.nipUnderOnePopulationCache?.get?.() || MOCK_NIP_UNDER1_POPULATION;
    const popData = Storage.nipPopulationCache?.get?.() || MOCK_NIP_POPULATION;
    const u1Row = this.findPopulationMatch(u1Data?.rows || [], brgy.name);
    const popRow = this.findPopulationMatch(popData?.rows || [], brgy.name);

    const yearTarget = Math.round(Number(u1Row?.annual_target ?? popRow?.nip_target ?? fallbackYear));
    const explicitQ = u1Row?.q_target ?? popRow?.q_target;
    const qTarget = explicitQ !== undefined && explicitQ !== null && Number(explicitQ) > 0
      ? Math.round(Number(explicitQ))
      : (yearTarget > 0 ? Math.round(yearTarget / 4) : Math.round(fallbackQ));

    return { qTarget, yearTarget };
  }
  // END - getTargetsForBarangay

  // START - getMonthlyTargetForBarangay: Computes rounded-up Monthly Target using Math.ceil(annualTarget / 12) (or qTarget / 3 fallback)
  getMonthlyTargetForBarangay(brgy) {
    const { qTarget, yearTarget } = this.getTargetsForBarangay(brgy);
    if (yearTarget > 0) return Math.ceil(yearTarget / 12);
    if (qTarget > 0) return Math.ceil(qTarget / 3);
    return Math.ceil(Number(brgy?.month_target || 0));
  }
  // END - getMonthlyTargetForBarangay

  // START - computeQuarterKpis: Calculates the 4 top KPI cards + completion count (scoped to activeMonth in monthly view)
  computeQuarterKpis() {
    const barangays = this.data?.barangays || [];
    const isMonthly = this.activeTab === 'monthly';
    const monthPairs = this.getMonthsForQuarter(this.activeQuarter);
    const totalBarangays = barangays.length;
    const isAnnual = this.activeQuarter === 'ANNUAL';

    const activeQ = this.activeQuarter === 'ANNUAL'
      ? (monthPairs.find((p) => p.m === this.activeMonth)?.q || 'Q1')
      : this.activeQuarter;
    const kpiPairs = isMonthly ? [{ q: activeQ, m: this.activeMonth }] : monthPairs;

    let targetSum = 0;
    let ficAccomplished = 0;

    for (const brgy of barangays) {
      const { qTarget, yearTarget } = this.getTargetsForBarangay(brgy);
      targetSum += isMonthly
        ? this.getMonthlyTargetForBarangay(brgy)
        : (isAnnual ? yearTarget : qTarget);
      for (const { q, m } of kpiPairs) {
        const [male, female] = this.getTallyPair(q, m, brgy.id, 17); // 17 = FIC
        ficAccomplished += male + female;
      }
    }

    const coveragePct = targetSum > 0 ? Math.round((ficAccomplished / targetSum) * 100) : 0;

    // Completion tracker: how many barangays have any tally recorded in activeMonth & activeYear
    const yrTallies = this.getYearTalliesBucket(this.activeYear);
    let finishedCount = 0;
    for (const brgy of barangays) {
      const rec = yrTallies?.[activeQ]?.[this.activeMonth]?.[brgy.id];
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

  // START - computeMonthlyRows: Computes Tab 1 as ONE row per Barangay (with full antigen breakdown for the View drawer)
  computeMonthlyRows() {
    const barangays = this.data?.barangays || [];
    const monthPairs = this.getMonthsForQuarter(this.activeQuarter);
    const matched = monthPairs.find((p) => p.m === this.activeMonth) || monthPairs[0];
    const qKey = matched.q;
    const mKey = matched.m;
    const yrTallies = this.getYearTalliesBucket(this.activeYear);
    const monthTallies = yrTallies?.[qKey]?.[mKey] || {};
    const rows = [];
    let rowIdx = 1;

    for (const brgy of barangays) {
      const rec = monthTallies[brgy.id];
      if (!rec || Object.keys(rec).length === 0) continue;

      const target = this.getMonthlyTargetForBarangay(brgy);
      const { qTarget, yearTarget } = this.getTargetsForBarangay(brgy);
      const annualTarget = yearTarget > 0 ? yearTarget : (qTarget > 0 ? qTarget * 4 : 0);
      const effectiveFic = computeAutoFicPair(rec);
      const effectiveRec = (effectiveFic[0] > 0 || effectiveFic[1] > 0)
        ? { ...rec, 17: effectiveFic }
        : rec;

      const antigens = [];
      for (const ag of NIP_ANTIGENS) {
        const pair = effectiveRec[ag.id];
        const mVal = Array.isArray(pair) ? Number(pair[0] || 0) : 0;
        const fVal = Array.isArray(pair) ? Number(pair[1] || 0) : 0;
        const tVal = mVal + fVal;
        antigens.push({
          id: ag.id,
          label: String(ag.label || ag.name || '').replace(/^\d+\.\s*/, ''),
          male: mVal,
          female: fVal,
          total: tVal,
          pct: annualTarget > 0 ? Math.round((tVal / annualTarget) * 100) : 0
        });
      }

      if (antigens.length === 0) continue;
      const primaryAg = antigens.find((a) => a.id === 1) || antigens[0];
      const male = primaryAg.male;
      const female = primaryAg.female;
      const total = primaryAg.total;
      const pct = primaryAg.pct;

      rows.push({
        row_index: rowIdx++,
        barangay_id: brgy.id,
        barangay: brgy.name,
        catchment: brgy.catchment,
        antigen: primaryAg.label,
        antigens,
        year: this.activeYear,
        quarter: qKey,
        assigned_quarter: this.data?.assignedQuarters?.[this.activeYear]?.[mKey]?.[brgy.id] || '',
        month: mKey,
        target,
        annual_target: annualTarget,
        male,
        female,
        total,
        pct
      });
    }

    return rows;
  }
  // END - computeMonthlyRows

  // START - computeQuarterlyTopRows: Computes Tab 2 (Q# TOP 3-month rollup) or Tab 3 (Annual Jan-Dec 12-month combined rollup)
  computeQuarterlyTopRows(forceAnnual = false) {
    const barangays = this.data?.barangays || [];
    const isAnnual = forceAnnual || this.activeQuarter === 'ANNUAL';
    const monthPairs = this.getMonthsForQuarter(isAnnual ? 'ANNUAL' : this.activeQuarter);

    return barangays.map((brgy, idx) => {
      let male = 0;
      let female = 0;
      for (const { q, m } of monthPairs) {
        const [mVal, fVal] = this.getTallyPair(q, m, brgy.id, 17);
        male += mVal;
        female += fVal;
      }
      const total = male + female;
      const { qTarget: resolvedQ, yearTarget } = this.getTargetsForBarangay(brgy);
      const qTarget = isAnnual ? yearTarget : resolvedQ;
      const pct = qTarget > 0 ? Math.round((total / qTarget) * 100) : 0;
      return {
        row_index: idx + 1,
        barangay_id: brgy.id,
        barangay: brgy.name,
        catchment: brgy.catchment,
        total_pop: brgy.total_pop,
        q_target: qTarget,
        year_target: yearTarget,
        male,
        female,
        total,
        pct
      };
    });
  }
  // END - computeQuarterlyTopRows

  // START - computeFhsisSummaryRows: Computes Tab 3 (Q# FHSIS M1 18-antigen report using Local Pop targets & catchment scope)
  computeFhsisSummaryRows() {
    const barangays = this.data?.barangays || [];
    const monthPairs = this.getMonthsForQuarter(this.activeQuarter);
    const isAnnual = this.activeQuarter === 'ANNUAL';
    const scopedBarangays = barangays.filter(
      (b) => this.activeCatchment === 'ALL' || b.catchment === this.activeCatchment
    );

    const eligiblePop = scopedBarangays.reduce((sum, b) => {
      const { qTarget, yearTarget } = this.getTargetsForBarangay(b);
      return sum + (isAnnual ? yearTarget : qTarget);
    }, 0);

    return NIP_ANTIGENS.map((antigen) => {
      let male = 0;
      let female = 0;
      for (const brgy of scopedBarangays) {
        for (const { q, m } of monthPairs) {
          const [mVal, fVal] = this.getTallyPair(q, m, brgy.id, antigen.id);
          male += mVal;
          female += fVal;
        }
      }
      const total = male + female;
      const pct = eligiblePop > 0 ? Math.round((total / eligiblePop) * 100) : 0;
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
      const { qTarget, yearTarget } = this.getTargetsForBarangay(brgy);
      const target = isAnnual ? yearTarget : qTarget;
      const metrics = {};
      for (const tr of tracers) {
        let count = 0;
        for (const { q, m } of monthPairs) {
          const [mVal, fVal] = this.getTallyPair(q, m, brgy.id, tr.id);
          count += mVal + fVal;
        }
        metrics[tr.key] = count;
        metrics[`${tr.key}_pct`] = target > 0 ? Math.round((count / target) * 100) : 0;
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
    this.mobileScrollEl = document.getElementById('cho-nip-quarterly-mobile-list');
    this.mobileRowsEl = document.getElementById('cho-nip-quarterly-mobile-rows');
    this.mobileSentinelEl = document.getElementById('cho-nip-quarterly-mobile-sentinel');
    this.mobileScrollObserver = null;
    if (!this.tableEl || !this.tbodyEl) return;

    this.loadFromStorage();
    this.populateFilterOptions();
    this.updateQuarterButtonLabels();
    this.bindControls();
    this.bindRowPopulationHover();
    this.bindInfiniteScroll();
    this.refreshAll();

    this.hydrateSessionFromIndexedDb().then((didHydrate) => {
      if (didHydrate) {
        this.updateQuarterButtonLabels();
        this.syncMonthDropdown();
        this.refreshAll();
      }
    });

    window.addEventListener('cho:local-population-updated', () => {
      this.refreshAll();
    });
  }
  // END - init

  // START - populateFilterOptions: Populates Catchment and Antigen select controls from extracted constants
  populateFilterOptions() {
    const catchmentSel = document.getElementById('cho-nip-q-catchment-filter');
    if (catchmentSel) {
      catchmentSel.innerHTML = `<option value="ALL">Catchment: All (8)</option>` +
        NIP_CATCHMENTS.map((c) => `<option value="${this.escapeHtml(c)}">${this.escapeHtml(c)}</option>`).join('');
    }

    this.syncMonthDropdown();
  }
  // END - populateFilterOptions

  // START - updatePopPreviewCards: Updates KPI cards 3 & 4 with All Ages & Under 1 Local Pop for a barangay
  updatePopPreviewCards(brgyName) {
    const elAllVal = document.getElementById('cho-nip-q-stat-fic-val');
    const elAllSub = document.getElementById('cho-nip-q-stat-card3-sub');
    const elU1Val = document.getElementById('cho-nip-q-stat-cov-val');
    const elU1Sub = document.getElementById('cho-nip-q-stat-card4-sub');

    if (!brgyName) {
      const resetHint = '<span class="sm:hidden">Tap a barangay row</span><span class="hidden sm:inline" data-i18n="nip.common.hoverRow">Hover a barangay row</span>';
      if (elAllVal) elAllVal.textContent = '—';
      if (elAllSub) elAllSub.innerHTML = resetHint;
      if (elU1Val) elU1Val.textContent = '—';
      if (elU1Sub) elU1Sub.innerHTML = resetHint;
      return;
    }

    const allAgesData = Storage.nipPopulationCache?.get?.() || MOCK_NIP_POPULATION;
    const under1Data = Storage.nipUnderOnePopulationCache?.get?.() || MOCK_NIP_UNDER1_POPULATION;
    const allRow = this.findPopulationMatch(allAgesData?.rows || [], brgyName);
    const u1Row = this.findPopulationMatch(under1Data?.rows || [], brgyName);

    if (elAllVal) {
      elAllVal.textContent = allRow ? Number(allRow.nip_pop || 0).toLocaleString() : '—';
    }
    if (elAllSub) {
      elAllSub.textContent = allRow
        ? `${allRow.barangay}: ${Number(allRow.total_pop || 0).toLocaleString()}M / ${Number(allRow.household_pop || 0).toLocaleString()}F`
        : `${brgyName}: Not in Local Pop`;
    }

    if (elU1Val) {
      elU1Val.textContent = u1Row ? Number(u1Row.total || 0).toLocaleString() : '—';
    }
    if (elU1Sub) {
      elU1Sub.textContent = u1Row
        ? `${u1Row.barangay}: ${Number(u1Row.male || 0).toLocaleString()}M / ${Number(u1Row.female || 0).toLocaleString()}F`
        : `${brgyName}: Not in Under 1`;
    }
  }
  // END - updatePopPreviewCards

  // START - bindRowPopulationHover: Fetches and displays All Ages & Under 1 Local Pop on td/row hover
  bindRowPopulationHover() {
    if (!this.tbodyEl || this.tbodyEl.dataset.popHoverBound === '1') return;
    this.tbodyEl.dataset.popHoverBound = '1';

    let lastHoveredBrgy = null;

    this.tbodyEl.addEventListener('mouseover', (e) => {
      const td = e.target.closest('td');
      const tr = td?.closest('tr[data-q-barangay]');
      if (!td || !tr) return;

      const brgyName = tr.dataset.qBarangay || '';
      if (!brgyName || brgyName === lastHoveredBrgy) return;
      lastHoveredBrgy = brgyName;
      this.updatePopPreviewCards(brgyName);
    });

    this.tbodyEl.addEventListener('mouseleave', () => {
      lastHoveredBrgy = null;
      this.updatePopPreviewCards('');
    });
  }
  // END - bindRowPopulationHover

  // START - updateQuarterButtonLabels: Dynamically updates Q1-Q4 button labels based on populated months in tallies
  updateQuarterButtonLabels() {
    const shortMonth = (m) => String(m || '').slice(0, 3).toUpperCase();
    document.querySelectorAll('[data-nip-quarter-btn]').forEach((btn) => {
      const qKey = btn.dataset.nipQuarterBtn;
      if (!qKey || qKey === 'ANNUAL') return;

      const yrTallies = this.getYearTalliesBucket(this.activeYear);
      const qTallies = yrTallies?.[qKey] || {};
      const populatedMonths = Object.keys(qTallies).filter((m) => Object.keys(qTallies[m] || {}).length > 0);
      const fallbackMonths = QUARTER_MONTHS[qKey] || [];
      const months = populatedMonths.length ? populatedMonths : fallbackMonths;

      if (months.length > 1) {
        btn.textContent = `${qKey} (${shortMonth(months[0])}–${shortMonth(months[months.length - 1])})`;
      } else if (months.length === 1) {
        btn.textContent = `${qKey} (${shortMonth(months[0])})`;
      } else {
        btn.textContent = qKey;
      }
    });
  }
  // END - updateQuarterButtonLabels

  // START - syncMonthDropdown: Updates Month dropdown options whenever activeQuarter changes
  syncMonthDropdown() {
    const yearSel = document.getElementById('cho-nip-q-year-filter');
    if (yearSel) {
      this.activeYear = yearSel.value || this.activeYear;
    }

    const monthSel = document.getElementById('cho-nip-q-month-filter');
    if (!monthSel) return;

    const yrTallies = this.getYearTalliesBucket(this.activeYear);
    const qTallies = yrTallies?.[this.activeQuarter] || {};
    const populatedMonths = this.activeQuarter !== 'ANNUAL'
      ? Object.keys(qTallies).filter((m) => Object.keys(qTallies[m] || {}).length > 0)
      : [];
    const months = populatedMonths.length ? populatedMonths : (QUARTER_MONTHS[this.activeQuarter] || QUARTER_MONTHS.Q1);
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
        this.updateKpiCards();
        this.refreshTableOnly();
      });
    });

    const yearSel = document.getElementById('cho-nip-q-year-filter');
    if (yearSel) {
      this.activeYear = yearSel.value || this.activeYear;
      yearSel.addEventListener('change', () => {
        this.activeYear = yearSel.value || String(new Date().getFullYear());
        this.updateQuarterButtonLabels();
        this.syncMonthDropdown();
        this.refreshAll();
      });
    }

    const monthSel = document.getElementById('cho-nip-q-month-filter');
    monthSel?.addEventListener('change', () => {
      this.activeMonth = monthSel.value;
      this.refreshAll();
    });

    const catchmentSel = document.getElementById('cho-nip-q-catchment-filter');
    catchmentSel?.addEventListener('change', () => {
      this.activeCatchment = catchmentSel.value || 'ALL';
      this.updateKpiCards();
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

    // Delegated click handler: Edit button opens Encode drawer, Archive removes tally, clicking row opens View Antigen drawer
    const handleQuarterlyRowClick = (e) => {
      const editBtn = e.target.closest('[data-q-edit-brgy]');
      if (editBtn) {
        const brgyId = Number(editBtn.dataset.qEditBrgy);
        const qKey = editBtn.dataset.qEditQuarter || '';
        const mKey = editBtn.dataset.qEditMonth || this.activeMonth;
        window.CHO?.Drawers?.tallyEncode?.openForBarangay?.(brgyId, qKey, mKey, this.activeYear);
        return;
      }

      const archiveBtn = e.target.closest('[data-q-archive-brgy]');
      if (archiveBtn) {
        const brgyId = Number(archiveBtn.dataset.qArchiveBrgy);
        const qKey = archiveBtn.dataset.qArchiveQuarter || (this.activeQuarter === 'ANNUAL' ? 'Q1' : this.activeQuarter);
        const mKey = archiveBtn.dataset.qArchiveMonth || this.activeMonth;
        const brgyName = archiveBtn.dataset.qArchiveName || 'Barangay';
        this.archiveBarangayTally(brgyId, qKey, mKey, brgyName);
        return;
      }

      if (e.target.closest('[data-q-open-encode]')) {
        document.getElementById('cho-nip-q-btn-encode')?.click();
        return;
      }

      const rowEl = e.target.closest('[data-q-barangay]');
      if (rowEl && e.currentTarget === this.mobileRowsEl) {
        this.updatePopPreviewCards(rowEl.dataset.qBarangay || '');
      }

      if (this.activeTab === 'monthly') {
        const brgyEl = e.target.closest('[data-q-brgy-id]');
        if (!brgyEl) return;
        const brgyId = Number(brgyEl.dataset.qBrgyId);
        const matchedRow = this.filteredRows.find((item) => Number(item.barangay_id) === brgyId);
        if (matchedRow) {
          window.CHO?.Drawers?.tallyView?.openForRow?.(matchedRow);
        }
      }
    };

    this.tbodyEl.addEventListener('click', handleQuarterlyRowClick);
    this.mobileRowsEl?.addEventListener('click', handleQuarterlyRowClick);

    const mobileSortOpts = document.getElementById('cho-nip-q-mobile-sort-options');
    mobileSortOpts?.addEventListener('click', (e) => {
      const opt = e.target.closest('[data-q-mobile-sort]');
      if (!opt) return;
      const [key, dir] = String(opt.dataset.qMobileSort || 'row_index:asc').split(':');
      this.sortKey = key || 'row_index';
      this.sortDir = dir || 'asc';
      window.CHO?.Sidebar?.mobileShell?.closeSheet(false);
      this.refreshTableOnly();
    });
  }
  // END - bindControls

  // START - getMobileSortChoices: Returns sortable options tailored to the active Quarterly tab
  getMobileSortChoices() {
    if (this.activeTab === 'monthly') {
      return [
        { key: 'row_index', dir: 'asc', label: 'Default Order (#)' },
        { key: 'barangay', dir: 'asc', label: 'Barangay (A → Z)' },
        { key: 'pct', dir: 'desc', label: 'Coverage % (High → Low)' },
        { key: 'pct', dir: 'asc', label: 'Coverage % (Low → High)' },
        { key: 'total', dir: 'desc', label: 'Total (High → Low)' },
        { key: 'target', dir: 'desc', label: 'Monthly Target (High → Low)' }
      ];
    }
    if (this.activeTab === 'top' || this.activeTab === 'annual') {
      return [
        { key: 'row_index', dir: 'asc', label: 'Default Order (#)' },
        { key: 'barangay', dir: 'asc', label: 'Barangay (A → Z)' },
        { key: 'pct', dir: 'desc', label: 'Coverage % (High → Low)' },
        { key: 'total', dir: 'desc', label: 'Total (High → Low)' },
        { key: 'q_target', dir: 'desc', label: 'Target (High → Low)' },
        { key: 'total_pop', dir: 'desc', label: 'Total Pop (High → Low)' }
      ];
    }
    if (this.activeTab === 'hl') {
      return [
        { key: 'fic_pct', dir: 'desc', label: 'FIC % (High → Low)' },
        { key: 'fic_pct', dir: 'asc', label: 'FIC % (Low → High)' },
        { key: 'barangay', dir: 'asc', label: 'Barangay (A → Z)' },
        { key: 'dpt3_pct', dir: 'desc', label: 'DPT3 % (High → Low)' },
        { key: 'mcv1_pct', dir: 'desc', label: 'MCV1 % (High → Low)' }
      ];
    }
    return [
      { key: 'row_index', dir: 'asc', label: 'Default Order (#)' },
      { key: 'pct', dir: 'desc', label: 'Coverage % (High → Low)' },
      { key: 'total', dir: 'desc', label: 'Total (High → Low)' }
    ];
  }
  // END - getMobileSortChoices

  // START - renderMobileSortOptions: Renders mobile Sort bottom sheet options and syncs trigger label
  renderMobileSortOptions() {
    const listEl = document.getElementById('cho-nip-q-mobile-sort-options');
    const labelEl = document.getElementById('cho-nip-q-mobile-sort-label');
    const choices = this.getMobileSortChoices();
    const matched = choices.find((c) => c.key === this.sortKey && c.dir === this.sortDir);
    if (labelEl) {
      labelEl.textContent = matched ? matched.label : `${this.sortKey} (${this.sortDir.toUpperCase()})`;
    }
    if (!listEl) return;

    const checkSvg = '<svg class="w-4 h-4 text-cho-blue-800 dark:text-sky-300 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m5 13 4 4L19 7"/></svg>';
    listEl.innerHTML = choices.map((c) => {
      const active = c.key === this.sortKey && c.dir === this.sortDir;
      return `
        <button type="button"
                data-q-mobile-sort="${c.key}:${c.dir}"
                class="w-full min-h-[44px] flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left text-sm transition-colors cursor-pointer cho-pressable ${active ? 'bg-cho-blue-50 dark:bg-sky-950/60 text-cho-blue-900 dark:text-sky-200 font-bold' : 'text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-50 dark:hover:bg-slate-800'}">
          <span>${this.escapeHtml(c.label)}</span>
          ${active ? checkSvg : ''}
        </button>
      `;
    }).join('');
  }
  // END - renderMobileSortOptions

  // START - archiveBarangayTally: Archives (removes) a Barangay's tally for the active Year/Month and updates reports
  archiveBarangayTally(brgyId, qKey, mKey, brgyName = 'Barangay') {
    if (!brgyId) return;
    const yr = this.activeYear;
    if (!window.confirm(`Archive ${brgyName} tally for ${mKey} ${yr}?`)) return;

    const yrTallies = this.data?.talliesByYear?.[yr];
    if (yrTallies?.[qKey]?.[mKey]?.[brgyId]) {
      delete yrTallies[qKey][mKey][brgyId];
    }
    if (this.data?.assignedQuarters?.[yr]?.[mKey]?.[brgyId]) {
      delete this.data.assignedQuarters[yr][mKey][brgyId];
    }

    this.persistToStorage();
    this.refreshAll();

    ActivityLogger.log({
      action: 'Archived',
      target: `${yr} ${mKey} Tally`,
      where: `NIP Quarterly (${brgyName})`,
      module: 'NIP Quarterly'
    });
    Notifications.success?.(`Archived ${brgyName} (${mKey} ${yr}).`);
  }
  // END - archiveBarangayTally

  // START - updateQuarterButtonsUI: Highlights active Quarter pill
  updateQuarterButtonsUI() {
    document.querySelectorAll('[data-nip-quarter-btn]').forEach((btn) => {
      const active = btn.dataset.nipQuarterBtn === this.activeQuarter;
      btn.className = active
        ? 'px-3.5 py-1.5 text-xs font-bold rounded-lg bg-cho-blue-900 text-white shadow-xs transition-colors duration-150 cursor-pointer cho-pressable'
        : 'px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors duration-150 cursor-pointer cho-pressable';
    });
  }
  // END - updateQuarterButtonsUI

  // START - updateTabButtonsUI: Highlights active View tab pill
  updateTabButtonsUI() {
    document.querySelectorAll('[data-nip-tab-btn]').forEach((btn) => {
      const active = btn.dataset.nipTabBtn === this.activeTab;
      btn.className = active
        ? 'px-3.5 py-2 text-xs font-bold rounded-lg bg-emerald-600 text-white shadow-xs transition-colors duration-150 cursor-pointer whitespace-nowrap cho-pressable'
        : 'px-3.5 py-2 text-xs font-semibold rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors duration-150 cursor-pointer whitespace-nowrap cho-pressable';
    });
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
    const elCard1Label = document.getElementById('cho-nip-q-stat-card1-label');
    const elCard1Sub = document.getElementById('cho-nip-q-stat-card1-sub');
    const elBrgys = document.getElementById('cho-nip-q-stat-brgys-val');
    const elCatchment = document.getElementById('cho-nip-q-stat-catchment-val');
    const elCard2Sub = document.getElementById('cho-nip-q-stat-card2-sub');
    const elFic = document.getElementById('cho-nip-q-stat-fic-val');
    const elCov = document.getElementById('cho-nip-q-stat-cov-val');

    if (elBrgys) {
      if (this.activeTab === 'monthly') {
        if (elCard1Label) elCard1Label.textContent = 'Active Month';
        if (elCard1Sub) elCard1Sub.textContent = `${kpi.totalBarangays} Barangays • ${this.activeQuarter}`;
        elBrgys.textContent = this.activeMonth || 'JANUARY';
      } else {
        if (elCard1Label) elCard1Label.textContent = 'Active Barangays';
        if (elCard1Sub) elCard1Sub.textContent = '8 CHO Catchments';
        AppAnimations.counter.rollTo(elBrgys, kpi.totalBarangays, { duration: 600 });
      }
    }
    if (elCatchment) {
      elCatchment.textContent = this.activeCatchment === 'ALL' ? 'All (8 CHO)' : this.activeCatchment;
    }
    if (elCard2Sub) {
      elCard2Sub.textContent = `Target: ${kpi.targetSum.toLocaleString()}`;
    }
  }
  // END - updateKpiCards

  // START - refreshTableOnly: Computes rows for activeTab, filters, sorts, builds thead, and renders first batch
  refreshTableOnly() {
    let rawRows = [];
    if (this.activeTab === 'monthly') rawRows = this.computeMonthlyRows();
    else if (this.activeTab === 'top') rawRows = this.computeQuarterlyTopRows(false);
    else if (this.activeTab === 'annual') rawRows = this.computeQuarterlyTopRows(true);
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
        String(row.catchment || '').toLowerCase().includes(q) ||
        String(row.antigen || '').toLowerCase().includes(q)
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
    this.renderMobileSortOptions();
    this.renderedCount = 0;
    this.tbodyEl.innerHTML = '';
    if (this.mobileRowsEl) this.mobileRowsEl.innerHTML = '';
    if (this.scrollContainer) this.scrollContainer.scrollTop = 0;
    if (this.mobileScrollEl) this.mobileScrollEl.scrollTop = 0;

    if (this.filteredRows.length === 0) {
      const emptyColspan = this.activeTab === 'monthly' ? 10 : 9;
      const isEmptyMonthly = this.activeTab === 'monthly' && !this.searchQuery;
      const emptyMsg = isEmptyMonthly
        ? `No monthly tallies encoded yet for <strong>${this.escapeHtml(this.activeMonth)} ${this.escapeHtml(this.activeYear)}</strong>. Click <strong>Encode Monthly Tally</strong> to input barangay data.`
        : 'No matching records found.';
      this.tbodyEl.innerHTML = `<tr><td colspan="${emptyColspan}" class="px-4 py-10 text-center text-sm text-slate-500">${emptyMsg}</td></tr>`;
      if (this.mobileRowsEl) {
        this.mobileRowsEl.innerHTML = `
          <div class="px-4 py-10 text-center space-y-3">
            <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">${emptyMsg}</p>
            ${isEmptyMonthly ? `
              <button type="button" data-q-open-encode="1" class="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[#0c2854] hover:bg-[#091e40] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer cho-pressable">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg>
                <span>Encode Monthly Tally</span>
              </button>
            ` : ''}
          </div>
        `;
      }
    } else {
      this.renderNextBatch();
    }

    const countEl = document.getElementById('cho-nip-q-count-status');
    if (countEl) {
      const scopeTag = this.activeTab === 'annual' ? `JAN–DEC ${this.activeYear}` : (this.activeTab === 'monthly' ? `${this.activeMonth} ${this.activeYear}` : `${this.activeQuarter} ${this.activeYear}`);
      countEl.textContent = `Showing ${this.filteredRows.length} records (${scopeTag} • ${this.activeTab.toUpperCase()})`;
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
        { key: 'antigen', label: 'Antigen', align: 'left' },
        { key: 'male', label: 'Male', align: 'right' },
        { key: 'female', label: 'Female', align: 'right' },
        { key: 'total', label: 'Total', align: 'right' },
        { key: 'target', label: 'Monthly Target', align: 'right' },
        { key: 'pct', label: 'Coverage %', align: 'right' },
        { key: null, label: 'Action', align: 'center' }
      ];
    } else if (this.activeTab === 'top' || this.activeTab === 'annual') {
      const isAnn = this.activeTab === 'annual' || this.activeQuarter === 'ANNUAL';
      cols = [
        { key: 'row_index', label: '#', align: 'left' },
        { key: 'barangay', label: 'Barangay', align: 'left' },
        { key: 'catchment', label: 'Catchment', align: 'left' },
        { key: 'total_pop', label: 'Total Pop', align: 'right' },
        { key: 'q_target', label: isAnn ? 'Annual Target' : 'Q Target', align: 'right' },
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

  // START - formatCoverageBadge: Returns color-coded Flowbite pill for whole-number coverage percentage
  formatCoverageBadge(pct, decimals = 0) {
    const val = Number(pct || 0);
    const displayVal = decimals === 0 ? Math.round(val) : val.toFixed(decimals);
    let cls = 'bg-rose-100 text-rose-800';
    if (val >= 95) cls = 'bg-emerald-100 text-emerald-800';
    else if (val >= 80) cls = 'bg-amber-100 text-amber-800';
    return `<span class="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold ${cls}">${displayVal}%</span>`;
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
          <tr class="bg-white border-b border-slate-100 hover:bg-blue-50/70 transition-colors cursor-pointer" data-q-brgy-id="${r.barangay_id}" data-q-barangay="${this.escapeHtml(r.barangay)}" title="Click to view all antigens for ${this.escapeHtml(r.barangay)}">
            <td class="px-4 py-3 text-center font-mono text-xs text-slate-500">${r.row_index}</td>
            <td class="px-4 py-3 text-center font-bold text-slate-900 whitespace-nowrap bg-slate-50/80">${this.escapeHtml(r.barangay)}</td>
            <td class="px-4 py-3 text-center text-xs text-slate-600 whitespace-nowrap">${this.escapeHtml(r.catchment)}</td>
            <td class="px-4 py-3 text-center whitespace-nowrap bg-slate-50/80">
              <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-sky-100 text-sky-800">${this.escapeHtml(r.antigen)}</span>
            </td>
            <td class="px-4 py-3 text-center font-money text-slate-800">${r.male.toLocaleString()}</td>
            <td class="px-4 py-3 text-center font-money text-slate-800 bg-slate-50/80">${r.female.toLocaleString()}</td>
            <td class="px-4 py-3 text-center font-money font-bold text-cho-blue-900">${r.total.toLocaleString()}</td>
            <td class="px-4 py-3 text-center font-money text-slate-700 bg-slate-50/80">${Math.ceil(Number(r.target || 0)).toLocaleString()}</td>
            <td class="px-4 py-3 text-center">${this.formatCoverageBadge(r.pct)}</td>
            <td class="px-4 py-3 text-center whitespace-nowrap bg-slate-50/80">
              <div class="inline-flex items-center justify-center gap-1.5 flex-wrap sm:flex-nowrap">
                <button type="button" data-q-edit-brgy="${r.barangay_id}" data-q-edit-quarter="${this.escapeHtml(r.assigned_quarter || '')}" data-q-edit-month="${r.month}"
                        class="inline-flex items-center justify-center gap-1 px-2.5 py-1 text-xs font-semibold text-cho-blue-900 bg-sky-50 border border-sky-200/80 hover:text-white hover:bg-cho-blue-900 hover:border-cho-blue-900 rounded-lg cursor-pointer transition-colors">
                  <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
                  </svg>
                  <span>Encode</span>
                </button>
                <button type="button" data-q-archive-brgy="${r.barangay_id}" data-q-archive-quarter="${r.quarter}" data-q-archive-month="${r.month}" data-q-archive-name="${this.escapeHtml(r.barangay)}"
                        aria-label="Archive ${this.escapeHtml(r.barangay)} tally"
                        class="inline-flex items-center justify-center gap-1 px-2.5 py-1 text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200/80 hover:text-white hover:bg-rose-600 hover:border-rose-600 rounded-lg cursor-pointer transition-colors">
                  <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7h16m-1 0-.867 12.142A2 2 0 0 1 16.138 21H7.862a2 2 0 0 1-1.995-1.858L5 7m5 4h4M3 5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2H3V5Z"/>
                  </svg>
                  <span>Archive</span>
                </button>
              </div>
            </td>
          </tr>
        `;
      }

      if (this.activeTab === 'top' || this.activeTab === 'annual') {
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

    if (this.mobileRowsEl) {
      const barTone = (pct) => {
        const val = Number(pct || 0);
        if (val >= 95) return 'bg-emerald-500';
        if (val >= 80) return 'bg-amber-500';
        return 'bg-rose-500';
      };
      const tracerTone = (pct) => {
        const val = Number(pct || 0);
        if (val >= 95) return 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-800/70';
        if (val >= 80) return 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border-amber-200/80 dark:border-amber-800/70';
        return 'bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300 border-rose-200/80 dark:border-rose-800/70';
      };
      const rankPillTone = (rank) => {
        if (rank === 1) return 'bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200';
        if (rank === 2) return 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100';
        if (rank === 3) return 'bg-orange-100 dark:bg-orange-900/60 text-orange-800 dark:text-orange-200';
        return 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300';
      };

      const ledgerHtml = slice.map((r) => {
        if (this.activeTab === 'monthly') {
          const safeBrgy = this.escapeHtml(r.barangay);
          const pctNum = Math.round(Number(r.pct || 0));
          const barW = Math.min(100, Math.max(0, pctNum));
          const targetNum = Math.ceil(Number(r.target || 0));
          return `
            <div class="px-3.5 py-3 active:bg-blue-50/50 dark:active:bg-slate-800/70 transition-colors cursor-pointer"
                 data-q-brgy-id="${r.barangay_id}"
                 data-q-barangay="${safeBrgy}">
              <div class="flex items-start justify-between gap-2.5">
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5 min-w-0">
                    <span class="font-money text-[11px] font-bold text-slate-400 shrink-0">#${r.row_index}</span>
                    <h3 class="text-[14.5px] font-extrabold text-[#0b2a5b] dark:text-white leading-snug truncate">${safeBrgy}</h3>
                  </div>
                  <div class="flex flex-wrap items-center gap-1.5 mt-1">
                    <span class="text-[11px] font-medium text-slate-500 dark:text-slate-400">${this.escapeHtml(r.catchment)}</span>
                    <span class="text-slate-300 dark:text-slate-700" aria-hidden="true">&middot;</span>
                    <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10.5px] font-bold bg-sky-100 dark:bg-sky-900/60 text-sky-800 dark:text-sky-200">${this.escapeHtml(r.antigen)}</span>
                  </div>
                </div>
                <div class="shrink-0 text-right">
                  ${this.formatCoverageBadge(r.pct)}
                </div>
              </div>
              <div class="mt-2.5 space-y-1.5">
                <div class="flex items-center justify-between gap-2 text-[11.5px] font-money">
                  <span class="font-bold text-slate-800 dark:text-slate-100">${r.total.toLocaleString()} <span class="font-medium text-slate-400">/ ${targetNum.toLocaleString()} tgt</span></span>
                  <span class="text-slate-500 dark:text-slate-400 font-semibold">M ${r.male.toLocaleString()} &middot; F ${r.female.toLocaleString()}</span>
                </div>
                <div class="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div class="h-full rounded-full ${barTone(pctNum)}" style="width: ${barW}%"></div>
                </div>
              </div>
              <div class="mt-2.5 flex items-center justify-between gap-2">
                <span class="text-[11px] font-medium text-slate-400 dark:text-slate-500 inline-flex items-center gap-1">
                  <span>Tap for antigen breakdown</span>
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/></svg>
                </span>
                <div class="inline-flex items-center gap-1.5 shrink-0">
                  <button type="button" data-q-edit-brgy="${r.barangay_id}" data-q-edit-quarter="${this.escapeHtml(r.assigned_quarter || '')}" data-q-edit-month="${r.month}"
                          aria-label="Encode ${safeBrgy} tally"
                          class="inline-flex items-center justify-center gap-1 min-h-[38px] px-3 py-1.5 text-xs font-bold text-cho-blue-900 dark:text-sky-200 bg-sky-50 dark:bg-sky-950/60 border border-sky-200/80 dark:border-sky-800 hover:bg-cho-blue-900 hover:text-white rounded-xl cursor-pointer transition-colors cho-pressable">
                    <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                    <span>Encode</span>
                  </button>
                  <button type="button" data-q-archive-brgy="${r.barangay_id}" data-q-archive-quarter="${r.quarter}" data-q-archive-month="${r.month}" data-q-archive-name="${safeBrgy}"
                          aria-label="Archive ${safeBrgy} tally"
                          class="inline-flex items-center justify-center gap-1 min-h-[38px] px-3 py-1.5 text-xs font-bold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50 border border-rose-200/80 dark:border-rose-800 hover:bg-rose-600 hover:text-white rounded-xl cursor-pointer transition-colors cho-pressable">
                    <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7h16m-1 0-.867 12.142A2 2 0 0 1 16.138 21H7.862a2 2 0 0 1-1.995-1.858L5 7m5 4h4M3 5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2H3V5Z"/></svg>
                    <span>Archive</span>
                  </button>
                </div>
              </div>
            </div>
          `;
        }

        if (this.activeTab === 'top' || this.activeTab === 'annual') {
          const safeBrgy = this.escapeHtml(r.barangay);
          const pctNum = Math.round(Number(r.pct || 0));
          const barW = Math.min(100, Math.max(0, pctNum));
          const isAnn = this.activeTab === 'annual' || this.activeQuarter === 'ANNUAL';
          return `
            <div class="px-3.5 py-3 active:bg-blue-50/50 dark:active:bg-slate-800/70 transition-colors cursor-pointer"
                 data-q-barangay="${safeBrgy}">
              <div class="flex items-start justify-between gap-2.5">
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5 min-w-0">
                    <span class="font-money text-[11px] font-bold text-slate-400 shrink-0">#${r.row_index}</span>
                    <h3 class="text-[14.5px] font-extrabold text-[#0b2a5b] dark:text-white leading-snug truncate">${safeBrgy}</h3>
                  </div>
                  <p class="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">${this.escapeHtml(r.catchment)}</p>
                </div>
                <div class="shrink-0">${this.formatCoverageBadge(r.pct)}</div>
              </div>
              <div class="mt-2 space-y-1.5">
                <div class="flex items-center justify-between text-[11.5px] font-money">
                  <span class="font-bold text-slate-800 dark:text-slate-100">${r.total.toLocaleString()} <span class="font-medium text-slate-400">/ ${Number(r.q_target || 0).toFixed(1)} ${isAnn ? 'yr' : 'q'} tgt</span></span>
                  <span class="text-slate-500 dark:text-slate-400">${r.male.toLocaleString()}M &middot; ${r.female.toLocaleString()}F</span>
                </div>
                <div class="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div class="h-full rounded-full ${barTone(pctNum)}" style="width: ${barW}%"></div>
                </div>
              </div>
              <div class="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-money">
                <span>Total Pop: <strong class="text-slate-700 dark:text-slate-200">${Number(r.total_pop || 0).toLocaleString()}</strong></span>
                <span class="text-slate-400 dark:text-slate-500">Tap for pop preview</span>
              </div>
            </div>
          `;
        }

        if (this.activeTab === 'fhsis') {
          const pctNum = Math.round(Number(r.pct || 0));
          const barW = Math.min(100, Math.max(0, pctNum));
          const badgeCls = r.badgeTone === 'emerald'
            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
            : (r.badgeTone === 'amber' ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300' : 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300');
          return `
            <div class="px-3.5 py-3">
              <div class="flex items-start justify-between gap-2.5">
                <div class="min-w-0 flex-1">
                  <div class="flex items-start gap-1.5">
                    <span class="font-money text-[11px] font-bold text-slate-400 mt-0.5 shrink-0">#${r.row_index}</span>
                    <h3 class="text-[13.5px] font-extrabold text-[#0b2a5b] dark:text-white leading-snug">${this.escapeHtml(r.indicator)}</h3>
                  </div>
                </div>
                <div class="shrink-0">${this.formatCoverageBadge(r.pct)}</div>
              </div>
              <div class="mt-2 space-y-1.5">
                <div class="flex items-center justify-between text-[11.5px] font-money">
                  <span class="font-bold text-slate-800 dark:text-slate-100">${r.total.toLocaleString()} <span class="font-medium text-slate-400">/ ${r.eligible_pop.toLocaleString()} eligible</span></span>
                  <span class="text-slate-500 dark:text-slate-400">${r.male.toLocaleString()}M &middot; ${r.female.toLocaleString()}F</span>
                </div>
                <div class="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div class="h-full rounded-full ${barTone(pctNum)}" style="width: ${barW}%"></div>
                </div>
              </div>
              <div class="mt-2">
                <span class="inline-flex px-2 py-0.5 rounded-md text-[11px] font-semibold ${badgeCls}">${this.escapeHtml(r.interpretation)}</span>
              </div>
            </div>
          `;
        }

        const safeBrgy = this.escapeHtml(r.barangay);
        const tracers = [
          { label: 'DPT1', pct: Math.round(Number(r.dpt1_pct || 0)) },
          { label: 'DPT3', pct: Math.round(Number(r.dpt3_pct || 0)) },
          { label: 'MCV1', pct: Math.round(Number(r.mcv1_pct || 0)) },
          { label: 'MCV2', pct: Math.round(Number(r.mcv2_pct || 0)) },
          { label: 'FIC', pct: Math.round(Number(r.fic_pct || 0)) }
        ];
        return `
          <div class="px-3.5 py-3 active:bg-blue-50/50 dark:active:bg-slate-800/70 transition-colors cursor-pointer"
               data-q-barangay="${safeBrgy}">
            <div class="flex items-start justify-between gap-2.5">
              <div class="flex items-start gap-2 min-w-0 flex-1">
                <span class="shrink-0 inline-flex items-center justify-center min-w-[28px] px-1.5 py-0.5 rounded-lg font-money text-[11px] font-extrabold mt-0.5 ${rankPillTone(r.row_index)}">#${r.row_index}</span>
                <div class="min-w-0 flex-1">
                  <h3 class="text-[14.5px] font-extrabold text-[#0b2a5b] dark:text-white leading-snug truncate">${safeBrgy}</h3>
                  <p class="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5 font-money">${this.escapeHtml(r.catchment)} &middot; Target ${Number(r.q_target || 0).toFixed(1)}</p>
                </div>
              </div>
              <div class="shrink-0 text-right">
                <span class="block text-[9.5px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">FIC</span>
                ${this.formatCoverageBadge(r.fic_pct)}
              </div>
            </div>
            <div class="grid grid-cols-5 gap-1.5 mt-2.5">
              ${tracers.map((t) => `
                <div class="rounded-lg border px-1 py-1.5 text-center ${tracerTone(t.pct)}">
                  <span class="block text-[9.5px] font-bold uppercase tracking-wide opacity-80 leading-none">${t.label}</span>
                  <span class="block font-money text-[11.5px] font-extrabold leading-tight mt-0.5">${t.pct}%</span>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }).join('');

      this.mobileRowsEl.insertAdjacentHTML('beforeend', ledgerHtml);
    }
  }
  // END - renderNextBatch

  // START - bindInfiniteScroll: Observes bottom sentinels inside desktop & mobile scroll containers
  bindInfiniteScroll() {
    if (typeof IntersectionObserver === 'undefined') return;
    if (this.scrollContainer && this.sentinelEl) {
      if (this.scrollObserver) this.scrollObserver.disconnect();
      this.scrollObserver = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) this.renderNextBatch();
        },
        { root: this.scrollContainer, rootMargin: '120px', threshold: 0.01 }
      );
      this.scrollObserver.observe(this.sentinelEl);
    }
    if (this.mobileScrollEl && this.mobileSentinelEl) {
      if (this.mobileScrollObserver) this.mobileScrollObserver.disconnect();
      this.mobileScrollObserver = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) this.renderNextBatch();
        },
        { root: this.mobileScrollEl, rootMargin: '120px', threshold: 0.01 }
      );
      this.mobileScrollObserver.observe(this.mobileSentinelEl);
    }
  }
  // END - bindInfiniteScroll
}

// =============================================================================
// SUBCHILD CLASS 2: NipTallyEncodeDrawer
// Slide-over drawer (#drawer-nip-tally-encode) for encoding Male/Female tallies
// =============================================================================
const QUARTER_OPTIONS = [
  { value: 'Q1', label: 'Q1 (Jan–Mar)', meta: 'Quarter 1' },
  { value: 'Q2', label: 'Q2 (Apr–Jun)', meta: 'Quarter 2' },
  { value: 'Q3', label: 'Q3 (Jul–Sep)', meta: 'Quarter 3' },
  { value: 'Q4', label: 'Q4 (Oct–Dec)', meta: 'Quarter 4' }
];

export class NipTallyEncodeDrawer {
  constructor(tableController) {
    this.drawerId = 'drawer-nip-tally-encode';
    this.drawerEl = null;
    this.backdropEl = null;
    this.tableController = tableController;
    this.isOpen = false;
    this.isExpanded = false;
  }

  // START - init: Binds drawer triggers, searchable dropdowns, expand toggle, and form submission
  init() {
    this.drawerEl = document.getElementById(this.drawerId);
    if (!this.drawerEl) return;

    this.createBackdrop();
    this.populateQuarterSelect();
    this.populateMonthSelect();
    this.populateCatchmentSelect();
    this.populateBarangaySelect();
    this.bindDrawerExpand();
    this.bindEvents();
  }
  // END - init

  // START - createBackdrop: Creates dismissible translucent backdrop for the encode drawer
  createBackdrop() {
    let backdrop = document.getElementById(`${this.drawerId}-backdrop`);
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = `${this.drawerId}-backdrop`;
      backdrop.className = 'fixed inset-0 z-45 bg-slate-950/50 sm:backdrop-blur-xs transition-opacity duration-[180ms] ease-[var(--cho-ease-out)] opacity-0 pointer-events-none hidden';
      backdrop.addEventListener('click', () => this.hide());
      document.body.appendChild(backdrop);
    }
    this.backdropEl = backdrop;
  }
  // END - createBackdrop

  // START - bindSearchableDropdown: Shared tcl-add-barangay dropdown-menu controller for Quarter, Month, and Barangay
  bindSearchableDropdown({ hiddenId, searchId, toggleId, dropdownId, getItems, onSelect, onClear }) {
    const hiddenInput = document.getElementById(hiddenId);
    const searchInput = document.getElementById(searchId);
    const toggleBtn = document.getElementById(toggleId);
    const dropdown = document.getElementById(dropdownId);
    if (!hiddenInput || !searchInput || !dropdown) return;

    const renderList = (query = '') => {
      const q = query.trim().toLowerCase();
      const items = getItems();
      const matches = q
        ? items.filter((item) =>
            item.label.toLowerCase().includes(q) || (item.meta || '').toLowerCase().includes(q)
          )
        : items;

      dropdown.innerHTML = matches.length
        ? matches.map((item) => `
            <button type="button"
                    id="${dropdownId}-opt-${this.tableController.escapeHtml(item.value)}"
                    data-dropdown-val="${this.tableController.escapeHtml(item.value)}"
                    data-dropdown-label="${this.tableController.escapeHtml(item.label)}"
                    class="w-full text-left px-3.5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-between cursor-pointer">
              <span>${this.tableController.escapeHtml(item.label)}</span>
              <span class="text-xs text-slate-400 dark:text-slate-400">${this.tableController.escapeHtml(item.meta || '')}</span>
            </button>
          `).join('')
        : `<div id="${dropdownId}-empty" class="px-3.5 py-3 text-sm text-slate-400 text-center">No matching option found</div>`;

      dropdown.querySelectorAll('[data-dropdown-val]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.dataset.dropdownVal || '';
          const label = btn.dataset.dropdownLabel || '';
          hiddenInput.value = val;
          searchInput.value = label;
          dropdown.classList.add('hidden');
          onSelect?.(val, label);
        });
      });
    };

    searchInput.addEventListener('focus', () => {
      renderList('');
      dropdown.classList.remove('hidden');
    });

    searchInput.addEventListener('input', () => {
      if (searchInput.value.trim() === '') {
        hiddenInput.value = '';
        onClear?.();
      }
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
  }
  // END - bindSearchableDropdown

  // START - resolveQuarterForMonth: Maps any month name (JANUARY-DECEMBER) to its storage quarter bucket (Q1-Q4)
  resolveQuarterForMonth(month) {
    const m = String(month || '').toUpperCase();
    for (const qKey of ['Q1', 'Q2', 'Q3', 'Q4']) {
      if ((QUARTER_MONTHS[qKey] || []).includes(m)) return qKey;
    }
    return 'Q1';
  }
  // END - resolveQuarterForMonth

  // START - populateQuarterSelect: Binds optional Quarter radio chips (default None = Monthly only)
  populateQuarterSelect() {
    const hidden = document.getElementById('nip-tally-quarter-select');
    const hint = document.getElementById('nip-tally-quarter-selected-hint');
    const radios = document.querySelectorAll('input[name="nip_tally_quarter_radio"]');
    if (!radios.length) return;

    const updateHint = (val) => {
      if (!hint) return;
      hint.textContent = val ? `Assigned: ${val}` : 'None (Monthly Only)';
    };

    radios.forEach((radio) => {
      radio.addEventListener('change', () => {
        if (!radio.checked) return;
        const val = radio.value || '';
        if (hidden) hidden.value = val;
        updateHint(val);
        this.saveTallyDraft();
        this.syncDrawerMonthOptions(val || 'ANNUAL');
        this.renderAntigenInputs({ preserveDraft: true });
      });
    });

    updateHint(hidden?.value || '');
  }
  // END - populateQuarterSelect

  // START - populateMonthSelect: Binds searchable Month dropdown (all 12 months when Quarter is None)
  populateMonthSelect() {
    this.bindSearchableDropdown({
      hiddenId: 'nip-tally-month-select',
      searchId: 'nip-tally-month-search',
      toggleId: 'nip-tally-month-toggle',
      dropdownId: 'nip-tally-month-dropdown',
      getItems: () => {
        const q = document.getElementById('nip-tally-quarter-select')?.value || '';
        const months = q ? (QUARTER_MONTHS[q] || QUARTER_MONTHS.Q1) : QUARTER_MONTHS.ANNUAL;
        return months.map((m) => ({
          value: m,
          label: m,
          meta: q || this.resolveQuarterForMonth(m)
        }));
      },
      onSelect: () => {
        this.saveTallyDraft();
        this.renderAntigenInputs({ preserveDraft: true });
      }
    });
  }
  // END - populateMonthSelect

  // START - populateCatchmentSelect: Populates Catchment selector inside #drawer-nip-tally-encode and filters Barangays
  populateCatchmentSelect() {
    const sel = document.getElementById('nip-tally-catchment-select');
    if (!sel) return;

    sel.innerHTML = `<option value="ALL">All (${NIP_CATCHMENTS.length} CHO)</option>` +
      NIP_CATCHMENTS.map((c) => `<option value="${this.tableController.escapeHtml(c)}">${this.tableController.escapeHtml(c)}</option>`).join('');

    sel.addEventListener('change', () => {
      const selectedCatchment = sel.value || 'ALL';
      const bSel = document.getElementById('nip-tally-brgy-select');
      const bSearch = document.getElementById('nip-tally-brgy-search');

      if (selectedCatchment !== 'ALL' && bSel?.value) {
        const currentBrgy = (this.tableController.data?.barangays || []).find((b) => String(b.id) === String(bSel.value));
        if (currentBrgy && currentBrgy.catchment !== selectedCatchment) {
          bSel.value = '';
          if (bSearch) bSearch.value = '';
          this.updateBarangayMiniStats(null);
        }
      }

      this.saveTallyDraft();
      this.renderAntigenInputs({ preserveDraft: true });
    });
  }
  // END - populateCatchmentSelect

  // START - populateBarangaySelect: Binds searchable Barangay dropdown inside #drawer-nip-tally-encode
  populateBarangaySelect() {
    const data = this.tableController.loadFromStorage();
    const barangays = data.barangays || [];

    this.bindSearchableDropdown({
      hiddenId: 'nip-tally-brgy-select',
      searchId: 'nip-tally-brgy-search',
      toggleId: 'nip-tally-brgy-toggle',
      dropdownId: 'nip-tally-brgy-dropdown',
      getItems: () => {
        const catchment = document.getElementById('nip-tally-catchment-select')?.value || 'ALL';
        const filtered = catchment === 'ALL'
          ? barangays
          : barangays.filter((b) => b.catchment === catchment);
        return filtered.map((b) => ({
          value: String(b.id),
          label: b.name,
          meta: b.catchment || 'Marawi City'
        }));
      },
      onSelect: (brgyId) => {
        const match = barangays.find((b) => String(b.id) === String(brgyId));
        const cSel = document.getElementById('nip-tally-catchment-select');
        if (cSel && match?.catchment) {
          cSel.value = match.catchment;
        }
        this.updateBarangayMiniStats(Number(brgyId));
        this.renderAntigenInputs();
      },
      onClear: () => {
        this.updateBarangayMiniStats(null);
        this.renderAntigenInputs();
      }
    });
  }
  // END - populateBarangaySelect

  // START - updateBarangayMiniStats: Reveals and populates the 3 mini stat boxes when a Barangay is selected
  updateBarangayMiniStats(barangayId) {
    const wrap = document.getElementById('nip-tally-brgy-mini-stats');
    if (!wrap) return;

    if (!barangayId) {
      wrap.classList.add('hidden');
      return;
    }

    const brgy = (this.tableController.data?.barangays || []).find((b) => String(b.id) === String(barangayId));
    if (!brgy) {
      wrap.classList.add('hidden');
      return;
    }

    const allAgesData = Storage.nipPopulationCache?.get?.() || MOCK_NIP_POPULATION;
    const allRow = this.tableController.findPopulationMatch(allAgesData?.rows || [], brgy.name);
    const { qTarget, yearTarget } = this.tableController.getTargetsForBarangay(brgy);
    const monthlyTarget = this.tableController.getMonthlyTargetForBarangay(brgy);

    const elAllVal = document.getElementById('nip-tally-mini-stat-all-val');
    const elAllSub = document.getElementById('nip-tally-mini-stat-all-sub');
    const elQVal = document.getElementById('nip-tally-mini-stat-u1-val');
    const elQSub = document.getElementById('nip-tally-mini-stat-u1-sub');
    const elAnnualVal = document.getElementById('nip-tally-mini-stat-unknown-val');
    const elAnnualSub = document.getElementById('nip-tally-mini-stat-unknown-sub');

    if (elAllVal) {
      elAllVal.textContent = allRow ? Number(allRow.nip_pop || 0).toLocaleString() : '—';
    }
    if (elAllSub) {
      elAllSub.textContent = allRow
        ? `${allRow.barangay}: ${Number(allRow.total_pop || 0).toLocaleString()}M / ${Number(allRow.household_pop || 0).toLocaleString()}F`
        : `${brgy.name}: Not in Local Pop`;
    }

    if (elQVal) {
      elQVal.textContent = qTarget > 0 ? qTarget.toLocaleString() : '—';
    }
    if (elQSub) {
      elQSub.textContent = `${brgy.name}: Quarterly Target`;
    }

    if (elAnnualVal) {
      elAnnualVal.textContent = yearTarget > 0 ? yearTarget.toLocaleString() : '—';
    }
    if (elAnnualSub) {
      elAnnualSub.textContent = monthlyTarget > 0 ? `Monthly Target: ${Math.ceil(monthlyTarget).toLocaleString()}` : 'Monthly Target: —';
    }

    wrap.classList.remove('hidden');
  }
  // END - updateBarangayMiniStats

  // START - bindDrawerExpand: Toggles responsive drawer width between standard and expanded view
  bindDrawerExpand() {
    const expandBtn = document.getElementById('nip-tally-drawer-expand-btn');
    if (!expandBtn || !this.drawerEl) return;

    const standardClasses = ['sm:w-[600px]', 'md:w-[680px]', 'lg:w-[740px]'];
    const expandedClasses = ['sm:w-[92vw]', 'md:w-[920px]', 'lg:w-[1040px]'];

    expandBtn.addEventListener('click', () => {
      this.isExpanded = !this.isExpanded;
      if (this.isExpanded) {
        this.drawerEl.classList.remove(...standardClasses);
        this.drawerEl.classList.add(...expandedClasses);
      } else {
        this.drawerEl.classList.remove(...expandedClasses);
        this.drawerEl.classList.add(...standardClasses);
      }
    });
  }
  // END - bindDrawerExpand

  // START - bindEvents: Attaches open/close, live input recalculation, and save handlers
  bindEvents() {
    document.querySelectorAll(`[data-cho-drawer-target="${this.drawerId}"]`).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const q = this.tableController.activeQuarter === 'ANNUAL' ? 'Q1' : this.tableController.activeQuarter;
        const m = this.tableController.activeMonth;
        this.openForBarangay(null, q, m);
      });
    });

    document.querySelectorAll(`[data-cho-drawer-hide="${this.drawerId}"]`).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (btn.id === 'nip-tally-drawer-close-btn') {
          Storage.nipTallyDraftCache?.clear?.();
        }
        this.hide();
      });
    });

    const yearSel = document.getElementById('nip-tally-year-select');
    yearSel?.addEventListener('change', () => {
      this.saveTallyDraft();
      this.renderAntigenInputs({ preserveDraft: true });
    });

    const antigensList = document.getElementById('nip-tally-antigens-list');
    antigensList?.addEventListener('input', (e) => {
      const inp = e.target.closest('input[data-tally-ag]');
      if (!inp) return;
      const agId = Number(inp.dataset.tallyAg);
      this.updateAntigenRowComputed(agId);
      if (agId !== 17) {
        this.syncAutoFicInputs();
      }
      this.saveTallyDraft();
    });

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

  // START - syncDrawerMonthOptions: Syncs month hidden value and display input based on selected quarter
  syncDrawerMonthOptions(quarter, preferredMonth = null) {
    const mSel = document.getElementById('nip-tally-month-select');
    const mSearch = document.getElementById('nip-tally-month-search');
    const months = QUARTER_MONTHS[quarter] || QUARTER_MONTHS.Q1;
    const selected = preferredMonth && months.includes(preferredMonth) ? preferredMonth : months[0];
    if (mSel) mSel.value = selected;
    if (mSearch) mSearch.value = selected;
  }
  // END - syncDrawerMonthOptions

  // START - saveTallyDraft: Persists in-progress #nip-tally-antigens-list values for 3 minutes in sessionStorage
  saveTallyDraft() {
    const inputs = {};
    let hasAnyValue = false;
    document.querySelectorAll('#nip-tally-antigens-list input[data-tally-ag]').forEach((inp) => {
      const agId = inp.dataset.tallyAg;
      const sex = inp.dataset.tallySex;
      const val = Number(inp.value || 0);
      if (!inputs[agId]) inputs[agId] = [0, 0];
      if (sex === 'm') inputs[agId][0] = val;
      else inputs[agId][1] = val;
      if (val > 0) hasAnyValue = true;
    });

    if (!hasAnyValue) return;

    Storage.nipTallyDraftCache?.save?.({
      year: document.getElementById('nip-tally-year-select')?.value || this.tableController.activeYear,
      quarter: document.getElementById('nip-tally-quarter-select')?.value || '',
      month: document.getElementById('nip-tally-month-select')?.value || 'JANUARY',
      catchment: document.getElementById('nip-tally-catchment-select')?.value || 'ALL',
      barangayId: document.getElementById('nip-tally-brgy-select')?.value || '',
      barangayName: document.getElementById('nip-tally-brgy-search')?.value || '',
      inputs
    });
  }
  // END - saveTallyDraft

  // START - restoreTallyDraftToInputs: Re-applies cached 3-minute draft values into #nip-tally-antigens-list
  restoreTallyDraftToInputs(draft = null) {
    const activeDraft = draft || Storage.nipTallyDraftCache?.get?.();
    if (!activeDraft?.inputs) return false;
    Object.entries(activeDraft.inputs).forEach(([agId, pair]) => {
      if (!Array.isArray(pair)) return;
      const mInp = document.getElementById(`nip-tally-input-${agId}-m`);
      const fInp = document.getElementById(`nip-tally-input-${agId}-f`);
      if (mInp) mInp.value = String(Number(pair[0] || 0));
      if (fInp) fInp.value = String(Number(pair[1] || 0));
      this.updateAntigenRowComputed(Number(agId));
    });
    return true;
  }
  // END - restoreTallyDraftToInputs

  // START - openForBarangay: Opens the encode drawer pre-selected to Year, Month, optional Quarter (default None), and optional Barangay (restores 3-min draft if present)
  openForBarangay(barangayId, quarter = '', month = 'JANUARY', year = null) {
    const ySel = document.getElementById('nip-tally-year-select');
    const qSel = document.getElementById('nip-tally-quarter-select');
    const hint = document.getElementById('nip-tally-quarter-selected-hint');
    const bSel = document.getElementById('nip-tally-brgy-select');
    const bSearch = document.getElementById('nip-tally-brgy-search');

    const draft = !barangayId ? Storage.nipTallyDraftCache?.get?.() : null;
    const targetYear = String(draft?.year || year || this.tableController.activeYear || new Date().getFullYear());
    if (ySel) {
      ySel.value = targetYear;
      ySel.dispatchEvent(new Event('change', { bubbles: true }));
    }

    const assignedQ = barangayId ? (quarter || '') : (draft?.quarter || '');
    if (qSel) qSel.value = assignedQ;
    if (hint) hint.textContent = assignedQ ? `Assigned: ${assignedQ}` : 'None (Monthly Only)';
    document.querySelectorAll('input[name="nip_tally_quarter_radio"]').forEach((r) => {
      r.checked = r.value === assignedQ;
    });
    this.syncDrawerMonthOptions(assignedQ || 'ANNUAL', draft?.month || month);

    const cSel = document.getElementById('nip-tally-catchment-select');
    const resolvedBrgyId = barangayId || draft?.barangayId || null;
    if (resolvedBrgyId) {
      const match = (this.tableController.data?.barangays || []).find((b) => String(b.id) === String(resolvedBrgyId));
      if (cSel) cSel.value = match?.catchment || draft?.catchment || 'ALL';
      if (bSel) bSel.value = match ? String(match.id) : '';
      if (bSearch) bSearch.value = match ? match.name : (draft?.barangayName || '');
      this.updateBarangayMiniStats(match ? match.id : null);
    } else {
      if (cSel) cSel.value = draft?.catchment || (this.tableController.activeCatchment || 'ALL');
      if (bSel) bSel.value = '';
      if (bSearch) bSearch.value = '';
      this.updateBarangayMiniStats(null);
    }

    this.renderAntigenInputs({ preserveDraft: Boolean(draft) });
    this.show();
  }
  // END - openForBarangay

  // START - getSelectedExactQTarget: Returns Annual Target (or qTarget * 4 fallback) for % computation in #drawer-nip-tally-encode
  getSelectedExactQTarget() {
    const brgyId = Number(document.getElementById('nip-tally-brgy-select')?.value || 0);
    if (!brgyId) return 0;
    const brgy = (this.tableController.data?.barangays || []).find((b) => Number(b.id) === brgyId);
    if (!brgy) return 0;
    const { qTarget, yearTarget } = this.tableController.getTargetsForBarangay(brgy);
    return yearTarget > 0 ? yearTarget : (qTarget > 0 ? qTarget * 4 : 0);
  }
  // END - getSelectedExactQTarget

  // START - syncAutoFicInputs: Live-increments FIC (id 17) inputs when BCG (2) + PENTA (4/5/6) + (OPV (7/8/9) or MCV1 (15)) are entered
  syncAutoFicInputs() {
    const liveRec = {};
    document.querySelectorAll('#nip-tally-antigens-list input[data-tally-ag]').forEach((inp) => {
      const agId = Number(inp.dataset.tallyAg);
      const sex = inp.dataset.tallySex;
      if (!liveRec[agId]) liveRec[agId] = [0, 0];
      const val = Math.max(0, Math.round(Number(inp.value || 0)));
      if (sex === 'm') liveRec[agId][0] = val;
      else liveRec[agId][1] = val;
    });

    const [autoM, autoF] = computeAutoFicPair(liveRec);
    const ficMInp = document.getElementById('nip-tally-input-17-m');
    const ficFInp = document.getElementById('nip-tally-input-17-f');
    let changed = false;

    if (ficMInp && autoM > Number(ficMInp.value || 0)) {
      ficMInp.value = String(autoM);
      changed = true;
    }
    if (ficFInp && autoF > Number(ficFInp.value || 0)) {
      ficFInp.value = String(autoF);
      changed = true;
    }

    if (changed) {
      this.updateAntigenRowComputed(17);
    }
  }
  // END - syncAutoFicInputs

  // START - updateAntigenRowComputed: Recomputes read-only Total and rounded % for a single antigen row from Male/Female inputs
  updateAntigenRowComputed(agId) {
    const maleInp = document.getElementById(`nip-tally-input-${agId}-m`);
    const femaleInp = document.getElementById(`nip-tally-input-${agId}-f`);
    const totalEl = document.getElementById(`nip-tally-total-${agId}`);
    const pctEl = document.getElementById(`nip-tally-pct-${agId}`);
    if (!maleInp || !femaleInp) return;

    const male = Math.max(0, Math.round(Number(maleInp.value || 0)));
    const female = Math.max(0, Math.round(Number(femaleInp.value || 0)));
    const total = male + female;
    const qTargetExact = this.getSelectedExactQTarget();
    const pct = qTargetExact > 0 ? Math.round((total / qTargetExact) * 100) : 0;

    if (totalEl) totalEl.textContent = total.toLocaleString();
    if (pctEl) pctEl.innerHTML = this.tableController.formatCoverageBadge(pct, 0);
  }
  // END - updateAntigenRowComputed

  // START - renderAntigenInputs: Renders 18 Male/Female input pairs + auto-calculated Total and rounded % columns (preserves 3-min draft if requested)
  renderAntigenInputs(options = {}) {
    const container = document.getElementById('nip-tally-antigens-list');
    const ySel = document.getElementById('nip-tally-year-select');
    const qSel = document.getElementById('nip-tally-quarter-select');
    const mSel = document.getElementById('nip-tally-month-select');
    const bSel = document.getElementById('nip-tally-brgy-select');
    if (!container || !qSel || !mSel || !bSel) return;

    const yr = ySel?.value || this.tableController.activeYear || String(new Date().getFullYear());
    const m = mSel.value || 'JANUARY';
    const q = qSel.value || this.resolveQuarterForMonth(m);
    const brgyId = Number(bSel.value || 0);
    const qTargetExact = this.getSelectedExactQTarget();
    const draft = options.preserveDraft ? Storage.nipTallyDraftCache?.get?.() : null;

    container.innerHTML = NIP_ANTIGENS.map((ag) => {
      const storedPair = brgyId ? this.tableController.getTallyPair(q, m, brgyId, ag.id, yr) : [0, 0];
      const draftPair = draft?.inputs?.[ag.id];
      const [male, female] = Array.isArray(draftPair) ? draftPair : storedPair;
      const total = Number(male) + Number(female);
      const pct = qTargetExact > 0 ? Math.round((total / qTargetExact) * 100) : 0;
      return `
        <div id="nip-tally-antigen-row-${ag.id}" class="grid grid-cols-12 items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700">
          <div id="nip-tally-antigen-label-${ag.id}" class="col-span-4 text-xs font-semibold text-slate-800 dark:text-slate-100 truncate" title="${this.tableController.escapeHtml(ag.label)}">
            ${this.tableController.escapeHtml(ag.label)}
          </div>
          <div id="nip-tally-male-wrap-${ag.id}" class="col-span-2">
            <input type="number" min="0" id="nip-tally-input-${ag.id}-m" data-tally-ag="${ag.id}" data-tally-sex="m" value="${male}"
                   class="w-full px-2 py-1.5 text-xs font-mono text-right bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100 rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600"
                   aria-label="${this.tableController.escapeHtml(ag.name)} Male" />
          </div>
          <div id="nip-tally-female-wrap-${ag.id}" class="col-span-2">
            <input type="number" min="0" id="nip-tally-input-${ag.id}-f" data-tally-ag="${ag.id}" data-tally-sex="f" value="${female}"
                   class="w-full px-2 py-1.5 text-xs font-mono text-right bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100 rounded-lg focus:ring-cho-blue-600 focus:border-cho-blue-600"
                   aria-label="${this.tableController.escapeHtml(ag.name)} Female" />
          </div>
          <div id="nip-tally-total-wrap-${ag.id}" class="col-span-2 text-right">
            <span id="nip-tally-total-${ag.id}" data-tally-total="${ag.id}"
                  class="inline-block px-2 py-1 text-xs font-mono font-bold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg select-none">
              ${total.toLocaleString()}
            </span>
          </div>
          <div id="nip-tally-pct-wrap-${ag.id}" class="col-span-2 text-right">
            <span id="nip-tally-pct-${ag.id}" data-tally-pct="${ag.id}" class="select-none">
              ${this.tableController.formatCoverageBadge(pct, 0)}
            </span>
          </div>
        </div>
      `;
    }).join('');
  }
  // END - renderAntigenInputs

  // START - saveTallies: Saves Male/Female tallies by Year/Quarter/Month to Storage.nipQuarterlyCache and recalculates all reports
  saveTallies() {
    const yr = document.getElementById('nip-tally-year-select')?.value || this.tableController.activeYear || String(new Date().getFullYear());
    const m = document.getElementById('nip-tally-month-select')?.value || 'JANUARY';
    const rawQ = document.getElementById('nip-tally-quarter-select')?.value || '';
    const q = rawQ || this.resolveQuarterForMonth(m);
    const brgyId = Number(document.getElementById('nip-tally-brgy-select')?.value || 0);

    if (!brgyId) {
      Notifications.warning?.('Please select a Barangay first.');
      document.getElementById('nip-tally-brgy-search')?.focus();
      return;
    }

    const data = this.tableController.data;
    if (!data.talliesByYear) data.talliesByYear = {};
    if (!data.talliesByYear[yr]) data.talliesByYear[yr] = {};
    if (!data.talliesByYear[yr][q]) data.talliesByYear[yr][q] = {};
    if (!data.talliesByYear[yr][q][m]) data.talliesByYear[yr][q][m] = {};
    const record = {};

    document.querySelectorAll('#nip-tally-antigens-list input[data-tally-ag]').forEach((inp) => {
      const agId = Number(inp.dataset.tallyAg);
      const sex = inp.dataset.tallySex;
      const val = Math.max(0, Math.round(Number(inp.value || 0)));
      if (!record[agId]) record[agId] = [0, 0];
      if (sex === 'm') record[agId][0] = val;
      else record[agId][1] = val;
    });

    const [ficM, ficF] = computeAutoFicPair(record);
    if (ficM > 0 || ficF > 0) {
      record[17] = [ficM, ficF];
    }

    const cleaned = {};
    Object.entries(record).forEach(([agId, [male, female]]) => {
      if (male > 0 || female > 0) cleaned[agId] = [male, female];
    });
    data.talliesByYear[yr][q][m][brgyId] = cleaned;
    if (!data.assignedQuarters) data.assignedQuarters = {};
    if (!data.assignedQuarters[yr]) data.assignedQuarters[yr] = {};
    if (!data.assignedQuarters[yr][m]) data.assignedQuarters[yr][m] = {};
    if (rawQ) {
      data.assignedQuarters[yr][m][brgyId] = rawQ;
    } else {
      delete data.assignedQuarters[yr][m][brgyId];
    }

    this.tableController.activeYear = yr;
    this.tableController.activeQuarter = q;
    this.tableController.activeMonth = m;
    this.tableController.persistToStorage();
    const yearFilterEl = document.getElementById('cho-nip-q-year-filter');
    if (yearFilterEl) {
      yearFilterEl.value = yr;
      yearFilterEl.dispatchEvent(new Event('change', { bubbles: true }));
    }

    this.tableController.updateQuarterButtonsUI();
    this.tableController.updateQuarterButtonLabels();
    this.tableController.syncMonthDropdown();
    this.tableController.refreshAll();
    Storage.nipTallyDraftCache?.clear?.();
    this.hide();

    const brgyName = data.barangays.find((b) => b.id === brgyId)?.name || 'Barangay';
    const encodedCount = Object.keys(cleaned).length;
    const totalDoses = Object.values(cleaned).reduce((sum, [mVal, fVal]) => sum + mVal + fVal, 0);
    ActivityLogger.log({
      action: 'Edited',
      target: `${yr} ${q} ${m} Tallies (${encodedCount} antigens, ${totalDoses} total doses)`,
      where: `NIP Quarterly (${brgyName})`,
      module: 'NIP Quarterly'
    });
    Notifications.success?.(`Saved ${m} ${yr} (${q}) tallies for ${brgyName}. All quarterly reports recalculated.`);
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

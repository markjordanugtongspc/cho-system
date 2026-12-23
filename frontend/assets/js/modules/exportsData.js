/**
 * CHO MARAWI PORTAL - EXPORTS DATA & PREVIEW MODULE
 * Aggregates live/mock portal datasets (Dashboard, Local Population, Regional Population,
 * and Quarterly Reports) into Print, Excel (.xlsx), and CSV previews & downloads.
 *
 * Architecture: OOP Subchild Pattern with explicit START / END comments.
 */

import { Storage } from './storage.js';
import { Notifications } from './notifications.js';
import { Charts } from './charts.js';
import {
  MOCK_NIP_DASHBOARD,
  MOCK_NIP_POPULATION,
  MOCK_NIP_UNDER1_POPULATION,
  MOCK_NIP_REGIONAL_POPULATION,
  MOCK_NIP_REGIONAL_UNDER1_POPULATION,
  MOCK_NIP_NEWBORNS_RECORDS
} from './nipMockData.js';
import { NIP_ANTIGENS, MOCK_NIP_QUARTERLY_DATA } from './nipQuarterlyMockData.js';

// =============================================================================
// SUBCHILD CLASS 1: ExportsMockAggregator
// Pulls and normalizes datasets from Storage caches or mock data fallbacks
// =============================================================================
// START - ExportsMockAggregator
export class ExportsMockAggregator {
  // START - escapeCsvCell: Properly quotes a value for RFC-4180 CSV output
  escapeCsvCell(value) {
    const str = String(value ?? '');
    if (/[",\r\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }
  // END - escapeCsvCell

  // START - getQuarterMonths: Resolves month names for the selected quarter filter
  getQuarterMonths(quarter) {
    const map = {
      Q1: ['JANUARY', 'FEBRUARY', 'MARCH'],
      Q2: ['APRIL', 'MAY', 'JUNE'],
      Q3: ['JULY', 'AUGUST', 'SEPTEMBER'],
      Q4: ['OCTOBER', 'NOVEMBER', 'DECEMBER']
    };
    if (quarter === 'ANNUAL') {
      return Object.entries(map).flatMap(([q, months]) => months.map((m) => ({ q, m })));
    }
    return (map[quarter] || map.Q1).map((m) => ({ q: quarter, m }));
  }
  // END - getQuarterMonths

  // START - resolveLocalTargets: Resolves Q Target, Annual Target, and Monthly Target (qTarget / 3) from Local Population cache
  resolveLocalTargets(brgy, popData, u1Data) {
    const norm = (v) => String(v || '').toLowerCase().replace(/\b(proper|host|bo\.?)\b/g, '').replace(/[^a-z0-9]/g, '');
    const targetName = norm(brgy?.name);
    const u1Row = (u1Data?.rows || []).find((r) => {
      const rn = norm(r.barangay);
      return rn && (rn === targetName || rn.includes(targetName) || targetName.includes(rn));
    });
    const popRow = (popData?.rows || []).find((r) => {
      const rn = norm(r.barangay);
      return rn && (rn === targetName || rn.includes(targetName) || targetName.includes(rn));
    });

    const yearTarget = Math.round(Number(u1Row?.annual_target ?? popRow?.nip_target ?? brgy?.year_target ?? 0));
    const explicitQ = u1Row?.q_target ?? popRow?.q_target;
    const qTarget = explicitQ !== undefined && explicitQ !== null && Number(explicitQ) > 0
      ? Math.round(Number(explicitQ))
      : (yearTarget > 0 ? Math.round(yearTarget / 4) : Math.round(Number(brgy?.q_target || 0)));
    const monthTarget = yearTarget > 0
      ? Math.ceil(yearTarget / 12)
      : (qTarget > 0 ? Math.ceil(qTarget / 3) : Math.ceil(Number(brgy?.month_target || 0)));
    return { qTarget, yearTarget, monthTarget };
  }
  // END - resolveLocalTargets

  // START - getYearTallies: Extracts year-scoped tally dictionary from Storage.nipQuarterlyCache
  getYearTallies(qData, year) {
    const yr = String(year || new Date().getFullYear());
    if (qData?.talliesByYear?.[yr]) return qData.talliesByYear[yr];
    if (String(qData?.year || '') === yr && qData?.tallies) return qData.tallies;
    return {};
  }
  // END - getYearTallies

  // START - getTallyPair: Extracts [male, female] from a year tally bucket, auto-computing FIC (id 17) when applicable
  getTallyPair(tallies, quarter, month, barangayId, antigenId) {
    const rec = tallies?.[quarter]?.[month]?.[barangayId];
    if (!rec || typeof rec !== 'object') return [0, 0];
    if (Number(antigenId) === 17) {
      const getSex = (agId, sexIdx) => {
        const pair = rec?.[agId];
        return Array.isArray(pair) ? Math.max(0, Number(pair[sexIdx] || 0)) : 0;
      };
      const computeForSex = (sexIdx) => {
        const bcg = getSex(2, sexIdx);
        const penta = Math.max(getSex(4, sexIdx), getSex(5, sexIdx), getSex(6, sexIdx));
        const opv = Math.max(getSex(7, sexIdx), getSex(8, sexIdx), getSex(9, sexIdx));
        const third = Math.max(opv, getSex(15, sexIdx));
        const autoFic = (bcg > 0 && penta > 0 && third > 0) ? Math.min(bcg, penta, third) : 0;
        return Math.max(getSex(17, sexIdx), autoFic);
      };
      return [computeForSex(0), computeForSex(1)];
    }
    const pair = rec[antigenId];
    if (!Array.isArray(pair)) return [0, 0];
    return [Number(pair[0] || 0), Number(pair[1] || 0)];
  }
  // END - getTallyPair

  // START - resolvePeriodMonthPairs: Resolves exact { q, m } list for monthly (any month of the year), quarterly, or annual modes
  resolvePeriodMonthPairs(periodMode, quarter = 'Q1', month = 'JANUARY') {
    if (periodMode === 'annual') {
      return this.getQuarterMonths('ANNUAL');
    }
    if (periodMode === 'monthly') {
      const targetMonth = String(month || 'JANUARY').toUpperCase();
      return this.getQuarterMonths('ANNUAL').filter((p) => p.m === targetMonth);
    }
    return this.getQuarterMonths(quarter);
  }
  // END - resolvePeriodMonthPairs

  // START - buildFhsisM1Sheet: Builds the official FHSIS M1 18-antigen report structure (Projected Pop from Regional, tallies merged across encoded barangays)
  buildFhsisM1Sheet(popData, u1Data, qData, options = {}) {
    const periodMode = options.periodMode || 'quarterly';
    const year = String(options.qYear || qData?.year || new Date().getFullYear());
    const quarter = periodMode === 'annual' ? 'ANNUAL' : (options.quarter || 'Q1');
    const monthFilter = periodMode === 'monthly' ? (options.month || 'JANUARY') : 'ALL';
    const catchmentFilter = options.catchment || 'ALL';

    const monthPairs = this.resolvePeriodMonthPairs(periodMode, quarter, monthFilter);

    const tallies = this.getYearTallies(qData, year);
    const barangays = (qData?.barangays || []).filter(
      (b) => catchmentFilter === 'ALL' || b.catchment === catchmentFilter
    );
    const regData = options.regData || Storage.nipRegionalPopulationCache?.get?.() || MOCK_NIP_REGIONAL_POPULATION;
    const projectedPop = (regData?.rows || []).reduce((s, r) => s + Number(r.nip_pop || r.total_pop || 0), 0)
      || (popData?.rows || []).reduce((s, r) => s + Number(r.nip_pop || r.total_pop || 0), 0);
    const eligiblePop = Math.round(
      barangays.reduce((s, b) => {
        const t = this.resolveLocalTargets(b, popData, u1Data);
        if (periodMode === 'annual') return s + t.yearTarget;
        if (periodMode === 'monthly') return s + t.monthTarget;
        return s + t.qTarget;
      }, 0)
    );
    const monthLabel = periodMode === 'monthly'
      ? monthFilter
      : (periodMode === 'annual' ? 'ANNUAL (JAN-DEC)' : monthPairs.map((p) => p.m).join(' - '));
    const sheetSuffix = periodMode === 'monthly' ? monthFilter.slice(0, 3) : (periodMode === 'annual' ? 'ANNUAL' : quarter);

    const antigenRows = NIP_ANTIGENS.map((ag) => {
      let male = 0;
      let female = 0;
      for (const brgy of barangays) {
        for (const { q, m } of monthPairs) {
          const [mVal, fVal] = this.getTallyPair(tallies, q, m, brgy.id, ag.id);
          male += mVal;
          female += fVal;
        }
      }
      const total = male + female;
      const isFic = ag.id === 17;
      const ePop = isFic ? eligiblePop : '';
      const pct = isFic && eligiblePop > 0 ? `${Math.round((total / eligiblePop) * 100)}%` : '';
      return {
        id: ag.id,
        label: ag.label,
        eligiblePop: ePop,
        male,
        female,
        total,
        pct,
        interpretation: '',
        recommendations: ''
      };
    });

    return {
      id: `fhsis_m1_${periodMode}`,
      isFhsisTemplate: true,
      sheetName: `FHSIS M1 (${sheetSuffix})`,
      monthLabel,
      yearLabel: year,
      catchmentLabel: catchmentFilter === 'ALL' ? '' : catchmentFilter,
      cityName: 'MARAWI_CITY',
      projectedPop,
      eligiblePop,
      headers: ['Indicators (Col. 1)', 'Eligible Population (Col. 2)', 'Male (Col. 3)', 'Female (Col. 4)', 'Total (Col. 5)', '% (Col. 6)', 'Interpretation (Col. 7)', 'Recommendations / Actions to be taken (Col. 8)'],
      rows: antigenRows.map((r) => [r.label, r.eligiblePop, r.male, r.female, r.total, r.pct, r.interpretation, r.recommendations]),
      antigenRows
    };
  }
  // END - buildFhsisM1Sheet

  // START - buildUnderOneSheet: Builds Under 1 (Babies) population sheet with Sex filter (both | male | female)
  buildUnderOneSheet(u1Data, scopeLabel = 'Local', popSex = 'both') {
    const rows = (u1Data?.rows || []).map((r, idx) => {
      const annual = Number(r.annual_target ?? r.annual_pop ?? 0);
      const qTarget = Math.round(Number(r.q_target ?? (annual > 0 ? annual / 4 : 0)));
      const base = [idx + 1, r.psgc10 || '', r.barangay || ''];
      if (popSex === 'both' || popSex === 'male') base.push(Number(r.male || 0));
      if (popSex === 'both' || popSex === 'female') base.push(Number(r.female || 0));
      base.push(Number(r.total || 0), qTarget, annual);
      return base;
    });
    const headers = ['#', 'PSGC10', 'Barangay / Locality'];
    if (popSex === 'both' || popSex === 'male') headers.push('Male (Under 1)');
    if (popSex === 'both' || popSex === 'female') headers.push('Female (Under 1)');
    headers.push('Under 1 Total', 'Q Target', 'Annual Target');

    return {
      id: `${scopeLabel.toLowerCase()}_under1`,
      sheetName: `${scopeLabel} Under 1`,
      headers,
      rows
    };
  }
  // END - buildUnderOneSheet

  // START - buildNewbornsSheet: Builds filtered Newborns (TCL) sheet by Sex, Age, Year & Date range
  buildNewbornsSheet(options = {}) {
    const sexFilter = options.nbSex || 'ALL';
    const ageFilter = options.nbAge || 'ALL';
    const yearFilter = options.nbYear || 'ALL';
    const fromDate = options.nbFrom || '';
    const toDate = options.nbTo || '';
    const childIdFilter = String(options.nbChildId || 'ALL');

    const raw = Array.isArray(MOCK_NIP_NEWBORNS_RECORDS) ? MOCK_NIP_NEWBORNS_RECORDS : [];
    const filtered = raw.filter((rec) => {
      if (childIdFilter !== 'ALL' && String(rec.id) !== childIdFilter) return false;
      const sex = rec.sex || (rec.id % 2 === 0 ? 'Female' : 'Male');
      if (sexFilter !== 'ALL' && sex !== sexFilter) return false;

      const age = Number(rec.age_months ?? 0);
      if (ageFilter === '0-5' && (age < 0 || age > 5)) return false;
      if (ageFilter === '6-11' && (age < 6 || age > 11)) return false;
      if (ageFilter === '12-59' && (age < 12 || age > 59)) return false;

      const regDate = String(rec.reg_date || '');
      if (yearFilter !== 'ALL' && !regDate.startsWith(yearFilter)) return false;
      if (fromDate && regDate < fromDate) return false;
      if (toDate && regDate > toDate) return false;
      return true;
    });

    const rows = filtered.map((rec, idx) => {
      const sex = rec.sex || (rec.id % 2 === 0 ? 'Female' : 'Male');
      return [
        idx + 1,
        rec.id,
        rec.child || `Child #${rec.id}`,
        rec.barangay || '',
        rec.reg_date || '',
        `${rec.age_months ?? 0} mos`,
        sex,
        rec.imm1?.hepa?.status || '—',
        rec.imm1?.bcg?.status || '—',
        rec.imm2?.dpt?.[0]?.status || '—',
        rec.imm2?.mcv1?.[0]?.status || '—',
        rec.imm2?.mcv2?.[0]?.status || '—'
      ];
    });

    return {
      id: 'newborns_tcl',
      sheetName: 'Newborns (TCL)',
      headers: ['#', 'Record ID', 'Child Name', 'Barangay', 'Reg Date', 'Age', 'Sex', 'HepB', 'BCG', 'DPT1', 'MCV1', 'MCV2'],
      rows
    };
  }
  // END - buildNewbornsSheet

  // START - buildDashboardSheet: Builds Dashboard Summary KPI sheet rows
  buildDashboardSheet(popData, regData, qData) {
    const dash = Storage.nipDashboardStats?.get?.() || MOCK_NIP_DASHBOARD || {};
    const localRows = popData?.rows || [];
    const regionalRows = regData?.rows || [];
    const localTotal = localRows.reduce((s, r) => s + Number(r.nip_pop || r.total_pop || 0), 0);
    const localAnnualTarget = localRows.reduce((s, r) => s + Number(r.nip_target || 0), 0);
    const regTotal = regionalRows.reduce((s, r) => s + Number(r.nip_pop || r.total_pop || 0), 0);
    const qBrgys = qData?.barangays || [];

    return {
      id: 'dashboard',
      sheetName: 'Dashboard Summary',
      headers: ['Metric', 'Value', 'Source', 'Notes'],
      rows: [
        ['Local Barangays (Master Registry)', localRows.length, popData?.source_file || 'NIP Population', 'All Ages registry count'],
        ['Local Total Population (All Ages)', localTotal, popData?.source_file || 'NIP Population', 'Sum of barangay population'],
        ['Local Annual Target (Under 1)', Math.round(localAnnualTarget), popData?.source_file || 'NIP Population', 'Eligible immunization target'],
        ['Regional Barangays', regionalRows.length, regData?.source_file || 'Regional Population', 'Regional eligible list'],
        ['Regional Total Population', regTotal, regData?.source_file || 'Regional Population', 'Sum of regional population'],
        ['Quarterly Tracked Barangays', qBrgys.length, qData?.source_file || 'Quarterly Tallies', 'Active in Q1–Q4 report engine'],
        ['Dashboard Active Workbook', dash?.source_file || 'Mock Snapshot', 'NIP Dashboard', `Year ${qData?.year || new Date().getFullYear()}`]
      ]
    };
  }
  // END - buildDashboardSheet

  // START - buildPopulationSheet: Builds Local Population (All Ages) sheet rows respecting Sex filter
  buildPopulationSheet(popData, u1Data, popSex = 'both') {
    const rows = (popData?.rows || []).map((r, idx) => {
      const annual = Number(r.nip_target || 0);
      const qTarget = Math.round(Number(r.q_target ?? (annual > 0 ? annual / 4 : 0)));
      const u1Match = (u1Data?.rows || []).find(
        (u) => String(u.barangay || '').toLowerCase() === String(r.barangay || '').toLowerCase()
      );
      const base = [idx + 1, r.psgc10 || '', r.barangay || ''];
      if (popSex === 'both' || popSex === 'male') base.push(Number(r.total_pop || 0));
      if (popSex === 'both' || popSex === 'female') base.push(Number(r.household_pop || 0));
      base.push(Number(r.nip_pop || 0), Number(u1Match?.total || 0), qTarget, annual);
      return base;
    });

    const headers = ['#', 'PSGC10', 'Barangay / Locality'];
    if (popSex === 'both' || popSex === 'male') headers.push('Male');
    if (popSex === 'both' || popSex === 'female') headers.push('Female');
    headers.push('All Ages Total', 'Under 1 Total', 'Q Target', 'Annual Target');

    return {
      id: 'population',
      sheetName: 'Local Population',
      headers,
      rows
    };
  }
  // END - buildPopulationSheet

  // START - buildRegionalSheet: Builds Regional Population sheet rows respecting Sex filter
  buildRegionalSheet(regData, popSex = 'both') {
    const rows = (regData?.rows || []).map((r, idx) => {
      const annual = Number(r.nip_target || 0);
      const qTarget = Math.round(Number(r.q_target ?? (annual > 0 ? annual / 4 : 0)));
      const base = [idx + 1, r.psgc10 || '', r.barangay || ''];
      if (popSex === 'both' || popSex === 'male') base.push(Number(r.total_pop || 0));
      if (popSex === 'both' || popSex === 'female') base.push(Number(r.household_pop || 0));
      base.push(Number(r.nip_pop || 0), qTarget, annual);
      return base;
    });

    const headers = ['#', 'PSGC10', 'Barangay / Locality'];
    if (popSex === 'both' || popSex === 'male') headers.push('Male');
    if (popSex === 'both' || popSex === 'female') headers.push('Female');
    headers.push('All Ages Total', 'Q Target', 'Annual Target');

    return {
      id: 'regional',
      sheetName: 'Regional Population',
      headers,
      rows
    };
  }
  // END - buildRegionalSheet

  // START - buildQuarterlySheet: Builds Quarterly TOP & Target rollup sheet rows (Monthly / Quarterly / Annual + Year & Catchment)
  buildQuarterlySheet(popData, u1Data, qData, options = {}) {
    const periodMode = options.periodMode || 'quarterly';
    const year = String(options.qYear || qData?.year || new Date().getFullYear());
    const quarter = periodMode === 'annual' ? 'ANNUAL' : (options.quarter || 'Q1');
    const monthFilter = periodMode === 'monthly' ? (options.month || 'JANUARY') : 'ALL';
    const catchmentFilter = options.catchment || 'ALL';

    const monthPairs = this.resolvePeriodMonthPairs(periodMode, quarter, monthFilter);

    const tallies = this.getYearTallies(qData, year);
    const barangays = (qData?.barangays || []).filter(
      (b) => catchmentFilter === 'ALL' || b.catchment === catchmentFilter
    );

    const rows = barangays.map((brgy, idx) => {
      let male = 0;
      let female = 0;
      for (const { q, m } of monthPairs) {
        const [mVal, fVal] = this.getTallyPair(tallies, q, m, brgy.id, 17); // 17 = FIC
        male += mVal;
        female += fVal;
      }
      const total = male + female;
      const t = this.resolveLocalTargets(brgy, popData, u1Data);
      const rawTarget = periodMode === 'annual'
        ? t.yearTarget
        : (periodMode === 'monthly' ? t.monthTarget : t.qTarget);
      const target = periodMode === 'monthly' ? Math.ceil(rawTarget) : Number(rawTarget.toFixed ? rawTarget.toFixed(1) : rawTarget);
      const pct = target > 0 ? `${Math.round((total / target) * 100)}%` : '0%';
      return [
        idx + 1,
        brgy.name || '',
        brgy.catchment || '',
        periodMode === 'monthly' ? `${monthFilter} ${year}` : `${quarter} ${year}`,
        Number(brgy.total_pop || 0),
        target,
        male,
        female,
        total,
        pct
      ];
    });

    const periodTag = periodMode === 'monthly' ? monthFilter.slice(0, 3) : (periodMode === 'annual' ? 'ANNUAL' : quarter);
    return {
      id: `quarterly_${periodMode}`,
      sheetName: `TOP (${periodTag})`,
      headers: ['#', 'Barangay', 'Catchment', 'Period', 'Total Pop', periodMode === 'annual' ? 'Year Target' : (periodMode === 'monthly' ? 'Month Target' : 'Q Target'), 'FIC Male', 'FIC Female', 'FIC Total', 'FIC %'],
      rows
    };
  }
  // END - buildQuarterlySheet

  // START - collect: Assembles ONLY the active single category sheets & summary metadata
  collect(config = {}) {
    const category = config.category || 'regional';
    const popScope = config.popScope || 'both';
    const popSex = config.popSex || 'both';
    const qPeriods = Array.isArray(config.qPeriods) && config.qPeriods.length > 0 ? config.qPeriods : ['quarterly'];
    const qYear = config.qYear || String(new Date().getFullYear());
    const quarter = config.quarter || 'Q1';
    const qFormat = config.qFormat || 'both';
    const chartsDay = config.chartsDay || '';
    const selectedCharts = Array.isArray(config.charts) && config.charts.length > 0
      ? config.charts
      : ['outpatient', 'barangay', 'services', 'antigens'];

    const popData = Storage.nipPopulationCache?.get?.() || MOCK_NIP_POPULATION;
    const u1Data = Storage.nipUnderOnePopulationCache?.get?.() || MOCK_NIP_UNDER1_POPULATION;
    const regData = Storage.nipRegionalPopulationCache?.get?.() || MOCK_NIP_REGIONAL_POPULATION;
    const regU1Data = Storage.nipRegionalUnderOneCache?.get?.() || MOCK_NIP_REGIONAL_UNDER1_POPULATION;
    const qData = Storage.nipQuarterlyCache?.get?.() || MOCK_NIP_QUARTERLY_DATA;

    const sheets = [];
    let categoryLabel = 'Regional Population';

    if (category === 'all') {
      categoryLabel = 'All / General Report (Complete)';
      if (popScope === 'all_ages' || popScope === 'both') sheets.push(this.buildPopulationSheet(popData, u1Data, popSex));
      if (popScope === 'under_1' || popScope === 'both') sheets.push(this.buildUnderOneSheet(u1Data, 'Local', popSex));
      if (popScope === 'all_ages' || popScope === 'both') sheets.push(this.buildRegionalSheet(regData, popSex));
      if (popScope === 'under_1' || popScope === 'both') sheets.push(this.buildUnderOneSheet(regU1Data, 'Regional', popSex));
      sheets.push(this.buildNewbornsSheet(config));
      sheets.push(this.buildFhsisM1Sheet(popData, u1Data, qData, { ...config, periodMode: qPeriods[0] || 'quarterly', qYear, regData }));
      sheets.push(this.buildQuarterlySheet(popData, u1Data, qData, { ...config, periodMode: qPeriods[0] || 'quarterly', qYear, regData }));
    } else if (category === 'regional') {
      categoryLabel = `Regional Population (${popSex === 'both' ? 'Male & Female' : popSex})`;
      if (popScope === 'all_ages' || popScope === 'both') sheets.push(this.buildRegionalSheet(regData, popSex));
      if (popScope === 'under_1' || popScope === 'both') sheets.push(this.buildUnderOneSheet(regU1Data, 'Regional', popSex));
    } else if (category === 'population') {
      categoryLabel = `Local Population (${popSex === 'both' ? 'Male & Female' : popSex})`;
      if (popScope === 'all_ages' || popScope === 'both') sheets.push(this.buildPopulationSheet(popData, u1Data, popSex));
      if (popScope === 'under_1' || popScope === 'both') sheets.push(this.buildUnderOneSheet(u1Data, 'Local', popSex));
    } else if (category === 'charts') {
      categoryLabel = chartsDay ? `Dashboard Charts (${chartsDay})` : 'Dashboard Charts (Overall)';
      sheets.push(this.buildDashboardSheet(popData, regData, qData));
    } else if (category === 'quarterly') {
      const periodTags = qPeriods.map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' + ');
      categoryLabel = `Quarterly (${periodTags} • ${qYear})`;
      qPeriods.forEach((periodMode) => {
        const opts = { ...config, periodMode, qYear, regData };
        if (qFormat === 'fhsis_m1' || qFormat === 'both') {
          sheets.push(this.buildFhsisM1Sheet(popData, u1Data, qData, opts));
        }
        if (qFormat === 'top' || qFormat === 'both') {
          sheets.push(this.buildQuarterlySheet(popData, u1Data, qData, opts));
        }
      });
    } else if (category === 'newborns') {
      categoryLabel = 'Newborns (TCL)';
      sheets.push(this.buildNewbornsSheet(config));
    }

    const totalRows = sheets.reduce((sum, s) => sum + s.rows.length, 0);

    const now = new Date();
    const datePart = now.toLocaleDateString('en-US', {
      timeZone: 'Asia/Manila',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    }).toUpperCase();
    const timePart = now.toLocaleTimeString('en-US', {
      timeZone: 'Asia/Manila',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
    return {
      generatedAt: `${datePart} • ${timePart} GMT+08`,
      category,
      categoryLabel,
      quarter,
      qYear,
      chartsDay,
      selectedCharts,
      nbPrintMode: config.nbPrintMode || 'table',
      sheets,
      totalRows
    };
  }
  // END - collect

  // START - toCsvString: Flattens collected sheets into a single view-only CSV string
  toCsvString(bundle) {
    const lines = [];
    for (const sheet of bundle.sheets) {
      lines.push(`# SECTION: ${sheet.sheetName} (${sheet.rows.length} rows)`);
      lines.push(sheet.headers.map((h) => this.escapeCsvCell(h)).join(','));
      for (const row of sheet.rows) {
        lines.push(row.map((cell) => this.escapeCsvCell(cell)).join(','));
      }
      lines.push('');
    }
    return lines.join('\n').trim();
  }
  // END - toCsvString
}
// END - ExportsMockAggregator

// =============================================================================
// SUBCHILD CLASS 2: ExportsPreviewRenderer
// Renders Print, Excel Grid, and CSV Text-Field previews inside /exports/
// =============================================================================
// START - ExportsPreviewRenderer
export class ExportsPreviewRenderer {
  constructor() {
    this.activeSheetId = null;
  }

  // START - escapeHtml: Safely escapes dynamic text for innerHTML templates
  escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  // END - escapeHtml

  // START - colLetter: Converts zero-based index to Excel column letter (A, B, ..., Z, AA)
  colLetter(index) {
    let n = index;
    let label = '';
    while (n >= 0) {
      label = String.fromCharCode((n % 26) + 65) + label;
      n = Math.floor(n / 26) - 1;
    }
    return label;
  }
  // END - colLetter

  // START - formatPrintHeaderCell: Maps table column headers to colored SVG icons matching NIP/population
  formatPrintHeaderCell(header) {
    const raw = String(header ?? '').trim();
    const h = raw.toUpperCase();
    let icon = '';

    if (/\bMALE\b|COL\.?\s*3/.test(h) && !/FEMALE/.test(h)) {
      icon = '<svg class="w-3.5 h-3.5 text-sky-400 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 2a1.5 1.5 0 1 0 0 3h1.379l-3.09 3.09a6.5 6.5 0 1 0 2.121 2.121L19 7.121V8.5a1.5 1.5 0 0 0 3 0V3.5A1.5 1.5 0 0 0 20.5 2h-5ZM10.5 18a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Z"/></svg>';
    } else if (/FEMALE|COL\.?\s*4/.test(h)) {
      icon = '<svg class="w-3.5 h-3.5 text-pink-400 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a6.5 6.5 0 0 0-1.5 12.826V17H9a1.5 1.5 0 0 0 0 3h1.5v1.5a1.5 1.5 0 0 0 3 0V20H15a1.5 1.5 0 0 0 0-3h-1.5v-2.174A6.5 6.5 0 0 0 12 2Zm0 3a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z"/></svg>';
    } else if (/BARANGAY|LOCALITY|ADDRESS|CATCHMENT/.test(h)) {
      icon = '<svg class="w-3.5 h-3.5 text-teal-300 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M10.707 2.293a1 1 0 0 0-1.414 0l-7 7a1 1 0 0 0 1.414 1.414L4 10.414V17a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-6.586l.293.293a1 1 0 0 0 1.414-1.414l-7-7Z"/></svg>';
    } else if (/ALL AGES|TOTAL|POPULATION|ELIGIBLE|COL\.?\s*5/.test(h)) {
      icon = '<svg class="w-3.5 h-3.5 text-emerald-400 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M13 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM18 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM14 15a4 4 0 0 0-8 0v3h8v-3ZM6 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM16 18v-3a5.972 5.972 0 0 0-.75-2.906A3.005 3.005 0 0 1 19 15v3h-3ZM4.75 12.094A5.973 5.973 0 0 0 4 15v3H1v-3a3 3 0 0 1 3.75-2.906Z"/></svg>';
    } else if (/TARGET|Q\s*TARGET/.test(h)) {
      icon = '<svg class="w-3.5 h-3.5 text-sky-300 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm0-3a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-3a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" clip-rule="evenodd"/></svg>';
    } else if (/PSGC|CODE/.test(h)) {
      icon = '<svg class="w-3.5 h-3.5 text-amber-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"/></svg>';
    } else if (/DATE|YEAR|MONTH|BIRTH|REG/.test(h)) {
      icon = '<svg class="w-3.5 h-3.5 text-indigo-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>';
    } else if (/CHILD|NAME|MOTHER|GUARDIAN|INFANT/.test(h)) {
      icon = '<svg class="w-3.5 h-3.5 text-cyan-300 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.465 14.493a1.23 1.23 0 0 0 .41 1.412A9.957 9.957 0 0 0 10 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 0 0-13.074.003Z"/></svg>';
    } else if (/SEX/.test(h)) {
      icon = '<svg class="w-3.5 h-3.5 text-fuchsia-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 0v10m-3-3h6"/></svg>';
    } else if (/STATUS|FIC|CIC|COMPLETED/.test(h)) {
      icon = '<svg class="w-3.5 h-3.5 text-lime-300 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clip-rule="evenodd"/></svg>';
    } else if (/%|COV|RATE|PCT/.test(h)) {
      icon = '<svg class="w-3.5 h-3.5 text-yellow-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 5 5 19M9 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm10 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"/></svg>';
    } else if (/ANTIGEN|INDICATOR|VACCINE|BCG|OPV|IPV|PCV|MCV|HEPB|DPT/.test(h)) {
      icon = '<svg class="w-3.5 h-3.5 text-rose-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>';
    }

    return `<span class="inline-flex items-center gap-1.5">${icon}<span>${this.escapeHtml(raw)}</span></span>`;
  }
  // END - formatPrintHeaderCell

  // START - formatPrintBodyCell: Adds colored pill badges for Sex, Status/FIC, and Coverage % cells
  formatPrintBodyCell(cell, header) {
    const val = String(cell ?? '').trim();
    const h = String(header ?? '').toUpperCase();
    const vUpper = val.toUpperCase();

    if (/SEX/.test(h)) {
      if (vUpper === 'MALE' || vUpper === 'M') {
        return `<span class="inline-flex items-center px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide bg-sky-600 text-white rounded-none shadow-2xs">${this.escapeHtml(val)}</span>`;
      }
      if (vUpper === 'FEMALE' || vUpper === 'F') {
        return `<span class="inline-flex items-center px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide bg-pink-600 text-white rounded-none shadow-2xs">${this.escapeHtml(val)}</span>`;
      }
    }

    if (/STATUS|FIC|CIC|COMPLETED|INJECT|IMMUN/.test(h) && val !== '' && !/^\d+$/.test(val)) {
      if (/INJECT|COMPLETE|FIC|YES|DONE|FULL|GIVEN/.test(vUpper)) {
        return `<span class="inline-flex items-center px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide bg-emerald-600 text-white rounded-none shadow-2xs">${this.escapeHtml(val)}</span>`;
      }
      if (/NOT\s*YET|PENDING|INCOMPLETE|FOLLOW|NO\b|MISSING/.test(vUpper)) {
        return `<span class="inline-flex items-center px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide bg-amber-500 text-white rounded-none shadow-2xs">${this.escapeHtml(val)}</span>`;
      }
    }

    // Fallback badge detection for standalone "Injected" / "Not Yet" cells in any Newborns column
    if (vUpper === 'INJECTED' || vUpper === 'COMPLETED') {
      return `<span class="inline-flex items-center px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide bg-emerald-600 text-white rounded-none shadow-2xs">${this.escapeHtml(val)}</span>`;
    }
    if (vUpper === 'NOT YET' || vUpper === 'PENDING') {
      return `<span class="inline-flex items-center px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide bg-amber-500 text-white rounded-none shadow-2xs">${this.escapeHtml(val)}</span>`;
    }

    if ((/%|COV|PCT/.test(h) || /^\d+(\.\d+)?%$/.test(val)) && /\d/.test(val)) {
      const num = parseFloat(val);
      if (Number.isFinite(num)) {
        const cls = num >= 95
          ? 'bg-emerald-600 text-white'
          : num >= 80
            ? 'bg-amber-500 text-white'
            : 'bg-rose-600 text-white';
        return `<span class="inline-flex items-center px-2 py-0.5 text-[10px] font-extrabold rounded-none ${cls}">${this.escapeHtml(val)}</span>`;
      }
    }

    return this.escapeHtml(val);
  }
  // END - formatPrintBodyCell

  // START - buildNewbornChildCardsHtml: Renders Page 1 with full child personal info + vertical vaccine table directly below (flows naturally across pages)
  buildNewbornChildCardsHtml(sheet, rows) {
    const headers = sheet.headers || [];
    const findIdx = (rx) => headers.findIndex((h) => rx.test(String(h || '').toUpperCase()));

    const idxId = findIdx(/RECORD\s*ID|^ID$|^#$/);
    const idxChild = findIdx(/CHILD|NAME|INFANT/);
    const idxBrgy = findIdx(/BARANGAY|LOCALITY|ADDRESS/);
    const idxReg = findIdx(/REG\s*DATE|DATE/);
    const idxAge = findIdx(/\bAGE\b/);
    const idxSex = findIdx(/\bSEX\b/);

    const metaSet = new Set([idxId, idxChild, idxBrgy, idxReg, idxAge, idxSex, 0].filter((i) => i >= 0));
    const vaccineCols = headers
      .map((h, i) => ({ label: String(h || ''), idx: i }))
      .filter(({ idx }) => !metaSet.has(idx));

    return `
      <div class="space-y-5">
        ${rows.map((row, rIdx) => {
          const recId = idxId >= 0 ? String(row[idxId] ?? '') : String(row[0] ?? rIdx + 1);
          const childName = idxChild >= 0 ? String(row[idxChild] ?? `Child Record #${recId}`) : `Child Record #${recId}`;
          const brgy = idxBrgy >= 0 ? String(row[idxBrgy] ?? '—') : '—';
          const regDate = idxReg >= 0 ? String(row[idxReg] ?? '—') : '—';
          const age = idxAge >= 0 ? String(row[idxAge] ?? '—') : '—';
          const sexRaw = idxSex >= 0 ? String(row[idxSex] ?? '—') : '—';
          const sexBadge = this.formatPrintBodyCell(sexRaw, 'SEX');

          const totalInjected = vaccineCols.filter(({ idx }) => /INJECT|COMPLETE|YES|DONE|GIVEN/i.test(String(row[idx] ?? ''))).length;
          const totalVax = vaccineCols.length;
          const isComplete = totalVax > 0 && totalInjected === totalVax;
          const statusBadge = isComplete
            ? '<span class="inline-flex items-center px-2.5 py-0.5 text-[10px] font-extrabold uppercase bg-emerald-600 text-white rounded-none">FULLY INJECTED</span>'
            : `<span class="inline-flex items-center px-2.5 py-0.5 text-[10px] font-extrabold uppercase bg-amber-500 text-white rounded-none">${totalInjected}/${totalVax} INJECTED</span>`;

          const pageBreakCls = rIdx > 0 ? 'print:break-before-page' : '';

          return `
            <div class="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-none p-4 sm:p-5 space-y-4 ${pageBreakCls}">
              <!-- Top Header: Full Child Personal Information -->
              <div class="flex flex-wrap items-start justify-between gap-2 border-b-2 border-cho-blue-900 dark:border-sky-500 pb-2.5">
                <div class="min-w-0">
                  <div class="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Personal Immunization Data Sheet &bull; Record #${this.escapeHtml(recId)}</div>
                  <h4 class="text-lg font-black text-cho-blue-900 dark:text-sky-300 uppercase truncate">${this.escapeHtml(childName)}</h4>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  ${sexBadge}
                  ${statusBadge}
                </div>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3">
                <div><span class="block text-[9.5px] font-bold uppercase text-slate-400">Barangay</span><span class="font-bold text-slate-800 dark:text-slate-100">${this.escapeHtml(brgy)}</span></div>
                <div><span class="block text-[9.5px] font-bold uppercase text-slate-400">Registration Date</span><span class="font-bold text-slate-800 dark:text-slate-100">${this.escapeHtml(regDate)}</span></div>
                <div><span class="block text-[9.5px] font-bold uppercase text-slate-400">Age</span><span class="font-bold text-slate-800 dark:text-slate-100">${this.escapeHtml(age)}</span></div>
                <div><span class="block text-[9.5px] font-bold uppercase text-slate-400">Record ID</span><span class="font-money font-bold text-slate-800 dark:text-slate-100">${this.escapeHtml(recId)}</span></div>
              </div>

              <!-- Directly below on the same page: Vertical Immunization Status Table (auto-flows to next page if long) -->
              <div class="overflow-x-auto border border-slate-300 dark:border-slate-700">
                <table class="w-full text-xs text-center border-collapse">
                  <thead class="bg-cho-blue-900 text-white uppercase text-[10px]">
                    <tr>
                      <th class="px-3 py-2 font-bold border-r border-cho-blue-800 w-12">#</th>
                      <th class="px-3 py-2 font-bold border-r border-cho-blue-800 text-left">${this.formatPrintHeaderCell('Vaccine / Antigen')}</th>
                      <th class="px-3 py-2 font-bold">${this.formatPrintHeaderCell('Status')}</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-200 dark:divide-slate-700 bg-white dark:bg-slate-900">
                    ${vaccineCols.map(({ label, idx }, vIdx) => `
                      <tr class="odd:bg-white even:bg-slate-50/70 dark:odd:bg-slate-900 dark:even:bg-slate-800/50 break-inside-avoid">
                        <td class="px-3 py-2 font-money text-slate-500 border-r border-slate-200 dark:border-slate-700">${vIdx + 1}</td>
                        <td class="px-3 py-2 text-left font-bold text-slate-800 dark:text-slate-100 border-r border-slate-200 dark:border-slate-700">${this.escapeHtml(label)}</td>
                        <td class="px-3 py-2 text-center">${this.formatPrintBodyCell(row[idx], 'STATUS')}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }
  // END - buildNewbornChildCardsHtml

  // START - renderPrintPreview: Populates #cho-exports-print-sheet KPIs & sections
  renderPrintPreview(bundle, previewLimit = '25') {
    const dateEl = document.getElementById('cho-exports-print-date');
    const scopeEl = document.getElementById('cho-exports-print-scope');
    const totalEl = document.getElementById('cho-exports-print-total-rows');
    const kpisEl = document.getElementById('cho-exports-print-kpis');
    const sectionsEl = document.getElementById('cho-exports-print-sections');
    if (!sectionsEl) return;

    const scopeLabel = bundle.categoryLabel || 'Local Population';

    if (dateEl) dateEl.textContent = bundle.generatedAt;
    if (scopeEl) scopeEl.textContent = scopeLabel;
    if (totalEl) totalEl.textContent = bundle.totalRows.toLocaleString();

    const kpiThemes = [
      'bg-[#0f3b82] border-[#0b2a5b] text-white',
      'bg-[#007a64] border-[#006347] text-white',
      'bg-[#d97706] border-[#b45309] text-white',
      'bg-[#be123c] border-[#9f1239] text-white',
      'bg-[#0284c7] border-[#0369a1] text-white',
      'bg-[#4338ca] border-[#3730a3] text-white'
    ];

    if (kpisEl) {
      const totalSheets = bundle.sheets.length;
      kpisEl.innerHTML = bundle.sheets.map((s, idx) => {
        const theme = kpiThemes[idx % kpiThemes.length];
        const spanFull = totalSheets % 2 === 1 && idx === totalSheets - 1 ? 'col-span-2' : '';
        return `
          <div class="p-4 sm:p-5 rounded-none border ${theme} ${spanFull} shadow-xs flex flex-col justify-between min-h-[104px]">
            <div class="text-[11px] font-bold uppercase tracking-wider text-white/90 truncate">${this.escapeHtml(s.sheetName)}</div>
            <div class="text-2xl sm:text-3xl font-black font-money text-white tracking-tight mt-1">${s.rows.length.toLocaleString()}</div>
            <div class="text-[11px] font-medium text-white/80 mt-0.5">rows ready to export</div>
          </div>
        `;
      }).join('');
    }

    const isCenteredCol = (hdr) => /SEX|STATUS|FIC|CIC|COMPLETED|INJECT|HEPB|BCG|DPT|OPV|IPV|PCV|MCV|%|COV|PCT/.test(String(hdr || '').toUpperCase());

    const limitNum = previewLimit === 'ALL' ? Infinity : Number(previewLimit || 15);
    sectionsEl.innerHTML = bundle.sheets.map((sheet, sheetIdx) => {
      const slice = sheet.rows.slice(0, limitNum);
      const hiddenCount = Math.max(0, sheet.rows.length - slice.length);
      const pageBreakCls = sheetIdx > 0 ? 'print:break-before-page print:pt-4' : '';
      const isNewbornsSheet = /NEWBORN|TCL/i.test(sheet.sheetName);
      const useNbCards = isNewbornsSheet && (bundle.nbPrintMode === 'cards');
      const sectionCls = isNewbornsSheet && !useNbCards ? 'cho-print-newborns' : '';
      const bodyHtml = useNbCards
        ? this.buildNewbornChildCardsHtml(sheet, slice)
        : `
          <div class="w-full overflow-x-auto border border-slate-300 dark:border-slate-700 rounded-none print:overflow-visible">
            <table class="w-full text-[11px] text-center border-collapse table-auto print:text-[9px]">
              <thead class="bg-cho-blue-900 text-white uppercase text-[9.5px] leading-tight">
                <tr>
                  ${sheet.headers.map((h) => `<th class="px-2 py-2 font-bold border-r border-cho-blue-800 last:border-r-0 break-words align-middle text-center">${this.formatPrintHeaderCell(h)}</th>`).join('')}
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200 dark:divide-slate-700 bg-white dark:bg-slate-900">
                ${slice.map((row) => `
                  <tr class="odd:bg-white even:bg-slate-50/70 dark:odd:bg-slate-900 dark:even:bg-slate-800/50 hover:bg-sky-50/60 dark:hover:bg-slate-800 transition-colors">
                    ${row.map((cell, cIdx) => `<td class="px-2 py-1.5 text-slate-700 dark:text-slate-200 border-r border-slate-200/80 dark:border-slate-800 last:border-r-0 break-words align-middle text-center">${this.formatPrintBodyCell(cell, sheet.headers[cIdx])}</td>`).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `;
      return `
        <div class="space-y-2 break-inside-avoid-page ${pageBreakCls} ${sectionCls}">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-sm font-black uppercase tracking-wide text-cho-blue-900 dark:text-sky-300">${this.escapeHtml(sheet.sheetName)}</h3>
            <span class="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Showing ${slice.length} of ${sheet.rows.length} rows
            </span>
          </div>
          ${bodyHtml}
          ${hiddenCount > 0 ? `<p class="text-[11px] text-slate-400 italic">+ ${hiddenCount.toLocaleString()} more row(s) included in full Excel &amp; CSV download.</p>` : ''}
        </div>
      `;
    }).join('');
    this.renderPrintCharts(bundle.category === 'charts', bundle.selectedCharts || [], bundle.chartsDay || '');
  }
  // END - renderPrintPreview

  // START - renderPrintCharts: Shows/hides #cho-exports-print-charts and renders selected ApexCharts from charts.js
  async renderPrintCharts(showCharts = false, selectedCharts = ['outpatient', 'barangay', 'services', 'antigens'], chartsDay = '') {
    const wrap = document.getElementById('cho-exports-print-charts');
    if (!wrap) return;
    wrap.classList.toggle('hidden', !showCharts);
    if (!showCharts) return;

    const badge = document.getElementById('cho-exports-print-charts-badge');
    if (badge) {
      badge.textContent = chartsDay
        ? `Day Snapshot: ${chartsDay} • Rendered from CHO Charts Module`
        : 'Overall • Rendered from CHO Charts Module';
    }

    const cardMap = {
      outpatient: document.getElementById('cho-chart-outpatient-area')?.closest('.border'),
      barangay: document.getElementById('cho-chart-barangay-bar')?.closest('.border'),
      services: document.getElementById('cho-chart-services-donut')?.closest('.border'),
      antigens: document.getElementById('cho-exports-nip-antigens-chart')?.closest('.border')
    };
    Object.entries(cardMap).forEach(([key, card]) => {
      card?.classList.toggle('hidden', !selectedCharts.includes(key));
    });

    try {
      await Charts.loadApexCharts();
      if (selectedCharts.includes('outpatient') && !Charts.instances.outpatient) Charts.initOutpatientAreaChart();
      if (selectedCharts.includes('barangay') && !Charts.instances.barangay) Charts.initBarangayBarChart();
      if (selectedCharts.includes('services') && !Charts.instances.donut) Charts.initServicesDonutChart();

      if (selectedCharts.includes('antigens')) {
        const nipStats = Storage.nipDashboardStats?.get?.() || MOCK_NIP_DASHBOARD || {};
        const antigens = nipStats.antigens || MOCK_NIP_DASHBOARD.antigens || [];
        if (document.getElementById('cho-exports-nip-antigens-chart') && !Charts.instances.exportsNipAntigens) {
          await Charts.renderNipAntigenChart(antigens, 'cho-exports-nip-antigens-chart', 'exportsNipAntigens');
        }
      }
    } catch (err) {
      console.warn('[ExportsPreviewRenderer] Chart preview render skipped:', err);
    }
  }
  // END - renderPrintCharts

  // START - renderExcelPreview: Populates spreadsheet grid & interactive bottom sheet tabs
  renderExcelPreview(bundle, previewLimit = '25') {
    const tabsEl = document.getElementById('cho-exports-excel-sheet-tabs');
    const theadEl = document.getElementById('cho-exports-excel-thead');
    const tbodyEl = document.getElementById('cho-exports-excel-tbody');
    const metaEl = document.getElementById('cho-exports-excel-meta');
    const activeCellEl = document.getElementById('cho-exports-excel-active-cell');
    const cellValueEl = document.getElementById('cho-exports-excel-cell-value');
    if (!tabsEl || !theadEl || !tbodyEl) return;

    if (!bundle.sheets.some((s) => s.id === this.activeSheetId)) {
      this.activeSheetId = bundle.sheets[0]?.id || null;
    }

    const activeSheet = bundle.sheets.find((s) => s.id === this.activeSheetId) || bundle.sheets[0];
    if (!activeSheet) return;

    if (metaEl) metaEl.textContent = `${bundle.sheets.length} sheet(s) • ${bundle.totalRows.toLocaleString()} total rows`;

    tabsEl.innerHTML = bundle.sheets.map((s) => {
      const isActive = s.id === activeSheet.id;
      const cls = isActive
        ? 'bg-white text-emerald-700 border-emerald-500 border-t-2 font-bold shadow-xs'
        : 'bg-slate-200/70 text-slate-600 border-transparent hover:bg-white font-semibold';
      return `
        <button type="button" data-excel-sheet-id="${this.escapeHtml(s.id)}"
                class="px-3 py-1.5 text-xs rounded-t-lg border-x border-b transition-colors whitespace-nowrap cursor-pointer ${cls}">
          ${this.escapeHtml(s.sheetName)} (${s.rows.length})
        </button>
      `;
    }).join('');

    tabsEl.querySelectorAll('[data-excel-sheet-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeSheetId = btn.dataset.excelSheetId;
        this.renderExcelPreview(bundle, previewLimit);
      });
    });

    const limitNum = previewLimit === 'ALL' ? Infinity : Number(previewLimit || 25);

    if (activeSheet.isFhsisTemplate) {
      this.renderFhsisM1ExcelPreview(activeSheet, theadEl, tbodyEl, activeCellEl, cellValueEl);
      return;
    }

    const slice = activeSheet.rows.slice(0, limitNum);

    theadEl.innerHTML = `
      <tr>
        <th class="w-10 px-2 py-1.5 text-center text-[10px] font-bold text-slate-500 bg-slate-200 border border-slate-300"></th>
        ${activeSheet.headers.map((_, idx) => `
          <th class="px-2 py-1 text-center text-[10px] font-bold text-slate-500 bg-slate-200 border border-slate-300">${this.colLetter(idx)}</th>
        `).join('')}
      </tr>
      <tr>
        <th class="px-2 py-1.5 text-center text-[10px] font-bold text-slate-500 bg-slate-100 border border-slate-300">1</th>
        ${activeSheet.headers.map((h) => `
          <th class="px-3 py-1.5 text-left font-bold text-emerald-900 bg-emerald-50 border border-slate-300 whitespace-nowrap">${this.escapeHtml(h)}</th>
        `).join('')}
      </tr>
    `;

    tbodyEl.innerHTML = slice.map((row, rIdx) => `
      <tr class="hover:bg-emerald-50/40">
        <td class="px-2 py-1 text-center font-mono text-[10px] text-slate-400 bg-slate-100 border border-slate-200">${rIdx + 2}</td>
        ${row.map((cell, cIdx) => `
          <td data-cell-ref="${this.colLetter(cIdx)}${rIdx + 2}"
              class="px-3 py-1 border border-slate-200 whitespace-nowrap cursor-cell hover:outline hover:outline-1 hover:outline-emerald-500">
            ${this.escapeHtml(cell)}
          </td>
        `).join('')}
      </tr>
    `).join('');

    if (activeCellEl) activeCellEl.textContent = 'A1';
    if (cellValueEl) cellValueEl.textContent = `${activeSheet.sheetName} — ${activeSheet.headers[0] || ''}`;

    tbodyEl.querySelectorAll('td[data-cell-ref]').forEach((td) => {
      td.addEventListener('click', () => {
        if (activeCellEl) activeCellEl.textContent = td.dataset.cellRef;
        if (cellValueEl) cellValueEl.textContent = td.textContent.trim();
      });
    });
  }
  // END - renderExcelPreview

  // START - renderFhsisM1ExcelPreview: Renders the official FHSIS M1 spreadsheet template with cho-logo.png
  renderFhsisM1ExcelPreview(sheet, theadEl, tbodyEl, activeCellEl, cellValueEl) {
    const shell = document.getElementById('cho-exports-excel-shell');
    const logoUrl = shell?.dataset?.choLogoUrl || '';
    const cols = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
    const sheetLabel = sheet.catchmentLabel
      ? `CATCHMENT : <span class="inline-block border-b-2 border-slate-900 px-6 font-black">${this.escapeHtml(sheet.catchmentLabel)}</span>`
      : `CATCHMENT : <span class="inline-block border-b-2 border-slate-900 w-56 align-bottom">&nbsp;</span>`;
    const rowNumCell = (n) => `<td class="w-9 px-1.5 py-1 text-center font-mono text-[10px] text-slate-500 bg-slate-100 border border-slate-300 select-none">${n}</td>`;

    theadEl.innerHTML = `
      <tr>
        <th class="w-9 px-1.5 py-1 text-center text-[10px] font-bold text-slate-500 bg-slate-200 border border-slate-300"></th>
        ${cols.map((c) => `<th class="px-2 py-1 text-center text-[10px] font-bold text-slate-600 bg-slate-200 border border-slate-300">${c}</th>`).join('')}
      </tr>
    `;

    const antigenHtml = sheet.antigenRows.map((ag, idx) => {
      const rNum = 11 + idx;
      const pctText = ag.pct ? this.escapeHtml(ag.pct) : '';
      const ePopText = ag.eligiblePop !== '' ? Number(ag.eligiblePop) : '';
      return `
        <tr class="bg-white hover:bg-emerald-50/40 text-[12px] text-slate-900">
          ${rowNumCell(rNum)}
          <td colspan="2" data-cell-ref="A${rNum}" class="px-2.5 py-1 border border-slate-500 whitespace-nowrap font-normal cursor-cell">${this.escapeHtml(ag.label)}</td>
          <td data-cell-ref="C${rNum}" class="px-2 py-1 border border-slate-500 text-center font-money cursor-cell">${ePopText}</td>
          <td data-cell-ref="D${rNum}" class="px-2 py-1 border border-slate-500 text-center font-money cursor-cell">${ag.male}</td>
          <td data-cell-ref="E${rNum}" class="px-2 py-1 border border-slate-500 text-center font-money cursor-cell">${ag.female}</td>
          <td data-cell-ref="F${rNum}" data-formula="=SUM(D${rNum}:E${rNum})" class="px-2 py-1 border border-slate-500 text-center font-money font-semibold cursor-cell">${ag.total}</td>
          <td data-cell-ref="G${rNum}" data-formula='${ag.eligiblePop ? `=IF(C${rNum}>0,ROUND(F${rNum}/C${rNum}*100,0)&"%","")` : ''}' class="px-2 py-1 border border-slate-500 text-center font-money cursor-cell">${pctText}</td>
          <td data-cell-ref="H${rNum}" class="px-2 py-1 border border-slate-500 cursor-cell"></td>
          <td data-cell-ref="I${rNum}" class="px-2 py-1 border border-slate-500 cursor-cell"></td>
        </tr>
      `;
    }).join('');

    tbodyEl.innerHTML = `
      <tr class="bg-white">
        ${rowNumCell(1)}
        <td class="border-b border-slate-300"></td>
        <td colspan="5" data-cell-ref="B1" class="px-3 py-1.5 text-center font-black text-base text-slate-900 border-b border-slate-300 whitespace-nowrap cursor-cell">
          ${sheetLabel}
        </td>
        <td class="px-2 py-1.5 text-[11px] font-bold text-slate-800 border-b border-slate-300 whitespace-nowrap">(fill up this part)</td>
        <td colspan="2" class="border-b border-slate-300"></td>
      </tr>
      <tr class="bg-white">
        ${rowNumCell(2)}
        <td rowspan="5" class="p-2 border border-slate-500 align-middle text-center bg-white w-36">
          ${logoUrl ? `<img src="${this.escapeHtml(logoUrl)}" alt="CHO Marawi Logo" class="w-24 h-24 object-contain mx-auto" />` : ''}
        </td>
        <td colspan="6" data-cell-ref="B2" class="px-3 py-1 text-sm font-bold text-slate-900 border-t border-r border-slate-500 whitespace-nowrap cursor-cell">
          FHSIS REPORT for the &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; MONTH:
          <span class="inline-block border-b border-slate-900 px-3 font-black">${this.escapeHtml(sheet.monthLabel)}</span>
          &nbsp;&nbsp; YEAR:
          <span class="inline-block border-b border-slate-900 px-3 font-black">${this.escapeHtml(sheet.yearLabel)}</span>
        </td>
        <td rowspan="5" colspan="2" data-cell-ref="H2" class="p-3 border border-slate-500 text-center align-middle bg-white cursor-cell">
          <div class="text-4xl font-black tracking-tight text-slate-900 leading-none">M1</div>
          <div class="text-sm font-black uppercase tracking-wider text-slate-900 mt-1.5">BARANGAY</div>
        </td>
      </tr>
      <tr class="bg-white">
        ${rowNumCell(3)}
        <td colspan="6" class="px-3 py-1 text-sm text-slate-900 border-r border-slate-500">
          <span class="inline-block w-52 text-right pr-3">Name of Municipality/City:</span>
          <span class="inline-block border-b border-slate-900 w-56 text-center font-semibold">${this.escapeHtml(sheet.cityName)}</span>
        </td>
      </tr>
      <tr class="bg-white">
        ${rowNumCell(4)}
        <td colspan="6" class="px-3 py-1 text-sm text-slate-900 border-r border-slate-500">
          <span class="inline-block w-52 text-right pr-3">Name of Barangay:</span>
          <span class="inline-block border-b border-slate-900 w-56">&nbsp;</span>
        </td>
      </tr>
      <tr class="bg-white">
        ${rowNumCell(5)}
        <td colspan="6" class="px-3 py-1 text-sm text-slate-900 border-r border-slate-500">
          <span class="inline-block w-52 text-right pr-3">Projected Population of the year:</span>
          <span data-cell-ref="E5" class="inline-block border-2 border-slate-900 px-6 py-0.5 font-money font-black text-center cursor-cell">${Number(sheet.projectedPop || 0).toLocaleString()}</span>
        </td>
      </tr>
      <tr class="bg-white">
        ${rowNumCell(6)}
        <td colspan="6" class="h-3 border-b border-r border-slate-500"></td>
      </tr>
      <tr class="bg-white">
        ${rowNumCell(7)}
        <td colspan="9" data-cell-ref="A7" class="px-3 py-1.5 text-center font-black text-sm text-slate-900 border border-slate-700 cursor-cell">
          Child Care and Services (EPI/NIP)
        </td>
      </tr>
      <tr class="bg-white text-[12px] text-slate-900 font-bold text-center">
        ${rowNumCell(8)}
        <td rowspan="2" colspan="2" class="px-3 py-2 border border-slate-700 align-middle">
          <div>Indicators</div>
          <div class="text-[10px] font-normal italic mt-2">(Col. 1)</div>
        </td>
        <td rowspan="2" class="px-2 py-2 border border-slate-700 align-middle whitespace-nowrap">
          <div>Eligible Population</div>
          <div class="text-[10px] font-normal italic mt-2">(Col. 2)</div>
        </td>
        <td colspan="3" class="px-2 py-1.5 border border-slate-700">Counts</td>
        <td rowspan="2" class="px-2 py-2 border border-slate-700 align-middle whitespace-nowrap">
          <div>%</div>
          <div class="text-[11px] font-bold">(Col.5/E.Pop x 100)</div>
          <div class="text-[10px] font-normal italic mt-0.5">(Col. 6)</div>
        </td>
        <td rowspan="2" class="px-3 py-2 border border-slate-700 align-middle whitespace-nowrap">
          <div>Interpretation</div>
          <div class="text-[10px] font-normal italic mt-2">(Col. 7)</div>
        </td>
        <td rowspan="2" class="px-3 py-2 border border-slate-700 align-middle">
          <div>Recommendations /<br/>Actions to be taken</div>
          <div class="text-[10px] font-normal italic mt-0.5">(Col. 8)</div>
        </td>
      </tr>
      <tr class="bg-white text-[12px] text-slate-900 font-bold text-center">
        ${rowNumCell(9)}
        <td class="px-3 py-1 border border-slate-700">Male<div class="text-[10px] font-normal italic">(Col. 3)</div></td>
        <td class="px-3 py-1 border border-slate-700">Female<div class="text-[10px] font-normal italic">(Col. 4)</div></td>
        <td class="px-3 py-1 border border-slate-700">Total<div class="text-[10px] font-normal italic">(Col. 5)</div></td>
      </tr>
      <tr class="bg-white">
        ${rowNumCell(10)}
        <td colspan="9" class="px-2.5 py-1.5 text-left font-black text-xs text-slate-900 border border-slate-700">
          C1. Immunization Services for Newborns, Infants and School-Aged Children/Adolescents
        </td>
      </tr>
      ${antigenHtml}
    `;

    if (activeCellEl) activeCellEl.textContent = 'A7';
    if (cellValueEl) cellValueEl.textContent = 'Child Care and Services (EPI/NIP)';

    tbodyEl.querySelectorAll('td[data-cell-ref]').forEach((td) => {
      td.addEventListener('click', () => {
        if (activeCellEl) activeCellEl.textContent = td.dataset.cellRef;
        if (cellValueEl) cellValueEl.textContent = td.dataset.formula || td.textContent.trim();
      });
    });
  }
  // END - renderFhsisM1ExcelPreview

  // START - renderCsvPreview: Populates read-only CSV text field & line/size stats
  renderCsvPreview(csvText) {
    const textarea = document.getElementById('cho-exports-csv-textarea');
    const statsEl = document.getElementById('cho-exports-csv-stats');
    if (textarea) textarea.value = csvText;
    if (statsEl) {
      const lineCount = csvText ? csvText.split('\n').length : 0;
      const kb = ((new Blob([csvText]).size) / 1024).toFixed(1);
      statsEl.textContent = `${lineCount.toLocaleString()} lines • ${kb} KB`;
    }
  }
  // END - renderCsvPreview
}
// END - ExportsPreviewRenderer

// =============================================================================
// SUBCHILD CLASS 3: ExportsFileExporter
// Executes Direct Print, Excel (.xlsx via dynamic exceljs), and CSV downloads
// =============================================================================
// START - ExportsFileExporter
export class ExportsFileExporter {
  // START - stamp: Returns YYYY-MM-DD filename suffix
  stamp() {
    return new Date().toISOString().slice(0, 10);
  }
  // END - stamp

  // START - downloadBlob: Triggers browser download for an in-memory Blob
  downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  // END - downloadBlob

  // START - buildFhsisM1Worksheet: Generates the official styled FHSIS M1 Excel sheet with cho-logo.png & live formulas
  async buildFhsisM1Worksheet(workbook, sheet) {
    const tabTitle = String(sheet.sheetName || 'FHSIS M1').replace(/[\\/?*[\]:]/g, ' ').slice(0, 31);
    const ws = workbook.addWorksheet(tabTitle, {
      views: [{ showGridLines: true }]
    });

    ws.columns = [
      { width: 20 }, // A (logo left)
      { width: 26 }, // B (indicator text)
      { width: 18 }, // C (Eligible Pop)
      { width: 12 }, // D (Male)
      { width: 12 }, // E (Female)
      { width: 12 }, // F (Total)
      { width: 19 }, // G (%)
      { width: 18 }, // H (Interpretation)
      { width: 24 }  // I (Recommendations)
    ];

    const thin = { style: 'thin', color: { argb: 'FF000000' } };
    const med = { style: 'medium', color: { argb: 'FF000000' } };
    const boxAll = { top: thin, left: thin, bottom: thin, right: thin };

    // Row 1: Catchment header
    ws.getRow(1).height = 24;
    ws.mergeCells('B1:F1');
    ws.getCell('B1').value = sheet.catchmentLabel
      ? `CATCHMENT : ${sheet.catchmentLabel}`
      : 'CATCHMENT : ____________________________';
    ws.getCell('B1').font = { bold: true, size: 13 };
    ws.getCell('B1').alignment = { vertical: 'middle', horizontal: 'center' };
    ws.getCell('G1').value = '(fill up this part)';
    ws.getCell('G1').font = { bold: true, size: 9 };
    ws.getCell('G1').alignment = { vertical: 'middle', horizontal: 'left' };

    // Rows 2-6: Header block + Logo (A2:A6) + M1 BARANGAY (H2:I6)
    [22, 20, 20, 22, 10].forEach((h, i) => { ws.getRow(2 + i).height = h; });
    ws.mergeCells('A2:A6');
    ws.mergeCells('H2:I6');
    ws.mergeCells('B2:G2');
    ws.mergeCells('B3:G3');
    ws.mergeCells('B4:G4');
    ws.mergeCells('B5:G5');
    ws.mergeCells('B6:G6');

    ws.getCell('B2').value = `FHSIS REPORT for the       MONTH:   ${sheet.monthLabel}     YEAR:   ${sheet.yearLabel}`;
    ws.getCell('B2').font = { bold: true, size: 11 };
    ws.getCell('B2').alignment = { vertical: 'middle', horizontal: 'left' };

    ws.getCell('B3').value = `        Name of Municipality/City:                    ${sheet.cityName}`;
    ws.getCell('B3').font = { size: 10 };
    ws.getCell('B3').alignment = { vertical: 'middle', horizontal: 'left' };

    ws.getCell('B4').value = '        Name of Barangay:                      __________________________';
    ws.getCell('B4').font = { size: 10 };
    ws.getCell('B4').alignment = { vertical: 'middle', horizontal: 'left' };

    ws.getCell('B5').value = `        Projected Population of the year:       ${Number(sheet.projectedPop || 0).toLocaleString()}`;
    ws.getCell('B5').font = { bold: true, size: 11 };
    ws.getCell('B5').alignment = { vertical: 'middle', horizontal: 'left' };

    ws.getCell('H2').value = 'M1\nBARANGAY';
    ws.getCell('H2').font = { bold: true, size: 22 };
    ws.getCell('H2').alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };

    for (let r = 2; r <= 6; r++) {
      for (let c = 1; c <= 9; c++) {
        const cell = ws.getCell(r, c);
        cell.border = {
          top: r === 2 ? med : undefined,
          bottom: r === 6 ? med : undefined,
          left: (c === 1 || c === 2 || c === 8) ? thin : undefined,
          right: (c === 1 || c === 7 || c === 9) ? thin : undefined
        };
      }
    }

    // Embed cho-logo.png inside A2:A6
    const logoUrl = document.getElementById('cho-exports-excel-shell')?.dataset?.choLogoUrl;
    if (logoUrl) {
      try {
        const resp = await fetch(logoUrl);
        if (resp.ok) {
          const buf = await resp.arrayBuffer();
          const imgId = workbook.addImage({ buffer: buf, extension: 'png' });
          ws.addImage(imgId, {
            tl: { col: 0.15, row: 1.15 },
            ext: { width: 92, height: 92 }
          });
        }
      } catch (err) {
        console.warn('[ExportsFileExporter] Logo embed skipped:', err);
      }
    }

    // Row 7: Child Care and Services (EPI/NIP) banner
    ws.getRow(7).height = 20;
    ws.mergeCells('A7:I7');
    const r7 = ws.getCell('A7');
    r7.value = 'Child Care and Services (EPI/NIP)';
    r7.font = { bold: true, size: 11 };
    r7.alignment = { vertical: 'middle', horizontal: 'center' };
    r7.border = boxAll;

    // Rows 8-9: Table Column Headers
    ws.getRow(8).height = 22;
    ws.getRow(9).height = 26;
    ws.mergeCells('A8:B9');
    ws.mergeCells('C8:C9');
    ws.mergeCells('D8:F8');
    ws.mergeCells('G8:G9');
    ws.mergeCells('H8:H9');
    ws.mergeCells('I8:I9');

    ws.getCell('A8').value = 'Indicators\n(Col. 1)';
    ws.getCell('C8').value = 'Eligible Population\n(Col. 2)';
    ws.getCell('D8').value = 'Counts';
    ws.getCell('D9').value = 'Male\n(Col. 3)';
    ws.getCell('E9').value = 'Female\n(Col. 4)';
    ws.getCell('F9').value = 'Total\n(Col. 5)';
    ws.getCell('G8').value = '%\n(Col.5/E.Pop x 100)\n(Col. 6)';
    ws.getCell('H8').value = 'Interpretation\n(Col. 7)';
    ws.getCell('I8').value = 'Recommendations /\nActions to be taken\n(Col. 8)';

    for (let r = 8; r <= 9; r++) {
      for (let c = 1; c <= 9; c++) {
        const cell = ws.getCell(r, c);
        cell.font = { bold: true, size: 9.5 };
        cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
        cell.border = boxAll;
      }
    }

    // Row 10: C1 Section Heading
    ws.getRow(10).height = 19;
    ws.mergeCells('A10:I10');
    const r10 = ws.getCell('A10');
    r10.value = 'C1. Immunization Services for Newborns, Infants and School-Aged Children/Adolescents';
    r10.font = { bold: true, size: 10 };
    r10.alignment = { vertical: 'middle', horizontal: 'left' };
    r10.border = boxAll;

    // Rows 11-28: 18 Antigen Rows with live Excel formulas
    sheet.antigenRows.forEach((ag, idx) => {
      const rNum = 11 + idx;
      ws.getRow(rNum).height = 18;
      ws.mergeCells(`A${rNum}:B${rNum}`);

      ws.getCell(`A${rNum}`).value = ag.label;
      ws.getCell(`A${rNum}`).alignment = { vertical: 'middle', horizontal: 'left' };

      if (ag.eligiblePop !== '') {
        ws.getCell(`C${rNum}`).value = Number(ag.eligiblePop);
      }
      ws.getCell(`D${rNum}`).value = Number(ag.male || 0);
      ws.getCell(`E${rNum}`).value = Number(ag.female || 0);
      ws.getCell(`F${rNum}`).value = { formula: `SUM(D${rNum}:E${rNum})`, result: Number(ag.total || 0) };

      if (ag.eligiblePop !== '' && Number(ag.eligiblePop) > 0) {
        ws.getCell(`G${rNum}`).value = {
          formula: `IF(C${rNum}>0,F${rNum}/C${rNum},"")`,
          result: Number(ag.total || 0) / Number(ag.eligiblePop)
        };
        ws.getCell(`G${rNum}`).numFmt = '0%';
      }

      for (let c = 1; c <= 9; c++) {
        const cell = ws.getCell(rNum, c);
        cell.font = { size: 10 };
        cell.border = boxAll;
        if (c >= 3 && c <= 7) {
          cell.alignment = { vertical: 'middle', horizontal: 'center' };
        }
      }
    });

    ws.pageSetup = {
      orientation: 'landscape',
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 1
    };
  }
  // END - buildFhsisM1Worksheet

  // START - exportExcel: Builds a multi-sheet .xlsx workbook via dynamic import('exceljs')
  async exportExcel(bundle) {
    const ExcelJSModule = await import('exceljs');
    const ExcelJS = ExcelJSModule.default || ExcelJSModule;
    const workbook = new ExcelJS.Workbook();
    workbook.creator = 'CHO Marawi City Portal';
    workbook.created = new Date();

    for (const sheet of bundle.sheets) {
      if (sheet.isFhsisTemplate) {
        await this.buildFhsisM1Worksheet(workbook, sheet);
        continue;
      }

      const safeName = sheet.sheetName.replace(/[\\/?*[\]:]/g, ' ').slice(0, 31);
      const ws = workbook.addWorksheet(safeName);
      ws.addRow(sheet.headers);

      const headerRow = ws.getRow(1);
      headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };
      headerRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0D3B73' } };

      sheet.rows.forEach((row) => {
        if (sheet.id === 'quarterly_monthly' && typeof row[5] === 'number' && row[5] > 0) {
          const excelRow = ws.addRow(row);
          excelRow.getCell(6).value = { formula: `CEILING(${row[5]},1)`, result: Math.ceil(row[5]) };
          excelRow.getCell(10).value = { formula: `IF(F${excelRow.number}>0,ROUND(I${excelRow.number}/F${excelRow.number}*100,0)&"%","0%")`, result: row[9] };
        } else {
          ws.addRow(row);
        }
      });
      ws.columns.forEach((col, i) => {
        const headerLen = String(sheet.headers[i] || '').length;
        col.width = Math.min(38, Math.max(12, headerLen + 6));
      });
    }

    const buffer = await workbook.xlsx.writeBuffer();
    const filename = `CHO_Marawi_Export_${bundle.quarter}_${this.stamp()}.xlsx`;
    this.downloadBlob(
      new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }),
      filename
    );
    return filename;
  }
  // END - exportExcel

  // START - exportCsv: Downloads the UTF-8 CSV file
  exportCsv(csvText, quarter = 'ANNUAL') {
    const filename = `CHO_Marawi_Export_${quarter}_${this.stamp()}.csv`;
    this.downloadBlob(new Blob([csvText], { type: 'text/csv;charset=utf-8;' }), filename);
    return filename;
  }
  // END - exportCsv

  // START - directPrint: Expands print layout to ALL rows, opens print dialog, then restores fast preview limit
  directPrint(switchToPrintFn, expandAllFn, restorePreviewFn) {
    switchToPrintFn?.();
    expandAllFn?.();

    const cleanup = () => {
      window.removeEventListener('afterprint', cleanup);
      restorePreviewFn?.();
    };
    window.addEventListener('afterprint', cleanup, { once: true });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.print();
      });
    });
  }
  // END - directPrint
}
// END - ExportsFileExporter

// =============================================================================
// ORCHESTRATOR: ExportsDataModule
// =============================================================================
// START - ExportsDataModule
export const ExportsDataModule = {
  aggregator: new ExportsMockAggregator(),
  renderer: new ExportsPreviewRenderer(),
  exporter: new ExportsFileExporter(),
  activeTab: 'print',
  config: {
    category: 'all',
    popScope: 'both',
    popSex: 'both',
    charts: ['outpatient', 'barangay', 'services', 'antigens'],
    chartsDay: '',
    qPeriods: ['quarterly'],
    qYear: String(new Date().getFullYear()),
    quarter: 'Q1',
    month: 'JANUARY',
    catchment: 'ALL',
    qFormat: 'both',
    nbSex: 'ALL',
    nbAge: 'ALL',
    nbYear: 'ALL',
    nbFrom: '',
    nbTo: '',
    previewLimit: '15'
  },
  currentBundle: null,
  currentCsvText: '',

  // START - init: Mounts Exports Data page only when #cho-exports-main-container exists
  init() {
    if (!document.getElementById('cho-exports-main-container')) return;
    this.bindEvents();
    this.bindCategoryTabs();
    this.refreshAll();
    window.addEventListener('cho:local-population-updated', () => this.refreshAll());
  },
  // END - init

  // START - bindCategoryTabs: Syncs straight Flowbite category tabs with #drawer-exports-config & refreshes preview
  bindCategoryTabs() {
    const tabBtns = document.querySelectorAll('[data-export-cat-tab]');
    if (!tabBtns.length) return;

    const updateTabUI = (activeCat) => {
      tabBtns.forEach((btn) => {
        const isActive = btn.dataset.exportCatTab === activeCat;
        btn.setAttribute('aria-selected', String(isActive));
        btn.className = isActive
          ? 'inline-flex items-center px-4 py-2.5 border-b-2 border-cho-blue-900 text-cho-blue-900 dark:border-sky-400 dark:text-sky-300 whitespace-nowrap cursor-pointer transition-colors'
          : 'inline-flex items-center px-4 py-2.5 border-b-2 border-transparent text-slate-500 hover:text-cho-blue-900 hover:border-slate-300 dark:text-slate-400 dark:hover:text-white dark:hover:border-slate-600 whitespace-nowrap cursor-pointer transition-colors';
      });
    };

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.exportCatTab || 'population';
        this.config.category = cat;
        updateTabUI(cat);

        // Keep #drawer-exports-config radio in sync without modifying its flow
        const drawerRadio = document.querySelector(`#drawer-exports-config input[name="export_category"][value="${cat}"]`);
        if (drawerRadio) {
          drawerRadio.checked = true;
          drawerRadio.dispatchEvent(new Event('change', { bubbles: true }));
        }
        this.refreshAll();
      });
    });

    updateTabUI(this.config.category);
  },
  // END - bindCategoryTabs

  // START - bindEvents: Wires preview tabs, Direct Print, Excel, CSV, and Copy buttons
  bindEvents() {
    document.querySelectorAll('[data-export-tab]').forEach((btn) => {
      btn.addEventListener('click', () => this.switchTab(btn.dataset.exportTab));
    });

    document.getElementById('cho-exports-btn-print')?.addEventListener('click', () => {
      this.exporter.directPrint(
        () => this.switchTab('print'),
        () => {
          if (this.currentBundle) {
            this.renderer.renderPrintPreview(this.currentBundle, 'ALL');
          }
        },
        () => {
          if (this.currentBundle) {
            this.renderer.renderPrintPreview(this.currentBundle, this.config.previewLimit || '15');
          }
        }
      );
    });

    document.getElementById('cho-exports-btn-excel')?.addEventListener('click', async (e) => {
      const btn = e.currentTarget;
      const orig = btn.innerHTML;
      btn.disabled = true;
      btn.textContent = 'Generating .xlsx...';
      try {
        const filename = await this.exporter.exportExcel(this.currentBundle);
        Notifications.success?.(`Exported ${filename}`);
      } catch (err) {
        console.error('[ExportsData] Excel export failed:', err);
        Notifications.error?.('Failed to generate Excel file.');
      } finally {
        btn.disabled = false;
        btn.innerHTML = orig;
      }
    });

    document.getElementById('cho-exports-btn-csv')?.addEventListener('click', () => {
      const filename = this.exporter.exportCsv(this.currentCsvText, this.config.quarter);
      Notifications.success?.(`Exported ${filename}`);
    });

    document.getElementById('cho-exports-csv-copy-btn')?.addEventListener('click', async () => {
      const label = document.getElementById('cho-exports-csv-copy-label');
      try {
        await navigator.clipboard.writeText(this.currentCsvText);
        if (label) label.textContent = 'Copied!';
        setTimeout(() => { if (label) label.textContent = 'Copy'; }, 1500);
      } catch {
        Notifications.warning?.('Unable to copy automatically — select text manually.');
      }
    });
  },
  // END - bindEvents

  // START - switchTab: Toggles between Print, Excel, and CSV preview panels
  switchTab(tab) {
    this.activeTab = tab;
    document.querySelectorAll('[data-export-tab]').forEach((btn) => {
      const active = btn.dataset.exportTab === tab;
      btn.setAttribute('aria-selected', String(active));
      btn.classList.toggle('bg-cho-blue-900', active);
      btn.classList.toggle('text-white', active);
      btn.classList.toggle('font-bold', active);
      btn.classList.toggle('shadow-xs', active);
      btn.classList.toggle('text-slate-600', !active);
      btn.classList.toggle('hover:text-cho-blue-900', !active);
      btn.classList.toggle('hover:bg-white', !active);
    });

    document.querySelectorAll('[data-export-panel]').forEach((panel) => {
      panel.classList.toggle('hidden', panel.dataset.exportPanel !== tab);
    });
  },
  // END - switchTab

  // START - getNewbornRecords: Returns raw newborn TCL records for the Advanced Config child search picker
  getNewbornRecords() {
    return Array.isArray(MOCK_NIP_NEWBORNS_RECORDS) ? MOCK_NIP_NEWBORNS_RECORDS : [];
  },
  // END - getNewbornRecords

  // START - syncCategoryTabFromConfig: Moves user to the configured category tab and disables All / General when a specific category is active
  syncCategoryTabFromConfig(activeCat) {
    const tabBtns = document.querySelectorAll('[data-export-cat-tab]');
    const allTabBtn = document.getElementById('cho-exports-cat-tab-all');
    const isSpecific = activeCat && activeCat !== 'all';

    if (allTabBtn) {
      allTabBtn.disabled = isSpecific;
      allTabBtn.setAttribute('aria-disabled', String(isSpecific));
      allTabBtn.title = isSpecific
        ? 'Disabled while a specific category is configured — choose All / General Report in Configure to unlock.'
        : '';
    }

    tabBtns.forEach((btn) => {
      const isActive = btn.dataset.exportCatTab === activeCat;
      btn.setAttribute('aria-selected', String(isActive));
      if (btn.disabled) {
        btn.className = 'inline-flex items-center px-4 py-2.5 border-b-2 border-transparent text-slate-300 dark:text-slate-600 whitespace-nowrap opacity-50 cursor-not-allowed transition-colors';
      } else if (isActive) {
        btn.className = 'inline-flex items-center px-4 py-2.5 border-b-2 border-cho-blue-900 text-cho-blue-900 dark:border-sky-400 dark:text-sky-300 whitespace-nowrap cursor-pointer transition-colors';
      } else {
        btn.className = 'inline-flex items-center px-4 py-2.5 border-b-2 border-transparent text-slate-500 hover:text-cho-blue-900 hover:border-slate-300 dark:text-slate-400 dark:hover:text-white dark:hover:border-slate-600 whitespace-nowrap cursor-pointer transition-colors';
      }
    });
  },
  // END - syncCategoryTabFromConfig

  // START - applyConfig: Updates active export configuration, syncs category tab lock state, and refreshes all 3 previews
  applyConfig(nextConfig) {
    this.config = { ...this.config, ...nextConfig };
    this.syncCategoryTabFromConfig(this.config.category);
    this.refreshAll();
  },
  // END - applyConfig

  // START - refreshAll: Recomputes bundle, CSV text, status labels, and all preview panels
  refreshAll() {
    this.currentBundle = this.aggregator.collect(this.config);
    this.currentCsvText = this.aggregator.toCsvString(this.currentBundle);

    const scopePill = document.getElementById('cho-exports-scope-pill');
    const statusText = document.getElementById('cho-exports-status-text');
    const excelNameEl = document.getElementById('cho-exports-excel-filename');
    const csvNameEl = document.getElementById('cho-exports-csv-filename');

    if (scopePill) {
      scopePill.textContent = `${this.currentBundle.categoryLabel} (Default Preview)`;
      if (this.config.category !== 'regional') {
        scopePill.textContent = this.currentBundle.categoryLabel;
      }
    }
    if (statusText) {
      statusText.textContent = `${this.currentBundle.sheets.length} sheet(s) • ${this.currentBundle.totalRows.toLocaleString()} total rows ready (Preview max ${this.config.previewLimit}/sheet)`;
    }
    const periodTag = this.config.category === 'quarterly'
      ? (this.config.qPeriods || ['quarterly']).map((p) => (p === 'monthly' ? this.config.month.slice(0, 3) : (p === 'annual' ? 'ANNUAL' : this.config.quarter))).join('_')
      : this.config.quarter;
    const baseName = `CHO_Marawi_${this.config.category.toUpperCase()}_${periodTag}_${this.config.qYear}`;
    if (excelNameEl) excelNameEl.textContent = `${baseName}.xlsx`;
    if (csvNameEl) csvNameEl.textContent = `${baseName}.csv`;

    this.renderer.renderPrintPreview(this.currentBundle, this.config.previewLimit);
    this.renderer.renderExcelPreview(this.currentBundle, this.config.previewLimit);
    this.renderer.renderCsvPreview(this.currentCsvText);
  }
  // END - refreshAll
};
// END - ExportsDataModule

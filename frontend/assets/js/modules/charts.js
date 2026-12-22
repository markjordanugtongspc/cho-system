/**
 * CHO MARAWI PORTAL - CHARTS MODULE
 * Integrates Flowbite Charts & ApexCharts for Public Health Intelligence:
 * - Outpatient & Maternal Care Area Chart
 * - Barangay Health Services Column/Bar Chart
 * - Dynamic theme adaptation (Light / Dark mode colors)
 */

import { Api } from './api.js';
import { Storage } from './storage.js';
import { MARAWI_BARANGAYS, MOCK_NIP_DASHBOARD, MOCK_NIP_POPULATION, MOCK_NIP_NEWBORNS_RECORDS } from './nipMockData.js';
import { NIP_CATCHMENTS, MOCK_NIP_QUARTERLY_DATA } from './nipQuarterlyMockData.js';

let ApexCharts = null;

export const Charts = {
  instances: {},
  lastNipData: null,
  lastNip2Data: null,
  _apexPromise: null,

  async loadApexCharts() {
    if (typeof ApexCharts === 'function') return ApexCharts;
    if (!this._apexPromise) {
      this._apexPromise = import('apexcharts').then((m) => {
        const resolved = m?.default?.default || m?.default || m;
        ApexCharts = typeof resolved === 'function' ? resolved : (window.ApexCharts || resolved);
        return ApexCharts;
      });
    }
    return this._apexPromise;
  },

  async init() {
    const hasCharts = [
      'cho-chart-outpatient-area',
      'cho-chart-barangay-bar',
      'cho-chart-services-donut',
      'cho-nip-antigens-chart',
      'cho-nip-catchments-chart',
      'cho-nip-antigens-chart2',
      'cho-nip-catchments-chart2'
    ].some((id) => document.getElementById(id));

    if (!hasCharts) return;

    await this.loadApexCharts();
    this.initOutpatientAreaChart();
    this.initBarangayBarChart();
    this.initServicesDonutChart();
    this.initNip2DashboardCharts();

    // Listen for theme changes to refresh chart color scheme
    const observer = new MutationObserver(() => {
      this.refreshChartThemes();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });
  },

  isDark() {
    return document.documentElement.classList.contains('dark');
  },

  isMobileViewport() {
    return window.matchMedia?.('(max-width: 639.98px)')?.matches ?? (window.innerWidth < 640);
  },

  prefersReducedMotion() {
    return window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
  },

  escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  destroyChartInstance(instanceKey, el = null) {
    if (instanceKey && this.instances[instanceKey]) {
      try {
        this.instances[instanceKey].destroy();
      } catch {}
      delete this.instances[instanceKey];
    }
    if (el) {
      if (el._choResizeObserver) {
        el._choResizeObserver.disconnect();
        el._choResizeObserver = null;
      }
      el.style.height = '';
      el.style.maxHeight = '';
      el.style.minHeight = '';
      el.style.overflowY = '';
      el.style.overflowX = '';
    }
  },

  bindNipSlidebarExpandResize() {
    const slidebar = document.getElementById('cho-nip-chart-slidebar');
    if (!slidebar || slidebar.dataset.choChartsExpandBound === '1') return;
    slidebar.dataset.choChartsExpandBound = '1';

    const refreshWidth = () => {
      ['nipAntigens', 'nipAntigens2', 'nipCatchments', 'nipCatchments2'].forEach((key) => {
        if (this.instances[key]) {
          this.instances[key].updateOptions({ chart: { width: '100%' } }, false, false);
        }
      });
    };

    slidebar.addEventListener('cho:chart-slidebar-expand', refreshWidth);
    slidebar.addEventListener('cho:chart-slidebar-change', refreshWidth);
  },

  syncNipChartsSkeletonLayout() {
    const topWrap = document.getElementById('cho-nip-charts-skeleton-top');
    const skel2 = document.getElementById('cho-nip-charts-skeleton-2');
    if (!topWrap) return;

    const prefs = Storage.nipChartPreferences?.get?.() || { expanded: true, seeMoreVisible: true };
    const isGrid = prefs.expanded === false;

    ['grid', 'grid-cols-1', 'lg:grid-cols-2'].forEach((cls) => topWrap.classList.toggle(cls, isGrid));
    ['flex', 'flex-col'].forEach((cls) => topWrap.classList.toggle(cls, !isGrid));

    if (skel2) {
      skel2.classList.toggle('hidden', !isGrid && prefs.seeMoreVisible === false);
    }
  },

  initOutpatientAreaChart() {
    const el = document.getElementById('cho-chart-outpatient-area');
    if (!el || typeof ApexCharts === 'undefined') return;

    const isDark = this.isDark();
    const options = {
      chart: {
        height: '320px',
        maxWidth: '100%',
        type: 'area',
        fontFamily: 'Poppins, Averta, sans-serif',
        toolbar: { show: false },
        background: 'transparent',
        animations: { enabled: !this.prefersReducedMotion(), speed: 320 }
      },
      tooltip: {
        enabled: true,
        theme: isDark ? 'dark' : 'light',
        x: { show: true }
      },
      fill: {
        type: 'gradient',
        gradient: {
          opacityFrom: 0.55,
          opacityTo: 0.05,
          shade: isDark ? '#1e293b' : '#0f3b82',
          gradientToColors: ['#fab915', '#0f3b82']
        }
      },
      dataLabels: { enabled: false },
      stroke: { width: 3, curve: 'smooth' },
      grid: {
        show: true,
        strokeDashArray: 4,
        padding: { left: 2, right: 2, top: 0 },
        borderColor: isDark ? '#334155' : '#e2e8f0'
      },
      series: [
        {
          name: 'Primary Outpatient Consultations',
          data: [420, 510, 480, 620, 710, 680, 750],
          color: '#0f3b82'
        },
        {
          name: 'Maternal & Child Care (MCHN)',
          data: [210, 240, 290, 310, 380, 340, 390],
          color: '#fab915'
        }
      ],
      xaxis: {
        categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        labels: {
          style: {
            colors: isDark ? '#94a3b8' : '#64748b',
            fontSize: '12px'
          }
        },
        axisBorder: { show: false },
        axisTicks: { show: false }
      },
      yaxis: {
        labels: {
          style: {
            colors: isDark ? '#94a3b8' : '#64748b',
            fontSize: '12px'
          }
        }
      },
      legend: {
        position: 'top',
        horizontalAlign: 'right',
        labels: {
          colors: isDark ? '#e2e8f0' : '#1e293b'
        }
      }
    };

    if (this.instances.outpatient) {
      this.instances.outpatient.destroy();
    }
    this.instances.outpatient = new ApexCharts(el, options);
    this.instances.outpatient.render();
  },

  initBarangayBarChart() {
    const el = document.getElementById('cho-chart-barangay-bar');
    if (!el || typeof ApexCharts === 'undefined') return;

    const isDark = this.isDark();
    const options = {
      series: [
        {
          name: 'Routine Immunizations (EPI)',
          data: [142, 98, 115, 160, 134, 88, 120]
        },
        {
          name: 'TB-DOTS Consultations',
          data: [35, 24, 40, 52, 28, 19, 31]
        }
      ],
      chart: {
        type: 'bar',
        height: 320,
        fontFamily: 'Poppins, Averta, sans-serif',
        toolbar: { show: false },
        background: 'transparent',
        animations: { enabled: !this.prefersReducedMotion(), speed: 320 }
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '55%',
          borderRadius: 4
        }
      },
      dataLabels: { enabled: false },
      stroke: { show: true, width: 2, colors: ['transparent'] },
      xaxis: {
        categories: ['Tuca', 'Dulay', 'Kilala', 'Marawi Central', 'Basak Malutlut', 'Matampay', 'Banggolo'],
        labels: {
          style: {
            colors: isDark ? '#94a3b8' : '#64748b',
            fontSize: '11px'
          }
        }
      },
      yaxis: {
        title: {
          text: 'Number of Patients Screened',
          style: { color: isDark ? '#94a3b8' : '#64748b' }
        },
        labels: {
          style: { colors: isDark ? '#94a3b8' : '#64748b' }
        }
      },
      colors: ['#00843d', '#0f3b82'],
      fill: { opacity: 1 },
      grid: {
        borderColor: isDark ? '#334155' : '#e2e8f0',
        strokeDashArray: 4
      },
      tooltip: {
        theme: isDark ? 'dark' : 'light'
      },
      legend: {
        position: 'top',
        horizontalAlign: 'right',
        labels: {
          colors: isDark ? '#e2e8f0' : '#1e293b'
        }
      }
    };

    if (this.instances.barangay) {
      this.instances.barangay.destroy();
    }
    this.instances.barangay = new ApexCharts(el, options);
    this.instances.barangay.render();
  },

  initServicesDonutChart() {
    const el = document.getElementById('cho-chart-services-donut');
    if (!el || typeof ApexCharts === 'undefined') return;

    const isDark = this.isDark();
    const options = {
      series: [42, 26, 18, 14],
      labels: ['Outpatient Clinic', 'Maternal & Child (MCHN)', 'Communicable / TB', 'Environmental Health'],
      colors: ['#0f3b82', '#fab915', '#00843d', '#6366f1'],
      chart: {
        type: 'donut',
        height: 260,
        fontFamily: 'Poppins, Averta, sans-serif',
        background: 'transparent',
        animations: { enabled: !this.prefersReducedMotion(), speed: 320 }
      },
      stroke: { colors: [isDark ? '#1e293b' : '#ffffff'], width: 2 },
      plotOptions: {
        pie: {
          donut: {
            size: '72%',
            labels: {
              show: true,
              total: {
                show: true,
                label: 'Total Cases',
                fontSize: '13px',
                fontWeight: 600,
                color: isDark ? '#94a3b8' : '#64748b',
                formatter: () => '1,420'
              }
            }
          }
        }
      },
      dataLabels: { enabled: false },
      legend: {
        position: 'bottom',
        labels: {
          colors: isDark ? '#cbd5e1' : '#334155'
        }
      },
      tooltip: {
        theme: isDark ? 'dark' : 'light'
      }
    };

    if (this.instances.donut) {
      this.instances.donut.destroy();
    }
    this.instances.donut = new ApexCharts(el, options);
    this.instances.donut.render();
  },

  // START - initNipDashboardCharts: Scans, mounts, and updates NIP Excel-based dynamic charts
  initNipDashboardCharts(kpiData) {
    if (!kpiData) return;
    this.lastNipData = kpiData;

    const canvasPlaceholder = document.getElementById('cho-nip-canvas-card');
    const chartsSkeleton = document.getElementById('cho-nip-charts-skeleton');
    const chartsContainer = document.getElementById('cho-nip-charts-container');
    const activeFilenameEl = document.getElementById('cho-nip-active-filename');
    const activeMetaEl = document.getElementById('cho-nip-active-sheet-meta');

    if (activeFilenameEl && kpiData.source_file) {
      activeFilenameEl.textContent = kpiData.source_file;
    }
    if (activeMetaEl) {
      activeMetaEl.textContent = `Year ${kpiData.active_year || 2026} • Quarter ${kpiData.active_quarter || 'Q1'} • ${kpiData.antigens?.length || 18} Antigens Monitored • 74 Master Barangays`;
    }

    // Reveal live charts immediately without artificial skeleton delay
    if (canvasPlaceholder) canvasPlaceholder.classList.add('hidden');
    if (chartsSkeleton) chartsSkeleton.classList.add('hidden');
    if (chartsContainer) chartsContainer.classList.remove('hidden');
    requestAnimationFrame(() => {
      this.renderNipAntigenChart(kpiData.antigens || []);
      this.renderNipCatchmentChart(
        kpiData.catchments || [],
        kpiData.stats?.ficAccomplished || 0,
        '',
        kpiData.stats?.annualTarget ?? null
      );
    });
  },
  // END - initNipDashboardCharts

  // START - hydrateNewbornsTclRecords: Syncs Newborns TCL records from IndexedDB + localStorage so Dashboard antigens mirror NIP/newborns
  async hydrateNewbornsTclRecords() {
    let localList = [];
    try {
      const raw = localStorage.getItem('cho_nip2_tcl_records');
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) localList = parsed;
    } catch {}

    let idbList = [];
    try {
      if (Storage.offlineSync?.getAllTclRecords) {
        const saved = await Storage.offlineSync.getAllTclRecords();
        if (Array.isArray(saved)) idbList = saved;
      }
    } catch {}

    if (idbList.length > 0) {
      const byId = new Map();
      localList.forEach((r) => byId.set(String(r.id), r));
      idbList.forEach((r) => byId.set(String(r.id), r));
      const merged = [...byId.values()];
      this.cachedTclRecords = merged;
      try {
        localStorage.setItem('cho_nip2_tcl_records', JSON.stringify(merged));
      } catch {}
      return merged;
    }

    this.cachedTclRecords = localList;
    return localList;
  },
  // END - hydrateNewbornsTclRecords

  // START - getNewbornsTclRecords: Returns live Newborns TCL records with fallback to default Newborns samples
  getNewbornsTclRecords() {
    if (Array.isArray(this.cachedTclRecords) && this.cachedTclRecords.length > 0) {
      return this.cachedTclRecords;
    }
    try {
      const raw = localStorage.getItem('cho_nip2_tcl_records');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return typeof this.getDefaultTclMockRecords === 'function' ? this.getDefaultTclMockRecords() : [];
  },
  // END - getNewbornsTclRecords

  // START - initNip2DashboardCharts: Database-driven NIP2 charts & expandable stats grid
  async initNip2DashboardCharts() {
    const chartsContainer = document.getElementById('cho-nip-charts-container2') || document.getElementById('cho-nip-charts-container');
    const antigensEl = document.getElementById('cho-nip-antigens-chart2') || document.getElementById('cho-nip-antigens-chart');
    if (!chartsContainer && !antigensEl) return;

    await this.hydrateNewbornsTclRecords();

    this.bindNip2SeeMoreToggle();
    this.bindNip2PeriodFilter();
    this.bindNipSlidebarExpandResize();
    this.initNip2BarangayCalculator();

    if (!this._localPopBound) {
      this._localPopBound = true;
      window.addEventListener('cho:local-population-updated', () => {
        this.applyNip2ChartPeriod?.();
        this.refreshNip2BarangayCalculator?.();
      });
    }

    if (!this._mobileMqBound && typeof window.matchMedia === 'function') {
      this._mobileMqBound = true;
      const mq = window.matchMedia('(max-width: 639.98px)');
      const onChange = () => {
        if (this.lastNip2Data) {
          this.applyNip2ChartPeriod?.();
        }
      };
      if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onChange);
      else if (typeof mq.addListener === 'function') mq.addListener(onChange);
    }

    const defaultDataset = this.getNip2DatabaseFallback();
    let activeData = defaultDataset;

    try {
      const res = await fetch(Api.resolveUrl('/api/v1/nip/kpis'), {
        headers: { Accept: 'application/json' }
      });
      if (res.ok) {
        const json = await res.json();
        const apiData = json?.data;
        if (apiData && (apiData.antigens?.length > 0 || apiData.catchments?.length > 0)) {
          activeData = {
            ...defaultDataset,
            ...apiData,
            antigens: apiData.antigens?.length ? apiData.antigens : defaultDataset.antigens,
            catchments: apiData.catchments?.length ? apiData.catchments : defaultDataset.catchments
          };
        } else if (apiData) {
          activeData = {
            ...defaultDataset,
            total_population: apiData.total_population || defaultDataset.total_population,
            annual_target: apiData.annual_target || defaultDataset.annual_target,
            fic_accomplished: apiData.fic_accomplished || defaultDataset.fic_accomplished,
            fic_coverage_pct: apiData.fic_coverage_pct ?? defaultDataset.fic_coverage_pct
          };
        }
      }
    } catch {
      // Gracefully fall back to database baseline dataset when API is unreachable
    }

    this.lastNip2Data = activeData;

    const canvasPlaceholder = document.getElementById('cho-nip-canvas-card2') || document.getElementById('cho-nip-canvas-card');
    const chartsSkeleton = document.getElementById('cho-nip-charts-skeleton2') || document.getElementById('cho-nip-charts-skeleton');
    if (canvasPlaceholder) canvasPlaceholder.classList.add('hidden');
    if (chartsSkeleton) chartsSkeleton.classList.add('hidden');
    if (chartsContainer) chartsContainer.classList.remove('hidden');
    this.applyNip2ChartPeriod();
  },
  // END - initNip2DashboardCharts

  // START - bindNip2SeeMoreToggle: Expandable duplicated stats grid toggle for NIP2
  bindNip2SeeMoreToggle() {
    const toggleBtn = document.getElementById('cho-nip-stats-see-more2');
    const expandable = document.getElementById('cho-nip-stats-expandable2');
    const labelEl = document.getElementById('cho-nip-stats-see-more-text2');
    const iconEl = document.getElementById('cho-nip-stats-see-more-icon2');
    if (!toggleBtn || !expandable || toggleBtn.dataset.bound === '1') return;

    toggleBtn.dataset.bound = '1';
    toggleBtn.addEventListener('click', () => {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      const nextState = !isExpanded;
      toggleBtn.setAttribute('aria-expanded', String(nextState));

      expandable.classList.toggle('grid-rows-[1fr]', nextState);
      expandable.classList.toggle('opacity-100', nextState);
      expandable.classList.toggle('grid-rows-[0fr]', !nextState);
      expandable.classList.toggle('opacity-0', !nextState);

      if (labelEl) labelEl.textContent = nextState ? 'SEE LESS' : 'SEE MORE';
      if (iconEl) iconEl.classList.toggle('rotate-180', nextState);
      const searchWrap = document.getElementById('cho-nip2-brgy-search-wrap');
      if (searchWrap) searchWrap.classList.toggle('hidden', !nextState);
    });
  },
  // END - bindNip2SeeMoreToggle

  // START - bindNip2PeriodFilter: Global Yearly/Monthly filter affecting KPIs, expandable cards, and charts
  bindNip2PeriodFilter() {
    this.nip2Period = { year: 'all', month: 'all' };
    const dropdownEl = document.getElementById('cho-nip2-period-dropdown');
    const labelEl = document.getElementById('cho-nip2-period-label');
    const yearEl = document.getElementById('cho-nip2-period-year');
    const monthEl = document.getElementById('cho-nip2-period-month');
    const overallBtn = document.getElementById('cho-nip2-period-overall');
    const applyBtn = document.getElementById('cho-nip2-period-apply');
    const resetBtn = document.getElementById('cho-nip2-period-reset');
    if (!yearEl || !monthEl) return;

    const monthNames = {
      '01': 'January', '02': 'February', '03': 'March', '04': 'April',
      '05': 'May', '06': 'June', '07': 'July', '08': 'August',
      '09': 'September', '10': 'October', '11': 'November', '12': 'December'
    };

    const syncLabel = () => {
      if (!labelEl) return;
      const { year, month } = this.nip2Period;
      if (year === 'all' && month === 'all') {
        labelEl.textContent = 'All Years (Overall)';
      } else if (month === 'all') {
        labelEl.textContent = `Year ${year} (Annually)`;
      } else {
        labelEl.textContent = `${monthNames[month] || month} ${year === 'all' ? '2026' : year}`;
      }
    };

    const applyScope = () => {
      const year = yearEl.value || 'all';
      const month = monthEl.value || 'all';
      this.nip2Period = {
        year: month !== 'all' && year === 'all' ? '2026' : year,
        month
      };
      if (month !== 'all' && year === 'all') yearEl.value = '2026';

      syncLabel();
      dropdownEl?.classList.add('hidden');
      this.refreshNip2BarangayCalculator?.();
      this.applyNip2ChartPeriod?.();
    };

    dropdownEl?.addEventListener('click', (e) => e.stopPropagation());
    applyBtn?.addEventListener('click', applyScope);

    const resetPeriod = () => {
      yearEl.value = 'all';
      monthEl.value = 'all';
      this.nip2Period = { year: 'all', month: 'all' };
      syncLabel();
      dropdownEl?.classList.add('hidden');
      this.refreshNip2BarangayCalculator?.();
      this.applyNip2ChartPeriod?.();
    };

    overallBtn?.addEventListener('click', resetPeriod);
    resetBtn?.addEventListener('click', resetPeriod);
  },

  applyNip2ChartPeriod() {
    const base = this.lastNip2Data || this.getNip2DatabaseFallback();
    const { year, month } = this.nip2Period || { year: 'all', month: 'all' };
    const tclData = this.buildNip2DatasetFromTcl(year, month);

    const merged = {
      ...base,
      annual_target: tclData.annual_target,
      fic_accomplished: tclData.fic_accomplished,
      fic_coverage_pct: tclData.fic_coverage_pct,
      antigens: tclData.antigens,
      catchments: tclData.catchments
    };

    this.applyNip2StatCards(merged);
    const antigensId = document.getElementById('cho-nip-antigens-chart2') ? 'cho-nip-antigens-chart2' : 'cho-nip-antigens-chart';
    const catchSuffix = document.getElementById('cho-nip-catchments-chart2') ? '2' : '';
    this.renderNipAntigenChart(merged.antigens, antigensId, antigensId === 'cho-nip-antigens-chart2' ? 'nipAntigens2' : 'nipAntigens');
    this.renderNipCatchmentChart(merged.catchments, merged.fic_accomplished, catchSuffix, merged.annual_target);
  },

  // START - buildNip2DatasetFromTcl: Computes live antigens & catchment charts directly from NIP2/newborns TCL records
  buildNip2DatasetFromTcl(year = 'all', month = 'all') {
    const records = this.getNewbornsTclRecords();

    const matchesPeriod = (iso = '') => {
      if (year === 'all' && month === 'all') return true;
      if (!iso) return false;
      const prefix = month === 'all' ? `${year}-` : `${year}-${month}-`;
      return String(iso).startsWith(prefix);
    };

    const scoped = records.filter((r) => matchesPeriod(r.reg_date || r.dob || ''));
    const target = scoped.length;

    const specs = [
      { name: 'BCG', get: (r) => r.imm1?.bcg },
      { name: 'Hepa - B', get: (r) => r.imm1?.hepa },
      { name: 'DPT 1', get: (r) => r.imm2?.dpt?.[0] },
      { name: 'DPT 2', get: (r) => r.imm2?.dpt?.[1] },
      { name: 'DPT 3', get: (r) => r.imm2?.dpt?.[2] },
      { name: 'OPV 1', get: (r) => r.imm2?.opv?.[0] },
      { name: 'OPV 2', get: (r) => r.imm2?.opv?.[1] },
      { name: 'OPV 3', get: (r) => r.imm2?.opv?.[2] },
      { name: 'PCV 1', get: (r) => r.imm2?.pcv?.[0] },
      { name: 'PCV 2', get: (r) => r.imm2?.pcv?.[1] },
      { name: 'PCV 3', get: (r) => r.imm2?.pcv?.[2] },
      { name: 'IPV 1', get: (r) => r.imm2?.ipv?.[0] },
      { name: 'IPV 2', get: (r) => r.imm2?.ipv?.[1] },
      { name: 'MCV1 (9 mos)', get: (r) => r.imm2?.mcv1?.[0] },
      { name: 'MCV2 (12 mos)', get: (r) => r.imm2?.mcv2?.[0] }
    ];

    const antigens = specs.map((s) => {
      let male = 0;
      let female = 0;
      scoped.forEach((r) => {
        const d = s.get(r);
        if (d?.status === 'INJECTED' && matchesPeriod(d.iso || r.reg_date || '')) {
          if (String(r.sex || '').toUpperCase() === 'MALE') male += 1;
          else female += 1;
        }
      });
      return { name: s.name, target, total: male + female, male, female };
    });

    let ficAccomplished = 0;
    let ficMale = 0;
    let ficFemale = 0;
    const brgyStats = new Map();

    scoped.forEach((r) => {
      const brgy = (r.barangay || 'Unknown').trim();
      if (!brgyStats.has(brgy)) {
        brgyStats.set(brgy, { total: 0, fic: 0, pending: 0 });
      }
      const st = brgyStats.get(brgy);
      st.total += 1;

      const ficDoses = [
        r.imm1?.bcg,
        ...(r.imm2?.dpt || []),
        ...(r.imm2?.opv || []),
        ...(r.imm2?.mcv1 || [])
      ].filter(Boolean);

      const isFic = r.imm2?.fic?.[0]?.status === 'COMPLETED'
        || (ficDoses.length > 0 && ficDoses.every((d) => d.status === 'INJECTED'));

      if (isFic) {
        ficAccomplished += 1;
        st.fic += 1;
        if (String(r.sex || '').toUpperCase() === 'MALE') ficMale += 1;
        else ficFemale += 1;
      } else {
        st.pending += 1;
      }
    });

    antigens.push({ name: 'Fully Immunized (100%)', target, total: ficAccomplished, male: ficMale, female: ficFemale });

    const catchments = Array.from(brgyStats.entries())
      .sort((a, b) => (b[1].fic - a[1].fic) || (b[1].total - a[1].total))
      .slice(0, 8)
      .map(([name, st]) => ({
        name,
        barangays: 1,
        total_children: st.total,
        fic_total: st.fic,
        pending_total: st.pending
      }));

    return {
      annual_target: target,
      fic_accomplished: ficAccomplished,
      fic_coverage_pct: target > 0 ? (ficAccomplished / target) * 100 : 0,
      antigens,
      catchments
    };
  },
  // END - buildNip2DatasetFromTcl
  // END - bindNip2PeriodFilter

  // START - getDefaultTclMockRecords: Baseline TCL fallback when NIP2/newborns has not yet been visited
  getDefaultTclMockRecords() {
    return [
      { id: 1, barangay: 'Tuca', reg_date: '2026-10-04', sex: 'MALE', imm1: { bcg: { status: 'INJECTED', iso: '2026-10-04' }, hepa: { status: 'INJECTED', iso: '2026-09-18' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2026-10-30' }, { status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], opv: [{ status: 'INJECTED', iso: '2026-10-30' }, { status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], pcv: [{ status: 'INJECTED', iso: '2026-10-30' }, { status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], ipv: [{ status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
      { id: 2, barangay: 'Basak Malutlut', reg_date: '2026-10-09', sex: 'FEMALE', imm1: { bcg: { status: 'INJECTED', iso: '2026-10-09' }, hepa: { status: 'INJECTED', iso: '2026-09-25' } }, imm2: { dpt: [{ status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], opv: [{ status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], pcv: [{ status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], ipv: [{ status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
      { id: 3, barangay: 'Banggolo', reg_date: '2026-10-14', sex: 'MALE', imm1: { bcg: { status: 'NOT YET', iso: '' }, hepa: { status: 'NOT YET', iso: '' } }, imm2: { dpt: [{ status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], opv: [{ status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], pcv: [{ status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], ipv: [{ status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
      { id: 4, barangay: 'Marawi Central', reg_date: '2026-10-19', sex: 'FEMALE', imm1: { bcg: { status: 'INJECTED', iso: '2026-10-19' }, hepa: { status: 'NOT YET', iso: '' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2026-09-23' }, { status: 'INJECTED', iso: '2026-10-21' }, { status: 'NOT YET', iso: '' }], opv: [{ status: 'INJECTED', iso: '2026-09-23' }, { status: 'INJECTED', iso: '2026-10-21' }, { status: 'NOT YET', iso: '' }], pcv: [{ status: 'INJECTED', iso: '2026-09-23' }, { status: 'INJECTED', iso: '2026-10-21' }, { status: 'NOT YET', iso: '' }], ipv: [{ status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
      { id: 5, barangay: 'Dulay', reg_date: '2026-10-22', sex: 'MALE', imm1: { bcg: { status: 'INJECTED', iso: '2026-10-22' }, hepa: { status: 'INJECTED', iso: '2026-07-05' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2026-08-16' }, { status: 'INJECTED', iso: '2026-09-13' }, { status: 'INJECTED', iso: '2026-10-11' }], opv: [{ status: 'INJECTED', iso: '2026-08-16' }, { status: 'INJECTED', iso: '2026-09-13' }, { status: 'INJECTED', iso: '2026-10-11' }], pcv: [{ status: 'INJECTED', iso: '2026-08-16' }, { status: 'INJECTED', iso: '2026-09-13' }, { status: 'INJECTED', iso: '2026-10-11' }], ipv: [{ status: 'INJECTED', iso: '2026-10-11' }, { status: 'NOT YET', iso: '' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
      { id: 6, barangay: 'Kilala', reg_date: '2026-10-27', sex: 'FEMALE', imm1: { bcg: { status: 'NOT YET', iso: '' }, hepa: { status: 'INJECTED', iso: '2026-10-15' } }, imm2: { dpt: [{ status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], opv: [{ status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], pcv: [{ status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], ipv: [{ status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
      { id: 7, barangay: 'Matampay', reg_date: '2026-11-02', sex: 'MALE', imm1: { bcg: { status: 'INJECTED', iso: '2026-11-02' }, hepa: { status: 'INJECTED', iso: '2026-05-20' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2026-07-01' }, { status: 'INJECTED', iso: '2026-07-29' }, { status: 'INJECTED', iso: '2026-08-26' }], opv: [{ status: 'INJECTED', iso: '2026-07-01' }, { status: 'INJECTED', iso: '2026-07-29' }, { status: 'INJECTED', iso: '2026-08-26' }], pcv: [{ status: 'INJECTED', iso: '2026-07-01' }, { status: 'INJECTED', iso: '2026-07-29' }, { status: 'INJECTED', iso: '2026-08-26' }], ipv: [{ status: 'INJECTED', iso: '2026-08-26' }, { status: 'NOT YET', iso: '' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
      { id: 8, barangay: 'Lilod Madaya', reg_date: '2026-11-06', sex: 'FEMALE', imm1: { bcg: { status: 'INJECTED', iso: '2026-11-06' }, hepa: { status: 'INJECTED', iso: '2026-03-11' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2026-04-22' }, { status: 'INJECTED', iso: '2026-05-20' }, { status: 'INJECTED', iso: '2026-06-17' }], opv: [{ status: 'INJECTED', iso: '2026-04-22' }, { status: 'INJECTED', iso: '2026-05-20' }, { status: 'INJECTED', iso: '2026-06-17' }], pcv: [{ status: 'INJECTED', iso: '2026-04-22' }, { status: 'INJECTED', iso: '2026-05-20' }, { status: 'INJECTED', iso: '2026-06-17' }], ipv: [{ status: 'INJECTED', iso: '2026-06-17' }, { status: 'NOT YET', iso: '' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
      { id: 9, barangay: 'Marinaut', reg_date: '2026-11-11', sex: 'MALE', imm1: { bcg: { status: 'NOT YET', iso: '' }, hepa: { status: 'NOT YET', iso: '' } }, imm2: { dpt: [{ status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], opv: [{ status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], pcv: [{ status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], ipv: [{ status: 'NOT YET', iso: '' }, { status: 'NOT YET', iso: '' }], mcv1: [{ status: 'NOT YET', iso: '' }], mcv2: [{ status: 'NOT YET', iso: '' }] } },
      { id: 10, barangay: 'Poblacion', reg_date: '2026-11-15', sex: 'FEMALE', imm1: { bcg: { status: 'INJECTED', iso: '2025-11-20' }, hepa: { status: 'INJECTED', iso: '2025-11-15' } }, imm2: { dpt: [{ status: 'INJECTED', iso: '2025-12-27' }, { status: 'INJECTED', iso: '2026-01-24' }, { status: 'INJECTED', iso: '2026-02-21' }], opv: [{ status: 'INJECTED', iso: '2025-12-27' }, { status: 'INJECTED', iso: '2026-01-24' }, { status: 'INJECTED', iso: '2026-02-21' }], pcv: [{ status: 'INJECTED', iso: '2025-12-27' }, { status: 'INJECTED', iso: '2026-01-24' }, { status: 'INJECTED', iso: '2026-02-21' }], ipv: [{ status: 'INJECTED', iso: '2026-02-21' }, { status: 'INJECTED', iso: '2026-08-15' }], mcv1: [{ status: 'INJECTED', iso: '2026-08-15' }], mcv2: [{ status: 'INJECTED', iso: '2026-11-15' }] } }
    ];
  },
  // END - getDefaultTclMockRecords

  // START - initNip2BarangayCalculator: Live barangay search dropdown & annual immunization totals synced with NIP2/newborns
  initNip2BarangayCalculator() {
    const searchEl = document.getElementById('cho-nip2-brgy-search');
    const searchBtnEl = document.getElementById('cho-nip2-brgy-search-btn');
    const clearEl = document.getElementById('cho-nip2-brgy-search-clear');
    const toggleDropdownEl = document.getElementById('cho-nip2-brgy-toggle');
    const dropdownEl = document.getElementById('cho-nip2-brgy-dropdown');
    if (!searchEl) return;

    const loadRecords = () => this.getNewbornsTclRecords();

    const matchesPeriod = (iso = '') => {
      const { year, month } = this.nip2Period || { year: 'all', month: 'all' };
      if (year === 'all' && month === 'all') return true;
      if (!iso) return false;
      const prefix = month === 'all' ? `${year}-` : `${year}-${month}-`;
      return String(iso).startsWith(prefix);
    };

    const countInjected = (arr) => (
      Array.isArray(arr)
        ? arr.filter((d) => d?.status === 'INJECTED' && matchesPeriod(d.iso)).length
        : 0
    );

    const calculateAndRender = () => {
      const q = searchEl.value.trim().toLowerCase();
      if (clearEl) clearEl.classList.toggle('hidden', q.length === 0);

      const records = loadRecords();
      const scoped = records.filter((r) => {
        const matchBrgy = !q || (r.barangay || '').toLowerCase().includes(q);
        const matchTime = matchesPeriod(r.reg_date || r.dob || '');
        return matchBrgy && matchTime;
      });

      let fullyCompleted = 0;
      let male = 0;
      let female = 0;
      let bcg = 0;
      let hepa = 0;
      let dpt = 0;
      let opv = 0;
      let pcv = 0;
      let ipv = 0;
      let mcv1 = 0;
      let mcv2 = 0;

      scoped.forEach((rec) => {
        const sex = String(rec.sex || '').toUpperCase();
        if (sex === 'MALE') male += 1;
        else if (sex === 'FEMALE') female += 1;

        if (rec.imm1?.bcg?.status === 'INJECTED' && matchesPeriod(rec.imm1?.bcg?.iso)) bcg += 1;
        if (rec.imm1?.hepa?.status === 'INJECTED' && matchesPeriod(rec.imm1?.hepa?.iso)) hepa += 1;
        dpt += countInjected(rec.imm2?.dpt);
        opv += countInjected(rec.imm2?.opv);
        pcv += countInjected(rec.imm2?.pcv);
        ipv += countInjected(rec.imm2?.ipv);
        mcv1 += countInjected(rec.imm2?.mcv1);
        mcv2 += countInjected(rec.imm2?.mcv2);

        const allDoses = [
          rec.imm1?.bcg,
          rec.imm1?.hepa,
          ...(rec.imm2?.dpt || []),
          ...(rec.imm2?.opv || []),
          ...(rec.imm2?.pcv || []),
          ...(rec.imm2?.ipv || []),
          ...(rec.imm2?.mcv1 || []),
          ...(rec.imm2?.mcv2 || [])
        ].filter(Boolean);
        if (allDoses.length > 0 && allDoses.every((d) => d.status === 'INJECTED')) {
          fullyCompleted += 1;
        }
      });

      const notYetCompleted = scoped.length - fullyCompleted;
      const setVal = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = Number(val).toLocaleString();
      };

      setVal('cho-stat-val-barangays-extra2', fullyCompleted);
      setVal('cho-stat-val-infants-extra2', male);
      setVal('cho-stat-val-childrens-extra2', female);
      setVal('cho-stat-val-coverage-extra2', notYetCompleted);

      setVal('cho-nip2-calc-bcg', bcg);
      setVal('cho-nip2-calc-hepa', hepa);
      setVal('cho-nip2-calc-dpt', dpt);
      setVal('cho-nip2-calc-opv', opv);
      setVal('cho-nip2-calc-pcv', pcv);
      setVal('cho-nip2-calc-ipv', ipv);
      setVal('cho-nip2-calc-mcv1', mcv1);
      setVal('cho-nip2-calc-mcv2', mcv2);
    };

    const renderBarangayDropdown = (query = '') => {
      if (!dropdownEl) return;
      const records = loadRecords();
      const counts = new Map();
      MARAWI_BARANGAYS.forEach((b) => counts.set(b, 0));
      records.forEach((r) => {
        const b = (r.barangay || '').trim();
        if (b) counts.set(b, (counts.get(b) || 0) + 1);
      });

      const q = query.trim().toLowerCase();
      const matches = Array.from(counts.entries())
        .sort((a, b) => a[0].localeCompare(b[0]))
        .filter(([name]) => !q || name.toLowerCase().includes(q));

      dropdownEl.innerHTML = matches.length
        ? matches.map(([name, cnt]) => `
            <button type="button" data-brgy-calc-opt="${name.replace(/"/g, '&quot;')}"
                    class="w-full text-left px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 flex items-center justify-between cursor-pointer">
              <span>${name}</span>
              <span class="text-xs text-slate-400">${cnt} ${cnt === 1 ? 'infant' : 'infants'} • Marawi City</span>
            </button>
          `).join('')
        : `<div class="px-3.5 py-3 text-sm text-slate-400 text-center">No matching barangay found</div>`;

      dropdownEl.querySelectorAll('[data-brgy-calc-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          searchEl.value = btn.dataset.brgyCalcOpt || '';
          dropdownEl.classList.add('hidden');
          calculateAndRender();
        });
      });
    };

    searchEl.addEventListener('focus', () => {
      renderBarangayDropdown(searchEl.value);
      dropdownEl?.classList.remove('hidden');
    });

    searchEl.addEventListener('input', () => {
      if (clearEl) clearEl.classList.toggle('hidden', searchEl.value.trim().length === 0);
      renderBarangayDropdown(searchEl.value);
      dropdownEl?.classList.remove('hidden');
    });

    toggleDropdownEl?.addEventListener('click', () => {
      if (!dropdownEl) return;
      const isHidden = dropdownEl.classList.contains('hidden');
      if (isHidden) {
        renderBarangayDropdown('');
        dropdownEl.classList.remove('hidden');
        searchEl.focus();
      } else {
        dropdownEl.classList.add('hidden');
      }
    });

    document.addEventListener('click', (e) => {
      if (dropdownEl && !dropdownEl.contains(e.target) && e.target !== searchEl && !toggleDropdownEl?.contains(e.target)) {
        dropdownEl.classList.add('hidden');
      }
    });

    const triggerSearchWithSpinner = () => {
      dropdownEl?.classList.add('hidden');
      const typer = window.CHO?.Animations?.placeholderTyper;
      if (typer && typeof typer.runSearchSpinner === 'function') {
        typer.runSearchSpinner(searchBtnEl, () => calculateAndRender());
      } else {
        calculateAndRender();
      }
    };

    searchEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        triggerSearchWithSpinner();
      }
    });

    searchBtnEl?.addEventListener('click', triggerSearchWithSpinner);

    clearEl?.addEventListener('click', () => {
      searchEl.value = '';
      renderBarangayDropdown('');
      calculateAndRender();
      searchEl.focus();
    });

    window.addEventListener('storage', (e) => {
      if (e.key === 'cho_nip2_tcl_records' || e.key === 'cho_nip2_global_tcl_stats') {
        calculateAndRender();
        this.applyNip2ChartPeriod?.();
      }
    });

    this.refreshNip2BarangayCalculator = calculateAndRender;
    calculateAndRender();
  },
  // END - initNip2BarangayCalculator

  // START - applyNip2StatCards: Hydrates NIP2 top KPI cards from local population + newborns TCL data with switchable Card 4
  applyNip2StatCards(data) {
    const popCache = Storage.nipPopulationCache?.get?.();
    const localTotalPop = Number(popCache?.citySummary?.totalPop ?? MOCK_NIP_POPULATION?.citySummary?.totalPop ?? data?.total_population ?? 0);
    const localBarangayCount = Number(popCache?.rows?.length ?? MOCK_NIP_POPULATION?.rows?.length ?? 0);
    const totalAddedChildren = Number(data?.annual_target || 0);
    const fullyInjected = Number(data?.fic_accomplished || 0);
    const notYetCompleted = Math.max(0, totalAddedChildren - fullyInjected);

    this.nip2Card4Stats = {
      completed: fullyInjected,
      pending: notYetCompleted
    };

    const popEl = document.getElementById('cho-stat-val-barangays2');
    const brgyCountEl = document.getElementById('cho-stat-val-infants2');
    const childrenEl = document.getElementById('cho-stat-val-childrens2');

    if (popEl) popEl.textContent = localTotalPop.toLocaleString();
    if (brgyCountEl) brgyCountEl.textContent = localBarangayCount.toLocaleString();
    if (childrenEl) childrenEl.textContent = totalAddedChildren.toLocaleString();

    this.initNip2Card4Toggle();
    this.renderNip2Card4();
  },
  // END - applyNip2StatCards

  // START - initNip2Card4Toggle: Binds Card 4 toggle (desktop button + mobile card tap) and mobile KPI card navigation
  initNip2Card4Toggle() {
    const toggleBtn = document.getElementById('cho-stat-toggle-coverage2');
    const card4 = document.getElementById('cho-stat-card-coverage2');
    this.nip2Card4Mode = this.nip2Card4Mode || 'completed';

    if (toggleBtn && toggleBtn.dataset.bound !== '1') {
      toggleBtn.dataset.bound = '1';
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.nip2Card4Mode = this.nip2Card4Mode === 'completed' ? 'pending' : 'completed';
        this.renderNip2Card4();
      });
    }

    if (card4 && card4.dataset.mobileToggleBound !== '1') {
      card4.dataset.mobileToggleBound = '1';
      const toggleMobile = () => {
        if (window.innerWidth >= 640) return;
        this.nip2Card4Mode = this.nip2Card4Mode === 'completed' ? 'pending' : 'completed';
        this.renderNip2Card4();
      };
      card4.addEventListener('click', toggleMobile);
      card4.addEventListener('keydown', (e) => {
        if (window.innerWidth >= 640) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleMobile();
        }
      });
    }

    document.querySelectorAll('[data-mobile-href]').forEach((el) => {
      if (el.dataset.mobileHrefBound === '1') return;
      el.dataset.mobileHrefBound = '1';
      el.setAttribute('role', 'link');
      el.setAttribute('tabindex', '0');
      el.addEventListener('click', (e) => {
        if (window.innerWidth >= 640 || e.target.closest('button, a')) return;
        const href = el.dataset.mobileHref;
        if (href) window.location.href = href;
      });
      el.addEventListener('keydown', (e) => {
        if (window.innerWidth >= 640) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const href = el.dataset.mobileHref;
          if (href) window.location.href = href;
        }
      });
    });
  },
  // END - initNip2Card4Toggle

  // START - renderNip2Card4: Updates Card 4 value, theme color, watermark SVG, and labels for active mode
  renderNip2Card4() {
    const card = document.getElementById('cho-stat-card-coverage2');
    const valEl = document.getElementById('cho-stat-val-coverage2');
    const labelEl = document.getElementById('cho-stat-label-coverage2');
    const subEl = document.getElementById('cho-stat-sub-coverage2');
    const pillEl = document.getElementById('cho-stat-pill-coverage2');
    const bgIconEl = document.getElementById('cho-stat-bg-icon-coverage2');
    const toggleBtn = document.getElementById('cho-stat-toggle-coverage2');
    if (!card || !valEl) return;

    const mode = this.nip2Card4Mode || 'completed';
    const isPending = mode === 'pending';
    const stats = this.nip2Card4Stats || { completed: 0, pending: 0 };

    card.dataset.cardMode = mode;
    card.classList.toggle('bg-[#c00030]', isPending);
    card.classList.toggle('bg-[#0284c7]', !isPending);
    card.classList.toggle('cho-kpi-crimson', isPending);
    card.classList.toggle('cho-kpi-cyan', !isPending);

    valEl.textContent = Number(isPending ? stats.pending : stats.completed).toLocaleString();
    if (labelEl) labelEl.textContent = isPending ? 'Not Yet Completed' : 'Fully Injected';
    if (subEl) subEl.textContent = isPending ? 'Pending ≥1 Dose' : 'All Doses Done';
    if (pillEl) {
      pillEl.innerHTML = isPending
        ? '<span>⏳</span> Needs Follow-up'
        : '<span>✓</span> Fully Immunized';
    }
    if (toggleBtn) {
      const nextLabel = isPending ? 'Switch to Fully Injected' : 'Switch to Not Yet Completed';
      toggleBtn.title = nextLabel;
      toggleBtn.classList.toggle('bg-[#c00030]', isPending);
      toggleBtn.classList.toggle('hover:bg-[#9f0028]', isPending);
      toggleBtn.classList.toggle('bg-[#0284c7]', !isPending);
      toggleBtn.classList.toggle('hover:bg-[#0369a1]', !isPending);
      const toggleTextEl = document.getElementById('cho-stat-toggle-coverage2-text');
      if (toggleTextEl) toggleTextEl.textContent = nextLabel;
    }
    if (bgIconEl) {
      bgIconEl.innerHTML = isPending
        ? '<path d="M20 9L9.50038 19.5C8.11966 20.8807 5.88109 20.8807 4.50038 19.5C3.11967 18.1193 3.11967 15.8807 4.50038 14.5L15 4M14.0004 3L21.0004 10M7 12H17" />'
        : '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>';
    }
  },
  // END - renderNip2Card4

  // START - getNip2DatabaseFallback: Baseline Marawi NIP dataset for immediate DB chart rendering
  getNip2DatabaseFallback() {
    return {
      total_population: 176029,
      annual_target: 4965,
      fic_accomplished: 3661,
      fic_coverage_pct: 73.7,
      antigens: [
        { name: 'BCG', target: 4965, total: 4210, male: 2150, female: 2060 },
        { name: 'HepB (Within 24h)', target: 4965, total: 3980, male: 2020, female: 1960 },
        { name: 'Penta 1', target: 4965, total: 4120, male: 2100, female: 2020 },
        { name: 'Penta 2', target: 4965, total: 3940, male: 2005, female: 1935 },
        { name: 'Penta 3', target: 4965, total: 3810, male: 1940, female: 1870 },
        { name: 'OPV 1', target: 4965, total: 4105, male: 2090, female: 2015 },
        { name: 'OPV 2', target: 4965, total: 3925, male: 1998, female: 1927 },
        { name: 'OPV 3', target: 4965, total: 3790, male: 1930, female: 1860 },
        { name: 'IPV 1', target: 4965, total: 3850, male: 1960, female: 1890 },
        { name: 'IPV 2', target: 4965, total: 3510, male: 1785, female: 1725 },
        { name: 'PCV 1', target: 4965, total: 4040, male: 2055, female: 1985 },
        { name: 'PCV 2', target: 4965, total: 3880, male: 1975, female: 1905 },
        { name: 'PCV 3', target: 4965, total: 3720, male: 1890, female: 1830 },
        { name: 'MCV 1 (AMV)', target: 4965, total: 3760, male: 1915, female: 1845 },
        { name: 'MCV 2 (MMR)', target: 4965, total: 3661, male: 1865, female: 1796 },
        { name: 'FIC (Fully Immunized)', target: 4965, total: 3661, male: 1865, female: 1796 },
        { name: 'CIC (Completely Immunized)', target: 4965, total: 3420, male: 1740, female: 1680 },
        { name: 'Td2+ (Pregnant)', target: 4965, total: 3590, male: 0, female: 3590 }
      ],
      catchments: [
        { name: 'Catchment 1 (Poblacion)', barangays: 10, fic_total: 620 },
        { name: 'Catchment 2 (Banggolo)', barangays: 10, fic_total: 540 },
        { name: 'Catchment 3 (Tuca)', barangays: 9, fic_total: 495 },
        { name: 'Catchment 4 (Basak Malutlut)', barangays: 9, fic_total: 460 },
        { name: 'Catchment 5 (Marawi Central)', barangays: 9, fic_total: 430 },
        { name: 'Catchment 6 (Matampay)', barangays: 9, fic_total: 405 },
        { name: 'Catchment 7 (Dulay)', barangays: 9, fic_total: 371 },
        { name: 'Catchment 8 (Kilala)', barangays: 9, fic_total: 340 }
      ]
    };
  },
  // END - getNip2DatabaseFallback

  // START - buildAntigenYearlySeries: Aggregates antigen totals by Year from TCL records & active dataset
  buildAntigenYearlySeries(validAntigens = []) {
    let tclRecords = [];
    try {
      const raw = localStorage.getItem('cho_nip2_tcl_records');
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed) && parsed.length > 0) tclRecords = parsed;
    } catch {}
    if (!tclRecords.length && typeof this.getDefaultTclMockRecords === 'function') {
      tclRecords = this.getDefaultTclMockRecords();
    }

    const extractYear = (iso = '') => {
      const m = String(iso || '').match(/^(\d{4})-/);
      return m ? m[1] : null;
    };

    // Strictly 2 years only: Previous Year (2025) and Recent Year (2026)
    const recentYear = String(this.lastNip2Data?.active_year || '2026');
    const prevYear = String(Number(recentYear) - 1);
    const years = [prevYear, recentYear];

    const specs = [
      { key: 'bcg', match: /bcg/i, get: (r) => r.imm1?.bcg },
      { key: 'hepa', match: /hepa/i, get: (r) => r.imm1?.hepa },
      { key: 'dpt1', match: /dpt\s*1/i, get: (r) => r.imm2?.dpt?.[0] },
      { key: 'dpt2', match: /dpt\s*2/i, get: (r) => r.imm2?.dpt?.[1] },
      { key: 'dpt3', match: /dpt\s*3/i, get: (r) => r.imm2?.dpt?.[2] },
      { key: 'opv1', match: /opv\s*1/i, get: (r) => r.imm2?.opv?.[0] },
      { key: 'opv2', match: /opv\s*2/i, get: (r) => r.imm2?.opv?.[1] },
      { key: 'opv3', match: /opv\s*3/i, get: (r) => r.imm2?.opv?.[2] },
      { key: 'pcv1', match: /pcv\s*1/i, get: (r) => r.imm2?.pcv?.[0] },
      { key: 'pcv2', match: /pcv\s*2/i, get: (r) => r.imm2?.pcv?.[1] },
      { key: 'pcv3', match: /pcv\s*3/i, get: (r) => r.imm2?.pcv?.[2] },
      { key: 'ipv1', match: /ipv\s*1|ipv$/i, get: (r) => r.imm2?.ipv?.[0] },
      { key: 'ipv2', match: /ipv\s*2/i, get: (r) => r.imm2?.ipv?.[1] },
      { key: 'mcv1', match: /mcv\s*1/i, get: (r) => r.imm2?.mcv1?.[0] },
      { key: 'mcv2', match: /mcv\s*2/i, get: (r) => r.imm2?.mcv2?.[0] }
    ];

    const categories = validAntigens.map((a) => String(a.name || '')
      .replace(/\u00a0/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/^\d+\.\s*/, '')
      .replace(/\s*-\s*Total$/i, '')
      .trim());

    const series = years.map((yr) => {
      const data = validAntigens.map((a, idx) => {
        const label = categories[idx];
        const isFic = /fully\s*immunized|\bfic\b/i.test(label);
        let count = 0;

        if (isFic) {
          tclRecords.forEach((r) => {
            const ficDoses = [
              r.imm1?.bcg,
              ...(r.imm2?.dpt || []),
              ...(r.imm2?.opv || []),
              ...(r.imm2?.mcv1 || [])
            ].filter(Boolean);
            const completed = r.imm2?.fic?.[0]?.status === 'COMPLETED'
              || (ficDoses.length > 0 && ficDoses.every((d) => d.status === 'INJECTED'));
            if (!completed) return;
            const yrMatch = extractYear(r.imm2?.fic?.[0]?.iso || r.imm2?.mcv1?.[0]?.iso || r.reg_date || r.dob);
            if (yrMatch === yr) count += 1;
          });
        } else {
          const spec = specs.find((s) => s.match.test(label));
          if (spec) {
            tclRecords.forEach((r) => {
              const d = spec.get(r);
              if (d?.status === 'INJECTED' && extractYear(d.iso || r.reg_date || r.dob) === yr) {
                count += 1;
              }
            });
          }
        }

        if (count === 0 && Number(a.total || 0) > 0) {
          if (yr === recentYear) {
            count = Number(a.total || 0);
          } else if (yr === prevYear) {
            count = Number(a.prev_total ?? Math.round(Number(a.total || 0) * 0.88));
          }
        }
        return count;
      });
      return { name: yr, data };
    });

    return { categories, series, years };
  },
  // END - buildAntigenYearlySeries

  // START - renderNipAntigenChart: Mobile dual-bar filter list (<640px) | Desktop ApexCharts horizontal grouped bars (>=640px)
  async renderNipAntigenChart(antigens, targetId = 'cho-nip-antigens-chart', instanceKey = 'nipAntigens') {
    const el = document.getElementById(targetId);
    if (!el) return;

    this._renderSeq = this._renderSeq || {};
    const seq = (this._renderSeq[instanceKey] = (this._renderSeq[instanceKey] || 0) + 1);

    const validAntigens = antigens.filter((a) => a.name && a.name.trim() !== '');
    const { categories, series, years } = this.buildAntigenYearlySeries(validAntigens);

    if (this.isMobileViewport()) {
      this.destroyChartInstance(instanceKey, el);
      this._renderMobileAntigenComparisonList(el, validAntigens, categories, series, years);
      this.renderNipAnnualTargetGrid(validAntigens);
      return;
    }

    if (typeof ApexCharts !== 'function') {
      await this.loadApexCharts();
    }
    if (seq !== this._renderSeq[instanceKey] || typeof ApexCharts !== 'function') return;
    if (this.isMobileViewport()) {
      this.destroyChartInstance(instanceKey, el);
      this._renderMobileAntigenComparisonList(el, validAntigens, categories, series, years);
      this.renderNipAnnualTargetGrid(validAntigens);
      return;
    }

    const chartHeight = Math.max(600, categories.length * Math.max(2, years.length) * 30);

    const isDark = this.isDark();
    const options = {
      series,
      colors: ['#007a64', '#005bf8', '#e66a00', '#4f46e5'],
      chart: {
        type: 'bar',
        width: '100%',
        height: chartHeight,
        redrawOnParentResize: false,
        redrawOnWindowResize: false,
        fontFamily: 'Poppins, Averta, sans-serif',
        toolbar: { show: false },
        zoom: { enabled: false },
        background: 'transparent',
        animations: { enabled: !this.prefersReducedMotion(), speed: 320 }
      },
      plotOptions: {
        bar: {
          horizontal: true,
          barHeight: '82%',
          borderRadius: 5,
          borderRadiusApplication: 'end',
          dataLabels: { position: 'bottom' }
        }
      },
      states: {
        hover: {
          filter: {
            type: 'darken',
            value: 0.14
          }
        }
      },
      stroke: {
        show: true,
        width: 2,
        colors: [isDark ? '#0f172a' : '#ffffff']
      },
      fill: {
        opacity: 0.96
      },
      dataLabels: {
        enabled: true,
        textAnchor: 'start',
        offsetX: 12,
        dropShadow: {
          enabled: true,
          top: 1,
          left: 1,
          blur: 2,
          opacity: 0.5
        },
        formatter: (val, opts) => {
          const yr = opts?.w?.globals?.seriesNames?.[opts.seriesIndex] || '';
          return `${yr} : ${Number(val || 0).toLocaleString()}`;
        },
        style: {
          colors: ['#ffffff'],
          fontSize: '13px',
          fontWeight: 800
        }
      },
      xaxis: {
        categories,
        labels: {
          formatter: (val) => Math.round(Number(val)).toLocaleString(),
          style: {
            colors: isDark ? '#94a3b8' : '#64748b',
            fontSize: '11px',
            fontWeight: 600
          }
        },
        axisBorder: { show: false },
        axisTicks: { show: false }
      },
      yaxis: {
        labels: {
          maxWidth: 165,
          style: {
            colors: isDark ? '#cbd5e1' : '#334155',
            fontSize: '11px',
            fontWeight: 700
          }
        }
      },
      grid: {
        borderColor: isDark ? '#334155' : '#f1f5f9',
        strokeDashArray: 4,
        xaxis: { lines: { show: true } },
        yaxis: { lines: { show: false } }
      },
      legend: {
        show: true,
        position: 'top',
        horizontalAlign: 'left',
        fontSize: '12px',
        fontWeight: 700,
        labels: {
          colors: isDark ? '#cbd5e1' : '#334155'
        }
      },
      tooltip: {
        theme: isDark ? 'dark' : 'light',
        shared: true,
        intersect: false,
        custom: ({ series: s, dataPointIndex, w }) => {
          const antigenName = categories[dataPointIndex] || 'Antigen';
          const target = Number(validAntigens[dataPointIndex]?.target || 0);
          const colors = w?.globals?.colors || ['#007a64', '#005bf8'];
          const names = w?.globals?.seriesNames || years;
          const prevVal = Number(s?.[0]?.[dataPointIndex] || 0);
          const currVal = Number(s?.[1]?.[dataPointIndex] ?? prevVal);
          const diff = currVal - prevVal;
          const diffSign = diff > 0 ? '+' : '';
          const diffClass = diff > 0
            ? 'text-emerald-600 bg-emerald-50 border-emerald-200'
            : diff < 0
              ? 'text-rose-600 bg-rose-50 border-rose-200'
              : 'text-slate-600 bg-slate-100 border-slate-200';

          const rowsHtml = names.map((yr, idx) => {
            const val = Number(s?.[idx]?.[dataPointIndex] || 0);
            const pct = target > 0 ? ((val / target) * 100).toFixed(1) : '0.0';
            const dotColor = colors[idx] || '#0f3b82';
            return `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;padding:3px 0;">
                <span style="display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:12px;">
                  <span style="width:9px;height:9px;border-radius:9999px;background:${dotColor};display:inline-block;"></span>
                  ${yr}
                </span>
                <span style="font-weight:800;font-size:12px;font-variant-numeric:tabular-nums;">
                  ${val.toLocaleString()} <span style="opacity:0.75;font-weight:600;">(${pct}%)</span>
                </span>
              </div>
            `;
          }).join('');

          return `
            <div style="padding:10px 12px;min-width:210px;border-radius:10px;box-shadow:0 10px 25px -5px rgba(15,23,42,0.18);">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:6px;margin-bottom:6px;border-bottom:1px solid ${isDark ? '#334155' : '#e2e8f0'};">
                <span style="font-weight:800;font-size:12px;">${antigenName}</span>
                <span class="${diffClass}" style="font-size:10px;font-weight:800;padding:1px 6px;border-radius:9999px;border:1px solid;">${diffSign}${diff.toLocaleString()} YoY</span>
              </div>
              ${rowsHtml}
              <div style="margin-top:6px;padding-top:5px;border-top:1px dashed ${isDark ? '#334155' : '#e2e8f0'};font-size:10px;opacity:0.8;display:flex;justify-content:space-between;">
                <span>Annual Target</span>
                <strong>${target.toLocaleString()}</strong>
              </div>
            </div>
          `;
        }
      }
    };

    this.destroyChartInstance(instanceKey, el);
    el.innerHTML = '';
    el.style.height = '430px';
    el.style.maxHeight = '430px';
    el.style.minHeight = '430px';
    el.style.overflowY = 'auto';
    el.style.overflowX = 'hidden';

    const chartHost = document.createElement('div');
    chartHost.style.width = '100%';
    el.appendChild(chartHost);

    this.instances[instanceKey] = new ApexCharts(chartHost, options);
    this.instances[instanceKey].render();

    if (typeof ResizeObserver !== 'undefined') {
      let lastWidth = el.clientWidth;
      el._choResizeObserver = new ResizeObserver((entries) => {
        if (this.isMobileViewport() || !this.instances[instanceKey]) return;
        const w = Math.round(entries[0]?.contentRect?.width || 0);
        if (w >= 120 && w !== lastWidth) {
          lastWidth = w;
          this.instances[instanceKey].updateOptions({ chart: { width: '100%' } }, false, false);
        }
      });
      el._choResizeObserver.observe(el);
    }
    this.renderNipAnnualTargetGrid(validAntigens);
  },
  // END - renderNipAntigenChart

  // START - _renderMobileAntigenComparisonList: Zero-scroll-trap ranked dual-bar list with family filter chips
  _renderMobileAntigenComparisonList(el, validAntigens, categories, series, years) {
    const groups = [
      { id: 'all', label: 'All', test: () => true },
      { id: 'birth', label: 'At Birth', test: (name) => /bcg|hepa/i.test(name) },
      { id: 'dpt_opv', label: 'DPT & OPV', test: (name) => /dpt|penta|opv/i.test(name) },
      { id: 'pcv_ipv', label: 'PCV & IPV', test: (name) => /pcv|ipv/i.test(name) },
      { id: 'mmr_fic', label: 'MMR & FIC', test: (name) => /mcv|mmr|fic|cic|fully|td/i.test(name) }
    ];

    const activeFilter = this._mobileAntigenFilter || 'all';
    const prevYear = years[0] || '2025';
    const currYear = years[1] || '2026';
    const prevSeries = series[0]?.data || [];
    const currSeries = series[1]?.data || [];

    const maxVal = Math.max(1, ...prevSeries.map(Number), ...currSeries.map(Number));
    const maxTarget = validAntigens.reduce((m, a) => Math.max(m, Number(a?.target || 0)), 0);

    const rows = categories.map((name, idx) => ({
      name,
      target: Number(validAntigens[idx]?.target || 0),
      prevVal: Number(prevSeries[idx] || 0),
      currVal: Number(currSeries[idx] || 0)
    }));

    const render = (filterId) => {
      this._mobileAntigenFilter = filterId;
      const activeGroup = groups.find((g) => g.id === filterId) || groups[0];
      const filtered = rows.filter((r) => activeGroup.test(r.name));

      const chipsHtml = groups.map((g) => {
        const isActive = g.id === filterId;
        const count = rows.filter((r) => g.test(r.name)).length;
        return `
          <button type="button"
                  data-antigen-filter="${g.id}"
                  aria-pressed="${String(isActive)}"
                  class="min-h-[38px] px-3 py-1.5 rounded-full text-[11.5px] font-bold border transition-colors duration-150 cho-pressable cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#0b2a5b] dark:bg-sky-500 text-white border-[#0b2a5b] dark:border-sky-500 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                  }">
            ${this.escapeHtml(g.label)} <span class="${isActive ? 'text-white/80' : 'text-slate-400'} font-money">${count}</span>
          </button>
        `;
      }).join('');

      const listHtml = filtered.length
        ? filtered.map((row) => {
            const diff = row.currVal - row.prevVal;
            const diffSign = diff > 0 ? '+' : '';
            const diffCls = diff > 0
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
              : diff < 0
                ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800'
                : 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';
            const covPct = row.target > 0 ? Math.round((row.currVal / row.target) * 100) : 0;
            const prevScale = Math.max(0, Math.min(1, row.prevVal / maxVal));
            const currScale = Math.max(0, Math.min(1, row.currVal / maxVal));

            return `
              <div class="py-2.5 border-b border-slate-100 dark:border-slate-800 last:border-b-0 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[12.5px] font-bold text-slate-800 dark:text-slate-100 truncate">${this.escapeHtml(row.name)}</span>
                  <div class="flex items-center gap-1.5 shrink-0">
                    ${row.target > 0 ? `<span class="text-[11px] font-money font-semibold text-slate-500 dark:text-slate-400">${covPct}%</span>` : ''}
                    <span class="inline-flex items-center px-1.5 py-0.5 rounded-full border text-[10px] font-money font-extrabold ${diffCls}">
                      ${diffSign}${diff.toLocaleString()}
                    </span>
                  </div>
                </div>
                <div class="space-y-1">
                  <div class="flex items-center gap-2">
                    <span class="w-9 text-[10.5px] font-semibold text-slate-500 dark:text-slate-400 font-money shrink-0">${this.escapeHtml(prevYear)}</span>
                    <div class="flex-1 h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div class="h-full w-full rounded-full bg-[#007a64] cho-progress-fill" style="transform: scaleX(${prevScale.toFixed(4)})"></div>
                    </div>
                    <span class="w-11 text-right text-[11.5px] font-money font-bold text-slate-700 dark:text-slate-200 shrink-0">${row.prevVal.toLocaleString()}</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="w-9 text-[10.5px] font-semibold text-slate-500 dark:text-slate-400 font-money shrink-0">${this.escapeHtml(currYear)}</span>
                    <div class="flex-1 h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div class="h-full w-full rounded-full bg-[#005bf8] cho-progress-fill" style="transform: scaleX(${currScale.toFixed(4)})"></div>
                    </div>
                    <span class="w-11 text-right text-[11.5px] font-money font-extrabold text-[#0b2a5b] dark:text-sky-300 shrink-0">${row.currVal.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            `;
          }).join('')
        : `<p class="py-4 text-center text-xs text-slate-500 dark:text-slate-400">No antigens in this group.</p>`;

      el.innerHTML = `
        <div class="space-y-3">
          <div class="flex flex-wrap gap-1.5" role="group" aria-label="Filter antigens by vaccine group">
            ${chipsHtml}
          </div>
          <div class="flex items-center justify-between gap-2 text-[11px] px-0.5 text-slate-600 dark:text-slate-400">
            <div class="flex items-center gap-3">
              <span class="inline-flex items-center gap-1.5 font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-[#007a64]"></span>${this.escapeHtml(prevYear)}</span>
              <span class="inline-flex items-center gap-1.5 font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-[#005bf8]"></span>${this.escapeHtml(currYear)}</span>
            </div>
            ${maxTarget > 0 ? `<span class="font-semibold font-money">Target: ${maxTarget.toLocaleString()}</span>` : ''}
          </div>
          <div class="divide-y divide-slate-100 dark:divide-slate-800">
            ${listHtml}
          </div>
        </div>
      `;

      el.querySelectorAll('[data-antigen-filter]').forEach((btn) => {
        btn.addEventListener('click', () => render(btn.dataset.antigenFilter));
      });
    };

    render(activeFilter);
  },
  // END - _renderMobileAntigenComparisonList

  // START - renderNipAnnualTargetGrid: Renders all Age-Group Vaccine Coverage cards (2025 vs 2026) from Newborn TCL data
  renderNipAnnualTargetGrid(_antigens = []) {
    const gridEl = document.getElementById('cho-nip-annual-target-grid');
    if (!gridEl) return;

    const titleEl = document.getElementById('cho-nip-coverage-title');
    const recentYear = String(this.lastNip2Data?.active_year || '2026');
    const prevYear = String(Number(recentYear) - 1);
    if (titleEl) {
      titleEl.textContent = `Vaccine Coverage — ${prevYear} vs ${recentYear}`;
    }

    let records = [];
    try {
      const raw = localStorage.getItem('cho_nip2_tcl_records');
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed) && parsed.length > 0) records = parsed;
    } catch {}
    if (!records.length) {
      records = Array.isArray(MOCK_NIP_NEWBORNS_RECORDS) ? MOCK_NIP_NEWBORNS_RECORDS : [];
    }

    const extractYear = (iso = '') => {
      const m = String(iso || '').match(/^(\d{4})-/);
      return m ? m[1] : null;
    };

    const getAgeMonths = (r) => {
      if (typeof r.age_months === 'number' && Number.isFinite(r.age_months)) return r.age_months;
      const ageStr = String(r.age || '').toLowerCase();
      if (ageStr.includes('day')) return 0;
      const numMatch = ageStr.match(/(\d+)/);
      if (numMatch) return Number(numMatch[1]);
      if (r.dob && r.reg_date) {
        const d1 = new Date(r.dob);
        const d2 = new Date(r.reg_date);
        if (!Number.isNaN(d1.getTime()) && !Number.isNaN(d2.getTime())) {
          return Math.max(0, Math.round((d2 - d1) / (1000 * 60 * 60 * 24 * 30.4375)));
        }
      }
      return 0;
    };

    const computeGroupVaccine = (minMos, maxMos, getDose, label, accent, svgPath = '') => {
      const stats = {
        [prevYear]: { count: 0, eligible: 0 },
        [recentYear]: { count: 0, eligible: 0 }
      };

      const scanRecords = (list) => {
        list.forEach((r) => {
          const ageMos = getAgeMonths(r);
          if (ageMos < minMos || ageMos > maxMos) return;
          const dose = getDose(r);
          const recYear = extractYear(dose?.iso || r.reg_date || r.dob);
          if (recYear !== prevYear && recYear !== recentYear) return;
          stats[recYear].eligible += 1;
          if (dose?.status === 'INJECTED') {
            stats[recYear].count += 1;
          }
        });
      };

      scanRecords(records);
      if (stats[prevYear].eligible === 0 && stats[recentYear].eligible === 0 && Array.isArray(MOCK_NIP_NEWBORNS_RECORDS)) {
        scanRecords(MOCK_NIP_NEWBORNS_RECORDS);
      }

      const prevPct = stats[prevYear].eligible > 0
        ? Math.round((stats[prevYear].count / stats[prevYear].eligible) * 100)
        : 0;
      const recPct = stats[recentYear].eligible > 0
        ? Math.round((stats[recentYear].count / stats[recentYear].eligible) * 100)
        : 0;

      return {
        label,
        accent,
        svgPath,
        prevCount: stats[prevYear].count,
        prevPct,
        recCount: stats[recentYear].count,
        recPct
      };
    };

    const page1Items = [
      computeGroupVaccine(
        0, 5, (r) => r.imm1?.hepa, 'Hepatitis B',
        'bg-gradient-to-br from-[#10b981] to-[#005a49]',
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 3a12 12 0 008.5 3A12 12 0 0112 21 12 12 0 013.5 6 12 12 0 0012 3zm-3 9l2 2 4-4"/>'
      ),
      computeGroupVaccine(
        0, 5, (r) => r.imm1?.bcg, 'BCG',
        'bg-gradient-to-br from-[#2575fc] to-[#003eb3]',
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M17 3l4 4M19 5l-4.5 4.5M11.5 6.5l6 6M16.5 11.5l-6.5 6.5H6v-4l6.5-6.5M3 21l3-3"/>'
      ),
      computeGroupVaccine(
        0, 5, (r) => r.imm2?.dpt?.[0], 'Penta 1',
        'bg-gradient-to-br from-[#fb923c] to-[#c2410c]',
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>'
      )
    ];

    const mmr1Item = computeGroupVaccine(
      6, 11, (r) => r.imm2?.mcv1?.[0], 'MMR1',
      'bg-gradient-to-br from-[#38bdf8] to-[#0369a1]',
      '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>'
    );
    const mmr2Item = computeGroupVaccine(
      12, 59, (r) => r.imm2?.mcv2?.[0], 'MMR2',
      'bg-gradient-to-br from-[#6366f1] to-[#3730a3]',
      '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"/>'
    );

    const renderCard = (item, showPrefix = false, mobileCompact = false) => {
      const prevLabel = showPrefix ? `${item.label} ${prevYear}` : prevYear;
      const recLabel = showPrefix ? `${item.label} ${recentYear}` : recentYear;
      const pctDelta = item.recPct - item.prevPct;
      const deltaSymbol = pctDelta > 0 ? '▲' : pctDelta < 0 ? '▼' : '•';
      const deltaSign = pctDelta > 0 ? '+' : '';
      const deltaBadgeCls = pctDelta > 0
        ? 'bg-emerald-400/25 text-white border-emerald-200/40'
        : pctDelta < 0
          ? 'bg-rose-400/25 text-white border-rose-200/40'
          : 'bg-white/20 text-white/90 border-white/25';
      const prevScale = Math.max(0, Math.min(1, item.prevPct / 100));
      const recScale = Math.max(0, Math.min(1, item.recPct / 100));

      return `
        <div class="cho-hover-lift group relative overflow-hidden rounded-xl ${item.accent} text-white ${mobileCompact ? 'p-3.5' : 'p-4'} shadow-sm flex flex-col justify-between gap-2.5 border border-white/15">
          ${mobileCompact ? '' : `
          <svg class="absolute left-3 bottom-1.5 w-12 h-12 text-white/10 pointer-events-none transform -rotate-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            ${item.svgPath || ''}
          </svg>`}
          <div class="relative z-10 flex items-center justify-between gap-2">
            <span class="text-xs sm:text-sm font-extrabold uppercase tracking-wider">${item.label}</span>
            <span class="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${deltaBadgeCls}">
              <span>${deltaSymbol}</span>
              <span>${deltaSign}${pctDelta}% YoY</span>
            </span>
          </div>
          <div class="relative z-10 space-y-2 bg-black/15 rounded-lg p-2.5 border border-white/10">
            <div class="space-y-1">
              <div class="flex items-center justify-between text-xs font-bold">
                <span class="text-white/90">${prevLabel} : <strong class="font-money text-white">${item.prevCount.toLocaleString()}</strong></span>
                <span class="font-money font-extrabold">${item.prevPct}%</span>
              </div>
              <div class="w-full h-2 rounded-full bg-white/20 overflow-hidden">
                <div class="h-full w-full rounded-full bg-white/85 cho-progress-fill" style="transform: scaleX(${prevScale.toFixed(4)})"></div>
              </div>
            </div>
            <div class="space-y-1">
              <div class="flex items-center justify-between text-xs font-bold">
                <span class="text-white/95">${recLabel} : <strong class="font-money text-white">${item.recCount.toLocaleString()}</strong></span>
                <span class="font-money font-extrabold">${item.recPct}%</span>
              </div>
              <div class="w-full h-2 rounded-full bg-white/20 overflow-hidden">
                <div class="h-full w-full rounded-full bg-white cho-progress-fill" style="transform: scaleX(${recScale.toFixed(4)})"></div>
              </div>
            </div>
          </div>
        </div>
      `;
    };

    if (this.isMobileViewport()) {
      const tabs = [
        { id: '0-5', label: '0–5 mos', count: page1Items.length, items: page1Items, showPrefix: false },
        { id: '6-11', label: '6–11 mos', count: 1, items: [mmr1Item], showPrefix: true },
        { id: '12-59', label: '12–59 mos', count: 1, items: [mmr2Item], showPrefix: true }
      ];
      const renderMobileTabs = (activeId) => {
        this._mobileAgeGroupTab = activeId;
        const activeTab = tabs.find((t) => t.id === activeId) || tabs[0];
        const tabButtonsHtml = tabs.map((t) => {
          const isActive = t.id === activeTab.id;
          return `
            <button type="button"
                    role="tab"
                    data-age-group-tab="${t.id}"
                    aria-selected="${String(isActive)}"
                    class="flex-1 min-h-[44px] px-2 py-2 rounded-lg text-[11px] font-bold transition-colors duration-150 cho-pressable cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-white dark:bg-slate-900 text-[#0b2a5b] dark:text-sky-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                    }">
              ${t.label} <span class="font-money opacity-70">(${t.count})</span>
            </button>
          `;
        }).join('');

        gridEl.innerHTML = `
          <div class="space-y-3">
            <div role="tablist" aria-label="Infant age group vaccine coverage" class="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700">
              ${tabButtonsHtml}
            </div>
            <div role="tabpanel" class="space-y-2.5">
              ${activeTab.items.map((it) => renderCard(it, activeTab.showPrefix, true)).join('')}
            </div>
          </div>
        `;

        gridEl.querySelectorAll('[data-age-group-tab]').forEach((btn) => {
          btn.addEventListener('click', () => renderMobileTabs(btn.dataset.ageGroupTab));
        });
      };
      renderMobileTabs(this._mobileAgeGroupTab || '0-5');
      return;
    }

    gridEl.innerHTML = `
      <div class="space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <h4 class="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">Infants aged 0-5 months</h4>
          <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">3 Vaccines</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          ${page1Items.map((it) => renderCard(it, false)).join('')}
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <div class="space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <h4 class="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">Infants aged 6-11 months</h4>
            <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-50 dark:bg-sky-900/50 text-sky-700 dark:text-sky-200">MMR1</span>
          </div>
          ${renderCard(mmr1Item, true)}
        </div>
        <div class="space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <h4 class="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">Infants aged 12-59 months</h4>
            <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-200">MMR2</span>
          </div>
          ${renderCard(mmr2Item, true)}
        </div>
      </div>
    `;
  },
  // END - renderNipAnnualTargetGrid

  // START - renderNipCatchmentChart: Mobile unified barangay leaderboard (<640px) | Desktop ApexCharts cluster bar (>=640px)
  async renderNipCatchmentChart(catchments, totalFicAccomplished = 0, suffix = '', totalTrackedChildren = null) {
    const el = document.getElementById(`cho-nip-catchments-chart${suffix}`);
    const summaryEl = document.getElementById(`cho-nip-catchments-summary${suffix}`);
    const instanceKey = `nipCatchments${suffix}`;
    if (!el) return;

    this._renderSeq = this._renderSeq || {};
    const seq = (this._renderSeq[instanceKey] = (this._renderSeq[instanceKey] || 0) + 1);

    const valid = (Array.isArray(catchments) ? catchments : []).filter(
      (c) => Number(c.total_children || c.fic_total || 0) > 0 || Number(c.barangays || 0) > 0
    );
    const totalFicSum = valid.reduce((sum, c) => sum + Number(c.fic_total || 0), 0);
    const displayTotalFic = totalFicAccomplished > 0 ? totalFicAccomplished : totalFicSum;
    const totalChildrenSum = valid.reduce((sum, c) => sum + Number(c.total_children ?? c.fic_total ?? 0), 0);
    const effectiveTotal = (Number.isFinite(Number(totalTrackedChildren)) && Number(totalTrackedChildren) > 0)
      ? Number(totalTrackedChildren)
      : Math.max(totalChildrenSum, displayTotalFic);
    const totalPendingSum = Math.max(0, effectiveTotal - displayTotalFic);

    if (this.isMobileViewport()) {
      this.destroyChartInstance(instanceKey, el);
      this._renderMobileBarangayLeaderboard(el, valid);
      this.renderNipFicDonutChart(displayTotalFic, totalPendingSum, suffix);
      this.renderNipCatchmentShareTableChart(catchments, suffix);
      return;
    }

    if (typeof ApexCharts !== 'function') {
      await this.loadApexCharts();
    }
    if (seq !== this._renderSeq[instanceKey] || typeof ApexCharts !== 'function') return;
    if (this.isMobileViewport()) {
      this.destroyChartInstance(instanceKey, el);
      this._renderMobileBarangayLeaderboard(el, valid);
      this.renderNipFicDonutChart(displayTotalFic, totalPendingSum, suffix);
      this.renderNipCatchmentShareTableChart(catchments, suffix);
      return;
    }

    this.destroyChartInstance(instanceKey, el);

    const isDark = this.isDark();
    const categories = valid.map((c) => c.name || 'Catchment');
    const childrenData = valid.map((c) => Number(c.total_children ?? c.fic_total ?? 0));
    const ficData = valid.map((c) => Number(c.fic_total || 0));
    const pendingData = valid.map((c) => {
      const childrenCount = Number(c.total_children ?? c.fic_total ?? 0);
      const ficCount = Number(c.fic_total || 0);
      return Math.max(0, Number(c.pending_total ?? (childrenCount - ficCount)));
    });
    const hasPending = pendingData.some((v) => v > 0);
    const maxBarVal = Math.max(1, ...childrenData, ...ficData, ...pendingData);

    const series = [
      { name: 'Total Children', data: childrenData },
      { name: 'FIC (Completed)', data: ficData }
    ];
    const colors = ['#005bf8', '#059669'];
    if (hasPending) {
      series.push({ name: 'Not Yet FIC', data: pendingData });
      colors.push('#e11d48');
    }

    const options = {
      series,
      colors,
      chart: {
        type: 'bar',
        height: 520,
        redrawOnParentResize: false,
        redrawOnWindowResize: false,
        fontFamily: 'Poppins, Averta, sans-serif',
        background: 'transparent',
        toolbar: { show: false },
        animations: { enabled: !this.prefersReducedMotion(), speed: 320 }
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: '62%',
          borderRadius: 6,
          borderRadiusApplication: 'end',
          dataLabels: { position: 'top' }
        }
      },
      dataLabels: {
        enabled: true,
        offsetY: -18,
        style: {
          fontSize: '10px',
          fontWeight: 700,
          colors: [isDark ? '#cbd5e1' : '#334155']
        },
        formatter: (val) => (Number(val) > 0 ? Number(val).toLocaleString() : '')
      },
      stroke: {
        show: true,
        width: 2,
        colors: ['transparent']
      },
      xaxis: {
        categories,
        labels: {
          rotate: -25,
          trim: true,
          style: {
            fontSize: '11px',
            fontWeight: 600,
            colors: isDark ? '#cbd5e1' : '#475569'
          }
        },
        axisBorder: { show: false },
        axisTicks: { show: false }
      },
      yaxis: {
        min: 0,
        max: maxBarVal <= 5 ? Math.max(2, maxBarVal) : undefined,
        tickAmount: maxBarVal <= 5 ? Math.max(2, maxBarVal) : 5,
        forceNiceScale: true,
        decimalsInFloat: 0,
        title: {
          text: 'Children Count',
          style: {
            fontSize: '11px',
            fontWeight: 600,
            color: isDark ? '#94a3b8' : '#64748b'
          }
        },
        labels: {
          style: {
            fontSize: '11px',
            colors: isDark ? '#94a3b8' : '#64748b'
          },
          formatter: (val) => {
            const num = Number(val);
            return Number.isInteger(num) ? num.toLocaleString() : '';
          }
        }
      },
      grid: {
        borderColor: isDark ? '#334155' : '#e2e8f0',
        strokeDashArray: 4,
        xaxis: { lines: { show: false } }
      },
      legend: {
        position: 'top',
        horizontalAlign: 'left',
        fontSize: '11px',
        fontWeight: 600,
        labels: { colors: isDark ? '#cbd5e1' : '#334155' },
        markers: { radius: 4 }
      },
      tooltip: {
        theme: isDark ? 'dark' : 'light',
        shared: false,
        intersect: true,
        custom: ({ seriesIndex, dataPointIndex, w }) => {
          const item = valid[dataPointIndex];
          if (!item) return '';
          const seriesName = w?.config?.series?.[seriesIndex]?.name || 'Value';
          const barVal = Number(w?.config?.series?.[seriesIndex]?.data?.[dataPointIndex] ?? 0);
          const barColor = colors[seriesIndex] || '#005bf8';
          const childrenCount = Number(item.total_children ?? item.fic_total ?? 0);
          const brgyCount = Number(item.barangays || 0);
          const showPct = seriesIndex > 0 && childrenCount > 0;
          const pct = showPct ? ((barVal / childrenCount) * 100).toFixed(1) : null;
          return `
            <div class="px-3 py-2 text-xs bg-white text-slate-800 border border-slate-200 rounded-lg shadow-md">
              <div class="font-bold text-slate-900 mb-1">${this.escapeHtml(item.name)}${brgyCount > 0 ? ` <span class="text-slate-400 font-semibold">(${brgyCount} Brgy)</span>` : ''}</div>
              <div class="flex items-center justify-between gap-4">
                <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full" style="background-color: ${barColor};"></span>${this.escapeHtml(seriesName)}</span>
                <strong class="font-mono" style="color: ${barColor};">${barVal.toLocaleString()}</strong>
              </div>
              ${pct !== null ? `
              <div class="flex items-center justify-between gap-4 mt-1 pt-1 border-t border-slate-100">
                <span class="text-slate-500">Share</span>
                <strong class="font-mono" style="color: ${barColor};">${pct}%</strong>
              </div>` : ''}
            </div>
          `;
        }
      }
    };

    el.innerHTML = '';
    this.instances[instanceKey] = new ApexCharts(el, options);
    this.instances[instanceKey].render();

    if (typeof ResizeObserver !== 'undefined') {
      let lastWidth = el.clientWidth;
      el._choResizeObserver = new ResizeObserver((entries) => {
        if (this.isMobileViewport() || !this.instances[instanceKey]) return;
        const w = Math.round(entries[0]?.contentRect?.width || 0);
        if (w >= 120 && w !== lastWidth) {
          lastWidth = w;
          this.instances[instanceKey].updateOptions({ chart: { width: '100%' } }, false, false);
        }
      });
      el._choResizeObserver.observe(el);
    }

    // Desktop Catchment snapshot cards with non-overlapping corner icon & GPU scaleX bars
    if (summaryEl && valid.length > 0) {
      const cardThemes = [
        'bg-gradient-to-br from-[#2575fc] to-[#003eb3]',
        'bg-gradient-to-br from-[#38bdf8] to-[#0369a1]',
        'bg-gradient-to-br from-[#10b981] to-[#005a49]',
        'bg-gradient-to-br from-[#fb923c] to-[#c2410c]',
        'bg-gradient-to-br from-[#6366f1] to-[#3730a3]',
        'bg-gradient-to-br from-[#f43f5e] to-[#9f1239]'
      ];
      summaryEl.innerHTML = valid.map((c, idx) => {
        const childrenCount = Number(c.total_children ?? c.fic_total ?? 0);
        const ficCount = Number(c.fic_total || 0);
        const sharePct = childrenCount > 0 ? ((ficCount / childrenCount) * 100) : 0;
        const barScale = Math.max(0, Math.min(1, sharePct / 100));
        const themeCls = cardThemes[idx % cardThemes.length];
        return `
          <div class="cho-hover-lift relative overflow-hidden rounded-xl ${themeCls} text-white p-3.5 sm:p-4 shadow-xs flex flex-col justify-between gap-2.5">
            <svg class="absolute left-2.5 bottom-3 w-10 h-10 text-white/10 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            <div class="relative z-10 flex items-center justify-between gap-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-white/95 truncate" title="${this.escapeHtml(c.name)}">${this.escapeHtml(c.name)}</span>
              <span class="text-[11px] font-extrabold font-money px-2 py-0.5 rounded-full bg-white/20 text-white shrink-0">${sharePct.toFixed(0)}%</span>
            </div>
            <div class="relative z-10 flex items-baseline justify-between gap-1">
              <span class="font-money text-xl font-black text-white leading-none">${ficCount.toLocaleString()}</span>
              <span class="text-[11px] font-semibold font-money text-white/85">/ ${childrenCount.toLocaleString()}</span>
            </div>
            <div class="relative z-10 w-full h-1.5 rounded-full bg-white/25 overflow-hidden">
              <div class="h-full w-full rounded-full bg-white cho-progress-fill" style="transform: scaleX(${barScale.toFixed(4)})"></div>
            </div>
          </div>
        `;
      }).join('');
    }

    this.renderNipFicDonutChart(displayTotalFic, totalPendingSum, suffix);
    this.renderNipCatchmentShareTableChart(catchments, suffix);
  },
  // END - renderNipCatchmentChart

  // START - _renderMobileBarangayLeaderboard: Unified stacked-progress barangay list replacing vertical bars + snapshot cards
  _renderMobileBarangayLeaderboard(el, valid) {
    if (!valid.length) {
      el.innerHTML = `<p class="py-4 text-center text-xs text-slate-500 dark:text-slate-400">No barangay immunization records for this period.</p>`;
      return;
    }

    const items = valid.map((c) => {
      const total = Math.max(0, Number(c.total_children ?? c.fic_total ?? 0));
      const fic = Math.max(0, Number(c.fic_total || 0));
      const pending = Math.max(0, Number(c.pending_total ?? (total - fic)));
      const pct = total > 0 ? (fic / total) * 100 : 0;
      return { name: c.name || 'Barangay', total, fic, pending, pct };
    });

    const sorts = [
      { id: 'lowest', label: 'Lowest %' },
      { id: 'highest', label: 'Highest %' },
      { id: 'total', label: 'Most Children' }
    ];

    const render = (sortId) => {
      this._mobileBrgySort = sortId;
      const sorted = [...items].sort((a, b) => {
        if (sortId === 'highest') return (b.pct - a.pct) || (b.fic - a.fic);
        if (sortId === 'total') return (b.total - a.total) || (b.pct - a.pct);
        return (a.pct - b.pct) || (b.pending - a.pending);
      });

      const chipsHtml = sorts.map((s) => {
        const isActive = s.id === sortId;
        return `
          <button type="button"
                  data-brgy-sort="${s.id}"
                  aria-pressed="${String(isActive)}"
                  class="min-h-[38px] px-3 py-1.5 rounded-full text-[11px] font-bold border transition-colors duration-150 cho-pressable cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#0b2a5b] dark:bg-sky-500 text-white border-[#0b2a5b] dark:border-sky-500 shadow-xs'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                  }">
            ${s.label}
          </button>
        `;
      }).join('');

      const rowsHtml = sorted.map((row) => {
        const pctRound = Math.round(row.pct);
        const badgeCls = row.pct >= 80
          ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
          : row.pct >= 40
            ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800'
            : 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800';
        const ficFlex = row.total > 0 ? Math.max(0, Math.min(100, (row.fic / row.total) * 100)) : 0;
        const pendingFlex = row.total > 0 ? Math.max(0, 100 - ficFlex) : 0;

        return `
          <div class="py-2.5 border-b border-slate-100 dark:border-slate-800 last:border-b-0 space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[12.5px] font-bold text-slate-800 dark:text-slate-100">${this.escapeHtml(row.name)}</span>
              <span class="inline-flex items-center px-2 py-0.5 rounded-full border text-[11px] font-money font-extrabold shrink-0 ${badgeCls}">${pctRound}%</span>
            </div>
            <div class="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex" aria-label="${pctRound}% completed">
              ${ficFlex > 0 ? `<div class="h-full bg-emerald-500" style="width: ${ficFlex.toFixed(1)}%"></div>` : ''}
              ${pendingFlex > 0 ? `<div class="h-full bg-rose-500" style="width: ${pendingFlex.toFixed(1)}%"></div>` : ''}
            </div>
            <div class="flex items-center justify-between text-[11px] font-money text-slate-500 dark:text-slate-400">
              <span><strong class="text-emerald-700 dark:text-emerald-400">${row.fic.toLocaleString()}</strong> FIC &middot; <strong class="text-rose-600 dark:text-rose-400">${row.pending.toLocaleString()}</strong> Pending</span>
              <span class="font-semibold text-slate-700 dark:text-slate-300">${row.total.toLocaleString()} Total</span>
            </div>
          </div>
        `;
      }).join('');

      el.innerHTML = `
        <div class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-400">
            <div class="flex items-center gap-3">
              <span class="inline-flex items-center gap-1.5 font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>FIC Completed</span>
              <span class="inline-flex items-center gap-1.5 font-semibold"><span class="w-2.5 h-2.5 rounded-full bg-rose-500"></span>Not Yet</span>
            </div>
            <span class="font-semibold font-money">${items.length} Barangays</span>
          </div>
          <div class="flex flex-wrap gap-1.5" role="group" aria-label="Sort barangays">
            ${chipsHtml}
          </div>
          <div class="divide-y divide-slate-100 dark:divide-slate-800">
            ${rowsHtml}
          </div>
        </div>
      `;

      el.querySelectorAll('[data-brgy-sort]').forEach((btn) => {
        btn.addEventListener('click', () => render(btn.dataset.brgySort));
      });
    };

    render(this._mobileBrgySort || 'lowest');
  },
  // END - _renderMobileBarangayLeaderboard

  // START - renderNipCatchmentShareTableChart: Renders Catchment Immunization Share Table Chart
  // Uses NIP Quarterly `catchment` grouping, NIP Population `nip-pop-view-fic-completed-card` FIC count logic,
  // and NIP Quarterly `pct` (Coverage %) logic per barangay aggregated by catchment.
  renderNipCatchmentShareTableChart(_catchments = [], suffix = '') {
    const el = document.getElementById(`cho-nip-catchment-share-table${suffix}`);
    if (!el) return;

    const comboInstanceKey = `nipCatchmentShareCombo${suffix}`;
    if (this.instances[comboInstanceKey]) {
      this.instances[comboInstanceKey].destroy();
      delete this.instances[comboInstanceKey];
    }

    // 1. Load Quarterly barangays (source of `data-sort-key="catchment"` & `year_target` for `data-sort-key="pct"`)
    const qCache = Storage.nipQuarterlyCache?.get?.();
    const qBarangays = (Array.isArray(qCache?.barangays) && qCache.barangays.length > 0)
      ? qCache.barangays
      : (MOCK_NIP_QUARTERLY_DATA?.barangays || []);

    // 2. Load Population rows & TCL records (source of `nip-pop-view-fic-completed-card` FIC count logic)
    const popCache = Storage.nipPopulationCache?.get?.();
    const popRows = (Array.isArray(popCache?.rows) && popCache.rows.length > 0)
      ? popCache.rows
      : (MOCK_NIP_POPULATION?.rows || []);
    const popByName = new Map();
    popRows.forEach((r) => {
      const key = String(r?.barangay || r?.name || '').trim().toLowerCase();
      if (key) popByName.set(key, r);
    });

    let tclRecords = [];
    try {
      const rawTcl = localStorage.getItem('cho_nip2_tcl_records');
      const parsedTcl = rawTcl ? JSON.parse(rawTcl) : [];
      if (Array.isArray(parsedTcl) && parsedTcl.length > 0) tclRecords = parsedTcl;
    } catch {}
    if (!tclRecords.length && typeof this.getDefaultTclMockRecords === 'function') {
      tclRecords = this.getDefaultTclMockRecords();
    }

    const tclByBarangay = new Map();
    tclRecords.forEach((rec) => {
      const key = String(rec?.barangay || '').trim().toLowerCase();
      if (!key) return;
      if (!tclByBarangay.has(key)) tclByBarangay.set(key, []);
      tclByBarangay.get(key).push(rec);
    });

    const getBarangayFicCompleted = (brgyName) => {
      const key = String(brgyName || '').trim().toLowerCase();
      const records = tclByBarangay.get(key) || [];
      if (records.length > 0) {
        let completed = 0;
        records.forEach((rec) => {
          if (rec.imm2?.fic?.[0]?.status === 'COMPLETED') {
            completed += 1;
            return;
          }
          const ficDoses = [
            rec.imm1?.bcg,
            ...(rec.imm2?.dpt || []),
            ...(rec.imm2?.opv || []),
            ...(rec.imm2?.mcv1 || [])
          ].filter(Boolean);
          if (ficDoses.length > 0 && ficDoses.every((d) => d.status === 'INJECTED')) {
            completed += 1;
          }
        });
        return completed;
      }
      const popRow = popByName.get(key);
      if (typeof popRow?.fic_completed === 'number') {
        return popRow.fic_completed;
      }
      return 0;
    };

    // 3. Aggregate per catchment (preserving NIP_CATCHMENTS order + any extra catchments)
    const catchmentMap = new Map();
    (Array.isArray(NIP_CATCHMENTS) ? NIP_CATCHMENTS : []).forEach((name) => {
      catchmentMap.set(name, { name, brgys: 0, fic: 0, target: 0 });
    });

    qBarangays.forEach((b) => {
      const catchmentName = String(b?.catchment || '').trim();
      if (!catchmentName) return;
      if (!catchmentMap.has(catchmentName)) {
        catchmentMap.set(catchmentName, { name: catchmentName, brgys: 0, fic: 0, target: 0 });
      }
      const entry = catchmentMap.get(catchmentName);
      entry.brgys += 1;
      entry.fic += getBarangayFicCompleted(b.name);
      const popRow = popByName.get(String(b?.name || '').trim().toLowerCase());
      const brgyTarget = Number(b?.year_target ?? popRow?.annual_target ?? 0);
      entry.target += Number.isFinite(brgyTarget) ? brgyTarget : 0;
    });

    const rows = Array.from(catchmentMap.values()).map((entry) => ({
      name: entry.name,
      brgys: entry.brgys,
      fic: entry.fic,
      target: entry.target,
      pct: entry.target > 0 ? Number(((entry.fic / entry.target) * 100).toFixed(1)) : 0
    }));
    if (!rows.length) return;

    const isDark = this.isDark();
    const escapeHtml = (str) => this.escapeHtml(str);

    const totalBrgys = rows.reduce((sum, r) => sum + r.brgys, 0);
    const totalFic = rows.reduce((sum, r) => sum + r.fic, 0);
    const totalTarget = rows.reduce((sum, r) => sum + r.target, 0);
    const totalPct = totalTarget > 0 ? ((totalFic / totalTarget) * 100) : 0;

    if (this.isMobileViewport()) {
      const mobileRowsHtml = rows.map((row) => {
        const isZero = row.fic <= 0 && row.brgys <= 0;
        const pctScale = Math.max(0, Math.min(1, row.pct / 100));
        const dotCls = isZero ? 'bg-rose-500' : (row.fic > 0 ? 'bg-[#007a64]' : 'bg-rose-400');
        const fillCls = row.pct > 0 ? 'bg-[#007a64]' : 'bg-rose-400';
        const pctTextCls = row.pct > 0 ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300';

        return `
          <div class="p-3 rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-900/60 space-y-2">
            <div class="flex items-start justify-between gap-2">
              <span class="inline-flex items-center gap-2 min-w-0 text-[12px] font-bold text-slate-800 dark:text-slate-100 leading-snug">
                <span class="w-2 h-2 rounded-full shrink-0 ${dotCls}"></span>
                <span class="break-words">${escapeHtml(row.name)}</span>
              </span>
              <span class="inline-flex items-center px-2 py-0.5 rounded-full bg-sky-50 dark:bg-sky-900/50 text-sky-800 dark:text-sky-200 border border-sky-200/70 dark:border-sky-800 text-[10.5px] font-money font-bold shrink-0">
                ${row.brgys.toLocaleString()} Brgys
              </span>
            </div>
            <div class="flex items-center justify-between text-[11.5px] font-money">
              <span class="text-slate-600 dark:text-slate-400">FIC: <strong class="text-slate-900 dark:text-white">${row.fic.toLocaleString()}</strong></span>
              <span class="font-extrabold ${pctTextCls}">${row.pct.toFixed(1)}%</span>
            </div>
            <div class="w-full h-1.5 rounded-full bg-rose-100 dark:bg-rose-950/60 overflow-hidden">
              <div class="h-full w-full rounded-full ${fillCls} cho-progress-fill" style="transform: scaleX(${pctScale.toFixed(4)})"></div>
            </div>
          </div>
        `;
      }).join('');

      el.innerHTML = `
        <div class="space-y-2.5">
          <div class="grid grid-cols-3 gap-2 rounded-xl bg-[#0b2a5b] text-white p-3 text-center">
            <div class="min-w-0">
              <div class="text-[10px] font-bold uppercase tracking-wide text-white/75">Catchments</div>
              <div class="text-sm font-black font-money mt-0.5">${rows.length} <span class="text-[11px] font-semibold text-white/75">&middot; ${totalBrgys}</span></div>
            </div>
            <div class="min-w-0 border-x border-white/15 px-1">
              <div class="text-[10px] font-bold uppercase tracking-wide text-white/75">FIC Total</div>
              <div class="text-sm font-black font-money mt-0.5">${totalFic.toLocaleString()}</div>
            </div>
            <div class="min-w-0">
              <div class="text-[10px] font-bold uppercase tracking-wide text-white/75">Coverage</div>
              <div class="text-sm font-black font-money mt-0.5">${totalPct.toFixed(1)}%</div>
            </div>
          </div>
          <div class="space-y-2">
            ${mobileRowsHtml}
          </div>
          <div class="flex items-center justify-center gap-4 text-[11px] text-slate-600 dark:text-slate-400 pt-1">
            <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-[#007a64]"></span>Active (&ge;1 FIC)</span>
            <span class="inline-flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-rose-400"></span>0 / Inactive</span>
          </div>
        </div>
      `;
      return;
    }

    const maxBrgys = Math.max(1, ...rows.map((r) => r.brgys));
    const maxFic = Math.max(1, ...rows.map((r) => r.fic));
    const maxPct = Math.max(1, ...rows.map((r) => r.pct));

    // Per-column conditional cell styling (each column has its own color rule)
    const getCellHeatStyle = (value, maxVal, rgb, zeroStyle) => {
      if (value <= 0) return zeroStyle;
      const ratio = Math.max(0, Math.min(1, value / maxVal));
      const alpha = isDark
        ? (0.14 + ratio * 0.34).toFixed(2)
        : (0.08 + ratio * 0.24).toFixed(2);
      return `background-color: rgba(${rgb}, ${alpha});`;
    };

    const zeroCellStyle = isDark
      ? 'background-color: rgba(244, 63, 94, 0.14); color: #fda4af;'
      : 'background-color: rgba(244, 63, 94, 0.08); color: #be123c;';

    const bodyRowsHtml = rows.map((row) => {
      const isZero = row.fic <= 0 && row.brgys <= 0;
      const brgysStyle = getCellHeatStyle(row.brgys, maxBrgys, '2, 132, 199', zeroCellStyle);
      const ficStyle = getCellHeatStyle(row.fic, maxFic, '0, 91, 248', zeroCellStyle);
      const pctStyle = getCellHeatStyle(row.pct, maxPct, '0, 122, 100', zeroCellStyle);
      const pctScale = Math.max(0, Math.min(1, row.pct / 100));

      const rowBorderCls = isDark ? 'border-slate-700/70 hover:bg-slate-800/60' : 'border-slate-200/80 hover:bg-slate-50/90';
      const nameTextCls = isZero
        ? (isDark ? 'text-rose-300' : 'text-rose-700')
        : (isDark ? 'text-slate-100' : 'text-slate-800');
      const dotCls = isZero
        ? 'bg-rose-500'
        : (row.fic / maxFic >= 0.65 ? 'bg-[#005bf8]' : 'bg-teal-500');

      const brgysTextCls = row.brgys <= 0 ? '' : (isDark ? 'text-sky-200' : 'text-sky-900');
      const ficTextCls = row.fic <= 0 ? '' : (isDark ? 'text-blue-200' : 'text-blue-950');
      const pctTextCls = row.pct <= 0 ? '' : (isDark ? 'text-emerald-200' : 'text-teal-950');
      const barTrackCls = isDark ? 'bg-slate-700/80' : 'bg-teal-950/10';
      const barFillCls = row.pct <= 0 ? 'bg-rose-400' : 'bg-[#007a64]';

      return `
        <tr class="border-b ${rowBorderCls} transition-colors duration-150">
          <td class="px-2.5 xl:px-3 py-2 text-xs font-bold whitespace-normal break-words max-w-[190px] ${nameTextCls}">
            <span class="inline-flex items-center gap-2">
              <span class="w-2 h-2 rounded-full shrink-0 ${dotCls}"></span>
              <span>${escapeHtml(row.name)}</span>
            </span>
          </td>
          <td class="px-2.5 xl:px-3 py-2 text-xs font-mono font-bold text-right tabular-nums ${brgysTextCls}" style="${brgysStyle}">
            ${row.brgys.toLocaleString()}
          </td>
          <td class="px-2.5 xl:px-3 py-2 text-xs font-mono font-extrabold text-right tabular-nums ${ficTextCls}" style="${ficStyle}">
            ${row.fic.toLocaleString()}
          </td>
          <td class="px-2.5 xl:px-3 py-2 text-xs font-mono font-bold text-right tabular-nums ${pctTextCls}" style="${pctStyle}">
            <div class="flex items-center justify-end gap-2">
              <div class="w-12 xl:w-16 h-1.5 rounded-full overflow-hidden shrink-0 ${barTrackCls}" aria-hidden="true">
                <div class="h-full w-full rounded-full ${barFillCls} cho-progress-fill" style="transform: scaleX(${pctScale.toFixed(4)})"></div>
              </div>
              <span class="w-11 text-right shrink-0">${row.pct.toFixed(1)}%</span>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    const wrapperBorderCls = isDark ? 'border-slate-700 bg-slate-900/40' : 'border-slate-200 bg-white';
    const theadCls = isDark
      ? 'bg-slate-800 text-slate-200 border-b border-slate-700'
      : 'bg-[#0f172a] text-white border-b border-slate-800';
    const tfootCls = isDark
      ? 'bg-slate-800/90 text-slate-100 border-t-2 border-slate-600'
      : 'bg-slate-100 text-slate-900 border-t-2 border-slate-300';
    const noteCls = isDark
      ? 'bg-slate-800/60 border-slate-700 text-slate-300'
      : 'bg-slate-50 border-slate-200/80 text-slate-600';

    el.innerHTML = `
      <div class="space-y-2.5">
        <div class="overflow-x-auto rounded-xl border ${wrapperBorderCls}">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="${theadCls}">
                <th scope="col" class="px-2.5 xl:px-3 py-2.5 text-[11px] font-extrabold uppercase tracking-wider">Catchment</th>
                <th scope="col" class="px-2.5 xl:px-3 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-right whitespace-nowrap">Brgys</th>
                <th scope="col" class="px-2.5 xl:px-3 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-right whitespace-nowrap">FIC Total</th>
                <th scope="col" class="px-2.5 xl:px-3 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-right whitespace-nowrap">Coverage %</th>
              </tr>
            </thead>
            <tbody>
              ${bodyRowsHtml}
            </tbody>
            <tfoot>
              <tr class="${tfootCls}">
                <td class="px-2.5 xl:px-3 py-2 text-[11px] font-extrabold uppercase tracking-wider">Total (${rows.length} Catchments)</td>
                <td class="px-2.5 xl:px-3 py-2 text-xs font-mono font-extrabold text-right tabular-nums">${totalBrgys.toLocaleString()}</td>
                <td class="px-2.5 xl:px-3 py-2 text-xs font-mono font-extrabold text-right tabular-nums">${totalFic.toLocaleString()}</td>
                <td class="px-2.5 xl:px-3 py-2 text-xs font-mono font-extrabold text-right tabular-nums">${totalPct.toFixed(1)}%</td>
              </tr>
            </tfoot>
          </table>
        </div>

        <!-- Table Chart Reading Guide -->
        <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg border text-[11px] ${noteCls}">
          <div class="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span class="inline-flex items-center gap-1.5">
              <span class="w-2.5 h-2.5 rounded-xs bg-sky-500/40 border border-sky-600/40"></span>
              <span><strong>Brgys:</strong> Sky intensity</span>
            </span>
            <span class="inline-flex items-center gap-1.5">
              <span class="w-2.5 h-2.5 rounded-xs bg-[#005bf8]/40 border border-[#005bf8]/50"></span>
              <span><strong>FIC Total:</strong> Blue intensity</span>
            </span>
            <span class="inline-flex items-center gap-1.5">
              <span class="w-2.5 h-2.5 rounded-xs bg-[#007a64]/40 border border-[#007a64]/50"></span>
              <span><strong>Coverage %:</strong> Teal intensity + bar</span>
            </span>
            <span class="inline-flex items-center gap-1.5">
              <span class="w-2.5 h-2.5 rounded-xs bg-rose-500/25 border border-rose-500/40"></span>
              <span><strong>0 / Inactive</strong></span>
            </span>
          </div>
          <span class="text-[10px] opacity-80">Darker cell = higher value within that column</span>
        </div>
      </div>
    `;
  },
  // END - renderNipCatchmentShareTableChart

  // START - renderNipFicDonutChart: Mobile compact semi-arc completion card (<640px) | Desktop ApexCharts Pie (>=640px)
  async renderNipFicDonutChart(ficCount = 0, notYetCount = 0, suffix = '') {
    const el = document.getElementById(`cho-nip-fic-donut-chart${suffix}`);
    const instanceKey = `nipFicDonut${suffix}`;
    if (!el) return;

    this._renderSeq = this._renderSeq || {};
    const seq = (this._renderSeq[instanceKey] = (this._renderSeq[instanceKey] || 0) + 1);

    const fic = Math.max(0, Number(ficCount || 0));
    const notYet = Math.max(0, Number(notYetCount || 0));
    const totalTracked = fic + notYet;
    const ficPct = totalTracked > 0 ? (fic / totalTracked) * 100 : 0;
    const notYetPct = totalTracked > 0 ? (notYet / totalTracked) * 100 : 0;

    const renderMobileArc = () => {
      this.destroyChartInstance(instanceKey, el);
      const radius = 84;
      const circumference = Math.PI * radius;
      const dashOffset = circumference * (1 - Math.max(0, Math.min(1, ficPct / 100)));

      el.innerHTML = `
        <div class="w-full space-y-3">
          <div class="relative mx-auto w-[210px] h-[116px] flex items-end justify-center">
            <svg viewBox="0 0 210 116" class="w-full h-full overflow-visible" aria-hidden="true">
              <path d="M 21 105 A ${radius} ${radius} 0 0 1 189 105"
                    fill="none"
                    stroke="currentColor"
                    class="text-rose-100 dark:text-rose-950/70"
                    stroke-width="18"
                    stroke-linecap="round" />
              ${fic > 0 ? `
              <path d="M 21 105 A ${radius} ${radius} 0 0 1 189 105"
                    fill="none"
                    stroke="#059669"
                    stroke-width="18"
                    stroke-linecap="round"
                    stroke-dasharray="${circumference.toFixed(2)}"
                    stroke-dashoffset="${dashOffset.toFixed(2)}" />` : ''}
            </svg>
            <div class="absolute inset-x-0 bottom-2 text-center leading-none">
              <div class="text-3xl font-black font-money text-[#0b2a5b] dark:text-white tracking-tight">${ficPct.toFixed(1)}%</div>
              <div class="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">FIC Rate</div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2.5">
            <div class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/70 text-center">
              <div class="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>FIC Completed</span>
              </div>
              <div class="mt-1 flex items-baseline justify-center gap-1.5 font-money">
                <span class="text-xl font-black text-emerald-900 dark:text-emerald-100">${fic.toLocaleString()}</span>
                <span class="text-xs font-bold text-emerald-700 dark:text-emerald-300">(${ficPct.toFixed(1)}%)</span>
              </div>
            </div>
            <div class="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200/80 dark:border-rose-800/70 text-center">
              <div class="inline-flex items-center gap-1.5 text-[11px] font-bold text-rose-800 dark:text-rose-300">
                <span class="w-2 h-2 rounded-full bg-rose-500"></span>
                <span>Not Yet</span>
              </div>
              <div class="mt-1 flex items-baseline justify-center gap-1.5 font-money">
                <span class="text-xl font-black text-rose-900 dark:text-rose-100">${notYet.toLocaleString()}</span>
                <span class="text-xs font-bold text-rose-700 dark:text-rose-300">(${notYetPct.toFixed(1)}%)</span>
              </div>
            </div>
          </div>

          <p class="text-center text-[11.5px] font-semibold text-slate-500 dark:text-slate-400">
            Total Tracked Children: <strong class="font-money text-slate-800 dark:text-slate-100">${totalTracked.toLocaleString()}</strong>
          </p>
        </div>
      `;
    };

    if (this.isMobileViewport()) {
      renderMobileArc();
      return;
    }

    if (typeof ApexCharts !== 'function') {
      await this.loadApexCharts();
    }
    if (seq !== this._renderSeq[instanceKey] || typeof ApexCharts !== 'function') return;
    if (this.isMobileViewport()) {
      renderMobileArc();
      return;
    }

    const isDark = this.isDark();
    const options = {
      series: [fic, notYet],
      labels: ['FIC (Completed)', 'Not Yet'],
      colors: ['#059669', '#e11d48'],
      chart: {
        type: 'pie',
        width: '100%',
        height: 330,
        redrawOnParentResize: false,
        redrawOnWindowResize: false,
        fontFamily: 'Poppins, Averta, sans-serif',
        background: 'transparent',
        animations: { enabled: !this.prefersReducedMotion(), speed: 320 }
      },
      stroke: { colors: [isDark ? '#1e293b' : '#ffffff'], width: 2 },
      plotOptions: {
        pie: {
          dataLabels: {
            offset: -28,
            minAngleToShowLabel: 10
          }
        }
      },
      dataLabels: {
        enabled: true,
        dropShadow: { enabled: false },
        formatter: (_val, opts) => {
          const raw = opts?.w?.config?.series?.[opts.seriesIndex] ?? 0;
          return Number(raw).toLocaleString();
        },
        style: { fontSize: '16px', fontWeight: 800, colors: ['#ffffff'] }
      },
      legend: {
        position: 'bottom',
        fontSize: '13px',
        fontWeight: 700,
        itemMargin: { horizontal: 12, vertical: 6 },
        labels: { colors: isDark ? '#cbd5e1' : '#334155' }
      },
      tooltip: {
        theme: isDark ? 'dark' : 'light',
        y: {
          formatter: (val) => {
            const count = Number(val || 0);
            const pct = totalTracked > 0 ? ((count / totalTracked) * 100).toFixed(1) : '0.0';
            return `${count.toLocaleString()} (${pct}%)`;
          }
        }
      }
    };

    this.destroyChartInstance(instanceKey, el);
    el.innerHTML = '';

    const chartHost = document.createElement('div');
    chartHost.style.width = '100%';
    el.appendChild(chartHost);

    this.instances[instanceKey] = new ApexCharts(chartHost, options);
    this.instances[instanceKey].render();
  },
  // END - renderNipFicDonutChart

  refreshChartThemes() {
    this.initOutpatientAreaChart();
    this.initBarangayBarChart();
    this.initServicesDonutChart();
    if (this.lastNipData && document.getElementById('cho-nip-antigens-chart')) {
      this.renderNipAntigenChart(this.lastNipData.antigens || []);
      this.renderNipCatchmentChart(
        this.lastNipData.catchments || [],
        this.lastNipData.stats?.ficAccomplished || 0,
        '',
        this.lastNipData.stats?.annualTarget ?? null
      );
    }
    if (this.lastNip2Data && (document.getElementById('cho-nip-antigens-chart2') || document.getElementById('cho-nip-antigens-chart'))) {
      const antigensId = document.getElementById('cho-nip-antigens-chart2') ? 'cho-nip-antigens-chart2' : 'cho-nip-antigens-chart';
      const catchSuffix = document.getElementById('cho-nip-catchments-chart2') ? '2' : '';
      this.renderNipAntigenChart(this.lastNip2Data.antigens || [], antigensId, antigensId === 'cho-nip-antigens-chart2' ? 'nipAntigens2' : 'nipAntigens');
      this.renderNipCatchmentChart(
        this.lastNip2Data.catchments || [],
        this.lastNip2Data.fic_accomplished || 0,
        catchSuffix,
        this.lastNip2Data.annual_target ?? null
      );
    }
  }
};

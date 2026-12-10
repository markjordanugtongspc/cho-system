/**
 * CHO MARAWI PORTAL - TABLES MODULE
 * Interactive Flowbite + ExcelJS Data Tables with Search, Filter, Sort, Striped Columns, and Infinite Scroll.
 *
 * Architecture: Object-Oriented (OOP) with a PARENT base class (`BaseExcelTable`),
 * specialized SUBCHILD class (`MarawiPopulationTable`), and master orchestrator (`TablesManager`).
 * All subchild functions contain strict START and END comments.
 */

// ExcelJS is dynamically loaded only when workbook parsing is triggered in drawer.js
import { Api } from './api.js';
import { Notifications } from './notifications.js';
import { Storage } from './storage.js';
import { AppAnimations } from './animations.js';
import { MOCK_NIP_POPULATION } from './nipMockData.js';

// =============================================================================
// PARENT CLASS: BaseExcelTable
// Provides shared ExcelJS cell parsing, sorting, escaping, and infinite scroll
// =============================================================================
// START - BaseExcelTable
export class BaseExcelTable {
  constructor(tableId) {
    this.tableId = tableId;
    this.rows = [];
    this.filteredRows = [];
    this.renderedCount = 0;
    this.batchSize = 25;
    this.sortKey = 'row_index';
    this.sortDir = 'asc';
    this.scrollObserver = null;
  }

  // START - getNum: Safely extracts numeric value from ExcelJS cell or formula result
  getNum(val) {
    const raw = typeof val === 'object' && val !== null ? (val.result ?? 0) : val;
    const num = Number(raw || 0);
    return Number.isNaN(num) ? 0 : num;
  }
  // END - getNum

  // START - getText: Safely extracts trimmed string from ExcelJS cell or formula result
  getText(val, fallback = '') {
    if (val === null || val === undefined) return fallback;
    const raw = typeof val === 'object' ? (val.result ?? val.text ?? '') : val;
    const str = String(raw).trim();
    return str !== '' ? str : fallback;
  }
  // END - getText

  // START - escapeHtml: Prevents XSS when rendering cell text into table HTML
  escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  // END - escapeHtml

  // START - sortRows: Sorts an array of row objects by key and direction
  sortRows(rows, key, dir = 'asc') {
    const mult = dir === 'desc' ? -1 : 1;
    return [...rows].sort((a, b) => {
      const av = a[key];
      const bv = b[key];
      if (typeof av === 'number' && typeof bv === 'number') {
        return (av - bv) * mult;
      }
      return String(av ?? '').localeCompare(String(bv ?? ''), undefined, { numeric: true, sensitivity: 'base' }) * mult;
    });
  }
  // END - sortRows

  // START - updateSortHeaders: Updates sort SVG icons in the table header
  updateSortHeaders(tableEl, activeKey, activeDir) {
    if (!tableEl) return;
    tableEl.querySelectorAll('thead th[data-sort-key]').forEach((th) => {
      const outline = th.querySelector('.cho-sort-icon-outline');
      const solid = th.querySelector('.cho-sort-icon-solid');
      if (!outline || !solid) return;

      const isActive = th.dataset.sortKey === activeKey;
      outline.classList.toggle('hidden', isActive);
      solid.classList.toggle('hidden', !isActive);
      solid.classList.toggle('text-amber-300', isActive);
      solid.classList.toggle('text-white', !isActive);
      th.dataset.sortDir = isActive ? activeDir : '';
    });
  }
  // END - updateSortHeaders

  // START - bindInfiniteScroll: Observes bottom sentinel inside scroll container to load next batch
  bindInfiniteScroll(scrollContainer, sentinel, onLoadMore) {
    if (!scrollContainer || !sentinel || typeof IntersectionObserver === 'undefined') return;
    if (this.scrollObserver) {
      this.scrollObserver.disconnect();
    }
    this.scrollObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          onLoadMore();
        }
      },
      { root: scrollContainer, rootMargin: '120px', threshold: 0.01 }
    );
    this.scrollObserver.observe(sentinel);
  }
  // END - bindInfiniteScroll
}
// END - BaseExcelTable

// =============================================================================
// SUBCHILD CLASS: MarawiPopulationTable
// Parses MARAWI POP 2024 from NIP Excel workbooks via ExcelJS & renders table
// =============================================================================
// START - MarawiPopulationTable
export class MarawiPopulationTable extends BaseExcelTable {
  constructor() {
    super('cho-nip-pop-table');
    this.searchQuery = '';
    this.filterMode = 'all';
    this.barangayFilter = '';
    this.activeWorkbook = 'MARAWI NIP DATA - UPGRADED.xlsx';
    this.citySummary = { totalPop: 0, households: 0, nipTarget: 0 };
  }

  // START - init: Initializes controls, infinite scroll, and loads cached population data from Storage
  init() {
    this.tableEl = document.getElementById('cho-nip-pop-table');
    this.tbodyEl = document.getElementById('cho-nip-pop-tbody');
    this.scrollContainer = document.getElementById('cho-nip-pop-scroll-container');
    this.sentinelEl = document.getElementById('cho-nip-pop-scroll-sentinel');
    this.cardEl = document.getElementById('cho-nip-population-table-card');
    if (!this.tableEl || !this.tbodyEl) return;

    this.bindControls();
    this.bindInfiniteScroll(this.scrollContainer, this.sentinelEl, () => this.renderNextBatch());
    this.loadFromStorage();
  }
  // END - init

  // START - bindControls: Binds search input, multi-level filter dropdown, sort dropdown, and sortable headers
  bindControls() {
    const searchInput = document.getElementById('cho-nip-pop-search');
    const searchClear = document.getElementById('cho-nip-pop-search-clear');
    const filterDropdown = document.getElementById('cho-nip-pop-filter-dropdown');
    const filterLabel = document.getElementById('cho-nip-pop-filter-label');
    const brgySub = document.getElementById('cho-nip-pop-filter-brgy-sub');
    const hhSub = document.getElementById('cho-nip-pop-filter-hh-sub');
    const brgySearch = document.getElementById('cho-nip-pop-filter-brgy-search');
    const sortDropdown = document.getElementById('cho-nip-pop-sort');
    const sortLabel = document.getElementById('cho-nip-pop-sort-label');
    const yearDropdown = document.getElementById('cho-nip-pop-year-dropdown');
    const yearLabel = document.getElementById('cho-nip-pop-year-label');

    const closeAllFilterMenus = () => {
      filterDropdown?.classList.add('hidden');
      brgySub?.classList.add('hidden');
      hhSub?.classList.add('hidden');
      document.getElementById('cho-nip-pop-filter-btn')?.setAttribute('aria-expanded', 'false');
    };

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        this.searchQuery = searchInput.value.trim().toLowerCase();
        if (searchClear) {
          searchClear.classList.toggle('hidden', this.searchQuery === '');
        }
        this.applyFilterAndSort();
      });
    }

    if (searchClear && searchInput) {
      searchClear.addEventListener('click', () => {
        searchInput.value = '';
        this.searchQuery = '';
        searchClear.classList.add('hidden');
        this.applyFilterAndSort();
        searchInput.focus();
      });
    }

    if (filterDropdown) {
      filterDropdown.addEventListener('click', (e) => {
        const filterBtn = e.target.closest('[data-pop-filter]');
        if (filterBtn) {
          this.filterMode = filterBtn.dataset.popFilter || 'all';
          this.barangayFilter = '';
          if (filterLabel) {
            filterLabel.textContent = this.filterMode === 'all' ? 'Filter' : `Filter (${filterBtn.textContent.trim()})`;
          }
          closeAllFilterMenus();
          this.applyFilterAndSort();
          return;
        }

        const brgyBtn = e.target.closest('[data-pop-brgy-filter]');
        if (brgyBtn) {
          this.barangayFilter = brgyBtn.dataset.popBrgyFilter || '';
          this.filterMode = 'all';
          if (filterLabel) {
            filterLabel.textContent = this.barangayFilter ? `Filter (${this.barangayFilter})` : 'Filter';
          }
          closeAllFilterMenus();
          this.applyFilterAndSort();
        }
      });
    }

    if (brgySearch) {
      brgySearch.addEventListener('input', () => {
        this.renderBarangayFilterList(brgySearch.value);
      });
    }

    if (yearDropdown) {
      yearDropdown.addEventListener('click', (e) => {
        const yearBtn = e.target.closest('[data-pop-year]');
        if (!yearBtn) return;
        const yr = yearBtn.dataset.popYear || String(new Date().getFullYear());
        const displayYear = yr === 'all' ? 'All Years' : yr;
        if (yearLabel) {
          yearLabel.textContent = displayYear;
        }
        const subtitleYear = document.getElementById('cho-nip-pop-subtitle-year');
        if (subtitleYear) {
          subtitleYear.textContent = displayYear;
        }
        yearDropdown.classList.add('hidden');
        document.getElementById('cho-nip-pop-year-btn')?.setAttribute('aria-expanded', 'false');
        this.applyFilterAndSort();
      });
    }

    if (sortDropdown) {
      sortDropdown.addEventListener('click', (e) => {
        const sortBtn = e.target.closest('[data-pop-sort]');
        if (!sortBtn) return;
        const [key, dir] = String(sortBtn.dataset.popSort || 'row_index:asc').split(':');
        this.sortKey = key || 'row_index';
        this.sortDir = dir || 'asc';
        if (sortLabel) {
          sortLabel.textContent = this.sortKey === 'row_index' && this.sortDir === 'asc'
            ? 'Sort'
            : `Sort (${sortBtn.dataset.popSortLabel || sortBtn.textContent.trim()})`;
        }
        sortDropdown.classList.add('hidden');
        document.getElementById('cho-nip-pop-sort-btn')?.setAttribute('aria-expanded', 'false');
        this.applyFilterAndSort();
      });
    }

    // Delegated click listener for row Edit pencil & Delete trashbin action buttons
    this.tbodyEl.addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-pop-edit-index]');
      if (editBtn) {
        const idx = Number(editBtn.dataset.popEditIndex);
        const row = this.rows.find((r) => r.row_index === idx);
        if (row && window.CHO?.Drawers?.popEdit) {
          window.CHO.Drawers.popEdit.openForRow(row);
        }
        return;
      }

      const deleteBtn = e.target.closest('[data-pop-delete-index]');
      if (deleteBtn) {
        const idx = Number(deleteBtn.dataset.popDeleteIndex);
        const row = this.rows.find((r) => r.row_index === idx);
        if (row && window.CHO?.Drawers?.popDelete) {
          window.CHO.Drawers.popDelete.openForRow(row);
        }
      }
    });

    this.tableEl.querySelectorAll('thead th[data-sort-key]').forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.dataset.sortKey;
        if (!key) return;
        if (this.sortKey === key) {
          this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
        } else {
          this.sortKey = key;
          this.sortDir = 'asc';
        }
        if (sortLabel) {
          const val = `${this.sortKey}:${this.sortDir}`;
          const matchedOpt = sortDropdown?.querySelector(`[data-pop-sort="${val}"]`);
          sortLabel.textContent = this.sortKey === 'row_index' && this.sortDir === 'asc'
            ? 'Sort'
            : `Sort (${matchedOpt?.dataset.popSortLabel || `${this.sortKey} ${this.sortDir.toUpperCase()}`})`;
        }
        this.applyFilterAndSort();
      });
    });
  }
  // END - bindControls

  // START - loadFromStorage: Reads MARAWI POP 2024 data from Storage.nipPopulationCache or hydrates from MOCK_NIP_POPULATION
  loadFromStorage() {
    let cachedPop = Storage.nipPopulationCache?.get?.();
    const workbookBadgeName = document.getElementById('cho-nip-pop-active-workbook-name');
    const workbookBadgeDot = document.getElementById('cho-nip-pop-active-dot');
    const sourceStatus = document.getElementById('cho-nip-pop-source-status');
    const countStatus = document.getElementById('cho-nip-pop-count-status');

    if (!cachedPop || !Array.isArray(cachedPop.rows) || cachedPop.rows.length === 0) {
      cachedPop = MOCK_NIP_POPULATION;
      Storage.nipPopulationCache?.save?.(MOCK_NIP_POPULATION);
    }

    if (!cachedPop || !Array.isArray(cachedPop.rows) || cachedPop.rows.length === 0) {
      this.rows = [];
      this.filteredRows = [];
      this.citySummary = { totalPop: 0, householdPop: 0, households: 0 };

      if (workbookBadgeName) workbookBadgeName.textContent = 'No Data Available';
      if (workbookBadgeDot) {
        workbookBadgeDot.classList.remove('bg-emerald-500');
        workbookBadgeDot.classList.add('bg-slate-400');
      }
      if (sourceStatus) sourceStatus.textContent = 'Source: Database Unavailable';
      if (countStatus) countStatus.textContent = 'Showing 0 of 0 records';
      return;
    }

    this.activeWorkbook = cachedPop.source_file || 'Uploaded Workbook';
    this.citySummary = cachedPop.citySummary || { totalPop: 0, householdPop: 0, households: 0 };
    this.rows = cachedPop.rows;

    if (workbookBadgeName) workbookBadgeName.textContent = this.activeWorkbook;
    if (workbookBadgeDot) {
      workbookBadgeDot.classList.remove('bg-slate-400');
      workbookBadgeDot.classList.add('bg-emerald-500');
    }
    if (sourceStatus) sourceStatus.textContent = `Source: ${this.activeWorkbook} • Sheet: ${cachedPop.sheet_name || 'MARAWI POPULATION'}`;

    this.renderBarangayFilterList();
    this.updateSummaryCards();
    this.applyFilterAndSort();
  }
  // END - loadFromStorage

  // START - renderBarangayFilterList: Populates the Barangay multi-dropdown submenu from table rows
  renderBarangayFilterList(query = '') {
    const listEl = document.getElementById('cho-nip-pop-filter-brgy-list');
    if (!listEl) return;
    const q = query.trim().toLowerCase();
    const names = [...new Set(this.rows.map((r) => r.barangay).filter(Boolean))].sort((a, b) => a.localeCompare(b));
    const filtered = q ? names.filter((n) => n.toLowerCase().includes(q)) : names;

    const allBtn = `
      <li>
        <button type="button" data-pop-brgy-filter="" class="inline-flex items-center justify-between w-full p-2 hover:bg-slate-100 hover:text-cho-blue-900 rounded-lg cursor-pointer text-left font-semibold text-cho-blue-800">
          <span>All Barangays</span>
          <span class="text-[10px] text-slate-400">${names.length}</span>
        </button>
      </li>
    `;

    const items = filtered.length
      ? filtered.map((name) => `
          <li>
            <button type="button" data-pop-brgy-filter="${this.escapeHtml(name)}" class="inline-flex items-center w-full p-2 hover:bg-slate-100 hover:text-cho-blue-900 rounded-lg cursor-pointer text-left">
              ${this.escapeHtml(name)}
            </button>
          </li>
        `).join('')
      : `<li class="px-2 py-2 text-slate-400 text-center">No matching barangay</li>`;

    listEl.innerHTML = (q ? '' : allBtn) + items;
  }
  // END - renderBarangayFilterList

  // START - updateSummaryCards: Updates top 4 summary cards with MARAWI POP 2024 totals using MoneyCounterRunner
  updateSummaryCards() {
    const elRecords = document.getElementById('cho-nip-pop-stat-records-val');
    const elTotal = document.getElementById('cho-nip-pop-stat-total-val');
    const elHouseholds = document.getElementById('cho-nip-pop-stat-households-val');
    const elTarget = document.getElementById('cho-nip-pop-stat-target-val');

    if (elRecords) AppAnimations.counter.rollTo(elRecords, this.rows.length, { duration: 650 });
    if (elTotal) AppAnimations.counter.rollTo(elTotal, this.citySummary.totalPop, { duration: 850 });
    if (elHouseholds) AppAnimations.counter.rollTo(elHouseholds, this.citySummary.householdPop, { duration: 850 });
    if (elTarget) AppAnimations.counter.rollTo(elTarget, this.citySummary.households, { duration: 800 });
  }
  // END - updateSummaryCards

  // START - applyFilterAndSort: Filters rows by search/dropdown, sorts, and renders first batch
  applyFilterAndSort() {
    if (!this.tbodyEl) return;
    const q = this.searchQuery;
    const mode = this.filterMode;

    const filtered = this.rows.filter((row) => {
      if (this.barangayFilter && row.barangay !== this.barangayFilter) return false;
      if (mode === 'nip_only' && row.nip_pop <= 0) return false;
      if (mode === 'pop_high' && row.total_pop < 3000) return false;
      if (mode === 'pop_mid' && (row.total_pop < 1500 || row.total_pop >= 3000)) return false;
      if (mode === 'pop_low' && row.total_pop >= 1500) return false;
      if (mode === 'hh_high' && row.households < 500) return false;
      if (mode === 'hh_mid' && (row.households < 200 || row.households >= 500)) return false;
      if (mode === 'hh_low' && row.households >= 200) return false;

      if (!q) return true;
      return (
        row.barangay.toLowerCase().includes(q) ||
        row.psgc10.toLowerCase().includes(q) ||
        String(row.total_pop).includes(q) ||
        String(row.nip_target).includes(q)
      );
    });

    this.filteredRows = this.sortRows(filtered, this.sortKey, this.sortDir);
    this.renderedCount = 0;
    this.tbodyEl.innerHTML = '';

    if (this.scrollContainer) {
      this.scrollContainer.scrollTop = 0;
    }

    this.updateSortHeaders(this.tableEl, this.sortKey, this.sortDir);

    if (this.filteredRows.length === 0) {
      this.tbodyEl.innerHTML = `
        <tr>
          <td colspan="9" class="px-4 py-10 text-center text-slate-400 text-xs font-medium">
            No matching barangay records found.
          </td>
        </tr>
      `;
      this.updateCountStatus();
      return;
    }

    this.renderNextBatch();
  }
  // END - applyFilterAndSort

  // START - renderNextBatch: Appends next batch of rows with Flowbite striped columns & hover state
  renderNextBatch() {
    if (this.renderedCount >= this.filteredRows.length) return;

    const nextSlice = this.filteredRows.slice(this.renderedCount, this.renderedCount + this.batchSize);
    const isInitialBatch = this.renderedCount === 0;
    const html = nextSlice.map((row) => {
      const hasNip = row.nip_pop > 0;
      const rollAttr = (val, decimals = 0) => isInitialBatch
        ? `data-cho-roll-val="${val}" data-cho-roll-dec="${decimals}"`
        : '';
      return `
        <tr class="bg-white hover:bg-blue-50/70 transition-colors">
          <td class="px-4 py-3 text-center text-xs font-money font-semibold text-slate-400 whitespace-nowrap">${row.row_index}</td>
          <td class="px-4 py-3 text-center font-mono text-xs text-slate-600 whitespace-nowrap bg-slate-50/80">${this.escapeHtml(row.psgc10)}</td>
          <td class="px-4 py-3 text-center font-semibold text-slate-900 whitespace-nowrap">${this.escapeHtml(row.barangay)}</td>
          <td class="px-4 py-3 text-center font-money font-bold text-slate-800 whitespace-nowrap bg-slate-50/80" ${rollAttr(row.total_pop)}>${isInitialBatch ? '0' : row.total_pop.toLocaleString()}</td>
          <td class="px-4 py-3 text-center font-money text-slate-600 whitespace-nowrap" ${rollAttr(row.household_pop)}>${isInitialBatch ? '0' : row.household_pop.toLocaleString()}</td>
          <td class="px-4 py-3 text-center font-money text-slate-600 whitespace-nowrap bg-slate-50/80" ${rollAttr(row.households)}>${isInitialBatch ? '0' : row.households.toLocaleString()}</td>
          <td class="px-4 py-3 text-center font-money font-medium ${hasNip ? 'text-emerald-600' : 'text-slate-400'} whitespace-nowrap" ${hasNip ? rollAttr(row.nip_pop) : ''}>${hasNip ? (isInitialBatch ? '0' : row.nip_pop.toLocaleString()) : '—'}</td>
          <td class="px-4 py-3 text-center font-money font-bold ${hasNip ? 'text-cho-blue-900' : 'text-slate-400'} whitespace-nowrap bg-slate-50/80" ${hasNip ? rollAttr(row.nip_target, 1) : ''}>${hasNip ? (isInitialBatch ? '0' : row.nip_target.toLocaleString()) : '—'}</td>
          <td class="px-4 py-3 text-center whitespace-nowrap">
            <div class="inline-flex items-center justify-center gap-1">
              <button type="button"
                      id="cho-nip-pop-edit-btn-${row.row_index}"
                      data-pop-edit-index="${row.row_index}"
                      title="Edit ${this.escapeHtml(row.barangay)} in Excel"
                      aria-label="Edit ${this.escapeHtml(row.barangay)}"
                      class="inline-flex items-center justify-center p-1.5 text-cho-blue-900 hover:text-white hover:bg-cho-blue-900 rounded-lg transition-colors cursor-pointer">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
                </svg>
              </button>
              <button type="button"
                      id="cho-nip-pop-delete-btn-${row.row_index}"
                      data-pop-delete-index="${row.row_index}"
                      title="Delete ${this.escapeHtml(row.barangay)} data from Excel"
                      aria-label="Delete ${this.escapeHtml(row.barangay)}"
                      class="inline-flex items-center justify-center p-1.5 text-rose-600 hover:text-white hover:bg-rose-600 rounded-lg transition-colors cursor-pointer">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    this.tbodyEl.insertAdjacentHTML('beforeend', html);
    if (isInitialBatch) {
      this.tbodyEl.querySelectorAll('[data-cho-roll-val]').forEach((cell) => {
        const val = Number(cell.dataset.choRollVal || 0);
        const dec = Number(cell.dataset.choRollDec || 0);
        cell.removeAttribute('data-cho-roll-val');
        cell.removeAttribute('data-cho-roll-dec');
        AppAnimations.counter.rollTo(cell, val, { duration: 600, decimals: dec });
      });
    }
    this.renderedCount += nextSlice.length;
    this.updateCountStatus();
  }
  // END - renderNextBatch

  // START - updateCountStatus: Updates footer showing visible vs total filtered records
  updateCountStatus() {
    const statusEl = document.getElementById('cho-nip-pop-count-status');
    if (!statusEl) return;
    statusEl.textContent = `Showing ${this.renderedCount} of ${this.filteredRows.length} records (${this.rows.length} total in sheet)`;
  }
  // END - updateCountStatus
}
// END - MarawiPopulationTable

// =============================================================================
// ORCHESTRATOR CLASS: TablesManager
// Boots all table subchild instances on DOM ready
// =============================================================================
// START - TablesManager
class TablesManager {
  constructor() {
    this.marawiPopulation = new MarawiPopulationTable();
  }

  // START - init: Initializes active page tables
  init() {
    this.marawiPopulation.init();
  }
  // END - init
}
// END - TablesManager

export const Tables = new TablesManager();

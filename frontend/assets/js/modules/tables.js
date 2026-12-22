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
import {
  MOCK_NIP_POPULATION,
  MOCK_NIP_UNDER1_POPULATION,
  MOCK_NIP_REGIONAL_POPULATION,
  MOCK_NIP_REGIONAL_UNDER1_POPULATION
} from './nipMockData.js';

// START - isRegionalPopScope: Detects whether the active page is Regional (/NIP/region) or Local (/NIP/population)
function isRegionalPopScope() {
  return document.getElementById('cho-nip-population-main-container')?.dataset?.popScope === 'regional';
}
// END - isRegionalPopScope

// START - getRowYear: Resolves a population row's census year with dataset fallback (defaults to 2026)
function getRowYear(row, datasetYear = '2026') {
  return String(row?.year ?? datasetYear ?? '2026').trim();
}
// END - getRowYear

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
  bindInfiniteScroll(scrollContainer, sentinel, onLoadMore, observerKey = 'scrollObserver') {
    if (!scrollContainer || !sentinel || typeof IntersectionObserver === 'undefined') return;
    if (this[observerKey]) {
      this[observerKey].disconnect();
    }
    this[observerKey] = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          onLoadMore();
        }
      },
      { root: scrollContainer, rootMargin: '120px', threshold: 0.01 }
    );
    this[observerKey].observe(sentinel);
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
    this.activeYear = String(new Date().getFullYear());
    this.dataYear = '2026';
    this.activeWorkbook = 'MARAWI NIP DATA - UPGRADED.xlsx';
    this.citySummary = { totalPop: 0, households: 0, nipTarget: 0 };
    this.isEditingColumns = false;
    this.hiddenColumns = new Set();
  }

  // START - init: Initializes controls, infinite scroll, and loads cached population data from Storage
  init() {
    this.tableEl = document.getElementById('cho-nip-pop-table');
    this.tbodyEl = document.getElementById('cho-nip-pop-tbody');
    this.scrollContainer = document.getElementById('cho-nip-pop-scroll-container');
    this.sentinelEl = document.getElementById('cho-nip-pop-scroll-sentinel');
    this.mobileScrollEl = document.getElementById('cho-nip-pop-mobile-list');
    this.mobileCardsEl = document.getElementById('cho-nip-pop-mobile-cards');
    this.mobileSentinelEl = document.getElementById('cho-nip-pop-mobile-sentinel');
    this.cardEl = document.getElementById('cho-nip-population-table-card');
    if (!this.tableEl || !this.tbodyEl) return;

    this.bindControls();
    this.initColumnVisibility();
    this.bindInfiniteScroll(this.scrollContainer, this.sentinelEl, () => this.renderNextBatch());
    this.bindInfiniteScroll(this.mobileScrollEl, this.mobileSentinelEl, () => this.renderNextBatch(), 'mobileScrollObserver');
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

    const filterBtnEl = document.getElementById('cho-nip-pop-filter-btn');
    const brgyBtn = document.getElementById('cho-nip-pop-filter-brgy-btn');
    const hhBtn = document.getElementById('cho-nip-pop-filter-hh-btn');
    const mobileFilterSheet = document.getElementById('cho-nip-pop-mobile-filter-sheet');
    const mobileBrgySearch = document.getElementById('cho-nip-pop-mobile-brgy-search');
    const mobileBrgySearchClear = document.getElementById('cho-nip-pop-mobile-brgy-search-clear');
    const mobileBrgyList = document.getElementById('cho-nip-pop-mobile-brgy-list');
    const mobileFilterReset = document.getElementById('cho-nip-pop-mobile-filter-reset');
    const mobileFilterClearBtn = document.getElementById('cho-nip-pop-mobile-filter-clear-btn');
    const activeChipsEl = document.getElementById('cho-nip-pop-active-chips');

    const resetSubmenuState = (btn, sub) => {
      if (sub) {
        sub.classList.add('hidden');
        sub.style.position = '';
        sub.style.inset = '';
        sub.style.transform = '';
        sub.style.margin = '';
      }
      if (btn) {
        btn.setAttribute('aria-expanded', 'false');
        btn.querySelector('svg')?.classList.remove('rotate-90');
      }
    };

    const closeAllFilterMenus = () => {
      filterDropdown?.classList.add('hidden');
      resetSubmenuState(brgyBtn, brgySub);
      resetSubmenuState(hhBtn, hhSub);
      filterBtnEl?.setAttribute('aria-expanded', 'false');
    };

    // Mobile (< 640px): intercept Filter click in capture phase so Flowbite Popper never fires
    if (filterBtnEl && mobileFilterSheet) {
      filterBtnEl.addEventListener('click', (e) => {
        if (window.innerWidth >= 640) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        closeAllFilterMenus();
        this.syncMobileFilterSheetUI();
        window.CHO?.Sidebar?.mobileShell?.openSheet('cho-nip-pop-mobile-filter-sheet', filterBtnEl);
      }, true);
    }

    const applyFilterUpdate = () => {
      if (Tables.marawiUnderOnePopulation) {
        Tables.marawiUnderOnePopulation.barangayFilter = this.barangayFilter;
      }
      this.syncMobileFilterSheetUI();
      if (Tables.marawiUnderOnePopulation?.isActive) {
        Tables.marawiUnderOnePopulation.applyFilterAndSort();
      } else {
        this.applyFilterAndSort();
      }
    };

    const resetAllFilters = () => {
      this.filterMode = 'all';
      this.barangayFilter = '';
      if (brgySearch) {
        brgySearch.value = '';
        this.renderBarangayFilterList('');
      }
      if (mobileBrgySearch) {
        mobileBrgySearch.value = '';
        mobileBrgySearchClear?.classList.add('hidden');
      }
      this.renderMobileBarangayList('');
      applyFilterUpdate();
    };

    if (mobileFilterSheet) {
      mobileFilterSheet.querySelectorAll('[data-mobile-pop-filter]').forEach((pill) => {
        pill.addEventListener('click', () => {
          this.filterMode = pill.dataset.mobilePopFilter || 'all';
          this.barangayFilter = '';
          applyFilterUpdate();
        });
      });

      mobileBrgySearch?.addEventListener('input', () => {
        const val = mobileBrgySearch.value || '';
        mobileBrgySearchClear?.classList.toggle('hidden', val.trim() === '');
        this.renderMobileBarangayList(val);
      });

      mobileBrgySearchClear?.addEventListener('click', () => {
        if (mobileBrgySearch) mobileBrgySearch.value = '';
        mobileBrgySearchClear.classList.add('hidden');
        this.renderMobileBarangayList('');
        mobileBrgySearch?.focus();
      });

      mobileBrgyList?.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-mobile-pop-brgy]');
        if (!btn) return;
        this.barangayFilter = btn.dataset.mobilePopBrgy || '';
        this.filterMode = 'all';
        applyFilterUpdate();
        window.CHO?.Sidebar?.mobileShell?.closeSheet(false);
      });

      mobileFilterReset?.addEventListener('click', resetAllFilters);
      mobileFilterClearBtn?.addEventListener('click', resetAllFilters);
    }

    if (activeChipsEl) {
      activeChipsEl.addEventListener('click', (e) => {
        if (e.target.closest('[data-pop-chip-clear]')) {
          resetAllFilters();
        }
      });
    }

    window.addEventListener('resize', () => {
      if (window.innerWidth < 640) {
        closeAllFilterMenus();
      } else if (window.CHO?.Sidebar?.mobileShell?.activeSheet === mobileFilterSheet) {
        window.CHO.Sidebar.mobileShell.closeSheet(false);
      }
      this.syncMobileFilterSheetUI();
    });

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
          this.syncMobileFilterSheetUI();
          closeAllFilterMenus();
          this.applyFilterAndSort();
          return;
        }

        const brgyBtn = e.target.closest('[data-pop-brgy-filter]');
        if (brgyBtn) {
          this.barangayFilter = brgyBtn.dataset.popBrgyFilter || '';
          this.filterMode = 'all';
          this.syncMobileFilterSheetUI();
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
        this.activeYear = yr;
        const displayYear = yr === 'all' ? 'All Years' : yr;
        if (yearLabel) {
          yearLabel.textContent = displayYear;
        }
        const subtitleYear = document.getElementById('cho-nip-pop-subtitle-year');
        if (subtitleYear) {
          subtitleYear.textContent = displayYear;
        }
        yearDropdown.querySelectorAll('[data-pop-year]').forEach((btn) => {
          const isSelected = btn.dataset.popYear === yr;
          btn.classList.toggle('font-semibold', isSelected);
          btn.classList.toggle('text-cho-blue-900', isSelected);
          btn.classList.toggle('bg-cho-blue-50', isSelected);
        });
        yearDropdown.classList.add('hidden');
        document.getElementById('cho-nip-pop-year-btn')?.setAttribute('aria-expanded', 'false');
        if (!Tables.marawiUnderOnePopulation?.isActive) {
          this.updateSummaryCards();
        }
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

    // Delegated click listener for row Edit & Archive buttons and View drawer (desktop tbody + mobile cards)
    const handlePopRowClick = (e) => {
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
        return;
      }

      if (this.isEditingColumns) return;
      if (e.target.closest('td[data-col-key="actions"], button, a, input, select')) return;
      const item = e.target.closest('[data-pop-row-index]');
      if (item) {
        const idx = Number(item.dataset.popRowIndex);
        const row = this.rows.find((r) => r.row_index === idx);
        if (row && window.CHO?.Drawers?.popView) {
          window.CHO.Drawers.popView.openForRow(row);
        }
      }
    };

    this.tbodyEl.addEventListener('click', handlePopRowClick);
    this.mobileCardsEl?.addEventListener('click', handlePopRowClick);

    this.tableEl.querySelectorAll('thead th[data-sort-key]').forEach((th) => {
      th.addEventListener('click', () => {
        if (this.isEditingColumns) return;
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

  // START - initColumnVisibility: Restores hidden column preferences, binds Options dropdown, and handles thead edit clicks
  initColumnVisibility() {
    const saved = Storage.nipPopulationColumns?.get?.() || [];
    this.hiddenColumns = new Set(saved);

    const toggleEditBtn = document.getElementById('cho-nip-pop-toggle-edit-cols');
    const doneToastBtn = document.getElementById('cho-nip-pop-col-edit-done');
    const resetColsBtn = document.getElementById('cho-nip-pop-reset-cols');
    const colListEl = document.getElementById('cho-nip-pop-col-list');
    const optionsDropdown = document.getElementById('cho-nip-pop-options-dropdown');

    if (toggleEditBtn) {
      toggleEditBtn.addEventListener('click', () => {
        this.setColumnEditMode(!this.isEditingColumns);
        optionsDropdown?.classList.add('hidden');
        document.getElementById('cho-nip-pop-options-btn')?.setAttribute('aria-expanded', 'false');
      });
    }

    if (doneToastBtn) {
      doneToastBtn.addEventListener('click', () => {
        this.setColumnEditMode(false);
      });
    }

    if (resetColsBtn) {
      resetColsBtn.addEventListener('click', () => {
        this.hiddenColumns.clear();
        Storage.nipPopulationColumns?.clear?.();
        this.applyColumnVisibility();
      });
    }

    if (colListEl) {
      colListEl.addEventListener('change', (e) => {
        const cb = e.target.closest('[data-col-toggle]');
        if (!cb) return;
        const key = cb.dataset.colToggle;
        if (!key) return;
        if (cb.checked) {
          this.hiddenColumns.delete(key);
        } else {
          this.hiddenColumns.add(key);
        }
        Storage.nipPopulationColumns?.save?.([...this.hiddenColumns]);
        this.applyColumnVisibility();
      });
    }

    this.tableEl.querySelectorAll('thead th[data-col-key]').forEach((th) => {
      th.addEventListener('click', (e) => {
        if (!this.isEditingColumns) return;
        e.preventDefault();
        e.stopPropagation();
        const key = th.dataset.colKey;
        if (!key) return;
        if (this.hiddenColumns.has(key)) {
          this.hiddenColumns.delete(key);
        } else {
          this.hiddenColumns.add(key);
        }
        Storage.nipPopulationColumns?.save?.([...this.hiddenColumns]);
        this.applyColumnVisibility();
      });
    });

    this.renderColumnOptionsList();
    this.applyColumnVisibility();
  }
  // END - initColumnVisibility

  // START - setColumnEditMode: Toggles top-center edit toast and highlights clickable table headers
  setColumnEditMode(enabled) {
    this.isEditingColumns = Boolean(enabled);
    const toast = document.getElementById('cho-nip-pop-col-edit-toast');
    const badge = document.getElementById('cho-nip-pop-edit-cols-badge');

    if (toast) {
      toast.classList.toggle('hidden', !this.isEditingColumns);
    }
    if (badge) {
      badge.textContent = this.isEditingColumns ? 'On' : 'Off';
      badge.classList.toggle('bg-amber-500', this.isEditingColumns);
      badge.classList.toggle('text-white', this.isEditingColumns);
      badge.classList.toggle('bg-slate-200', !this.isEditingColumns);
      badge.classList.toggle('text-slate-600', !this.isEditingColumns);
    }

    document.querySelectorAll('#cho-nip-pop-table thead th[data-col-key], #cho-nip-under1-table thead th[data-col-key]').forEach((th) => {
      th.classList.toggle('ring-2', this.isEditingColumns);
      th.classList.toggle('ring-inset', this.isEditingColumns);
      th.classList.toggle('ring-amber-300/80', this.isEditingColumns);
      th.classList.toggle('cursor-pointer', this.isEditingColumns);
    });
  }
  // END - setColumnEditMode

  // START - renderColumnOptionsList: Populates the Options dropdown with column visibility checkboxes
  renderColumnOptionsList() {
    const colListEl = document.getElementById('cho-nip-pop-col-list');
    if (!colListEl || !this.tableEl) return;

    const headers = [...this.tableEl.querySelectorAll('thead th[data-col-key]')];
    colListEl.innerHTML = headers.map((th) => {
      const key = th.dataset.colKey;
      const label = th.querySelector('span')?.textContent?.trim() || key;
      const checked = !this.hiddenColumns.has(key) ? 'checked' : '';
      return `
        <li>
          <label class="flex items-center justify-between gap-2 px-2 py-1.5 hover:bg-slate-100 rounded-lg cursor-pointer">
            <span class="truncate text-slate-700">${this.escapeHtml(label)}</span>
            <input type="checkbox" data-col-toggle="${this.escapeHtml(key)}" ${checked}
                   class="w-3.5 h-3.5 text-cho-blue-700 bg-slate-100 border-slate-300 rounded focus:ring-cho-blue-500 cursor-pointer" />
          </label>
        </li>
      `;
    }).join('');
  }
  // END - renderColumnOptionsList

  // START - applyColumnVisibility: Applies hidden column state to thead, tbody cells, and Options checkboxes
  applyColumnVisibility() {
    if (!this.tableEl) return;
    const under1Table = document.getElementById('cho-nip-under1-table');
    const under1Tbody = document.getElementById('cho-nip-under1-tbody');
    [this.tableEl, under1Table].filter(Boolean).forEach((tbl) => {
      let vis = 0;
      tbl.querySelectorAll('thead th[data-col-key]').forEach((th) => {
        const key = th.dataset.colKey;
        const isHidden = this.hiddenColumns.has(key);
        th.classList.toggle('hidden', isHidden);
        if (!isHidden) vis++;
      });
      const tbody = tbl === under1Table ? under1Tbody : this.tbodyEl;
      tbody?.querySelectorAll('td[data-col-key]').forEach((td) => {
        td.classList.toggle('hidden', this.hiddenColumns.has(td.dataset.colKey));
      });
      const emptyCell = tbody?.querySelector('td[colspan]');
      if (emptyCell) {
        emptyCell.setAttribute('colspan', String(Math.max(1, vis)));
      }
    });

    document.querySelectorAll('#cho-nip-pop-col-list [data-col-toggle]').forEach((cb) => {
      cb.checked = !this.hiddenColumns.has(cb.dataset.colToggle);
    });
  }
  // END - applyColumnVisibility

  // START - loadFromStorage: Reads Local or Regional MARAWI POP data from Storage or hydrates from mock data
  loadFromStorage() {
    const isRegional = isRegionalPopScope();
    const cacheApi = isRegional ? Storage.nipRegionalPopulationCache : Storage.nipPopulationCache;
    const mockData = isRegional ? MOCK_NIP_REGIONAL_POPULATION : MOCK_NIP_POPULATION;

    let cachedPop = cacheApi?.get?.();
    const workbookBadgeName = document.getElementById('cho-nip-pop-active-workbook-name');
    const workbookBadgeDot = document.getElementById('cho-nip-pop-active-dot');
    const sourceStatus = document.getElementById('cho-nip-pop-source-status');
    const countStatus = document.getElementById('cho-nip-pop-count-status');

    const isStaleMockPop = cachedPop?.source_file === mockData.source_file
      && cachedPop?.meta?.updatedAt !== mockData.meta?.updatedAt;

    const isIncompletePopCache = Array.isArray(cachedPop?.rows)
      && cachedPop.rows.length > 0
      && cachedPop.rows.every((r) =>
        Number(r.household_pop || 0) === 0
        && Number(r.nip_pop || 0) === 0
        && Number(r.nip_target || 0) === 0
      );

    if (!cachedPop || !Array.isArray(cachedPop.rows) || cachedPop.rows.length === 0 || isStaleMockPop || isIncompletePopCache) {
      cachedPop = mockData;
      cacheApi?.save?.(mockData);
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
    this.dataYear = String(cachedPop.year || mockData.year || '2026');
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
    this.renderMobileBarangayList(document.getElementById('cho-nip-pop-mobile-brgy-search')?.value || '');
    this.syncMobileFilterSheetUI();
  }
  // END - renderBarangayFilterList

  // START - renderMobileBarangayList: Populates the single-scroll mobile Filter Bottom Sheet barangay list
  renderMobileBarangayList(query = '') {
    const listEl = document.getElementById('cho-nip-pop-mobile-brgy-list');
    const countEl = document.getElementById('cho-nip-pop-mobile-brgy-count');
    if (!listEl) return;

    const q = String(query || '').trim().toLowerCase();
    const names = [...new Set(this.rows.map((r) => r.barangay).filter(Boolean))].sort((a, b) => a.localeCompare(b));
    const filtered = q ? names.filter((n) => n.toLowerCase().includes(q)) : names;
    if (countEl) {
      countEl.textContent = q ? `${filtered.length} of ${names.length}` : `${names.length} total`;
    }

    const checkSvg = '<svg class="w-4 h-4 text-cho-blue-800 dark:text-sky-300 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m5 13 4 4L19 7"/></svg>';
    const isAllSelected = !this.barangayFilter;

    const allItem = !q ? `
      <li>
        <button type="button" data-mobile-pop-brgy="" role="option" aria-selected="${isAllSelected}"
                class="w-full min-h-[44px] flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left text-sm transition-colors cursor-pointer cho-pressable ${isAllSelected ? 'bg-cho-blue-50 dark:bg-sky-950/60 text-cho-blue-900 dark:text-sky-200 font-bold' : 'text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800'}">
          <span>All Barangays</span>
          <span class="inline-flex items-center gap-1.5 shrink-0">
            <span class="text-xs font-money text-slate-400">${names.length}</span>
            ${isAllSelected ? checkSvg : ''}
          </span>
        </button>
      </li>
    ` : '';

    const items = filtered.length
      ? filtered.map((name) => {
          const isSelected = this.barangayFilter === name;
          return `
            <li>
              <button type="button" data-mobile-pop-brgy="${this.escapeHtml(name)}" role="option" aria-selected="${isSelected}"
                      class="w-full min-h-[44px] flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left text-sm transition-colors cursor-pointer cho-pressable ${isSelected ? 'bg-cho-blue-50 dark:bg-sky-950/60 text-cho-blue-900 dark:text-sky-200 font-bold' : 'text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-50 dark:hover:bg-slate-800'}">
                <span class="truncate">${this.escapeHtml(name)}</span>
                ${isSelected ? checkSvg : ''}
              </button>
            </li>
          `;
        }).join('')
      : `<li class="px-3 py-8 text-center text-sm text-slate-500 dark:text-slate-400">No barangay matches &ldquo;${this.escapeHtml(query)}&rdquo;</li>`;

    listEl.innerHTML = allItem + items;
  }
  // END - renderMobileBarangayList

  // START - syncMobileFilterSheetUI: Keeps Filter button label/badge, active chips, and sheet pills synchronized
  syncMobileFilterSheetUI() {
    const modeLabels = {
      all: '',
      nip_only: '73 Brgy + Shelter',
      pop_high: 'Male ≥ 1,500',
      pop_mid: 'Male 750–1,499',
      pop_low: 'Male < 750'
    };
    const activeChipText = this.barangayFilter
      ? this.barangayFilter
      : (modeLabels[this.filterMode] || '');
    const hasFilter = activeChipText !== '';

    const filterLabel = document.getElementById('cho-nip-pop-filter-label');
    if (filterLabel) {
      if (window.innerWidth < 640 || !hasFilter) {
        filterLabel.textContent = 'Filter';
      } else {
        filterLabel.textContent = `Filter (${activeChipText})`;
      }
    }

    const filterBadge = document.getElementById('cho-nip-pop-filter-badge');
    if (filterBadge) {
      const showMobileBadge = hasFilter && window.innerWidth < 640;
      filterBadge.textContent = showMobileBadge ? '1' : '';
      filterBadge.classList.toggle('hidden', !showMobileBadge);
      filterBadge.classList.toggle('inline-flex', showMobileBadge);
    }

    const chipsEl = document.getElementById('cho-nip-pop-active-chips');
    if (chipsEl) {
      if (!hasFilter) {
        chipsEl.innerHTML = '';
        chipsEl.classList.add('hidden');
      } else {
        const chipKind = this.barangayFilter ? 'Brgy' : 'Filter';
        chipsEl.innerHTML = `
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cho-blue-50 dark:bg-sky-950/70 border border-cho-blue-200 dark:border-sky-800 text-xs font-bold text-cho-blue-900 dark:text-sky-200 max-w-full">
            <span class="truncate">${chipKind}: ${this.escapeHtml(activeChipText)}</span>
            <button type="button" data-pop-chip-clear="1" aria-label="Remove filter ${this.escapeHtml(activeChipText)}" class="w-4 h-4 rounded-full inline-flex items-center justify-center hover:bg-cho-blue-200/70 dark:hover:bg-sky-800 cursor-pointer shrink-0">
              <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
            </button>
          </span>
          <button type="button" data-pop-chip-clear="1" class="text-[11px] font-bold text-slate-500 dark:text-slate-400 hover:text-cho-blue-900 dark:hover:text-sky-300 underline underline-offset-2 px-1 cursor-pointer">Clear</button>
        `;
        chipsEl.classList.remove('hidden');
      }
    }

    const sheet = document.getElementById('cho-nip-pop-mobile-filter-sheet');
    if (sheet) {
      sheet.querySelectorAll('[data-mobile-pop-filter]').forEach((pill) => {
        const mode = pill.dataset.mobilePopFilter || 'all';
        const isActive = !this.barangayFilter && this.filterMode === mode;
        pill.setAttribute('aria-pressed', String(isActive));
        pill.className = isActive
          ? 'min-h-[36px] px-3 py-1.5 rounded-full text-xs font-bold border border-[#0c2854] dark:border-sky-400 bg-[#0c2854] dark:bg-sky-500 text-white shadow-xs transition-colors cursor-pointer cho-pressable'
          : 'min-h-[36px] px-3 py-1.5 rounded-full text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer cho-pressable';
      });
    }

    this.renderMobileBarangayList(document.getElementById('cho-nip-pop-mobile-brgy-search')?.value || '');
    this.updateMobileFilterDoneCount();
  }
  // END - syncMobileFilterSheetUI

  // START - updateMobileFilterDoneCount: Updates the mobile filter sheet Done button with active match count
  updateMobileFilterDoneCount() {
    const doneBtn = document.getElementById('cho-nip-pop-mobile-filter-done-btn');
    if (!doneBtn) return;
    const activeRows = Tables.marawiUnderOnePopulation?.isActive
      ? Tables.marawiUnderOnePopulation.filteredRows
      : this.filteredRows;
    const count = Array.isArray(activeRows) ? activeRows.length : 0;
    doneBtn.textContent = count === 1 ? 'Show 1 Record' : `Show ${count.toLocaleString()} Records`;
  }
  // END - updateMobileFilterDoneCount

  // START - getYearScopedRows: Returns rows matching the active census year (all rows when 'all')
  getYearScopedRows() {
    if (this.activeYear === 'all') return this.rows;
    return this.rows.filter((row) => getRowYear(row, this.dataYear) === this.activeYear);
  }
  // END - getYearScopedRows

  // START - updateSummaryCards: Updates top 4 summary cards (Cards 1-2 active scope, Cards 3-4 counterpart scope reference)
  updateSummaryCards() {
    const elRecords = document.getElementById('cho-nip-pop-stat-records-val');
    const elTotal = document.getElementById('cho-nip-pop-stat-total-val');
    const elRefRecords = document.getElementById('cho-nip-pop-stat-regional-records-val');
    const elRefTotal = document.getElementById('cho-nip-pop-stat-regional-total-val');

    const isRegional = isRegionalPopScope();
    const scopedRows = this.getYearScopedRows();
    const isFullDataset = scopedRows.length === this.rows.length;
    const activeTotal = isFullDataset
      ? Number(this.citySummary.totalPop || 0)
      : scopedRows.reduce((sum, r) => sum + Number(r.nip_pop || (Number(r.total_pop || 0) + Number(r.household_pop || 0))), 0);

    const refMock = isRegional ? MOCK_NIP_POPULATION : MOCK_NIP_REGIONAL_POPULATION;
    const refYear = String(refMock.year || '2026');
    const refRows = this.activeYear === 'all'
      ? refMock.rows
      : refMock.rows.filter((row) => getRowYear(row, refYear) === this.activeYear);
    const refRecords = refRows.length;
    const refTotal = refRows.length === refMock.rows.length
      ? Number(refMock.citySummary.totalPop || 0)
      : refRows.reduce((sum, r) => sum + Number(r.nip_pop || (Number(r.total_pop || 0) + Number(r.household_pop || 0))), 0);

    if (elRecords) AppAnimations.counter.rollTo(elRecords, scopedRows.length, { duration: 650 });
    if (elTotal) AppAnimations.counter.rollTo(elTotal, activeTotal, { duration: 850 });
    if (elRefRecords) AppAnimations.counter.rollTo(elRefRecords, refRecords, { duration: 750 });
    if (elRefTotal) AppAnimations.counter.rollTo(elRefTotal, refTotal, { duration: 850 });
  }
  // END - updateSummaryCards

  // START - applyFilterAndSort: Filters rows by year/search/dropdown, sorts, and renders first batch
  applyFilterAndSort() {
    if (!this.tbodyEl) return;
    const q = this.searchQuery;
    const mode = this.filterMode;
    const yearRows = this.getYearScopedRows();

    const filtered = yearRows.filter((row) => {
      if (this.barangayFilter && row.barangay !== this.barangayFilter) return false;
      if (mode === 'nip_only' && row.nip_pop <= 0) return false;
      if (mode === 'pop_high' && row.total_pop < 1500) return false;
      if (mode === 'pop_mid' && (row.total_pop < 750 || row.total_pop >= 1500)) return false;
      if (mode === 'pop_low' && row.total_pop >= 750) return false;

      if (!q) return true;
      return (
        row.barangay.toLowerCase().includes(q) ||
        row.psgc10.toLowerCase().includes(q) ||
        String(row.total_pop).includes(q) ||
        String(row.household_pop).includes(q) ||
        String(row.nip_target).includes(q)
      );
    });

    this.filteredRows = this.sortRows(filtered, this.sortKey, this.sortDir);
    this.renderedCount = 0;
    this.tbodyEl.innerHTML = '';
    if (this.mobileCardsEl) this.mobileCardsEl.innerHTML = '';

    if (this.scrollContainer) {
      this.scrollContainer.scrollTop = 0;
    }
    if (this.mobileScrollEl) {
      this.mobileScrollEl.scrollTop = 0;
    }

    this.updateSortHeaders(this.tableEl, this.sortKey, this.sortDir);

    if (this.filteredRows.length === 0) {
      const emptyMsg = this.activeYear !== 'all' && yearRows.length === 0 && !q
        ? `No barangay records available for <strong>${this.escapeHtml(this.activeYear)}</strong>.`
        : 'No matching barangay records found.';
      this.tbodyEl.innerHTML = `
        <tr>
          <td colspan="9" class="px-4 py-10 text-center text-slate-400 text-xs font-medium">
            ${emptyMsg}
          </td>
        </tr>
      `;
      if (this.mobileCardsEl) {
        this.mobileCardsEl.innerHTML = `
          <div class="rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 px-4 py-8 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
            ${emptyMsg}
          </div>
        `;
      }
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
      const hasMale = Number(row.total_pop || 0) > 0;
      const hasFemale = Number(row.household_pop || 0) > 0;
      const hasAnnualTarget = Number(row.nip_target || 0) > 0;
      const qTarget = Math.round(Number(row.q_target ?? (hasAnnualTarget ? Number(row.nip_target) / 4 : 0)));
      const hasQTarget = qTarget > 0;
      const rollAttr = (val, decimals = 0) => isInitialBatch
        ? `data-cho-roll-val="${val}" data-cho-roll-dec="${decimals}"`
        : '';
      return `
        <tr class="bg-white dark:bg-slate-900 hover:bg-blue-50/70 dark:hover:bg-slate-800/80 transition-colors cursor-pointer" data-pop-row-index="${row.row_index}">
          <td data-col-key="row_index" class="px-4 py-3 text-center text-xs font-money font-semibold text-slate-400 whitespace-nowrap">${row.row_index}</td>
          <td data-col-key="psgc10" class="px-4 py-3 text-center font-mono text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap bg-slate-50/80 dark:bg-slate-800/40">${this.escapeHtml(row.psgc10)}</td>
          <td data-col-key="barangay" class="px-4 py-3 text-center font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">${this.escapeHtml(row.barangay)}</td>
          <td data-col-key="total_pop" class="px-4 py-3 text-center font-money font-bold ${hasMale ? 'text-slate-800 dark:text-slate-100' : 'text-slate-400'} whitespace-nowrap bg-slate-50/80 dark:bg-slate-800/40" ${hasMale ? rollAttr(row.total_pop) : ''}>${hasMale ? (isInitialBatch ? '0' : row.total_pop.toLocaleString()) : '—'}</td>
          <td data-col-key="household_pop" class="px-4 py-3 text-center font-money ${hasFemale ? 'text-slate-600 dark:text-slate-300' : 'text-slate-400'} whitespace-nowrap" ${hasFemale ? rollAttr(row.household_pop) : ''}>${hasFemale ? (isInitialBatch ? '0' : row.household_pop.toLocaleString()) : '—'}</td>
          <td data-col-key="nip_pop" class="px-4 py-3 text-center font-money font-medium ${hasNip ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'} whitespace-nowrap bg-slate-50/80 dark:bg-slate-800/40" ${hasNip ? rollAttr(row.nip_pop) : ''}>${hasNip ? (isInitialBatch ? '0' : row.nip_pop.toLocaleString()) : '—'}</td>
          <td data-col-key="q_target" class="px-4 py-3 text-center font-money font-semibold ${hasQTarget ? 'text-sky-700 dark:text-sky-400' : 'text-slate-400'} whitespace-nowrap" ${hasQTarget ? rollAttr(qTarget, 0) : ''}>${hasQTarget ? (isInitialBatch ? '0' : qTarget.toLocaleString()) : '—'}</td>
          <td data-col-key="nip_target" class="px-4 py-3 text-center font-money font-bold ${hasAnnualTarget ? 'text-cho-blue-900 dark:text-sky-300' : 'text-slate-400'} whitespace-nowrap bg-slate-50/80 dark:bg-slate-800/40" ${hasAnnualTarget ? rollAttr(row.nip_target, 1) : ''}>${hasAnnualTarget ? (isInitialBatch ? '0' : row.nip_target.toLocaleString()) : '—'}</td>
          <td data-col-key="actions" class="px-4 py-3 text-center whitespace-nowrap">
            <div class="inline-flex items-center justify-center gap-1.5">
              <button type="button"
                      id="cho-nip-pop-edit-btn-${row.row_index}"
                      data-pop-edit-index="${row.row_index}"
                      title="Edit ${this.escapeHtml(row.barangay)} in Excel"
                      aria-label="Edit ${this.escapeHtml(row.barangay)}"
                      class="inline-flex items-center justify-center gap-1 px-2.5 py-1 text-xs font-semibold text-cho-blue-900 dark:text-sky-200 bg-sky-50 dark:bg-sky-950/60 hover:text-white hover:bg-cho-blue-900 rounded-lg transition-colors cursor-pointer">
                <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
                </svg>
                <span>Edit</span>
              </button>
              <button type="button"
                      id="cho-nip-pop-delete-btn-${row.row_index}"
                      data-pop-delete-index="${row.row_index}"
                      title="Archive ${this.escapeHtml(row.barangay)}"
                      aria-label="Archive ${this.escapeHtml(row.barangay)}"
                      class="inline-flex items-center justify-center gap-1 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 hover:text-white hover:bg-amber-600 rounded-lg transition-colors cursor-pointer">
                <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/>
                </svg>
                <span>Archive</span>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    this.tbodyEl.insertAdjacentHTML('beforeend', html);

    if (this.mobileCardsEl) {
      const cardsHtml = nextSlice.map((row) => {
        const hasNip = Number(row.nip_pop || 0) > 0;
        const hasMale = Number(row.total_pop || 0) > 0;
        const hasFemale = Number(row.household_pop || 0) > 0;
        const hasAnnualTarget = Number(row.nip_target || 0) > 0;
        const qTarget = Math.round(Number(row.q_target ?? (hasAnnualTarget ? Number(row.nip_target) / 4 : 0)));
        const hasQTarget = qTarget > 0;
        const safeBrgy = this.escapeHtml(row.barangay);
        const safePsgc = this.escapeHtml(row.psgc10 || '—');
        return `
          <article data-pop-row-index="${row.row_index}"
                   role="button"
                   tabindex="0"
                   class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-3.5 shadow-[0_2px_10px_rgba(11,42,91,0.04)] active:bg-blue-50/50 dark:active:bg-slate-800/80 transition-colors cursor-pointer cho-pressable">
            <div class="flex items-start justify-between gap-2.5">
              <div class="flex items-start gap-2 min-w-0 flex-1">
                <span class="shrink-0 inline-flex items-center justify-center px-2 py-0.5 rounded-lg bg-[#005bf8]/10 dark:bg-sky-900/60 text-[#005bf8] dark:text-sky-300 font-money text-[11px] font-extrabold mt-0.5">#${row.row_index}</span>
                <div class="min-w-0 flex-1">
                  <h3 class="text-[15px] font-extrabold text-[#0b2a5b] dark:text-white leading-snug break-words">${safeBrgy}</h3>
                  <p class="text-[11px] font-mono text-slate-400 dark:text-slate-500 mt-0.5">${safePsgc}</p>
                </div>
              </div>
              <svg class="w-4 h-4 text-slate-400 shrink-0 mt-1" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/>
              </svg>
            </div>
            <div class="grid grid-cols-2 gap-2 mt-2.5">
              <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 px-2.5 py-2 min-w-0">
                <span class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">All Ages Pop</span>
                <span class="block font-money text-base font-black leading-tight mt-0.5 ${hasNip ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-400'}">${hasNip ? Number(row.nip_pop).toLocaleString() : '—'}</span>
                <span class="block text-[10.5px] font-medium text-slate-500 dark:text-slate-400 font-money truncate mt-0.5">M ${hasMale ? Number(row.total_pop).toLocaleString() : '—'} &middot; F ${hasFemale ? Number(row.household_pop).toLocaleString() : '—'}</span>
              </div>
              <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 px-2.5 py-2 min-w-0">
                <span class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Annual Target</span>
                <span class="block font-money text-base font-black leading-tight mt-0.5 ${hasAnnualTarget ? 'text-[#0b2a5b] dark:text-sky-300' : 'text-slate-400'}">${hasAnnualTarget ? Number(row.nip_target).toLocaleString() : '—'}</span>
                <span class="block text-[10.5px] font-medium text-slate-500 dark:text-slate-400 font-money truncate mt-0.5">Q Target: ${hasQTarget ? qTarget.toLocaleString() : '—'}</span>
              </div>
            </div>
            <div class="mt-2.5 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
              <span class="text-[11px] font-medium text-slate-400 dark:text-slate-500 whitespace-nowrap">Tap for details</span>
              <div class="inline-flex items-center gap-1.5 shrink-0">
                <button type="button"
                        data-pop-edit-index="${row.row_index}"
                        aria-label="Edit ${safeBrgy}"
                        class="inline-flex items-center justify-center gap-1 min-h-[40px] px-3 py-1.5 text-xs font-bold text-cho-blue-900 dark:text-sky-200 bg-sky-50 dark:bg-sky-950/60 hover:bg-cho-blue-900 hover:text-white rounded-xl transition-colors cursor-pointer cho-pressable">
                  <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
                  </svg>
                  <span>Edit</span>
                </button>
                <button type="button"
                        data-pop-delete-index="${row.row_index}"
                        aria-label="Archive ${safeBrgy}"
                        class="inline-flex items-center justify-center gap-1 min-h-[40px] px-3 py-1.5 text-xs font-bold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-600 hover:text-white rounded-xl transition-colors cursor-pointer cho-pressable">
                  <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/>
                  </svg>
                  <span>Archive</span>
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');
      this.mobileCardsEl.insertAdjacentHTML('beforeend', cardsHtml);
    }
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
    this.applyColumnVisibility();
    this.updateCountStatus();
  }
  // END - renderNextBatch

  // START - updateCountStatus: Updates footer showing visible vs total filtered records
  updateCountStatus() {
    const statusEl = document.getElementById('cho-nip-pop-count-status');
    if (!statusEl) return;
    const yearTotal = this.getYearScopedRows().length;
    const scopeSuffix = this.activeYear === 'all'
      ? `${this.rows.length} total in sheet`
      : `${yearTotal} total for ${this.activeYear}`;
    statusEl.textContent = `Showing ${this.renderedCount} of ${this.filteredRows.length} records (${scopeSuffix})`;
    this.updateMobileFilterDoneCount();
  }
  // END - updateCountStatus
}
// END - MarawiPopulationTable

// =============================================================================
// SUBCHILD CLASS: MarawiUnderOnePopulationTable
// Manages UNDER 1 (Babies) Population table & clickable #cho-nip-pop-age-badge toggle
// =============================================================================
// START - MarawiUnderOnePopulationTable
export class MarawiUnderOnePopulationTable extends BaseExcelTable {
  constructor() {
    super('cho-nip-under1-table');
    this.isActive = false;
    this.searchQuery = '';
    this.barangayFilter = '';
    this.activeYear = String(new Date().getFullYear());
    this.dataYear = String(MOCK_NIP_UNDER1_POPULATION.year || '2026');
    this.rows = MOCK_NIP_UNDER1_POPULATION.rows || [];
    this.citySummary = MOCK_NIP_UNDER1_POPULATION.citySummary || { male: 0, female: 0, total: 0 };
  }

  // START - init: Initializes Under 1 table controls, infinite scroll, and clickable age-badge toggle
  init() {
    this.tableEl = document.getElementById('cho-nip-under1-table');
    this.tbodyEl = document.getElementById('cho-nip-under1-tbody');
    this.scrollContainer = document.getElementById('cho-nip-under1-scroll-container');
    this.sentinelEl = document.getElementById('cho-nip-under1-scroll-sentinel');
    this.mobileScrollEl = document.getElementById('cho-nip-under1-mobile-list');
    this.mobileCardsEl = document.getElementById('cho-nip-under1-mobile-cards');
    this.mobileSentinelEl = document.getElementById('cho-nip-under1-mobile-sentinel');
    if (!this.tableEl || !this.tbodyEl) return;

    this.bindBadgeToggle();
    this.bindControls();
    this.bindInfiniteScroll(this.scrollContainer, this.sentinelEl, () => this.renderNextBatch());
    this.bindInfiniteScroll(this.mobileScrollEl, this.mobileSentinelEl, () => this.renderNextBatch(), 'mobileScrollObserver');
    this.loadFromStorage();
    Tables.marawiPopulation.applyColumnVisibility();
  }
  // END - init

  // START - loadFromStorage: Reads Local or Regional Under 1 (Babies) data from Storage or hydrates from mock data
  loadFromStorage() {
    const isRegional = isRegionalPopScope();
    const cacheApi = isRegional ? Storage.nipRegionalUnderOneCache : Storage.nipUnderOnePopulationCache;
    const mockData = isRegional ? MOCK_NIP_REGIONAL_UNDER1_POPULATION : MOCK_NIP_UNDER1_POPULATION;

    let cached = cacheApi?.get?.();
    const isStale = cached?.source_file === mockData.source_file
      && cached?.meta?.updatedAt !== mockData.meta?.updatedAt;

    if (!cached || !Array.isArray(cached.rows) || cached.rows.length === 0 || isStale) {
      cached = mockData;
      cacheApi?.save?.(mockData);
    }

    this.dataYear = String(cached.year || mockData.year || '2026');
    this.rows = cached.rows || [];
    this.citySummary = cached.citySummary || { male: 0, female: 0, total: 0 };
    if (this.isActive) this.updateSummaryCards();
    this.applyFilterAndSort();
  }
  // END - loadFromStorage

  // START - bindBadgeToggle: Toggles between ALL AGES and UNDER 1 (Babies) tables via #cho-nip-pop-age-badge
  bindBadgeToggle() {
    const badgeBtn = document.getElementById('cho-nip-pop-age-badge');
    const badgeIcon = document.getElementById('cho-nip-pop-age-badge-icon');
    const badgeText = document.getElementById('cho-nip-pop-age-badge-text');
    const tooltipText = document.getElementById('cho-nip-pop-age-badge-tooltip-text');
    const allAgesWrap = document.getElementById('cho-nip-pop-scroll-container');
    const allAgesMobileWrap = document.getElementById('cho-nip-pop-mobile-list');
    if (!badgeBtn || !this.scrollContainer) return;

    const allAgesIconHtml = '<path d="M13 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM18 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM14 15a4 4 0 0 0-8 0v3h8v-3ZM6 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM16 18v-3a5.972 5.972 0 0 0-.75-2.906A3.005 3.005 0 0 1 19 15v3h-3ZM4.75 12.094A5.973 5.973 0 0 0 4 15v3H1v-3a3 3 0 0 1 3.75-2.906Z"/>';
    const babyIconHtml = '<path d="M6 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M16 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M2 5h2.5l1.632 4.897a6 6 0 0 0 5.693 4.103h2.675a5.5 5.5 0 0 0 0 -11h-.5v6" /><path d="M6 9h14" /><path d="M9 17l1 -3" /><path d="M16 14l1 3" />';

    const tooltipEl = document.getElementById('cho-nip-pop-age-badge-tooltip');
    const hideTooltip = () => {
      if (!tooltipEl) return;
      tooltipEl.classList.add('opacity-0', 'invisible');
      tooltipEl.classList.remove('opacity-100', 'visible');
    };

    badgeBtn.addEventListener('mouseleave', hideTooltip);

    badgeBtn.addEventListener('click', () => {
      badgeBtn.blur();
      this.isActive = !this.isActive;
      badgeBtn.dataset.ageMode = this.isActive ? 'under_1' : 'all_ages';
      Tables.populationUrlSync?.sync?.({ age: badgeBtn.dataset.ageMode });

      if (this.isActive) {
        badgeBtn.classList.remove('bg-emerald-600', 'hover:bg-emerald-700');
        badgeBtn.classList.add('bg-sky-600', 'hover:bg-sky-700');
        if (badgeIcon) {
          badgeIcon.setAttribute('viewBox', '0 0 24 24');
          badgeIcon.setAttribute('fill', 'none');
          badgeIcon.setAttribute('stroke', 'currentColor');
          badgeIcon.setAttribute('stroke-width', '2');
          badgeIcon.setAttribute('stroke-linecap', 'round');
          badgeIcon.setAttribute('stroke-linejoin', 'round');
          badgeIcon.classList.remove('text-emerald-100');
          badgeIcon.classList.add('text-sky-100');
          badgeIcon.innerHTML = babyIconHtml;
        }
        if (badgeText) badgeText.textContent = 'UNDER 1';
        if (tooltipText) tooltipText.textContent = 'Click to switch back to ALL AGES population';
        allAgesWrap?.classList.add('hidden');
        allAgesMobileWrap?.classList.add('hidden');
        this.scrollContainer.classList.remove('hidden');
        this.mobileScrollEl?.classList.remove('hidden');
        this.updateSummaryCards();
        this.applyFilterAndSort();
      } else {
        badgeBtn.classList.remove('bg-sky-600', 'hover:bg-sky-700');
        badgeBtn.classList.add('bg-emerald-600', 'hover:bg-emerald-700');
        if (badgeIcon) {
          badgeIcon.setAttribute('viewBox', '0 0 20 20');
          badgeIcon.setAttribute('fill', 'currentColor');
          badgeIcon.removeAttribute('stroke');
          badgeIcon.removeAttribute('stroke-width');
          badgeIcon.removeAttribute('stroke-linecap');
          badgeIcon.removeAttribute('stroke-linejoin');
          badgeIcon.classList.remove('text-sky-100');
          badgeIcon.classList.add('text-emerald-100');
          badgeIcon.innerHTML = allAgesIconHtml;
        }
        if (badgeText) badgeText.textContent = 'ALL AGES';
        if (tooltipText) tooltipText.textContent = 'Click to switch to UNDER 1 (Babies) population';
        this.scrollContainer.classList.add('hidden');
        this.mobileScrollEl?.classList.add('hidden');
        allAgesWrap?.classList.remove('hidden');
        allAgesMobileWrap?.classList.remove('hidden');
        Tables.marawiPopulation.updateSummaryCards();
        Tables.marawiPopulation.updateCountStatus();
      }
    });
  }
  // END - bindBadgeToggle

  // START - bindControls: Syncs search, barangay filter, and sortable Under 1 headers
  bindControls() {
    const searchInput = document.getElementById('cho-nip-pop-search');
    const searchClear = document.getElementById('cho-nip-pop-search-clear');
    const filterDropdown = document.getElementById('cho-nip-pop-filter-dropdown');
    const yearDropdown = document.getElementById('cho-nip-pop-year-dropdown');

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        this.searchQuery = searchInput.value.trim().toLowerCase();
        if (this.isActive) this.applyFilterAndSort();
      });
    }

    if (searchClear) {
      searchClear.addEventListener('click', () => {
        this.searchQuery = '';
        if (this.isActive) this.applyFilterAndSort();
      });
    }

    if (yearDropdown) {
      yearDropdown.addEventListener('click', (e) => {
        const yearBtn = e.target.closest('[data-pop-year]');
        if (!yearBtn) return;
        this.activeYear = yearBtn.dataset.popYear || String(new Date().getFullYear());
        if (this.isActive) {
          this.updateSummaryCards();
          this.applyFilterAndSort();
        }
      });
    }

    if (filterDropdown) {
      filterDropdown.addEventListener('click', (e) => {
        const brgyBtn = e.target.closest('[data-pop-brgy-filter]');
        if (brgyBtn) {
          this.barangayFilter = brgyBtn.dataset.popBrgyFilter || '';
          if (this.isActive) this.applyFilterAndSort();
          return;
        }
        const filterBtn = e.target.closest('[data-pop-filter]');
        if (filterBtn) {
          this.barangayFilter = '';
          if (this.isActive) this.applyFilterAndSort();
        }
      });
    }

    // Delegated click listener for Under 1 row Edit & Archive buttons and View drawer (desktop tbody + mobile cards)
    const handleUnderOneRowClick = (e) => {
      const editBtn = e.target.closest('[data-under1-edit-index]');
      if (editBtn) {
        const idx = Number(editBtn.dataset.under1EditIndex);
        const row = this.rows.find((r) => r.row_index === idx);
        if (row && window.CHO?.Drawers?.popEdit) {
          window.CHO.Drawers.popEdit.openForUnderOneRow(row);
        }
        return;
      }

      const deleteBtn = e.target.closest('[data-under1-delete-index]');
      if (deleteBtn) {
        const idx = Number(deleteBtn.dataset.under1DeleteIndex);
        const row = this.rows.find((r) => r.row_index === idx);
        if (row && window.CHO?.Drawers?.popDelete) {
          window.CHO.Drawers.popDelete.openForUnderOneRow(row);
        }
        return;
      }

      if (Tables.marawiPopulation?.isEditingColumns) return;
      if (e.target.closest('td[data-col-key="actions"], button, a, input, select')) return;
      const item = e.target.closest('[data-under1-row-index]');
      if (item) {
        const idx = Number(item.dataset.under1RowIndex);
        const row = this.rows.find((r) => r.row_index === idx);
        if (row && window.CHO?.Drawers?.popView) {
          window.CHO.Drawers.popView.openForUnderOneRow(row);
        }
      }
    };

    this.tbodyEl.addEventListener('click', handleUnderOneRowClick);
    this.mobileCardsEl?.addEventListener('click', handleUnderOneRowClick);

    this.tableEl.querySelectorAll('thead th[data-sort-key]').forEach((th) => {
      th.addEventListener('click', (e) => {
        if (Tables.marawiPopulation.isEditingColumns) {
          e.preventDefault();
          e.stopPropagation();
          const colKey = th.dataset.colKey;
          if (!colKey) return;
          if (Tables.marawiPopulation.hiddenColumns.has(colKey)) {
            Tables.marawiPopulation.hiddenColumns.delete(colKey);
          } else {
            Tables.marawiPopulation.hiddenColumns.add(colKey);
          }
          Storage.nipPopulationColumns?.save?.([...Tables.marawiPopulation.hiddenColumns]);
          Tables.marawiPopulation.applyColumnVisibility();
          return;
        }
        const key = th.dataset.sortKey;
        if (!key) return;
        if (this.sortKey === key) {
          this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
        } else {
          this.sortKey = key;
          this.sortDir = 'asc';
        }
        this.applyFilterAndSort();
      });
    });
  }
  // END - bindControls

  // START - getYearScopedRows: Returns Under 1 rows matching the active census year (all rows when 'all')
  getYearScopedRows() {
    if (this.activeYear === 'all') return this.rows;
    return this.rows.filter((row) => getRowYear(row, this.dataYear) === this.activeYear);
  }
  // END - getYearScopedRows

  // START - updateSummaryCards: Updates top 4 summary cards with UNDER 1 totals (Cards 3-4 counterpart scope reference)
  updateSummaryCards() {
    const elRecords = document.getElementById('cho-nip-pop-stat-records-val');
    const elTotal = document.getElementById('cho-nip-pop-stat-total-val');
    const elRefRecords = document.getElementById('cho-nip-pop-stat-regional-records-val');
    const elRefTotal = document.getElementById('cho-nip-pop-stat-regional-total-val');

    const isRegional = isRegionalPopScope();
    const scopedRows = this.getYearScopedRows();
    const isFullDataset = scopedRows.length === this.rows.length;
    const activeTotal = isFullDataset
      ? Number(this.citySummary.total || 0)
      : scopedRows.reduce((sum, r) => sum + Number(r.total || 0), 0);

    const refU1Mock = isRegional ? MOCK_NIP_UNDER1_POPULATION : MOCK_NIP_REGIONAL_UNDER1_POPULATION;
    const refYear = String(refU1Mock.year || '2026');
    const refRows = this.activeYear === 'all'
      ? refU1Mock.rows
      : refU1Mock.rows.filter((row) => getRowYear(row, refYear) === this.activeYear);
    const refRecords = refRows.length;
    const refTotal = refRows.length === refU1Mock.rows.length
      ? Number(refU1Mock.citySummary.total || 0)
      : refRows.reduce((sum, r) => sum + Number(r.total || 0), 0);

    if (elRecords) AppAnimations.counter.rollTo(elRecords, scopedRows.length, { duration: 650 });
    if (elTotal) AppAnimations.counter.rollTo(elTotal, activeTotal, { duration: 850 });
    if (elRefRecords) AppAnimations.counter.rollTo(elRefRecords, refRecords, { duration: 750 });
    if (elRefTotal) AppAnimations.counter.rollTo(elRefTotal, refTotal, { duration: 850 });
  }
  // END - updateSummaryCards

  // START - applyFilterAndSort: Filters Under 1 rows by year/search/barangay, sorts, and renders initial batch
  applyFilterAndSort() {
    if (!this.tbodyEl) return;
    const q = this.searchQuery;
    const yearRows = this.getYearScopedRows();

    const filtered = yearRows.filter((row) => {
      if (this.barangayFilter && row.barangay !== this.barangayFilter) return false;
      if (!q) return true;
      return (
        row.barangay.toLowerCase().includes(q) ||
        row.psgc10.toLowerCase().includes(q) ||
        String(row.male).includes(q) ||
        String(row.female).includes(q) ||
        String(row.total).includes(q) ||
        String(row.annual_target ?? row.annual_pop ?? 0).includes(q)
      );
    });

    this.filteredRows = this.sortRows(filtered, this.sortKey, this.sortDir);
    this.renderedCount = 0;
    this.tbodyEl.innerHTML = '';
    if (this.mobileCardsEl) this.mobileCardsEl.innerHTML = '';

    if (this.scrollContainer) {
      this.scrollContainer.scrollTop = 0;
    }
    if (this.mobileScrollEl) {
      this.mobileScrollEl.scrollTop = 0;
    }

    this.updateSortHeaders(this.tableEl, this.sortKey, this.sortDir);

    if (this.filteredRows.length === 0) {
      const emptyMsg = this.activeYear !== 'all' && yearRows.length === 0 && !q
        ? `No Under 1 barangay records available for <strong>${this.escapeHtml(this.activeYear)}</strong>.`
        : 'No matching Under 1 barangay records found.';
      this.tbodyEl.innerHTML = `
        <tr>
          <td colspan="9" class="px-4 py-10 text-center text-slate-400 text-xs font-medium">
            ${emptyMsg}
          </td>
        </tr>
      `;
      if (this.mobileCardsEl) {
        this.mobileCardsEl.innerHTML = `
          <div class="rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 px-4 py-8 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
            ${emptyMsg}
          </div>
        `;
      }
      if (this.isActive) this.updateCountStatus();
      return;
    }

    this.renderNextBatch();
  }
  // END - applyFilterAndSort

  // START - renderNextBatch: Appends next batch of Under 1 rows with striped columns
  renderNextBatch() {
    if (this.renderedCount >= this.filteredRows.length) return;

    const nextSlice = this.filteredRows.slice(this.renderedCount, this.renderedCount + this.batchSize);
    const isInitialBatch = this.renderedCount === 0 && this.isActive;
    const html = nextSlice.map((row) => {
      const rollAttr = (val, decimals = 0) => isInitialBatch ? `data-cho-roll-val="${val}" data-cho-roll-dec="${decimals}"` : '';
      const hasMale = Number(row.male || 0) > 0;
      const hasFemale = Number(row.female || 0) > 0;
      const annualTarget = Number(row.annual_target ?? row.annual_pop ?? 0);
      const hasAnnual = annualTarget > 0;
      const qTarget = Math.round(Number(row.q_target ?? (annualTarget > 0 ? annualTarget / 4 : 0)));
      const hasQTarget = qTarget > 0;
      return `
        <tr class="bg-white dark:bg-slate-900 hover:bg-sky-50/70 dark:hover:bg-slate-800/80 transition-colors cursor-pointer" data-under1-row-index="${row.row_index}">
          <td data-col-key="row_index" class="px-4 py-3 text-center text-xs font-money font-semibold text-slate-400 whitespace-nowrap">${row.row_index}</td>
          <td data-col-key="psgc10" class="px-4 py-3 text-center font-mono text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap bg-slate-50/80 dark:bg-slate-800/40">${this.escapeHtml(row.psgc10)}</td>
          <td data-col-key="barangay" class="px-4 py-3 text-center font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">${this.escapeHtml(row.barangay)}</td>
          <td data-col-key="total_pop" class="px-4 py-3 text-center font-money font-bold ${hasMale ? 'text-slate-800 dark:text-slate-100' : 'text-slate-400'} whitespace-nowrap bg-slate-50/80 dark:bg-slate-800/40" ${hasMale ? rollAttr(row.male) : ''}>${hasMale ? (isInitialBatch ? '0' : row.male.toLocaleString()) : '—'}</td>
          <td data-col-key="household_pop" class="px-4 py-3 text-center font-money ${hasFemale ? 'text-slate-600 dark:text-slate-300' : 'text-slate-400'} whitespace-nowrap" ${hasFemale ? rollAttr(row.female) : ''}>${hasFemale ? (isInitialBatch ? '0' : row.female.toLocaleString()) : '—'}</td>
          <td data-col-key="nip_pop" class="px-4 py-3 text-center font-money font-bold text-sky-700 dark:text-sky-400 whitespace-nowrap bg-slate-50/80 dark:bg-slate-800/40" ${rollAttr(row.total)}>${isInitialBatch ? '0' : row.total.toLocaleString()}</td>
          <td data-col-key="q_target" class="px-4 py-3 text-center font-money font-semibold ${hasQTarget ? 'text-sky-700 dark:text-sky-400' : 'text-slate-400'} whitespace-nowrap" ${hasQTarget ? rollAttr(qTarget, 0) : ''}>${hasQTarget ? (isInitialBatch ? '0' : qTarget.toLocaleString()) : '—'}</td>
          <td data-col-key="nip_target" class="px-4 py-3 text-center font-money font-bold ${hasAnnual ? 'text-cho-blue-900 dark:text-sky-300' : 'text-slate-400'} whitespace-nowrap bg-slate-50/80 dark:bg-slate-800/40" ${hasAnnual ? rollAttr(annualTarget) : ''}>${hasAnnual ? (isInitialBatch ? '0' : annualTarget.toLocaleString()) : '—'}</td>
          <td data-col-key="actions" class="px-4 py-3 text-center whitespace-nowrap bg-slate-50/80 dark:bg-slate-800/40">
            <div class="inline-flex items-center justify-center gap-1.5">
              <button type="button"
                      id="cho-nip-under1-edit-btn-${row.row_index}"
                      data-under1-edit-index="${row.row_index}"
                      title="Edit ${this.escapeHtml(row.barangay)} (Under 1)"
                      aria-label="Edit ${this.escapeHtml(row.barangay)} (Under 1)"
                      class="inline-flex items-center justify-center gap-1 px-2.5 py-1 text-xs font-semibold text-cho-blue-900 dark:text-sky-200 bg-sky-50 dark:bg-sky-950/60 hover:text-white hover:bg-cho-blue-900 rounded-lg transition-colors cursor-pointer">
                <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
                </svg>
                <span>Edit</span>
              </button>
              <button type="button"
                      id="cho-nip-under1-delete-btn-${row.row_index}"
                      data-under1-delete-index="${row.row_index}"
                      title="Archive ${this.escapeHtml(row.barangay)} (Under 1)"
                      aria-label="Archive ${this.escapeHtml(row.barangay)} (Under 1)"
                      class="inline-flex items-center justify-center gap-1 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 hover:text-white hover:bg-amber-600 rounded-lg transition-colors cursor-pointer">
                <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/>
                </svg>
                <span>Archive</span>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    this.tbodyEl.insertAdjacentHTML('beforeend', html);

    if (this.mobileCardsEl) {
      const cardsHtml = nextSlice.map((row) => {
        const hasMale = Number(row.male || 0) > 0;
        const hasFemale = Number(row.female || 0) > 0;
        const annualTarget = Number(row.annual_target ?? row.annual_pop ?? 0);
        const hasAnnual = annualTarget > 0;
        const qTarget = Math.round(Number(row.q_target ?? (annualTarget > 0 ? annualTarget / 4 : 0)));
        const hasQTarget = qTarget > 0;
        const safeBrgy = this.escapeHtml(row.barangay);
        const safePsgc = this.escapeHtml(row.psgc10 || '—');
        return `
          <article data-under1-row-index="${row.row_index}"
                   role="button"
                   tabindex="0"
                   class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-3.5 shadow-[0_2px_10px_rgba(11,42,91,0.04)] active:bg-sky-50/50 dark:active:bg-slate-800/80 transition-colors cursor-pointer cho-pressable">
            <div class="flex items-start justify-between gap-2.5">
              <div class="flex items-start gap-2 min-w-0 flex-1">
                <span class="shrink-0 inline-flex items-center justify-center px-2 py-0.5 rounded-lg bg-sky-100 dark:bg-sky-900/60 text-sky-700 dark:text-sky-300 font-money text-[11px] font-extrabold mt-0.5">#${row.row_index}</span>
                <div class="min-w-0 flex-1">
                  <h3 class="text-[15px] font-extrabold text-[#0b2a5b] dark:text-white leading-snug break-words">${safeBrgy}</h3>
                  <p class="text-[11px] font-mono text-slate-400 dark:text-slate-500 mt-0.5">${safePsgc}</p>
                </div>
              </div>
              <svg class="w-4 h-4 text-slate-400 shrink-0 mt-1" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/>
              </svg>
            </div>
            <div class="grid grid-cols-2 gap-2 mt-2.5">
              <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 px-2.5 py-2 min-w-0">
                <span class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Under 1 Pop</span>
                <span class="block font-money text-base font-black leading-tight mt-0.5 text-sky-700 dark:text-sky-400">${Number(row.total || 0).toLocaleString()}</span>
                <span class="block text-[10.5px] font-medium text-slate-500 dark:text-slate-400 font-money truncate mt-0.5">M ${hasMale ? Number(row.male).toLocaleString() : '—'} &middot; F ${hasFemale ? Number(row.female).toLocaleString() : '—'}</span>
              </div>
              <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 px-2.5 py-2 min-w-0">
                <span class="block text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Annual Target</span>
                <span class="block font-money text-base font-black leading-tight mt-0.5 ${hasAnnual ? 'text-[#0b2a5b] dark:text-sky-300' : 'text-slate-400'}">${hasAnnual ? annualTarget.toLocaleString() : '—'}</span>
                <span class="block text-[10.5px] font-medium text-slate-500 dark:text-slate-400 font-money truncate mt-0.5">Q Target: ${hasQTarget ? qTarget.toLocaleString() : '—'}</span>
              </div>
            </div>
            <div class="mt-2.5 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
              <span class="text-[11px] font-medium text-slate-400 dark:text-slate-500 whitespace-nowrap">Tap for details</span>
              <div class="inline-flex items-center gap-1.5 shrink-0">
                <button type="button"
                        data-under1-edit-index="${row.row_index}"
                        aria-label="Edit ${safeBrgy} (Under 1)"
                        class="inline-flex items-center justify-center gap-1 min-h-[40px] px-3 py-1.5 text-xs font-bold text-cho-blue-900 dark:text-sky-200 bg-sky-50 dark:bg-sky-950/60 hover:bg-cho-blue-900 hover:text-white rounded-xl transition-colors cursor-pointer cho-pressable">
                  <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
                  </svg>
                  <span>Edit</span>
                </button>
                <button type="button"
                        data-under1-delete-index="${row.row_index}"
                        aria-label="Archive ${safeBrgy} (Under 1)"
                        class="inline-flex items-center justify-center gap-1 min-h-[40px] px-3 py-1.5 text-xs font-bold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-600 hover:text-white rounded-xl transition-colors cursor-pointer cho-pressable">
                  <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/>
                  </svg>
                  <span>Archive</span>
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');
      this.mobileCardsEl.insertAdjacentHTML('beforeend', cardsHtml);
    }
    if (isInitialBatch) {
      this.tbodyEl.querySelectorAll('[data-cho-roll-val]').forEach((cell) => {
        const val = Number(cell.dataset.choRollVal || 0);
        cell.removeAttribute('data-cho-roll-val');
        cell.removeAttribute('data-cho-roll-dec');
        AppAnimations.counter.rollTo(cell, val, { duration: 600, decimals: 0 });
      });
    }
    this.renderedCount += nextSlice.length;
    Tables.marawiPopulation?.applyColumnVisibility?.();
    if (this.isActive) this.updateCountStatus();
  }
  // END - renderNextBatch

  // START - updateCountStatus: Updates footer showing visible vs total Under 1 records
  updateCountStatus() {
    const statusEl = document.getElementById('cho-nip-pop-count-status');
    if (!statusEl) return;
    const yearTotal = this.getYearScopedRows().length;
    const scopeSuffix = this.activeYear === 'all'
      ? `${this.rows.length} total`
      : `${yearTotal} total for ${this.activeYear}`;
    statusEl.textContent = `Showing ${this.renderedCount} of ${this.filteredRows.length} Under 1 records (${scopeSuffix})`;
    Tables.marawiPopulation?.updateMobileFilterDoneCount?.();
  }
  // END - updateCountStatus
}
// END - MarawiUnderOnePopulationTable

// =============================================================================
// SUBCHILD CLASS: PopulationUrlSync
// Persists active age group (?age=under_1) and search query (?search=...) in URL parameters
// =============================================================================
// START - PopulationUrlSync
export class PopulationUrlSync {
  // START - init: Restores URL ?search= and ?age= parameters on page load and binds search URL sync
  init() {
    const searchInput = document.getElementById('cho-nip-pop-search');
    const searchClear = document.getElementById('cho-nip-pop-search-clear');
    const badgeBtn = document.getElementById('cho-nip-pop-age-badge');
    if (!searchInput && !badgeBtn) return;

    const params = new URLSearchParams(window.location.search);
    const initialSearch = params.get('search')?.trim() || '';
    const initialAge = params.get('age')?.trim().toLowerCase() || '';

    if (initialSearch && searchInput) {
      searchInput.value = initialSearch;
      searchClear?.classList.remove('hidden');
      const normalized = initialSearch.toLowerCase();
      Tables.marawiPopulation.searchQuery = normalized;
      Tables.marawiUnderOnePopulation.searchQuery = normalized;
      Tables.marawiPopulation.applyFilterAndSort();
      Tables.marawiUnderOnePopulation.applyFilterAndSort();
    }

    if (initialAge === 'under_1' && badgeBtn && !Tables.marawiUnderOnePopulation.isActive) {
      badgeBtn.click();
    }

    searchInput?.addEventListener('input', () => {
      this.sync({ search: searchInput.value.trim() });
    });

    searchClear?.addEventListener('click', () => {
      this.sync({ search: '' });
    });
  }
  // END - init

  // START - sync: Updates URL query parameters (?age & ?search) via history.replaceState without reloading
  sync({ age, search } = {}) {
    const url = new URL(window.location.href);

    if (typeof age === 'string') {
      if (age === 'under_1') {
        url.searchParams.set('age', 'under_1');
      } else {
        url.searchParams.delete('age');
      }
    }

    if (typeof search === 'string') {
      if (search.trim()) {
        url.searchParams.set('search', search.trim());
      } else {
        url.searchParams.delete('search');
      }
    }

    window.history.replaceState(null, '', url.toString());
  }
  // END - sync
}
// END - PopulationUrlSync

// =============================================================================
// ORCHESTRATOR CLASS: TablesManager
// Boots all table subchild instances on DOM ready
// =============================================================================
// START - TablesManager
class TablesManager {
  constructor() {
    this.marawiPopulation = new MarawiPopulationTable();
    this.marawiUnderOnePopulation = new MarawiUnderOnePopulationTable();
    this.populationUrlSync = new PopulationUrlSync();
  }

  // START - init: Initializes active page tables
  init() {
    this.marawiPopulation.init();
    this.marawiUnderOnePopulation.init();
    this.populationUrlSync.init();
  }
  // END - init
}
// END - TablesManager

export const Tables = new TablesManager();

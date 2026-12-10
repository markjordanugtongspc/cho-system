/**
 * CHO MARAWI PORTAL - NIP POPULATION REPLACE & DIFF MODULE
 * Parses .csv or .xlsx population files using the fastest available engine
 * (native CSV vs ExcelJS), double-checks updated vs unchanged rows, and
 * overwrites Storage.nipPopulationCache + MarawiPopulationTable on confirmation.
 *
 * Architecture: Object-Oriented (OOP) with strict START/END comments.
 */

import { Storage } from './storage.js';
import { Notifications } from './notifications.js';

// =============================================================================
// SUBCHILD CLASS: NipPopulationReplacer
// Handles fastest-engine parsing, row filtering, diff double-check, and overwrite
// =============================================================================
export class NipPopulationReplacer {
  // START - constructor
  constructor() {
    this.drawerId = 'drawer-nip-generate';
    this.fileInputId = 'nip-pop-replace-file';
    this.yearInputId = 'nip-pop-replace-year';
    this.previewId = 'nip-pop-replace-preview';
    this.confirmId = 'nip-pop-replace-confirm';
    this.submitBtnId = 'nip-btn-submit-generate';
    this.feedbackId = 'nip-generate-feedback';
    this.pendingData = null;
  }
  // END - constructor

  // START - init: Binds file selection, confirmation checkbox, and overwrite submit
  init() {
    const fileInput = document.getElementById(this.fileInputId);
    const confirmChk = document.getElementById(this.confirmId);
    const form = document.getElementById('nip-drawer-generate-form');
    if (!fileInput || !form || form.dataset.replaceBound === '1') return;

    form.dataset.replaceBound = '1';
    fileInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) {
        this.resetPreview();
        return;
      }
      await this.handleFilePicked(file);
    });

    confirmChk?.addEventListener('change', () => this.syncSubmitButton());

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.applyOverwrite();
    });

    this.syncSubmitButton();
  }
  // END - init

  // START - resetPreview: Clears parsed preview and disables overwrite button
  resetPreview() {
    this.pendingData = null;
    const preview = document.getElementById(this.previewId);
    const confirmChk = document.getElementById(this.confirmId);
    if (preview) preview.classList.add('hidden');
    if (confirmChk) confirmChk.checked = false;
    this.syncSubmitButton();
  }
  // END - resetPreview

  // START - syncSubmitButton: Enables overwrite button only when parsed data is confirmed
  syncSubmitButton() {
    const btn = document.getElementById(this.submitBtnId);
    const confirmChk = document.getElementById(this.confirmId);
    if (!btn) return;
    btn.disabled = !(this.pendingData && confirmChk?.checked);
  }
  // END - syncSubmitButton

  // START - handleFilePicked: Parses file with fastest engine and runs double-check diff
  async handleFilePicked(file) {
    const feedback = document.getElementById(this.feedbackId);
    if (feedback) feedback.classList.add('hidden');

    try {
      const { rows: rawRows, engine, elapsedMs } = await this.parseFastest(file);
      const { rows, skippedCount, cityTotal } = this.normalizeAndFilterRows(rawRows);
      if (rows.length === 0) {
        throw new Error('No valid barangay rows with population inputs were found in this file.');
      }

      const diff = this.compareWithCurrent(rows);
      this.pendingData = {
        fileName: file.name,
        engine,
        elapsedMs,
        rows,
        skippedCount,
        cityTotal,
        diff
      };

      this.renderDoubleCheckPreview(this.pendingData);
    } catch (err) {
      this.resetPreview();
      if (feedback) {
        feedback.classList.remove('hidden');
        feedback.className = 'p-3 rounded-xl text-xs bg-rose-50 text-rose-800 border border-rose-200';
        feedback.textContent = err.message || 'Failed to parse population file.';
      }
      Notifications.error?.(err.message || 'Failed to parse population file.');
    }
  }
  // END - handleFilePicked

  // START - parseFastest: Races native fast CSV parser vs ExcelJS and picks whichever finishes first
  async parseFastest(file) {
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const t0 = performance.now();

    if (ext === 'xlsx' || ext === 'xlsm' || ext === 'xls') {
      const rows = await this.parseXlsxWithExcelJs(file);
      return { rows, engine: 'ExcelJS (.xlsx)', elapsedMs: Math.round(performance.now() - t0) };
    }

    const csvText = await file.text();
    const fastNativePromise = Promise.resolve().then(() => ({
      rows: this.parseCsvFast(csvText),
      engine: 'Fast CSV Engine'
    }));

    const excelJsPromise = this.parseCsvWithExcelJs(csvText).then((rows) => ({
      rows,
      engine: 'ExcelJS CSV'
    }));

    const winner = await Promise.race([fastNativePromise, excelJsPromise]);
    return {
      rows: winner.rows,
      engine: winner.engine,
      elapsedMs: Math.max(1, Math.round(performance.now() - t0))
    };
  }
  // END - parseFastest

  // START - parseCsvFast: Zero-overhead RFC-4180 CSV parser
  parseCsvFast(csvText) {
    const lines = csvText.split(/\r?\n/).filter((l) => l.trim() !== '');
    if (lines.length < 2) return [];

    const parseLine = (line) => {
      const cells = [];
      let cur = '';
      let inQuotes = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"' && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = !inQuotes;
        } else if (ch === ',' && !inQuotes) {
          cells.push(cur.trim());
          cur = '';
        } else {
          cur += ch;
        }
      }
      cells.push(cur.trim());
      return cells;
    };

    const headers = parseLine(lines[0]).map((h) => h.toLowerCase());
    return lines.slice(1).map((line) => {
      const vals = parseLine(line);
      const obj = {};
      headers.forEach((h, i) => {
        if (h) obj[h] = vals[i] ?? '';
      });
      return obj;
    });
  }
  // END - parseCsvFast

  // START - parseCsvWithExcelJs: Parses CSV via ExcelJS as backup/racer
  async parseCsvWithExcelJs(csvText) {
    const mod = await import('exceljs');
    const ExcelJS = mod.default || mod;
    const workbook = new ExcelJS.Workbook();
    if (!workbook.csv || typeof ReadableStream === 'undefined') {
      return this.parseCsvFast(csvText);
    }
    try {
      const stream = new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode(csvText));
          controller.close();
        }
      });
      const ws = await workbook.csv.read(stream);
      return this.extractWorksheetRows(ws);
    } catch {
      return this.parseCsvFast(csvText);
    }
  }
  // END - parseCsvWithExcelJs

  // START - parseXlsxWithExcelJs: Parses .xlsx workbook via ExcelJS
  async parseXlsxWithExcelJs(file) {
    const mod = await import('exceljs');
    const ExcelJS = mod.default || mod;
    const workbook = new ExcelJS.Workbook();
    const buf = await file.arrayBuffer();
    await workbook.xlsx.load(buf);
    const ws = workbook.worksheets[0];
    if (!ws) throw new Error('No worksheet found inside the Excel file.');
    return this.extractWorksheetRows(ws);
  }
  // END - parseXlsxWithExcelJs

  // START - extractWorksheetRows: Converts an ExcelJS worksheet into keyed row objects
  extractWorksheetRows(ws) {
    if (!ws || ws.rowCount < 2) return [];
    const headers = [];
    ws.getRow(1).eachCell((cell, col) => {
      headers[col] = String(cell.value ?? '').trim().toLowerCase();
    });

    const out = [];
    for (let r = 2; r <= ws.rowCount; r++) {
      const obj = {};
      let nonEmpty = false;
      ws.getRow(r).eachCell((cell, col) => {
        const key = headers[col];
        if (!key) return;
        const val = typeof cell.value === 'object' && cell.value !== null
          ? (cell.value.result ?? cell.value.text ?? '')
          : (cell.value ?? '');
        obj[key] = val;
        if (String(val).trim() !== '') nonEmpty = true;
      });
      if (nonEmpty) out.push(obj);
    }
    return out;
  }
  // END - extractWorksheetRows

  // START - normalizeAndFilterRows: Maps PSGC_10_Code, Area_Name, All_Ages_Total and skips empty/City rows
  normalizeAndFilterRows(rawRows) {
    const rows = [];
    let skippedCount = 0;
    let cityTotal = 0;

    const getField = (obj, candidates) => {
      for (const c of candidates) {
        const exact = obj[c];
        if (exact !== undefined && String(exact).trim() !== '') return String(exact).trim();
        const fuzzyKey = Object.keys(obj).find((k) => k.includes(c));
        if (fuzzyKey && String(obj[fuzzyKey] ?? '').trim() !== '') {
          return String(obj[fuzzyKey]).trim();
        }
      }
      return '';
    };

    const toNum = (val) => {
      const n = Number(String(val ?? '').replace(/,/g, '').trim());
      return Number.isFinite(n) ? Math.max(0, Math.round(n)) : null;
    };

    for (const raw of rawRows) {
      const geoLevel = getField(raw, ['geographic_level', 'level', 'geo']).toLowerCase();
      const psgc10 = getField(raw, ['psgc_10_code', 'psgc10', 'psgc']);
      const barangay = getField(raw, ['area_name', 'barangay', 'locality', 'brgy']);
      const totalPopRaw = getField(raw, ['all_ages_total', 'total_pop', 'total pop', 'population']);
      const totalPop = toNum(totalPopRaw);

      if (geoLevel === 'city' || psgc10 === '1903617000' || barangay.toLowerCase().startsWith('city of marawi')) {
        if (totalPop !== null) cityTotal = totalPop;
        skippedCount++;
        continue;
      }

      // Skip rows with no barangay name or no population input
      if (!barangay || totalPop === null) {
        skippedCount++;
        continue;
      }

      const targetRow = toNum(getField(raw, ['target_row', 'excel_row'])) || (rows.length + 5);
      const hhPop = toNum(getField(raw, ['household_pop', 'household pop', 'hh_pop']));
      const hhCount = toNum(getField(raw, ['households', 'number of households', 'hh']));
      const nipPop = toNum(getField(raw, ['nip_pop', 'nip 73-brgy', 'nip pop']));
      const nipTargetRaw = getField(raw, ['nip_target', 'nip target']);
      const nipTarget = nipTargetRaw !== '' && Number.isFinite(Number(nipTargetRaw.replace(/,/g, '')))
        ? Number(nipTargetRaw.replace(/,/g, ''))
        : null;

      rows.push({
        row_index: rows.length + 1,
        excel_row: targetRow,
        nip_row: null,
        psgc10: psgc10 || '-',
        barangay,
        total_pop: totalPop,
        household_pop: hhPop,
        households: hhCount,
        nip_pop: nipPop,
        nip_target: nipTarget
      });
    }

    if (cityTotal <= 0) {
      cityTotal = rows.reduce((sum, r) => sum + r.total_pop, 0);
    }

    return { rows, skippedCount, cityTotal };
  }
  // END - normalizeAndFilterRows

  // START - compareWithCurrent: Double-checks updated vs unchanged vs new rows against current table
  compareWithCurrent(newRows) {
    const currentRows = Storage.nipPopulationCache?.get?.()?.rows || [];
    const byKey = new Map();
    currentRows.forEach((r) => {
      const key = (r.psgc10 && r.psgc10 !== '-') ? r.psgc10 : r.barangay.toLowerCase();
      byKey.set(key, r);
    });

    let updated = 0;
    let unchanged = 0;
    let added = 0;
    const seen = new Set();

    newRows.forEach((nr) => {
      const key = (nr.psgc10 && nr.psgc10 !== '-') ? nr.psgc10 : nr.barangay.toLowerCase();
      seen.add(key);
      const old = byKey.get(key);
      if (!old) {
        added++;
      } else if (Number(old.total_pop) !== Number(nr.total_pop) || old.barangay !== nr.barangay) {
        updated++;
      } else {
        unchanged++;
      }
    });

    let removed = 0;
    byKey.forEach((_, key) => {
      if (!seen.has(key)) removed++;
    });

    return { updated, unchanged, added, removed, currentTotal: currentRows.length };
  }
  // END - compareWithCurrent

  // START - renderDoubleCheckPreview: Displays diff summary and confirmation checkbox
  renderDoubleCheckPreview(data) {
    const preview = document.getElementById(this.previewId);
    const confirmChk = document.getElementById(this.confirmId);
    if (!preview) return;

    const { fileName, engine, elapsedMs, rows, skippedCount, diff } = data;
    preview.classList.remove('hidden');
    preview.innerHTML = `
      <div class="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5 text-xs">
        <div class="flex items-center justify-between gap-2">
          <span class="font-bold text-slate-900 truncate">${fileName}</span>
          <span class="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold text-[10px] shrink-0">${engine} (${elapsedMs}ms)</span>
        </div>
        <div class="grid grid-cols-2 gap-2 pt-1">
          <div class="p-2 bg-white border border-slate-200 rounded-lg">
            <div class="text-[10px] font-bold uppercase text-slate-400">Valid Barangays</div>
            <div class="text-sm font-black text-cho-blue-900">${rows.length} <span class="text-[11px] font-medium text-slate-400">(${skippedCount} skipped)</span></div>
          </div>
          <div class="p-2 bg-white border border-slate-200 rounded-lg">
            <div class="text-[10px] font-bold uppercase text-slate-400">Double-Check Diff</div>
            <div class="text-xs font-bold text-slate-800">
              <span class="text-amber-700">${diff.updated} updated</span> &bull;
              <span class="text-emerald-700">${diff.added} new</span> &bull;
              <span class="text-slate-500">${diff.unchanged} same</span>
            </div>
          </div>
        </div>
        <label class="flex items-start gap-2 pt-1 cursor-pointer select-none">
          <input type="checkbox" id="${this.confirmId}" class="mt-0.5 rounded text-cho-blue-900 focus:ring-cho-blue-600" />
          <span class="text-[11px] text-slate-700 font-medium leading-snug">
            I have double-checked the diff summary and agree to overwrite the entire <strong>Marawi Population</strong> table (${diff.currentTotal} &rarr; ${rows.length} rows).
          </span>
        </label>
      </div>
    `;

    document.getElementById(this.confirmId)?.addEventListener('change', () => this.syncSubmitButton());
    this.syncSubmitButton();
  }
  // END - renderDoubleCheckPreview

  // START - mergePreservedColumns: Keeps existing Household Pop, Households, NIP Pop & Target when not in file
  mergePreservedColumns(newRows) {
    const currentCache = Storage.nipPopulationCache?.get?.() || {};
    const currentRows = Array.isArray(currentCache.rows) ? currentCache.rows : [];
    const byKey = new Map();
    currentRows.forEach((r) => {
      if (r.psgc10 && r.psgc10 !== '-') byKey.set(r.psgc10, r);
      if (r.barangay) byKey.set(r.barangay.toLowerCase().trim(), r);
    });

    const mergedRows = newRows.map((nr) => {
      const existing = byKey.get(nr.psgc10) || byKey.get(nr.barangay.toLowerCase().trim());
      return {
        ...nr,
        nip_row: existing?.nip_row ?? nr.nip_row,
        household_pop: nr.household_pop !== null ? nr.household_pop : (existing?.household_pop ?? 0),
        households: nr.households !== null ? nr.households : (existing?.households ?? 0),
        nip_pop: nr.nip_pop !== null ? nr.nip_pop : (existing?.nip_pop ?? 0),
        nip_target: nr.nip_target !== null ? nr.nip_target : (existing?.nip_target ?? 0)
      };
    });

    const hasFileHhPop = newRows.some((r) => r.household_pop !== null);
    const hasFileHh = newRows.some((r) => r.households !== null);

    return {
      rows: mergedRows,
      householdPop: hasFileHhPop
        ? mergedRows.reduce((s, r) => s + r.household_pop, 0)
        : (currentCache.citySummary?.householdPop ?? 0),
      households: hasFileHh
        ? mergedRows.reduce((s, r) => s + r.households, 0)
        : (currentCache.citySummary?.households ?? 0)
    };
  }
  // END - mergePreservedColumns

  // START - applyOverwrite: Replaces Storage.nipPopulationCache and refreshes MarawiPopulationTable
  applyOverwrite() {
    if (!this.pendingData) return;
    const confirmChk = document.getElementById(this.confirmId);
    if (!confirmChk?.checked) return;

    const year = document.getElementById(this.yearInputId)?.value || String(new Date().getFullYear());
    const merged = this.mergePreservedColumns(this.pendingData.rows);
    const payload = {
      source_file: this.pendingData.fileName,
      sheet_name: `MARAWI POP ${year}`,
      year,
      citySummary: {
        totalPop: this.pendingData.cityTotal,
        householdPop: merged.householdPop,
        households: merged.households
      },
      rows: merged.rows
    };

    Storage.nipPopulationCache?.save?.(payload);
    if (document.getElementById('cho-nip-pop-tbody')) {
      window.CHO?.Tables?.marawiPopulation?.loadFromStorage?.();
    }

    const feedback = document.getElementById(this.feedbackId);
    if (feedback) {
      feedback.classList.remove('hidden');
      feedback.className = 'p-3 rounded-xl text-xs bg-emerald-50 text-emerald-800 border border-emerald-200';
      feedback.textContent = `Replaced Marawi Population table with ${this.pendingData.rows.length} barangays from "${this.pendingData.fileName}" (${year}).`;
    }

    Notifications.success?.(`Updated Marawi Population (${this.pendingData.rows.length} barangays).`);
    this.resetPreview();
    const fileInput = document.getElementById(this.fileInputId);
    if (fileInput) fileInput.value = '';
    window.CHO?.Drawers?.generate?.hide?.();
  }
  // END - applyOverwrite
}

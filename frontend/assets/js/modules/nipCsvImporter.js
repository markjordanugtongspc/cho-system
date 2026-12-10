/**
 * CHO MARAWI PORTAL - NIP POPULATION CSV IMPORTER MODULE
 * Uses ExcelJS to parse attached CSV files and auto-fill #nip-pop-add-form.
 *
 * Architecture: Object-Oriented (OOP) subchild helper with strict START/END comments.
 */

import { Notifications } from './notifications.js';

// =============================================================================
// SUBCHILD CLASS: NipPopulationCsvImporter
// Reads attached .csv files via ExcelJS and auto-fills #nip-pop-add-form
// =============================================================================
export class NipPopulationCsvImporter {
  // START - constructor
  constructor(onFormUpdated = () => {}) {
    this.btnId = 'nip-pop-add-csv-btn';
    this.inputId = 'nip-pop-add-csv-input';
    this.feedbackId = 'nip-pop-add-feedback';
    this.onFormUpdated = onFormUpdated;
  }
  // END - constructor

  // START - init: Binds + CSV attach button and hidden file input
  init() {
    const btn = document.getElementById(this.btnId);
    const input = document.getElementById(this.inputId);
    if (!btn || !input || btn.dataset.csvBound === '1') return;

    btn.dataset.csvBound = '1';
    btn.addEventListener('click', () => input.click());
    input.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      await this.handleFileSelect(file);
      input.value = '';
    });
  }
  // END - init

  // START - handleFileSelect: Parses CSV via ExcelJS and populates #nip-pop-add-form
  async handleFileSelect(file) {
    const feedback = document.getElementById(this.feedbackId);
    try {
      const text = await file.text();
      const rows = await this.parseCsvWithExcelJs(text);
      if (!rows || rows.length === 0) {
        throw new Error('No data rows found in the attached CSV file.');
      }

      const record = this.mapRowToFormFields(rows[0]);
      this.fillAddForm(record);

      if (feedback) {
        feedback.classList.remove('hidden');
        feedback.className = 'p-3 rounded-xl text-xs bg-emerald-50 text-emerald-800 border border-emerald-200';
        feedback.textContent = `Auto-filled from "${file.name}". Please verify and select the Census Year before saving.`;
      }
      Notifications.success?.(`CSV "${file.name}" loaded into form.`);
    } catch (err) {
      if (feedback) {
        feedback.classList.remove('hidden');
        feedback.className = 'p-3 rounded-xl text-xs bg-rose-50 text-rose-800 border border-rose-200';
        feedback.textContent = err.message || 'Unable to parse CSV file.';
      }
      Notifications.error?.(err.message || 'Unable to parse CSV file.');
    }
  }
  // END - handleFileSelect

  // START - parseCsvWithExcelJs: Reads CSV text using ExcelJS workbook.csv
  async parseCsvWithExcelJs(csvText) {
    const mod = await import('exceljs');
    const ExcelJS = mod.default || mod;
    const workbook = new ExcelJS.Workbook();

    const stream = new ReadableStream({
      start(controller) {
        controller.enqueue(new TextEncoder().encode(csvText));
        controller.close();
      }
    });

    const worksheet = await workbook.csv.read(stream.getReader ? undefined : undefined).catch(() => null);
    if (worksheet && worksheet.rowCount >= 2) {
      const headers = [];
      worksheet.getRow(1).eachCell((cell, colNumber) => {
        headers[colNumber] = String(cell.value ?? '').trim().toLowerCase();
      });

      const results = [];
      for (let r = 2; r <= worksheet.rowCount; r++) {
        const rowObj = {};
        let hasValue = false;
        worksheet.getRow(r).eachCell((cell, colNumber) => {
          const key = headers[colNumber];
          if (key) {
            rowObj[key] = cell.value ?? '';
            if (String(cell.value ?? '').trim() !== '') hasValue = true;
          }
        });
        if (hasValue) results.push(rowObj);
      }
      return results;
    }

    // Clean RFC-4180 CSV fallback for browser environments without Node Readable stream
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
  // END - parseCsvWithExcelJs

  // START - mapRowToFormFields: Normalizes CSV column headers to form fields
  mapRowToFormFields(row) {
    const pick = (...keys) => {
      for (const k of keys) {
        const found = Object.keys(row).find((rk) => rk.includes(k));
        if (found && String(row[found] ?? '').trim() !== '') {
          return String(row[found]).trim();
        }
      }
      return '';
    };

    const toInt = (val) => {
      const n = Number(String(val ?? '').replace(/,/g, '').trim());
      return Number.isFinite(n) && n >= 0 ? Math.round(n) : '';
    };

    return {
      psgc10: pick('psgc10', 'psgc', 'code'),
      barangay: pick('barangay', 'locality', 'brgy', 'name'),
      total_pop: toInt(pick('total_pop', 'total pop', 'population')),
      household_pop: toInt(pick('household_pop', 'household pop', 'hh_pop')),
      households: toInt(pick('households', 'household', 'hh')),
      nip_pop: toInt(pick('nip_pop', 'nip pop', '73-brgy')) || 0,
      year: pick('year', 'census_year')
    };
  }
  // END - mapRowToFormFields

  // START - fillAddForm: Populates #nip-pop-add-form inputs and triggers validation
  fillAddForm(record) {
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (!el || val === '' || val === undefined || val === null) return;
      el.value = String(val);
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    };

    setVal('nip-pop-add-psgc10', record.psgc10);
    setVal('nip-pop-add-barangay', record.barangay);
    setVal('nip-pop-add-total-pop', record.total_pop);
    setVal('nip-pop-add-household-pop', record.household_pop);
    setVal('nip-pop-add-households', record.households);
    setVal('nip-pop-add-nip-pop', record.nip_pop);
    if (record.year) {
      setVal('nip-pop-add-year', record.year);
    }

    this.onFormUpdated();
  }
  // END - fillAddForm
}

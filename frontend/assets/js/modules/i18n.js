/**
 * CHO MARAWI PORTAL - INTERNATIONALIZATION (i18next) MODULE
 * Lightweight ES-module wrapper around i18next using editable JSON locale files.
 * Supported: English (en, default), Maranao (mrw), Filipino (fil), Cebuano (ceb).
 *
 * Architecture: OOP Subchild Pattern with explicit START / END comments.
 */

import i18next from 'i18next';
import en from '../../locales/en.json';
import mrw from '../../locales/mrw.json';
import fil from '../../locales/fil.json';
import ceb from '../../locales/ceb.json';

// Temporary master toggle: set to `true` (default) to enable i18n, or `false` to disable completely.
export const I18N_ENABLED = true;

const STORAGE_KEY = 'cho_app_lang';
const TOAST_COLLAPSED_KEY = 'cho_lang_toast_collapsed';

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN', enabled: true },
  { code: 'mrw', label: 'Maranao', short: 'MRW', enabled: true },
  { code: 'fil', label: 'Filipino', short: 'FIL', enabled: true },
  { code: 'ceb', label: 'Cebuano', short: 'CEB', enabled: true }
];

// =============================================================================
// SUBCHILD CLASS 1: I18nEngine
// Initializes i18next with local JSON bundles and updates data-i18n DOM nodes
// =============================================================================
// START - I18nEngine
export class I18nEngine {
  constructor() {
    this.initialized = false;
  }

  // START - resolveInitialLanguage: Reads saved language from localStorage, falling back to 'en' if missing or disabled
  resolveInitialLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const match = SUPPORTED_LANGUAGES.find((l) => l.code === saved && l.enabled);
      return match ? match.code : 'en';
    } catch {
      return 'en';
    }
  }
  // END - resolveInitialLanguage

  // START - init: Initializes i18next synchronously with bundled JSON locale resources
  init() {
    if (this.initialized) return;
    const lng = this.resolveInitialLanguage();

    i18next.init({
      lng,
      fallbackLng: 'en',
      interpolation: { escapeValue: false },
      resources: {
        en: { translation: en },
        mrw: { translation: mrw },
        fil: { translation: fil },
        ceb: { translation: ceb }
      }
    });

    this.initialized = true;
    document.documentElement.setAttribute('lang', lng);
    this.applyTranslations();
  }
  // END - init

  // START - t: Translates a key using i18next
  t(key, options = {}) {
    return i18next.t(key, options);
  }
  // END - t

  // START - getLanguage: Returns the active language code
  getLanguage() {
    return i18next.language || 'en';
  }
  // END - getLanguage

  // START - setLanguage: Switches to an enabled language, persists preference, and refreshes DOM labels
  setLanguage(code) {
    const langMeta = SUPPORTED_LANGUAGES.find((l) => l.code === code);
    if (!langMeta || !langMeta.enabled) return false;

    i18next.changeLanguage(code);
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {}

    document.documentElement.setAttribute('lang', code);
    this.applyTranslations();
    window.dispatchEvent(new CustomEvent('cho:language-changed', { detail: { language: code } }));
    return true;
  }
  // END - setLanguage

  // START - applyTranslations: Applies translations to all [data-i18n*] elements inside root
  applyTranslations(root = document) {
    if (!root) return;

    root.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      const val = i18next.t(key);
      if (val && val !== key) {
        el.textContent = val;
      }
    });

    root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (!key) return;
      const val = i18next.t(key);
      if (val && val !== key) {
        el.setAttribute('placeholder', val);
      }
    });

    root.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (!key) return;
      const val = i18next.t(key);
      if (val && val !== key) {
        el.setAttribute('title', val);
      }
    });

    root.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria-label');
      if (!key) return;
      const val = i18next.t(key);
      if (val && val !== key) {
        el.setAttribute('aria-label', val);
      }
    });
  }
  // END - applyTranslations
}
// END - I18nEngine

// =============================================================================
// SUBCHILD CLASS 2: I18nTextFitter
// Automatically scales down font-size on translated single-line / nowrap labels
// when longer translations overflow their container (resets cleanly for shorter text)
// =============================================================================
// START - I18nTextFitter
export class I18nTextFitter {
  constructor() {
    this.resizeTimer = null;
    this.minScale = 0.62;
    this.minPx = 11;
  }

  // START - init: Attaches debounced resize listener to re-fit visible translated elements
  init() {
    window.addEventListener('resize', () => {
      clearTimeout(this.resizeTimer);
      this.resizeTimer = setTimeout(() => this.fitAll(), 120);
    });
  }
  // END - init

  // START - fitElement: Restores base font size then compacts text if longer translation overflows horizontally or vertically
  fitElement(el) {
    if (!el || el.offsetParent === null) return;

    // Reset previously applied override so shorter languages return to exact design size
    el.style.fontSize = '';

    const computed = window.getComputedStyle(el);
    const isSingleLine = computed.whiteSpace === 'nowrap'
      || el.hasAttribute('data-i18n-fit')
      || el.classList.contains('truncate');
    const isHeadingOrBtn = el.matches('h1, h2, h3, button span, a span');
    if (!isSingleLine && !isHeadingOrBtn) return;

    const basePx = parseFloat(computed.fontSize) || 16;
    const minAllowedPx = Math.max(this.minPx, Math.floor(basePx * this.minScale));

    // Step down if horizontal overflow occurs
    const availableWidth = el.clientWidth;
    if (availableWidth > 0 && el.scrollWidth > availableWidth + 1) {
      let currentPx = basePx;
      while (currentPx > minAllowedPx && el.scrollWidth > availableWidth + 1) {
        currentPx -= 1;
        el.style.fontSize = `${currentPx}px`;
      }
      return;
    }

    // For parent flex rows (e.g. hero banner heading next to action button), prevent crowding
    const parent = el.parentElement;
    if (isSingleLine && parent && parent.scrollWidth > parent.clientWidth + 1) {
      let currentPx = basePx;
      while (currentPx > minAllowedPx && parent.scrollWidth > parent.clientWidth + 1) {
        currentPx -= 1;
        el.style.fontSize = `${currentPx}px`;
      }
    }
  }
  // END - fitElement

  // START - fitAll: Scans and auto-fits all translated elements inside root
  fitAll(root = document) {
    if (!root) return;
    requestAnimationFrame(() => {
      root.querySelectorAll('[data-i18n], [data-i18n-fit]').forEach((el) => {
        this.fitElement(el);
      });
    });
  }
  // END - fitAll
}
// END - I18nTextFitter

// =============================================================================
// SUBCHILD CLASS 3: LanguageToastSwitcher
// Temporary floating bottom-right toast for switching between all 4 languages
// =============================================================================
// START - LanguageToastSwitcher
export class LanguageToastSwitcher {
  constructor(engine) {
    this.engine = engine;
    this.containerId = 'cho-lang-toast-switcher';
    this.isCollapsed = true;
  }

  // START - init: Mounts the floating language switcher toast if sidebar is present (authenticated pages)
  init() {
    if (!document.getElementById('logo-sidebar')) return;
    if (document.getElementById(this.containerId)) return;

    try {
      const saved = localStorage.getItem(TOAST_COLLAPSED_KEY);
      this.isCollapsed = saved === null ? true : saved === '1';
    } catch {
      this.isCollapsed = true;
    }

    const wrap = document.createElement('div');
    wrap.id = this.containerId;
    wrap.className = 'fixed bottom-[calc(4.9rem+env(safe-area-inset-bottom,0px))] inset-x-3 sm:inset-x-auto sm:bottom-4 sm:right-4 z-[34] print:hidden';
    document.body.appendChild(wrap);
    this.wrapEl = wrap;

    this.mobileTriggerEl = document.getElementById('cho-mobile-lang-btn');
    this.mobileCodeEl = document.getElementById('cho-mobile-lang-code');
    if (this.mobileTriggerEl) {
      this.mobileTriggerEl.addEventListener('click', (e) => {
        e.stopPropagation();
        this.setCollapsed(!this.isCollapsed);
      });
    }

    document.addEventListener('click', (e) => {
      if (this.isCollapsed || window.innerWidth >= 640) return;
      if (!this.wrapEl?.contains(e.target) && !this.mobileTriggerEl?.contains(e.target)) {
        this.setCollapsed(true);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !this.isCollapsed && window.innerWidth < 640) {
        this.setCollapsed(true);
      }
    });

    this.render();
    window.addEventListener('cho:language-changed', () => this.render());
  }
  // END - init

  // START - setCollapsed: Persists collapsed state and re-renders toast or compact pill
  setCollapsed(collapsed) {
    this.isCollapsed = Boolean(collapsed);
    try {
      localStorage.setItem(TOAST_COLLAPSED_KEY, this.isCollapsed ? '1' : '0');
    } catch {}
    this.render();
  }
  // END - setCollapsed

  // START - render: Renders either the compact desktop pill (hidden on mobile; docked in header) or expanded switcher
  render() {
    if (!this.wrapEl) return;
    const activeCode = this.engine.getLanguage();
    const activeMeta = SUPPORTED_LANGUAGES.find((l) => l.code === activeCode) || SUPPORTED_LANGUAGES[0];

    if (this.mobileCodeEl) {
      this.mobileCodeEl.textContent = activeMeta.short;
    }
    if (this.mobileTriggerEl) {
      this.mobileTriggerEl.setAttribute('aria-expanded', String(!this.isCollapsed));
    }

    if (this.isCollapsed) {
      this.wrapEl.className = 'hidden sm:block fixed sm:bottom-4 sm:right-4 z-[34] print:hidden';
      this.wrapEl.innerHTML = `
        <button type="button"
                id="cho-lang-toast-open"
                aria-label="Open language switcher"
                class="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-[#0c2854] dark:text-sky-200 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/90 dark:border-slate-700 rounded-full shadow-lg hover:bg-cho-blue-50 dark:hover:bg-slate-800 hover:border-cho-blue-300 transition-colors duration-150 cursor-pointer cho-pressable">
          <svg class="w-4 h-4 text-[#0c2854] dark:text-sky-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m-8.4 6h16.8M3.6 15h16.8"/>
          </svg>
          <span>${activeMeta.short}</span>
        </button>
      `;
      this.wrapEl.querySelector('#cho-lang-toast-open')?.addEventListener('click', () => this.setCollapsed(false));
      return;
    }

    this.wrapEl.className = 'fixed top-[calc(4.5rem+env(safe-area-inset-top,0px))] inset-x-3 sm:top-auto sm:bottom-4 sm:inset-x-auto sm:right-4 z-[34] print:hidden';

    const soonLabel = this.engine.t('language.soon');
    const titleLabel = this.engine.t('language.title');

    const buttonsHtml = SUPPORTED_LANGUAGES.map((lang) => {
      const isActive = lang.code === activeCode;
      if (!lang.enabled) {
        return `
          <button type="button"
                  disabled
                  aria-disabled="true"
                  title="${lang.label} (${soonLabel})"
                  class="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-slate-400 bg-slate-100 border border-slate-200 rounded-full sm:rounded-lg cursor-not-allowed opacity-75">
            <span>${lang.label}</span>
            <span class="text-[9px] font-bold uppercase px-1 py-0.5 rounded bg-slate-200 text-slate-500">${soonLabel}</span>
          </button>
        `;
      }
      const cls = isActive
        ? 'bg-[#0c2854] dark:bg-sky-500 text-white border-[#0c2854] dark:border-sky-500 font-bold shadow-xs'
        : 'bg-[#f1f5fb] dark:bg-slate-800 sm:bg-white text-[#0c2854] dark:text-slate-200 sm:text-slate-700 border-slate-200/90 dark:border-slate-700 hover:bg-cho-blue-50 dark:hover:bg-slate-700 hover:border-cho-blue-300 hover:text-cho-blue-900 font-semibold sm:font-bold';
      return `
        <button type="button"
                data-cho-lang-btn="${lang.code}"
                aria-pressed="${String(isActive)}"
                class="inline-flex items-center justify-center gap-1 px-3 py-1.5 sm:px-2.5 sm:py-1 text-[11px] border rounded-full sm:rounded-lg transition-colors duration-150 cursor-pointer cho-pressable whitespace-nowrap ${cls}">
          <span>${lang.label}</span>
        </button>
      `;
    }).join('');

    this.wrapEl.innerHTML = `
      <div role="region" aria-label="Language switcher"
           data-popover-open="false"
           style="--cho-popover-origin: top right;"
           class="cho-popover-menu flex items-start gap-2.5 sm:flex-col sm:items-stretch sm:gap-2 px-3.5 py-2.5 sm:px-3 sm:py-2.5 bg-white dark:bg-slate-900 sm:bg-white/95 sm:dark:bg-slate-900/95 sm:backdrop-blur-md border border-slate-200/90 dark:border-slate-700/80 rounded-[22px] sm:rounded-xl shadow-[0_12px_32px_rgba(7,30,61,0.18)] sm:shadow-lg sm:max-w-[calc(100vw-2rem)]">
        <svg class="sm:hidden w-6 h-6 text-[#0b3366] dark:text-sky-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m-8.4 6h16.8M3.6 15h16.8"/>
        </svg>
        <div class="flex-1 min-w-0 flex flex-col gap-1.5 sm:gap-2">
          <div class="flex items-center justify-between gap-3">
            <div class="inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-extrabold sm:font-bold uppercase tracking-wider text-[#0c2854] dark:text-sky-300 sm:text-slate-500">
              <svg class="hidden sm:block w-3.5 h-3.5 text-cho-blue-700 dark:text-sky-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m-8.4 6h16.8M3.6 15h16.8"/>
              </svg>
              <span data-i18n="language.title">${titleLabel}</span>
            </div>
            <button type="button"
                    id="cho-lang-toast-close"
                    aria-label="Minimize language switcher"
                    class="text-[#0c2854]/70 dark:text-slate-400 sm:text-slate-400 hover:text-[#0c2854] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md p-1 transition-colors duration-150 cursor-pointer">
              <svg class="w-4 h-4 sm:w-3.5 sm:h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M6 18 18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            ${buttonsHtml}
          </div>
        </div>
      </div>
    `;

    const panel = this.wrapEl.querySelector('.cho-popover-menu');
    requestAnimationFrame(() => {
      if (panel) panel.dataset.popoverOpen = 'true';
    });

    this.wrapEl.querySelector('#cho-lang-toast-close')?.addEventListener('click', () => this.setCollapsed(true));
    this.wrapEl.querySelectorAll('[data-cho-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.engine.setLanguage(btn.dataset.choLangBtn);
        if (window.innerWidth < 640) this.setCollapsed(true);
      });
    });
  }
  // END - render
}
// END - LanguageToastSwitcher

// =============================================================================
// ORCHESTRATOR: I18nManager
// =============================================================================
// START - I18nManager
class I18nManager {
  constructor() {
    this.engine = new I18nEngine();
    this.fitter = new I18nTextFitter();
    this.switcher = new LanguageToastSwitcher(this.engine);
  }

  // START - init: Boots i18next engine, smart text fitter, and floating language toast when I18N_ENABLED is true
  init() {
    if (!I18N_ENABLED) {
      document.documentElement.setAttribute('lang', 'en');
      return;
    }
    this.engine.init();
    this.fitter.init();
    this.switcher.init();
    this.fitter.fitAll();
    window.addEventListener('cho:language-changed', () => this.fitter.fitAll());
  }
  // END - init

  t(key, options) {
    if (!I18N_ENABLED) return options?.defaultValue ?? key;
    return this.engine.t(key, options);
  }

  setLanguage(code) {
    if (!I18N_ENABLED) return false;
    const ok = this.engine.setLanguage(code);
    if (ok) this.fitter.fitAll();
    return ok;
  }

  getLanguage() {
    if (!I18N_ENABLED) return 'en';
    return this.engine.getLanguage();
  }

  applyTranslations(root) {
    if (!I18N_ENABLED) return;
    this.engine.applyTranslations(root);
    this.fitter.fitAll(root);
  }
}
// END - I18nManager

export const I18n = new I18nManager();

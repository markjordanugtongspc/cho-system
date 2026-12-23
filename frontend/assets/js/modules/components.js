/**
 * CHO MARAWI PORTAL - REUSABLE FRONTEND COMPONENTS MODULE
 * Provides helper builders to render and dynamically insert UI components
 * into any target container by ID. Every generated component includes
 * unique semantic IDs for easy automation, testing, and styling.
 */

export const Components = {
  /**
   * Render a Metric Stats Card
   */
  createStatsCard({ id, title, value, change, changeType = 'positive', icon, subtitle = '' }) {
    const isPos = changeType === 'positive';
    const changeColor = isPos
      ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400'
      : 'text-rose-600 bg-rose-50 dark:bg-rose-950/60 dark:text-rose-400';

    return `
      <div id="${id}" class="p-5 bg-white rounded-2xl border border-gray-100 dark:border-gray-800 dark:bg-gray-900 shadow-xs hover:shadow-md transition-shadow duration-200">
        <div id="${id}-header" class="flex items-center justify-between">
          <span id="${id}-title" class="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">${title}</span>
          <div id="${id}-icon-wrap" class="w-10 h-10 rounded-xl bg-cho-blue-50 dark:bg-cho-blue-900/40 text-cho-blue-800 dark:text-cho-blue-300 flex items-center justify-center">
            ${icon}
          </div>
        </div>
        <div id="${id}-body" class="mt-4 flex items-baseline justify-between">
          <div id="${id}-value" class="text-2xl font-bold font-heading text-gray-900 dark:text-white tracking-tight">${value}</div>
          ${change ? `
            <span id="${id}-badge" class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${changeColor}">
              ${isPos ? '↑' : '↓'} ${change}
            </span>
          ` : ''}
        </div>
        ${subtitle ? `<p id="${id}-subtitle" class="mt-1 text-xs text-gray-500 dark:text-gray-400">${subtitle}</p>` : ''}
      </div>
    `;
  },

  /**
   * Render an Alert Banner
   */
  createAlert({ id, message, type = 'info', dismissible = true }) {
    const typeClasses = {
      info: 'bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-950/50 dark:border-blue-800 dark:text-blue-300',
      warning: 'bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-950/50 dark:border-amber-800 dark:text-amber-300',
      danger: 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-300',
      success: 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/50 dark:border-emerald-800 dark:text-emerald-300'
    };

    return `
      <div id="${id}" class="p-4 rounded-xl border flex items-center justify-between text-sm ${typeClasses[type] || typeClasses.info}" role="alert">
        <div id="${id}-text" class="flex-1 font-medium">${message}</div>
        ${dismissible ? `
          <button id="${id}-close-btn" type="button" class="ml-3 text-current opacity-70 hover:opacity-100 p-1" onclick="document.getElementById('${id}').remove()" aria-label="Close">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        ` : ''}
      </div>
    `;
  },

  /**
   * Inject HTML string into a container by containerId
   */
  inject(containerId, html, position = 'beforeend') {
    const container = document.getElementById(containerId);
    if (!container) return false;
    container.insertAdjacentHTML(position, html);
    return true;
  },

  // START - initDropdowns: Upgrades all visible <select> elements to Flowbite Dropdown Menus
  initDropdowns(root = document) {
    if (!this._dropdownEnhancer) {
      this._dropdownEnhancer = new FlowbiteSelectDropdown();
      this._dropdownEnhancer.bindGlobalClose();
    }
    this._dropdownEnhancer.enhanceAll(root);
  }
  // END - initDropdowns
};

// =============================================================================
// SUBCHILD CLASS: FlowbiteSelectDropdown
// Converts generic <select> elements into Flowbite Dropdown Menus while keeping
// the underlying <select> ID, .value, and change events intact.
// =============================================================================
export class FlowbiteSelectDropdown {
  constructor() {
    this.instances = new Map();
    this.globalBound = false;
  }

  // START - bindGlobalClose: Closes any open Flowbite dropdown menu on outside click or Escape
  bindGlobalClose() {
    if (this.globalBound) return;
    this.globalBound = true;

    document.addEventListener('click', (e) => {
      this.instances.forEach(({ wrapper, menu, button }) => {
        if (!wrapper.contains(e.target) && !menu.classList.contains('hidden')) {
          this.closeMenu(menu, button);
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeAll();
      }
    });
  }
  // END - bindGlobalClose

  // START - closeMenu: Closes a single dropdown menu with origin-aware fade/scale
  closeMenu(menu, button) {
    if (!menu || menu.classList.contains('hidden')) return;
    menu.dataset.popoverOpen = 'false';
    button?.setAttribute('aria-expanded', 'false');
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    if (menu._choHideTimer) {
      clearTimeout(menu._choHideTimer);
      menu._choHideTimer = null;
    }
    if (reduced) {
      menu.classList.add('hidden');
      return;
    }
    menu._choHideTimer = setTimeout(() => {
      if (menu.dataset.popoverOpen !== 'true') {
        menu.classList.add('hidden');
      }
      menu._choHideTimer = null;
    }, 140);
  }
  // END - closeMenu

  // START - closeAll: Collapses all open Flowbite dropdown menus
  closeAll(exceptMenu = null) {
    this.instances.forEach(({ menu, button }) => {
      if (menu !== exceptMenu) {
        this.closeMenu(menu, button);
      }
    });
  }
  // END - closeAll

  // START - enhanceAll: Scans root for visible <select> elements and upgrades each once
  enhanceAll(root = document) {
    root.querySelectorAll('select').forEach((selectEl) => {
      if (selectEl.dataset.choDropdownEnhanced === '1') return;
      if (selectEl.classList.contains('hidden') || selectEl.classList.contains('sr-only')) return;
      if (selectEl.hasAttribute('data-no-flowbite-dropdown')) return;
      this.enhanceSelect(selectEl);
    });
  }
  // END - enhanceAll

  // START - enhanceSelect: Builds Flowbite trigger button + dropdown menu and syncs with <select>
  enhanceSelect(selectEl) {
    selectEl.dataset.choDropdownEnhanced = '1';
    const baseId = selectEl.id || `cho-select-${this.instances.size + 1}`;
    const btnId = `${baseId}-dropdown-btn`;
    const menuId = `${baseId}-dropdown-menu`;
    const labelId = `${baseId}-dropdown-label`;
    const listId = `${baseId}-dropdown-list`;

    const wrapper = document.createElement('div');
    wrapper.id = `${baseId}-dropdown-wrap`;
    wrapper.className = 'relative inline-block w-full sm:w-auto';

    // Preserve full-width layout if the original <select> had w-full
    if (selectEl.classList.contains('w-full')) {
      wrapper.classList.remove('sm:w-auto');
      wrapper.classList.add('w-full');
    }

    const button = document.createElement('button');
    button.type = 'button';
    button.id = btnId;
    button.setAttribute('aria-haspopup', 'listbox');
    button.setAttribute('aria-expanded', 'false');
    button.className = 'w-full inline-flex items-center justify-between gap-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-medium rounded-lg focus:ring-2 focus:ring-cho-blue-600 focus:border-cho-blue-600 px-3 py-2.5 cursor-pointer transition-colors';
    button.innerHTML = `
      <span id="${labelId}" class="truncate text-left"></span>
      <svg class="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/>
      </svg>
    `;

    const menu = document.createElement('div');
    menu.id = menuId;
    menu.dataset.popoverOpen = 'false';
    menu.className = 'z-50 hidden absolute left-0 mt-1.5 min-w-full w-max max-w-[280px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl overflow-hidden cho-popover-menu';

    const ul = document.createElement('ul');
    ul.id = listId;
    ul.className = 'p-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium max-h-60 overflow-y-auto space-y-0.5';
    ul.setAttribute('aria-labelledby', btnId);
    menu.appendChild(ul);

    selectEl.parentNode.insertBefore(wrapper, selectEl);
    wrapper.appendChild(selectEl);
    wrapper.appendChild(button);
    wrapper.appendChild(menu);

    // Keep native <select> accessible to form submission/validation & JS, but visually hidden
    selectEl.classList.add('sr-only');
    selectEl.tabIndex = -1;
    selectEl.setAttribute('aria-hidden', 'true');

    const escapeHtml = (str) => String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

    const syncMenu = () => {
      const options = Array.from(selectEl.options);
      const selectedOpt = selectEl.selectedOptions[0] || options[0];
      const labelEl = button.querySelector(`#${CSS.escape(labelId)}`);
      if (labelEl) {
        labelEl.textContent = selectedOpt ? selectedOpt.textContent.trim() : 'Select...';
      }

      ul.innerHTML = options.map((opt, idx) => {
        const isSelected = opt.value === selectEl.value;
        const optId = `${baseId}-opt-${idx}`;
        return `
          <li>
            <button type="button"
                    id="${escapeHtml(optId)}"
                    data-select-opt-val="${escapeHtml(opt.value)}"
                    class="w-full inline-flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer ${isSelected ? 'bg-cho-blue-50 dark:bg-cho-blue-900/50 text-cho-blue-900 dark:text-sky-200 font-semibold' : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-cho-blue-800 dark:hover:text-white'}">
              <span class="truncate">${escapeHtml(opt.textContent)}</span>
              ${isSelected ? '<svg class="w-3.5 h-3.5 text-cho-blue-700 dark:text-sky-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>' : ''}
            </button>
          </li>
        `;
      }).join('');

      ul.querySelectorAll('[data-select-opt-val]').forEach((optBtn) => {
        optBtn.addEventListener('click', () => {
          const newVal = optBtn.dataset.selectOptVal ?? '';
          const changed = selectEl.value !== newVal;
          selectEl.value = newVal;
          this.closeMenu(menu, button);
          syncMenu();
          if (changed) {
            selectEl.dispatchEvent(new Event('change', { bubbles: true }));
          }
        });
      });
    };

    // Intercept programmatic selectEl.value = '...' assignments
    const protoDesc = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
    if (protoDesc && protoDesc.get && protoDesc.set) {
      Object.defineProperty(selectEl, 'value', {
        configurable: true,
        get() {
          return protoDesc.get.call(this);
        },
        set(val) {
          protoDesc.set.call(this, val);
          syncMenu();
        }
      });
    }

    // Observe dynamic <option> changes (e.g., innerHTML replacement)
    const mo = new MutationObserver(() => syncMenu());
    mo.observe(selectEl, { childList: true, subtree: true, attributes: true });

    selectEl.addEventListener('change', () => syncMenu());

    button.addEventListener('click', (e) => {
      e.stopPropagation();
      const isClosed = menu.classList.contains('hidden') || menu.dataset.popoverOpen !== 'true';
      this.closeAll(menu);
      if (isClosed) {
        if (menu._choHideTimer) {
          clearTimeout(menu._choHideTimer);
          menu._choHideTimer = null;
        }
        syncMenu();
        menu.classList.remove('hidden', 'left-auto', 'right-0');
        menu.classList.add('left-0');
        menu.style.setProperty('--cho-popover-origin', 'top left');
        button.setAttribute('aria-expanded', 'true');
        const rect = menu.getBoundingClientRect();
        if (rect.right > window.innerWidth - 12) {
          menu.classList.remove('left-0');
          menu.classList.add('left-auto', 'right-0');
          menu.style.setProperty('--cho-popover-origin', 'top right');
        }
        requestAnimationFrame(() => {
          menu.dataset.popoverOpen = 'true';
        });
      } else {
        this.closeMenu(menu, button);
      }
    });

    this.instances.set(baseId, { wrapper, button, menu, selectEl, syncMenu });
    syncMenu();
  }
  // END - enhanceSelect
}

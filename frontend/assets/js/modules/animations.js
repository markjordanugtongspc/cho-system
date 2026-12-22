/**
 * CHO MARAWI PORTAL - ANIMATIONS MODULE
 * Interactive UI micro-interactions, button transitions, and verification effects.
 *
 * Architecture: Object-Oriented (OOP) with modular subchild managers:
 * - ButtonAnimator
 * - IconMorpher
 * - ElementTransition
 * - ChartSlidebarAnimator
 */

import { Storage } from './storage.js';

// START - ButtonAnimator: Handles dynamic state transitions, progress spinners, and morphing for action buttons
class ButtonAnimator {
  /**
   * Morphs a button into an animated rounded emerald verified check badge
   * Displays only a clean centered rounded verified checkmark (no text)
   * @param {HTMLElement|string} button - Target button element or selector
   * @param {Object} options - Configuration options
   * @returns {Promise<void>} Resolves when animation completes
   */
  async toSuccessCheck(button, options = {}) {
    const btn = typeof button === 'string' ? document.querySelector(button) : button;
    if (!btn) return;

    const {
      duration = 600,
      glow = true
    } = options;

    // Smoothly transition background and border colors to emerald
    btn.classList.remove(
      'bg-cho-blue-800',
      'hover:bg-cho-blue-900',
      'bg-cho-blue-900',
      'hover:opacity-90',
      'active:opacity-85'
    );
    btn.classList.add(
      'bg-emerald-600',
      'hover:bg-emerald-700',
      'text-white',
      'transition-all',
      'duration-500',
      'scale-[1.01]'
    );

    if (glow) {
      btn.classList.add('shadow-lg', 'shadow-emerald-500/30', 'ring-4', 'ring-emerald-300/40');
    }

    // Render centered verified check icon ONLY with smooth scale-in checkmark (no extra text)
    btn.innerHTML = `
      <span class="inline-flex items-center justify-center transform transition-all duration-300 ease-out scale-100">
        <span class="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 shadow-inner">
          <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </span>
      </span>
    `;

    return new Promise((resolve) => setTimeout(resolve, duration));
  }

  /**
   * Resets a button back to default state
   * @param {HTMLElement|string} button
   * @param {string} originalHtml
   */
  reset(button, originalHtml = '') {
    const btn = typeof button === 'string' ? document.querySelector(button) : button;
    if (!btn) return;

    btn.classList.remove(
      'bg-emerald-600',
      'hover:bg-emerald-700',
      'shadow-emerald-500/30',
      'ring-4',
      'ring-emerald-300/40',
      'scale-[1.01]'
    );
    btn.classList.add('bg-cho-blue-800', 'hover:bg-cho-blue-900');
    if (originalHtml) {
      btn.innerHTML = originalHtml;
    }
  }

  /**
   * Binds subtle hover + click emphasis (slight scale-up + bolder text) on target buttons,
   * reverting cleanly back to static state when not hovered.
   * @param {string} selector
   */
  bindHoverEmphasis(selector = '[data-cho-drawer-target="drawer-nip-load"]:not(#cho-nip-action-load-card)') {
    const targets = document.querySelectorAll(selector);
    targets.forEach((btn) => {
      if (btn.dataset.choHoverEmphasisBound === '1') return;
      btn.dataset.choHoverEmphasisBound = '1';

      btn.classList.add('transition-all', 'duration-200', 'ease-out');
      const textEls = btn.querySelectorAll('h3, span, p');

      const applyEmphasis = (scaleClass = 'scale-[1.02]') => {
        btn.classList.remove('scale-[1.02]', 'scale-[1.04]');
        btn.classList.add(scaleClass, 'shadow-md', 'font-extrabold');
        textEls.forEach((el) => {
          if (el.dataset.choOrigWeight === undefined) {
            const orig = ['font-normal', 'font-medium', 'font-semibold', 'font-bold'].find((c) => el.classList.contains(c)) || '';
            el.dataset.choOrigWeight = orig;
          }
          if (el.dataset.choOrigWeight) {
            el.classList.remove(el.dataset.choOrigWeight);
          }
          el.classList.add('font-extrabold');
        });
      };

      const clearEmphasis = () => {
        btn.classList.remove('scale-[1.02]', 'scale-[1.04]', 'shadow-md', 'font-extrabold');
        textEls.forEach((el) => {
          el.classList.remove('font-extrabold');
          if (el.dataset.choOrigWeight) {
            el.classList.add(el.dataset.choOrigWeight);
          }
        });
      };

      btn.addEventListener('mouseenter', () => applyEmphasis('scale-[1.02]'));
      btn.addEventListener('mousedown', () => applyEmphasis('scale-[1.04]'));
      btn.addEventListener('mouseup', () => {
        if (btn.matches(':hover')) applyEmphasis('scale-[1.02]');
      });
      btn.addEventListener('mouseleave', clearEmphasis);
      btn.addEventListener('blur', clearEmphasis);
    });
  }
}
// END - ButtonAnimator

// START - IconMorpher: Handles SVG path transitions, rotations, and icon swaps
class IconMorpher {
  /**
   * Rotates an element 360 degrees
   * @param {HTMLElement|string} element
   * @param {number} durationMs
   */
  rotate(element, durationMs = 400) {
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return;
    el.style.transition = `transform ${durationMs}ms cubic-bezier(0.4, 0, 0.2, 1)`;
    el.style.transform = 'rotate(360deg)';
    setTimeout(() => {
      el.style.transform = '';
    }, durationMs);
  }

  /**
   * Pulses an element subtly to attract attention
   * @param {HTMLElement|string} element
   */
  pulse(element) {
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return;
    el.classList.add('animate-pulse');
    setTimeout(() => el.classList.remove('animate-pulse'), 1500);
  }
}
// END - IconMorpher

// START - ElementTransition: Handles element fade, slide, and stagger transitions
class ElementTransition {
  /**
   * Fades out an element smoothly
   * @param {HTMLElement|string} element
   * @param {number} durationMs
   * @returns {Promise<void>}
   */
  fadeOut(element, durationMs = 300) {
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return Promise.resolve();

    return new Promise((resolve) => {
      el.style.transition = `opacity ${durationMs}ms ease-out`;
      el.style.opacity = '0';
      setTimeout(() => {
        el.classList.add('hidden');
        resolve();
      }, durationMs);
    });
  }

  /**
   * Fades in an element smoothly
   * @param {HTMLElement|string} element
   * @param {number} durationMs
   * @returns {Promise<void>}
   */
  fadeIn(element, durationMs = 300) {
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return Promise.resolve();

    el.classList.remove('hidden');
    el.style.opacity = '0';
    el.style.transition = `opacity ${durationMs}ms ease-in`;

    return new Promise((resolve) => {
      requestAnimationFrame(() => {
        el.style.opacity = '1';
        setTimeout(resolve, durationMs);
      });
    });
  }
}
// END - ElementTransition

// START - MoneyCounterRunner: Smoothly animates numerical/money values using requestAnimationFrame easeOutCubic
class MoneyCounterRunner {
  /**
   * Rolls a numeric value from startVal to endVal with tabular-nums .font-money styling
   * @param {HTMLElement|string} target
   * @param {number} endVal
   * @param {Object} options
   */
  rollTo(target, endVal, options = {}) {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;

    const {
      duration = 750,
      decimals = 0,
      prefix = '',
      suffix = '',
      startVal = 0
    } = options;

    const finalNum = Number(endVal) || 0;
    const initialNum = Number(startVal) || 0;

    if (el._choRollRaf) {
      cancelAnimationFrame(el._choRollRaf);
    }

    el.classList.add('font-money');
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = initialNum + (finalNum - initialNum) * eased;

      const formatted = decimals > 0
        ? current.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
        : Math.round(current).toLocaleString();

      el.textContent = `${prefix}${formatted}${suffix}`;

      if (progress < 1) {
        el._choRollRaf = requestAnimationFrame(step);
      } else {
        const finalFormatted = decimals > 0
          ? finalNum.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
          : Math.round(finalNum).toLocaleString();
        el.textContent = `${prefix}${finalFormatted}${suffix}`;
        el._choRollRaf = null;
      }
    };

    el._choRollRaf = requestAnimationFrame(step);
  }
}
// END - MoneyCounterRunner

// START - BannerAnimator: Smooth enter/exit transitions for offline & notification banners
class BannerAnimator {
  // START - fadeIn: Smoothly reveals a banner with opacity + slight upward slide
  fadeIn(el) {
    if (!el) return;
    el.classList.remove('hidden');
    el.classList.add('opacity-0', 'translate-y-2', 'transition-all', 'duration-300', 'ease-out');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.classList.remove('opacity-0', 'translate-y-2');
      });
    });
  }
  // END - fadeIn

  // START - dissolveOut: Smoothly animates banner dismissal before callback
  dissolveOut(el, onDone) {
    if (!el) {
      if (typeof onDone === 'function') onDone();
      return;
    }
    el.classList.add('transition-all', 'duration-250', 'ease-in', 'opacity-0', 'translate-y-2', 'scale-95', 'pointer-events-none');
    window.setTimeout(() => {
      if (typeof onDone === 'function') onDone();
    }, 260);
  }
  // END - dissolveOut
}
// END - BannerAnimator

// START - PlaceholderTyper: Loop typing placeholder animation for search inputs
class PlaceholderTyper {
  /**
   * Animates placeholder text in a loop across multiple sample phrases
   * @param {string} selector
   * @param {string[]} phrases
   * @param {Object} options
   */
  bind(
    selector = '#cho-nip2-brgy-search',
    phrases = [
      'Search barangay (e.g. Tuca)...',
      'Try "Poblacion" or "Banggolo"...',
      'Search "Basak Malutlut" or "Dulay"...',
      'Select a barangay to calculate totals...'
    ],
    options = {}
  ) {
    const input = document.querySelector(selector);
    if (!input || input.dataset.choTyperBound === '1' || !phrases.length) return;
    input.dataset.choTyperBound = '1';

    const typeSpeed = options.typeSpeed ?? 45;
    const deleteSpeed = options.deleteSpeed ?? 25;
    const pauseMs = options.pauseMs ?? 1200;

    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    const tick = () => {
      if (document.activeElement === input || input.value.trim().length > 0) {
        window.setTimeout(tick, 350);
        return;
      }

      const current = phrases[phraseIdx];
      if (!isDeleting) {
        charIdx += 1;
        input.setAttribute('placeholder', `${current.slice(0, charIdx)}|`);
        if (charIdx >= current.length) {
          input.setAttribute('placeholder', current);
          isDeleting = true;
          window.setTimeout(tick, pauseMs);
          return;
        }
        window.setTimeout(tick, typeSpeed);
      } else {
        charIdx -= 1;
        input.setAttribute('placeholder', charIdx > 0 ? `${current.slice(0, charIdx)}|` : '');
        if (charIdx <= 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          window.setTimeout(tick, 260);
          return;
        }
        window.setTimeout(tick, deleteSpeed);
      }
    };

    tick();
  }

  // START - runSearchSpinner: Shows a brief loading spinner on the search button before executing callback
  runSearchSpinner(button, onComplete, duration = 380) {
    const btn = typeof button === 'string' ? document.querySelector(button) : button;
    if (!btn) {
      if (typeof onComplete === 'function') onComplete();
      return;
    }

    if (btn.dataset.choSpinning === '1') return;
    btn.dataset.choSpinning = '1';

    const originalHtml = btn.innerHTML;
    btn.disabled = true;
    btn.classList.add('opacity-90', 'cursor-wait');
    btn.innerHTML = `
      <svg class="w-3.5 h-3.5 animate-spin shrink-0 text-white" fill="none" viewBox="0 0 24 24" aria-hidden="true">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
      </svg>
      <span>Searching...</span>
    `;

    window.setTimeout(() => {
      if (typeof onComplete === 'function') onComplete();
      btn.innerHTML = originalHtml;
      btn.disabled = false;
      btn.classList.remove('opacity-90', 'cursor-wait');
      delete btn.dataset.choSpinning;
    }, duration);
  }
  // END - runSearchSpinner
}
// END - PlaceholderTyper

// START - ChartSlidebarAnimator: Manages Enlarged (default) vs 2x1 Grid layout and below-chart SEE MORE toggle
class ChartSlidebarAnimator {
  // START - init: Binds Enlarge/2x1 Grid toggle and below-chart SEE MORE toggle
  init(containerSelector = '#cho-nip-chart-slidebar') {
    const container = document.querySelector(containerSelector);
    if (!container || container.dataset.choSlidebarBound === '1') return;
    container.dataset.choSlidebarBound = '1';

    this.container = container;
    this.slidesWrap = container.querySelector('#cho-nip-chart-slides-wrap');
    this.slide1 = container.querySelector('#cho-nip-chart-slide-1');
    this.slide2 = container.querySelector('#cho-nip-chart-slide-2');
    this.slide2Skeleton = container.querySelector('#cho-nip-slide2-skeleton');
    this.slide2Content = container.querySelector('#cho-nip-slide2-content');
    this.expandBtn = container.querySelector('#cho-nip-chart-expand-btn');
    this.expandBtnLabel = container.querySelector('#cho-nip-chart-expand-btn-label');
    this.expandIcon = container.querySelector('#cho-nip-chart-expand-icon');
    this.collapseIcon = container.querySelector('#cho-nip-chart-collapse-icon');
    this.seeMoreWrap = container.querySelector('#cho-nip-chart-more-wrap');
    this.seeMoreBtn = container.querySelector('#cho-nip-chart-see-more');
    this.seeMoreText = container.querySelector('#cho-nip-chart-see-more-text');
    this.seeMoreIcon = container.querySelector('#cho-nip-chart-see-more-icon');

    const savedPrefs = Storage.nipChartPreferences?.get?.() || {
      expanded: container.dataset.expanded !== 'false',
      seeMoreVisible: true
    };
    this.isExpanded = savedPrefs.expanded;
    this.isMoreVisible = savedPrefs.seeMoreVisible;
    this.isAnimating = false;

    if (!this.slide1 || !this.slide2) return;

    if (this.expandBtn) {
      this.expandBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleExpand();
      });
    }

    if (this.seeMoreBtn) {
      this.seeMoreBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleMore();
      });
    }

    this.applyExpandState(this.isExpanded, false);
  }
  // END - init

  // START - toggleExpand: Switches between Enlarged full-width (default) and optional 2x1 Grid
  toggleExpand() {
    if (this.isAnimating) return;
    this.isExpanded = !this.isExpanded;
    Storage.nipChartPreferences?.set?.({
      expanded: this.isExpanded,
      seeMoreVisible: this.isMoreVisible
    });
    this.applyExpandState(this.isExpanded, true);
  }
  // END - toggleExpand

  // START - toggleMore: Expands or collapses Chart 2 below Chart 1 in Enlarged view
  toggleMore() {
    if (!this.isExpanded || this.isAnimating) return;
    this.isMoreVisible = !this.isMoreVisible;
    Storage.nipChartPreferences?.set?.({
      seeMoreVisible: this.isMoreVisible
    });
    this.applyMoreState(this.isMoreVisible, true);
  }
  // END - toggleMore

  // START - applyExpandState: Toggles Enlarged full-width (default) vs 2x1 Grid layout
  applyExpandState(expanded, notify = true) {
    if (!this.container) return;
    this.container.dataset.expanded = String(expanded);

    if (this.slidesWrap) {
      ['grid', 'grid-cols-1', 'lg:grid-cols-2', 'items-stretch'].forEach((cls) => {
        this.slidesWrap.classList.toggle(cls, !expanded);
      });
      ['flex', 'flex-col'].forEach((cls) => {
        this.slidesWrap.classList.toggle(cls, expanded);
      });
    }

    if (this.seeMoreWrap) {
      this.seeMoreWrap.classList.toggle('hidden', !expanded);
    }

    if (!expanded) {
      [this.slide1, this.slide2].forEach((slide) => {
        if (!slide) return;
        slide.classList.remove('hidden', 'opacity-0', 'translate-y-2', 'scale-[0.99]');
        slide.classList.add('opacity-100');
        slide.setAttribute('aria-hidden', 'false');
      });
      if (this.slide2Skeleton) this.slide2Skeleton.classList.add('hidden');
      if (this.slide2Content) this.slide2Content.classList.remove('hidden');
    } else {
      this.slide1.classList.remove('hidden', 'opacity-0', 'translate-y-2', 'scale-[0.99]');
      this.slide1.classList.add('opacity-100');
      this.slide1.setAttribute('aria-hidden', 'false');
      this.applyMoreState(this.isMoreVisible, false);
    }

    if (this.expandBtn) {
      this.expandBtn.setAttribute('aria-expanded', String(expanded));
      this.expandBtn.setAttribute('aria-label', expanded ? 'Switch back to 2x1 grid view' : 'Enlarge chart to full-width view');
      this.expandBtn.setAttribute('title', expanded ? 'Back to 2x1 Grid' : 'Enlarge Chart');
      this.expandBtn.classList.toggle('bg-white', !expanded);
      this.expandBtn.classList.toggle('dark:bg-slate-800', !expanded);
      this.expandBtn.classList.toggle('hover:bg-slate-50', !expanded);
      this.expandBtn.classList.toggle('dark:hover:bg-slate-700', !expanded);
      this.expandBtn.classList.toggle('text-[#0c254a]', !expanded);
      this.expandBtn.classList.toggle('dark:text-slate-100', !expanded);
      this.expandBtn.classList.toggle('sm:text-slate-700', !expanded);
      this.expandBtn.classList.toggle('border-slate-300', !expanded);
      this.expandBtn.classList.toggle('dark:border-slate-600', !expanded);
      this.expandBtn.classList.toggle('bg-[#0c254a]', expanded);
      this.expandBtn.classList.toggle('hover:bg-[#081a36]', expanded);
      this.expandBtn.classList.toggle('sm:bg-slate-800', expanded);
      this.expandBtn.classList.toggle('sm:hover:bg-slate-900', expanded);
      this.expandBtn.classList.toggle('text-white', expanded);
      this.expandBtn.classList.toggle('border-[#0c254a]', expanded);
      this.expandBtn.classList.toggle('sm:border-slate-800', expanded);
    }

    if (this.expandIcon) this.expandIcon.classList.toggle('hidden', expanded);
    if (this.collapseIcon) this.collapseIcon.classList.toggle('hidden', !expanded);
    if (this.expandBtnLabel) {
      this.expandBtnLabel.textContent = expanded ? '2x1 Grid' : 'Enlarge';
    }

    if (notify) {
      this.container.dispatchEvent(new CustomEvent('cho:chart-slidebar-expand', { detail: { expanded } }));
      window.dispatchEvent(new Event('resize'));
    }
  }
  // END - applyExpandState

  // START - applyMoreState: Smoothly reveals or hides Chart 2 below Chart 1 (like cho-nip-stats-see-more2)
  applyMoreState(visible, animate = true) {
    if (!this.slide2) return;

    this.updateSeeMoreUI(visible);

    if (!animate) {
      this.slide2.classList.toggle('hidden', !visible);
      this.slide2.classList.toggle('opacity-100', visible);
      this.slide2.classList.toggle('opacity-0', !visible);
      this.slide2.classList.remove('translate-y-2', 'scale-[0.99]');
      this.slide2.setAttribute('aria-hidden', String(!visible));
      if (this.slide2Skeleton) this.slide2Skeleton.classList.add('hidden');
      if (this.slide2Content) this.slide2Content.classList.remove('hidden');
      if (visible) {
        this.container?.dispatchEvent(new CustomEvent('cho:chart-slidebar-change', { detail: { index: 1, visible: true } }));
        window.dispatchEvent(new Event('resize'));
      }
      return;
    }

    this.isAnimating = true;

    if (visible) {
      if (this.slide2Skeleton && this.slide2Content) {
        this.slide2Skeleton.classList.remove('hidden');
        this.slide2Content.classList.add('hidden');
      }

      this.slide2.classList.remove('hidden', 'opacity-100');
      this.slide2.classList.add('transition-all', 'duration-300', 'ease-out', 'opacity-0', 'translate-y-2', 'scale-[0.99]');
      this.slide2.setAttribute('aria-hidden', 'false');

      window.dispatchEvent(new Event('resize'));
      this.container?.dispatchEvent(new CustomEvent('cho:chart-slidebar-change', { detail: { index: 1, visible: true } }));

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          this.slide2.classList.remove('opacity-0', 'translate-y-2', 'scale-[0.99]');
          this.slide2.classList.add('opacity-100');
          window.setTimeout(() => {
            if (this.slide2Skeleton && this.slide2Content) {
              this.slide2Skeleton.classList.add('hidden');
              this.slide2Content.classList.remove('hidden');
            }
            this.isAnimating = false;
            window.dispatchEvent(new Event('resize'));
          }, 260);
        });
      });
    } else {
      this.slide2.classList.add('transition-all', 'duration-200', 'ease-in', 'opacity-0', 'translate-y-2', 'scale-[0.99]');
      this.slide2.classList.remove('opacity-100');
      this.slide2.setAttribute('aria-hidden', 'true');

      window.setTimeout(() => {
        this.slide2.classList.add('hidden');
        this.slide2.classList.remove('translate-y-2', 'scale-[0.99]', 'duration-200', 'ease-in');
        this.isAnimating = false;
        this.container?.dispatchEvent(new CustomEvent('cho:chart-slidebar-change', { detail: { index: 0, visible: false } }));
      }, 200);
    }
  }
  // END - applyMoreState

  // START - updateSeeMoreUI: Updates below-chart SEE MORE / SEE LESS label and chevron rotation
  updateSeeMoreUI(visible) {
    if (!this.seeMoreBtn) return;
    this.seeMoreBtn.setAttribute('aria-expanded', String(visible));
    if (this.seeMoreText) {
      this.seeMoreText.textContent = visible ? 'SEE LESS' : 'SEE MORE';
    }
    if (this.seeMoreIcon) {
      this.seeMoreIcon.classList.toggle('rotate-180', visible);
    }
  }
  // END - updateSeeMoreUI
}
// END - ChartSlidebarAnimator

// START - ReadabilityHoverZoom: Global accessibility bold + zoom hover toggle (enabled by default, ready for Settings)
class ReadabilityHoverZoom {
  constructor() {
    this.storageKey = 'cho_hover_zoom_enabled';
    this.enabled = true;
  }

  // START - init: Loads persisted preference (default ON) and applies data-cho-hover-zoom on <html>
  init() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      this.enabled = saved === null ? true : saved === 'true';
    } catch {
      this.enabled = true;
    }
    this.apply();
  }
  // END - init

  // START - apply: Syncs root data-cho-hover-zoom attribute used by global CSS rules
  apply() {
    document.documentElement.dataset.choHoverZoom = this.enabled ? 'on' : 'off';
  }
  // END - apply

  // START - setEnabled: Enables or disables global hover bold + zoom and persists preference
  setEnabled(value) {
    this.enabled = Boolean(value);
    try {
      localStorage.setItem(this.storageKey, String(this.enabled));
    } catch {}
    this.apply();
    window.dispatchEvent(new CustomEvent('cho:hover-zoom-changed', {
      detail: { enabled: this.enabled }
    }));
  }
  // END - setEnabled

  // START - toggle: Flips global hover bold + zoom state and returns the new boolean value
  toggle() {
    this.setEnabled(!this.enabled);
    return this.enabled;
  }
  // END - toggle
}
// END - ReadabilityHoverZoom

// START - Animations: Master OOP orchestrator containing subchild functionality
class Animations {
  constructor() {
    this.button = new ButtonAnimator();
    this.icon = new IconMorpher();
    this.transition = new ElementTransition();
    this.counter = new MoneyCounterRunner();
    this.banner = new BannerAnimator();
    this.placeholderTyper = new PlaceholderTyper();
    this.chartSlidebar = new ChartSlidebarAnimator();
    this.readabilityZoom = new ReadabilityHoverZoom();
  }

  init() {
    this.button.bindHoverEmphasis('[data-cho-drawer-target="drawer-nip-load"]:not(#cho-nip-action-load-card)');
    this.placeholderTyper.bind('#cho-nip2-brgy-search');
    this.chartSlidebar.init('#cho-nip-chart-slidebar');
    this.readabilityZoom.init();
  }
}
// END - Animations

export const AppAnimations = new Animations();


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

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';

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
      duration = 240,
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
      'transition-[background-color,box-shadow,transform]',
      'duration-200',
      'ease-[var(--cho-ease-out)]'
    );

    if (glow) {
      btn.classList.add('shadow-lg', 'shadow-emerald-500/30', 'ring-4', 'ring-emerald-300/40');
    }

    // Render centered verified check icon ONLY (no extra text)
    btn.innerHTML = `
      <span class="inline-flex items-center justify-center">
        <span class="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 shadow-inner">
          <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </span>
      </span>
    `;

    if (prefersReducedMotion() || duration <= 0) return Promise.resolve();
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
   * Applies tactile press feedback and pointer-gated hover lift without mutating font-weight.
   * @param {string} selector
   */
  bindHoverEmphasis(selector = '[data-cho-drawer-target="drawer-nip-load"]:not(#cho-nip-action-load-card)') {
    const targets = document.querySelectorAll(selector);
    targets.forEach((btn) => {
      if (btn.dataset.choHoverEmphasisBound === '1') return;
      btn.dataset.choHoverEmphasisBound = '1';
      btn.classList.add('cho-pressable', 'cho-hover-lift');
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
  rotate(element, durationMs = 260) {
    if (prefersReducedMotion()) return;
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return;
    el.style.transition = `transform ${durationMs}ms ${EASE_OUT}`;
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
    if (prefersReducedMotion()) return;
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return;
    el.classList.add('animate-pulse');
    setTimeout(() => el.classList.remove('animate-pulse'), 1200);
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
  fadeOut(element, durationMs = 150) {
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return Promise.resolve();

    if (prefersReducedMotion()) {
      el.style.opacity = '0';
      el.classList.add('hidden');
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      el.style.transition = `opacity ${durationMs}ms ${EASE_OUT}`;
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
  fadeIn(element, durationMs = 200) {
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    if (!el) return Promise.resolve();

    el.classList.remove('hidden');
    if (prefersReducedMotion()) {
      el.style.opacity = '1';
      return Promise.resolve();
    }

    el.style.opacity = '0';
    el.style.transition = `opacity ${durationMs}ms ${EASE_OUT}`;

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
      duration = 420,
      decimals = 0,
      prefix = '',
      suffix = '',
      startVal = 0
    } = options;

    const finalNum = Number(endVal) || 0;
    const initialNum = Number(startVal) || 0;

    if (el._choRollRaf) {
      cancelAnimationFrame(el._choRollRaf);
      el._choRollRaf = null;
    }

    el.classList.add('font-money');

    const formatNum = (num) => (
      decimals > 0
        ? num.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
        : Math.round(num).toLocaleString()
    );

    if (prefersReducedMotion()) {
      el.textContent = `${prefix}${formatNum(finalNum)}${suffix}`;
      return;
    }

    const cappedDuration = Math.min(Math.max(duration, 120), 420);
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / cappedDuration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = initialNum + (finalNum - initialNum) * eased;

      el.textContent = `${prefix}${formatNum(current)}${suffix}`;

      if (progress < 1) {
        el._choRollRaf = requestAnimationFrame(step);
      } else {
        el.textContent = `${prefix}${formatNum(finalNum)}${suffix}`;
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
    el.classList.remove('hidden', 'pointer-events-none', 'scale-95');
    if (prefersReducedMotion()) {
      el.classList.remove('opacity-0', 'translate-y-2');
      return;
    }
    el.classList.add('opacity-0', 'translate-y-2', 'transition-[transform,opacity]', 'duration-[220ms]', 'ease-[var(--cho-ease-out)]');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.classList.remove('opacity-0', 'translate-y-2');
      });
    });
  }
  // END - fadeIn

  // START - dissolveOut: Smoothly animates banner dismissal before callback (faster exit)
  dissolveOut(el, onDone) {
    if (!el) {
      if (typeof onDone === 'function') onDone();
      return;
    }
    if (prefersReducedMotion()) {
      if (typeof onDone === 'function') onDone();
      return;
    }
    el.classList.remove('duration-[220ms]');
    el.classList.add('transition-[transform,opacity]', 'duration-[150ms]', 'ease-[var(--cho-ease-out)]', 'opacity-0', 'translate-y-2', 'pointer-events-none');
    window.setTimeout(() => {
      if (typeof onDone === 'function') onDone();
    }, 160);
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

    if (prefersReducedMotion()) {
      input.setAttribute('placeholder', phrases[0]);
      return;
    }

    const typeSpeed = options.typeSpeed ?? 45;
    const deleteSpeed = options.deleteSpeed ?? 25;
    const pauseMs = options.pauseMs ?? 1200;

    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let timerId = null;
    let isIntersecting = true;

    const clearTimer = () => {
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
    };

    const canRun = () => (
      !document.hidden
      && isIntersecting
      && input.offsetParent !== null
      && document.activeElement !== input
      && input.value.trim().length === 0
    );

    const schedule = (delay) => {
      clearTimer();
      if (!canRun()) return;
      timerId = window.setTimeout(tick, delay);
    };

    const tick = () => {
      timerId = null;
      if (!canRun()) return;

      const current = phrases[phraseIdx];
      if (!isDeleting) {
        charIdx += 1;
        input.setAttribute('placeholder', `${current.slice(0, charIdx)}|`);
        if (charIdx >= current.length) {
          input.setAttribute('placeholder', current);
          isDeleting = true;
          schedule(pauseMs);
          return;
        }
        schedule(typeSpeed);
      } else {
        charIdx -= 1;
        input.setAttribute('placeholder', charIdx > 0 ? `${current.slice(0, charIdx)}|` : '');
        if (charIdx <= 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          schedule(260);
          return;
        }
        schedule(deleteSpeed);
      }
    };

    const syncState = () => {
      if (canRun()) {
        if (timerId === null) schedule(350);
      } else {
        clearTimer();
      }
    };

    if (typeof IntersectionObserver !== 'undefined') {
      const io = new IntersectionObserver((entries) => {
        isIntersecting = Boolean(entries[0]?.isIntersecting);
        syncState();
      });
      io.observe(input);
    }

    const hiddenContainer = input.closest('#cho-nip2-brgy-search-wrap');
    if (hiddenContainer && typeof MutationObserver !== 'undefined') {
      const mo = new MutationObserver(syncState);
      mo.observe(hiddenContainer, { attributes: true, attributeFilter: ['class'] });
    }

    document.addEventListener('visibilitychange', syncState);
    input.addEventListener('focus', syncState);
    input.addEventListener('blur', syncState);
    input.addEventListener('input', syncState);

    input.setAttribute('placeholder', phrases[0]);
    syncState();
  }

  // START - runSearchSpinner: Executes search callback immediately with zero artificial delay
  runSearchSpinner(_button, onComplete) {
    if (typeof onComplete === 'function') onComplete();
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

    if (!animate || prefersReducedMotion()) {
      this.slide2.classList.toggle('hidden', !visible);
      this.slide2.classList.toggle('opacity-100', visible);
      this.slide2.classList.toggle('opacity-0', !visible);
      this.slide2.classList.remove('translate-y-2', 'scale-[0.99]');
      this.slide2.setAttribute('aria-hidden', String(!visible));
      if (this.slide2Skeleton) this.slide2Skeleton.classList.add('hidden');
      if (this.slide2Content) this.slide2Content.classList.remove('hidden');
      if (visible) {
        this.container?.dispatchEvent(new CustomEvent('cho:chart-slidebar-change', { detail: { index: 1, visible: true } }));
      }
      return;
    }

    if (this._moreTimer) {
      window.clearTimeout(this._moreTimer);
      this._moreTimer = null;
    }

    this.isAnimating = true;

    if (visible) {
      if (this.slide2Skeleton) this.slide2Skeleton.classList.add('hidden');
      if (this.slide2Content) this.slide2Content.classList.remove('hidden');

      this.slide2.classList.remove('hidden', 'opacity-100', 'duration-[160ms]');
      this.slide2.classList.add('transition-[transform,opacity]', 'duration-[220ms]', 'ease-[var(--cho-ease-out)]', 'opacity-0', 'translate-y-2', 'scale-[0.99]');
      this.slide2.setAttribute('aria-hidden', 'false');

      requestAnimationFrame(() => {
        this.container?.dispatchEvent(new CustomEvent('cho:chart-slidebar-change', { detail: { index: 1, visible: true } }));
        this.slide2.classList.remove('opacity-0', 'translate-y-2', 'scale-[0.99]');
        this.slide2.classList.add('opacity-100');
        this._moreTimer = window.setTimeout(() => {
          this.isAnimating = false;
          this._moreTimer = null;
        }, 230);
      });
    } else {
      this.slide2.classList.remove('duration-[220ms]');
      this.slide2.classList.add('transition-[transform,opacity]', 'duration-[160ms]', 'ease-[var(--cho-ease-out)]', 'opacity-0', 'translate-y-2', 'scale-[0.99]');
      this.slide2.classList.remove('opacity-100');
      this.slide2.setAttribute('aria-hidden', 'true');

      this._moreTimer = window.setTimeout(() => {
        this.slide2.classList.add('hidden');
        this.slide2.classList.remove('translate-y-2', 'scale-[0.99]', 'duration-[160ms]');
        this.isAnimating = false;
        this._moreTimer = null;
        this.container?.dispatchEvent(new CustomEvent('cho:chart-slidebar-change', { detail: { index: 0, visible: false } }));
      }, 170);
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


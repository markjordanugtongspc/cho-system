/**
 * CHO MARAWI PORTAL — PWA REGISTRATION & INSTALL PROMPT MODULE
 * - Registers root-scoped Service Worker (`sw.js`) for installability & offline fallback.
 * - Captures `beforeinstallprompt` on Chromium/Edge/Android and displays a branded
 *   install prompt card that invokes the browser's native install dialog on click.
 * - Shows a concise "Add to Home Screen" guide on iOS Safari when not standalone.
 */

import { Notifications } from './notifications.js';

const DISMISS_KEY = 'cho_pwa_install_dismissed';
const BANNER_ID = 'cho-pwa-install-banner';

export const PWA = {
  deferredPrompt: null,
  bannerEl: null,
  isBound: false,
  isInstalling: false,
  escHandler: null,

  getBasePath() {
    const meta = document.querySelector('meta[name="app-base"]');
    if (meta && meta.content) {
      return meta.content.replace(/\/+$/, '');
    }
    return '';
  },

  assetUrl(relativePath) {
    const base = this.getBasePath();
    return `${base}/${relativePath.replace(/^\/+/, '')}`;
  },

  isInstalled() {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: minimal-ui)').matches ||
      window.navigator.standalone === true
    );
  },

  isIosSafari() {
    if (typeof navigator === 'undefined') return false;
    const ua = navigator.userAgent || '';
    const isIos = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isSafari = /safari/i.test(ua) && !/crios|fxios|edgios|opios/i.test(ua);
    return isIos && isSafari;
  },

  isDismissed() {
    try {
      return sessionStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      return false;
    }
  },

  setDismissed(value) {
    try {
      if (value) {
        sessionStorage.setItem(DISMISS_KEY, '1');
      } else {
        sessionStorage.removeItem(DISMISS_KEY);
      }
    } catch {}
  },

  canInstall() {
    return Boolean(this.deferredPrompt);
  },

  init() {
    if (this.isBound) return;
    this.isBound = true;

    this.registerServiceWorker();

    if (this.isInstalled()) {
      return;
    }

    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      this.deferredPrompt = event;
      if (!this.isDismissed()) {
        if (document.body) {
          this.showBanner('native');
        } else {
          document.addEventListener('DOMContentLoaded', () => this.showBanner('native'), { once: true });
        }
      }
    });

    window.addEventListener('appinstalled', () => {
      this.deferredPrompt = null;
      this.setDismissed(false);
      this.hideBanner();
      Notifications.success('CHO Marawi Portal installed on this device.', 'App Installed');
    });

    // iOS Safari never fires `beforeinstallprompt`; offer manual install guidance once per session.
    if (this.isIosSafari() && !this.isDismissed()) {
      window.setTimeout(() => {
        if (!this.isInstalled() && !this.deferredPrompt && !this.isDismissed()) {
          this.showBanner('ios');
        }
      }, 1500);
    }
  },

  async registerServiceWorker() {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return null;
    if (!window.isSecureContext) return null;

    const base = this.getBasePath();
    const swUrl = `${base}/sw.js`;
    const scope = `${base}/`;

    try {
      const registration = await navigator.serviceWorker.register(swUrl, { scope });
      return registration;
    } catch (err) {
      console.warn('[CHO PWA] Service worker registration failed:', err);
      return null;
    }
  },

  getPositionClasses() {
    const hasSidebar = Boolean(document.getElementById('logo-sidebar'));
    if (hasSidebar) {
      return 'fixed inset-x-3 bottom-[calc(5.25rem+env(safe-area-inset-bottom,0px))] sm:inset-x-auto sm:bottom-16 sm:right-4 sm:w-[22.5rem] z-[38] print:hidden';
    }
    return 'fixed inset-x-3 bottom-[max(1rem,env(safe-area-inset-bottom,0px))] sm:inset-x-auto sm:bottom-auto sm:top-4 sm:right-4 sm:w-auto sm:max-w-[32rem] z-[38] print:hidden';
  },

  showBanner(mode = 'native') {
    if (this.isInstalled()) return;
    if (mode === 'native' && !this.deferredPrompt) return;

    this.removeBannerImmediate();

    const hasSidebar = Boolean(document.getElementById('logo-sidebar'));
    const compactDesktop = !hasSidebar && mode === 'native';

    const el = document.createElement('aside');
    el.id = BANNER_ID;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-live', 'polite');
    el.setAttribute('aria-labelledby', 'cho-pwa-install-title');
    el.className = `${this.getPositionClasses()} opacity-0 translate-y-3 scale-[0.97] transition-[opacity,transform] duration-[220ms] [transition-timing-function:cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-opacity motion-reduce:translate-y-0 motion-reduce:scale-100`;

    const iconSrc = this.assetUrl('frontend/assets/images/pwa/icon-192.png');

    if (compactDesktop) {
      el.innerHTML = `
        <div class="rounded-2xl bg-white dark:bg-slate-900 ring-1 ring-slate-900/10 dark:ring-white/10 shadow-[0_14px_34px_rgba(7,30,61,0.16)] p-3 sm:px-4 sm:py-3">
          <div class="flex items-center gap-3">
            <img src="${iconSrc}"
                 alt="CHO Marawi Seal"
                 width="40"
                 height="40"
                 class="w-10 h-10 shrink-0 object-contain">
            <div class="min-w-0 flex-1">
              <h2 id="cho-pwa-install-title" class="text-sm font-bold text-slate-900 dark:text-white leading-snug tracking-tight">
                Install CHO Marawi Portal
              </h2>
              <p class="text-xs text-slate-600 dark:text-slate-300 leading-snug">
                Quick access from your home screen or desktop.
              </p>
            </div>
            <div class="hidden sm:flex items-center gap-1.5 shrink-0 ml-2">
              <button type="button"
                      data-pwa-install
                      class="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-cho-blue-800 hover:bg-cho-blue-900 rounded-lg shadow-sm transition-[background-color,transform] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cho-gold-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 cursor-pointer disabled:opacity-60 disabled:cursor-wait whitespace-nowrap">
                <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14"/>
                </svg>
                <span>Install</span>
              </button>
              <button type="button"
                      data-pwa-dismiss
                      aria-label="Dismiss install prompt"
                      class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-[background-color,color,transform] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 cursor-pointer shrink-0">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
            <button type="button"
                    data-pwa-dismiss
                    aria-label="Dismiss install prompt"
                    class="sm:hidden -mr-1 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-[background-color,color,transform] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 cursor-pointer shrink-0">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          <div class="mt-3 flex sm:hidden items-center justify-end gap-2">
            <button type="button"
                    data-pwa-dismiss
                    class="px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-[background-color,color,transform] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 cursor-pointer">
              Not now
            </button>
            <button type="button"
                    data-pwa-install
                    class="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-cho-blue-800 hover:bg-cho-blue-900 rounded-lg shadow-sm transition-[background-color,transform] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cho-gold-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 cursor-pointer disabled:opacity-60 disabled:cursor-wait">
              <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14"/>
              </svg>
              <span>Install App</span>
            </button>
          </div>
        </div>
      `;
    } else {
      const bodyHtml =
        mode === 'ios'
          ? `
            <p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Tap
              <svg class="inline-block w-3.5 h-3.5 mx-0.5 -mt-0.5 text-cho-blue-800 dark:text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v12m0-12 4 4m-4-4-4 4M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>
              </svg>
              <span class="font-semibold text-slate-800 dark:text-slate-100">Share</span>, then
              <span class="font-semibold text-slate-800 dark:text-slate-100">Add to Home Screen</span>.
            </p>
          `
          : `
            <p class="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Launch directly from your home screen or desktop app drawer.
            </p>
          `;

      const actionsHtml =
        mode === 'ios'
          ? `
            <div class="mt-3 flex items-center justify-end">
              <button type="button"
                      data-pwa-dismiss
                      class="px-3.5 py-2 text-xs font-semibold text-white bg-cho-blue-800 hover:bg-cho-blue-900 rounded-lg transition-[background-color,transform] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cho-blue-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 cursor-pointer">
                Got it
              </button>
            </div>
          `
          : `
            <div class="mt-3 flex items-center justify-end gap-2">
              <button type="button"
                      data-pwa-dismiss
                      class="px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-[background-color,color,transform] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 cursor-pointer">
                Not now
              </button>
              <button type="button"
                      data-pwa-install
                      class="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-cho-blue-800 hover:bg-cho-blue-900 rounded-lg shadow-sm transition-[background-color,transform] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cho-gold-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 cursor-pointer disabled:opacity-60 disabled:cursor-wait">
                <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v11m0 0-4-4m4 4 4-4M5 19h14"/>
                </svg>
                <span>Install App</span>
              </button>
            </div>
          `;

      el.innerHTML = `
        <div class="rounded-2xl bg-white dark:bg-slate-900 ring-1 ring-slate-900/10 dark:ring-white/10 shadow-[0_14px_34px_rgba(7,30,61,0.18)] p-3.5 sm:p-4">
          <div class="flex items-start gap-3">
            <img src="${iconSrc}"
                 alt="CHO Marawi Seal"
                 width="44"
                 height="44"
                 class="w-11 h-11 shrink-0 object-contain">
            <div class="min-w-0 flex-1">
              <div class="flex items-start justify-between gap-2">
                <h2 id="cho-pwa-install-title" class="text-sm font-bold text-slate-900 dark:text-white leading-snug tracking-tight">
                  Install CHO Marawi Portal
                </h2>
                <button type="button"
                        data-pwa-dismiss
                        aria-label="Dismiss install prompt"
                        class="-mt-1 -mr-1 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-[background-color,color,transform] duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 cursor-pointer shrink-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>
              ${bodyHtml}
            </div>
          </div>
          ${actionsHtml}
        </div>
      `;
    }

    el.querySelectorAll('[data-pwa-dismiss]').forEach((btn) => {
      btn.addEventListener('click', () => this.dismiss());
    });
    el.querySelector('[data-pwa-install]')?.addEventListener('click', () => this.promptInstall());

    this.escHandler = (event) => {
      if (event.key === 'Escape') this.dismiss();
    };
    document.addEventListener('keydown', this.escHandler);

    document.body.appendChild(el);
    this.bannerEl = el;

    // Trigger compositor transition on next frame
    window.requestAnimationFrame(() => {
      if (this.bannerEl !== el) return;
      el.classList.remove('opacity-0', 'translate-y-3', 'scale-[0.97]');
      el.classList.add('opacity-100', 'translate-y-0', 'scale-100');
    });
  },

  async promptInstall() {
    if (!this.deferredPrompt || this.isInstalling) return null;
    this.isInstalling = true;

    const installBtn = this.bannerEl?.querySelector('[data-pwa-install]');
    if (installBtn) installBtn.disabled = true;

    try {
      const promptEvent = this.deferredPrompt;
      this.deferredPrompt = null;
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;

      if (choice?.outcome === 'accepted') {
        this.hideBanner();
        this.setDismissed(false);
      } else {
        this.dismiss();
      }
      return choice;
    } catch (err) {
      console.warn('[CHO PWA] Install prompt failed:', err);
      this.hideBanner();
      return null;
    } finally {
      this.isInstalling = false;
      if (installBtn) installBtn.disabled = false;
    }
  },

  dismiss() {
    this.setDismissed(true);
    this.hideBanner();
  },

  hideBanner() {
    const el = this.bannerEl;
    if (!el) return;
    this.bannerEl = null;

    if (this.escHandler) {
      document.removeEventListener('keydown', this.escHandler);
      this.escHandler = null;
    }

    el.classList.remove('duration-[220ms]', 'opacity-100', 'translate-y-0', 'scale-100');
    el.classList.add('duration-[160ms]', 'opacity-0', 'translate-y-2', 'scale-[0.97]', 'pointer-events-none');

    window.setTimeout(() => {
      el.remove();
    }, 180);
  },

  removeBannerImmediate() {
    if (this.escHandler) {
      document.removeEventListener('keydown', this.escHandler);
      this.escHandler = null;
    }
    const existing = document.getElementById(BANNER_ID);
    if (existing) existing.remove();
    this.bannerEl = null;
  },
};

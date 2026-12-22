<?php
/**
 * Global Sidebar partial for CHO Marawi Portal.
 * Clean Flowbite Logo Sidebar using official CHO Marawi Logo.
 * Desktop: Left-docked (w-72).
 * Mobile: Right-side off-canvas drawer (translate-x-full to right-0).
 */
$sidebarUser = class_exists(\App\Services\AuthService::class) ? \App\Services\AuthService::user() : null;
$sidebarFullName = $sidebarUser
    ? trim(($sidebarUser['first_name'] ?? '') . ' ' . ($sidebarUser['last_name'] ?? ''))
    : 'Mark Jordan';
if ($sidebarFullName === '') {
    $sidebarFullName = $sidebarUser['full_name'] ?? ($sidebarUser['username'] ?? 'CHO User');
}
$sidebarUsername = (string) ($sidebarUser['username'] ?? 'admin');
$sidebarAvatarUrl = !empty($sidebarUser['avatar_url']) ? (string) $sidebarUser['avatar_url'] : '';
$sidebarInitial = strtoupper(substr(ltrim($sidebarFullName), 0, 1)) ?: 'M';
?>

<!-- Mobile Curved Navy Wave Header (< 640px only; desktop sidebar unchanged) -->
<header id="cho-sidebar-mobile-topbar" class="sm:hidden sticky top-0 z-[30] w-full overflow-hidden rounded-b-[24px] bg-gradient-to-br from-[#071e3d] via-[#0c2d5c] to-[#0f3a75] text-white shadow-[0_8px_24px_rgba(7,30,61,0.22)] pt-[max(0.65rem,env(safe-area-inset-top))] pb-3.5 px-4 print:hidden">
   <!-- Layered organic wave ribbons matching reference -->
   <svg aria-hidden="true" class="pointer-events-none absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 390 88">
      <path d="M180 0 C220 35, 290 12, 390 52 L390 0 Z" fill="rgba(56, 128, 224, 0.16)" />
      <path d="M-10 66 C85 28, 175 86, 285 44 C330 27, 362 42, 400 32 L400 92 L-10 92 Z" fill="rgba(26, 79, 156, 0.24)" />
      <path d="M140 88 C210 42, 305 68, 395 18 L395 88 Z" fill="rgba(11, 34, 68, 0.35)" />
   </svg>

   <div class="relative z-10 flex items-center justify-between gap-3">
      <a href="<?= url('/dashboard') ?>" class="flex items-center gap-2.5 min-w-0 cho-pressable">
         <img loading="eager" decoding="async" src="<?= asset('images/cho-logo.png') ?>" class="h-9 w-9 rounded-full ring-2 ring-white/90 bg-white object-cover shrink-0 shadow-sm" alt="CHO Logo" />
         <span class="text-[17px] font-black text-white tracking-wide uppercase truncate">CHO MARAWI</span>
      </a>

      <div class="flex items-center gap-2 shrink-0">
         <!-- Notification Bell -->
         <button id="cho-mobile-notif-btn"
                 type="button"
                 aria-controls="cho-mobile-notif-sheet"
                 aria-expanded="false"
                 aria-label="Open notifications"
                 class="relative inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-300/60 transition-colors cursor-pointer cho-pressable">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24" aria-hidden="true">
               <path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"/>
            </svg>
            <span id="cho-mobile-notif-dot" class="hidden absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-[#0c2d5c]"></span>
         </button>

         <!-- User Avatar + Chevron Trigger -->
         <button id="cho-mobile-avatar-btn"
                 type="button"
                 aria-controls="cho-mobile-account-sheet"
                 aria-expanded="false"
                 aria-label="Open account menu"
                 class="inline-flex items-center gap-1.5 py-0.5 pl-0.5 pr-1 rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-300/60 transition-colors cursor-pointer cho-pressable">
            <?php if ($sidebarAvatarUrl !== ''): ?>
               <img src="<?= e($sidebarAvatarUrl) ?>" alt="<?= e($sidebarFullName) ?>" class="w-9 h-9 rounded-full object-cover ring-2 ring-white/25 shadow-xs shrink-0" />
            <?php else: ?>
               <span class="w-9 h-9 rounded-full bg-[#8ea4e8] text-white font-bold text-sm flex items-center justify-center ring-2 ring-white/25 shadow-xs shrink-0">
                  <?= e($sidebarInitial) ?>
               </span>
            <?php endif; ?>
            <svg class="w-3.5 h-3.5 text-white/85 shrink-0" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24" aria-hidden="true">
               <path stroke-linecap="round" stroke-linejoin="round" d="m19 9-7 7-7-7"/>
            </svg>
         </button>
      </div>
   </div>
</header>

<!-- Sidebar: Desktop Left (w-72), Mobile Right Drawer (right-0 translate-x-full sm:translate-x-0 sm:left-0 sm:right-auto) -->
<aside id="logo-sidebar" class="fixed inset-y-0 right-0 sm:left-0 sm:right-auto z-[48] sm:z-40 h-dvh sm:h-auto w-72 max-w-[85vw] sm:max-w-none transition-transform duration-300 ease-in-out translate-x-full sm:translate-x-0" tabindex="-1" aria-label="Sidebar">
   <div class="relative h-full overflow-hidden bg-cho-blue-900 text-white border-s sm:border-s-0 sm:border-e border-cho-blue-800">
      <!-- Background Slideshow: CHO Building 1 & 2 (full top-to-bottom fill with 85% primary overlay) -->
      <div id="cho-sidebar-bg-slideshow" class="absolute inset-0 pointer-events-none">
         <img loading="lazy" decoding="async" id="cho-sidebar-bg-slide-1"
              src="<?= asset('images/CHO-Building.webp') ?>"
              loading="lazy" decoding="async"
              alt=""
              aria-hidden="true"
              class="absolute inset-0 w-full h-full object-cover object-center opacity-100 transition-opacity duration-700 ease-in-out" />
         <img loading="lazy" decoding="async" id="cho-sidebar-bg-slide-2"
              src="<?= asset('images/CHO-Building2.webp') ?>"
              loading="lazy" decoding="async"
              data-fallback-src="<?= asset('images/CHO-Building.webp') ?>"
              alt=""
              aria-hidden="true"
              class="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-opacity duration-700 ease-in-out" />
      </div>
      <div class="absolute inset-0 bg-cho-blue-900/85 pointer-events-none"></div>

      <div class="relative z-10 h-full px-4 py-4 sm:py-5 flex flex-col justify-between gap-3 overflow-hidden">
      <div class="flex flex-col flex-1 min-h-0">
      <!-- Header with CHO Logo and Close Button (visible on mobile) -->
      <div class="flex items-center justify-between ps-2.5 mb-4 sm:mb-6 shrink-0">
         <a href="<?= url('/dashboard') ?>" class="flex items-center">
            <img loading="lazy" decoding="async" src="<?= asset('images/cho-logo.png') ?>" class="h-8 me-3 drop-shadow-sm" alt="CHO Logo" />
            <span class="self-center text-lg text-white font-bold whitespace-nowrap tracking-tight">CHO MARAWI</span>
         </a>
         <button type="button" id="cho-sidebar-mobile-close-btn" aria-controls="logo-sidebar" class="sm:hidden text-white/80 bg-transparent hover:text-white hover:bg-white/10 rounded-base w-8 h-8 flex items-center justify-center p-1 cursor-pointer">
            <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 17.94 6M18 18 6.06 6"/></svg>
            <span class="sr-only">Close sidebar</span>
         </button>
      </div>

      <!-- Mini Smart Search above Homepage -->
      <div id="cho-sidebar-search-wrap" class="mb-3 shrink-0">
         <label for="cho-sidebar-search-input" class="sr-only">Search sidebar navigation</label>
         <div class="relative">
            <div class="absolute inset-y-0 start-0 flex items-center ps-2.5 pointer-events-none text-white/60">
               <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>
               </svg>
            </div>
            <input type="text"
                   id="cho-sidebar-search-input"
                   autocomplete="off"
                   data-i18n-placeholder="sidebar.searchPlaceholder"
                   class="block w-full ps-8 pe-7 py-2 text-xs text-white bg-white/10 border border-white/20 rounded-lg placeholder-white/60 focus:ring-2 focus:ring-white/40 focus:border-white/40 focus:bg-white/15 focus:outline-none transition-colors"
                   placeholder="Search menu (e.g. Homepage)..." />
            <button type="button"
                    id="cho-sidebar-search-clear"
                    class="hidden absolute inset-y-0 end-0 flex items-center pe-2 text-white/60 hover:text-white cursor-pointer"
                    aria-label="Clear menu search">
               <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
               </svg>
            </button>
         </div>
      </div>

      <div class="flex-1 min-h-0 overflow-y-auto pr-0.5">
      <ul id="cho-sidebar-nav-list" class="space-y-2 font-medium pb-2">
         <!-- Homepage (Formerly Dashboard) -->
         <li id="cho-sidebar-item-dashboard" data-sidebar-parent="Portal">
            <a href="<?= url('/dashboard') ?>" id="cho-sidebar-link-dashboard" data-tooltip-target="cho-sidebar-tip-dashboard" data-tooltip-placement="right" class="flex items-center px-3 py-2 text-white/95 rounded-base hover:bg-white/10 hover:text-white group transition-colors">
               <svg id="cho-sidebar-icon-dashboard" class="w-5 h-5 text-white/90 transition duration-75 group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m4 12 8-8 8 8M6 10.5V19a1 1 0 0 0 1 1h3v-3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3h3a1 1 0 0 0 1-1v-8.5"/>
               </svg>
               <span id="cho-sidebar-text-dashboard" data-i18n="sidebar.homepage" class="ms-3 text-sm font-semibold">Homepage</span>
            </a>
         </li>

         <!-- NIP Program Info Multi-level Dropdown (Role Based) -->
         <li id="cho-sidebar-item-nip-system">
            <button type="button" id="cho-nip-dropdown-btn" data-collapse-toggle="cho-nip-dropdown-menu" aria-controls="cho-nip-dropdown-menu" aria-expanded="false" class="flex items-center justify-between gap-2 w-full px-3 py-2 text-white/95 rounded-base hover:bg-white/10 hover:text-white group transition-colors cursor-pointer">
               <div class="flex items-center min-w-0">
                  <svg id="cho-sidebar-icon-nip" class="shrink-0 w-5 h-5 text-white/90 transition duration-75 group-hover:hidden group-aria-expanded:hidden" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                     <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2m14 0V9a2 2 0 0 0-2-2M5 11V9a2 2 0 0 1 2-2m0 0V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2M7 7h10"/>
                  </svg>
                  <svg id="cho-sidebar-icon-nip-active" class="hidden shrink-0 w-5 h-5 text-white transition duration-75 group-hover:block group-aria-expanded:block" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                     <path d="M5 10a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2H5Z"/>
                     <path d="M7 6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2H7Z"/>
                     <path fill-rule="evenodd" d="M3 13a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Z" clip-rule="evenodd"/>
                  </svg>
                  <span data-i18n="sidebar.nipInfo" class="ms-3 text-[13px] sm:text-sm font-semibold truncate">NIP Program Info</span>
               </div>
               <svg id="cho-nip-dropdown-chevron" class="shrink-0 w-4 h-4 transition-transform duration-200 cho-dropdown-chevron group-aria-expanded:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/>
               </svg>
            </button>

            <!-- NIP Submenu Items -->
            <ul id="cho-nip-dropdown-menu" class="hidden py-1 pl-6 space-y-1">
               <li id="cho-sidebar-subitem-nip-dash" data-sidebar-parent="NIP Program Info">
                  <a href="<?= url('/frontend/pages/NIP/dashboard/') ?>" id="cho-sidebar-link-nip-dash" data-tooltip-target="cho-sidebar-tip-nip-dash" data-tooltip-placement="right" class="flex items-center p-2 text-xs font-semibold text-white/90 rounded-base hover:bg-white/10 hover:text-white transition-colors group">
                     <svg id="cho-sidebar-icon-nip-dash" class="w-4 h-4 me-2 shrink-0 text-white/85 transition duration-75 group-hover:hidden" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6.025A7.5 7.5 0 1 0 17.975 14H10V6.025Z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.5 3c-.169 0-.334.014-.5.025V11h7.975c.011-.166.025-.331.025-.5A7.5 7.5 0 0 0 13.5 3Z"/>
                     </svg>
                     <svg id="cho-sidebar-icon-nip-dash-solid" class="hidden w-4 h-4 me-2 shrink-0 text-white transition duration-75 group-hover:block" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M13.5 2c-.178 0-.356.013-.492.022l-.074.005a1 1 0 0 0-.934.998V11a1 1 0 0 0 1 1h7.975a1 1 0 0 0 .998-.934l.005-.074A7.04 7.04 0 0 0 22 10.5 8.5 8.5 0 0 0 13.5 2Z"/>
                        <path d="M11 6.025a1 1 0 0 0-1.065-.998 8.5 8.5 0 1 0 9.038 9.039A1 1 0 0 0 17.975 13H11V6.025Z"/>
                     </svg>
                     <span data-i18n="sidebar.dashboard" class="truncate">Dashboard</span>
                  </a>
               </li>
               <li id="cho-sidebar-subitem-nip-population" data-sidebar-parent="NIP Program Info">
                  <button type="button" id="cho-sidebar-link-nip-population" data-collapse-toggle="cho-nip-pop-submenu" aria-controls="cho-nip-pop-submenu" aria-expanded="false" class="flex items-center justify-between gap-2 w-full p-2 text-xs font-semibold text-white/90 rounded-base hover:bg-white/10 hover:text-white transition-colors group cursor-pointer">
                     <span class="flex items-center min-w-0">
                        <svg id="cho-sidebar-icon-nip-population" class="w-4 h-4 me-2 shrink-0 text-white/85 transition duration-75 group-hover:hidden group-aria-expanded:hidden" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                           <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/>
                           <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.8 13.938h-.011a7 7 0 1 0-11.464.144h-.016l.14.171c.1.127.2.251.3.371L12 21l5.13-6.248c.194-.209.374-.429.54-.659l.13-.155Z"/>
                        </svg>
                        <svg id="cho-sidebar-icon-nip-population-active" class="hidden w-4 h-4 me-2 shrink-0 text-white transition duration-75 group-hover:block group-aria-expanded:block" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                           <path fill-rule="evenodd" d="M11.906 1.994a8.002 8.002 0 0 1 8.09 8.421 7.996 7.996 0 0 1-1.297 3.957.996.996 0 0 1-.133.204l-.108.129c-.178.243-.37.477-.573.699l-5.112 6.224a1 1 0 0 1-1.545 0L5.982 15.26l-.002-.002a18.146 18.146 0 0 1-.309-.38l-.133-.163a.999.999 0 0 1-.13-.202 7.995 7.995 0 0 1 6.498-12.518ZM15 9.997a3 3 0 1 1-5.999 0 3 3 0 0 1 5.999 0Z" clip-rule="evenodd"/>
                        </svg>
                        <span data-i18n="sidebar.marawiPop" class="truncate">Marawi Population</span>
                     </span>
                     <svg class="shrink-0 w-3.5 h-3.5 transition-transform duration-200 cho-dropdown-chevron group-aria-expanded:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/>
                     </svg>
                  </button>
                  <ul id="cho-nip-pop-submenu" class="hidden py-1 pl-4 space-y-1">
                     <li id="cho-sidebar-subitem-nip-population-local" data-sidebar-parent="NIP Program Info">
                        <a href="<?= url('/frontend/pages/NIP/population/') ?>" id="cho-sidebar-link-nip-population-local" class="flex items-center justify-between gap-1.5 p-2 text-xs font-semibold text-white/90 rounded-base hover:bg-white/10 hover:text-white transition-colors group">
                           <span class="flex items-center min-w-0">
                              <svg id="cho-sidebar-icon-nip-population-local" class="w-3.5 h-3.5 me-2 shrink-0 text-emerald-300" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                 <path d="M10.707 2.293a1 1 0 0 0-1.414 0l-7 7a1 1 0 0 0 1.414 1.414L4 10.414V17a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-6.586l.293.293a1 1 0 0 0 1.414-1.414l-7-7Z"/>
                              </svg>
                              <span data-i18n="sidebar.local" class="truncate">Local</span>
                           </span>
                           <span data-i18n="sidebar.priority" class="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-emerald-600 text-white shadow-2xs">Priority</span>
                        </a>
                     </li>
                     <li id="cho-sidebar-subitem-nip-population-region" data-sidebar-parent="NIP Program Info">
                        <a href="<?= url('/frontend/pages/NIP/region/') ?>" id="cho-sidebar-link-nip-population-region" class="flex items-center p-2 text-xs font-semibold text-white/90 rounded-base hover:bg-white/10 hover:text-white transition-colors group">
                           <svg id="cho-sidebar-icon-nip-population-region" class="w-3.5 h-3.5 me-2 shrink-0 text-sky-300" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                              <path fill-rule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM4.332 8.027a6.012 6.012 0 0 1 1.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 0 1 9 7.5V8a2 2 0 0 0 4 0 2 2 0 0 1 1.523-1.943A5.977 5.977 0 0 1 16 10c0 .34-.028.675-.083 1H15a2 2 0 0 0-2 2v2.197A5.973 5.973 0 0 1 10 16v-2a2 2 0 0 0-2-2 2 2 0 0 1-2-2 2 2 0 0 0-1.668-1.973Z" clip-rule="evenodd"/>
                           </svg>
                           <span data-i18n="sidebar.regional" class="truncate">Regional</span>
                        </a>
                     </li>
                  </ul>
               </li>
               <li id="cho-sidebar-subitem-nip-stock" data-sidebar-parent="NIP Program Info">
                  <a href="#" id="cho-sidebar-link-nip-stock" data-tooltip-target="cho-sidebar-tip-nip-stock" data-tooltip-placement="right" class="flex items-center p-2 text-xs font-semibold text-white/90 rounded-base hover:bg-white/10 hover:text-white transition-colors group">
                     <svg id="cho-sidebar-icon-nip-stock" class="w-4 h-4 me-2 shrink-0 text-white/85 transition duration-75 group-hover:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                     </svg>
                     <svg id="cho-sidebar-icon-nip-stock-solid" class="hidden w-4 h-4 me-2 shrink-0 text-white transition duration-75 group-hover:block" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12.378 1.602a1 1 0 0 0-.756 0L3 5.29v2.078l9 3.857 9-3.857V5.29l-8.622-3.688Z"/>
                        <path d="M3 9.54v7.905a1 1 0 0 0 .566.901L11 21.84v-9.035L3 9.54Z"/>
                        <path d="M13 21.84l7.434-3.494A1 1 0 0 0 21 17.445V9.54l-8 3.265v9.035Z"/>
                     </svg>
                     <span data-i18n="sidebar.vaccineStock" class="truncate">Vaccine Stock Log</span>
                  </a>
               </li>
            </ul>
         </li>

         <!-- NIP Program Inputs Multi-level Dropdown (Database-Driven) -->
         <li id="cho-sidebar-item-nip-system2">
            <button type="button" id="cho-nip-dropdown-btn2" data-collapse-toggle="cho-nip-dropdown-menu2" aria-controls="cho-nip-dropdown-menu2" aria-expanded="false" class="flex items-center justify-between gap-2 w-full px-3 py-2 text-white/95 rounded-base hover:bg-white/10 hover:text-white group transition-colors cursor-pointer">
               <div class="flex items-center min-w-0">
                  <svg id="cho-sidebar-icon-nip2" class="shrink-0 w-5 h-5 text-white/90 transition duration-75 group-hover:hidden group-aria-expanded:hidden" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                     <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 6c0 1.657-3.134 3-7 3S5 7.657 5 6m14 0c0-1.657-3.134-3-7-3S5 4.343 5 6m14 0v6M5 6v6m0 0c0 1.657 3.134 3 7 3s7-1.343 7-3M5 12v6c0 1.657 3.134 3 7 3s7-1.343 7-3v-6"/>
                  </svg>
                  <svg id="cho-sidebar-icon-nip2-active" class="hidden shrink-0 w-5 h-5 text-white transition duration-75 group-hover:block group-aria-expanded:block" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                     <path d="M12 7.205c4.418 0 8-1.165 8-2.602C20 3.165 16.418 2 12 2S4 3.165 4 4.603c0 1.437 3.582 2.602 8 2.602ZM12 22c4.963 0 8-1.686 8-2.603v-4.404c-.052.032-.112.06-.165.09a7.75 7.75 0 0 1-.745.387c-.193.088-.394.173-.6.253-.063.024-.124.05-.189.073a18.934 18.934 0 0 1-6.3.998c-2.135.027-4.26-.31-6.3-.998-.065-.024-.126-.05-.189-.073a10.143 10.143 0 0 1-.852-.373 7.75 7.75 0 0 1-.493-.267c-.053-.03-.113-.058-.165-.09v4.404C4 20.315 7.037 22 12 22Zm7.09-13.928a9.91 9.91 0 0 1-.6.253c-.063.025-.124.05-.189.074a18.935 18.935 0 0 1-6.3.998c-2.135.027-4.26-.31-6.3-.998-.065-.024-.126-.05-.189-.074a10.163 10.163 0 0 1-.852-.372 7.816 7.816 0 0 1-.493-.268c-.055-.03-.115-.058-.167-.09V12c0 .917 3.037 2.603 8 2.603s8-1.686 8-2.603V7.596c-.052.031-.112.059-.165.09a7.816 7.816 0 0 1-.745.386Z"/>
                  </svg>
                  <span data-i18n="sidebar.nipInputs" class="ms-3 text-[13px] sm:text-sm font-semibold truncate">NIP Program Inputs</span>
               </div>
               <svg id="cho-nip-dropdown-chevron2" class="shrink-0 w-4 h-4 transition-transform duration-200 cho-dropdown-chevron group-aria-expanded:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 9-7 7-7-7"/>
               </svg>
            </button>

            <!-- NIP2 Submenu Items -->
            <ul id="cho-nip-dropdown-menu2" class="hidden py-1 pl-6 space-y-1">
               <li id="cho-sidebar-subitem-nip-newborns" data-sidebar-parent="NIP Program Inputs">
                  <a href="<?= url('/frontend/pages/NIP/newborns/') ?>" id="cho-sidebar-link-nip-newborns" data-tooltip-target="cho-sidebar-tip-nip-newborns" data-tooltip-placement="right" class="flex items-center p-2 text-xs font-semibold text-white/90 rounded-base hover:bg-white/10 hover:text-white transition-colors group">
                     <svg id="cho-sidebar-icon-nip-newborns" class="w-4 h-4 me-2 shrink-0 text-white/85 transition duration-75 group-hover:hidden" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M6 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                        <path d="M16 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                        <path d="M2 5h2.5l1.632 4.897a6 6 0 0 0 5.693 4.103h2.675a5.5 5.5 0 0 0 0 -11h-.5v6" />
                        <path d="M6 9h14" />
                        <path d="M9 17l1 -3" />
                        <path d="M16 14l1 3" />
                     </svg>
                     <svg id="cho-sidebar-icon-nip-newborns-solid" class="hidden w-4 h-4 me-2 shrink-0 text-white transition duration-75 group-hover:block" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.5 2a6.5 6.5 0 0 1 0 13h-3.68a6.97 6.97 0 0 1-4.88-2.01l-1.57 2.86 1.75.44A3 3 0 1 1 5 19a3 3 0 0 1 1.78-2.74L4.2 10H3a1 1 0 1 1 0-2h2.5a1 1 0 0 1 .93.64L7.2 10.6A4.99 4.99 0 0 0 10.82 13h2.68V4a4.5 4.5 0 0 0-3.79 2.08A1 1 0 0 1 8.03 5 6.49 6.49 0 0 1 14.5 2ZM18 16a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z"/>
                     </svg>
                     <span data-i18n="sidebar.newborns" class="truncate">Newborns Baby</span>
                  </a>
               </li>
               <li id="cho-sidebar-subitem-nip-reports" data-sidebar-parent="NIP Program Inputs">
                  <a href="<?= url('/frontend/pages/NIP/quarterly/') ?>" id="cho-sidebar-link-nip-reports" data-tooltip-target="cho-sidebar-tip-nip-reports" data-tooltip-placement="right" class="flex items-center p-2 text-xs font-semibold text-white/90 rounded-base hover:bg-white/10 hover:text-white transition-colors group">
                     <svg id="cho-sidebar-icon-nip-reports" class="w-4 h-4 me-2 shrink-0 text-white/85 transition duration-75 group-hover:hidden" aria-hidden="true" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                     </svg>
                     <svg id="cho-sidebar-icon-nip-reports-solid" class="hidden w-4 h-4 me-2 shrink-0 text-white transition duration-75 group-hover:block" aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                        <path fill-rule="evenodd" d="M9 2.221V7H4.221a2 2 0 0 1 .365-.5L8.5 2.586A2 2 0 0 1 9 2.22ZM11 2v5a2 2 0 0 1-2 2H4v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-7ZM8 13a1 1 0 0 1 1-1h6a1 1 0 1 1 0 2H9a1 1 0 0 1-1-1Zm0 4a1 1 0 0 1 1-1h6a1 1 0 1 1 0 2H9a1 1 0 0 1-1-1Z" clip-rule="evenodd"/>
                     </svg>
                     <span data-i18n="sidebar.quarterlyReports" class="truncate">Quarterly Reports</span>
                  </a>
               </li>
            </ul>
         </li>

         <li id="cho-sidebar-item-logger">
            <a href="<?= url('/frontend/pages/logger/') ?>" id="cho-sidebar-link-logger" class="flex items-center px-3 py-2 text-white/95 rounded-base hover:bg-white/10 hover:text-white group transition-colors">
               <svg id="cho-sidebar-icon-logger-outline" class="shrink-0 w-5 h-5 text-white/90 transition duration-75 group-hover:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <title>logs</title>
                  <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4.5"/>
                  <path d="M15 3H9a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Z"/>
                  <path d="M16 5h1a2 2 0 0 1 2 2v5"/>
                  <path d="M9 10h6"/>
                  <path d="M9 14h3"/>
                  <circle cx="17.5" cy="17.5" r="3.5"/>
                  <path d="M17.5 16v1.5l1 1"/>
               </svg>
               <svg id="cho-sidebar-icon-logger-solid" class="hidden shrink-0 w-5 h-5 text-white transition duration-75 group-hover:block" fill="currentColor" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <title>logs</title>
                  <path d="M0 24q0 0.832 0.576 1.44t1.44 0.576h1.984q0 2.496 1.76 4.224t4.256 1.76h6.688q-2.144-1.504-3.456-4h-3.232q-0.832 0-1.44-0.576t-0.576-1.408v-20q0-0.832 0.576-1.408t1.44-0.608h16q0.8 0 1.408 0.608t0.576 1.408v7.232q2.496 1.312 4 3.456v-10.688q0-2.496-1.76-4.256t-4.224-1.76h-16q-2.496 0-4.256 1.76t-1.76 4.256h-1.984q-0.832 0-1.44 0.576t-0.576 1.408 0.576 1.44 1.44 0.576h1.984v4h-1.984q-0.832 0-1.44 0.576t-0.576 1.408 0.576 1.44 1.44 0.576h1.984v4h-1.984q-0.832 0-1.44 0.576t-0.576 1.408zM10.016 24h2.080q0-0.064-0.032-0.416t-0.064-0.576 0.064-0.544 0.032-0.448h-2.080v1.984zM10.016 20h2.464q0.288-1.088 0.768-1.984h-3.232v1.984zM10.016 16h4.576q0.992-1.216 2.112-1.984h-6.688v1.984zM10.016 12h16v-1.984h-16v1.984zM10.016 8h16v-1.984h-16v1.984zM14.016 23.008q0 1.824 0.704 3.488t1.92 2.88 2.88 1.92 3.488 0.704 3.488-0.704 2.88-1.92 1.92-2.88 0.704-3.488-0.704-3.488-1.92-2.88-2.88-1.92-3.488-0.704-3.488 0.704-2.88 1.92-1.92 2.88-0.704 3.488zM18.016 23.008q0-2.080 1.44-3.52t3.552-1.472 3.52 1.472 1.472 3.52q0 2.080-1.472 3.52t-3.52 1.472-3.552-1.472-1.44-3.52zM22.016 23.008q0 0.416 0.288 0.704t0.704 0.288h1.984q0.416 0 0.704-0.288t0.32-0.704-0.32-0.704-0.704-0.288h-0.992v-0.992q0-0.416-0.288-0.704t-0.704-0.32-0.704 0.32-0.288 0.704v1.984z"></path>
               </svg>
               <span id="cho-sidebar-label-logger" data-i18n="sidebar.activityLogger" class="flex-1 ms-3 whitespace-nowrap text-sm font-semibold">Activity Logger</span>
               <span id="cho-sidebar-logger-badge" class="inline-flex items-center justify-center min-w-5 h-5 px-1.5 ms-2 text-xs font-bold text-cho-blue-950 bg-sky-200 border border-sky-300 rounded-full">0</span>
            </a>
         </li>
         <li id="cho-sidebar-item-exports">
            <a href="<?= url('/frontend/pages/exports/') ?>" id="cho-sidebar-link-exports" class="flex items-center px-3 py-2 text-white/95 rounded-base hover:bg-white/10 hover:text-white group transition-colors">
               <svg id="cho-sidebar-icon-exports-outline" class="shrink-0 w-5 h-5 text-white/90 transition duration-75 group-hover:hidden" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" stroke-linejoin="round" stroke-width="2" d="M16.444 18H19a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h2.556M17 11V5a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v6h10ZM7 15h10v4a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-4Z"/>
               </svg>
               <svg id="cho-sidebar-icon-exports-solid" class="hidden shrink-0 w-5 h-5 text-white/90 transition duration-75 group-hover:block group-hover:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path fill-rule="evenodd" d="M8 3a2 2 0 0 0-2 2v3h12V5a2 2 0 0 0-2-2H8Zm-3 7a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h1v-4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v4h1a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2H5Zm4 11a1 1 0 0 1-1-1v-4h8v4a1 1 0 0 1-1 1H9Z" clip-rule="evenodd"/>
               </svg>
               <span id="cho-sidebar-label-exports" data-i18n="sidebar.exportsData" class="flex-1 ms-3 whitespace-nowrap text-sm font-semibold">Exports Data</span>
            </a>
         </li>
         <li id="cho-sidebar-item-users">
            <a href="#" id="cho-sidebar-link-users" class="flex items-center px-3 py-2 text-white/95 rounded-base hover:bg-white/10 hover:text-white group transition-colors">
               <svg id="cho-sidebar-icon-users" class="shrink-0 w-5 h-5 text-white/90 transition duration-75 group-hover:hidden" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M16 19h4a1 1 0 0 0 1-1v-1a3 3 0 0 0-3-3h-2m-2.236-4a3 3 0 1 0 0-4M3 18v-1a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Zm8-10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>
               <svg id="cho-sidebar-icon-users-solid" class="hidden shrink-0 w-5 h-5 text-white transition duration-75 group-hover:block" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 6a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm-1.5 8a4 4 0 0 0-4 4 2 2 0 0 0 2 2h7a2 2 0 0 0 2-2 4 4 0 0 0-4-4h-3Zm6.82-3.096a5.51 5.51 0 0 0-2.797-6.293 3.5 3.5 0 1 1 2.796 6.292ZM19.5 18h.5a2 2 0 0 0 2-2 4 4 0 0 0-4-4h-1.1a5.503 5.503 0 0 1-.471.762A5.998 5.998 0 0 1 19.5 18ZM4 7.5a3.5 3.5 0 0 1 5.477-2.889 5.5 5.5 0 0 0-2.796 6.293A3.501 3.501 0 0 1 4 7.5ZM7.1 12H6a4 4 0 0 0-4 4 2 2 0 0 0 2 2h.5a5.998 5.998 0 0 1 3.071-5.238A5.505 5.505 0 0 1 7.1 12Z" clip-rule="evenodd"/></svg>
               <span data-i18n="sidebar.users" class="flex-1 ms-3 whitespace-nowrap text-sm font-semibold">Users</span>
            </a>
         </li>
      </ul>
      </div>
      </div>

      <!-- Bottom Utility Links & Expandable User Profile Section -->
      <div id="cho-sidebar-bottom-section" class="shrink-0 pt-2 space-y-2">
         <!-- Trimmed Sidebar Bottom-Left Offline Banner (shown when bottom-center banner was dismissed, 5-day cookie) -->
         <div id="cho-sidebar-offline-banner"
              role="alert"
              data-tooltip-target="cho-sidebar-offline-tooltip"
              data-tooltip-placement="top"
              class="hidden w-full px-3 py-2 text-white bg-rose-600/95 border border-rose-400/70 rounded-xl shadow-md opacity-80 hover:opacity-100 transition-all duration-200 cursor-help">
            <div class="flex items-center justify-between gap-2">
               <div class="flex items-center gap-2 min-w-0">
                  <svg class="w-4 h-4 shrink-0 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                     <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01M5.07 19h13.86c1.54 0 2.5-1.67 1.73-3L13.73 4c-.77-1.33-2.69-1.33-3.46 0L3.34 16c-.77 1.33.19 3 1.73 3z"/>
                  </svg>
                  <div class="min-w-0 leading-tight">
                     <p class="text-[11px] font-bold text-white truncate">Offline Mode</p>
                     <p id="cho-sidebar-offline-msg" class="text-[10px] text-rose-100 truncate">Saved to IndexedDB</p>
                  </div>
               </div>
               <button type="button"
                       id="cho-sidebar-offline-close"
                       data-tooltip-target="cho-sidebar-offline-close-tooltip"
                       data-tooltip-placement="top"
                       aria-label="Dismiss sidebar offline notice"
                       class="shrink-0 text-rose-100 hover:text-white hover:bg-rose-700/80 rounded-lg p-1 transition-colors cursor-pointer">
                  <svg class="w-3 h-3" fill="none" viewBox="0 0 14 14"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/></svg>
               </button>
            </div>
         </div>

         <!-- Settings & Contact Support (temporarily hidden when User Profile menu is expanded) -->
         <ul id="cho-sidebar-bottom-links" class="space-y-1 font-medium">
            <li id="cho-sidebar-item-settings">
               <a href="<?= url('/frontend/pages/settings/') ?>" id="cho-sidebar-link-settings" class="flex items-center px-3 py-2 text-white/90 rounded-lg hover:bg-white/10 hover:text-white group transition-colors">
                  <svg class="w-5 h-5 shrink-0 text-white/85 group-hover:hidden group-aria-current:hidden" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                     <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.529 9.988a2.502 2.502 0 1 1 5 .191A2.441 2.441 0 0 1 12 12.582V14m-.01 3.008H12M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
                  </svg>
                  <svg class="hidden w-5 h-5 shrink-0 text-white group-hover:block" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                     <path fill-rule="evenodd" d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm9.008-3.018a1.502 1.502 0 0 1 2.522 1.159v.024a1.44 1.44 0 0 1-1.493 1.418 1 1 0 0 0-1.037.999V14a1 1 0 1 0 2 0v-.539a3.44 3.44 0 0 0 2.529-3.256 3.502 3.502 0 0 0-7-.255 1 1 0 0 0 2 .076c.014-.398.187-.774.48-1.044Zm.982 7.026a1 1 0 1 0 0 2H12a1 1 0 1 0 0-2h-.01Z" clip-rule="evenodd"/>
                  </svg>
                  <span data-i18n="sidebar.settings" class="ms-3 text-sm font-semibold">Settings</span>
               </a>
            </li>
            <li id="cho-sidebar-item-support">
               <a href="#" id="cho-sidebar-link-support" class="flex items-center px-3 py-2 text-white/90 rounded-lg hover:bg-white/10 hover:text-white group transition-colors">
                  <svg class="w-5 h-5 shrink-0 text-white/85 group-hover:hidden" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 422.491 422.491" fill="none" stroke="currentColor" stroke-width="14" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
                     <path d="M338.594,289.207c-36.805,0-66.641,29.836-66.641,66.641c0,36.808,29.836,66.644,66.641,66.644c36.807,0,66.643-29.836,66.643-66.644C405.235,319.043,375.399,289.207,338.594,289.207z M381.889,388.121l-10.424,10.423c-0.855,0.858-2.252,0.858-3.108,0l-20.532-20.533l-0.779,0.777c-0.858,0.858-2.25,0.858-3.108,0l-4.979-4.979c-0.856-0.857-0.856-2.251,0-3.109l5.104-5.104l-4.543-4.544l-11.429,11.432c2.123,6.051,0.771,13.062-4.059,17.892c-3.271,3.27-7.615,5.059-12.24,5.04c-0.396-0.003-0.771-0.163-1.037-0.435c-0.135-0.137-0.246-0.298-0.321-0.48c-0.228-0.551-0.101-1.187,0.321-1.606l4.799-4.802l-2.866-10.707l-10.706-2.868l-4.803,4.802c-0.422,0.422-1.057,0.549-1.605,0.319c-0.551-0.227-0.912-0.764-0.914-1.357c-0.021-4.624,1.771-8.972,5.037-12.239c4.832-4.829,11.842-6.183,17.895-4.058l11.429-11.431l-15.086-15.084l-10.685-6.877l-4.766-8.412l5.041-5.039l8.409,4.767l6.879,10.684l15.084,15.084l10.229-10.229c-2.123-6.052-0.771-13.063,4.06-17.894c3.271-3.269,7.614-5.058,12.239-5.039c0.597,0.004,1.132,0.362,1.359,0.914c0.227,0.554,0.1,1.188-0.322,1.607l-4.801,4.801l2.869,10.708l10.707,2.868l4.803-4.801c0.42-0.423,1.055-0.55,1.604-0.321c0.551,0.228,0.91,0.763,0.914,1.357c0.021,4.625-1.771,8.972-5.036,12.24c-4.832,4.829-11.843,6.184-17.896,4.06l-10.229,10.229l4.541,4.544l5.104-5.104c0.859-0.859,2.252-0.859,3.111,0l4.977,4.977c0.859,0.859,0.859,2.253,0,3.111l-0.776,0.776l20.532,20.532C382.749,385.869,382.749,387.262,381.889,388.121z"/>
                     <path d="M303.637,280.498l-40.977-16.338l-19.881-16.748c-5.25-4.438-13.004-4.109-17.873,0.731l-27.639,27.48l-27.717-27.492c-4.873-4.832-12.617-5.145-17.863-0.722l-19.879,16.748l-84.894,33.854c-27.336,10.886-27.314,107.693-29.66,116.579h261.183c-15.414-14.857-25.032-35.692-25.032-58.745C253.403,321.956,274.167,292.829,303.637,280.498z"/>
                     <path d="M100.042,160.169l15.943-0.04c9.848,51.453,44.795,80.728,81.27,80.728c36.475,0,57.666-17.339,71.719-49.293c-10.729,8.416-26.324,16.114-48.135,17.704c-2.004,2.985-5.41,4.951-9.277,4.951h-10.188c-6.168,0-11.166-4.999-11.166-11.167s4.998-11.167,11.166-11.167h10.188c3.613,0,6.814,1.723,8.855,4.383c35.068-2.815,51.559-24.083,58.135-36.091l15.916-0.006c9.746,0,17.646-7.903,17.646-17.646v-39.996c0-6.246-3.254-11.723-8.152-14.859C298.067,38.434,252.464,0,197.255,0S96.444,38.434,90.55,87.668c-4.898,3.137-8.152,8.613-8.152,14.859v39.996C82.396,152.265,90.295,160.169,100.042,160.169z M197.254,19.999c43.453,0,79.592,28.656,86.254,66.041c-2.082,0.791-3.971,1.959-5.59,3.429c-10.406-32.855-40.471-52.385-80.664-52.385c-40.193,0-70.275,19.519-80.695,52.357c-1.611-1.456-3.49-2.616-5.559-3.401C117.663,48.655,153.801,19.999,197.254,19.999z"/>
                  </svg>
                  <svg class="hidden w-5 h-5 shrink-0 text-white group-hover:block" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 422.491 422.491" fill="currentColor" aria-hidden="true">
                     <path d="M338.594,289.207c-36.805,0-66.641,29.836-66.641,66.641c0,36.808,29.836,66.644,66.641,66.644c36.807,0,66.643-29.836,66.643-66.644C405.235,319.043,375.399,289.207,338.594,289.207z M381.889,388.121l-10.424,10.423c-0.855,0.858-2.252,0.858-3.108,0l-20.532-20.533l-0.779,0.777c-0.858,0.858-2.25,0.858-3.108,0l-4.979-4.979c-0.856-0.857-0.856-2.251,0-3.109l5.104-5.104l-4.543-4.544l-11.429,11.432c2.123,6.051,0.771,13.062-4.059,17.892c-3.271,3.27-7.615,5.059-12.24,5.04c-0.396-0.003-0.771-0.163-1.037-0.435c-0.135-0.137-0.246-0.298-0.321-0.48c-0.228-0.551-0.101-1.187,0.321-1.606l4.799-4.802l-2.866-10.707l-10.706-2.868l-4.803,4.802c-0.422,0.422-1.057,0.549-1.605,0.319c-0.551-0.227-0.912-0.764-0.914-1.357c-0.021-4.624,1.771-8.972,5.037-12.239c4.832-4.829,11.842-6.183,17.895-4.058l11.429-11.431l-15.086-15.084l-10.685-6.877l-4.766-8.412l5.041-5.039l8.409,4.767l6.879,10.684l15.084,15.084l10.229-10.229c-2.123-6.052-0.771-13.063,4.06-17.894c3.271-3.269,7.614-5.058,12.239-5.039c0.597,0.004,1.132,0.362,1.359,0.914c0.227,0.554,0.1,1.188-0.322,1.607l-4.801,4.801l2.869,10.708l10.707,2.868l4.803-4.801c0.42-0.423,1.055-0.55,1.604-0.321c0.551,0.228,0.91,0.763,0.914,1.357c0.021,4.625-1.771,8.972-5.036,12.24c-4.832,4.829-11.843,6.184-17.896,4.06l-10.229,10.229l4.541,4.544l5.104-5.104c0.859-0.859,2.252-0.859,3.111,0l4.977,4.977c0.859,0.859,0.859,2.253,0,3.111l-0.776,0.776l20.532,20.532C382.749,385.869,382.749,387.262,381.889,388.121z"/>
                     <path d="M303.637,280.498l-40.977-16.338l-19.881-16.748c-5.25-4.438-13.004-4.109-17.873,0.731l-27.639,27.48l-27.717-27.492c-4.873-4.832-12.617-5.145-17.863-0.722l-19.879,16.748l-84.894,33.854c-27.336,10.886-27.314,107.693-29.66,116.579h261.183c-15.414-14.857-25.032-35.692-25.032-58.745C253.403,321.956,274.167,292.829,303.637,280.498z"/>
                     <path d="M100.042,160.169l15.943-0.04c9.848,51.453,44.795,80.728,81.27,80.728c36.475,0,57.666-17.339,71.719-49.293c-10.729,8.416-26.324,16.114-48.135,17.704c-2.004,2.985-5.41,4.951-9.277,4.951h-10.188c-6.168,0-11.166-4.999-11.166-11.167s4.998-11.167,11.166-11.167h10.188c3.613,0,6.814,1.723,8.855,4.383c35.068-2.815,51.559-24.083,58.135-36.091l15.916-0.006c9.746,0,17.646-7.903,17.646-17.646v-39.996c0-6.246-3.254-11.723-8.152-14.859C298.067,38.434,252.464,0,197.255,0S96.444,38.434,90.55,87.668c-4.898,3.137-8.152,8.613-8.152,14.859v39.996C82.396,152.265,90.295,160.169,100.042,160.169z M197.254,19.999c43.453,0,79.592,28.656,86.254,66.041c-2.082,0.791-3.971,1.959-5.59,3.429c-10.406-32.855-40.471-52.385-80.664-52.385c-40.193,0-70.275,19.519-80.695,52.357c-1.611-1.456-3.49-2.616-5.559-3.401C117.663,48.655,153.801,19.999,197.254,19.999z"/>
                  </svg>
                  <span data-i18n="sidebar.contactSupport" class="ms-3 text-sm font-semibold">Contact Support</span>
               </a>
            </li>
         </ul>

         <!-- In-Sidebar Expandable User Profile Card & Menu -->
         <div id="cho-sidebar-user-card" class="pt-2 border-t border-white/10">
            <!-- Expanded Inline Menu (compact, shown inside sidebar while hiding bottom links) -->
            <div id="cho-sidebar-user-menu" class="hidden mb-1.5 rounded-lg bg-white text-slate-800 shadow-lg border border-slate-200 overflow-hidden" role="menu" aria-label="User menu">
               <div class="p-1 space-y-0.5 text-xs font-medium">
                  <a href="#" role="menuitem" class="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-slate-700 hover:bg-slate-100 hover:text-cho-blue-900 transition-colors">
                     <svg class="w-3.5 h-3.5 text-slate-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065Z"/>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
                     </svg>
                     <span data-i18n="sidebar.accountSettings">Account Settings</span>
                  </a>
                  <a href="#" role="menuitem" class="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-slate-700 hover:bg-slate-100 hover:text-cho-blue-900 transition-colors">
                     <svg class="w-3.5 h-3.5 text-slate-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0 1 18 14.158V11a6.002 6.002 0 0 0-4-5.659V5a2 2 0 1 0-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 1 1-6 0v-1m6 0H9"/>
                     </svg>
                     <span data-i18n="sidebar.notifications">Notifications</span>
                  </a>
                  <div class="my-0.5 border-t border-slate-100"></div>
                  <a href="#" id="cho-logout-btn" role="menuitem" class="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-rose-600 hover:bg-rose-50 hover:text-rose-700 font-semibold transition-colors">
                     <svg class="w-3.5 h-3.5 text-rose-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1"/>
                     </svg>
                     <span data-i18n="sidebar.logout">Log out</span>
                  </a>
               </div>
            </div>

            <!-- Trigger Button (Full Name + Username + Flowbite Placeholder Avatar) -->
            <button type="button"
                    id="cho-sidebar-user-trigger"
                    aria-expanded="false"
                    aria-controls="cho-sidebar-user-menu"
                    class="w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 focus:outline-none focus:ring-2 focus:ring-white/40 transition-colors cursor-pointer text-left">
               <div class="flex items-center gap-2.5 min-w-0">
                  <?php if ($sidebarAvatarUrl !== ''): ?>
                     <img class="w-10 h-10 rounded-full object-cover shrink-0 ring-1 ring-white/25" src="<?= e($sidebarAvatarUrl) ?>" alt="<?= e($sidebarFullName) ?>" />
                  <?php else: ?>
                     <div class="relative w-10 h-10 shrink-0 overflow-hidden bg-white/20 rounded-full ring-1 ring-white/20">
                        <svg class="absolute w-12 h-12 text-white/80 -left-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path></svg>
                     </div>
                  <?php endif; ?>
                  <div class="min-w-0 leading-tight">
                     <p id="cho-sidebar-user-fullname" class="text-sm font-bold text-white truncate"><?= e($sidebarFullName) ?></p>
                     <p id="cho-sidebar-user-username" class="text-xs font-medium text-white/75 truncate"><?= e($sidebarUsername) ?></p>
                  </div>
               </div>
               <svg id="cho-sidebar-user-chevron" class="w-4 h-4 shrink-0 text-white/80 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"/>
               </svg>
            </button>
         </div>
      </div>
      <div id="cho-sidebar-offline-tooltip"
           role="tooltip"
           class="absolute z-50 invisible inline-block max-w-xs px-3 py-2 text-xs font-medium text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-sm opacity-0 tooltip">
         <span id="cho-sidebar-offline-tooltip-msg">Offline Mode: Changes are saved locally to IndexedDB and auto-synced when internet stabilizes.</span>
         <div class="tooltip-arrow" data-popper-arrow></div>
      </div>
      <div id="cho-sidebar-offline-close-tooltip"
           role="tooltip"
           class="absolute z-50 invisible inline-block px-2.5 py-1 text-xs font-semibold text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-sm opacity-0 tooltip">
         Move back to bottom-center
         <div class="tooltip-arrow" data-popper-arrow></div>
      </div>
      </div>
   </div>

   <!-- Flowbite Sidebar Tooltips (Specifies Parent Dropdown + Item) -->
   <div id="cho-sidebar-tip-dashboard" role="tooltip" class="hidden sm:inline-block absolute z-50 invisible px-2.5 py-1.5 text-xs font-semibold text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-lg opacity-0 tooltip whitespace-nowrap">
      Portal &rarr; Homepage
      <div class="tooltip-arrow" data-popper-arrow></div>
   </div>
   <div id="cho-sidebar-tip-nip-dash" role="tooltip" class="hidden sm:inline-block absolute z-50 invisible px-2.5 py-1.5 text-xs font-semibold text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-lg opacity-0 tooltip whitespace-nowrap">
      NIP Program Info &rarr; Dashboard
      <div class="tooltip-arrow" data-popper-arrow></div>
   </div>
   <div id="cho-sidebar-tip-nip-population" role="tooltip" class="hidden sm:inline-block absolute z-50 invisible px-2.5 py-1.5 text-xs font-semibold text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-lg opacity-0 tooltip whitespace-nowrap">
      NIP Program Info &rarr; Marawi Population
      <div class="tooltip-arrow" data-popper-arrow></div>
   </div>
   <div id="cho-sidebar-tip-nip-reports" role="tooltip" class="hidden sm:inline-block absolute z-50 invisible px-2.5 py-1.5 text-xs font-semibold text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-lg opacity-0 tooltip whitespace-nowrap">
      NIP Program Inputs &rarr; Quarterly Reports
      <div class="tooltip-arrow" data-popper-arrow></div>
   </div>
   <div id="cho-sidebar-tip-nip-stock" role="tooltip" class="hidden sm:inline-block absolute z-50 invisible px-2.5 py-1.5 text-xs font-semibold text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-lg opacity-0 tooltip whitespace-nowrap">
      NIP Program Info &rarr; Vaccine Stock Log
      <div class="tooltip-arrow" data-popper-arrow></div>
   </div>
   <div id="cho-sidebar-tip-nip-newborns" role="tooltip" class="absolute z-50 invisible inline-block max-w-xs px-2.5 py-1.5 text-xs font-semibold text-white transition-opacity duration-200 bg-slate-900 rounded-lg shadow-lg opacity-0 tooltip">
      NIP Program Inputs &rarr; Newborns Baby (TCL 0&ndash;12 Months)
      <div class="tooltip-arrow" data-popper-arrow></div>
   </div>
</aside>

<!-- Mobile Bottom Wave Decorative Backdrop (< 640px) -->
<div id="cho-mobile-bottom-wave" aria-hidden="true" class="sm:hidden fixed bottom-0 inset-x-0 z-[32] h-24 pointer-events-none overflow-hidden print:hidden">
   <svg class="w-full h-full" preserveAspectRatio="none" viewBox="0 0 390 96">
      <path d="M0 38 C72 6, 168 62, 260 28 C316 8, 358 34, 390 22 L390 96 L0 96 Z" fill="rgba(31, 90, 178, 0.22)" />
      <path d="M0 54 C96 28, 210 76, 322 36 C355 24, 376 34, 390 30 L390 96 L0 96 Z" fill="rgba(18, 57, 118, 0.34)" />
   </svg>
</div>

<!-- Mobile Docked Curved Navy 5-Tab Bottom Navigation (< 640px) -->
<nav id="cho-mobile-bottom-nav" aria-label="Mobile navigation" class="sm:hidden fixed bottom-0 inset-x-0 z-[35] rounded-t-[26px] bg-gradient-to-b from-[#0e2a54] to-[#071a36] border-t border-white/10 shadow-[0_-10px_28px_rgba(7,30,61,0.28)] pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] px-2 print:hidden">
   <div class="grid grid-cols-5 items-center gap-0.5">
      <!-- 1. Dashboard -->
      <a id="cho-mobile-tab-dashboard"
         data-mobile-tab="dashboard"
         href="<?= url('/frontend/pages/NIP/dashboard/') ?>"
         class="min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[10.5px] font-semibold text-white/60 hover:text-white transition-colors cursor-pointer cho-pressable">
         <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z"/>
            <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z"/>
         </svg>
         <span class="leading-none">Dashboard</span>
         <span data-tab-indicator class="opacity-0 w-9 h-[3px] rounded-full bg-[#38bdf8] shadow-[0_0_8px_rgba(56,189,248,0.85)] mt-0.5 transition-opacity duration-150"></span>
      </a>

      <!-- 2. Reports (Opens Reports & Modules Bottom Sheet) -->
      <button type="button"
              id="cho-mobile-tab-reports"
              data-mobile-tab="reports"
              data-mobile-sheet-trigger="cho-mobile-reports-sheet"
              aria-controls="cho-mobile-reports-sheet"
              aria-expanded="false"
              class="min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[10.5px] font-semibold text-white/60 hover:text-white transition-colors cursor-pointer cho-pressable">
         <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"/>
         </svg>
         <span class="leading-none">Reports</span>
         <span data-tab-indicator class="opacity-0 w-9 h-[3px] rounded-full bg-[#38bdf8] shadow-[0_0_8px_rgba(56,189,248,0.85)] mt-0.5 transition-opacity duration-150"></span>
      </button>

      <!-- 3. Settings -->
      <a id="cho-mobile-tab-settings"
         data-mobile-tab="settings"
         href="<?= url('/frontend/pages/settings/') ?>"
         class="min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[10.5px] font-semibold text-white/60 hover:text-white transition-colors cursor-pointer cho-pressable">
         <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"/>
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
         </svg>
         <span class="leading-none">Settings</span>
         <span data-tab-indicator class="opacity-0 w-9 h-[3px] rounded-full bg-[#38bdf8] shadow-[0_0_8px_rgba(56,189,248,0.85)] mt-0.5 transition-opacity duration-150"></span>
      </a>

      <!-- 4. Support (Opens Support Bottom Sheet) -->
      <button type="button"
              id="cho-mobile-tab-support"
              data-mobile-tab="support"
              data-mobile-sheet-trigger="cho-mobile-support-sheet"
              aria-controls="cho-mobile-support-sheet"
              aria-expanded="false"
              class="min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[10.5px] font-semibold text-white/60 hover:text-white transition-colors cursor-pointer cho-pressable">
         <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"/>
         </svg>
         <span class="leading-none">Support</span>
         <span data-tab-indicator class="opacity-0 w-9 h-[3px] rounded-full bg-[#38bdf8] shadow-[0_0_8px_rgba(56,189,248,0.85)] mt-0.5 transition-opacity duration-150"></span>
      </button>

      <!-- 5. Account (Opens Account Bottom Sheet + Full Sidebar Drawer fallback) -->
      <button type="button"
              id="cho-mobile-tab-account"
              data-mobile-tab="account"
              data-mobile-sheet-trigger="cho-mobile-account-sheet"
              aria-controls="cho-mobile-account-sheet"
              aria-expanded="false"
              class="min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[10.5px] font-semibold text-white/60 hover:text-white transition-colors cursor-pointer cho-pressable">
         <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
         </svg>
         <span class="leading-none">Account</span>
         <span data-tab-indicator class="opacity-0 w-9 h-[3px] rounded-full bg-[#38bdf8] shadow-[0_0_8px_rgba(56,189,248,0.85)] mt-0.5 transition-opacity duration-150"></span>
      </button>
   </div>
</nav>

<!-- Shared Mobile Bottom Sheet Backdrop -->
<div id="cho-mobile-sheet-backdrop" class="sm:hidden fixed inset-0 z-[40] bg-slate-950/50 backdrop-blur-[2px] opacity-0 pointer-events-none hidden cho-mobile-sheet-backdrop print:hidden"></div>

<!-- BOTTOM SHEET 1: Reports & Modules Navigation -->
<div id="cho-mobile-reports-sheet"
     data-cho-mobile-sheet
     data-sheet-open="false"
     role="dialog"
     aria-modal="true"
     aria-labelledby="cho-mobile-reports-sheet-title"
     aria-hidden="true"
     class="sm:hidden fixed inset-x-0 bottom-0 z-[45] overflow-y-auto rounded-t-[26px] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-t border-slate-200/80 dark:border-slate-700/80 shadow-2xl px-4 pt-2.5 hidden cho-mobile-sheet print:hidden">
   <div class="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto mb-3" aria-hidden="true"></div>
   <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
      <h2 id="cho-mobile-reports-sheet-title" class="text-base font-extrabold text-[#0b2a5b] dark:text-sky-300">Reports &amp; Modules</h2>
      <button type="button" data-mobile-sheet-close aria-label="Close reports menu" class="w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
         <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
      </button>
   </div>

   <div class="py-3.5 space-y-4">
      <div>
         <p class="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-1 mb-2">NIP Program Modules</p>
         <div class="grid grid-cols-2 gap-2">
            <a href="<?= url('/frontend/pages/NIP/dashboard/') ?>" data-mobile-route="/nip/dashboard" class="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70 hover:border-cho-blue-400 transition-colors cho-pressable">
               <span class="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-900/60 text-[#005bf8] dark:text-sky-300 flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z"/></svg>
               </span>
               <span class="min-w-0 text-xs font-bold leading-tight text-slate-800 dark:text-slate-100 truncate">NIP Dashboard</span>
            </a>
            <a href="<?= url('/frontend/pages/NIP/quarterly/') ?>" data-mobile-route="/nip/quarterly" class="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70 hover:border-cho-blue-400 transition-colors cho-pressable">
               <span class="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2Z"/></svg>
               </span>
               <span class="min-w-0 text-xs font-bold leading-tight text-slate-800 dark:text-slate-100 truncate">Quarterly Reports</span>
            </a>
            <a href="<?= url('/frontend/pages/NIP/population/') ?>" data-mobile-route="/nip/population" class="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70 hover:border-cho-blue-400 transition-colors cho-pressable">
               <span class="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"/></svg>
               </span>
               <span class="min-w-0 flex-1">
                  <span class="block text-xs font-bold leading-tight text-slate-800 dark:text-slate-100 truncate">Local Pop</span>
                  <span class="inline-block mt-0.5 text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-emerald-600 text-white">Priority</span>
               </span>
            </a>
            <a href="<?= url('/frontend/pages/NIP/region/') ?>" data-mobile-route="/nip/region" class="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70 hover:border-cho-blue-400 transition-colors cho-pressable">
               <span class="w-8 h-8 rounded-xl bg-sky-100 dark:bg-sky-900/60 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m-8.4 6h16.8M3.6 15h16.8"/></svg>
               </span>
               <span class="min-w-0 text-xs font-bold leading-tight text-slate-800 dark:text-slate-100 truncate">Regional Pop</span>
            </a>
            <a href="<?= url('/frontend/pages/NIP/newborns/') ?>" data-mobile-route="/nip/newborns" class="col-span-2 flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70 hover:border-cho-blue-400 transition-colors cho-pressable">
               <span class="w-8 h-8 rounded-xl bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"/></svg>
               </span>
               <span class="min-w-0 flex-1">
                  <span class="block text-xs font-bold text-slate-800 dark:text-slate-100">Newborns Baby TCL</span>
                  <span class="block text-[10.5px] text-slate-500 dark:text-slate-400">Target Client List (0–12 Months)</span>
               </span>
               <svg class="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/></svg>
            </a>
         </div>
      </div>

      <div>
         <p class="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-1 mb-2">Portal &amp; Exports</p>
         <div class="space-y-1.5">
            <a href="<?= url('/dashboard') ?>" data-mobile-route="/dashboard" class="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cho-pressable">
               <span class="flex items-center gap-3 min-w-0">
                  <svg class="w-5 h-5 text-[#0b3366] dark:text-sky-400 shrink-0" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m4 12 8-8 8 8M6 10.5V19a1 1 0 0 0 1 1h3v-3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3h3a1 1 0 0 0 1-1v-8.5"/></svg>
                  <span class="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">Portal Homepage</span>
               </span>
               <svg class="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/></svg>
            </a>
            <a href="<?= url('/frontend/pages/exports/') ?>" data-mobile-route="/exports" class="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cho-pressable">
               <span class="flex items-center gap-3 min-w-0">
                  <svg class="w-5 h-5 text-[#0b3366] dark:text-sky-400 shrink-0" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16.444 18H19a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h2.556M17 11V5a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v6h10ZM7 15h10v4a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-4Z"/></svg>
                  <span class="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">Exports Data</span>
               </span>
               <svg class="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/></svg>
            </a>
            <a href="<?= url('/frontend/pages/logger/') ?>" data-mobile-route="/logger" class="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cho-pressable">
               <span class="flex items-center gap-3 min-w-0">
                  <svg class="w-5 h-5 text-[#0b3366] dark:text-sky-400 shrink-0" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4.5M15 3H9a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1ZM9 10h6M9 14h3"/><circle cx="17.5" cy="17.5" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M17.5 16v1.5l1 1"/></svg>
                  <span class="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">Activity Logger</span>
               </span>
               <span class="flex items-center gap-2 shrink-0">
                  <span id="cho-mobile-logger-badge" class="inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-[11px] font-bold text-[#0b2a5b] bg-sky-100 dark:bg-sky-900/60 dark:text-sky-200 rounded-full">0</span>
                  <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/></svg>
               </span>
            </a>
         </div>
      </div>

      <button type="button" data-open-full-sidebar="1" class="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#0c2854] hover:bg-[#091e40] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer cho-pressable">
         <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 6h16M4 12h16M4 18h10"/></svg>
         <span>Open Full Sidebar Menu</span>
      </button>
   </div>
</div>

<!-- BOTTOM SHEET 2: Account & Full Sidebar Navigation -->
<div id="cho-mobile-account-sheet"
     data-cho-mobile-sheet
     data-sheet-open="false"
     role="dialog"
     aria-modal="true"
     aria-labelledby="cho-mobile-account-sheet-title"
     aria-hidden="true"
     class="sm:hidden fixed inset-x-0 bottom-0 z-[45] overflow-y-auto rounded-t-[26px] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-t border-slate-200/80 dark:border-slate-700/80 shadow-2xl px-4 pt-2.5 hidden cho-mobile-sheet print:hidden">
   <div class="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto mb-3" aria-hidden="true"></div>
   <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
      <h2 id="cho-mobile-account-sheet-title" class="text-base font-extrabold text-[#0b2a5b] dark:text-sky-300">Account</h2>
      <button type="button" data-mobile-sheet-close aria-label="Close account menu" class="w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
         <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
      </button>
   </div>

   <div class="py-3.5 space-y-3">
      <div class="flex items-center gap-3 p-3.5 rounded-2xl bg-[#f2f6fc] dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60">
         <?php if ($sidebarAvatarUrl !== ''): ?>
            <img src="<?= e($sidebarAvatarUrl) ?>" alt="<?= e($sidebarFullName) ?>" class="w-12 h-12 rounded-full object-cover shrink-0 ring-2 ring-white dark:ring-slate-700" />
         <?php else: ?>
            <span class="w-12 h-12 rounded-full bg-[#8ea4e8] text-white font-bold text-lg flex items-center justify-center shrink-0 ring-2 ring-white dark:ring-slate-700">
               <?= e($sidebarInitial) ?>
            </span>
         <?php endif; ?>
         <div class="min-w-0 flex-1">
            <p class="text-sm font-extrabold text-[#0b2a5b] dark:text-white truncate"><?= e($sidebarFullName) ?></p>
            <p class="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">@<?= e($sidebarUsername) ?></p>
            <span class="inline-flex items-center mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-cho-blue-100 dark:bg-sky-900/60 text-[#0b3366] dark:text-sky-200">CHO Marawi Personnel</span>
         </div>
      </div>

      <div class="space-y-1">
         <a href="<?= url('/frontend/pages/settings/') ?>" class="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cho-pressable">
            <span class="flex items-center gap-3">
               <svg class="w-5 h-5 text-[#0b3366] dark:text-sky-400" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>
               <span class="text-sm font-semibold">Account &amp; Display Settings</span>
            </span>
            <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/></svg>
         </a>
         <button type="button" data-mobile-sheet-trigger="cho-mobile-notif-sheet" class="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer cho-pressable">
            <span class="flex items-center gap-3">
               <svg class="w-5 h-5 text-[#0b3366] dark:text-sky-400" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"/></svg>
               <span class="text-sm font-semibold">Notifications</span>
            </span>
            <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/></svg>
         </button>
         <button id="cho-sidebar-mobile-open-btn" data-open-full-sidebar="1" data-drawer-placement="right" aria-controls="logo-sidebar" aria-expanded="false" type="button" class="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer cho-pressable">
            <span class="flex items-center gap-3">
               <svg class="w-5 h-5 text-[#0b3366] dark:text-sky-400" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h10"/></svg>
               <span class="text-sm font-semibold">Full Sidebar Navigation</span>
            </span>
            <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/></svg>
         </button>
      </div>

      <div class="pt-2 border-t border-slate-100 dark:border-slate-800">
         <a href="#" data-logout-trigger data-cho-logout class="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-600 dark:text-rose-300 border border-rose-200/80 dark:border-rose-800/80 text-sm font-bold transition-colors cho-pressable">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1"/></svg>
            <span data-i18n="sidebar.logout">Log out</span>
         </a>
      </div>
   </div>
</div>

<!-- BOTTOM SHEET 3: Notifications & Activity -->
<div id="cho-mobile-notif-sheet"
     data-cho-mobile-sheet
     data-sheet-open="false"
     role="dialog"
     aria-modal="true"
     aria-labelledby="cho-mobile-notif-sheet-title"
     aria-hidden="true"
     class="sm:hidden fixed inset-x-0 bottom-0 z-[45] overflow-y-auto rounded-t-[26px] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-t border-slate-200/80 dark:border-slate-700/80 shadow-2xl px-4 pt-2.5 hidden cho-mobile-sheet print:hidden">
   <div class="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto mb-3" aria-hidden="true"></div>
   <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
      <h2 id="cho-mobile-notif-sheet-title" class="text-base font-extrabold text-[#0b2a5b] dark:text-sky-300">Notifications &amp; Activity</h2>
      <button type="button" data-mobile-sheet-close aria-label="Close notifications" class="w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
         <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
      </button>
   </div>
   <div class="py-3.5 space-y-3">
      <div class="flex items-start gap-3 p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/70 dark:border-emerald-800/70">
         <span class="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>
         </span>
         <div class="min-w-0">
            <p id="cho-mobile-notif-sync-title" class="text-xs font-extrabold text-emerald-900 dark:text-emerald-200">Portal Sync Ready</p>
            <p id="cho-mobile-notif-sync-desc" class="text-[11px] text-emerald-700 dark:text-emerald-300/90 mt-0.5">Changes sync with MySQL and cache safely in IndexedDB when offline.</p>
         </div>
      </div>
      <div class="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#f2f6fc] dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70">
         <div class="min-w-0">
            <p class="text-xs font-bold text-[#0b2a5b] dark:text-white">Active Audit Entries</p>
            <p class="text-[11px] text-slate-500 dark:text-slate-400">Logged actions across NIP &amp; Portal modules</p>
         </div>
         <span id="cho-mobile-notif-logger-count" class="px-2.5 py-1 rounded-full bg-[#0c2854] dark:bg-sky-600 text-white text-xs font-extrabold font-money shrink-0">0</span>
      </div>
      <a href="<?= url('/frontend/pages/logger/') ?>" class="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#0c2854] hover:bg-[#091e40] text-white text-xs font-bold shadow-xs transition-colors cho-pressable">
         <span>Open Activity Logger</span>
         <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/></svg>
      </a>
   </div>
</div>

<!-- BOTTOM SHEET 4: CHO Marawi Support -->
<div id="cho-mobile-support-sheet"
     data-cho-mobile-sheet
     data-sheet-open="false"
     role="dialog"
     aria-modal="true"
     aria-labelledby="cho-mobile-support-sheet-title"
     aria-hidden="true"
     class="sm:hidden fixed inset-x-0 bottom-0 z-[45] overflow-y-auto rounded-t-[26px] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-t border-slate-200/80 dark:border-slate-700/80 shadow-2xl px-4 pt-2.5 hidden cho-mobile-sheet print:hidden">
   <div class="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto mb-3" aria-hidden="true"></div>
   <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
      <h2 id="cho-mobile-support-sheet-title" class="text-base font-extrabold text-[#0b2a5b] dark:text-sky-300">CHO Marawi Support</h2>
      <button type="button" data-mobile-sheet-close aria-label="Close support menu" class="w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
         <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
      </button>
   </div>
   <div class="py-3.5 space-y-3">
      <div class="p-3.5 rounded-2xl bg-[#f2f6fc] dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/70 space-y-1">
         <p class="text-xs font-extrabold text-[#0b2a5b] dark:text-white">City Health Office — Islamic City of Marawi</p>
         <p class="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">Ministry of Health – BARMM. For account resets, workbook sync assistance, or barangay cohort updates, contact the CHO Marawi IT Services desk.</p>
      </div>
      <div class="grid grid-cols-2 gap-2.5 text-xs">
         <div class="p-3 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-800/50">
            <p class="font-bold text-[#0b2a5b] dark:text-sky-300">Offline Resilience</p>
            <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Local entries save to IndexedDB and resync automatically.</p>
         </div>
         <div class="p-3 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-800/50">
            <p class="font-bold text-[#0b2a5b] dark:text-sky-300">NIP Coverage</p>
            <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1">18 antigen indicators across 74 Marawi barangays.</p>
         </div>
      </div>
      <a href="<?= url('/dashboard') ?>" class="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#0c2854] hover:bg-[#091e40] text-white text-xs font-bold shadow-xs transition-colors cho-pressable">
         <span>Go to Portal Homepage</span>
         <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/></svg>
      </a>
   </div>
</div>

<?php
/**
 * Global <head> partial for CHO Marawi Portal pages.
 * Includes CSRF meta, zero-flicker theme init, typography, and Vite bundle tags.
 *
 * @var string $pageTitle
 */

declare(strict_types=1);

$pageTitle = ($pageTitle ?? 'Portal') . ' | ' . config('app.name');
$prefs     = prefs();
?>
<!DOCTYPE html>
<html lang="en" class="overflow-x-hidden" <?= html_attributes() ?>>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <meta name="csrf-token" content="<?= e(csrf_token()) ?>">
    <meta name="app-base" content="<?= e(rtrim(url('/'), '/')) ?>">
    <meta name="description" content="City Health Office (CHO) Portal - Islamic City of Marawi, BARMM. Universal healthcare, epidemiological surveillance, and public clinical services.">
    <title><?= e($pageTitle) ?></title>

    <!-- Favicon & PWA Icons -->
    <link rel="icon" type="image/png" href="<?= asset('images/favicon.png') ?>">
    <link rel="icon" type="image/png" sizes="192x192" href="<?= asset('images/pwa/icon-192.png') ?>">
    <link rel="apple-touch-icon" sizes="180x180" href="<?= asset('images/pwa/apple-touch-icon.png') ?>">
    <link rel="manifest" href="<?= e(url('/manifest.webmanifest')) ?>">
    <meta name="theme-color" content="#0b3366">
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="apple-mobile-web-app-title" content="<?= e(config('app.short')) ?>">

    <!-- Anti-Flicker Inline Script: syncs theme and font size instantly before CSS renders -->
    <script>
      (function() {
        try {
          const raw = document.cookie.match(/(^|;)\s*cho_prefs\s*=\s*([^;]+)/);
          if (raw) {
            const p = JSON.parse(decodeURIComponent(raw[2]));
            if (p.theme === 'dark') {
              document.documentElement.classList.add('dark');
            } else {
              document.documentElement.classList.remove('dark');
            }
            if (p.fontSize) document.documentElement.setAttribute('data-font-size', p.fontSize);
          } else {
            document.documentElement.classList.remove('dark');
          }
        } catch (e) {}
      })();
    </script>

    <!-- Vite Scripts & CSS (hot in dev, hashed in prod) -->
    <?= vite_tags() ?>
</head>
<body id="cho-body-root" class="overflow-x-clip w-full max-w-full bg-[#f2f6fc] sm:bg-gray-50 text-gray-900 dark:bg-slate-950 dark:text-gray-100 antialiased min-h-dvh selection:bg-cho-blue-800 selection:text-white">

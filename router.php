<?php
/**
 * Local dev router for PHP's built-in server (`php -S 127.0.0.1:8000 router.php`).
 * Mirrors the rewrite and access-control rules in `.htaccess`.
 */

declare(strict_types=1);

$uriPath = rawurldecode((string) (parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/'));
$rootDir = realpath(__DIR__);

if (str_contains($uriPath, "\0")) {
    http_response_code(403);
    exit('Forbidden');
}

// 1) Block hidden files & folders (.env, .git, .htaccess, ...)
if (preg_match('#(^|/)\.#', $uriPath)) {
    http_response_code(403);
    exit('Forbidden');
}

// 2) Block private folders on direct requests
if (preg_match('#^/(backend|config|database|storage|node_modules|vendor|docs|frontend/components|frontend/layouts)(/|$)#i', $uriPath)) {
    http_response_code(403);
    exit('Forbidden');
}

// 3) Block config / source / data files at any level
if (
    preg_match('#\.(env|ini|log|sql|md|lock|sh|bak|dump|yml|yaml)$#i', $uriPath)
    || preg_match('#^/(package(-lock)?\.json|vite\.config\.js|composer\.(json|lock)|router\.php)$#i', $uriPath)
) {
    http_response_code(403);
    exit('Forbidden');
}

// 4) Serve PWA manifest & service worker with explicit MIME and cache headers
$filePath = __DIR__ . str_replace('/', DIRECTORY_SEPARATOR, $uriPath);
if ($uriPath === '/manifest.webmanifest' && is_file($filePath)) {
    header('Content-Type: application/manifest+json; charset=utf-8');
    header('Cache-Control: no-cache, must-revalidate');
    readfile($filePath);
    return true;
}

if ($uriPath === '/sw.js' && is_file($filePath)) {
    header('Content-Type: application/javascript; charset=utf-8');
    header('Cache-Control: no-cache, must-revalidate');
    header('Service-Worker-Allowed: /');
    readfile($filePath);
    return true;
}

// 5) Serve existing static files directly (images, icons, dist, etc.) and directory index.php
if ($uriPath !== '/' && is_file($filePath)) {
    $realFile = realpath($filePath);
    if ($realFile !== false && $rootDir !== false && str_starts_with($realFile, $rootDir . DIRECTORY_SEPARATOR)) {
        return false;
    }
    http_response_code(403);
    exit('Forbidden');
}

if ($uriPath !== '/' && is_dir($filePath)) {
    $dirIndex = realpath(rtrim($filePath, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'index.php');
    if ($dirIndex !== false && $rootDir !== false && str_starts_with($dirIndex, $rootDir . DIRECTORY_SEPARATOR)) {
        $_SERVER['SCRIPT_NAME'] = '/' . ltrim(str_replace('\\', '/', substr($dirIndex, strlen($rootDir))), '/');
        require $dirIndex;
        return true;
    }
}

// 5) API front controller: /api/v1/auth/login -> backend/api/index.php?route=v1/auth/login
if (preg_match('#^/api/(.*)$#', $uriPath, $m)) {
    $_GET['route'] = $m[1];
    $_SERVER['SCRIPT_NAME'] = '/backend/api/index.php';
    require __DIR__ . '/backend/api/index.php';
    return true;
}

// 6) Root login gateway
if ($uriPath === '/' || $uriPath === '/index.php') {
    $_SERVER['SCRIPT_NAME'] = '/index.php';
    require __DIR__ . '/index.php';
    return true;
}

// 7) Clean page URLs: /dashboard or /NIP/dashboard/ -> frontend/pages/<path>/index.php
if (preg_match('#^/([a-zA-Z0-9\-]+(?:/[a-zA-Z0-9\-]+)*)/?$#', $uriPath, $m)) {
    $pagesRoot = realpath(__DIR__ . '/frontend/pages');
    $pageFile  = realpath(__DIR__ . '/frontend/pages/' . $m[1] . '/index.php');
    if ($pagesRoot !== false && $pageFile !== false && $rootDir !== false && str_starts_with($pageFile, $pagesRoot . DIRECTORY_SEPARATOR)) {
        $_SERVER['SCRIPT_NAME'] = '/' . ltrim(str_replace('\\', '/', substr($pageFile, strlen($rootDir))), '/');
        require $pageFile;
        return true;
    }
}

http_response_code(404);
echo 'Not Found';
return true;

<?php
/**
 * Local dev router for PHP's built-in server (`php -S 127.0.0.1:8000 router.php`).
 * Mirrors the rewrite and access-control rules in `.htaccess`.
 */

declare(strict_types=1);

$uriPath = rawurldecode((string) (parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/'));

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

// 4) Serve existing static files directly (images, icons, dist, etc.)
$filePath = __DIR__ . str_replace('/', DIRECTORY_SEPARATOR, $uriPath);
if ($uriPath !== '/' && is_file($filePath)) {
    return false;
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

// 7) Clean page URLs: /dashboard -> frontend/pages/dashboard/index.php
if (preg_match('#^/([a-zA-Z0-9\-]+)/?$#', $uriPath, $m)) {
    $pageFile = __DIR__ . '/frontend/pages/' . $m[1] . '/index.php';
    if (is_file($pageFile)) {
        $_SERVER['SCRIPT_NAME'] = '/frontend/pages/' . $m[1] . '/index.php';
        require $pageFile;
        return true;
    }
}

http_response_code(404);
echo 'Not Found';
return true;

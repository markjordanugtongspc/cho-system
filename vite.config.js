import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { spawn } from 'child_process';
import fs from 'fs';
import net from 'net';
import path from 'path';
import os from 'os';

const PHP_HOST = '127.0.0.1';
const PHP_PORT = Number(process.env.PHP_DEV_PORT) || 8000;
const PHP_ORIGIN = `http://${PHP_HOST}:${PHP_PORT}`;

function isPortOpen(host, port) {
  return new Promise((resolve) => {
    const socket = net.createConnection({ host, port });
    socket.setTimeout(200);
    socket.once('connect', () => { socket.destroy(); resolve(true); });
    socket.once('timeout', () => { socket.destroy(); resolve(false); });
    socket.once('error', () => resolve(false));
  });
}

/**
 * Starts PHP's built-in server (via router.php) when `npm run dev` runs
 * so opening http://localhost:5180/ renders the PHP app with Vite HMR.
 */
function phpDevServerPlugin() {
  return {
    name: 'cho-php-dev-server',
    configureServer(server) {
      let phpProc = null;

      const startPhp = async () => {
        if (await isPortOpen(PHP_HOST, PHP_PORT)) {
          return;
        }
        const routerPath = path.resolve(process.cwd(), 'router.php');
        if (!fs.existsSync(routerPath)) {
          return;
        }

        phpProc = spawn('php', ['-S', `${PHP_HOST}:${PHP_PORT}`, routerPath], {
          cwd: process.cwd(),
          stdio: 'inherit'
        });

        phpProc.on('error', (err) => {
          console.warn(`\n  [CHO PHP Bridge] Failed to start PHP server: ${err.message}`);
          console.warn(`  [CHO PHP Bridge] Ensure PHP is in PATH or run Laragon / "npm run dev:php".\n`);
        });
      };

      const stopPhp = () => {
        if (phpProc && !phpProc.killed) {
          phpProc.kill();
          phpProc = null;
        }
      };

      // Start after httpServer is listening so config reloads finish closing the old PHP process first
      server.httpServer?.once('listening', startPhp);
      server.httpServer?.on('close', stopPhp);
      process.on('exit', stopPhp);
      process.on('SIGINT', () => { stopPhp(); process.exit(); });
      process.on('SIGTERM', () => { stopPhp(); process.exit(); });
    }
  };
}

/**
 * Helper to get the primary local LAN IPv4 address (e.g. 192.168.x.x),
 * skipping virtual/VPN adapters (like 26.x.x.x) and falling back to localhost.
 */
function getLocalIpAddress() {
  const interfaces = os.networkInterfaces();
  const candidates = [];
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name] || []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        candidates.push(iface.address);
      }
    }
  }
  const lanIp = candidates.find((ip) =>
    ip.startsWith('192.168.') || ip.startsWith('10.') || /^172\.(1[6-9]|2\d|3[0-1])\./.test(ip)
  );
  return lanIp || 'localhost';
}

/**
 * Plugin that writes storage/vite.hot when Vite dev server is running.
 * This lets backend/core/Vite.php detect local dev mode and automatically
 * serve scripts from Vite HMR on localhost or across the local network.
 */
function hotFilePlugin() {
  return {
    name: 'cho-hot-file',
    configureServer(server) {
      const storageDir = path.resolve(process.cwd(), 'storage');
      if (!fs.existsSync(storageDir)) {
        fs.mkdirSync(storageDir, { recursive: true });
      }
      const hotPath = path.resolve(storageDir, 'vite.hot');

      server.httpServer?.once('listening', () => {
        const address = server.httpServer?.address();
        const port = typeof address === 'object' && address ? address.port : 5180;
        const hostIp = getLocalIpAddress();
        const hotUrl = `http://${hostIp}:${port}`;
        fs.writeFileSync(hotPath, hotUrl, 'utf-8');
        console.log(`\n  [CHO Vite Bridge] Hot-reload enabled at: http://localhost:${port} (LAN: ${hotUrl})\n`);
      });

      const cleanup = () => {
        if (fs.existsSync(hotPath)) {
          try { fs.unlinkSync(hotPath); } catch (e) {}
        }
      };
      server.httpServer?.on('close', cleanup);
      process.on('exit', cleanup);
      process.on('SIGINT', () => { cleanup(); process.exit(); });
      process.on('SIGTERM', () => { cleanup(); process.exit(); });
    }
  };
}

/**
 * Plugin that triggers a full browser reload whenever any PHP view/layout file
 * is saved during `npm run dev`.
 */
function phpFullReloadPlugin() {
  return {
    name: 'cho-php-full-reload',
    configureServer(server) {
      const rootDir = process.cwd();
      const watchDirs = [
        path.resolve(rootDir, 'frontend'),
        path.resolve(rootDir, 'backend')
      ];
      server.watcher.add(watchDirs);

      let reloadTimer = null;
      const triggerReload = (file) => {
        if (!file.endsWith('.php')) return;
        clearTimeout(reloadTimer);
        reloadTimer = setTimeout(() => {
          server.ws.send({ type: 'full-reload', path: '*' });
        }, 60);
      };

      server.watcher.on('change', triggerReload);
      server.watcher.on('add', triggerReload);
    }
  };
}

/**
 * Plugin that copies static asset directories (icons, images, sounds) from
 * frontend/assets/ into dist/assets/ during production builds (`npm run build`).
 */
function copyStaticAssetsPlugin() {
  return {
    name: 'cho-copy-static-assets',
    closeBundle() {
      const rootDir = import.meta.dirname;
      const outAssetsDir = path.resolve(rootDir, 'dist', 'assets');
      const folders = ['icons', 'images', 'sounds'];

      for (const folder of folders) {
        const src = path.resolve(rootDir, 'frontend', 'assets', folder);
        const dest = path.resolve(outAssetsDir, folder);
        if (fs.existsSync(src)) {
          fs.mkdirSync(path.dirname(dest), { recursive: true });
          fs.cpSync(src, dest, { recursive: true });
          console.log(`  [CHO Build] Copied frontend/assets/${folder} -> dist/assets/${folder}`);
        }
      }
    }
  };
}

/**
 * Sets immutable cache headers on versioned static assets served by Vite dev server
 * (`?v=<filemtime>` emitted by `asset()` in backend/helpers.php).
 */
function staticAssetCachePlugin() {
  return {
    name: 'cho-static-asset-cache',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url || '';
        if (/^\/frontend\/assets\/(images|icons|sounds)\//.test(url) && /[?&]v=/.test(url)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        }
        next();
      });
    }
  };
}

export default defineConfig({
  base: './',
  optimizeDeps: {
    include: ['flowbite', 'i18next']
  },
  plugins: [
    tailwindcss(),
    staticAssetCachePlugin(),
    hotFilePlugin(),
    phpDevServerPlugin(),
    phpFullReloadPlugin(),
    copyStaticAssetsPlugin()
  ],
  server: {
    host: true, // enables --host mode so it binds to 0.0.0.0/network
    port: 5180, // distinct custom port avoiding 5173
    strictPort: false,
    cors: true,
    warmup: {
      clientFiles: ['./frontend/assets/css/style.css', './frontend/assets/js/main.js']
    },
    proxy: {
      // Proxy PHP pages, API routes, and root media to the PHP dev server; keep Vite HMR/modules and frontend/assets local
      '/': {
        target: PHP_ORIGIN,
        changeOrigin: false,
        ws: false,
        bypass(req) {
          const url = req.url || '';
          if (
            /^\/(@vite|@fs|@id|__vite_ping|node_modules\/|frontend\/assets\/)/.test(url) ||
            /[?&](import|raw|url|inline|worker|sharedworker)(?:[=&]|$)/.test(url)
          ) {
            return url;
          }
        }
      }
    },
    watch: {
      ignored: ['**/frontend/assets/images/**', '**/storage/**', '**/vendor/**']
    }
  },
  build: {
    outDir: 'dist',
    manifest: true,
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, 'frontend/assets/js/main.js')
      }
    }
  }
});

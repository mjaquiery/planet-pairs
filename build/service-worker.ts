import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import type { Plugin } from 'vite';

function listFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? listFiles(full) : [full];
  });
}

/**
 * After the build, write dist/sw.js: a service worker that precaches every
 * built file so the game runs offline once loaded. Pages are fetched
 * network-first, so a new deploy shows on the next load when online; the
 * hashed assets and photos are served cache-first.
 *
 * The same origin hosts the released build at the site root and a preview
 * build under stage/, so each copy only handles requests inside its own
 * scope and never touches the nested stage/ folder.
 */
export function serviceWorker(): Plugin {
  let outDir = 'dist';
  return {
    name: 'planet-pairs-service-worker',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const files = listFiles(outDir)
        .map((f) => relative(outDir, f).split('\\').join('/'))
        .filter((f) => f !== 'sw.js' && !f.endsWith('.map') && f !== '.nojekyll');
      const hash = createHash('sha256');
      for (const f of files.sort()) hash.update(f).update(readFileSync(join(outDir, f)));
      const version = hash.digest('hex').slice(0, 12);
      writeFileSync(join(outDir, 'sw.js'), swSource(version, ['./', ...files]));
    },
  };
}

function swSource(version: string, files: string[]): string {
  return `// Generated at build time.
const VERSION = ${JSON.stringify(version)};
const FILES = ${JSON.stringify(files)};
const SCOPE = new URL(self.registration.scope);
const CACHE = 'planet-pairs:' + SCOPE.pathname + ':' + VERSION;
const STAGE = SCOPE.pathname + 'stage/';

// The app itself must be cached for an update to install; pictures are cached
// one by one, best effort, so one failed download (out of hundreds) can't
// stop a new version installing and leave the old one in place for good.
const isPicture = (f) => f.startsWith('photos/') || f.startsWith('crayons/');
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      // Bypass the HTTP cache: GitHub Pages lets browsers keep files for ten
      // minutes, and caching a stale index.html here would pin the old
      // version until the next deploy.
      const req = (f) => new Request(new URL(f, SCOPE).href, { cache: 'reload' });
      await cache.addAll(FILES.filter((f) => !isPicture(f)).map(req));
      await Promise.allSettled(FILES.filter(isPicture).map((f) => cache.add(req(f))));
    }),
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  const prefix = 'planet-pairs:' + SCOPE.pathname + ':';
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(prefix) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname)) return;
  if (url.pathname.startsWith(STAGE)) return;
  const home = new URL('./', SCOPE).href;
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      if (req.mode === 'navigate') {
        // Network first, so a new deploy is picked up; the cached page offline.
        try {
          const res = await fetch(req, { cache: 'no-cache' });
          if (res.ok) return res;
        } catch {
          // Offline: fall through to the cached page.
        }
        const page = await cache.match(home);
        if (page) return page;
        return fetch(req);
      }
      const hit = await cache.match(url.href.split('#')[0], { ignoreSearch: true });
      if (hit) return hit;
      try {
        const res = await fetch(req);
        // Keep anything fetched late (e.g. a photo that failed at install).
        if (res.ok) void cache.put(req, res.clone());
        return res;
      } catch (err) {
        const fallback = await cache.match(home);
        if (fallback) return fallback;
        throw err;
      }
    }),
  );
});
`;
}

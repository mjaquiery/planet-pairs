// Generated at build time.
const VERSION = "3956c0f68053";
const FILES = ["./","assets/index-BDHg6SB-.css","assets/index-DFHzGo9k.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon.svg","index.html","manifest.webmanifest","photos/chicken-1.jpg","photos/chicken-2.jpg","photos/chicken-3.jpg","photos/chicken-4.jpg","photos/clownfish-1.jpg","photos/clownfish-2.jpg","photos/crab-1.jpg","photos/crab-2.jpg","photos/crab-3.jpg","photos/dolphin-1.jpg","photos/dolphin-2.jpg","photos/duck-1.jpg","photos/duck-2.jpg","photos/duck-3.jpg","photos/eagle-1.jpg","photos/eagle-2.jpg","photos/eagle-3.jpg","photos/eagle-4.jpg","photos/earth-1.jpg","photos/earth-2.png","photos/earth-3.jpg","photos/flamingo-1.jpg","photos/flamingo-2.jpg","photos/flamingo-3.jpg","photos/jellyfish-1.jpg","photos/jellyfish-2.jpg","photos/jellyfish-3.jpg","photos/jupiter-1.jpg","photos/jupiter-2.jpg","photos/jupiter-3.jpg","photos/mars-1.jpg","photos/mars-2.jpg","photos/mars-3.jpg","photos/mercury-1.jpg","photos/mercury-2.jpg","photos/mercury-3.jpg","photos/moon-1.jpg","photos/moon-2.jpg","photos/moon-3.jpg","photos/neptune-1.jpg","photos/neptune-2.jpg","photos/octopus-1.jpg","photos/octopus-2.jpg","photos/octopus-3.jpg","photos/owl-1.jpg","photos/owl-2.jpg","photos/owl-3.jpg","photos/parrot-1.jpg","photos/parrot-2.jpg","photos/parrot-3.jpg","photos/peacock-1.jpg","photos/peacock-2.jpg","photos/peacock-3.jpg","photos/penguin-1.jpg","photos/penguin-2.jpg","photos/penguin-3.jpg","photos/puffin-1.jpg","photos/puffin-2.jpg","photos/puffin-3.jpg","photos/robin-1.jpg","photos/robin-2.jpg","photos/robin-3.jpg","photos/saturn-1.jpg","photos/saturn-2.jpg","photos/saturn-3.jpg","photos/seahorse-1.jpg","photos/seahorse-2.jpg","photos/seahorse-3.jpg","photos/seal-1.jpg","photos/seal-2.jpg","photos/shark-1.jpg","photos/shark-2.jpg","photos/shark-3.jpg","photos/starfish-1.jpg","photos/starfish-2.jpg","photos/starfish-3.jpg","photos/sun-1.jpg","photos/sun-2.jpg","photos/sun-3.jpg","photos/swan-1.jpg","photos/swan-2.jpg","photos/swan-3.jpg","photos/toucan-1.jpg","photos/toucan-2.jpg","photos/toucan-3.jpg","photos/turtle-1.jpg","photos/turtle-2.jpg","photos/turtle-3.jpg","photos/uranus-1.jpg","photos/uranus-2.jpg","photos/uranus-3.png","photos/venus-1.jpg","photos/venus-2.jpg","photos/whale-1.jpg","photos/whale-2.jpg","photos/whale-3.jpg"];
const SCOPE = new URL(self.registration.scope);
const CACHE = 'planet-pairs:' + SCOPE.pathname + ':' + VERSION;
const STAGE = SCOPE.pathname + 'stage/';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(FILES.map((f) => new URL(f, SCOPE).href))),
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
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const key = req.mode === 'navigate' ? new URL('./', SCOPE).href : url.href.split('#')[0];
      const hit = await cache.match(key, { ignoreSearch: true });
      if (hit) return hit;
      try {
        return await fetch(req);
      } catch (err) {
        const fallback = await cache.match(new URL('./', SCOPE).href);
        if (fallback) return fallback;
        throw err;
      }
    }),
  );
});

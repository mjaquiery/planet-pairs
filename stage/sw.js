// Generated at build time.
const VERSION = "be0cf46c5410";
const FILES = ["./","assets/index-BDHg6SB-.css","assets/index-DwccoI43.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon.svg","index.html","manifest.webmanifest","photos/albatross-1.jpg","photos/angelfish-1.jpg","photos/anglerfish-1.jpg","photos/anglerfish-2.png","photos/beluga-1.jpg","photos/beluga-2.jpg","photos/beluga-3.jpg","photos/blackbird-1.jpg","photos/blobfish-1.jpg","photos/blue-tang-1.jpg","photos/blue-tit-1.jpg","photos/budgie-1.jpg","photos/canary-1.jpg","photos/chaffinch-1.jpg","photos/chicken-1.jpg","photos/chicken-2.jpg","photos/chicken-3.jpg","photos/chicken-4.jpg","photos/clownfish-1.jpg","photos/clownfish-2.jpg","photos/cockatoo-1.jpg","photos/cod-1.jpg","photos/coral-1.jpg","photos/crab-1.jpg","photos/crab-2.jpg","photos/crab-3.jpg","photos/crow-1.jpg","photos/dodo-1.jpg","photos/dolphin-1.jpg","photos/dolphin-2.jpg","photos/duck-1.jpg","photos/duck-2.jpg","photos/duck-3.jpg","photos/eagle-1.jpg","photos/eagle-2.jpg","photos/eagle-3.jpg","photos/eagle-4.jpg","photos/earth-1.jpg","photos/earth-2.png","photos/earth-3.jpg","photos/eel-1.jpg","photos/emu-1.jpg","photos/falcon-1.jpg","photos/flamingo-1.jpg","photos/flamingo-2.jpg","photos/flamingo-3.jpg","photos/flying-fish-1.jpg","photos/goldfinch-1.jpg","photos/goose-1.jpg","photos/hermit-crab-1.jpg","photos/hermit-crab-2.jpg","photos/heron-1.jpg","photos/heron-2.jpg","photos/jay-1.jpg","photos/jellyfish-1.jpg","photos/jellyfish-2.jpg","photos/jellyfish-3.jpg","photos/jupiter-1.jpg","photos/jupiter-2.jpg","photos/jupiter-3.jpg","photos/kingfisher-1.jpg","photos/kiwi-1.jpg","photos/kiwi-2.jpg","photos/kookaburra-1.jpg","photos/lionfish-1.jpg","photos/lionfish-2.jpg","photos/magpie-1.jpg","photos/magpie-2.jpg","photos/manatee-1.jpg","photos/manatee-2.jpg","photos/manta-ray-1.jpg","photos/mars-1.jpg","photos/mars-2.jpg","photos/mars-3.jpg","photos/mercury-1.jpg","photos/mercury-2.jpg","photos/mercury-3.jpg","photos/moon-1.jpg","photos/moon-2.jpg","photos/moon-3.jpg","photos/narwhal-1.jpg","photos/narwhal-2.jpg","photos/narwhal-3.jpg","photos/nautilus-1.jpg","photos/nautilus-2.jpg","photos/neptune-1.jpg","photos/neptune-2.jpg","photos/octopus-1.jpg","photos/octopus-2.jpg","photos/octopus-3.jpg","photos/orca-1.jpg","photos/orca-2.jpg","photos/ostrich-1.jpg","photos/owl-1.jpg","photos/owl-2.jpg","photos/owl-3.jpg","photos/oyster-1.jpg","photos/oyster-2.jpg","photos/parrot-1.jpg","photos/parrot-2.jpg","photos/parrot-3.jpg","photos/parrotfish-1.jpg","photos/peacock-1.jpg","photos/peacock-2.jpg","photos/peacock-3.jpg","photos/pelican-1.jpg","photos/pelican-2.jpg","photos/penguin-1.jpg","photos/penguin-2.jpg","photos/penguin-3.jpg","photos/pheasant-1.jpg","photos/pigeon-1.jpg","photos/prawn-1.jpg","photos/pufferfish-1.jpg","photos/puffin-1.jpg","photos/puffin-2.jpg","photos/puffin-3.jpg","photos/raven-1.jpg","photos/robin-1.jpg","photos/robin-2.jpg","photos/robin-3.jpg","photos/salmon-1.jpg","photos/saturn-1.jpg","photos/saturn-2.jpg","photos/saturn-3.jpg","photos/scallop-1.jpg","photos/sea-cucumber-1.jpg","photos/sea-otter-1.jpg","photos/sea-otter-2.jpg","photos/sea-slug-1.jpg","photos/sea-slug-2.jpg","photos/sea-urchin-1.jpg","photos/sea-urchin-2.jpg","photos/seahorse-1.jpg","photos/seahorse-2.jpg","photos/seahorse-3.jpg","photos/seal-1.jpg","photos/seal-2.jpg","photos/shark-1.jpg","photos/shark-2.jpg","photos/shark-3.jpg","photos/sparrow-1.jpg","photos/squid-1.jpg","photos/starfish-1.jpg","photos/starfish-2.jpg","photos/starfish-3.jpg","photos/starling-1.jpg","photos/sun-1.jpg","photos/sun-2.jpg","photos/sun-3.jpg","photos/sunfish-1.jpg","photos/sunfish-2.jpg","photos/swan-1.jpg","photos/swan-2.jpg","photos/swan-3.jpg","photos/swordfish-1.jpg","photos/toucan-1.jpg","photos/toucan-2.jpg","photos/toucan-3.jpg","photos/tuna-1.jpg","photos/turkey-1.jpg","photos/turtle-1.jpg","photos/turtle-2.jpg","photos/turtle-3.jpg","photos/uranus-1.jpg","photos/uranus-2.jpg","photos/uranus-3.png","photos/venus-1.jpg","photos/venus-2.jpg","photos/walrus-1.jpg","photos/walrus-2.jpg","photos/whale-1.jpg","photos/whale-2.jpg","photos/whale-3.jpg","photos/whale-shark-1.jpg","photos/woodpecker-1.jpg"];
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

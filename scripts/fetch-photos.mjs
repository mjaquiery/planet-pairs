// Download the photo deck from Wikimedia Commons.
//
// Reads scripts/photo-sources.json (object id -> Commons file titles),
// keeps only public-domain or Creative Commons files, saves a 640px
// thumbnail of each into public/photos/ and writes src/photos.json with
// the attribution shown on the in-app credits screen.
//
// An object with fewer than AUTO_FILL photos listed and a search in
// scripts/photo-search.json is topped up from that Commons search, skipping
// any file in scripts/photo-rejects.json; the files it picks are written
// back into photo-sources.json so they can be reviewed (and rejected).
//
// Usage: npm run fetch-photos   (needs access to commons.wikimedia.org)
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const API = 'https://commons.wikimedia.org/w/api.php';
const UA = 'PlanetPairs/1.0 (https://github.com/mjaquiery/planet-pairs; toddler matching game)';
const WIDTH = 640;
const MIN_PER_OBJECT = 2;
const AUTO_FILL = 2;
const OK_LICENSE = /^(public domain|pd\b|cc0|cc[ -]by)/i;

const sources = JSON.parse(readFileSync('scripts/photo-sources.json', 'utf8'));
const searches = JSON.parse(readFileSync('scripts/photo-search.json', 'utf8'));
const rejects = new Set(JSON.parse(readFileSync('scripts/photo-rejects.json', 'utf8')));
for (const object of Object.keys(searches)) sources[object] ??= [];
mkdirSync('public/photos', { recursive: true });

const stripHtml = (s = '') =>
  s.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/\s+/g, ' ').trim();

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Fetch with retries: Commons answers 429 when asked too quickly, so wait
// (as long as Retry-After says, or longer each time) and try again.
async function get(url) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.ok || attempt >= 5 || (res.status !== 429 && res.status < 500)) return res;
    const wait = Number(res.headers.get('retry-after')) * 1000 || 2000 * 2 ** attempt;
    console.log(`wait ${wait / 1000}s after ${res.status} for ${url}`);
    await sleep(wait);
  }
}

async function api(params) {
  const url = `${API}?${new URLSearchParams({ format: 'json', formatversion: '2', origin: '*', ...params })}`;
  const res = await get(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

// Commons answers a busy search with an error in a 200 reply, so retry.
async function suggest(name, limit = 12) {
  // Leave out eggs, skeletons and diagrams, which a toddler can't match.
  const srsearch = `${searches[name] ?? name.replace(/-/g, ' ')} -egg -eggs -skeleton -diagram filetype:bitmap`;
  for (let attempt = 0; ; attempt++) {
    await sleep(1000);
    const r = await api({ action: 'query', list: 'search', srnamespace: '6', srlimit: String(limit), srsearch });
    if (r.query) return r.query.search.map((s) => s.title);
    console.log(`search for ${name} failed: ${r.error?.code ?? 'no result'} ${r.error?.info ?? ''}`);
    if (attempt >= 4) return [];
    await sleep(5000 * 2 ** attempt);
  }
}

// Photos from the previous run, by Commons page, so unchanged ones are
// reused instead of downloaded again. Read into memory first, because a
// photo can move to another file name when the list changes.
const previous = new Map();
for (const old of JSON.parse(readFileSync('src/photos.json', 'utf8')).photos ?? []) {
  const path = `public/photos/${old.file}`;
  if (existsSync(path)) previous.set(old.source, { ...old, bytes: readFileSync(path) });
}

const photos = [];
const problems = [];

for (const [object, listed] of Object.entries(sources)) {
  // Top up from the object's search; candidates that fail the licence
  // check are dropped and the first few good ones kept.
  const auto = new Set();
  if (listed.length < AUTO_FILL && searches[object]) {
    const want = AUTO_FILL - listed.length;
    for (const t of await suggest(object, 30)) {
      if (auto.size >= want * 4) break;
      if (!rejects.has(t) && !listed.includes(t)) auto.add(t);
    }
    if (auto.size) console.log(`auto ${object}: ${auto.size} candidates`);
  }
  const titles = [...listed, ...auto];
  const kept = [];
  if (!titles.length) {
    problems.push(`${object}: no photos listed`);
    continue;
  }
  const r = await api({
    action: 'query',
    prop: 'imageinfo',
    iiprop: 'url|extmetadata|mime',
    iiurlwidth: String(WIDTH),
    titles: titles.join('|'),
  });
  let n = 0;
  for (const title of titles) {
    if (auto.has(title) && kept.length >= Math.max(listed.length, AUTO_FILL)) break;
    const norm = r.query.normalized?.find((x) => x.from === title)?.to ?? title;
    const page = r.query.pages.find((p) => p.title === norm);
    const info = page?.imageinfo?.[0];
    if (!info) {
      if (!auto.has(title)) problems.push(`${object}: missing ${title}`);
      continue;
    }
    const meta = info.extmetadata ?? {};
    const license = stripHtml(meta.LicenseShortName?.value) || 'unknown';
    if (!OK_LICENSE.test(license)) {
      if (!auto.has(title)) problems.push(`${object}: skipped ${title} (licence: ${license})`);
      continue;
    }
    if (auto.has(title) && !/^image\/(jpeg|png)$/.test(info.mime)) continue;
    const ext = (info.thumbmime ?? info.mime) === 'image/png' ? 'png' : 'jpg';
    const file = `${object}-${++n}.${ext}`;
    const old = previous.get(info.descriptionurl);
    if (old && old.file.endsWith(`.${ext}`)) {
      writeFileSync(`public/photos/${file}`, old.bytes);
    } else {
      const res = await get(info.thumburl ?? info.url);
      if (!res.ok) {
        problems.push(`${object}: download failed ${res.status} for ${title}`);
        n--;
        continue;
      }
      writeFileSync(`public/photos/${file}`, Buffer.from(await res.arrayBuffer()));
      await sleep(500);
    }
    kept.push(title);
    photos.push({
      file,
      object,
      title: norm.replace(/^File:/, '').replace(/\.\w+$/, ''),
      artist: stripHtml(meta.Artist?.value) || stripHtml(meta.Credit?.value) || 'Unknown',
      license,
      source: info.descriptionurl,
    });
    console.log(`ok   ${file}  <- ${norm} [${license}]`);
  }
  // Write back what was picked (and drop listed files that failed only if
  // they were automatic picks; hand-listed ones stay so the problem shows).
  sources[object] = [...listed, ...kept.filter((t) => auto.has(t))];
  if (n < MIN_PER_OBJECT) {
    problems.push(`${object}: only ${n} usable photo(s); candidates:\n    ${(await suggest(object)).join('\n    ')}`);
  }
}

// Remove photos left over from a previous run that are no longer listed.
const keep = new Set(photos.map((p) => p.file));
for (const old of JSON.parse(readFileSync('src/photos.json', 'utf8')).photos ?? []) {
  if (!keep.has(old.file) && existsSync(`public/photos/${old.file}`)) rmSync(`public/photos/${old.file}`);
}
writeFileSync('src/photos.json', `${JSON.stringify({ photos }, null, 2)}\n`);
writeFileSync('scripts/photo-sources.json', `${JSON.stringify(sources, null, 2)}\n`);

if (problems.length) {
  console.log(`\nProblems:\n  ${problems.join('\n  ')}`);
  process.exitCode = 1;
}
// The workflow commits only a run that got this far.
console.log('\nDone.');

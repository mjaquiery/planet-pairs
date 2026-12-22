// Cut the backs of the photo decks out of their full-size photos on Wikimedia
// Commons and save them as public/backs/<theme>-photo.webp. The photos, the
// part of each to use and the credits are in src/photo-backs.json.
//
// Usage: npm run make-photo-backs [-- sea birds]
//
// Needs access to upload.wikimedia.org. Downloads are kept in
// node_modules/.cache/photo-backs/, so changing a crop doesn't fetch again.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const OUT = 'public/backs';
const CACHE = 'node_modules/.cache/photo-backs';
const WIDTH = 640;

const only = process.argv.slice(2);
const backs = JSON.parse(readFileSync('src/photo-backs.json', 'utf8')).filter((b) => !only.length || only.includes(b.theme));
mkdirSync(OUT, { recursive: true });
mkdirSync(CACHE, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
for (const { theme, source, crop } of backs) {
  // Commons keeps each file in a folder named after the hash of its name.
  const name = decodeURIComponent(source.split('/wiki/File:')[1]);
  const hash = createHash('md5').update(name).digest('hex');
  const cached = `${CACHE}/${hash}.jpg`;
  if (!existsSync(cached)) {
    const url = `https://upload.wikimedia.org/wikipedia/commons/${hash[0]}/${hash.slice(0, 2)}/${encodeURIComponent(name)}`;
    const res = await fetch(url, { headers: { 'User-Agent': 'PlanetPairs/1.0 (card back maker)' } });
    if (!res.ok) throw new Error(`${res.status} ${url} (retry after ${res.headers.get('retry-after') ?? '?'}s)`);
    writeFileSync(cached, Buffer.from(await res.arrayBuffer()));
  }
  const src = `data:image/jpeg;base64,${readFileSync(cached, 'base64')}`;
  const data = await page.evaluate(cut, { src, crop, width: WIDTH });
  writeFileSync(`${OUT}/${theme}-photo.webp`, Buffer.from(data, 'base64'));
  console.log(`ok ${theme}`);
}
await browser.close();

/** Runs in the browser: the 4:5 crop as base64 WebP. */
async function cut({ src, crop: [left, top, tall], width }) {
  const img = new Image();
  img.src = src;
  await img.decode();
  const h = (img.naturalHeight * tall) / 100;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = width * 1.25;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, (img.naturalWidth * left) / 100, (img.naturalHeight * top) / 100, h * 0.8, h, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/webp', 0.8).split(',')[1];
}

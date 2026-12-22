// Colour in the SVG drawings (src/cartoons.ts and src/drawings/) with crayon
// and save them as public/crayons/<id>.webp, which is what the game shows.
// Run with `npm run make-crayons` after changing a drawing; add ids to redo
// just those (`npm run make-crayons -- robin sun`). The scribbles are random
// but seeded by id, so a drawing always comes out the same.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { chromium } from '@playwright/test';
import { createServer } from 'vite';

const OUT = 'public/crayons';
const SIZE = 512;
const WORKERS = Math.min(4, availableParallelism());

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { DRAWINGS, cartoonSvg } = await vite.ssrLoadModule('/src/cartoons.ts');
const all = Object.keys(DRAWINGS);
const only = process.argv.slice(2);
const unknown = only.filter((id) => !all.includes(id));
if (unknown.length) throw new Error(`No drawing called ${unknown.join(', ')}`);

mkdirSync(OUT, { recursive: true });
if (!only.length) {
  for (const f of readdirSync(OUT)) if (!all.includes(f.replace(/\.webp$/, ''))) rmSync(`${OUT}/${f}`);
}

const queue = only.length ? [...only] : [...all];
await Promise.all(
  Array.from({ length: Math.min(WORKERS, queue.length) }, async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    for (let id = queue.shift(); id; id = queue.shift()) {
      const data = await page.evaluate(crayon, { id, svg: cartoonSvg(id), size: SIZE });
      writeFileSync(`${OUT}/${id}.webp`, Buffer.from(data, 'base64'));
    }
    await browser.close();
  }),
);
await vite.close();

/** Runs in the browser: redraws one SVG in crayon, returning base64 WebP. */
async function crayon({ id, svg, size }) {
  const NS = 'http://www.w3.org/2000/svg';
  let seed = [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 2147483647, 7) || 1;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const between = (a, b) => a + (b - a) * rand();

  document.body.innerHTML = svg;
  const root = document.body.firstElementChild;
  root.setAttribute('xmlns', NS);
  root.setAttribute('width', size);
  root.setAttribute('height', size);

  const make = (name, attrs, ...kids) => {
    const el = document.createElementNS(NS, name);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    el.append(...kids);
    return el;
  };
  const defs = make('defs', {});
  const markup = (s) => defs.insertAdjacentHTML('beforeend', s);
  const region = 'filterUnits="userSpaceOnUse" x="-150" y="-150" width="500" height="500" color-interpolation-filters="sRGB"';

  // An unsteady hand: each shape wanders its own way, so edges don't quite meet.
  const wobble = (name, drift, rough) =>
    markup(`<filter id="${name}" ${region}>
      <feTurbulence type="fractalNoise" baseFrequency=".014" numOctaves="2" seed="${Math.floor(between(1, 9999))}" result="slow"/>
      <feDisplacementMap in="SourceGraphic" in2="slow" scale="${drift}" xChannelSelector="R" yChannelSelector="G" result="moved"/>
      <feTurbulence type="fractalNoise" baseFrequency=".35" numOctaves="2" seed="${Math.floor(between(1, 9999))}" result="fast"/>
      <feDisplacementMap in="moved" in2="fast" scale="${rough}" xChannelSelector="R" yChannelSelector="G"/>
    </filter>`);

  // Wax only catches the bumps of the paper.
  markup(`<filter id="paper" ${region}>
    <feTurbulence type="fractalNoise" baseFrequency=".42" numOctaves="3" seed="11"/>
    <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 -5 0 0 3.75" result="bumps"/>
    <feComposite in="SourceGraphic" in2="bumps" operator="in"/>
  </filter>`);

  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgb = (colour) => {
    ctx.fillStyle = colour;
    ctx.fillRect(0, 0, 1, 1);
    return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3);
  };
  /** A flat colour for a fill; gradients use their last (outer) stop. */
  const flat = (paint) => {
    const ref = /url\(["']?#([^"')]+)/.exec(paint);
    if (!ref) return rgb(paint);
    const stops = document.getElementById(ref[1])?.querySelectorAll('stop');
    return stops?.length ? rgb(getComputedStyle(stops[stops.length - 1]).stopColor) : [128, 128, 128];
  };
  const css = (c) => `rgb(${c.map(Math.round).join(',')})`;

  /** Back-and-forth colouring-in that covers a box. */
  const scribble = (box, angle, gap) => {
    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;
    const reach = Math.hypot(box.width, box.height) / 2 + 3;
    const [c, s] = [Math.cos(angle), Math.sin(angle)];
    const at = (u, v) => `${(cx + u * c - v * s).toFixed(1)} ${(cy + u * s + v * c).toFixed(1)}`;
    let d = `M${at(-reach, -reach)}`;
    let side = 1;
    for (let v = -reach; v < reach; v += gap * between(0.6, 1.4)) {
      d += ` Q${at(0, v + between(-3, 3))} ${at(side * reach, v)}`;
      side = -side;
    }
    return d;
  };

  const lean = between(-1.1, -0.6);
  const shapes = [...root.querySelectorAll('path,ellipse,circle,polygon,polyline,rect,line,text')].filter(
    (el) => !el.closest('defs,clipPath,mask,pattern,symbol'),
  );
  shapes.forEach((el, i) => {
    const style = getComputedStyle(el);
    const box = el.getBBox();
    const small = Math.max(box.width, box.height) < 24;
    const filled = style.fill !== 'none' && box.width > 0 && box.height > 0;
    const stroked = style.stroke !== 'none';
    const group = make('g', { filter: `url(#w${i})` });
    wobble(`w${i}`, small ? 5 : 13, small ? 1.2 : 2.2);
    for (const a of ['transform', 'opacity']) {
      if (!el.hasAttribute(a)) continue;
      group.setAttribute(a, el.getAttribute(a));
      el.removeAttribute(a);
    }
    const faint = Number(group.getAttribute('opacity') ?? 1) < 0.75;
    el.replaceWith(group);
    group.append(el);
    // Eyes, smiles and thin lines are single firm marks: the wobble is enough.
    if (!filled || small) return;

    const paint = style.fill;
    const colour = flat(paint);
    const light = colour.reduce((a, b) => a + b) / 3;

    // Pressed lightly all over, then coloured in harder on top.
    const wash = el.cloneNode();
    wash.setAttribute('fill', '#fff');
    wash.setAttribute('stroke', 'none');
    wash.setAttribute('opacity', light < 90 ? 0.25 : 0.4);

    const inside = el.cloneNode();
    for (const [k, v] of Object.entries({ fill: '#fff', stroke: '#fff', 'stroke-width': 4, opacity: 1 })) {
      inside.setAttribute(k, v);
    }
    defs.append(make('mask', { id: `m${i}`, maskUnits: 'userSpaceOnUse', x: -150, y: -150, width: 500, height: 500 }, inside));
    const strokes = [0, between(0.25, 0.6)].map((turn, pass) =>
      make('path', {
        d: scribble(box, lean + between(-0.35, 0.35) + turn, pass ? 9 : 5),
        fill: 'none',
        // Near-white shapes need grey scribbles or the crayon wouldn't show.
        stroke: light > 235 ? css(colour.map((c) => c * 0.88)) : paint,
        'stroke-width': pass ? 2.4 : 3.6,
        'stroke-linejoin': 'round',
        opacity: light > 235 ? 0.55 : 0.85,
      }),
    );
    group.append(wash, make('g', { mask: `url(#m${i})` }, ...strokes));

    if (stroked) {
      const line = el.cloneNode();
      line.setAttribute('fill', 'none');
      group.append(line);
    } else if (!faint) {
      const line = el.cloneNode();
      const dark = light < 60 ? colour.map((c) => c + 45) : colour.map((c) => c * 0.72);
      for (const [k, v] of Object.entries({ fill: 'none', stroke: css(dark), 'stroke-width': 2.6, 'stroke-linejoin': 'round' })) {
        line.setAttribute(k, v);
      }
      group.append(line);
    }
  });

  const picture = make('g', { filter: 'url(#paper)' }, ...root.childNodes);
  root.append(defs, picture);

  const img = new Image();
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(root))}`;
  await img.decode();
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  canvas.getContext('2d').drawImage(img, 0, 0, size, size);
  return canvas.toDataURL('image/webp', 0.65).split(',')[1];
}

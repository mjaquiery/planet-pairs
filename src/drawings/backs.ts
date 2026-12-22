import { ring } from '../cartoon-parts';
import type { ThemeId } from '../objects';

/**
 * The backs of the crayon decks and the numbers deck, in a 200×250 viewBox:
 * places and textures rather than things, so a back is never mistaken for a
 * front. `paper` is the colour of the paper that shows through the crayon.
 *
 * The game shows `public/backs/<theme>-crayon.webp`: run
 * `npm run make-crayons -- backs` after changing one.
 */
export interface BackDrawing {
  paper: string;
  svg: string;
}

const back = (paper: string, body: string): BackDrawing => ({
  paper,
  svg: `<svg viewBox="0 0 200 250">${body}</svg>`,
});

/** Past the edges all round, so that wobbly edges stay out of sight. */
const cover = (fill: string) => `<rect x="-20" y="-20" width="240" height="290" fill="${fill}"/>`;

const star = ([x, y, size, turn, fill]: [number, number, number, number, string]) =>
  `<polygon points="${ring(10, x, y, [size, size * 0.45], turn - 90)}" fill="${fill}"/>`;

const BIG_STARS: [number, number, number, number, string][] = [
  [42, 48, 17, 8, '#ffd54f'],
  [150, 30, 10, -6, '#fff3b0'],
  [104, 92, 12, 14, '#ffe082'],
  [164, 128, 18, -10, '#ffd54f'],
  [34, 142, 10, 10, '#fff3b0'],
  [88, 176, 16, -8, '#ffca28'],
  [156, 212, 12, 12, '#ffe082'],
  [36, 218, 13, -14, '#ffd54f'],
];
const SMALL_STARS = [[84, 28, 2.2], [186, 70, 3.4], [18, 92, 3.6], [70, 118, 2.7], [132, 164, 3.4], [122, 58, 2.4], [62, 82, 2.6], [186, 176, 2.9], [118, 222, 2.9], [70, 236, 3.4], [12, 180, 3.9], [190, 236, 3.3], [14, 16, 2.5], [140, 96, 2.5], [104, 146, 2.7]];

const wave = (fill: string, row: number) => {
  const crest = `M${row % 2 ? -85 : -60} ${36 + row * 40}${' q13 -24 26 -8 q8 10 24 8'.repeat(7)}`;
  return `<path d="${crest} L320 290 L-60 290 Z" fill="${fill}"/>
    <path d="${crest}" transform="translate(0 9)" stroke="#e8fbff" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
};

const SCALE_COLOURS = ['#ff8a3d', '#ffb03b', '#ff6f61', '#ffc857', '#f98f5a'];
/** Rows of scales, bottom row first so that each overlaps the one below. */
const scales = () => {
  let out = '';
  for (let row = 8; row >= -1; row--) {
    for (let col = -1; col < 5; col++) {
      const x = col * 50 + (row % 2 ? 50 : 25);
      const y = row * 30 + 8;
      const fill = SCALE_COLOURS[(col * 2 + row * 3 + 15) % SCALE_COLOURS.length];
      out += `<path d="M${x - 26} ${y - 4} L${x - 26} ${y + 6} C${x - 24} ${y + 30} ${x - 10} ${y + 40} ${x} ${y + 42} C${x + 10} ${y + 40} ${x + 24} ${y + 30} ${x + 26} ${y + 6} L${x + 26} ${y - 4} Z" fill="${fill}"/>
        <path d="M${x - 9} ${y + 27} Q${x} ${y + 33} ${x + 9} ${y + 27}" stroke="#fff3d6" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    }
  }
  return out;
};

const GREENS = ['#1f9d55', '#5cbf3a', '#12877a'];
/** One peacock feather: loose wisps either side of a thin quill, and a big eye. */
const peacockFeather = () => {
  const wisp = (d: string, i: number) =>
    `<path d="${d}" stroke="${GREENS[i % GREENS.length]}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const sides = Array.from({ length: 13 }, (_, i) => {
    const y = 226 - i * 9;
    const reach = 46 + 26 * Math.sin((i / 12) * 2.4);
    return [-1, 1].map((side) => wisp(`M100 ${y} Q${100 + side * reach * 0.55} ${y - 8} ${100 + side * reach} ${y - 40 - (i % 2) * 7}`, i)).join('');
  }).join('');
  // Wisps fanning out all round the top of the eye.
  const top = Array.from({ length: 19 }, (_, i) => {
    const a = ((-198 + i * 12) * Math.PI) / 180;
    const out = i % 2 ? 1 : 0.92;
    const p = (rx: number, ry: number) => `${(100 + rx * Math.cos(a)).toFixed(1)} ${(82 + ry * Math.sin(a)).toFixed(1)}`;
    return wisp(`M${p(36, 42)} L${p(70 * out, 72 * out)}`, i);
  }).join('');
  return `<g transform="rotate(8 100 125)">
    ${sides}${top}
    <path d="M100 120 Q102 190 94 262" stroke="#fff3cf" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="82" rx="46" ry="52" fill="#7cc242"/>
    <ellipse cx="100" cy="84" rx="36" ry="42" fill="#d98a2b"/>
    <ellipse cx="100" cy="88" rx="26" ry="30" fill="#1fc0d0"/>
    <path d="M100 104 C94 112 82 104 83 90 C84 76 92 70 100 70 C108 70 116 76 117 90 C118 104 106 112 100 104 Z" fill="#2b2f96"/>
  </g>`;
};

const squares = () => {
  const lines = Array.from({ length: 11 }, (_, i) => i * 25);
  const line = (d: string) => `<path d="${d}" stroke="#a9cdf0" stroke-width="2"/>`;
  return [...lines.map((x) => line(`M${x} -10 V260`)), ...lines.map((y) => line(`M-10 ${y} H210`))].join('');
};
const strokes = (colour: string, ...ds: string[]) =>
  ds.map((d) => `<path d="${d}" stroke="${colour}" stroke-width="13" stroke-linecap="round" fill="none"/>`).join('');
const dot = (x: number, y: number, fill: string) => `<circle cx="${x}" cy="${y}" r="8" fill="${fill}"/>`;

export const BACK_DRAWINGS: Record<ThemeId, BackDrawing> = {
  space: back(
    '#141a4d',
    cover('#26307f') +
      '<path d="M-20 190 Q50 120 100 130 T220 40 L220 105 Q150 130 110 185 T-20 260 Z" fill="#5a3fa8" opacity=".7"/>' +
      BIG_STARS.map(star).join('') +
      SMALL_STARS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join(''),
  ),
  sea: back('#d9f3fb', cover('#a5e3f3') + ['#6fd0e6', '#46b9dc', '#2b9fd0', '#1f86c0', '#1a6eac', '#16589a'].map(wave).join('')),
  fish: back('#ffe3b8', cover('#ff9f55') + scales()),
  birds: back('#f3e6ff', cover('#cbb2f2') + peacockFeather()),
  numbers: back(
    '#fffdf4',
    squares() +
      strokes('#e0457b', 'M30 50H74', 'M52 28V72') +
      strokes('#2b7fd6', 'M128 48H172') +
      strokes('#7a4fc9', 'M78 115H122', 'M78 135H122') +
      strokes('#1f9e6e', 'M33.5 183.5L66.5 216.5', 'M66.5 183.5L33.5 216.5') +
      strokes('#e07b00', 'M128 200H172') + dot(150, 181, '#e07b00') + dot(150, 219, '#e07b00'),
  ),
};

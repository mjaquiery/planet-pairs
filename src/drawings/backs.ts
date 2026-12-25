import { ring } from '../cartoon-parts';
import type { ThemeId } from '../objects';

/**
 * The backs of the crayon decks and the numbers and letters decks, in a 200×250 viewBox:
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
/**
 * A peacock feather with its eye at (x, y), leaning over by `lean` degrees:
 * a long, slightly bent quill with wisps either side, and more wisps fanning
 * out round the eye.
 */
const peacockFeather = (x: number, y: number, lean: number, length: number) => {
  const line = (d: string, colour: string, width: number) =>
    `<path d="${d}" stroke="${colour}" stroke-width="${width}" fill="none" stroke-linecap="round"/>`;
  const bend = (down: number) => 9 * Math.sin((down / length) * Math.PI);
  const count = Math.round((length - 50) / 6);
  const sides = Array.from({ length: count }, (_, i) => {
    const down = length - 22 - i * 6;
    const reach = 17 + 13 * (i / count);
    const from = bend(down);
    return [-1, 1]
      .map((side) =>
        line(
          `M${from.toFixed(1)} ${down} q${(side * reach * 0.6).toFixed(1)} -3 ${(side * reach).toFixed(1)} ${i % 2 ? -23 : -19}`,
          GREENS[i % GREENS.length],
          3,
        ),
      )
      .join('');
  }).join('');
  const fringe = Array.from({ length: 21 }, (_, i) => {
    const a = ((-205 + i * 11.5) * Math.PI) / 180;
    const p = (r: number) => `${(r * Math.cos(a)).toFixed(1)} ${(r * 1.1 * Math.sin(a)).toFixed(1)}`;
    return line(`M${p(26)} L${p(i % 2 ? 43 : 38)}`, GREENS[i % GREENS.length], 3);
  }).join('');
  const quill = Array.from({ length: 9 }, (_, i) => {
    const down = 24 + ((length - 24) * i) / 8;
    return `${bend(down).toFixed(1)} ${down.toFixed(1)}`;
  });
  return `<g transform="translate(${x} ${y}) rotate(${lean})">
    ${sides}${fringe}${line(`M${quill.join(' L')}`, '#a8743a', 4)}
    <ellipse cx="0" cy="0" rx="28" ry="32" fill="#7cc242"/>
    <ellipse cx="0" cy="1" rx="22" ry="26" fill="#d98a2b"/>
    <ellipse cx="0" cy="4" rx="16" ry="18.5" fill="#1fc0d0"/>
    <path d="M0 13 C-4 18 -11 13 -10 5 C-10 -4 -5 -7 0 -7 C5 -7 10 -4 10 5 C11 13 4 18 0 13 Z" fill="#2b2f96"/>
  </g>`;
};

const squares = () => {
  const lines = Array.from({ length: 11 }, (_, i) => i * 25);
  const line = (d: string) => `<path d="${d}" stroke="#a9cdf0" stroke-width="2"/>`;
  return [...lines.map((x) => line(`M${x} -10 V260`)), ...lines.map((y) => line(`M-10 ${y} H210`))].join('');
};
const strokes = (colour: string, ...ds: string[]) =>
  ds.map((d) => `<path d="${d}" stroke="${colour}" stroke-width="13" stroke-linecap="round" fill="none"/>`).join('');
/** Handwriting practice: rows of ruled lines with a pattern along each. */
const ruled = (row: number) => {
  const y = row * 62 + 22;
  const line = (dy: number, width: number) =>
    `<path d="M-10 ${y + dy} H210" stroke="#8fbce8" stroke-width="${width}"/>`;
  return line(0, 1.5) + line(40, 3);
};
const pattern = (colour: string, d: string) =>
  `<path d="${d}" stroke="${colour}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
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
  birds: back(
    '#fff6d6',
    cover('#ffe07a') + peacockFeather(50, 54, 9, 222) + peacockFeather(154, 158, 55, 180) + peacockFeather(138, 68, 33, 238),
  ),
  numbers: back(
    '#fffdf4',
    squares() +
      strokes('#e0457b', 'M30 50H74', 'M52 28V72') +
      strokes('#2b7fd6', 'M128 48H172') +
      strokes('#7a4fc9', 'M78 115H122', 'M78 135H122') +
      strokes('#1f9e6e', 'M33.5 183.5L66.5 216.5', 'M66.5 183.5L33.5 216.5') +
      strokes('#e07b00', 'M128 200H172') + dot(150, 181, '#e07b00') + dot(150, 219, '#e07b00'),
  ),
  letters: back(
    '#fff3c9',
    [0, 1, 2, 3].map(ruled).join('') +
      pattern('#e0457b', `M-14 62${' q14 -76 28 0'.repeat(8)}`) +
      pattern('#2b7fd6', `M-14 124${' l14 -38 l14 38'.repeat(8)}`) +
      pattern('#1f9e6e', `M-20 186${' c34 0 36 -40 18 -40 c-18 0 -16 40 18 40'.repeat(6)}`) +
      pattern('#7a4fc9', `M-14 208${' q14 76 28 0'.repeat(8)}`),
  ),
};

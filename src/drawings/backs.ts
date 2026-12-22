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

const cloud = (x: number, y: number, scale: number) =>
  `<path transform="translate(${x} ${y}) scale(${scale})" d="M-44 16 C-62 14 -60 -10 -40 -10 C-38 -32 -10 -36 -2 -20 C10 -34 36 -26 34 -8 C56 -10 58 16 40 16 Z" fill="#ffffff"/>`;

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
  birds: back(
    '#d6efff',
    cover('#6cc0f5') +
      cloud(58, 52, 1) + cloud(158, 98, 0.78) + cloud(46, 150, 0.7) + cloud(136, 200, 1.1) + cloud(172, 20, 0.45) + cloud(20, 232, 0.5),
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
};

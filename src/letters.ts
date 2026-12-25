/**
 * The letters deck: each pair is a capital letter and its small letter,
 * handwritten on ruled lines.
 */

/** Declared in styles.css. */
export const LETTER_FONT = "'Playwrite GB S'";

const FONT_SIZE = 140;
/** Where letters sit in the 200×200 viewBox, so that tall ones and tails both fit. */
const BASELINE = 135;

/** Heights in the font above the line that letters sit on, as a share of its size. */
const HEIGHTS = { tall: 0.875, small: 0.5, base: 0, tail: -0.39 };
export type Rule = keyof typeof HEIGHTS;

/** How far down the viewBox each ruled line is. */
export const RULES = Object.fromEntries(
  Object.entries(HEIGHTS).map(([rule, height]) => [rule, BASELINE - height * FONT_SIZE]),
) as Record<Rule, number>;

/** A matching pair: the capital and the small letter. */
export function letterPair(letter: string): [string, string] {
  return [letter.toUpperCase(), letter.toLowerCase()];
}

/** A card face for a letter. The lines are extra long, to reach the edges of any card. */
export function letterSvg(letter: string): string {
  const line = (rule: Rule, attrs: string) => `<path d="M-1000 ${RULES[rule]}H1200" ${attrs}/>`;
  return `<svg class="cartoon letter" viewBox="0 0 200 200" aria-hidden="true"><g stroke="#4a7fc4" fill="none">${
    line('tall', 'stroke-width="1.5" opacity=".4"') +
    line('small', 'stroke-width="1.5" opacity=".5" stroke-dasharray="7 6"') +
    line('base', 'stroke-width="2.5" opacity=".6"') +
    line('tail', 'stroke-width="1.5" opacity=".4"')
  }</g><text x="100" y="${BASELINE}" text-anchor="middle" font-family="${LETTER_FONT}" font-size="${FONT_SIZE}" font-weight="400" fill="#3a2c6b">${letter}</text></svg>`;
}

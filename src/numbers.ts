/**
 * The numbers deck: each card shows a number from 1 to 20, either written
 * plainly or as a sum that makes it, using only numbers from 1 to 20 and
 * one of + − × ÷. Two cards match when they come to the same number.
 */

export const MIN = 1;
export const MAX = 20;

export type Operator = '+' | '−' | '×' | '÷';
export const OPERATORS: readonly Operator[] = ['+', '−', '×', '÷'];

const inRange = (x: number) => Number.isInteger(x) && x >= MIN && x <= MAX;

/** Every expression `a op b` with a and b in 1–20 that equals n, by operator. */
export function expressionsFor(n: number): Record<Operator, string[]> {
  const out: Record<Operator, string[]> = { '+': [], '−': [], '×': [], '÷': [] };
  for (let a = MIN; a <= MAX; a++) {
    if (inRange(n - a)) out['+'].push(`${a}+${n - a}`);
    if (inRange(a - n)) out['−'].push(`${a}−${a - n}`);
    if (n % a === 0 && inRange(n / a)) out['×'].push(`${a}×${n / a}`);
    if (inRange(a * n)) out['÷'].push(`${a * n}÷${a}`);
  }
  return out;
}

/**
 * A random way of writing n: the plain numeral or one of its sums. Each
 * kind (numeral, +, −, ×, ÷) is equally likely when it has anything left
 * once `exclude` is removed, so cards aren't mostly additions.
 */
export function pickExpression(n: number, rng: () => number, exclude: readonly string[] = []): string {
  const groups = [[String(n)], ...Object.values(expressionsFor(n))]
    .map((g) => g.filter((e) => !exclude.includes(e)))
    .filter((g) => g.length > 0);
  if (!groups.length) throw new Error(`No way left to write ${n}`);
  const group = groups[Math.floor(rng() * groups.length)];
  return group[Math.floor(rng() * group.length)];
}

/** Two different ways of writing n, for a matching pair. */
export function expressionPair(n: number, rng: () => number): [string, string] {
  const first = pickExpression(n, rng);
  return [first, pickExpression(n, rng, [first])];
}

/** The value of a card's text: a numeral or a single `a op b`. */
export function evaluate(expr: string): number {
  const m = /^(\d+)(?:([+−×÷])(\d+))?$/.exec(expr);
  if (!m) throw new Error(`Not an expression: ${expr}`);
  const a = Number(m[1]);
  if (!m[2]) return a;
  const b = Number(m[3]);
  switch (m[2] as Operator) {
    case '+':
      return a + b;
    case '−':
      return a - b;
    case '×':
      return a * b;
    case '÷':
      return a / b;
  }
}

const OP_COLOURS: Record<Operator, string> = {
  '+': '#e0457b',
  '−': '#2b7fd6',
  '×': '#1f9e6e',
  '÷': '#c26a00',
};

/** A card face for a number or sum, drawn as text in a 200×200 viewBox. */
export function numberSvg(expr: string): string {
  const size = [0, 130, 120, 84, 60, 54][expr.length] ?? 48;
  const parts = expr
    .split(/([+−×÷])/)
    .map((p, i) => {
      const fill = OP_COLOURS[p as Operator];
      return `<tspan${fill ? ` fill="${fill}"` : ''}${i ? ' dx="5"' : ''}>${p}</tspan>`;
    })
    .join('');
  return `<svg class="cartoon number" viewBox="0 0 200 200" aria-hidden="true"><text x="100" y="104" text-anchor="middle" dominant-baseline="central" font-size="${size}" font-weight="900" fill="#3a2c6b">${parts}</text></svg>`;
}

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

export type Kind = 'numeral' | Operator;

/**
 * How often each kind of card comes up: 80% plain numbers, additions and
 * subtractions, 20% multiplications and divisions, with twice as many
 * additions as subtractions and multiplications as divisions. Numerals
 * are as common as subtractions.
 */
export const KIND_WEIGHTS: Record<Kind, number> = {
  numeral: 20,
  '+': 40,
  '−': 20,
  '×': 40 / 3,
  '÷': 20 / 3,
};

/**
 * A random way of writing n: the plain numeral or one of its sums, with
 * the kind chosen by `KIND_WEIGHTS`. A kind with nothing left for n once
 * `exclude` is removed (20 has no subtraction) is skipped and the others
 * keep their proportions.
 */
export function pickExpression(n: number, rng: () => number, exclude: readonly string[] = []): string {
  const byKind: Record<Kind, string[]> = { numeral: [String(n)], ...expressionsFor(n) };
  const groups = (Object.keys(byKind) as Kind[])
    .map((kind) => ({ weight: KIND_WEIGHTS[kind], items: byKind[kind].filter((e) => !exclude.includes(e)) }))
    .filter((g) => g.items.length > 0);
  if (!groups.length) throw new Error(`No way left to write ${n}`);
  let r = rng() * groups.reduce((sum, g) => sum + g.weight, 0);
  const group = groups.find((g) => (r -= g.weight) < 0) ?? groups[groups.length - 1];
  return group.items[Math.floor(rng() * group.items.length)];
}

/** What kind of card an expression is. */
export function kindOf(expr: string): Kind {
  return OPERATORS.find((op) => expr.includes(op)) ?? 'numeral';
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

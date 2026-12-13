import { describe, expect, it } from 'vitest';
import {
  evaluate,
  expressionPair,
  expressionsFor,
  kindOf,
  OPERATOR_WEIGHTS,
  OPERATORS,
  pickExpression,
  type Kind,
  type Operator,
} from '../src/numbers';

function seeded(seed = 1) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const operands = (expr: string) => expr.split(/[+−×÷]/).map(Number);

describe('expressionsFor', () => {
  it.each(Array.from({ length: 20 }, (_, i) => i + 1))('only makes valid sums for %i from numbers 1–20', (n) => {
    const all = Object.values(expressionsFor(n)).flat();
    expect(all.length).toBeGreaterThan(0);
    for (const expr of all) {
      expect(evaluate(expr)).toBe(n);
      for (const x of operands(expr)) {
        expect(x).toBeGreaterThanOrEqual(1);
        expect(x).toBeLessThanOrEqual(20);
      }
    }
  });

  it('finds every way, and none outside the range', () => {
    expect(expressionsFor(20)['−']).toEqual([]);
    expect(expressionsFor(20)['÷']).toEqual(['20÷1']);
    expect(expressionsFor(1)['+']).toEqual([]);
    expect(expressionsFor(12)['×']).toEqual(['1×12', '2×6', '3×4', '4×3', '6×2', '12×1']);
    expect(expressionsFor(10)['+']).toHaveLength(9);
  });
});

describe('picking', () => {
  it('uses every operator', () => {
    const rng = seeded(5);
    const seen = new Set<Kind>();
    for (let i = 0; i < 500; i++) seen.add(kindOf(pickExpression(6, rng)));
    expect(seen).toEqual(new Set(OPERATORS));
  });

  it('weights + : − : × : ÷ as 6 : 3 : 1 : 1', () => {
    expect(OPERATOR_WEIGHTS).toEqual({ '+': 6, '−': 3, '×': 1, '÷': 1 });
    const total = Object.values(OPERATOR_WEIGHTS).reduce((a, b) => a + b, 0);

    // 12 can be written every way, so picks should follow the weights.
    const rng = seeded(11);
    const counts: Record<Operator, number> = { '+': 0, '−': 0, '×': 0, '÷': 0 };
    const draws = 30_000;
    for (let i = 0; i < draws; i++) counts[kindOf(pickExpression(12, rng)) as Operator]++;
    for (const op of OPERATORS) expect(counts[op] / draws).toBeCloseTo(OPERATOR_WEIGHTS[op] / total, 1);
  });

  it('skips operators that cannot make the number', () => {
    const rng = seeded(3);
    for (let i = 0; i < 500; i++) {
      expect(kindOf(pickExpression(20, rng))).not.toBe('−');
      expect(kindOf(pickExpression(1, rng))).not.toBe('+');
    }
  });

  it('pairs the plain number with a sum that makes it', () => {
    const rng = seeded(9);
    for (let i = 0; i < 2000; i++) {
      const n = (i % 20) + 1;
      const [a, b] = expressionPair(n, rng);
      expect(a).toBe(String(n));
      expect(kindOf(b)).not.toBe('numeral');
      expect(evaluate(b)).toBe(n);
    }
  });
});

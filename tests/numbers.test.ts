import { describe, expect, it } from 'vitest';
import {
  evaluate,
  expressionPair,
  expressionsFor,
  KIND_WEIGHTS,
  kindOf,
  OPERATORS,
  pickExpression,
  type Kind,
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
  it('uses every operator and plain numerals', () => {
    const rng = seeded(5);
    const seen = new Set<Kind>();
    for (let i = 0; i < 500; i++) seen.add(kindOf(pickExpression(6, rng)));
    expect(seen).toEqual(new Set([...OPERATORS, 'numeral']));
  });

  it('is 80% numerals, + and −, 20% × and ÷, with + : − and × : ÷ at 2 : 1', () => {
    const total = Object.values(KIND_WEIGHTS).reduce((a, b) => a + b, 0);
    const share = (k: Kind) => KIND_WEIGHTS[k] / total;
    expect(share('numeral') + share('+') + share('−')).toBeCloseTo(0.8);
    expect(share('×') + share('÷')).toBeCloseTo(0.2);
    expect(share('+') / share('−')).toBeCloseTo(2);
    expect(share('×') / share('÷')).toBeCloseTo(2);

    // 12 can be written every way, so picks should follow the weights.
    const rng = seeded(11);
    const counts: Record<Kind, number> = { numeral: 0, '+': 0, '−': 0, '×': 0, '÷': 0 };
    const draws = 30_000;
    for (let i = 0; i < draws; i++) counts[kindOf(pickExpression(12, rng))]++;
    for (const k of Object.keys(counts) as Kind[]) expect(counts[k] / draws).toBeCloseTo(share(k), 1);
  });

  it('never gives a pair the same card twice', () => {
    const rng = seeded(9);
    for (let i = 0; i < 2000; i++) {
      const n = (i % 20) + 1;
      const [a, b] = expressionPair(n, rng);
      expect(a).not.toBe(b);
      expect(evaluate(a)).toBe(n);
      expect(evaluate(b)).toBe(n);
    }
  });
});

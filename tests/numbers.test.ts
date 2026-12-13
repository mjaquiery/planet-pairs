import { describe, expect, it } from 'vitest';
import { evaluate, expressionPair, expressionsFor, OPERATORS, pickExpression } from '../src/numbers';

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
    const seen = new Set<string>();
    for (let i = 0; i < 500; i++) {
      const expr = pickExpression(6, rng);
      seen.add(OPERATORS.find((op) => expr.includes(op)) ?? 'numeral');
    }
    expect(seen).toEqual(new Set([...OPERATORS, 'numeral']));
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

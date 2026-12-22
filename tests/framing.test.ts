import { describe, expect, it } from 'vitest';
import { framePhoto, type Focus } from '../src/framing';
import focus from '../src/photo-focus.json';

const CARD = 1.25;

/** Where the subject lands on the card, as percentages of it. */
function subject(f: Focus) {
  const r = framePhoto(f, CARD);
  const [x0, y0, x1, y1] = f.box;
  return {
    left: r.left + (x0 * r.width) / 100,
    right: r.left + (x1 * r.width) / 100,
    top: r.top + (y0 * r.height) / 100,
    bottom: r.top + (y1 * r.height) / 100,
  };
}

describe('photo framing', () => {
  it('shows a long fish from nose to tail, with bars', () => {
    const f: Focus = { box: [3, 5, 95, 95], aspect: 2.7 };
    const r = framePhoto(f, CARD);
    expect(r.covers).toBe(false);
    expect(subject(f).left).toBeCloseTo(3);
    expect(subject(f).right).toBeCloseTo(97);
    expect(r.top).toBeCloseTo((100 - r.height) / 2);
  });

  it('fills the card and moves to a subject at the side', () => {
    const f: Focus = { box: [70, 30, 95, 70], aspect: 1.5 };
    const r = framePhoto(f, CARD);
    expect(r.covers).toBe(true);
    expect(subject(f).left).toBeGreaterThan(0);
    expect(subject(f).right).toBeLessThan(100);
    expect(r.left + r.width).toBeGreaterThanOrEqual(100 - 1e-6);
  });

  it('limits how far it enlarges a tiny subject', () => {
    const r = framePhoto({ box: [49, 49, 51, 51], aspect: 0.8 }, CARD);
    expect(r.width).toBeCloseTo(250);
  });

  it('keeps the photo in proportion', () => {
    const r = framePhoto({ box: [10, 20, 60, 70], aspect: 1.5 }, CARD);
    expect(r.width / (r.height * CARD)).toBeCloseTo(1.5);
  });

  it.each(Object.entries(focus))('shows all of the subject in %s', (_, entry) => {
    const [x0, y0, x1, y1, aspect] = entry;
    expect(entry).toHaveLength(5);
    expect(x0 >= 0 && x0 < x1 && x1 <= 100 && y0 >= 0 && y0 < y1 && y1 <= 100).toBe(true);
    const s = subject({ box: [x0, y0, x1, y1], aspect });
    for (const edge of [s.left, s.top]) expect(edge).toBeGreaterThanOrEqual(-1e-6);
    for (const edge of [s.right, s.bottom]) expect(edge).toBeLessThanOrEqual(100 + 1e-6);
  });
});

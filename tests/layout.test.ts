import { describe, expect, it } from 'vitest';
import { GAME_SIZES } from '../src/game';
import { fitGrid, gameLayout } from '../src/layout';

describe('fitGrid', () => {
  it('uses wide grids on landscape screens', () => {
    expect(fitGrid(12, 1000, 700, 10, 1.25)).toMatchObject({ cols: 4, rows: 3 });
    expect(fitGrid(8, 1000, 700, 10, 1.25)).toMatchObject({ cols: 4, rows: 2 });
    expect(fitGrid(4, 1000, 700, 10, 1.25)).toMatchObject({ cols: 2, rows: 2 });
  });

  it('uses tall grids on portrait screens', () => {
    expect(fitGrid(12, 700, 1000, 10, 1.25)).toMatchObject({ cols: 3, rows: 4 });
    expect(fitGrid(8, 700, 1000, 10, 1.25)).toMatchObject({ cols: 2, rows: 4 });
  });

  it('never makes cards overflow', () => {
    const { cols, rows, width } = fitGrid(12, 800, 600, 12, 1.25);
    expect(cols * width + (cols - 1) * 12).toBeLessThanOrEqual(800);
    expect(rows * width * 1.25 + (rows - 1) * 12).toBeLessThanOrEqual(600);
  });
});

describe('gameLayout', () => {
  const screens = [
    ['iPad landscape', 1162, 802],
    ['iPad portrait', 802, 1162],
    ['iPad mini landscape', 1101, 712],
    ['4:3 iPad landscape', 992, 736],
    ['4:3 iPad portrait', 736, 992],
    ['phone landscape', 812, 358],
    ['phone portrait', 358, 812],
  ] as const;

  describe.each(screens)('%s', (name, w, h) => {
    it.each(GAME_SIZES)('fits %i cards and the panel on the screen', (size) => {
      const { landscape, gap, panel, fit } = gameLayout(size, w, h, 1.25);
      const boardW = fit.cols * fit.width + (fit.cols - 1) * gap;
      const boardH = fit.rows * fit.width * 1.25 + (fit.rows - 1) * gap;
      expect(fit.cols * fit.rows).toBe(size);
      expect(boardW + (landscape ? panel + gap : 0)).toBeLessThanOrEqual(w);
      expect(boardH + (landscape ? 0 : panel + gap)).toBeLessThanOrEqual(h);
      // On tablets the cards should fill over 3/4 of the space beside the panel.
      if (name.includes('iPad')) {
        const free = landscape ? (w - panel - gap) * h : w * (h - panel - gap);
        expect((boardW * boardH) / free).toBeGreaterThan(0.75);
      }
    });
  });
});

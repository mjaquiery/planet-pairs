export interface GridFit {
  cols: number;
  rows: number;
  /** Item width in px; height is width × aspect. */
  width: number;
}

/**
 * Find the column count that lets `count` items of the given aspect
 * (height / width) be as large as possible inside `w`×`h`, with `gap`
 * spacing between items. Only layouts that fill every row exactly are
 * considered, unless none exist.
 */
export function fitGrid(count: number, w: number, h: number, gap: number, aspect: number): GridFit {
  let best: GridFit = { cols: 1, rows: count, width: 0 };
  const evenOnly = Array.from({ length: count }, (_, i) => i + 1).some(
    (c) => count % c === 0 && c > 1 && c < count,
  );
  for (let cols = 1; cols <= count; cols++) {
    if (evenOnly && count % cols !== 0) continue;
    const rows = Math.ceil(count / cols);
    const byWidth = (w - gap * (cols - 1)) / cols;
    const byHeight = (h - gap * (rows - 1)) / rows / aspect;
    const width = Math.max(0, Math.floor(Math.min(byWidth, byHeight)));
    if (width > best.width) best = { cols, rows, width };
  }
  return best;
}

export interface GameLayout {
  landscape: boolean;
  gap: number;
  /** Panel thickness in px: its width in landscape, height in portrait. */
  panel: number;
  fit: GridFit;
}

/**
 * Split a `w`×`h` screen between the board and the panel (at the side in
 * landscape, below in portrait). The panel gets a minimum share, the cards
 * grow to fill the rest, and the panel takes up any space they can't use.
 */
export function gameLayout(count: number, w: number, h: number, aspect: number): GameLayout {
  const landscape = w >= h;
  const long = Math.max(w, h);
  const gap = Math.max(6, Math.round(Math.min(w, h) * 0.02));
  const min = Math.round(long * (landscape ? 0.27 : 0.24));
  const max = Math.round(long * 0.42);
  const room = long - min - gap;
  const fit = landscape ? fitGrid(count, room, h, gap, aspect) : fitGrid(count, w, room, gap, aspect);
  const used = landscape
    ? fit.cols * fit.width + (fit.cols - 1) * gap
    : fit.rows * fit.width * aspect + (fit.rows - 1) * gap;
  const panel = Math.max(min, Math.min(max, Math.floor(long - gap - used)));
  return { landscape, gap, panel, fit };
}

/**
 * Shared pieces for the cartoon drawings. Each drawing is a function that
 * returns SVG markup for a 200×200 viewBox; `u` makes gradient/clip ids
 * unique per copy on the page.
 */
export type Drawing = (u: string) => string;

export const ball = (u: string, inner: string, outer: string) => `
  <radialGradient id="g${u}" cx="38%" cy="34%" r="70%">
    <stop offset="0" stop-color="${inner}"/>
    <stop offset="1" stop-color="${outer}"/>
  </radialGradient>`;

export const shine = `<ellipse cx="72" cy="66" rx="20" ry="12" fill="#fff" opacity=".35" transform="rotate(-35 72 66)"/>`;


export const eye = (x: number, y: number, r = 7) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#222"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.38}" fill="#fff"/>`;

export const smile = (x: number, y: number, w = 9) =>
  `<path d="M${x - w} ${y} Q${x} ${y + w * 0.9} ${x + w} ${y}" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>`;

export const cheek = (x: number, y: number) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4.5" fill="#ff6f91" opacity=".45"/>`;

/** Points of a polygon spaced round a centre, alternating radii (for stars and fans). */
export const ring = (n: number, cx: number, cy: number, radii: number[], start = -90) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((start + (360 / n) * i) * Math.PI) / 180;
    const r = radii[i % radii.length];
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

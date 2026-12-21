import { cheek, eye, smile, type Drawing } from '../cartoon-parts';
import type { PictureId } from '../objects';

/** Clip `inner` to the shape `d`. */
const clip = (u: string, d: string, inner: string, id = 'c') =>
  `<defs><clipPath id="${id}${u}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${id}${u})">${inner}</g>`;

const dots = (pts: number[][], fill: string) =>
  pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('');

/** A sandy sea floor along the bottom of a picture. */
const sand = (y: number, colour = '#e8d3a2') =>
  `<path d="M14 ${y} Q50 ${y - 8} 100 ${y} T186 ${y} L186 186 L14 186 Z" fill="${colour}"/>`;

/** Eye with a vertical slit pupil (cat-like). */
const catEye = (x: number, y: number, r = 8) =>
  `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.8}" fill="#d9e86a"/>
  <ellipse cx="${x}" cy="${y}" rx="${r * 0.28}" ry="${r * 0.75}" fill="#222"/>
  <circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.22}" fill="#fff"/>`;

export const SEA_E: Partial<Record<PictureId, Drawing>> = {
  herring: (u) => {
    const body = 'M30 104 C56 68 140 66 184 98 C188 102 188 106 184 110 C140 140 56 140 30 104 Z';
    return `
    <path d="M40 104 L16 70 Q22 70 28 76 L34 100 Z M40 104 L16 138 Q22 138 28 132 L34 108 Z" fill="#2f5f8a"/>
    <path d="M34 98 L34 110 L44 104 Z" fill="#2f5f8a"/>
    <path d="M88 76 C92 66 100 60 106 60 C112 64 116 70 118 76 Z" fill="#2f5f8a"/>
    <path d="M100 130 L106 146 L120 132 Z" fill="#a9bccb"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#eef4f8"/>
      <path d="M20 60 L190 60 L190 98 C140 94 90 98 20 104 Z" fill="#3a78b0"/>
      <path d="M20 96 C80 92 140 94 190 100 L190 106 C140 100 80 100 20 104 Z" fill="#8fd3e8" opacity=".8"/>
      <path d="M44 120 C90 128 140 124 184 108" stroke="#d3dee6" stroke-width="3" fill="none"/>
      <path d="M150 80 C142 96 142 114 152 128" stroke="#7d9ab0" stroke-width="3.5" fill="none"/>`,
    )}
    <path d="M128 112 L106 126 L134 120 Z" fill="#a9bccb"/>
    <ellipse cx="80" cy="88" rx="22" ry="4" fill="#fff" opacity=".35" transform="rotate(-8 80 88)"/>
    ${eye(164, 96, 7)}${smile(174, 112, 5)}${cheek(158, 114)}
    ${dots([[178, 64, 5], [168, 48, 3.5], [184, 38, 2.5]], '#b3e5fc')}`;
  },

  'john-dory': (u) => {
    const body = 'M36 104 C36 50 86 30 128 40 C166 50 182 80 180 104 C182 128 166 158 128 168 C86 178 36 158 36 104 Z';
    return `
    <path d="M42 104 L16 84 Q22 104 16 124 Z" fill="#8a8a3c"/>
    ${[60, 76, 92, 108, 124].map((x, i) => {
      const base = 50 - (i < 3 ? (3 - i) * -3 : 0) + Math.abs(x - 110) * 0.18;
      const top = 14 + Math.abs(x - 92) * 0.25;
      return `<path d="M${x - 6} ${base + 6} L${x + 2} ${top} L${x + 8} ${base + 6} Z" fill="#9e9a44"/>
      <path d="M${x + 2} ${top} C${x - 12} ${top + 4} ${x - 26} ${top + 14} ${x - 34} ${top + 30}" stroke="#c8c06a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    }).join('')}
    <path d="M60 158 L58 184 L76 164 Z M86 166 L88 186 L102 168 Z M112 166 L118 184 L126 162 Z" fill="#9e9a44"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#cbb95c"/>
      <path d="M30 30 L190 30 L190 64 C140 60 80 66 30 80 Z" fill="#9c9346" opacity=".7"/>
      <path d="M30 150 C80 140 140 140 190 146 L190 180 L30 180 Z" fill="#e3d590" opacity=".8"/>
      <path d="M66 70 C84 90 86 124 68 144" stroke="#b09f45" stroke-width="3" fill="none" opacity=".7"/>`,
    )}
    <circle cx="104" cy="108" r="21" fill="#f2d44a"/>
    <circle cx="104" cy="108" r="15" fill="#2d2a1c"/>
    <path d="M150 64 C140 90 140 124 150 150" stroke="#a8963f" stroke-width="3.5" fill="none"/>
    <path d="M168 98 C178 96 188 100 188 108 C186 116 178 118 170 116 Z" fill="#e3d590"/>
    <path d="M170 108 Q180 112 188 106" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M146 118 L126 136 L152 128 Z" fill="#9e9a44"/>
    ${eye(158, 82, 8)}${cheek(162, 124)}`;
  },

  gurnard: (u) => {
    const body = 'M28 108 C50 92 100 76 146 72 C176 70 188 90 184 108 C180 122 166 128 148 126 C100 126 50 124 28 108 Z';
    return `
    ${sand(172)}
    <path d="M36 108 L14 88 Q22 108 14 128 Z" fill="#c63a2e"/>
    <path d="M104 80 L108 58 L116 76 L122 56 L130 74 Z" fill="#c63a2e"/>
    <path d="M56 94 L60 82 L68 92 L74 82 L80 90 L86 82 L90 88" fill="#c63a2e" stroke="#c63a2e" stroke-width="4" stroke-linejoin="round"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#e2493a"/>
      <path d="M20 116 C80 116 140 120 190 112 L190 140 L20 140 Z" fill="#f6b39a"/>
      ${dots([[50, 104, 2.5], [70, 98, 2.5], [150, 86, 3], [164, 82, 2.5], [40, 108, 2]], '#a72519')}
      <path d="M150 74 C160 88 166 102 168 120" stroke="#b02c20" stroke-width="3" fill="none"/>`,
    )}
    <path d="M138 104 C120 72 82 54 54 58 C66 78 66 104 58 132 C82 144 120 132 138 112 Z" fill="#2c84c8"/>
    <path d="M136 104 C120 78 88 64 64 66 C74 84 74 106 68 126 C90 134 118 124 136 110 Z" fill="#8c3d36"/>
    <path d="M136 106 L70 72 M136 107 L72 96 M136 108 L72 116 M136 110 L76 128" stroke="#5e2420" stroke-width="2.5"/>
    ${dots([[92, 78, 3], [86, 102, 3], [96, 122, 2.5], [110, 90, 2.5], [112, 112, 2.5]], '#7ad1ff')}
    ${[[136, 122, 126, 160], [148, 124, 146, 162], [160, 122, 166, 160]].map(([x1, y1, x2, y2]) =>
      `<path d="M${x1} ${y1} Q${(x1 + x2) / 2 + 6} ${(y1 + y2) / 2} ${x2} ${y2}" stroke="#e2493a" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M${x2 - 4} ${y2 + 2} L${x2 + 4} ${y2 + 2}" stroke="#a72519" stroke-width="4" stroke-linecap="round"/>`,
    ).join('')}
    <path d="M174 110 Q182 112 186 106" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${eye(164, 90, 7)}${cheek(170, 102)}`;
  },

  wrasse: (u) => {
    const body = 'M34 106 C50 76 130 66 172 88 C186 96 188 112 176 120 C130 146 50 138 34 106 Z';
    return `
    <path d="M42 106 L16 82 Q20 106 16 130 Z" fill="#2f6fe0"/>
    <path d="M60 84 C80 66 130 60 158 74 L150 84 C120 76 90 80 64 90 Z" fill="#ff8a1e"/>
    <path d="M62 84 C82 68 128 62 156 74" stroke="#2f6fe0" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M60 128 C80 146 120 148 140 136 Z" fill="#ff8a1e"/>
    <path d="M62 130 C82 146 118 148 138 136" stroke="#2f6fe0" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#ff7a12"/>
      <path d="M20 118 C80 128 140 126 190 108 L190 150 L20 150 Z" fill="#ffb347"/>
      <path d="M136 72 C148 80 162 84 190 82 M132 96 C150 104 170 106 190 102 M140 120 C156 122 172 118 190 116 M140 74 C132 90 132 110 142 124" stroke="#2f6fe0" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M40 104 C70 96 100 96 118 100" stroke="#2f6fe0" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`,
    )}
    <path d="M124 110 L104 124 L130 118 Z" fill="#2f6fe0"/>
    <path d="M176 110 Q182 116 186 108" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${eye(162, 94, 7)}${cheek(162, 112)}`;
  },

  lumpsucker: () => `
    <path d="M14 160 C40 140 160 138 186 162 L186 184 L14 184 Z" fill="#7a7f86"/>
    <path d="M40 156 C60 148 80 150 96 156 M120 152 C140 146 160 150 172 158" stroke="#959aa1" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M40 112 L20 92 Q24 112 20 132 Z" fill="#4f7390"/>
    <path d="M70 58 C80 40 110 38 120 54 Z" fill="#4f7390"/>
    <path d="M40 106 C40 62 80 40 116 42 C160 44 180 80 176 112 C172 140 150 154 112 154 C70 154 40 142 40 106 Z" fill="#5f87a6"/>
    <path d="M60 128 C80 148 140 152 168 128 C164 146 140 156 110 156 C80 156 62 146 60 128 Z" fill="#f08a3c"/>
    <path d="M70 132 C90 144 130 146 156 132" stroke="#f6b07a" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${dots([[62, 84, 6], [80, 66, 6], [102, 58, 6], [124, 58, 6], [70, 106, 5], [92, 86, 5], [112, 78, 5], [146, 66, 5], [86, 112, 4], [52, 102, 5], [104, 104, 4], [130, 94, 4]], '#7ea3c0')}
    ${dots([[62, 84, 2.5], [80, 66, 2.5], [102, 58, 2.5], [124, 58, 2.5], [70, 106, 2], [92, 86, 2], [112, 78, 2], [146, 66, 2]], '#a9c6dc')}
    <path d="M120 120 C128 106 148 104 152 118 C148 130 130 132 120 120 Z" fill="#4f7390"/>
    <path d="M154 114 Q164 122 172 112" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${eye(152, 88, 9)}${cheek(166, 104)}`,

  pipefish: () => {
    const len = 210;
    const segs = Array.from({ length: 16 }, (_, i) => {
      const x = 16 + i * (len / 16) * 0.78;
      return `<path d="M${x.toFixed(1)} -9 L${x.toFixed(1)} 9" stroke="#6b4423" stroke-width="2.5"/>`;
    }).join('');
    return `
    <path d="M30 186 C24 150 40 120 30 86 C24 64 34 40 30 20" stroke="#4caf50" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M170 186 C178 160 164 140 172 112" stroke="#66bb6a" stroke-width="8" fill="none" stroke-linecap="round"/>
    <g transform="translate(28 160) rotate(-38)">
      <path d="M0 0 L-12 -10 Q-8 0 -12 10 Z" fill="#c78b46"/>
      <path d="M0 -6 C40 -9 120 -10 160 -10 L166 -6 L166 6 L160 10 C120 10 40 9 0 6 Z" fill="#a8703a"/>
      ${segs}
      <path d="M2 4 C40 6 120 7 162 6" stroke="#d9a466" stroke-width="3" fill="none"/>
      <path d="M86 -9 L92 -20 L106 -20 L110 -10 Z" fill="#d9a466" opacity=".9"/>
      <path d="M160 -10 C168 -16 182 -14 186 -8 C190 -4 190 4 186 8 C182 14 168 14 160 10 Z" fill="#a8703a"/>
      <path d="M184 -3 L212 -3 L214 0 L212 3 L184 3 Z" fill="#a8703a"/>
      <circle cx="214" cy="0" r="3.5" fill="#6b4423"/>
      ${eye(176, -2, 6)}
      ${cheek(172, 8)}
    </g>`;
  },

  blenny: () => `
    <path d="M14 70 C20 40 60 24 100 26 C150 28 182 52 186 90 L186 186 L14 186 Z" fill="#8c7f6e"/>
    <path d="M30 60 C50 48 70 46 90 50 M130 40 C150 44 166 56 172 72 M24 150 C40 140 60 142 70 152 M140 160 C160 152 176 158 184 168" stroke="#a69a88" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="44" cy="92" rx="10" ry="8" fill="#e57373"/><ellipse cx="168" cy="132" rx="9" ry="7" fill="#ffb74d"/>
    <ellipse cx="160" cy="58" rx="8" ry="6" fill="#ba68c8"/>
    <ellipse cx="102" cy="116" rx="60" ry="52" fill="#3e352d"/>
    <ellipse cx="102" cy="122" rx="50" ry="42" fill="#2a231e"/>
    <path d="M58 168 C56 118 72 82 104 80 C136 82 150 118 148 168 Z" fill="#c9a64a"/>
    <path d="M66 168 C66 140 78 132 104 132 C130 132 140 140 140 168 Z" fill="#e8d38a"/>
    ${dots([[74, 120, 4], [134, 118, 4], [70, 146, 3.5], [138, 146, 3.5], [104, 90, 3]], '#8a6d2a')}
    <path d="M72 92 C66 80 70 66 78 64 C76 72 82 74 80 82 C86 76 90 82 86 92 Z" fill="#d84d2e"/>
    <path d="M136 92 C142 80 138 66 130 64 C132 72 126 74 128 82 C122 76 118 82 122 92 Z" fill="#d84d2e"/>
    <circle cx="86" cy="106" r="13" fill="#fff"/><circle cx="122" cy="106" r="13" fill="#fff"/>
    ${eye(88, 108, 8)}${eye(120, 108, 8)}
    <path d="M90 132 Q104 144 118 132" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${cheek(74, 128)}${cheek(134, 128)}`,

  catshark: (u) => {
    const body = 'M20 112 C40 100 90 88 140 90 C166 92 184 100 186 112 C184 124 166 130 140 130 C90 132 40 124 20 112 Z';
    return `
    ${sand(174)}<g transform="translate(0 -46) scale(1 1.4)">
    <path d="M40 110 L14 74 C18 92 20 104 22 112 L26 132 Z" fill="#b89766"/>
    <path d="M60 100 L66 84 L78 98 Z" fill="#b89766"/>
    <path d="M92 94 L102 74 L116 92 Z" fill="#b89766"/>
    <path d="M70 124 L64 138 L82 128 Z M100 126 L98 140 L112 130 Z" fill="#b89766"/>
    <path d="M134 126 C130 140 118 150 108 152 C118 140 120 132 122 126 Z" fill="#b89766"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#d9bb86"/>
      <path d="M10 118 C70 124 130 126 190 114 L190 140 L10 140 Z" fill="#f2e3c2"/>
      ${dots([[40, 108, 2.5], [52, 104, 3], [64, 110, 2.5], [76, 102, 3], [88, 108, 3], [98, 98, 2.5], [110, 106, 3], [122, 98, 3], [132, 106, 2.5], [144, 98, 3], [156, 104, 2.5], [166, 98, 2.5], [84, 116, 2.5], [118, 116, 2.5], [60, 118, 2], [140, 116, 2.5], [30, 112, 2]], '#4e3a24')}
      <path d="M150 104 L150 120 M156 104 L156 120 M162 104 L162 120" stroke="#b89766" stroke-width="2"/>`,
    )}
    <path d="M170 120 Q178 124 184 116" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </g>${catEye(170, 100, 7)}`;
  },

  'moorish-idol': (u) => {
    const body = 'M56 104 C56 66 86 46 116 50 C140 54 156 80 168 98 C158 118 142 150 116 156 C86 162 56 142 56 104 Z';
    return `
    <path d="M62 104 L36 86 L36 122 Z" fill="#222"/>
    <path d="M44 90 L44 118" stroke="#fff" stroke-width="3"/>
    <path d="M80 58 C88 40 100 28 110 22 C112 36 116 46 124 54 Z" fill="#fff"/>
    <path d="M110 22 C90 22 66 30 50 48 C38 62 28 80 20 96" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M78 150 C86 172 110 176 122 152 Z" fill="#f6d33a"/>
    <path d="M86 154 C94 166 108 168 116 154" stroke="#222" stroke-width="4" fill="none"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#fff"/>
      <rect x="40" y="30" width="26" height="140" fill="#f6d33a"/>
      <path d="M66 30 L94 30 L98 170 L66 170 Z" fill="#222"/>
      <path d="M120 30 L132 30 L132 170 L116 170 Z" fill="#f6d33a"/>
      <path d="M132 30 L150 30 L152 170 L132 170 Z" fill="#222"/>
      <path d="M152 30 L190 30 L190 170 L152 170 Z" fill="#f6d33a"/>`,
    )}
    <path d="M160 92 C170 90 180 92 186 96 C180 100 170 102 160 100 Z" fill="#f0a030"/>
    ${eye(142, 86, 6)}${smile(176, 100, 3)}${cheek(146, 104)}`;
  },

  mandarinfish: (u) => {
    const body = 'M40 112 C40 76 86 62 126 66 C162 70 182 92 180 112 C178 132 158 146 126 146 C86 148 40 140 40 112 Z';
    return `
    <path d="M46 112 C30 92 16 90 14 112 C16 134 30 132 46 112 Z" fill="#2b5fd9"/>
    <path d="M22 102 Q30 112 22 122" stroke="#ff7a1a" stroke-width="3" fill="none"/>
    <path d="M64 76 C58 52 70 34 86 32 C96 46 98 62 92 70 Z" fill="#ff7a1a"/>
    <path d="M70 70 C68 54 74 44 84 40" stroke="#2b5fd9" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M96 68 C104 50 130 44 150 56 L140 72 Z" fill="#2b5fd9"/>
    <path d="M104 64 C114 54 130 52 144 58" stroke="#ff7a1a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M70 140 C80 166 120 170 140 142 Z" fill="#2b5fd9"/>
    <path d="M80 146 C90 160 116 162 130 146" stroke="#ff7a1a" stroke-width="3.5" fill="none"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#2b5fd9"/>
      <path d="M44 92 C60 80 72 100 88 90 C104 80 108 100 124 92 C140 84 150 96 166 88" stroke="#ff7a1a" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M44 116 C58 104 70 126 86 114 C100 104 110 124 126 114 C140 106 152 120 170 110" stroke="#ff7a1a" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M50 136 C64 126 76 144 92 134 C106 126 118 142 134 132 C146 126 156 136 170 130" stroke="#ff7a1a" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M44 92 C60 80 72 100 88 90 C104 80 108 100 124 92 C140 84 150 96 166 88 M44 116 C58 104 70 126 86 114 C100 104 110 124 126 114 C140 106 152 120 170 110 M50 136 C64 126 76 144 92 134 C106 126 118 142 134 132 C146 126 156 136 170 130" stroke="#3fd0c9" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${dots([[66, 104, 4], [108, 104, 4], [150, 100, 3.5], [72, 126, 3.5], [114, 126, 3.5], [60, 80, 3]], '#4fe3a0')}`,
    )}
    <path d="M130 120 C118 136 112 150 118 160 C128 150 138 136 142 122 Z" fill="#ff7a1a"/>
    <path d="M128 124 C122 136 120 146 122 154" stroke="#2b5fd9" stroke-width="3" fill="none"/>
    <circle cx="156" cy="98" r="11" fill="#ff7a1a"/>
    <path d="M172 116 Q178 122 184 114" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${eye(156, 98, 7)}${cheek(166, 120)}`;
  },

  damselfish: () => {
    const fish = (dx: number, dy: number, s: number) => `<g transform="translate(${dx} ${dy}) scale(${s})">
      <path d="M50 100 L24 76 L34 100 L24 124 Z" fill="#1e88e5"/>
      <path d="M70 76 C90 58 130 56 150 74 L140 82 C120 74 96 76 76 84 Z" fill="#1565c0"/>
      <path d="M80 124 C96 140 124 140 136 128 Z" fill="#1565c0"/>
      <path d="M44 100 C50 70 120 62 156 82 C172 92 174 110 158 120 C120 140 50 132 44 100 Z" fill="#1fa2ff"/>
      <path d="M60 90 C80 76 120 72 146 82" stroke="#7fdcff" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M100 96 C110 96 120 100 128 110" stroke="#7fdcff" stroke-width="3" fill="none" opacity=".7"/>
      <path d="M124 104 L108 116 L130 112 Z" fill="#1565c0"/>
      <path d="M154 112 Q162 118 168 110" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${eye(148, 94, 7)}${cheek(144, 112)}</g>`;
    return `
    <path d="M14 186 C20 170 40 164 60 172 C80 164 110 166 130 174 C150 166 176 170 186 186 Z" fill="#ff8a80"/>
    <path d="M40 180 L36 146 M36 156 L26 140 M36 160 L48 142 M150 180 L156 140 M156 152 L168 136 M154 162 L142 146" stroke="#ff8a80" stroke-width="8" fill="none" stroke-linecap="round"/>
    ${fish(-14, -44, 1.08)}
    ${fish(108, 82, 0.42)}
    ${dots([[176, 40, 4], [166, 28, 3], [182, 22, 2]], '#b3e5fc')}`;
  },
};

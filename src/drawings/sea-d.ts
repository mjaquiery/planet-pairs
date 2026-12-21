import { cheek, eye, smile, type Drawing } from '../cartoon-parts';
import type { PictureId } from '../objects';

/** Draw a group and its left–right mirror image about x = 100. */
const mirror = (g: string) => `${g}<g transform="translate(200 0) scale(-1 1)">${g}</g>`;

/** A sandy sea floor along the bottom of a picture. */
const sand = (y: number, colour = '#e8d3a2') =>
  `<path d="M14 ${y} Q50 ${y - 8} 100 ${y} T186 ${y} L186 186 L14 186 Z" fill="${colour}"/>`;

/** Clip `inner` to the shape `d`. */
const clip = (u: string, d: string, inner: string, id = 'c') =>
  `<defs><clipPath id="${id}${u}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${id}${u})">${inner}</g>`;

const dots = (pts: number[][], fill: string) =>
  pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('');

export const SEA_D: Partial<Record<PictureId, Drawing>> = {
  'marine-iguana': () => `
    <path d="M18 172 C30 150 70 144 110 146 C150 148 178 156 186 176 L186 184 L14 184 Z" fill="#3b3a3f"/>
    <path d="M40 160 Q60 152 80 158 M120 156 Q140 150 160 160" stroke="#55545c" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M70 134 C46 138 26 146 22 162 C20 172 32 174 36 166 C40 156 54 150 72 148 Z" fill="#4a4f55"/>
    <path d="M60 140 C60 116 92 104 122 104 C134 92 146 74 164 72 C182 72 190 86 186 98 C182 108 170 112 156 112 C150 130 130 148 100 150 C76 150 60 150 60 140 Z" fill="#4f565e"/>
    <path d="M72 140 C90 132 112 130 132 122 C126 138 110 148 90 148 Z" fill="#b5543c" opacity=".85"/>
    <path d="M96 116 C110 110 124 112 132 106 C128 118 112 124 98 124 Z" fill="#5f8f7f"/>
    ${[[66, 118], [78, 110], [90, 104], [102, 100], [114, 96], [126, 90], [136, 82], [146, 74], [156, 68]]
      .map(([x, y]) => `<path d="M${x - 6} ${y + 6} L${x} ${y - 10} L${x + 6} ${y + 5} Z" fill="#9aa3a8"/>`)
      .join('')}
    <ellipse cx="170" cy="78" rx="14" ry="6" fill="#f4f1ea"/>
    <circle cx="160" cy="76" r="3" fill="#f4f1ea"/><circle cx="182" cy="82" r="2.5" fill="#f4f1ea"/>
    <path d="M76 144 L68 162 M68 162 l-6 4 M68 162 l0 6 M68 162 l6 4" stroke="#3f454b" stroke-width="6" stroke-linecap="round"/>
    <path d="M132 136 L138 160 M138 160 l-6 4 M138 160 l2 6 M138 160 l8 2" stroke="#3f454b" stroke-width="6" stroke-linecap="round"/>
    ${eye(166, 90, 6)}
    <path d="M168 104 Q178 108 186 100" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${cheek(160, 102)}`,

  'moray-eel': (u) => `
    <path d="M14 184 L14 120 C30 92 56 80 84 84 C100 70 130 70 146 84 C164 96 176 130 186 150 L186 184 Z" fill="#8d7f72"/>
    <path d="M30 140 C40 124 60 118 70 128 M140 104 C154 110 164 126 168 140" stroke="#a69a8d" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="96" cy="140" rx="42" ry="34" fill="#2f2520"/>
    ${clip(
      u,
      'M54 168 C48 140 60 110 86 96 C110 82 148 78 172 92 C186 100 186 122 172 128 C154 134 130 128 118 132 C100 140 96 156 100 174 Z',
      `<path d="M54 168 C48 140 60 110 86 96 C110 82 148 78 172 92 C186 100 186 122 172 128 C154 134 130 128 118 132 C100 140 96 156 100 174 Z" fill="#e2c046"/>
      ${dots([[66, 150, 6], [74, 128, 5], [86, 112, 6], [92, 136, 4], [104, 100, 5], [112, 118, 4], [120, 92, 4], [134, 104, 5], [80, 160, 4], [150, 90, 4], [140, 122, 3]], '#5b3a1e')}`,
    )}
    <path d="M120 106 C140 96 166 96 184 104 L184 112 C168 112 152 116 136 128 C130 120 124 112 120 106 Z" fill="#e2c046"/>
    <path d="M140 116 C156 112 172 112 184 112 C178 124 160 130 140 126 Z" fill="#b23a3a"/>
    <path d="M150 113 l3 5 l3 -5 M162 112 l3 5 l3 -5 M174 112 l3 5 l3 -5" stroke="#fff" stroke-width="2" fill="#fff" stroke-linejoin="round"/>
    ${eye(146, 96, 7)}
    ${cheek(134, 110)}`,

  mackerel: (u) => {
    const body = 'M38 104 C64 76 138 72 180 100 C184 104 184 107 180 110 C138 132 64 130 38 104 Z';
    return `
    <path d="M46 104 L14 72 Q28 104 14 136 Z" fill="#2e6f7e"/>
    <path d="M86 80 L96 62 L110 78 Z M120 78 L126 66 L134 80 Z" fill="#2e6f7e"/>
    <path d="M110 128 L118 140 L130 126 Z" fill="#b0bec5"/>
    ${[56, 64, 72].map((x) => `<path d="M${x} ${92 - (72 - x) * 0.2} l4 -7 l4 6 Z M${x} ${116 + (72 - x) * 0.2} l4 7 l4 -6 Z" fill="#e2b93b"/>`).join('')}
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#e6edf2"/>
      <path d="M30 70 L190 70 L190 100 C150 96 110 100 30 108 Z" fill="#2f8a8a"/>
      ${[70, 82, 94, 106, 118, 130, 142].map((x, i) => `<path d="M${x} 74 q${i % 2 ? 6 : -6} 8 0 14 q${i % 2 ? -6 : 6} 7 0 14" stroke="#14323f" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}
      <path d="M40 112 C80 116 130 112 182 104" stroke="#c7d3db" stroke-width="3" fill="none"/>
      <path d="M150 88 C146 98 146 110 152 120" stroke="#9fb3bf" stroke-width="3" fill="none"/>`,
    )}
    <path d="M122 106 L104 120 L130 112 Z" fill="#9fb3bf"/>
    ${eye(162, 98, 6)}${smile(170, 110, 5)}${cheek(158, 112)}`;
  },

  sardine: (u) => {
    const one = (dx: number, dy: number, s: number, k: string) => {
      const body = 'M40 100 C60 82 130 80 176 98 C180 100 180 104 176 106 C130 122 60 120 40 100 Z';
      return `<g transform="translate(${dx} ${dy}) scale(${s})">
        <path d="M48 100 L20 80 Q30 100 20 120 Z" fill="#3a6fa0"/>
        <path d="M96 84 L106 70 L118 84 Z" fill="#3a6fa0"/>
        ${clip(
          u + k,
          body,
          `<path d="${body}" fill="#eef3f7"/><path d="M30 76 L190 76 L190 96 C140 92 90 96 30 102 Z" fill="#3f7fbf"/>
          ${dots([[120, 104, 3.5], [108, 105, 3], [96, 106, 3]], '#2b4f78')}
          <path d="M50 108 C90 114 140 110 176 102" stroke="#cdd9e3" stroke-width="2.5" fill="none"/>`,
        )}
        ${eye(158, 96, 6)}${smile(166, 106, 4)}</g>`;
    };
    return `${one(-2, -24, 0.8, 'a')}${one(42, 6, 0.8, 'b')}${one(-6, 40, 0.9, 'c')}`;
  },

  haddock: (u) => {
    const body = 'M40 108 C56 72 140 70 178 102 C184 108 182 114 176 118 C140 142 60 140 40 108 Z';
    return `
    <path d="M48 108 L16 80 Q24 108 16 136 Z" fill="#5f5866"/>
    <path d="M114 78 L122 50 L140 84 Z" fill="#5f5866"/>
    <path d="M78 76 L88 58 L104 74 Z M60 84 L64 70 L76 80 Z" fill="#5f5866"/>
    <path d="M70 130 L76 148 L96 134 Z M104 134 L110 150 L128 134 Z" fill="#8d8795"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#f1f1f4"/>
      <path d="M30 60 L190 60 L190 104 C150 108 100 110 30 114 Z" fill="#7a7184"/>
      <path d="M44 112 C80 106 120 98 176 102" stroke="#1d1a21" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M152 88 C146 98 146 112 154 124" stroke="#5f5866" stroke-width="3" fill="none"/>`,
    )}
    <ellipse cx="134" cy="112" rx="9" ry="7" fill="#1d1a21" transform="rotate(-15 134 112)"/>
    <path d="M136 120 L118 132 L142 126 Z" fill="#8d8795"/>
    ${eye(162, 100, 6)}${smile(172, 114, 5)}${cheek(158, 116)}`;
  },

  plaice: () => `
    <path d="M42 100 L16 74 Q24 100 16 126 Z" fill="#8a6a4f"/>
    <ellipse cx="106" cy="100" rx="78" ry="62" fill="#8a6a4f"/>
    ${Array.from({ length: 22 }, (_, i) => {
      const a = (i / 22) * Math.PI * 2;
      if (Math.abs(Math.cos(a) + 1) < 0.15) return '';
      const x1 = 106 + 62 * Math.cos(a), y1 = 100 + 48 * Math.sin(a);
      const x2 = 106 + 76 * Math.cos(a), y2 = 100 + 60 * Math.sin(a);
      return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#735640" stroke-width="2.5"/>`;
    }).join('')}
    <ellipse cx="106" cy="100" rx="64" ry="50" fill="#a9825f"/>
    <path d="M60 100 C90 96 130 96 168 100" stroke="#93704f" stroke-width="3" fill="none"/>
    ${dots([[66, 84, 6], [84, 72, 7], [104, 66, 6], [92, 92, 7], [70, 112, 7], [88, 124, 6], [110, 132, 7], [114, 112, 6], [130, 124, 5], [124, 80, 6], [140, 70, 5], [138, 106, 5]], '#ff7a1a')}
    <path d="M150 66 C160 72 172 84 176 98" stroke="#93704f" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${eye(154, 80, 6)}${eye(166, 94, 6)}
    <path d="M158 116 Q168 120 174 110" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${cheek(150, 108)}`,

  'sea-bass': (u) => {
    const body = 'M38 106 C56 70 136 64 178 100 C184 106 184 112 178 116 C136 146 56 142 38 106 Z';
    return `
    <path d="M46 106 L16 78 Q22 106 16 134 Z" fill="#6b8596"/>
    <path d="M70 78 L74 52 L82 74 L88 48 L96 72 L102 46 L110 70 L116 50 L120 70 Z" fill="#7d97a8" stroke="#55707f" stroke-width="2" stroke-linejoin="round"/>
    <path d="M124 70 C132 60 146 64 152 78 Z" fill="#7d97a8"/>
    <path d="M86 136 L92 152 L112 138 Z" fill="#a8bac6"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#e9eef1"/>
      <path d="M30 56 L190 56 L190 98 C150 104 100 104 30 112 Z" fill="#8aa3b3"/>
      ${[60, 76, 92, 108, 124].flatMap((x) => [96, 110, 124].map((y) => `<path d="M${x} ${y} q6 -6 12 0" stroke="#fff" stroke-width="2" fill="none" opacity=".55"/>`)).join('')}
      <path d="M148 84 C140 96 140 114 150 126" stroke="#55707f" stroke-width="3.5" fill="none"/>`,
    )}
    <ellipse cx="146" cy="96" rx="5" ry="6" fill="#3e5260"/>
    <path d="M130 112 L110 124 L136 120 Z" fill="#a8bac6"/>
    <path d="M168 112 Q176 118 184 108" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${eye(162, 96, 7)}${cheek(158, 114)}`;
  },

  barracuda: (u) => {
    const body = 'M34 100 C60 80 140 78 176 92 L186 98 L178 104 C140 118 60 120 34 100 Z';
    return `<g transform="translate(0 -50) scale(1 1.5)">
    <path d="M42 100 L14 74 Q24 100 14 126 Z" fill="#5d7380"/>
    <path d="M84 84 L92 66 L102 82 Z M60 88 L64 76 L72 88 Z" fill="#5d7380"/>
    <path d="M60 110 L64 122 L74 112 Z" fill="#8ea2ad"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#e8eef1"/>
      <path d="M20 70 L190 70 L190 94 C140 94 90 98 20 102 Z" fill="#6f8794"/>
      ${[56, 72, 88, 104, 120, 136].map((x) => `<path d="M${x} 82 L${x - 8} 104" stroke="#3d4f59" stroke-width="5" stroke-linecap="round"/>`).join('')}
      ${dots([[48, 108, 3], [60, 110, 3], [72, 112, 2.5]], '#2c3a42')}`,
    )}
    <path d="M150 104 L186 98 L188 104 C170 110 160 110 150 108 Z" fill="#cdd8de"/>
    <path d="M156 102 l3 -5 l3 5 M166 101 l3 -5 l3 5 M176 100 l3 -5 l3 5" stroke="#fff" stroke-width="2" fill="#fff" stroke-linejoin="round"/>
    <path d="M110 104 L96 114 L116 110 Z" fill="#8ea2ad"/>
    </g>${eye(150, 88, 6)}`;
  },

  marlin: (u) => {
    const body = 'M40 104 C60 80 128 76 164 94 C170 98 170 106 164 110 C128 126 60 128 40 104 Z';
    return `
    <g transform="rotate(-22 100 104)">
    <path d="M160 100 L196 92 L162 106 Z" fill="#1d4e89"/>
    <path d="M48 104 L18 66 Q34 104 18 142 Z" fill="#1d4e89"/>
    <path d="M96 84 C100 60 112 46 128 40 C126 58 122 76 126 90 Z" fill="#1d4e89"/>
    <path d="M128 90 C112 90 100 88 96 84 L100 92 Z" fill="#1d4e89"/>
    <path d="M100 116 L92 140 L118 118 Z" fill="#1d4e89"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#e3edf4"/>
      <path d="M30 70 L190 70 L190 100 C140 100 90 104 30 110 Z" fill="#1f5fa8"/>
      ${[60, 74, 88, 102, 116, 130].map((x) => `<path d="M${x} 82 L${x} 116" stroke="#8fd0ff" stroke-width="4" stroke-linecap="round"/>`).join('')}`,
    )}
    <path d="M134 108 L114 124 L140 114 Z" fill="#1d4e89"/>
    ${eye(150, 98, 6)}${cheek(146, 110)}
    </g>
    <path d="M28 174 Q46 160 64 172 Q82 158 100 172 Q118 160 136 174" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${dots([[54, 152, 5], [70, 144, 4], [40, 146, 3], [86, 154, 3]], '#4fc3f7')}`;
  },

  grouper: () => `
    <path d="M52 104 C34 76 16 78 16 104 C16 130 34 132 52 104 Z" fill="#c62828"/>
    <path d="M58 76 C80 52 130 46 150 62 L144 74 Z" fill="#c62828"/>
    ${[70, 86, 102, 118, 134].map((x) => `<path d="M${x} ${68 - (x - 70) * 0.06} l3 -12 l4 10" fill="#c62828"/>`).join('')}
    <path d="M80 136 C90 156 110 158 120 144 Z" fill="#c62828"/>
    <path d="M44 104 C46 64 126 52 168 84 C186 98 186 120 172 132 C128 160 46 148 44 104 Z" fill="#e53935"/>
    ${dots([[64, 96, 5], [78, 84, 5], [94, 76, 5], [72, 116, 5], [88, 102, 5], [104, 92, 5], [86, 128, 5], [102, 116, 5], [118, 104, 5], [114, 80, 5], [104, 136, 5], [120, 126, 5], [134, 116, 4], [64, 132, 4]], '#1565c0')}
    ${dots([[64, 96, 3], [78, 84, 3], [94, 76, 3], [72, 116, 3], [88, 102, 3], [104, 92, 3], [86, 128, 3], [102, 116, 3], [118, 104, 3], [114, 80, 3], [104, 136, 3], [120, 126, 3], [134, 116, 2.5], [64, 132, 2.5]], '#81d4fa')}
    <path d="M136 80 C128 96 128 118 138 132" stroke="#b71c1c" stroke-width="3" fill="none"/>
    <path d="M150 112 C162 108 176 112 186 108 C186 122 174 130 160 128 Z" fill="#ef9a9a"/>
    <path d="M156 116 Q170 120 184 112" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M132 112 C118 116 112 128 114 136 C124 132 132 124 138 114 Z" fill="#c62828"/>
    ${eye(156, 90, 8)}${cheek(150, 108)}`,

  mudskipper: () => `
    <path d="M14 150 C50 140 150 140 186 152 L186 184 L14 184 Z" fill="#8d6e4f"/>
    <ellipse cx="60" cy="166" rx="14" ry="4" fill="#7a5c41"/><ellipse cx="140" cy="172" rx="18" ry="5" fill="#7a5c41"/>
    <path d="M48 136 L18 118 Q22 134 20 148 Z" fill="#7d7461"/>
    <path d="M70 118 C66 92 92 80 112 98 Z" fill="#6d8fb0" stroke="#3d5f86" stroke-width="3" stroke-linejoin="round"/>
    ${dots([[80, 102, 2.5], [92, 94, 2.5], [100, 100, 2], [86, 110, 2]], '#e3f2fd')}
    <path d="M40 138 C54 120 100 110 140 104 C162 100 182 112 182 128 C182 142 164 148 140 148 C100 150 56 150 40 138 Z" fill="#8f8670"/>
    <path d="M60 144 C100 148 150 148 176 138 C170 148 156 150 140 150 C100 152 70 150 60 144 Z" fill="#c5bca4"/>
    ${dots([[70, 128, 3], [86, 124, 3.5], [102, 120, 3], [96, 134, 3], [118, 116, 3], [114, 132, 3], [80, 140, 2.5]], '#5ec8f2')}
    <path d="M118 138 C110 150 104 158 96 162 C112 164 124 156 130 144 Z" fill="#7d7461"/>
    <circle cx="146" cy="96" r="14" fill="#8f8670"/><circle cx="168" cy="98" r="14" fill="#8f8670"/>
    <circle cx="146" cy="94" r="10" fill="#fff"/><circle cx="168" cy="96" r="10" fill="#fff"/>
    ${eye(148, 94, 6)}${eye(170, 96, 6)}
    <path d="M160 132 Q172 140 182 130" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${cheek(152, 126)}`,

  triggerfish: (u) => {
    const body = 'M40 104 C56 58 120 46 168 92 C176 100 176 110 168 116 C120 156 56 150 40 104 Z';
    return `
    <path d="M48 104 L16 80 L22 104 L16 128 Z" fill="#263238"/>
    <path d="M28 90 L22 104 L28 118 Z" fill="#fff"/>
    <path d="M100 60 L92 34 L114 58 Z" fill="#37474f"/>
    <path d="M58 76 C68 58 86 52 98 58 Z M58 132 C68 150 86 156 98 150 Z" fill="#f7ecd2" stroke="#a8956a" stroke-width="2.5" stroke-linejoin="round"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#f7ecd2"/>
      <path d="M66 160 C76 124 108 108 142 116 L140 160 Z" fill="#2b2f33"/>
      ${[46, 60, 74].map((x) => `<path d="M${x} 132 L${x + 22} 76" stroke="#2b2f33" stroke-width="7" stroke-linecap="round"/>`).join('')}
      <path d="M60 128 L80 80" stroke="#2196f3" stroke-width="3" stroke-linecap="round"/>
      <path d="M118 80 L150 70 M116 90 L156 82 M120 100 L160 94" stroke="#2196f3" stroke-width="4" stroke-linecap="round"/>
      <path d="M174 108 L132 110 L108 120" stroke="#5d4037" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M156 122 C136 124 114 130 92 144" stroke="#ffb300" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    )}
    <path d="${body}" fill="none" stroke="#a8956a" stroke-width="3"/>
    <ellipse cx="172" cy="106" rx="7" ry="6" fill="#ffb300"/>
    ${eye(136, 86, 7)}${cheek(148, 102)}`;
  },

  butterflyfish: () => `
    <path d="M44 104 L18 84 L24 104 L18 124 Z" fill="#ffd54f"/>
    <path d="M44 104 C44 52 110 34 146 70 C156 80 162 92 166 98 L186 102 L166 108 C160 118 154 128 146 136 C110 172 44 156 44 104 Z" fill="#ffd21f"/>
    <path d="M44 104 C44 64 90 44 120 52 C100 60 74 66 60 84 C52 96 52 112 60 124 C74 142 100 148 120 156 C90 164 44 146 44 104 Z" fill="#ffc400"/>
    <path d="M128 52 C138 72 140 120 128 152 L118 154 C130 120 128 76 116 50 Z" fill="#212121"/>
    <circle cx="70" cy="80" r="10" fill="#212121"/><circle cx="70" cy="80" r="13" fill="none" stroke="#fff" stroke-width="3"/>
    <path d="M58 140 C80 150 110 154 130 150" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M60 68 C80 58 104 56 124 60" stroke="#fff3b0" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M100 120 L84 134 L106 128 Z" fill="#ffb300"/>
    ${eye(126, 92, 7)}
    <path d="M168 106 Q176 110 184 104" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${cheek(144, 108)}`,

  boxfish: () => `
    <path d="M48 104 L20 84 Q26 104 20 124 Z" fill="#f9c80e"/>
    <path d="M100 62 C104 50 116 48 120 58 Z M100 146 C104 158 116 160 120 150 Z" fill="#f9c80e"/>
    <rect x="44" y="56" width="128" height="96" rx="34" fill="#ffdd1f"/>
    <rect x="56" y="64" width="100" height="22" rx="11" fill="#fff59d" opacity=".55"/>
    ${dots([[66, 80, 6], [84, 70, 5], [104, 78, 6], [124, 70, 5], [76, 100, 5], [96, 98, 6], [116, 104, 5], [64, 122, 6], [84, 124, 5], [104, 132, 6], [126, 126, 5], [140, 140, 4], [138, 84, 4]], '#1b1b1b')}
    ${dots([[64.5, 78.5, 2], [102.5, 76.5, 2], [94.5, 96.5, 2], [62.5, 120.5, 2], [102.5, 130.5, 2]], '#fff')}
    <path d="M132 112 L122 124 L140 120 Z" fill="#f9c80e"/>
    <ellipse cx="176" cy="114" rx="9" ry="8" fill="#ff9e80"/>
    <ellipse cx="178" cy="114" rx="4" ry="3.5" fill="#c2185b"/>
    ${eye(152, 92, 8)}${cheek(158, 112)}`,

  frogfish: () => `
    <path d="M22 178 C40 158 80 154 110 158 C150 160 174 166 182 180 L182 184 L22 184 Z" fill="#8d6e63"/>
    <path d="M44 126 L18 108 Q20 130 30 144 Z" fill="#f57c00"/>
    <path d="M42 130 C36 84 70 56 112 58 C154 60 180 90 176 126 C172 158 140 168 108 166 C70 164 46 156 42 130 Z" fill="#ff9800"/>
    ${dots([[66, 90, 6], [86, 74, 5], [60, 124, 5], [76, 140, 6], [128, 70, 4], [100, 148, 5], [150, 146, 5], [70, 108, 4]], '#ffb74d')}
    ${dots([[56, 100, 3], [96, 86, 3], [84, 120, 3], [120, 150, 3], [62, 146, 3]], '#e65100')}
    <path d="M118 60 C120 44 132 34 146 30" stroke="#e65100" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="148" cy="30" r="7" fill="#ffee58"/>
    <path d="M118 112 C132 128 160 130 176 112 C172 132 156 142 140 140 C126 138 118 128 118 112 Z" fill="#bf360c"/>
    <path d="M118 112 C132 124 160 126 176 112" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M86 140 C80 158 70 168 58 172 L84 174 C94 166 100 156 102 146 Z" fill="#f57c00"/>
    <path d="M58 172 l-4 6 M64 172 l0 7 M72 172 l3 6" stroke="#e65100" stroke-width="4" stroke-linecap="round"/>
    <circle cx="146" cy="86" r="14" fill="#ffb74d"/>
    ${eye(146, 86, 8)}${cheek(126, 104)}`,

  stonefish: () => `
    ${sand(160)}
    ${dots([[34, 170, 4], [170, 172, 5], [150, 178, 3]], '#cdb57f')}
    <path d="M24 156 C26 120 54 96 92 90 C120 86 150 92 170 112 C184 126 186 144 180 158 C140 166 70 166 24 156 Z" fill="#7b6e66"/>
    ${[[52, 108], [66, 98], [82, 92], [98, 88], [114, 88], [130, 92]].map(([x, y]) => `<path d="M${x - 6} ${y + 4} L${x} ${y - 16} L${x + 6} ${y + 4} Z" fill="#8f817a" stroke="#5f544e" stroke-width="2" stroke-linejoin="round"/>`).join('')}
    <path d="M40 132 C50 120 70 118 80 128 C70 140 52 142 40 132 Z" fill="#9c5a4c" opacity=".8"/>
    <path d="M94 138 C104 128 124 130 128 142 C118 150 100 150 94 138 Z" fill="#a98a52" opacity=".8"/>
    <path d="M60 110 C70 104 84 106 86 114 C78 120 64 118 60 110 Z" fill="#a98a52" opacity=".7"/>
    ${dots([[48, 146, 4], [70, 150, 3], [110, 116, 4], [96, 104, 3], [144, 150, 4], [32, 148, 3], [122, 124, 3]], '#5f544e')}
    ${dots([[58, 128, 3], [88, 140, 3], [136, 134, 3], [76, 108, 2.5]], '#c9b8a8')}
    <path d="M140 116 C154 124 170 122 182 110 C180 128 168 136 154 134 C144 132 140 124 140 116 Z" fill="#5a3d36"/>
    <path d="M140 116 C154 124 170 122 182 110" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="142" cy="100" r="11" fill="#8f817a"/><circle cx="164" cy="98" r="11" fill="#8f817a"/>
    ${eye(142, 98, 7)}${eye(164, 96, 7)}`,

  'sea-dragon': () => {
    const leaf = (x: number, y: number, a: number, k = 1, s = k * 1.5) =>
      `<path d="M0 0 C${6 * s} ${-8 * s} ${10 * s} ${-20 * s} ${4 * s} ${-30 * s} C${-2 * s} ${-22 * s} ${-8 * s} ${-12 * s} 0 0 Z" fill="#c6d74a" stroke="#97a92a" stroke-width="2" transform="translate(${x} ${y}) rotate(${a})"/>`;
    return `<g>
    ${leaf(60, 136, -70)}${leaf(62, 140, -120, 0.9)}${leaf(46, 160, -100, 0.8)}
    ${leaf(86, 98, -20)}${leaf(102, 94, 10, 0.9)}${leaf(78, 112, -160, 0.9)}${leaf(112, 118, 150)}${leaf(96, 128, 190, 0.8)}
    ${leaf(130, 84, -10, 0.7)}${leaf(134, 72, 30, 0.7)}
    <path d="M30 156 C20 144 26 130 38 132 C48 134 46 148 38 148" stroke="#f9a03f" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M40 132 C56 124 66 136 78 132 C96 126 90 104 100 98 C114 90 128 98 136 88" stroke="#f9a03f" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="M44 134 C58 128 66 138 78 134" stroke="#ffd180" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${[[70, 132], [86, 124], [94, 110], [108, 96], [122, 94]].map(([x, y]) => `<path d="M${x - 5} ${y - 4} L${x + 5} ${y + 4}" stroke="#d97f1f" stroke-width="2.5" stroke-linecap="round"/>`).join('')}
    <path d="M128 80 C134 66 150 62 160 70 L186 76 L186 84 L162 88 C150 94 134 92 128 80 Z" fill="#f9a03f"/>
    <path d="M140 70 C150 66 160 68 166 74" stroke="#ffd180" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${eye(148, 76, 6)}${cheek(150, 86)}</g>`;
  },

  'garden-eel': () => {
    const eel = (path: string, hx: number, hy: number, a: number) => `
      <path d="${path}" stroke="#9e9e9e" stroke-width="17" fill="none" stroke-linecap="round"/>
      <path d="${path}" stroke="#fdfdfd" stroke-width="12" fill="none" stroke-linecap="round"/>
      <g transform="translate(${hx} ${hy}) rotate(${a})">
        <ellipse cx="6" cy="0" rx="13" ry="9" fill="#fdfdfd" stroke="#9e9e9e" stroke-width="2.5"/>
        ${eye(8, -2, 4.5)}<path d="M12 5 Q16 7 19 3" stroke="#222" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      </g>`;
    return `
    ${sand(160)}
    <ellipse cx="50" cy="164" rx="12" ry="4" fill="#a8916a"/><ellipse cx="102" cy="168" rx="12" ry="4" fill="#a8916a"/><ellipse cx="152" cy="164" rx="12" ry="4" fill="#a8916a"/>
    ${eel('M50 164 C50 130 38 110 46 80 C50 66 56 60 62 56', 62, 56, -40)}
    ${eel('M102 168 C102 136 112 112 104 88 C100 74 104 58 114 46', 114, 46, -50)}
    ${eel('M152 164 C152 140 144 118 152 100 C158 88 164 84 170 82', 170, 82, -20)}
    ${dots([[48, 140, 2.2], [42, 112, 2.2], [46, 94, 2], [104, 150, 2.2], [108, 120, 2.2], [104, 100, 2], [104, 78, 2], [150, 146, 2.2], [146, 124, 2.2], [152, 104, 2]], '#333')}
    ${dots([[52, 126, 1.8], [102, 134, 1.8], [154, 132, 1.8], [108, 64, 1.6]], '#333')}`;
  },

  'great-white-shark': (u) => {
    const body = 'M30 112 C56 72 136 62 180 98 C186 104 186 112 180 118 C136 152 56 150 30 112 Z';
    return `
    <path d="M40 112 L12 70 Q26 104 16 146 Z" fill="#4d5a64"/>
    <path d="M86 80 L100 32 L126 76 Z" fill="#4d5a64"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#f7f9fa"/>
      <path d="M20 60 L190 60 L190 108 L170 112 L162 106 L148 116 L134 110 L118 124 L100 116 L84 128 L66 120 L48 126 L20 120 Z" fill="#5f6d78"/>
      <path d="M134 94 v18 M141 92 v20 M148 92 v18" stroke="#3e4a53" stroke-width="2.5" stroke-linecap="round"/>`,
    )}
    <path d="M108 124 L84 158 L124 128 Z" fill="#4d5a64"/>
    <path d="M150 116 C160 110 176 108 184 112 C180 128 164 134 150 126 Z" fill="#7a1f2b"/>
    <path d="M150 116 C160 110 176 108 184 112" stroke="#e57373" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M154 115 l3 6 l3 -7 l3 7 l3 -7 l3 7 l3 -7 l3 6 l3 -6" stroke="#fff" stroke-width="2" fill="#fff" stroke-linejoin="round"/>
    <path d="M154 126 l3 -5 l3 5 l3 -5 l3 5 l3 -5 l3 5" stroke="#fff" stroke-width="2" fill="#fff" stroke-linejoin="round"/>
    ${eye(160, 96, 6)}`;
  },

  'tiger-shark': (u) => {
    const body = 'M32 110 C58 78 130 70 172 96 C184 104 184 116 174 120 C132 140 60 140 32 110 Z';
    return `
    <path d="M42 110 L12 66 Q28 104 22 112 L14 140 Z" fill="#6f7b6a"/>
    <path d="M90 84 L106 44 L128 80 Z" fill="#6f7b6a"/>
    <path d="M58 92 L62 82 L70 92 Z" fill="#6f7b6a"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#f3f1e8"/>
      <path d="M20 60 L190 60 L190 112 C150 120 90 126 20 120 Z" fill="#8a967f"/>
      ${[48, 62, 76, 90, 104, 118, 132].map((x, i) => `<path d="M${x} 84 q${i % 2 ? 4 : -4} 10 0 ${18 + (i % 3) * 4}" stroke="#454f40" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}
      <path d="M146 96 v14 M152 94 v16" stroke="#454f40" stroke-width="2.5" stroke-linecap="round"/>`,
    )}
    <path d="M110 122 L94 154 L130 126 Z" fill="#6f7b6a"/>
    ${eye(162, 98, 6)}
    <path d="M156 116 Q168 122 180 114" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${cheek(158, 108)}`;
  },

  'basking-shark': () => `
    <path d="M38 100 L12 62 Q24 100 18 104 L10 138 Z" fill="#6a625c"/>
    <path d="M78 74 L94 30 L116 70 Z" fill="#6a625c"/>
    <path d="M30 100 C50 70 110 58 150 66 C170 70 184 80 186 90 L182 96 C168 120 160 136 140 140 C100 146 50 132 30 100 Z" fill="#857c75"/>
    <path d="M60 124 C90 140 126 144 146 138 C120 150 80 144 60 124 Z" fill="#a69e97"/>
    <ellipse cx="160" cy="112" rx="24" ry="28" fill="#4a1f24"/>
    <ellipse cx="160" cy="112" rx="18" ry="22" fill="#2b1013"/>
    ${[-14, -7, 0, 7, 14].map((d) => `<path d="M${160 + d} ${92 + Math.abs(d) * 0.6} L${160 + d} ${132 - Math.abs(d) * 0.6}" stroke="#c9a7a0" stroke-width="2"/>`).join('')}
    <ellipse cx="160" cy="112" rx="24" ry="28" fill="none" stroke="#d48f8f" stroke-width="4"/>
    ${[112, 122, 132].map((x) => `<path d="M${x} ${76 + (x - 112) * 0.3} C${x - 8} ${96} ${x - 8} ${118} ${x} ${136 - (x - 112) * 0.2}" stroke="#5c5550" stroke-width="3.5" fill="none" stroke-linecap="round"/>`).join('')}
    <path d="M100 130 L86 160 L118 134 Z" fill="#6a625c"/>
    ${eye(158, 76, 6)}`,

  'nurse-shark': () => `
    ${sand(160)}
    <path d="M38 118 C28 100 18 96 14 98 C20 110 24 126 30 138 Z" fill="#a37b46"/>
    <path d="M84 102 C86 88 96 82 104 82 C104 92 104 98 108 104 Z M58 108 C60 96 68 92 76 92 C76 100 76 104 80 108 Z" fill="#a37b46"/>
    <path d="M28 132 C40 112 100 100 140 102 C166 104 186 116 184 132 C182 148 160 152 140 152 C100 152 44 150 28 132 Z" fill="#c29a5b"/>
    <path d="M56 146 C90 152 150 154 180 140 C174 152 160 154 140 154 C100 154 70 152 56 146 Z" fill="#dcbf8e"/>
    <path d="M118 144 C110 156 94 164 82 166 C100 170 120 164 132 150 Z" fill="#a37b46"/>
    <path d="M176 138 C178 146 176 152 172 156 M168 140 C170 148 168 154 164 158" stroke="#5d3f1a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M150 136 Q160 142 170 138" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${eye(158, 118, 6)}${cheek(150, 130)}`,

  skate: () => `
    <path d="M96 150 C94 166 92 176 98 186 L102 186 C108 176 106 166 104 150 Z" fill="#e6c9bd"/>
    <path d="M94 170 L88 176 L96 178 Z M106 170 L112 176 L104 178 Z" fill="#e6c9bd"/>
    <path d="M100 14 C112 36 120 50 140 62 C160 74 180 84 186 96 C176 112 148 126 124 136 C116 140 110 146 100 152 C90 146 84 140 76 136 C52 126 24 112 14 96 C20 84 40 74 60 62 C80 50 88 36 100 14 Z" fill="#f8ece6"/>
    <path d="M100 14 C112 36 120 50 140 62 C160 74 180 84 186 96 C176 112 148 126 124 136 C116 140 110 146 100 152 C90 146 84 140 76 136 C52 126 24 112 14 96 C20 84 40 74 60 62 C80 50 88 36 100 14 Z" fill="none" stroke="#e6b8ae" stroke-width="4" stroke-linejoin="round"/>
    ${mirror(`<path d="M80 140 C70 150 70 160 80 164 C88 160 92 150 90 144 Z" fill="#f3ddd5"/>`)}
    ${mirror(`<path d="M64 98 q-4 4 0 8 M62 108 q-4 4 0 8 M62 118 q-4 4 0 8 M64 128 q-4 4 0 8" stroke="#d9a49a" stroke-width="3" fill="none" stroke-linecap="round"/>`)}
    ${eye(86, 82, 7)}${eye(114, 82, 7)}
    ${smile(100, 102, 12)}${cheek(76, 96)}${cheek(124, 96)}`,

  'eagle-ray': () => `
    <path d="M100 140 C100 160 104 176 124 184" stroke="#26334a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M100 58 C122 66 150 64 184 90 C164 98 140 106 124 120 C114 128 108 138 100 144 C92 138 86 128 76 120 C60 106 36 98 16 90 C50 64 78 66 100 58 Z" fill="#2f3e5a"/>
    <path d="M86 62 C84 44 88 24 100 18 C112 24 116 44 114 62 C110 68 90 68 86 62 Z" fill="#3a4b6b"/>
    ${dots([[40, 88, 3.5], [52, 82, 4], [62, 92, 4], [74, 84, 3.5], [70, 104, 4], [84, 96, 3.5], [86, 116, 3.5], [56, 98, 3], [96, 128, 3], [100, 104, 3.5], [100, 86, 3]], '#fff')}
    ${dots([[160, 88, 3.5], [148, 82, 4], [138, 92, 4], [126, 84, 3.5], [130, 104, 4], [116, 96, 3.5], [114, 116, 3.5], [144, 98, 3], [104, 128, 3]], '#fff')}
    <path d="M86 70 C72 76 60 76 46 80" stroke="#4a5d80" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M114 70 C128 76 140 76 154 80" stroke="#4a5d80" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${eye(88, 56, 6)}${eye(112, 56, 6)}${smile(100, 38, 5)}`,

  'leatherback-turtle': (u) => {
    const shell = 'M30 100 C46 72 96 62 132 72 C150 78 158 90 158 100 C158 110 150 122 132 128 C96 138 46 128 30 100 Z';
    return `
    <path d="M128 82 C140 60 154 34 176 18 C176 40 160 70 140 90 Z" fill="#3b4a55"/>
    <path d="M128 118 C140 140 154 166 176 182 C176 160 160 130 140 110 Z" fill="#3b4a55"/>
    <path d="M48 84 C38 74 26 72 18 76 C24 84 34 90 46 92 Z M48 116 C38 126 26 128 18 124 C24 116 34 110 46 108 Z" fill="#3b4a55"/>
    ${dots([[160, 50, 2], [150, 70, 2], [164, 156, 2], [150, 134, 2]], '#cfd8dc')}
    <ellipse cx="168" cy="100" rx="22" ry="18" fill="#3b4a55"/>
    <ellipse cx="172" cy="94" rx="5" ry="4" fill="#f48fb1"/>
    ${clip(
      u,
      shell,
      `<path d="${shell}" fill="#27323a"/>
      ${[78, 88, 100, 112, 122].map((y) => `<path d="M24 ${100 + (y - 100) * 1.4} C70 ${y} 120 ${100 + (y - 100) * 0.9} 160 100" stroke="#55646f" stroke-width="4" fill="none"/>`).join('')}
      ${dots([[60, 86, 2], [80, 96, 2], [104, 84, 2], [120, 108, 2], [70, 112, 2], [96, 118, 2], [136, 94, 2], [50, 100, 1.6], [112, 74, 1.6]], '#e0e6ea')}`,
    )}
    ${eye(176, 104, 5)}
    <path d="M178 114 Q184 116 188 112" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  },
};

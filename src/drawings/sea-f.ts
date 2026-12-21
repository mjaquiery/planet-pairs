import { cheek, eye, smile, type Drawing } from '../cartoon-parts';
import type { PictureId } from '../objects';

/** Clip `inner` to the shape `d`. */
const clip = (u: string, d: string, inner: string, id = 'c') =>
  `<defs><clipPath id="${id}${u}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${id}${u})">${inner}</g>`;

const dots = (pts: number[][], fill: string) =>
  pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('');

/** A fleshy lobed fin: a stalk ending in a little fan, from (x, y) at angle `a` degrees. */
const lobe = (x: number, y: number, a: number, s = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">
    <path d="M0 -7 C10 -8 18 -6 22 -10 L34 -14 C40 -6 40 6 34 14 L22 10 C18 6 10 8 0 7 Z" fill="#33507a"/>
    <path d="M0 -6 C8 -6 16 -5 22 -6 C24 0 24 0 22 6 C16 5 8 6 0 6 Z" fill="#4a6c9a"/>
    <path d="M26 -8 L34 -11 M26 0 L38 0 M26 8 L34 11" stroke="#5f80ad" stroke-width="2" stroke-linecap="round"/>
  </g>`;

export const SEA_F: Partial<Record<PictureId, Drawing>> = {
  oarfish: () => {
    const p = 'M18 170 C36 188 64 176 78 150 C94 122 118 130 134 108 C148 88 146 70 162 60';
    return `
    <path d="${p}" transform="translate(-5 -9)" stroke="#e53935" stroke-width="22" fill="none" stroke-linecap="round" stroke-dasharray="5 3"/>
    <path d="${p}" transform="translate(-3 -6)" stroke="#e53935" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path d="${p}" stroke="#cfd8e2" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="${p}" transform="translate(-1 -3)" stroke="#f4f7fa" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/>
    <path d="${p}" transform="translate(2 5)" stroke="#a9b5c2" stroke-width="3" fill="none" stroke-dasharray="2 9" stroke-linecap="round"/>
    <path d="M150 52 C146 36 142 26 136 16 M156 48 C156 34 156 24 154 14 M162 46 C166 34 170 26 176 18 M146 56 C138 46 132 40 124 34"
      stroke="#e53935" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${dots([[136, 16, 5], [154, 14, 5], [176, 18, 5], [124, 34, 5]], '#e53935')}
    <path d="M156 78 C150 98 142 112 132 124 M162 78 C162 100 160 114 152 128" stroke="#e53935" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="134" cy="126" rx="5" ry="3.5" fill="#e53935"/><ellipse cx="152" cy="130" rx="5" ry="3.5" fill="#e53935"/>
    <ellipse cx="166" cy="62" rx="20" ry="16" fill="#cfd8e2" transform="rotate(-25 166 62)"/>
    <ellipse cx="162" cy="56" rx="10" ry="5" fill="#f4f7fa" transform="rotate(-25 162 56)"/>
    ${eye(170, 58, 6)}
    <path d="M174 72 Q180 74 184 68" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${cheek(160, 70)}`;
  },

  coelacanth: (u) => {
    const body = 'M42 104 C50 70 120 56 166 80 C184 92 188 112 176 126 C134 154 54 144 42 104 Z';
    return `
    <path d="M48 104 C34 84 22 70 14 64 C18 84 20 96 22 104 C20 112 18 124 14 144 C22 138 34 124 48 104 Z" fill="#33507a"/>
    <path d="M34 104 C26 100 18 100 12 104 C18 108 26 108 34 104 Z" fill="#4a6c9a"/>
    <path d="M90 66 C92 46 106 34 118 32 C118 46 116 58 118 68 Z" fill="#33507a"/>
    ${lobe(64, 80, -120, 0.9)}
    ${lobe(62, 130, 120, 0.9)}
    ${lobe(104, 136, 110, 0.95)}
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#3f6595"/>
      <path d="M30 120 C80 140 140 140 190 112 L190 160 L30 160 Z" fill="#33507a" opacity=".5"/>
      ${[[70, 92, 7, 5], [88, 112, 6, 4], [100, 82, 6, 4], [118, 104, 7, 5], [132, 78, 5, 4], [76, 122, 5, 3.5], [112, 126, 5, 3.5], [56, 106, 4, 3], [142, 120, 4, 3]]
        .map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#e8f0f8" transform="rotate(-20 ${x} ${y})"/>`)
        .join('')}
      <path d="M150 76 C142 92 142 114 152 132" stroke="#2a4468" stroke-width="3.5" fill="none"/>`,
    )}
    ${lobe(136, 112, 135, 0.95)}
    ${eye(164, 96, 7)}${smile(174, 112, 6)}${cheek(160, 114)}`;
  },

  remora: (u) => {
    const body = 'M24 122 C46 104 120 96 170 108 C182 112 184 120 182 126 C150 140 70 144 24 122 Z';
    return `
    <path d="M14 14 L186 14 L186 46 C150 66 90 72 14 66 Z" fill="#6f8494"/>
    <path d="M14 56 C80 62 140 58 186 40 L186 50 C150 68 90 74 14 68 Z" fill="#e9eef2"/>
    <path d="M60 64 C70 80 90 88 104 88 C96 78 92 70 92 66 Z" fill="#5c7080"/>
    <g transform="translate(0 -33.6) scale(1 1.3)">
    <path d="M30 122 L14 104 Q22 122 14 142 Z" fill="#6a7580"/>
    <path d="M56 112 C80 106 106 104 124 106 L120 112 C100 110 80 112 58 116 Z M56 132 C80 138 104 138 122 134 L118 128 C100 132 80 132 58 128 Z" fill="#6a7580"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#a9b3bc"/>
      <path d="M20 117 C70 120 130 120 186 116 L186 124 C130 128 70 128 20 125 Z" fill="#3d4650"/>
      <path d="M20 128 C70 132 130 132 186 126 L186 150 L20 150 Z" fill="#cfd6dc"/>`,
    )}
    <ellipse cx="146" cy="92" rx="26" ry="9" fill="#48525c"/>
    <ellipse cx="146" cy="92" rx="22" ry="6" fill="#8e9aa5"/>
    ${[130, 136, 142, 148, 154, 160].map((x) => `<path d="M${x} 87 L${x} 97" stroke="#48525c" stroke-width="2.2"/>`).join('')}
    <path d="M128 98 C140 104 156 104 168 100 L166 106 C152 108 140 108 128 104 Z" fill="#a9b3bc"/>
    <path d="M166 124 C174 126 182 124 186 120 L184 128 C176 132 168 130 164 128 Z" fill="#8e9aa5"/>
    </g>
    ${eye(164, 115, 7)}
    <path d="M168 130 Q176 134 182 128" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${cheek(156, 128)}`;
  },

  'lemon-shark': (u) => {
    const body = 'M30 110 C56 80 128 70 168 92 C186 102 188 116 176 124 C132 146 60 142 30 110 Z';
    return `
    <path d="M40 110 L12 70 Q28 104 22 112 L14 144 Z" fill="#a98a44"/>
    <path d="M110 84 L120 48 L140 82 Z" fill="#a98a44"/>
    <path d="M58 94 L64 62 L82 90 Z" fill="#a98a44"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#f6ecc8"/>
      <path d="M20 60 L190 60 L190 110 C150 118 90 124 20 118 Z" fill="#cfae5c"/>
      <path d="M20 80 C80 74 140 76 190 84" stroke="#dcc27e" stroke-width="6" fill="none"/>
      <path d="M140 98 v14 M146 96 v16 M152 96 v14" stroke="#8a6f34" stroke-width="2.5" stroke-linecap="round"/>`,
    )}
    <path d="M112 124 L94 156 L132 128 Z" fill="#a98a44"/>
    <path d="M62 124 L58 138 L74 128 Z" fill="#a98a44"/>
    ${eye(164, 100, 6)}
    <path d="M160 118 Q170 124 182 116" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${cheek(158, 110)}`;
  },

  'zebra-shark': (u) => {
    const body = 'M60 108 C80 82 140 76 172 96 C186 106 186 120 174 126 C140 142 90 138 60 108 Z';
    const tail = 'M66 100 C46 98 28 96 12 94 C10 100 12 106 16 110 C34 114 50 116 68 118 Z';
    const spots = [[96, 96, 4], [112, 90, 4.5], [128, 88, 4], [144, 92, 3.5], [104, 112, 4], [122, 106, 4.5], [140, 108, 4], [156, 102, 3.5],
      [86, 108, 3.5], [114, 124, 3], [132, 122, 3.5], [160, 116, 3], [76, 104, 3], [50, 102, 3], [36, 104, 3], [24, 102, 2.5], [60, 110, 2.5], [44, 110, 2.5]];
    return `<g transform="translate(0 -41.6) scale(1 1.4)">
    <path d="M14 92 C12 84 16 78 22 78 C24 86 26 92 28 96 Z" fill="#c9b48b"/>
    <path d="M100 86 L112 58 L128 84 Z" fill="#c9b48b"/>
    <path d="M70 98 L78 82 L88 96 Z" fill="#c9b48b"/>
    ${clip(u, tail, `<path d="${tail}" fill="#efe2c4"/><path d="M10 106 C30 110 50 114 70 116 L70 124 L10 124 Z" fill="#d9c8a2"/>`, 't')}
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#f4ead2"/>
      <path d="M50 124 C90 134 140 136 190 120 L190 150 L50 150 Z" fill="#fbf6ea"/>`,
    )}
    ${dots(spots, '#5a3a22')}
    <path d="M92 92 C116 80 140 80 164 90 M96 100 C118 92 140 92 162 98" stroke="#c9b48b" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M24 98 C40 98 56 100 70 102" stroke="#c9b48b" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M110 128 L100 150 L128 130 Z" fill="#c9b48b"/>
    <path d="M176 122 l2 8 M170 124 l1 8" stroke="#8a7350" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    ${eye(164, 104, 7)}
    <path d="M158 124 Q166 128 174 122" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${cheek(154, 118)}`;
  },

  wobbegong: (u) => {
    const body =
      'M184 100 C184 72 166 58 140 62 C126 64 118 72 108 72 C96 66 86 50 72 56 C66 64 80 76 82 84 C64 88 46 92 32 96 L14 98 L14 104 L32 106 C46 110 64 114 82 118 C80 126 66 138 72 146 C86 152 96 136 108 130 C118 130 126 138 140 140 C166 144 184 128 184 100 Z';
    return `
    <path d="M14 90 C10 100 10 104 14 112 L30 104 L30 98 Z" fill="#7a5a32"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#a77d45"/>
      ${[[150, 82, 9], [160, 112, 8], [132, 100, 10], [112, 86, 7], [108, 114, 7], [88, 100, 7], [66, 100, 5], [48, 101, 4], [140, 128, 6], [140, 72, 5], [80, 64, 5], [82, 138, 5]]
        .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 3}" fill="#5d4121"/><circle cx="${x}" cy="${y}" r="${r}" fill="#d8b47a"/><circle cx="${x}" cy="${y}" r="${r * 0.4}" fill="#7a5a32"/>`)
        .join('')}
      ${dots([[122, 112, 2], [124, 88, 2], [96, 92, 2], [98, 110, 2], [150, 98, 2], [170, 96, 2], [56, 96, 1.6], [58, 106, 1.6], [76, 92, 1.6]], '#f3e2bd')}`,
    )}
    ${Array.from({ length: 13 }, (_, i) => {
      const a = ((-70 + i * (140 / 12)) * Math.PI) / 180;
      const x = 162 + 24 * Math.cos(a), y = 100 + 36 * Math.sin(a);
      const len = i % 2 ? 9 : 13;
      const x2 = x + len * Math.cos(a), y2 = y + len * Math.sin(a);
      return `<path d="M${x.toFixed(1)} ${y.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#7a5a32" stroke-width="4" stroke-linecap="round"/>
        <circle cx="${(x2 + 2 * Math.cos(a + 1)).toFixed(1)}" cy="${(y2 + 2 * Math.sin(a + 1)).toFixed(1)}" r="3" fill="#7a5a32"/>`;
    }).join('')}
    ${eye(150, 88, 6)}${eye(150, 112, 6)}
    <path d="M170 90 Q176 100 170 110" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  },

  'mako-shark': (u) => {
    const body = 'M36 104 C60 78 130 70 168 90 L188 100 L170 110 C130 132 60 130 36 104 Z';
    return `
    <defs><linearGradient id="m${u}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1e2a7a"/><stop offset=".6" stop-color="#3a52c4"/><stop offset="1" stop-color="#6f86e6"/>
    </linearGradient></defs>
    <path d="M46 104 C34 88 24 70 14 52 C30 60 38 72 42 82 Z M46 104 C34 120 24 138 14 156 C30 148 38 136 42 126 Z" fill="#26339a"/>
    <path d="M38 96 L50 104 L38 112 Z" fill="#26339a"/>
    <path d="M94 82 L110 40 L130 80 Z" fill="#26339a"/>
    <path d="M58 94 L62 86 L68 94 Z M58 114 L62 122 L68 114 Z" fill="#26339a"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#f4f6fb"/>
      <path d="M20 60 L196 60 L196 100 C160 106 120 110 20 112 Z" fill="url(#m${u})"/>
      <path d="M50 92 C90 82 140 82 180 94" stroke="#8fa3f2" stroke-width="3" fill="none" opacity=".7"/>
      <path d="M140 94 v14 M146 92 v16 M152 92 v14" stroke="#1e2a7a" stroke-width="2.5" stroke-linecap="round"/>`,
    )}
    <path d="M44 104 L60 98 L60 110 Z" fill="#3a52c4"/>
    <path d="M110 118 L88 156 L130 122 Z" fill="#26339a"/>
    ${eye(162, 96, 7)}
    <path d="M154 114 C164 118 174 116 182 108" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M160 114 l3 4 l3 -4 l3 4 l3 -4 l3 3" stroke="#fff" stroke-width="2" fill="none" stroke-linejoin="round"/>`;
  },

  guitarfish: (u) => {
    const disc =
      'M186 100 C176 92 160 84 144 72 C128 60 108 58 96 70 C90 78 86 88 80 92 L80 108 C86 112 90 122 96 130 C108 142 128 140 144 128 C160 116 176 108 186 100 Z';
    return `<g transform="translate(0 -30.0) scale(1 1.3)">
    <path d="M84 92 C64 94 44 96 30 98 L30 102 C44 104 64 106 84 108 Z" fill="#b08a5e"/>
    <path d="M36 100 C26 88 20 78 14 66 C24 72 30 80 34 88 Z M36 100 C28 108 22 118 16 126 C26 122 32 114 34 108 Z" fill="#9a7650"/>
    <path d="M30 98 L18 100 L30 102 Z" fill="#9a7650"/>
    <path d="M90 96 C82 98 80 100 82 104 L88 104 Z" fill="#b08a5e"/>
    <path d="M76 98 C72 84 66 76 58 74 C60 84 64 92 66 99 Z" fill="#9a7650"/>
    <path d="M50 99 C48 88 42 82 36 80 C38 88 40 94 42 99 Z" fill="#9a7650"/>
    <path d="M100 126 C96 138 88 144 80 146 C88 136 90 128 92 122 Z M100 74 C96 62 88 56 80 54 C88 64 90 72 92 78 Z" fill="#b08a5e"/>
    ${clip(
      u,
      disc,
      `<path d="${disc}" fill="#c9a57a"/>
      <path d="M186 100 C160 96 130 96 96 100 C130 104 160 104 186 100 Z" fill="#b08a5e"/>
      ${dots([[118, 80, 3], [132, 76, 3], [110, 118, 3], [126, 124, 3], [140, 88, 2.5], [140, 112, 2.5], [104, 92, 2.5], [104, 108, 2.5], [96, 76, 2.5], [96, 124, 2.5]], '#f2e1c4')}
      <path d="M184 100 L150 100" stroke="#e3caa4" stroke-width="5" stroke-linecap="round"/>`,
    )}
    ${dots([[60, 100, 2.5], [70, 99, 2.5], [48, 100, 2]], '#f2e1c4')}
    </g>
    ${eye(140, 90, 6.5)}${eye(140, 110, 6.5)}
    ${cheek(126, 82)}${cheek(126, 118)}`;
  },

  'pilot-whale': () => `
    <path d="M46 112 C36 104 24 96 14 80 C26 84 34 88 40 92 C34 82 34 72 40 64 C48 80 52 96 56 108 Z" fill="#1c1e24"/>
    <path d="M44 114 C64 92 98 82 126 82 C136 64 160 58 176 66 C190 74 190 98 184 112 C178 128 160 136 140 138 C100 142 64 132 44 114 Z" fill="#2b2e36"/>
    <path d="M132 82 C140 70 160 66 172 72" stroke="#4a4e5a" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M92 86 C94 64 108 50 122 46 C118 60 118 72 122 84 Z" fill="#1c1e24"/>
    <path d="M84 130 C100 136 124 138 140 136 C124 144 100 142 84 130 Z" fill="#6e7380"/>
    <path d="M140 124 C152 124 160 126 166 128 C158 132 148 132 140 128 Z" fill="#6e7380"/>
    <path d="M128 128 C116 146 98 156 80 158 C98 162 122 154 138 134 Z" fill="#1c1e24"/>
    ${eye(156, 100, 7)}
    <path d="M168 116 Q178 118 186 110" stroke="#d8dbe3" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${cheek(152, 114)}`,

  'minke-whale': (u) => {
    const body = 'M36 108 C56 92 96 84 132 86 C156 88 176 94 190 104 C176 116 154 124 130 126 C94 128 58 122 36 108 Z';
    return `<g transform="translate(0 -33.0) scale(1 1.3)">
    <path d="M44 108 L14 86 Q26 108 14 132 L44 114 Z" fill="#3a434e"/>
    ${clip(
      u,
      body,
      `<path d="${body}" fill="#f2f4f6"/>
      <path d="M20 70 L196 70 L196 104 C170 108 140 110 120 112 C90 114 60 114 20 112 Z" fill="#4c5662"/>
      <path d="M60 104 C80 96 100 96 110 100 C100 104 80 108 60 104 Z" fill="#7d8894"/>
      ${[118, 124, 130].map((y) => `<path d="M128 ${y} L184 ${y - 8 - (y - 118) * 0.5}" stroke="#c7ced6" stroke-width="2" stroke-linecap="round"/>`).join('')}`,
    )}
    <path d="M76 92 C80 84 86 78 92 76 C90 82 90 86 92 90 Z" fill="#3a434e"/>
    <path d="M152 98 L186 100" stroke="#3a434e" stroke-width="2" stroke-linecap="round" opacity=".6"/>
    ${clip(
      u,
      'M118 116 C108 132 94 144 76 150 C96 152 118 142 132 120 Z',
      `<path d="M118 116 C108 132 94 144 76 150 C96 152 118 142 132 120 Z" fill="#3a434e"/>
      <path d="M90 130 L130 140 L130 150 L90 140 Z" fill="#fff"/>`,
      'f',
    )}
    </g>
    
    <path d="M152 114 Q170 116 186 104" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${eye(150, 102, 6)}${cheek(142, 116)}`;
  },
};

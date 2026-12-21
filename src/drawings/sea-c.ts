import { cheek, eye, ring, smile, type Drawing } from '../cartoon-parts';
import type { PictureId } from '../objects';

const f = (n: number) => n.toFixed(1);

/** Draw a group and its left–right mirror image about x = 100. */
const mirror = (g: string) => `${g}<g transform="translate(200 0) scale(-1 1)">${g}</g>`;

/** Points along a wavy arm leaving (cx, cy) at angle `deg`. */
const wavyArm = (cx: number, cy: number, deg: number, r0: number, len: number, amp: number, phase: number, n = 14) => {
  const a = (deg * Math.PI) / 180;
  const [ux, uy, px, py] = [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a)];
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const r = r0 + len * t;
    const o = amp * Math.sin(t * Math.PI * 1.6 + phase) * t;
    return [cx + ux * r + px * o, cy + uy * r + py * o];
  });
};

export const SEA_C: Partial<Record<PictureId, Drawing>> = {
  'blue-whale': () => `
    <path d="M152 82 C148 68 150 56 152 44" stroke="#7cc4ff" stroke-width="10" stroke-linecap="round" fill="none"/>
    <circle cx="144" cy="38" r="11" fill="#7cc4ff"/><circle cx="160" cy="36" r="10" fill="#7cc4ff"/><circle cx="152" cy="26" r="11" fill="#7cc4ff"/>
    <path d="M44 106 L14 84 Q26 110 14 136 L44 116 Z" fill="#46678c"/>
    <path d="M34 112 C54 94 96 80 136 80 C168 80 186 94 188 110 C188 126 168 134 138 136 C96 138 58 130 34 112 Z" fill="#5b7fa6"/>
    <path d="M118 124 C148 128 176 124 188 112 C186 128 166 135 138 136 C126 136 118 132 118 124 Z" fill="#b5cce2"/>
    <path d="M128 128 L184 120 M132 133 L178 127" stroke="#8eabc8" stroke-width="2" stroke-linecap="round"/>
    ${[[60, 108, 4], [78, 98, 5], [96, 92, 3.5], [92, 110, 4], [114, 90, 4.5], [112, 104, 3], [70, 118, 3], [132, 92, 3]]
      .map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.4}" ry="${r}" fill="#86a6c8" opacity=".8"/>`).join('')}
    <path d="M62 100 L72 88 L80 98 Z" fill="#46678c" stroke="#46678c" stroke-width="3" stroke-linejoin="round"/>
    <path d="M124 128 Q114 148 96 154 Q120 154 138 130 Z" fill="#46678c"/>
    ${eye(160, 108, 6)}
    <path d="M152 122 Q170 124 186 114" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${cheek(150, 116)}`,

  'sperm-whale': () => `
    <path d="M178 58 C182 46 186 38 190 30" stroke="#7cc4ff" stroke-width="8" stroke-linecap="round" fill="none"/>
    <circle cx="186" cy="26" r="8" fill="#7cc4ff"/><circle cx="176" cy="22" r="7" fill="#7cc4ff"/>
    <path d="M54 116 C42 106 28 98 16 78 C30 82 40 86 44 92 C40 80 44 70 52 62 C58 82 60 98 62 112 Z" fill="#555c68"/>
    <path d="M44 118 C60 96 82 70 112 62 L172 58 C184 58 190 66 190 78 L190 118 C190 132 182 138 170 138 L120 142 C88 144 60 134 44 118 Z" fill="#6c7480"/>
    <path d="M112 62 L172 58 C184 58 190 66 190 78 L190 84 C160 76 130 74 104 70 Z" fill="#7f8894"/>
    <path d="M116 142 L168 137 C174 142 170 150 162 151 L124 153 C116 152 112 145 116 142 Z" fill="#ece6df"/>
    <path d="M68 108 q8 -5 16 0 M84 122 q8 -5 16 0 M90 92 q8 -5 16 0 M70 126 q6 -4 12 0" stroke="#555c68" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M126 140 Q112 158 96 162 Q118 164 136 144 Z" fill="#555c68"/>
    ${eye(146, 108, 7)}
    <path d="M152 128 Q164 134 176 128" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${cheek(144, 126)}`,

  porpoise: () => `
    ${[[168, 52, 5], [178, 38, 4], [170, 26, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#7fb8d6" stroke-width="2.5"/>`).join('')}
    <path d="M48 108 C36 100 24 90 16 76 C28 82 36 84 42 82 C38 72 40 64 46 58 C52 72 56 86 58 100 Z" fill="#3e4a55"/>
    <path d="M94 80 L110 50 L122 78 Z" fill="#3e4a55" stroke="#3e4a55" stroke-width="5" stroke-linejoin="round"/>
    <path d="M42 110 C56 84 96 72 134 74 C166 76 184 92 184 110 C184 128 166 140 136 142 C100 146 58 136 42 110 Z" fill="#56636f"/>
    <path d="M64 126 C94 140 152 142 182 118 C178 132 162 140 136 142 C104 146 78 138 64 126 Z" fill="#e3e9ed"/>
    <path d="M118 134 Q110 152 96 158 Q116 158 132 138 Z" fill="#3e4a55"/>
    ${eye(156, 102, 7)}
    <path d="M166 120 Q174 126 182 118" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${cheek(150, 118)}`,

  dugong: () => `
    ${[150, 160, 170, 180].map((x, i) => `<path d="M${x} 188 Q${x + (i % 2 ? 8 : -8)} 170 ${x + (i % 2 ? -2 : 4)} ${150 + i * 4}" stroke="#66bb6a" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}
    <path d="M52 112 C40 104 28 90 12 84 C20 102 20 122 12 142 C28 136 40 124 52 120 Z" fill="#9c8878"/>
    <path d="M44 118 C46 88 80 74 118 74 C154 74 172 92 176 108 C180 124 168 142 140 148 C110 156 66 154 44 118 Z" fill="#b8a494"/>
    <path d="M58 134 C88 150 130 152 162 140 C144 152 104 158 58 134 Z" fill="#d8c9bb"/>
    <ellipse cx="174" cy="128" rx="16" ry="14" fill="#cdb9a8"/>
    ${[[168, 126], [176, 124], [182, 130], [170, 134], [178, 136]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#7a6656"/>`).join('')}
    <path d="M116 142 Q110 162 96 168 Q118 168 132 146 Z" fill="#9c8878"/>
    ${eye(150, 102, 7)}${cheek(150, 120)}
    <path d="M164 140 Q172 146 182 142" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>`,

  'elephant-seal': () => `
    <ellipse cx="100" cy="182" rx="90" ry="10" fill="#e8cf9a"/>
    <path d="M34 172 L10 154 L14 184 Z" fill="#76665c"/>
    <path d="M22 178 C24 150 60 132 94 126 C102 96 114 72 132 64 C158 54 180 72 178 102 C176 132 160 160 140 178 Z" fill="#8f7d71"/>
    <path d="M104 176 C120 160 132 140 136 118 C150 138 152 162 142 178 Z" fill="#a99689"/>
    <path d="M118 158 C116 168 110 176 100 180 L134 180 C134 170 128 162 118 158 Z" fill="#76665c"/>
    <path d="M60 150 q10 -6 20 0 M50 164 q10 -6 20 0" stroke="#76665c" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="164" cy="112" rx="10" ry="13" fill="#7b2e3a"/>
    <ellipse cx="164" cy="118" rx="6" ry="5" fill="#ff8a95"/>
    <path d="M146 70 C170 62 190 80 188 104 C186 118 176 122 170 114 C172 98 166 90 148 90 Z" fill="#a8958a"/>
    <ellipse cx="180" cy="112" rx="4" ry="3" fill="#4e3f37"/>
    ${eye(140, 80, 7)}${cheek(134, 98)}`,

  'leopard-seal': () => `
    <path d="M38 120 L12 100 L18 122 L12 144 Z" fill="#6f7a85"/>
    <path d="M30 122 C48 96 96 84 138 86 C170 88 190 102 190 120 C190 136 170 144 140 144 C100 148 54 144 30 122 Z" fill="#9ba7b2"/>
    <path d="M58 134 C100 148 160 148 190 124 C186 140 168 146 140 146 C100 150 74 144 58 134 Z" fill="#e0e6eb"/>
    ${[[56, 112], [72, 104], [88, 116], [96, 98], [110, 108], [62, 124], [124, 96], [80, 128], [104, 124]]
      .map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${i % 2 ? 4 : 5}" ry="${i % 2 ? 3 : 3.5}" fill="#4f5a66"/>`).join('')}
    <path d="M112 136 Q104 162 82 172 Q112 170 128 140 Z" fill="#6f7a85"/>
    <path d="M140 124 Q166 136 190 120" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M150 128 l3 5 l3 -4 M164 131 l3 5 l3 -5 M178 127 l3 4 l2 -5" stroke="#fff" stroke-width="2" fill="none" stroke-linejoin="round"/>
    <ellipse cx="186" cy="110" rx="4" ry="3" fill="#333"/>
    ${eye(160, 104, 7)}${cheek(150, 122)}`,

  mussel: (u) => `
    <defs><linearGradient id="g${u}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#4f5fb0"/><stop offset="1" stop-color="#232a55"/></linearGradient></defs>
    ${[[52, 150, 30, 178], [58, 156, 48, 186], [48, 146, 20, 164]].map(([a, b, c, d]) => `<path d="M${a} ${b} Q${(a + c) / 2 + 8} ${(b + d) / 2} ${c} ${d}" stroke="#b08a4a" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}
    <g transform="rotate(-38 100 100)">
      <path d="M14 102 C30 78 100 58 154 60 C182 62 194 84 188 104 C180 128 144 140 100 136 C58 132 24 120 14 102 Z" fill="url(#g${u})" stroke="#8a6d3b" stroke-width="5" stroke-linejoin="round"/>
      ${[0.45, 0.65, 0.85].map((k) => `<path d="M${f(14 + 174 * k)} ${f(62 + 6 * (1 - k))} C${f(24 + 180 * k)} ${f(80)} ${f(24 + 180 * k)} ${f(118)} ${f(14 + 160 * k)} ${f(134 - 4 * (1 - k))}" stroke="#7d8ad0" stroke-width="2.5" fill="none" opacity=".6"/>`).join('')}
      <ellipse cx="130" cy="76" rx="26" ry="7" fill="#fff" opacity=".3" transform="rotate(-6 130 76)"/>
    </g>
    ${eye(92, 104, 7)}${eye(118, 86, 7)}
    <path d="M100 124 Q116 126 124 110" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${cheek(88, 124)}${cheek(134, 104)}`,

  clam: (u) => {
    const shell = 'M100 34 C140 32 180 76 180 124 C180 158 150 170 100 170 C50 170 20 158 20 124 C20 76 60 32 100 34 Z';
    const bands = [190, 166, 142, 118, 94, 70, 46]
      .map((r, i) => `<ellipse cx="100" cy="30" rx="${r * 1.15}" ry="${r}" fill="${i % 2 ? '#f6e3c4' : '#e4bf8f'}"/>`)
      .join('');
    return `
    <defs><clipPath id="c${u}"><path d="${shell}"/></clipPath></defs>
    <path d="M62 166 C60 184 140 184 138 166 Z" fill="#ff9eb0"/>
    <path d="M168 136 C182 128 190 116 186 108 C178 110 168 120 162 128 Z" fill="#ffc2cd" stroke="#e98aa0" stroke-width="2"/>
    <g clip-path="url(#c${u})">${bands}</g>
    <path d="${shell}" fill="none" stroke="#9e7bb5" stroke-width="5"/>
    <path d="M84 34 Q100 22 116 34" stroke="#9e7bb5" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${eye(80, 118, 7)}${eye(120, 118, 7)}${smile(100, 134, 8)}${cheek(64, 136)}${cheek(136, 136)}`;
  },

  limpet: () => {
    const apex = [96, 38];
    const ribs = Array.from({ length: 9 }, (_, i) => {
      const x = 36 + i * 16;
      return `<path d="M${apex[0]} ${apex[1]} L${x} 152" stroke="#9c6f45" stroke-width="${i % 2 ? 3 : 5}" stroke-linecap="round" opacity=".7"/>`;
    }).join('');
    return `
    <path d="M10 176 C30 156 170 154 190 176 L190 190 L10 190 Z" fill="#8d9aa3"/>
    <path d="M30 174 q8 -6 16 0 M140 176 q8 -6 16 0" stroke="#6f7d86" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="158" rx="80" ry="12" fill="#ffccbc"/>
    <path d="M22 154 C40 120 72 50 90 40 C96 36 102 36 106 42 C130 72 164 122 178 154 C150 166 50 166 22 154 Z" fill="#d9b48a"/>
    ${ribs}
    <path d="M42 124 C70 134 130 134 158 124 M60 90 C80 98 118 98 136 90" stroke="#b5875b" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>
    <ellipse cx="80" cy="70" rx="8" ry="16" fill="#fff" opacity=".35" transform="rotate(30 80 70)"/>
    <ellipse cx="100" cy="130" rx="36" ry="18" fill="#e9cba6"/>
    ${eye(86, 126, 7)}${eye(114, 126, 7)}${smile(100, 136, 7)}${cheek(70, 140)}${cheek(130, 140)}`;
  },

  whelk: () => `
    <path d="M14 172 C20 152 150 146 186 160 C190 172 178 180 160 180 L30 182 C20 182 12 178 14 172 Z" fill="#c9b8a8"/>
    <path d="M30 140 C26 112 22 96 26 80" stroke="#b5a291" stroke-width="10" fill="none" stroke-linecap="round"/>
    <g transform="translate(114 100) rotate(66) scale(.88) translate(-100 -100)">
      <path d="M100 8 C110 26 124 44 136 62 C168 86 172 130 142 152 C130 160 118 170 110 192 L100 192 C98 172 90 160 76 152 C36 132 38 84 68 62 C80 46 92 28 100 8 Z" fill="#f3d3a4"/>
      <path d="M86 40 Q102 48 114 36 M76 58 Q104 72 128 54 M62 84 Q104 104 154 80 M54 116 Q104 134 162 110 M64 142 Q102 156 146 140" stroke="#b5703a" stroke-width="7" fill="none" stroke-linecap="round" opacity=".75"/>
      <path d="M76 152 C84 158 96 170 100 192 L110 192 C112 176 122 162 138 154 C118 160 92 160 76 152 Z" fill="#e8bf8a"/>
    </g>
    <path d="M30 152 L22 118 M50 148 L58 116" stroke="#c9b8a8" stroke-width="6" stroke-linecap="round"/>
    <circle cx="22" cy="116" r="4" fill="#222"/><circle cx="58" cy="114" r="4" fill="#222"/>
    <ellipse cx="40" cy="156" rx="28" ry="22" fill="#c9b8a8"/>
    ${eye(31, 152, 6)}${eye(50, 152, 6)}
    <path d="M34 164 Q40 169 46 164" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${cheek(26, 164)}${cheek(56, 164)}`,

  barnacle: () => {
    const cone = (x: number, y: number, w: number, h: number) => `
      <path d="M${x - w} ${y} L${x - w * 0.4} ${y - h} L${x + w * 0.4} ${y - h} L${x + w} ${y} Z" fill="#f2ede2" stroke="#c9bfae" stroke-width="3" stroke-linejoin="round"/>
      <path d="M${x - w * 0.55} ${y} L${x - w * 0.2} ${y - h} M${x + w * 0.55} ${y} L${x + w * 0.2} ${y - h} M${x} ${y} L${x} ${y - h}" stroke="#d6ccb9" stroke-width="3"/>
      <ellipse cx="${x}" cy="${y - h}" rx="${w * 0.4}" ry="${w * 0.14}" fill="#7e6f63"/>`;
    const cirri = [-60, -40, -20, 0, 20, 40, 60]
      .map((d) => {
        const a = ((d - 90) * Math.PI) / 180;
        const [ex, ey] = [100 + 56 * Math.cos(a), 72 + 56 * Math.sin(a)];
        return `<path d="M100 74 Q${f(100 + 30 * Math.cos(a) + d * 0.3)} ${f(72 + 40 * Math.sin(a))} ${f(ex)} ${f(ey)}" stroke="#ffab91" stroke-width="4" fill="none" stroke-linecap="round"/>`;
      })
      .join('');
    return `
    <path d="M8 186 C20 160 180 158 192 186 Z" fill="#78868f"/>
    ${cirri}
    ${cone(40, 176, 26, 40)}${cone(164, 178, 24, 36)}
    ${cone(100, 176, 50, 102)}
    ${eye(86, 128, 7)}${eye(114, 128, 7)}${smile(100, 144, 8)}${cheek(74, 146)}${cheek(126, 146)}`;
  },

  periwinkle: () => `
    <path d="M10 184 C40 168 70 192 100 178 C130 166 160 190 190 176 L190 192 L10 192 Z" fill="#7cb342"/>
    <path d="M20 168 C40 172 150 172 176 166 C180 156 166 150 150 150 L40 152 C24 154 18 160 20 168 Z" fill="#a99c93"/>
    <path d="M34 140 C28 124 22 112 16 104 M50 138 C52 124 52 112 50 100" stroke="#a99c93" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="16" cy="102" r="4" fill="#222"/><circle cx="50" cy="98" r="4" fill="#222"/>
    <ellipse cx="42" cy="152" rx="28" ry="20" fill="#a99c93"/>
    <circle cx="112" cy="98" r="62" fill="#6b5230"/>
    <path d="M60 64 C76 40 96 34 116 38" stroke="#6b5230" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M112 98 m-8 0 a8 8 0 1 1 16 0 a16 16 0 1 1 -32 0 a24 24 0 1 1 48 0 a32 32 0 1 1 -64 0 a40 40 0 1 1 80 0 a48 48 0 1 1 -96 0"
      stroke="#d4a64a" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>
    <ellipse cx="88" cy="66" rx="18" ry="10" fill="#fff" opacity=".25" transform="rotate(-35 88 66)"/>
    ${eye(32, 148, 6)}${eye(52, 148, 6)}
    <path d="M36 160 Q42 165 48 160" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${cheek(26, 160)}${cheek(58, 160)}`,

  conch: (u) => `
    <defs><radialGradient id="g${u}" cx="40%" cy="50%" r="70%">
      <stop offset="0" stop-color="#ff7f98"/><stop offset=".6" stop-color="#ffb3c1"/><stop offset="1" stop-color="#ffd9df"/></radialGradient></defs>
    <path d="M104 52 C136 24 182 26 188 60 C192 98 184 142 158 176 C136 190 108 182 98 162 Z" fill="url(#g${u})" stroke="#f08ca0" stroke-width="3"/>
    <path d="M150 62 C166 90 164 140 140 172" stroke="#e85d7a" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/>
    <path d="M44 80 L30 50 L42 46 L34 24 L54 34 L60 16 L76 36 L92 34 L100 56 Z" fill="#f2d3a6" stroke="#d6aa72" stroke-width="3" stroke-linejoin="round"/>
    <path d="M40 56 Q60 54 74 42 M50 74 Q76 66 92 50" stroke="#d6aa72" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M36 98 C34 66 66 48 100 52 C126 56 136 92 128 128 C122 158 108 180 90 186 C66 172 38 132 36 98 Z" fill="#f2d3a6"/>
    ${[[50, 62], [70, 52], [92, 50], [114, 56]].map(([x, y]) => `<path d="M${x - 8} ${y + 6} L${x} ${y - 10} L${x + 8} ${y + 6} Z" fill="#e8c08a" stroke="#d6aa72" stroke-width="2" stroke-linejoin="round"/>`).join('')}
    <path d="M44 122 Q84 134 124 118 M60 152 Q90 160 116 150" stroke="#d6aa72" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${eye(70, 96, 7)}${eye(102, 94, 7)}${smile(86, 110, 8)}${cheek(58, 112)}${cheek(116, 108)}`,

  krill: () => {
    const legs = [72, 86, 100, 114, 128, 142]
      .map((x, i) => `<path d="M${x} 120 L${x - 6} 146 M${x - 6} 146 l-6 4 M${x - 6} 146 l2 7" stroke="#ff8a75" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="${i % 2 ? 0.85 : 1}"/>`)
      .join('');
    return `
    <path d="M176 84 Q168 36 112 24 M182 90 Q196 50 178 20" stroke="#ff8a75" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${legs}
    <path d="M42 100 L14 82 L20 102 L14 124 L44 110 Z" fill="#ff8a75" opacity=".9"/>
    <path d="M36 104 C58 80 120 70 162 78 C184 82 192 98 186 110 C178 124 150 126 120 124 C80 122 52 116 36 104 Z" fill="#ff9d87" opacity=".95"/>
    <path d="M120 78 C150 72 182 80 188 100 C170 92 140 88 120 92 Z" fill="#ff7a64"/>
    ${[56, 74, 92, 110].map((x) => `<path d="M${x} ${f(96 - (x - 40) * 0.12)} Q${x + 6} 106 ${x} ${f(120 - (x - 40) * 0.02)}" stroke="#ff7a64" stroke-width="3" fill="none"/>`).join('')}
    ${[64, 90, 116, 142].map((x) => `<circle cx="${x}" cy="121" r="6" fill="#80deea" opacity=".45"/><circle cx="${x}" cy="121" r="3" fill="#00bcd4"/>`).join('')}
    <ellipse cx="150" cy="92" rx="10" ry="6" fill="#fff" opacity=".35"/>
    ${eye(168, 90, 10)}
    <path d="M172 110 Q178 114 184 108" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  },

  'mantis-shrimp': () => `
    <path d="M44 116 L16 98 L22 120 L14 144 L46 130 Z" fill="#1e88e5" stroke="#ff7043" stroke-width="4" stroke-linejoin="round"/>
    ${[66, 84, 102, 120].map((x) => `<path d="M${x} 136 L${x - 4} 156" stroke="#ff5722" stroke-width="5" stroke-linecap="round"/>`).join('')}
    <path d="M36 124 C48 98 100 88 150 92 C172 94 182 108 176 122 C168 138 122 144 82 142 C56 140 40 136 36 124 Z" fill="#43b05c"/>
    <path d="M36 124 C48 98 70 94 86 92 L86 141 C60 140 40 136 36 124 Z" fill="#26c6da"/>
    ${[54, 70, 86, 102, 118].map((x) => `<path d="M${x} ${x < 80 ? 100 : 94} Q${x + 8} 118 ${x} 140" stroke="${x < 80 ? '#00838f' : '#2e7d32'}" stroke-width="3" fill="none"/>`).join('')}
    ${[[60, 110], [94, 108], [128, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#ffeb3b"/>`).join('')}
    <path d="M150 132 L162 158 L136 164" stroke="#e53935" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="134" cy="164" rx="10" ry="8" fill="#ff80ab"/>
    <path d="M160 96 L154 66 M174 98 L182 68" stroke="#43b05c" stroke-width="7" stroke-linecap="round"/>
    <path d="M178 104 C190 96 194 84 186 78" stroke="#ff9800" stroke-width="3" fill="none"/>
    <ellipse cx="192" cy="96" rx="5" ry="10" fill="#ff9800" transform="rotate(-20 192 96)"/>
    <ellipse cx="152" cy="58" rx="12" ry="13" fill="#4dd0e1"/><ellipse cx="184" cy="60" rx="12" ry="13" fill="#4dd0e1"/>
    <path d="M140 58 h24 M172 60 h24" stroke="#00838f" stroke-width="3"/>
    ${eye(152, 58, 6)}${eye(184, 60, 6)}
    <path d="M160 118 Q168 124 176 118" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${cheek(156, 108)}`,

  'spider-crab': () => {
    const legs = [
      [82, 78, 44, 44, 18, 66],
      [78, 92, 32, 80, 16, 116],
      [80, 106, 36, 124, 24, 164],
      [86, 118, 58, 150, 50, 186],
    ]
      .map(([a, b, c, d, e, g]) => `<path d="M${a} ${b} L${c} ${d} L${e} ${g}" stroke="#e07a3c" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${c}" cy="${d}" r="5" fill="#f4a261"/>`)
      .join('');
    const claw = `<path d="M90 64 L74 40 L68 22" stroke="#e07a3c" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M68 22 l-6 -6 M68 22 l2 -9" stroke="#e07a3c" stroke-width="4" stroke-linecap="round"/>`;
    return `
    ${mirror(legs)}${mirror(claw)}
    <path d="M94 56 L90 40 L100 52 L110 40 L106 56 Z" fill="#d86a2c"/>
    <path d="M100 52 C124 52 136 72 134 100 C132 126 118 142 100 142 C82 142 68 126 66 100 C64 72 76 52 100 52 Z" fill="#f08a4b"/>
    ${[[84, 112], [116, 112], [100, 128], [78, 92], [122, 92], [92, 120], [108, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#f9c08f"/>`).join('')}
    <path d="M112 134 C118 120 128 124 124 112" stroke="#66bb6a" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${eye(88, 78, 7)}${eye(112, 78, 7)}${smile(100, 96, 7)}${cheek(78, 98)}${cheek(122, 98)}`;
  },

  'king-crab': () => {
    const leg = (pts: number[]) => {
      const d = `M${pts[0]} ${pts[1]} L${pts[2]} ${pts[3]} L${pts[4]} ${pts[5]}`;
      const bumps = [0.3, 0.6].map((t) => [pts[0] + (pts[2] - pts[0]) * t, pts[1] + (pts[3] - pts[1]) * t])
        .concat([0.35, 0.7].map((t) => [pts[2] + (pts[4] - pts[2]) * t, pts[3] + (pts[5] - pts[3]) * t]))
        .map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="3" fill="#ff8a80"/>`).join('');
      return `<path d="${d}" stroke="#b71c1c" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${bumps}`;
    };
    const legs = [
      [72, 92, 34, 70, 14, 96],
      [72, 106, 30, 112, 18, 146],
      [78, 118, 48, 148, 40, 182],
    ].map(leg).join('');
    const claw = `<path d="M84 70 L68 46" stroke="#b71c1c" stroke-width="12" stroke-linecap="round"/>
      <path d="M60 40 L74 34 A14 14 0 1 1 66 26 Z" fill="#d32f2f" transform="rotate(10 60 40)"/>`;
    return `
    ${mirror(legs)}${mirror(claw)}
    <polygon points="${ring(28, 100, 102, [52, 44])}" fill="#d32f2f" stroke="#d32f2f" stroke-width="6" stroke-linejoin="round"/>
    <ellipse cx="100" cy="106" rx="40" ry="34" fill="#e53935"/>
    ${[[78, 86], [122, 86], [70, 112], [130, 112], [90, 130], [110, 130], [100, 74]].map(([x, y]) => `<path d="M${x - 4} ${y + 3} L${x} ${y - 5} L${x + 4} ${y + 3} Z" fill="#ff8a80"/>`).join('')}
    ${eye(86, 100, 7)}${eye(114, 100, 7)}${smile(100, 114, 8)}${cheek(74, 120)}${cheek(126, 120)}`;
  },

  'horseshoe-crab': () => `
    <path d="M100 146 L100 188" stroke="#6d5634" stroke-width="9" stroke-linecap="round"/>
    <path d="M62 100 L138 100 L128 150 L72 150 Z" fill="#8a6c40" stroke="#6d5634" stroke-width="4" stroke-linejoin="round"/>
    ${mirror(`${[108, 120, 132].map((y) => `<path d="M${f(62 + (y - 100) * 0.2)} ${y} L${f(50 + (y - 100) * 0.2)} ${y + 4} L${f(64 + (y - 100) * 0.2)} ${y + 8}" fill="#6d5634"/>`).join('')}`)}
    <path d="M86 112 L86 140 M100 108 L100 144 M114 112 L114 140" stroke="#6d5634" stroke-width="3" stroke-linecap="round"/>
    <path d="M18 112 C18 50 58 20 100 20 C142 20 182 50 182 112 C160 104 132 100 100 100 C68 100 40 104 18 112 Z" fill="#a3834f" stroke="#6d5634" stroke-width="4" stroke-linejoin="round"/>
    <path d="M30 102 C34 58 64 34 100 34 C136 34 166 58 170 102" stroke="#c4a36f" stroke-width="5" fill="none"/>
    <path d="M100 36 L100 98 M70 48 C64 64 62 82 64 100 M130 48 C136 64 138 82 136 100" stroke="#7d6339" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="62" cy="62" rx="5" ry="8" fill="#4a3a22" transform="rotate(-20 62 62)"/><ellipse cx="138" cy="62" rx="5" ry="8" fill="#4a3a22" transform="rotate(20 138 62)"/>
    ${eye(84, 70, 7)}${eye(116, 70, 7)}${smile(100, 84, 7)}${cheek(76, 88)}${cheek(124, 88)}`,

  'brittle-star': () => {
    const arms = [0, 1, 2, 3, 4]
      .map((k) => {
        const pts = wavyArm(100, 104, -90 + 72 * k, 14, 74, 16, k * 1.3);
        const d = 'M' + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join(' L');
        const part = (m: number) => 'M' + pts.slice(0, m).map(([x, y]) => `${f(x)} ${f(y)}`).join(' L');
        const bands = pts
          .slice(2, -1)
          .filter((_, i) => i % 2 === 0)
          .map(([x, y], i) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(4.5 - i * 0.5)}" fill="#a3245a"/>`)
          .join('');
        return `<path d="${d}" stroke="#e0508a" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="${part(10)}" stroke="#e0508a" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="${part(5)}" stroke="#e0508a" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${bands}`;
      })
      .join('');
    return `
    ${arms}
    <polygon points="${ring(10, 100, 104, [30, 25], -90)}" fill="#e0508a" stroke="#e0508a" stroke-width="8" stroke-linejoin="round"/>
    <polygon points="${ring(5, 100, 104, [16], -90)}" fill="#f48fb1" opacity=".7"/>
    ${eye(90, 100, 6)}${eye(110, 100, 6)}${smile(100, 112, 6)}`;
  },

  'sand-dollar': (u) => {
    const petals = [0, 1, 2, 3, 4]
      .map((k) => {
        const a = -90 + 72 * k;
        const dots = [26, 33, 40, 47, 54]
          .map((r) => {
            const rad = (a * Math.PI) / 180;
            const [px, py] = [-Math.sin(rad), Math.cos(rad)];
            const w = 4.5 * Math.sin(((r - 18) / 42) * Math.PI);
            return [-1, 1].map((s) => `<circle cx="${f(100 + r * Math.cos(rad) + s * w * px)}" cy="${f(100 + r * Math.sin(rad) + s * w * py)}" r="2" fill="#a3825c"/>`).join('');
          })
          .join('');
        return `<ellipse cx="100" cy="60" rx="8" ry="22" fill="#e2cba8" stroke="#b8976c" stroke-width="2.5" transform="rotate(${72 * k} 100 100)"/>${dots}`;
      })
      .join('');
    const slots = [0, 1, 2, 3, 4]
      .map((k) => `<rect x="96" y="150" width="8" height="18" rx="4" fill="#c8a982" transform="rotate(${-36 + 72 * k + 36} 100 100) rotate(0)"/>`)
      .join('');
    return `
    <defs><radialGradient id="g${u}" cx="42%" cy="38%" r="70%">
      <stop offset="0" stop-color="#fbf1df"/><stop offset="1" stop-color="#e3cfae"/></radialGradient></defs>
    <circle cx="100" cy="100" r="82" fill="url(#g${u})" stroke="#cdb08a" stroke-width="5"/>
    ${slots}
    ${petals}
    <circle cx="100" cy="100" r="5" fill="#b8976c"/>
    ${eye(84, 80, 6)}${eye(116, 80, 6)}${smile(100, 128, 7)}${cheek(70, 112)}${cheek(130, 112)}`;
  },

  sponge: () => {
    const tube = (x: number, top: number, w: number, c: string) => `
      <path d="M${x - w} ${top} C${x - w - 6} ${top + 60} ${x - w + 4} 150 ${x - w * 0.6} 176 L${x + w * 0.6} 176 C${x + w - 4} 150 ${x + w + 6} ${top + 60} ${x + w} ${top} Z" fill="${c}"/>
      <ellipse cx="${x}" cy="${top}" rx="${w}" ry="${w * 0.36}" fill="${c}"/>
      <ellipse cx="${x}" cy="${top + 1}" rx="${w * 0.72}" ry="${w * 0.22}" fill="#4a1d63"/>
      ${Array.from({ length: Math.floor((150 - top) / 18) }, (_, i) => i).map((i) => `<circle cx="${x + ((i % 3) - 1) * w * 0.5}" cy="${top + 24 + i * 18}" r="3" fill="#d9a3ec" opacity=".8"/>`).join('')}`;
    return `
    <path d="M12 186 C24 166 176 164 188 186 Z" fill="#a1887f"/>
    ${tube(46, 78, 26, '#9c4dcc')}${tube(156, 96, 24, '#9c4dcc')}
    ${tube(100, 30, 34, '#ab5fd6')}
    ${eye(88, 100, 7)}${eye(112, 100, 7)}${smile(100, 114, 8)}${cheek(78, 118)}${cheek(122, 118)}`;
  },

  'man-o-war': (u) => {
    const tentacles = [60, 72, 84, 96, 108, 120, 132, 144]
      .map((x, i) => {
        const len = 40 + ((i * 37) % 30);
        const s = i % 2 ? 1 : -1;
        return `<path d="M${x} 116 q${s * 8} ${len / 3} 0 ${f((len * 2) / 3)} q${-s * 8} ${len / 3} 0 ${f((len * 2) / 3)}" stroke="${i % 3 ? '#3949ab' : '#7e57c2'}" stroke-width="4" fill="none" stroke-linecap="round"/>
          <circle cx="${x}" cy="${f(116 + (len * 2) / 3)}" r="3.5" fill="#5c6bc0"/>`;
      })
      .join('');
    const crest = Array.from({ length: 6 }, (_, i) => `Q${62 + i * 18} ${i % 2 ? 22 : 34} ${70 + i * 18} ${i % 2 ? 36 : 30}`).join(' ');
    return `
    <defs><linearGradient id="g${u}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b9b2ff"/><stop offset="1" stop-color="#6d8bff"/></linearGradient></defs>
    ${tentacles}
    <path d="M48 70 C50 50 52 40 52 36 ${crest} C166 48 162 60 158 70 C130 78 76 78 48 70 Z" fill="#ff8ad8" stroke="#e05cbc" stroke-width="3" stroke-linejoin="round"/>
    <path d="M32 100 C26 72 58 56 100 60 C146 64 182 74 180 102 C178 118 150 122 110 120 C70 120 36 118 32 100 Z" fill="url(#g${u})" opacity=".95"/>
    <ellipse cx="66" cy="78" rx="16" ry="7" fill="#fff" opacity=".45" transform="rotate(-15 66 78)"/>
    <path d="M14 116 Q34 106 54 116 M146 116 Q166 106 186 116" stroke="#4fc3f7" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${eye(90, 94, 7)}${eye(122, 94, 7)}${smile(106, 106, 7)}${cheek(78, 108)}${cheek(134, 108)}`;
  },

  'christmas-tree-worm': () => {
    const tree = (cx: number, c: string, edge: string) =>
      [0, 1, 2, 3, 4, 5]
        .map((i) => {
          const y = 132 - i * 18;
          const w = 34 - i * 5;
          return `<path d="M${cx - w} ${y} Q${cx} ${y - 30} ${cx + w} ${y} Q${cx + w * 0.5} ${y + 8} ${cx} ${y + 4} Q${cx - w * 0.5} ${y + 8} ${cx - w} ${y} Z" fill="${c}" stroke="${edge}" stroke-width="2.5" stroke-linejoin="round"/>`;
        })
        .join('') + `<circle cx="${cx}" cy="28" r="5" fill="${edge}"/>`;
    return `
    ${tree(62, '#ef5350', '#ffcdd2')}${tree(138, '#ef5350', '#ffcdd2')}
    <path d="M8 190 C8 150 40 140 70 146 C90 134 112 134 130 146 C160 140 192 150 192 190 Z" fill="#c27f9a"/>
    ${[[30, 172], [54, 162], [150, 164], [174, 176], [40, 184], [160, 184]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#e0a8bd"/>`).join('')}
    <ellipse cx="100" cy="164" rx="38" ry="22" fill="#fff3e0"/>
    ${eye(88, 160, 7)}${eye(112, 160, 7)}${smile(100, 172, 6)}${cheek(76, 172)}${cheek(124, 172)}`;
  },

  'dumbo-octopus': () => `
    <ellipse cx="44" cy="66" rx="28" ry="16" fill="#ffab91" transform="rotate(-30 44 66)"/>
    <ellipse cx="156" cy="66" rx="28" ry="16" fill="#ffab91" transform="rotate(30 156 66)"/>
    <path d="M54 98 C42 128 26 150 20 166 Q40 156 50 172 Q64 158 76 178 Q90 162 100 180 Q110 162 124 178 Q136 158 150 172 Q160 156 180 166 C174 150 158 128 146 98 Z" fill="#ff7a59"/>
    ${[[50, 172], [76, 178], [100, 180], [124, 178], [150, 172]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#ff7a59"/>`).join('')}
    <path d="M66 120 L56 160 M86 124 L84 166 M114 124 L116 166 M134 120 L144 160" stroke="#f45f3e" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    <path d="M48 104 C44 50 72 26 100 26 C128 26 156 50 152 104 C140 118 60 118 48 104 Z" fill="#ff8a65"/>
    <ellipse cx="76" cy="50" rx="14" ry="8" fill="#fff" opacity=".35" transform="rotate(-30 76 50)"/>
    ${eye(82, 82, 9)}${eye(118, 82, 9)}${smile(100, 98, 7)}${cheek(68, 100)}${cheek(132, 100)}`,

  'sea-snake': () => {
    const body = 'M30 136 C36 80 74 72 86 108 C96 140 126 156 140 116 C148 92 152 76 160 66';
    return `
    <path d="M36 128 C20 140 14 168 26 176 C40 172 46 150 44 132 Z" fill="#8fd0ef" stroke="#1d2733" stroke-width="3"/>
    <path d="M24 150 L42 148 M24 164 L38 162" stroke="#1d2733" stroke-width="6"/>
    <path d="${body}" stroke="#8fd0ef" stroke-width="24" fill="none" stroke-linecap="round"/>
    <path d="${body}" stroke="#1d2733" stroke-width="24" fill="none" stroke-dasharray="12 16" stroke-dashoffset="-6"/>
    <path d="M178 54 L192 48 M192 48 l5 -4 M192 48 l5 3" stroke="#e53935" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="164" cy="60" rx="24" ry="17" fill="#8fd0ef" transform="rotate(-20 164 60)"/>
    <path d="M144 72 C142 58 146 48 152 44" stroke="#1d2733" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${eye(166, 54, 6)}
    <path d="M168 68 Q176 70 182 62" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${cheek(160, 70)}`;
  },
};

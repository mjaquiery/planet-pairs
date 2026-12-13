import { cheek, eye, ring, smile, type Drawing } from '../cartoon-parts';
import type { PictureId } from '../objects';

/** Draw a group and its left–right mirror image about x = 100. */
const mirror = (g: string) => `${g}<g transform="translate(200 0) scale(-1 1)">${g}</g>`;

/** A row of little waves along the bottom of a picture. */
const waves = (y: number, colour = '#4fc3f7') =>
  `<path d="M20 ${y} Q40 ${y - 10} 60 ${y} T100 ${y} T140 ${y} T180 ${y}" stroke="${colour}" stroke-width="6" fill="none" stroke-linecap="round"/>`;

export const SEA_A: Partial<Record<PictureId, Drawing>> = {
  orca: () => `
    <path d="M50 116 C40 104 26 98 14 78 C28 82 38 86 44 92 C40 80 44 70 52 62 C58 82 60 98 62 112 Z" fill="#1f2a33"/>
    <path d="M92 82 C94 58 100 38 106 22 C114 40 124 62 128 80 Z" fill="#1f2a33"/>
    <path d="M44 116 C50 84 90 72 128 74 C160 76 186 96 186 118 C186 140 160 152 120 152 C84 152 52 142 44 116 Z" fill="#263238"/>
    <path d="M186 120 C178 142 150 152 118 150 C96 148 80 142 72 134 C110 140 156 136 186 120 Z" fill="#fff"/>
    <path d="M112 120 C124 116 138 124 134 134 C124 138 112 132 112 120 Z" fill="#cfd8dc" opacity=".55"/>
    <ellipse cx="146" cy="98" rx="17" ry="9" fill="#fff" transform="rotate(-12 146 98)"/>
    <path d="M102 136 Q94 156 80 160 Q100 162 116 140 Z" fill="#1f2a33"/>
    ${eye(150, 99, 6)}
    <path d="M160 126 Q172 132 184 122" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${cheek(160, 116)}`,

  narwhal: () => `
    <path d="M136 92 L192 24 L144 100 Z" fill="#fff3d6" stroke="#d7c49e" stroke-width="2" stroke-linejoin="round"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => {
      const t = 0.12 + i * 0.14;
      const x = 140 + 52 * t;
      const y = 96 - 72 * t;
      const w = 7 * (1 - t);
      return `<path d="M${(x - w).toFixed(1)} ${(y - w * 0.4).toFixed(1)} L${(x + w).toFixed(1)} ${(y + w * 0.9).toFixed(1)}" stroke="#c9b58a" stroke-width="2.5" stroke-linecap="round"/>`;
    }).join('')}
    <path d="M48 122 C38 110 26 104 14 84 C28 88 38 92 42 98 C38 86 42 76 50 68 C56 88 58 104 60 118 Z" fill="#7d93ab"/>
    <path d="M42 122 C46 92 80 82 112 84 C146 86 166 104 166 126 C166 148 140 160 108 160 C76 160 46 148 42 122 Z" fill="#94aac2"/>
    <path d="M60 140 C88 156 136 158 164 136 C156 152 134 160 108 160 C84 160 66 152 60 140 Z" fill="#e3ebf3"/>
    ${[[78, 106, 5], [96, 98, 4], [72, 124, 4], [112, 104, 3], [90, 118, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#7d93ab"/>`).join('')}
    <path d="M104 146 Q96 164 82 168 Q102 170 118 150 Z" fill="#7d93ab"/>
    ${eye(138, 112, 7)}${smile(148, 132, 9)}${cheek(132, 130)}`,

  beluga: () => `
    <path d="M52 124 C42 112 28 106 16 86 C30 90 40 94 46 100 C42 88 46 78 54 70 C60 90 62 106 64 120 Z" fill="#d7e3ee" stroke="#a9bccd" stroke-width="3" stroke-linejoin="round"/>
    <path d="M46 126 C46 98 78 88 104 90 C110 66 132 52 154 56 C178 60 188 82 184 102 L192 112 C190 122 180 126 170 126 C156 148 130 158 100 158 C70 158 46 148 46 126 Z" fill="#f4f8fc" stroke="#a9bccd" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="142" cy="72" rx="16" ry="9" fill="#fff" transform="rotate(-25 142 72)"/>
    <path d="M100 140 Q92 160 78 164 Q98 166 114 144 Z" fill="#d7e3ee" stroke="#a9bccd" stroke-width="3" stroke-linejoin="round"/>
    ${eye(150, 98, 7)}
    <path d="M172 116 Q182 122 190 114" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${cheek(158, 116)}`,

  walrus: () => `
    <path d="M40 170 C30 120 50 76 100 74 C150 76 170 120 160 170 Z" fill="#a1785e"/>
    ${mirror(`<path d="M58 140 C40 150 28 166 30 176 C46 178 62 168 72 154 Z" fill="#8a6450"/>`)}
    <ellipse cx="100" cy="72" rx="48" ry="44" fill="#b08468"/>
    <path d="M88 108 L84 168 L98 110 Z M112 108 L116 168 L102 110 Z" fill="#fffaf0" stroke="#d8cbb0" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="84" cy="98" rx="20" ry="16" fill="#e0b896"/>
    <ellipse cx="116" cy="98" rx="20" ry="16" fill="#e0b896"/>
    ${[[76, 94], [86, 102], [72, 104], [124, 94], [114, 102], [128, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#7a5644"/>`).join('')}
    ${mirror(`<path d="M68 96 L40 88 M68 102 L38 104 M70 108 L42 118" stroke="#7a5644" stroke-width="2.5" stroke-linecap="round"/>`)}
    <ellipse cx="100" cy="84" rx="9" ry="6" fill="#5d4037"/>
    ${eye(82, 60, 7)}${eye(118, 60, 7)}${cheek(68, 76)}${cheek(132, 76)}`,

  'sea-lion': () => `
    <path d="M24 180 C30 160 60 152 100 152 C140 152 170 160 176 180 Z" fill="#b0bec5"/>
    <path d="M66 160 C46 164 32 174 38 180 C58 180 74 172 80 162 Z" fill="#4e342e"/>
    <path d="M64 162 C54 124 72 96 96 82 C100 70 104 60 112 54 L146 62 C142 80 132 90 128 100 C126 124 124 144 116 162 Z" fill="#6d4c41"/>
    <path d="M100 104 C114 110 122 128 118 160 L98 160 C104 138 104 120 100 104 Z" fill="#8d6e63"/>
    <path d="M118 116 C128 132 136 150 142 166 C128 170 114 162 110 152 Z" fill="#4e342e"/>
    <circle cx="124" cy="52" r="26" fill="#6d4c41"/>
    <path d="M138 46 C154 42 174 46 180 56 C176 66 156 68 140 64 Z" fill="#a1887f"/>
    <ellipse cx="178" cy="54" rx="5" ry="4" fill="#222"/>
    <path d="M160 64 l-6 10 M166 64 l0 11 M172 63 l5 9" stroke="#3e2723" stroke-width="2" stroke-linecap="round"/>
    <path d="M104 40 Q98 34 100 28" stroke="#4e342e" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${eye(128, 44, 7)}${cheek(122, 62)}`,

  'sea-otter': () => `
    ${waves(150)}
    <path d="M150 104 C162 86 176 78 186 82 C188 94 176 104 160 110 Z" fill="#6d4c41"/>
    <path d="M146 114 C160 104 178 104 188 112 C184 122 168 126 150 124 Z" fill="#6d4c41"/>
    <path d="M60 104 C70 82 120 80 160 96 C174 102 176 126 160 134 C120 148 72 146 60 130 Z" fill="#8d6e63"/>
    <path d="M78 104 C100 92 136 96 152 108 C150 124 120 136 84 130 Z" fill="#a1887f"/>
    <polygon points="${ring(9, 112, 112, [20, 20], 180).split(' ').slice(0, 5).join(' ')} 112,128" fill="#ffccbc"/>
    <path d="M112 128 L96 110 M112 128 L104 104 M112 128 L112 102 M112 128 L120 104 M112 128 L128 110" stroke="#ff8a65" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="96" cy="120" rx="9" ry="7" fill="#6d4c41"/>
    <ellipse cx="128" cy="120" rx="9" ry="7" fill="#6d4c41"/>
    <circle cx="44" cy="96" r="12" fill="#6d4c41"/>
    <circle cx="58" cy="106" r="32" fill="#8d6e63"/>
    <ellipse cx="54" cy="114" rx="24" ry="18" fill="#efe1d1"/>
    <ellipse cx="54" cy="108" rx="6" ry="4.5" fill="#3e2723"/>
    <path d="M46 112 l-16 -4 M46 116 l-16 2 M62 112 l16 -4 M62 116 l16 2" stroke="#8d6e63" stroke-width="2" stroke-linecap="round"/>
    ${eye(44, 94, 6)}${eye(66, 94, 6)}${smile(54, 118, 6)}`,

  manatee: () => `
    ${waves(176)}
    <path d="M54 120 L34 120" stroke="#7b8794" stroke-width="22" stroke-linecap="round"/>
    <ellipse cx="30" cy="120" rx="20" ry="26" fill="#7b8794"/>
    <path d="M40 124 C40 90 80 76 120 78 C160 80 184 100 184 124 C184 148 160 160 116 160 C74 160 40 152 40 124 Z" fill="#9aa6b2"/>
    <path d="M70 146 C100 160 150 160 176 140 C168 154 146 160 116 160 C94 160 78 154 70 146 Z" fill="#b7c1cb"/>
    <path d="M112 146 Q104 166 90 172 Q112 172 126 150 Z" fill="#7b8794"/>
    <ellipse cx="170" cy="118" rx="20" ry="16" fill="#b7c1cb"/>
    ${[[162, 114], [170, 120], [178, 114], [164, 124], [176, 124]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#5f6b77"/>`).join('')}
    <path d="M184 114 l10 -4 M186 120 l10 0 M184 126 l10 4" stroke="#5f6b77" stroke-width="2" stroke-linecap="round"/>
    ${eye(148, 102, 6)}${smile(172, 132, 6)}${cheek(150, 124)}`,

  squid: () => `
    ${[70, 84, 98, 112, 126].map((x, i) => {
      const d = i < 2 ? -1 : i > 2 ? 1 : 0;
      return `<path d="M${x + 2} 128 q${d * 4} 18 ${d * -2 + (i % 2 ? 4 : -4)} 30" stroke="#ef6f6c" stroke-width="10" fill="none" stroke-linecap="round"/>`;
    }).join('')}
    <path d="M86 130 C74 150 64 164 56 180" stroke="#ef6f6c" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M114 130 C126 150 136 164 144 180" stroke="#ef6f6c" stroke-width="7" fill="none" stroke-linecap="round"/>
    <ellipse cx="54" cy="181" rx="8" ry="6" fill="#ef6f6c"/><ellipse cx="146" cy="181" rx="8" ry="6" fill="#ef6f6c"/>
    <path d="M100 18 C88 34 56 46 52 64 C66 66 74 62 78 58 Z" fill="#e85f5c"/>
    <path d="M100 18 C112 34 144 46 148 64 C134 66 126 62 122 58 Z" fill="#e85f5c"/>
    <path d="M100 18 C124 40 132 80 128 116 C126 132 74 132 72 116 C68 80 76 40 100 18 Z" fill="#f47c79"/>
    ${[[92, 56, 4], [108, 70, 3], [90, 84, 3], [112, 44, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffb3a7"/>`).join('')}
    <ellipse cx="84" cy="102" rx="11" ry="12" fill="#fff"/><ellipse cx="116" cy="102" rx="11" ry="12" fill="#fff"/>
    ${eye(85, 104, 7)}${eye(115, 104, 7)}${smile(100, 118, 6)}${cheek(76, 120)}${cheek(124, 120)}`,

  cuttlefish: () => {
    // A wavy frill all the way round the body.
    const frill = Array.from({ length: 48 }, (_, i) => {
      const t = (i / 48) * 2 * Math.PI;
      const r = i % 2 ? 1 : 1.07;
      return `${(98 + 66 * r * Math.cos(t)).toFixed(1)},${(100 + 44 * r * Math.sin(t)).toFixed(1)}`;
    }).join(' ');
    return `
    ${[88, 96, 104, 112, 120].map((y, i) => `<path d="M156 ${y} q14 ${(i - 2) * 3} 28 ${(i - 2) * 9}" stroke="#a1662f" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}
    <polygon points="${frill}" fill="#b39ddb" stroke="#b39ddb" stroke-width="12" stroke-linejoin="round"/>
    <polygon points="${frill}" fill="none" stroke="#8e6fc9" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="100" cy="100" rx="58" ry="36" fill="#c98a4b"/>
    ${[58, 74, 90].map((x) => `<path d="M${x} 74 Q${x + 8} 100 ${x} 126" stroke="#9c6230" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}
    <circle cx="130" cy="92" r="17" fill="#fff"/>
    <circle cx="130" cy="92" r="12" fill="#ffd54f"/>
    <path d="M119 88 L124 97 L130 91 L136 97 L141 88 L136 92 L130 86 L124 92 Z" fill="#222" stroke="#222" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="136" cy="85" r="2.5" fill="#fff"/>
    ${smile(146, 114, 6)}${cheek(122, 116)}`;
  },

  stingray: () => `
    <path d="M100 150 C104 168 118 178 140 182 C160 186 176 180 186 170" stroke="#8d7766" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M182 166 L192 168 L186 176 Z" fill="#8d7766"/>
    <path d="M100 28 C116 46 150 74 186 96 C152 114 120 138 100 158 C80 138 48 114 14 96 C50 74 84 46 100 28 Z" fill="#c4a484"/>
    <path d="M100 40 C112 56 130 74 148 90 C132 104 114 120 100 136 C86 120 68 104 52 90 C70 74 88 56 100 40 Z" fill="#d6b896"/>
    ${[[60, 98, 4], [140, 98, 4], [78, 116, 3], [122, 116, 3], [100, 132, 3], [70, 82, 3], [130, 82, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a68769"/>`).join('')}
    ${eye(88, 78, 7)}${eye(112, 78, 7)}${smile(100, 96, 8)}${cheek(78, 94)}${cheek(122, 94)}`,

  'manta-ray': () => `
    <path d="M100 136 Q104 164 96 186" stroke="#263f57" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M100 60 C120 62 150 70 194 52 C178 96 150 128 100 140 C50 128 22 96 6 52 C50 70 80 62 100 60 Z" fill="#2d4a66"/>
    <path d="M100 76 C120 78 136 90 140 104 C126 124 112 132 100 134 C88 132 74 124 60 104 C64 90 80 78 100 76 Z" fill="#e8eef4"/>
    <path d="M80 66 C72 56 72 42 80 34 C86 44 90 54 92 64 Z M120 66 C128 56 128 42 120 34 C114 44 110 54 108 64 Z" fill="#2d4a66"/>
    <path d="M86 112 h28 M88 120 h24" stroke="#c3d0dc" stroke-width="3" stroke-linecap="round"/>
    <path d="M44 66 Q70 84 100 84 Q130 84 156 66" stroke="#3f6285" stroke-width="3" fill="none" opacity=".7"/>
    ${eye(78, 78, 6)}${eye(122, 78, 6)}${smile(100, 96, 9)}${cheek(80, 98)}${cheek(120, 98)}`,

  pufferfish: () => `
    <path d="M36 104 L12 80 Q20 104 12 128 Z" fill="#ffca28"/>
    <polygon points="${ring(28, 104, 104, [70, 56])}" fill="#f9a825" stroke="#f9a825" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="104" cy="104" r="58" fill="#ffe066"/>
    <path d="M58 120 C70 154 138 162 158 124 C146 146 76 150 58 120 Z" fill="#fff4c2"/>
    ${[[78, 70], [104, 60], [130, 70], [70, 96], [140, 94]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#e0a800"/>`).join('')}
    <path d="M100 112 C88 104 80 116 90 124 Z" fill="#ffca28"/>
    ${eye(116, 92, 10)}${eye(146, 94, 8)}
    <ellipse cx="160" cy="118" rx="7" ry="6" fill="#ff8a80" stroke="#222" stroke-width="3"/>
    ${cheek(128, 116)}`,

  swordfish: () => `
    <path d="M150 96 L198 90 L150 104 Z" fill="#90a4ae"/>
    <path d="M44 100 C34 82 24 66 12 52 C24 58 34 62 40 66 Z M44 100 C34 118 24 134 12 148 C24 142 34 138 40 134 Z" fill="#283593"/>
    <path d="M78 82 C82 54 92 36 104 26 C104 46 108 66 118 80 Z" fill="#283593"/>
    <path d="M36 100 C56 82 110 74 150 88 C160 92 164 98 162 102 C160 108 156 112 146 114 C110 126 56 120 36 100 Z" fill="#3949ab"/>
    <path d="M56 108 C90 122 130 122 150 112 C120 126 80 126 56 108 Z" fill="#c5cae9"/>
    <path d="M96 114 Q88 134 74 140 Q96 140 110 118 Z" fill="#283593"/>
    ${eye(138, 96, 6)}
    <path d="M144 108 Q152 112 158 106" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${cheek(132, 108)}`,

  hammerhead: () => `
    <path d="M100 150 L80 186 L100 172 L114 190 Z" fill="#6c879c"/>
    <path d="M86 92 C62 102 40 122 30 140 C54 132 72 124 90 116 Z M114 92 C138 102 160 122 170 140 C146 132 128 124 110 116 Z" fill="#6c879c"/>
    <path d="M100 60 C118 70 120 110 112 140 C108 158 104 168 100 172 C96 168 92 158 88 140 C80 110 82 70 100 60 Z" fill="#7f9bb0"/>
    <path d="M100 84 L94 108 L106 108 Z" fill="#5d7689"/>
    <path d="M18 48 C18 38 60 36 100 40 C140 36 182 38 182 48 C182 60 140 64 100 66 C60 64 18 60 18 48 Z" fill="#7f9bb0"/>
    <path d="M22 54 C40 64 160 64 178 54" stroke="#eef4f7" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="30" cy="48" r="10" fill="#fff"/><circle cx="170" cy="48" r="10" fill="#fff"/>
    ${eye(30, 48, 6)}${eye(170, 48, 6)}${smile(100, 50, 10)}${cheek(60, 54)}${cheek(140, 54)}`,

  'whale-shark': () => `
    <path d="M42 108 C32 90 22 72 12 56 C28 66 40 78 48 90 Z M42 112 C34 126 26 138 16 148 C30 144 40 136 50 126 Z" fill="#3d5a7a"/>
    <path d="M88 80 L100 52 L118 78 Z" fill="#3d5a7a"/>
    <path d="M36 110 C60 82 120 72 168 84 C184 88 190 100 190 112 C190 128 176 140 150 142 C100 146 60 136 36 110 Z" fill="#4f7099"/>
    <path d="M70 128 C100 142 150 144 188 120 C182 134 168 142 150 142 C110 146 86 140 70 128 Z" fill="#dfe8f2"/>
    <path d="M110 136 Q100 156 84 160 Q108 160 124 140 Z" fill="#3d5a7a"/>
    ${[[60, 104], [74, 96], [90, 90], [106, 86], [122, 84], [80, 110], [96, 104], [112, 100], [128, 98], [100, 118], [116, 114], [132, 112], [144, 90], [66, 118]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#fff"/>`).join('')}
    <path d="M140 96 v28 M146 94 v30" stroke="#3d5a7a" stroke-width="2.5" stroke-linecap="round"/>
    ${eye(166, 100, 6)}
    <path d="M162 120 Q176 126 190 116" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${cheek(172, 112)}`,

  eel: () => `
    <path d="M20 184 C16 160 40 150 56 160 C70 168 88 170 94 150 C100 128 72 116 78 94 C84 72 112 66 132 70" stroke="#8bb33a" stroke-width="26" fill="none" stroke-linecap="round"/>
    <path d="M20 184 C16 160 40 150 56 160 C70 168 88 170 94 150 C100 128 72 116 78 94 C84 72 112 66 132 70" stroke="#c7e27a" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="0 14"/>
    <path d="M124 54 C140 38 178 42 184 62 C188 76 176 86 162 86 L130 88 Z" fill="#9bc444"/>
    <path d="M150 72 L186 66 C184 80 172 88 156 86 Z" fill="#c62828"/>
    <path d="M150 72 L186 66 C182 72 170 76 156 76 Z" fill="#fff"/>
    ${eye(156, 56, 7)}${cheek(142, 72)}`,

  'sea-urchin': () => `
    ${Array.from({ length: 28 }, (_, i) => {
      const a = (i * 360) / 28;
      const r = i % 2 ? 80 : 70;
      return `<line x1="100" y1="106" x2="${(100 + r * Math.cos((a * Math.PI) / 180)).toFixed(1)}" y2="${(106 + r * Math.sin((a * Math.PI) / 180)).toFixed(1)}" stroke="${i % 2 ? '#7e57c2' : '#9575cd'}" stroke-width="5" stroke-linecap="round"/>`;
    }).join('')}
    <circle cx="100" cy="106" r="50" fill="#673ab7"/>
    <ellipse cx="80" cy="80" rx="14" ry="8" fill="#fff" opacity=".3" transform="rotate(-35 80 80)"/>
    ${eye(84, 102, 8)}${eye(116, 102, 8)}${smile(100, 118, 8)}${cheek(72, 118)}${cheek(128, 118)}`,

  prawn: () => {
    // Body segments round a "C" curling down and back from the head.
    const segs = [0, 1, 2, 3, 4, 5].map((i) => {
      const a = ((-20 + i * 34) * Math.PI) / 180;
      const x = 96 + 40 * Math.cos(a);
      const y = 104 + 40 * Math.sin(a);
      return { x, y, r: 24 - i * 2.4 };
    });
    return `
    <path d="M150 70 C170 50 182 30 190 18 M146 66 C150 44 150 28 148 14" stroke="#e57373" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${[0, 1, 2, 3].map((i) => `<path d="M${118 - i * 12} ${126 + i * 6} l${-4 + i} 18" stroke="#ef8a80" stroke-width="4" stroke-linecap="round"/>`).join('')}
    ${segs.slice().reverse().map((s) => `<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="${s.r.toFixed(1)}" fill="#ff9e95" stroke="#ef7b72" stroke-width="3"/>`).join('')}
    <path d="M64 128 L26 134 L42 146 L40 170 Z" fill="#ff8a80" stroke="#ef7b72" stroke-width="3" stroke-linejoin="round"/>
    <path d="M110 62 C130 50 158 58 160 76 C160 92 144 98 126 92 C110 86 104 72 110 62 Z" fill="#ffb0a8" stroke="#ef7b72" stroke-width="3"/>
    ${eye(140, 70, 7)}${smile(146, 84, 6)}${cheek(128, 84)}`;
  },

  'hermit-crab': () => {
    const legs = `<path d="M70 140 L46 150 M74 150 L52 166" stroke="#e53935" stroke-width="7" stroke-linecap="round"/>`;
    return `
    ${legs}
    <path d="M78 120 L46 116" stroke="#e53935" stroke-width="9" stroke-linecap="round"/>
    <path d="M40 108 L58.8 101.2 A20 20 0 1 1 46.8 89.2 Z" fill="#ef5350" transform="rotate(-150 40 108) translate(-4 -4)"/>
    <path d="M70 108 L62 70 M84 106 L84 66" stroke="#e53935" stroke-width="5" stroke-linecap="round"/>
    <circle cx="62" cy="64" r="10" fill="#fff"/><circle cx="84" cy="60" r="10" fill="#fff"/>
    ${eye(62, 65, 5.5)}${eye(84, 61, 5.5)}
    <ellipse cx="82" cy="128" rx="28" ry="24" fill="#ef5350"/>
    ${smile(78, 130, 7)}${cheek(66, 134)}
    <path d="M90 156 C80 120 100 76 140 70 C176 66 194 98 186 128 C178 156 150 168 120 166 Z" fill="#ffcc80"/>
    <path d="M140 118 C128 118 124 104 134 98 C148 90 164 104 160 120 C156 140 130 146 116 134 C100 120 104 92 124 84 C150 74 180 90 182 118" stroke="#f08a24" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M96 156 C108 162 130 166 150 160" stroke="#f08a24" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  },
};

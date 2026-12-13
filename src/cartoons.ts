import { numberSvg } from './numbers';
import type { ObjectId, PictureId } from './objects';

/**
 * Original cartoon artwork for each object, drawn for this project
 * (MIT licensed with the rest of the code). Each drawing uses a 200×200
 * viewBox; `u` makes gradient/clip ids unique per copy on the page.
 */
type Drawing = (u: string) => string;

const ball = (u: string, inner: string, outer: string) => `
  <radialGradient id="g${u}" cx="38%" cy="34%" r="70%">
    <stop offset="0" stop-color="${inner}"/>
    <stop offset="1" stop-color="${outer}"/>
  </radialGradient>`;

const shine = `<ellipse cx="72" cy="66" rx="20" ry="12" fill="#fff" opacity=".35" transform="rotate(-35 72 66)"/>`;


const eye = (x: number, y: number, r = 7) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#222"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.38}" fill="#fff"/>`;

const smile = (x: number, y: number, w = 9) =>
  `<path d="M${x - w} ${y} Q${x} ${y + w * 0.9} ${x + w} ${y}" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>`;

const cheek = (x: number, y: number) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="4.5" fill="#ff6f91" opacity=".45"/>`;

/** Points of a polygon spaced round a centre, alternating radii (for stars and fans). */
const ring = (n: number, cx: number, cy: number, radii: number[], start = -90) =>
  Array.from({ length: n }, (_, i) => {
    const a = ((start + (360 / n) * i) * Math.PI) / 180;
    const r = radii[i % radii.length];
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

const drawings: Record<PictureId, Drawing> = {
  sun: (u) => `
    <defs>${ball(u, '#fff59a', '#ffb300')}</defs>
    <g class="spin" style="transform-origin:100px 100px">
      ${Array.from({ length: 12 }, (_, i) => {
        const fill = i % 2 ? '#ff9800' : '#ffc107';
        return `<path d="M100 8 L114 40 L86 40 Z" fill="${fill}" stroke="${fill}" stroke-width="6" stroke-linejoin="round" transform="rotate(${i * 30} 100 100)"/>`;
      }).join('')}
    </g>
    <circle cx="100" cy="100" r="56" fill="url(#g${u})"/>
    <circle cx="100" cy="100" r="56" fill="none" stroke="#ff9800" stroke-width="4" opacity=".6"/>
    ${shine}`,

  mercury: (u) => `
    <defs>${ball(u, '#d6ccc2', '#8d7f74')}</defs>
    <circle cx="100" cy="100" r="58" fill="url(#g${u})"/>
    <circle cx="80" cy="118" r="12" fill="#7a6d63" opacity=".55"/>
    <circle cx="124" cy="84" r="9" fill="#7a6d63" opacity=".5"/>
    <circle cx="118" cy="128" r="6" fill="#7a6d63" opacity=".5"/>
    <circle cx="90" cy="80" r="5" fill="#7a6d63" opacity=".45"/>
    <circle cx="140" cy="110" r="5" fill="#7a6d63" opacity=".45"/>
    ${shine}`,

  venus: (u) => `
    <defs>${ball(u, '#fff3c4', '#e0a84f')}
      <clipPath id="c${u}"><circle cx="100" cy="100" r="66"/></clipPath></defs>
    <circle cx="100" cy="100" r="66" fill="url(#g${u})"/>
    <g clip-path="url(#c${u})" fill="none" stroke="#fff6dc" stroke-width="9" stroke-linecap="round" opacity=".7">
      <path d="M30 78 Q70 60 100 80 T170 74"/>
      <path d="M30 112 Q66 96 104 114 T172 108"/>
      <path d="M44 144 Q80 130 112 146 T168 140"/>
    </g>
    ${shine}`,

  earth: (u) => `
    <defs>${ball(u, '#7fd3ff', '#1e6fd9')}
      <clipPath id="c${u}"><circle cx="100" cy="100" r="68"/></clipPath></defs>
    <circle cx="100" cy="100" r="68" fill="url(#g${u})"/>
    <g clip-path="url(#c${u})">
      <path d="M52 64 C66 48 92 52 96 68 C100 82 84 86 88 100 C92 116 74 128 62 116 C50 104 58 92 48 84 C40 76 44 70 52 64 Z" fill="#4caf50"/>
      <path d="M118 96 C130 84 152 90 158 104 C164 120 150 140 134 146 C120 150 116 134 122 124 C126 114 110 106 118 96 Z" fill="#43a047"/>
      <path d="M110 46 C120 40 136 44 138 54 C134 60 120 60 110 56 Z" fill="#66bb6a"/>
      <path d="M40 132 Q70 124 96 140" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none" opacity=".85"/>
      <path d="M112 72 Q136 62 160 74" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".85"/>
      <ellipse cx="100" cy="34" rx="34" ry="8" fill="#fff" opacity=".9"/>
    </g>
    ${shine}`,

  moon: (u) => `
    <defs>${ball(u, '#f4f4f8', '#a9acbd')}</defs>
    <circle cx="100" cy="100" r="62" fill="url(#g${u})"/>
    <circle cx="78" cy="88" r="14" fill="#9a9db0" opacity=".55"/>
    <circle cx="122" cy="118" r="18" fill="#9a9db0" opacity=".5"/>
    <circle cx="126" cy="74" r="8" fill="#9a9db0" opacity=".5"/>
    <circle cx="84" cy="132" r="7" fill="#9a9db0" opacity=".5"/>
    <circle cx="100" cy="104" r="4" fill="#9a9db0" opacity=".5"/>
    ${shine}`,

  mars: (u) => `
    <defs>${ball(u, '#ff9b6b', '#c1440e')}
      <clipPath id="c${u}"><circle cx="100" cy="100" r="62"/></clipPath></defs>
    <circle cx="100" cy="100" r="62" fill="url(#g${u})"/>
    <g clip-path="url(#c${u})">
      <ellipse cx="100" cy="40" rx="30" ry="10" fill="#fff"/>
      <path d="M58 98 C76 88 96 104 116 96 C130 90 146 98 150 108 C136 116 120 108 104 116 C86 124 68 112 58 98 Z" fill="#a8380c" opacity=".7"/>
      <circle cx="80" cy="134" r="9" fill="#a8380c" opacity=".55"/>
      <circle cx="132" cy="70" r="6" fill="#a8380c" opacity=".5"/>
    </g>
    ${shine}`,

  jupiter: (u) => `
    <defs>${ball(u, '#ffe6c7', '#c98a4b')}
      <clipPath id="c${u}"><circle cx="100" cy="100" r="74"/></clipPath></defs>
    <circle cx="100" cy="100" r="74" fill="url(#g${u})"/>
    <g clip-path="url(#c${u})">
      <rect x="20" y="52" width="160" height="12" fill="#d9925a" opacity=".8"/>
      <rect x="20" y="76" width="160" height="16" fill="#f3d2a6"/>
      <rect x="20" y="98" width="160" height="12" fill="#b8703c" opacity=".8"/>
      <rect x="20" y="120" width="160" height="14" fill="#e8b27d"/>
      <rect x="20" y="142" width="160" height="10" fill="#c07a45" opacity=".8"/>
      <ellipse cx="128" cy="126" rx="18" ry="11" fill="#d8482f"/>
      <ellipse cx="128" cy="126" rx="10" ry="5" fill="#ef7a5c"/>
    </g>
    ${shine}`,

  saturn: (u) => `
    <defs>${ball(u, '#fff3c0', '#d4a44a')}</defs>
    <g transform="rotate(-18 100 100)">
      <path d="M18 100 A82 24 0 0 1 182 100" fill="none" stroke="#c9a15b" stroke-width="12"/>
      <path d="M30 100 A70 18 0 0 1 170 100" fill="none" stroke="#efd99a" stroke-width="6"/>
      <circle cx="100" cy="100" r="52" fill="url(#g${u})"/>
      <path d="M52 86 Q100 78 148 86" stroke="#e5be6f" stroke-width="8" fill="none" opacity=".7"/>
      <path d="M50 108 Q100 116 150 108" stroke="#e5be6f" stroke-width="8" fill="none" opacity=".7"/>
      <path d="M18 100 A82 24 0 0 0 182 100" fill="none" stroke="#c9a15b" stroke-width="12"/>
      <path d="M30 100 A70 18 0 0 0 170 100" fill="none" stroke="#efd99a" stroke-width="6"/>
    </g>
    ${shine}`,

  uranus: (u) => `
    <defs>${ball(u, '#d9fffb', '#4fc3c7')}</defs>
    <g transform="rotate(-8 100 100)">
      <path d="M100 16 A14 84 0 0 0 100 184" fill="none" stroke="#a7e6e2" stroke-width="6"/>
      <circle cx="100" cy="100" r="58" fill="url(#g${u})"/>
      <path d="M100 16 A14 84 0 0 1 100 184" fill="none" stroke="#a7e6e2" stroke-width="6"/>
    </g>
    ${shine}`,

  neptune: (u) => `
    <defs>${ball(u, '#8fb4ff', '#2442b8')}
      <clipPath id="c${u}"><circle cx="100" cy="100" r="60"/></clipPath></defs>
    <circle cx="100" cy="100" r="60" fill="url(#g${u})"/>
    <g clip-path="url(#c${u})">
      <path d="M50 80 Q100 70 150 80" stroke="#c7d7ff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".7"/>
      <path d="M60 124 Q100 116 140 126" stroke="#c7d7ff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".6"/>
      <ellipse cx="82" cy="104" rx="14" ry="8" fill="#1a2f86"/>
      <path d="M96 98 Q110 94 120 100" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
    </g>
    ${shine}`,
  // ---------- sea ----------

  whale: () => `
    <path d="M118 66 Q114 44 102 36 M118 66 Q122 42 136 34" stroke="#7cc4ff" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="98" cy="30" r="5" fill="#7cc4ff"/><circle cx="140" cy="28" r="5" fill="#7cc4ff"/>
    <path d="M56 118 C44 108 30 100 20 80 C34 84 42 88 46 94 C42 82 46 72 54 64 C60 84 62 100 64 114 Z" fill="#3b7dd0"/>
    <path d="M48 118 C48 84 80 70 116 70 C152 70 178 92 178 120 C178 146 150 158 112 158 C78 158 52 146 48 118 Z" fill="#4a90e2"/>
    <path d="M70 136 C96 152 146 152 174 132 C164 150 140 158 112 158 C88 158 74 150 70 136 Z" fill="#cfe3fb"/>
    <path d="M100 138 Q92 154 78 158 Q96 160 112 146 Z" fill="#3b7dd0"/>
    ${eye(142, 108)}${smile(158, 124, 10)}${cheek(150, 128)}`,

  octopus: () => `
    ${Array.from({ length: 6 }, (_, i) => {
      const x = 58 + i * 16.8;
      const d = i < 3 ? -1 : 1;
      return `<path d="M${x} 108 q${d * -8} 30 ${d * 6} 46 q${d * 8} 10 ${d * -2} 16" stroke="#ec5f8c" stroke-width="14" fill="none" stroke-linecap="round"/>`;
    }).join('')}
    <path d="M50 112 C46 50 154 50 150 112 C140 124 60 124 50 112 Z" fill="#f06292"/>
    <circle cx="78" cy="64" r="7" fill="#f8a5c2"/><circle cx="124" cy="58" r="5" fill="#f8a5c2"/><circle cx="132" cy="80" r="4" fill="#f8a5c2"/>
    ${eye(84, 90, 8)}${eye(116, 90, 8)}${smile(100, 104, 8)}${cheek(70, 104)}${cheek(130, 104)}`,

  shark: () => `
    <path d="M44 110 L14 72 L24 110 L12 146 Z" fill="#6c879c"/>
    <path d="M94 84 L112 44 L132 82 Z" fill="#6c879c"/>
    <path d="M32 110 C62 80 132 72 178 104 C182 108 182 112 178 114 C132 136 62 138 32 110 Z" fill="#7f9bb0"/>
    <path d="M72 120 C112 132 152 128 178 114 C134 138 96 138 72 120 Z" fill="#eef4f7"/>
    <path d="M110 124 L96 152 L130 126 Z" fill="#6c879c"/>
    <path d="M126 100 v14 M134 98 v16 M142 98 v14" stroke="#5d7689" stroke-width="3" stroke-linecap="round"/>
    ${eye(156, 100, 6)}
    <path d="M150 116 Q162 122 174 114" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>`,

  turtle: () => `
    <path d="M40 120 L24 116 L40 110 Z" fill="#8bc34a"/>
    <ellipse cx="66" cy="136" rx="16" ry="11" fill="#9ccc65"/><ellipse cx="134" cy="136" rx="16" ry="11" fill="#9ccc65"/>
    <path d="M150 112 C156 100 160 96 166 94" stroke="#9ccc65" stroke-width="18" stroke-linecap="round"/>
    <circle cx="170" cy="92" r="20" fill="#9ccc65"/>
    <path d="M44 122 C44 66 156 66 156 122 Z" fill="#5f9e45"/>
    <path d="M80 94 L100 82 L120 94 L118 114 L82 114 Z" fill="#8bc34a"/>
    <path d="M58 112 C58 98 66 90 74 86 L78 112 Z M142 112 C142 98 134 90 126 86 L122 112 Z" fill="#8bc34a"/>
    <rect x="38" y="114" width="124" height="14" rx="7" fill="#4e8a3a"/>
    ${eye(176, 86, 5)}${smile(176, 100, 6)}`,

  jellyfish: (u) => `
    <defs><linearGradient id="g${u}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#d7bfff"/><stop offset="1" stop-color="#9c6ade"/></linearGradient></defs>
    ${[62, 81, 100, 119, 138]
      .map((x, i) => `<path d="M${x} 104 q${i % 2 ? 9 : -9} 14 0 28 q${i % 2 ? -9 : 9} 14 0 28 q${i % 2 ? 9 : -9} 10 0 20" stroke="#b388ff" stroke-width="6" fill="none" stroke-linecap="round"/>`)
      .join('')}
    <path d="M44 104 C44 46 156 46 156 104 Q142 114 128 104 Q114 114 100 104 Q86 114 72 104 Q58 114 44 104 Z" fill="url(#g${u})"/>
    <ellipse cx="76" cy="66" rx="12" ry="7" fill="#fff" opacity=".45" transform="rotate(-30 76 66)"/>
    ${eye(84, 84, 7)}${eye(116, 84, 7)}${smile(100, 94, 7)}${cheek(72, 96)}${cheek(128, 96)}`,

  crab: () => {
    const claw = `<path d="M60 112 L44 98" stroke="#f4511e" stroke-width="10" stroke-linecap="round"/>
      <path d="M36 92 L54.8 85.2 A20 20 0 1 1 42.8 73.2 Z" fill="#ff7043" transform="rotate(10 36 92)"/>`;
    const legs = `<path d="M58 124 L30 132 M60 134 L34 148 M66 142 L44 162" stroke="#f4511e" stroke-width="7" stroke-linecap="round"/>`;
    const mirror = (g: string) => `${g}<g transform="translate(200 0) scale(-1 1)">${g}</g>`;
    return `
    ${mirror(claw)}${mirror(legs)}
    <path d="M86 98 L80 66 M114 98 L120 66" stroke="#f4511e" stroke-width="6" stroke-linecap="round"/>
    <circle cx="80" cy="62" r="11" fill="#fff"/><circle cx="120" cy="62" r="11" fill="#fff"/>
    ${eye(80, 63, 6)}${eye(120, 63, 6)}
    <ellipse cx="100" cy="122" rx="50" ry="34" fill="#ff7043"/>
    <ellipse cx="86" cy="108" rx="14" ry="7" fill="#ffab91" opacity=".7"/>
    ${smile(100, 126, 10)}${cheek(76, 128)}${cheek(124, 128)}`;
  },

  starfish: () => `
    <polygon points="${ring(10, 100, 106, [78, 34])}" fill="#ffb74d" stroke="#ffb74d" stroke-width="16" stroke-linejoin="round"/>
    <polygon points="${ring(10, 100, 106, [78, 34])}" fill="none" stroke="#fb8c00" stroke-width="3" stroke-linejoin="round" opacity=".5"/>
    ${[[100, 52], [150, 92], [132, 148], [68, 148], [50, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff3e0"/>`).join('')}
    ${eye(88, 100, 6)}${eye(112, 100, 6)}${smile(100, 114, 8)}${cheek(80, 116)}${cheek(120, 116)}`,

  seahorse: () => `<g transform="translate(-20 -24) scale(1.2)">
    <path d="M96 138 C90 166 112 182 128 170 C140 160 130 144 116 150" stroke="#ffa726" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="M78 96 C60 88 58 112 74 116 Z" fill="#ffcc80"/>
    <ellipse cx="102" cy="106" rx="26" ry="38" fill="#ffa726" transform="rotate(-10 102 106)"/>
    <path d="M110 80 C124 92 128 116 116 136" stroke="#ffe0b2" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M114 96 h10 M116 108 h10 M114 120 h10" stroke="#ffa726" stroke-width="3" stroke-linecap="round"/>
    <path d="M94 42 L98 26 L106 38 L112 24 L116 40 Z" fill="#fb8c00"/>
    <rect x="118" y="52" width="40" height="14" rx="7" fill="#ffa726"/>
    <circle cx="108" cy="60" r="24" fill="#ffa726"/>
    ${eye(112, 54, 6)}${cheek(118, 68)}</g>`,

  dolphin: () => `
    <path d="M30 168 Q50 158 70 168 T110 168 T150 168 T190 168" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M44 100 C30 92 18 80 14 66 C26 72 36 74 42 72 C38 60 40 52 46 46 C52 60 56 76 58 92 Z" fill="#3d84c6"/>
    <path d="M92 70 C96 50 108 38 122 34 C116 48 116 60 120 72 Z" fill="#3d84c6"/>
    <path d="M44 100 C56 72 96 62 132 70 C154 74 168 86 172 98 L192 104 C190 112 180 114 170 112 C156 130 120 140 88 134 C64 128 48 116 44 100 Z" fill="#4f9be0"/>
    <path d="M64 118 C92 132 140 132 170 112 C156 130 120 140 88 134 C76 131 68 126 64 118 Z" fill="#d9ebfb"/>
    <path d="M102 128 Q94 146 80 152 Q100 152 116 132 Z" fill="#3d84c6"/>
    ${eye(150, 94, 6)}
    <path d="M172 106 Q182 110 190 106" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${cheek(158, 108)}`,

  clownfish: () => `
    <path d="M52 100 L18 70 Q26 100 18 130 Z" fill="#ff8a1e" stroke="#222" stroke-width="3" stroke-linejoin="round"/>
    <path d="M86 62 Q110 36 134 66 Z M90 138 Q112 160 128 136 Z" fill="#ff8a1e" stroke="#222" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="108" cy="100" rx="64" ry="42" fill="#ff8a1e"/>
    <path d="M68 66 C60 86 60 114 68 134 L84 140 C76 116 76 84 84 60 Z" fill="#fff" stroke="#222" stroke-width="3"/>
    <path d="M114 58 C104 82 104 118 114 142 L130 140 C120 116 120 84 130 60 Z" fill="#fff" stroke="#222" stroke-width="3"/>
    <ellipse cx="108" cy="100" rx="64" ry="42" fill="none" stroke="#222" stroke-width="3"/>
    ${eye(148, 90, 8)}${smile(150, 110, 8)}${cheek(140, 112)}`,

  seal: () => `
    <path d="M24 170 Q44 160 64 170 T104 170 T144 170 T184 170" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M40 150 L14 134 L22 160 Z" fill="#78909c"/>
    <path d="M36 156 C40 120 80 104 112 96 C126 70 126 50 132 44 C150 38 172 52 168 74 C164 98 150 140 128 156 C100 162 60 164 36 156 Z" fill="#90a4ae"/>
    <path d="M100 150 C96 132 106 124 116 128 C116 140 112 150 100 150 Z" fill="#78909c"/>
    <ellipse cx="158" cy="76" rx="14" ry="10" fill="#cfd8dc"/>
    <ellipse cx="166" cy="70" rx="5" ry="4" fill="#222"/>
    <path d="M150 78 l-20 -4 M150 82 l-20 2 M172 80 l14 -4 M172 84 l14 2" stroke="#546e7a" stroke-width="2" stroke-linecap="round"/>
    ${eye(140, 58, 7)}${eye(160, 54, 6)}${cheek(140, 78)}
    <circle cx="166" cy="30" r="14" fill="#e53935"/><path d="M156 22 Q166 30 176 22" stroke="#fff" stroke-width="3" fill="none"/>`,

  lobster: () => {
    const claw = `<path d="M74 100 L52 70" stroke="#d84315" stroke-width="9" stroke-linecap="round"/>
      <path d="M52 72 C30 70 22 46 34 30 C40 44 48 50 58 50 C54 40 56 32 62 26 C72 40 70 62 52 72 Z" fill="#f4511e"/>`;
    const legs = `<path d="M80 116 L56 122 M80 128 L56 138 M82 140 L60 154" stroke="#d84315" stroke-width="5" stroke-linecap="round"/>`;
    const mirror = (g: string) => `${g}<g transform="translate(200 0) scale(-1 1)">${g}</g>`;
    return `
    ${mirror(claw)}${mirror(legs)}
    <path d="M90 78 Q70 40 40 22 M110 78 Q130 40 160 22" stroke="#d84315" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M84 160 L66 186 L100 178 L134 186 L116 160 Z" fill="#f4511e"/>
    <ellipse cx="100" cy="152" rx="18" ry="14" fill="#ff7043"/>
    <ellipse cx="100" cy="132" rx="22" ry="14" fill="#ff7043"/>
    <ellipse cx="100" cy="104" rx="28" ry="32" fill="#ff7043"/>
    <path d="M80 132 h40 M82 150 h36" stroke="#d84315" stroke-width="3" stroke-linecap="round"/>
    ${eye(90, 92, 6)}${eye(110, 92, 6)}${smile(100, 108, 7)}${cheek(82, 112)}${cheek(118, 112)}`;
  },

  // ---------- birds ----------

  owl: () => `
    <path d="M58 64 L60 30 L84 54 Z M142 64 L140 30 L116 54 Z" fill="#6d4c41"/>
    <ellipse cx="100" cy="112" rx="56" ry="64" fill="#8d6e63"/>
    <ellipse cx="54" cy="122" rx="14" ry="34" fill="#6d4c41" transform="rotate(10 54 122)"/>
    <ellipse cx="146" cy="122" rx="14" ry="34" fill="#6d4c41" transform="rotate(-10 146 122)"/>
    <ellipse cx="100" cy="136" rx="34" ry="36" fill="#d7ccc8"/>
    <path d="M84 128 l6 6 l6 -6 M104 128 l6 6 l6 -6 M94 144 l6 6 l6 -6 M84 158 l6 6 l6 -6 M104 158 l6 6 l6 -6" stroke="#a1887f" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="78" cy="90" r="22" fill="#fff" stroke="#ffb74d" stroke-width="5"/>
    <circle cx="122" cy="90" r="22" fill="#fff" stroke="#ffb74d" stroke-width="5"/>
    ${eye(80, 92, 11)}${eye(120, 92, 11)}
    <path d="M92 108 L108 108 L100 124 Z" fill="#ffa000"/>
    <path d="M80 174 v8 M88 174 v8 M112 174 v8 M120 174 v8" stroke="#ffa000" stroke-width="5" stroke-linecap="round"/>`,

  penguin: () => `
    <ellipse cx="82" cy="178" rx="16" ry="7" fill="#ff9800"/><ellipse cx="118" cy="178" rx="16" ry="7" fill="#ff9800"/>
    <ellipse cx="48" cy="118" rx="12" ry="36" fill="#263238" transform="rotate(20 48 118)"/>
    <ellipse cx="152" cy="118" rx="12" ry="36" fill="#263238" transform="rotate(-20 152 118)"/>
    <ellipse cx="100" cy="110" rx="52" ry="68" fill="#37474f"/>
    <ellipse cx="100" cy="130" rx="36" ry="46" fill="#fff"/>
    <circle cx="86" cy="80" r="18" fill="#fff"/><circle cx="114" cy="80" r="18" fill="#fff"/>
    ${eye(88, 78, 6)}${eye(112, 78, 6)}
    <path d="M90 92 L110 92 L100 106 Z" fill="#ff9800"/>
    ${cheek(76, 96)}${cheek(124, 96)}`,

  flamingo: () => `
    <path d="M94 118 L94 184 M106 118 L118 150 L96 154" stroke="#f48fb1" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M118 92 C142 80 140 60 124 54 C108 48 110 30 126 28" stroke="#f06292" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M52 92 C52 70 90 66 118 80 C134 90 130 116 104 120 C78 124 52 114 52 92 Z" fill="#f06292"/>
    <path d="M64 96 C78 84 102 86 114 98 C100 110 78 110 64 96 Z" fill="#ec407a"/>
    <path d="M52 92 L36 84 L44 100 Z" fill="#ec407a"/>
    <circle cx="130" cy="32" r="14" fill="#f06292"/>
    <path d="M136 24 L160 34 L154 50 C150 44 146 40 136 40 Z" fill="#fff"/>
    <path d="M154 38 L160 34 L154 50 Z" fill="#222"/>
    ${eye(132, 28, 4)}`,

  parrot: () => `
    <path d="M30 168 L170 160" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>
    <path d="M92 150 L82 196 L100 196 L108 150 Z" fill="#1e88e5"/>
    <path d="M100 30 C136 30 140 70 134 104 C130 136 120 160 100 160 C74 160 64 132 66 100 C68 64 74 30 100 30 Z" fill="#e53935"/>
    <path d="M70 92 C64 120 76 152 98 150 C96 124 88 102 70 92 Z" fill="#1e88e5"/>
    <path d="M70 92 C74 104 84 112 92 118 C86 104 80 96 70 92 Z" fill="#fdd835"/>
    <circle cx="112" cy="64" r="15" fill="#fff"/>
    ${eye(114, 64, 6)}
    <path d="M126 64 C148 62 156 86 140 102 C138 90 130 82 122 84 Z" fill="#fff3e0"/>
    <path d="M124 84 C132 82 138 90 140 102 C130 100 124 94 124 84 Z" fill="#424242"/>
    <path d="M88 160 v8 M110 160 v8" stroke="#757575" stroke-width="6" stroke-linecap="round"/>`,

  duck: () => `
    <path d="M30 172 Q50 162 70 172 T110 172 T150 172 T190 172" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M44 126 L24 110 L40 136 Z" fill="#fbc02d"/>
    <ellipse cx="96" cy="134" rx="58" ry="36" fill="#ffd54f"/>
    <path d="M70 126 C84 140 110 144 124 132" stroke="#fbc02d" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="124" cy="80" r="32" fill="#ffd54f"/>
    <ellipse cx="160" cy="88" rx="20" ry="8" fill="#ff9800"/>
    <path d="M142 90 Q160 94 178 88" stroke="#e65100" stroke-width="3" fill="none"/>
    ${eye(132, 72, 6)}${cheek(130, 92)}`,

  swan: () => `
    <path d="M24 170 Q44 160 64 170 T104 170 T144 170 T184 170" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M128 120 C152 102 150 72 132 62 C116 54 120 34 138 34" stroke="#cfd8dc" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="M36 128 C36 98 90 94 120 110 C132 116 150 118 162 108 C166 140 132 158 98 158 C64 158 36 150 36 128 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M128 120 C152 102 150 72 132 62 C116 54 120 34 138 34" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="M60 124 C80 112 108 116 126 130 C104 134 80 134 60 124 Z" fill="#eceff1"/>
    <circle cx="140" cy="36" r="13" fill="#fff"/>
    <path d="M146 30 L168 40 L146 46 Z" fill="#ff7043"/>
    <path d="M144 30 L150 30 L150 44 L144 44 Z" fill="#222"/>
    ${eye(138, 32, 4)}`,

  toucan: () => `
    <path d="M30 168 L170 164" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>
    <path d="M70 150 L62 192 L86 192 L90 150 Z" fill="#263238"/>
    <ellipse cx="82" cy="110" rx="38" ry="56" fill="#263238"/>
    <ellipse cx="96" cy="88" rx="20" ry="22" fill="#fff59d"/>
    <path d="M70 152 C80 160 94 158 100 150" stroke="#e53935" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="86" cy="64" r="11" fill="#64b5f6"/>
    ${eye(86, 64, 5)}
    <path d="M100 56 C138 48 178 58 186 72 C172 90 132 90 102 82 Z" fill="#ff9800"/>
    <path d="M100 56 C138 48 178 58 186 72 C160 64 128 62 102 66 Z" fill="#fdd835"/>
    <path d="M176 64 C182 66 185 69 186 72 C182 77 178 80 172 82 Z" fill="#e53935"/>
    <path d="M78 164 v8 M94 164 v8" stroke="#64b5f6" stroke-width="6" stroke-linecap="round"/>`,

  peacock: () => {
    const fan = Array.from({ length: 9 }, (_, i) => {
      const a = -80 + i * 20;
      return `<g transform="rotate(${a} 100 132)">
        <ellipse cx="100" cy="74" rx="16" ry="38" fill="#43a047"/>
        <circle cx="100" cy="56" r="10" fill="#fdd835"/><circle cx="100" cy="56" r="6.5" fill="#00acc1"/><circle cx="100" cy="56" r="3.5" fill="#1a237e"/>
      </g>`;
    }).join('');
    return `
    ${fan}
    <path d="M92 160 v20 M108 160 v20" stroke="#8d6e63" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="100" cy="132" rx="20" ry="32" fill="#1565c0"/>
    <path d="M100 76 v-14 M92 78 l-6 -12 M108 78 l6 -12" stroke="#1565c0" stroke-width="3" stroke-linecap="round"/>
    <circle cx="100" cy="60" r="4" fill="#1e88e5"/><circle cx="85" cy="65" r="4" fill="#1e88e5"/><circle cx="115" cy="65" r="4" fill="#1e88e5"/>
    <circle cx="100" cy="94" r="16" fill="#1e88e5"/>
    ${eye(94, 92, 4)}${eye(106, 92, 4)}
    <path d="M96 100 L104 100 L100 108 Z" fill="#ffb300"/>`;
  },

  puffin: () => `
    <ellipse cx="84" cy="180" rx="16" ry="6" fill="#ff7043"/><ellipse cx="118" cy="180" rx="16" ry="6" fill="#ff7043"/>
    <ellipse cx="100" cy="122" rx="48" ry="58" fill="#263238"/>
    <ellipse cx="100" cy="136" rx="32" ry="40" fill="#fff"/>
    <ellipse cx="56" cy="126" rx="12" ry="32" fill="#1c262b" transform="rotate(16 56 126)"/>
    <circle cx="100" cy="64" r="38" fill="#263238"/>
    <ellipse cx="96" cy="70" rx="26" ry="22" fill="#eceff1"/>
    <path d="M110 58 C134 52 150 66 146 84 C138 92 120 92 110 86 Z" fill="#ff7043"/>
    <path d="M112 62 C126 60 132 66 132 74 C126 70 118 70 112 72 Z" fill="#ffca28"/>
    <path d="M110 58 L110 86" stroke="#37474f" stroke-width="5"/>
    ${eye(92, 64, 6)}${cheek(86, 80)}`,

  eagle: () => `
    <path d="M30 172 L170 166" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>
    <path d="M82 150 L70 190 L130 190 L118 150 Z" fill="#5d4037"/>
    <path d="M60 96 C40 120 44 150 70 162 C72 130 70 112 60 96 Z M140 96 C160 120 156 150 130 162 C128 130 130 112 140 96 Z" fill="#4e342e"/>
    <ellipse cx="100" cy="122" rx="42" ry="48" fill="#6d4c41"/>
    <path d="M90 160 v12 M100 160 v12 M110 160 v12" stroke="#fbc02d" stroke-width="5" stroke-linecap="round"/>
    <path d="M60 70 C60 36 140 36 140 70 C140 92 124 104 100 104 C76 104 60 92 60 70 Z" fill="#fff"/>
    <path d="M60 92 C70 104 130 104 140 92 C136 108 120 114 100 114 C80 114 64 108 60 92 Z" fill="#fff"/>
    <path d="M112 66 C134 62 152 72 150 90 C146 98 138 100 134 92 C130 84 122 82 112 84 Z" fill="#fbc02d"/>
    <path d="M86 58 L112 62" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/>
    ${eye(98, 68, 6)}`,

  robin: () => `
    <path d="M30 170 L170 162" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>
    <path d="M90 150 v14 M110 150 v14" stroke="#6d4c41" stroke-width="4" stroke-linecap="round"/>
    <path d="M44 108 L16 96 L26 124 Z" fill="#795548"/>
    <circle cx="100" cy="106" r="54" fill="#8d6e63"/>
    <path d="M58 76 C70 66 110 64 132 84 C148 100 146 136 122 152 C94 160 66 150 58 120 C54 104 54 88 58 76 Z" fill="#ef6c3a"/>
    <ellipse cx="100" cy="142" rx="30" ry="14" fill="#f5f5f5"/>
    <path d="M60 110 C66 136 86 150 104 152 C84 156 64 146 58 124 Z" fill="#795548"/>
    ${eye(116, 92, 7)}
    <path d="M146 96 L164 102 L146 108 Z" fill="#4e342e"/>
    ${cheek(128, 112)}`,

  chicken: () => `
    <path d="M86 160 v18 m-8 4 l8 -4 l8 4 M114 160 v18 m-8 4 l8 -4 l8 4" stroke="#ff9800" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M52 106 C34 92 30 70 40 56 C46 72 52 78 62 82 Z" fill="#f5f5f5" stroke="#e0e0e0" stroke-width="3"/>
    <ellipse cx="100" cy="122" rx="56" ry="44" fill="#fff" stroke="#e0e0e0" stroke-width="3"/>
    <path d="M70 118 C84 104 108 108 116 124 C100 140 80 136 70 118 Z" fill="#eeeeee"/>
    <circle cx="132" cy="70" r="28" fill="#fff" stroke="#e0e0e0" stroke-width="3"/>
    <path d="M118 46 C116 32 126 30 130 40 C130 28 142 28 142 40 C146 32 156 36 150 50 Z" fill="#e53935"/>
    <path d="M156 70 L174 78 L156 86 Z" fill="#ffa000"/>
    <path d="M154 86 C160 96 150 104 146 94 Z" fill="#e53935"/>
    ${eye(140, 64, 6)}${cheek(138, 84)}`,
};

let counter = 0;

export function cartoonSvg(id: ObjectId): string {
  if (!(id in drawings)) return numberSvg(id);
  const u = `${id}${counter++}`;
  return `<svg class="cartoon" viewBox="0 0 200 200" aria-hidden="true">${drawings[id as PictureId](u)}</svg>`;
}

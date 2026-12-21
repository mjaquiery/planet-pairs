import { cheek, eye, smile, type Drawing } from '../cartoon-parts';
import type { PictureId } from '../objects';

/** A solar panel with a grid of cells. */
const panel = (x: number, y: number, w: number, h: number, fill: string, line: string, cols = 2, rows = 4) => {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${fill}" stroke="${line}" stroke-width="2"/>`;
  for (let i = 1; i < cols; i++) s += `<line x1="${x + (w * i) / cols}" y1="${y}" x2="${x + (w * i) / cols}" y2="${y + h}" stroke="${line}" stroke-width="1.5"/>`;
  for (let j = 1; j < rows; j++) s += `<line x1="${x}" y1="${y + (h * j) / rows}" x2="${x + w}" y2="${y + (h * j) / rows}" stroke="${line}" stroke-width="1.5"/>`;
  return s;
};

/** Silver metal gradient running across a shape. */
const metal = (id: string, a = '#ffffff', b = '#9aa3b2', vertical = false) => `
  <linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">
    <stop offset="0" stop-color="${b}"/><stop offset=".45" stop-color="${a}"/><stop offset="1" stop-color="${b}"/>
  </linearGradient>`;

/** Hexagon (pointy top) points. */
const hex = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = ((60 * i - 90) * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

/** A six-wheeled rover in three-quarter view; `body` is the deck colour, `wheel` the tyre colour. */
const rover = (ox: number, oy: number, s: number, body: string, trim: string, wheel: string) => `
  <g transform="translate(${ox} ${oy}) scale(${s})">
    <!-- far-side wheels -->
    <g fill="${wheel}" opacity=".55">
      <circle cx="44" cy="146" r="15"/><circle cx="92" cy="146" r="15"/><circle cx="142" cy="146" r="15"/>
    </g>
    <!-- RTG power unit at the back -->
    <path d="M16 96 L34 84 L44 104 L26 116 Z" fill="#6b6f78"/>
    <path d="M18 98 L32 89 M22 105 L37 95 M26 112 L41 102" stroke="#9aa0ab" stroke-width="2"/>
    <!-- deck -->
    <path d="M26 94 L168 94 L172 128 L30 128 Z" fill="${body}" stroke="${trim}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="40" y="84" width="56" height="14" rx="3" fill="${trim}"/>
    <rect x="104" y="86" width="26" height="10" rx="2" fill="#c9cfd8"/>
    <!-- mast with camera head -->
    <rect x="146" y="44" width="7" height="56" fill="#dfe3ea" stroke="#7a808c" stroke-width="2"/>
    <rect x="132" y="26" width="38" height="22" rx="5" fill="#eef1f6" stroke="#7a808c" stroke-width="3"/>
    <circle cx="144" cy="37" r="5" fill="#2b3550"/><circle cx="158" cy="37" r="5" fill="#2b3550"/>
    <circle cx="145.5" cy="35.5" r="1.8" fill="#fff"/><circle cx="159.5" cy="35.5" r="1.8" fill="#fff"/>
    <!-- arm -->
    <path d="M168 112 L184 104 L186 124" stroke="#7a808c" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- rocker-bogie legs -->
    <path d="M52 128 L36 152 M52 128 L84 152 M126 128 L102 152 M126 128 L150 152" stroke="#5c6270" stroke-width="5" stroke-linecap="round"/>
    <!-- near wheels -->
    <g>
      ${[36, 86, 136]
        .map(
          (x) =>
            `<circle cx="${x + 0}" cy="154" r="19" fill="${wheel}"/><circle cx="${x}" cy="154" r="8" fill="#c3c8d0"/><circle cx="${x}" cy="154" r="19" fill="none" stroke="#2a2d33" stroke-width="2" stroke-dasharray="4 3"/>`,
        )
        .join('')}
    </g>
  </g>`;

export const SPACE_C: Partial<Record<PictureId, Drawing>> = {
  iss: (u) => `
    <defs>${metal(`m${u}`, '#ffffff', '#a9b0bc', true)}</defs>
    <!-- truss -->
    <rect x="16" y="94" width="168" height="12" fill="#c8ccd4" stroke="#6f7582" stroke-width="2"/>
    <path d="M16 94 ${Array.from({ length: 14 }, (_, i) => `L${22 + i * 12} 106 L${28 + i * 12} 94`).join(' ')}" stroke="#8a909c" stroke-width="1.5" fill="none"/>
    <!-- solar wings: four pairs, gold -->
    ${[20, 44, 136, 160]
      .map(
        (x) => `
      <rect x="${x + 8}" y="40" width="4" height="120" fill="#6f7582"/>
      ${panel(x, 30, 20, 60, '#f2b632', '#a86d12', 2, 5)}
      ${panel(x, 110, 20, 60, '#f2b632', '#a86d12', 2, 5)}`,
      )
      .join('')}
    <!-- white radiators -->
    <rect x="76" y="106" width="10" height="34" fill="#f4f6fa" stroke="#8a909c" stroke-width="1.5"/>
    <rect x="114" y="106" width="10" height="34" fill="#f4f6fa" stroke="#8a909c" stroke-width="1.5"/>
    <!-- modules -->
    <rect x="92" y="48" width="16" height="110" rx="6" fill="url(#m${u})" stroke="#6f7582" stroke-width="2"/>
    <rect x="70" y="120" width="60" height="16" rx="7" fill="url(#m${u})" stroke="#6f7582" stroke-width="2"/>
    <rect x="88" y="150" width="24" height="18" rx="6" fill="#e8ebf0" stroke="#6f7582" stroke-width="2"/>
    <circle cx="100" cy="100" r="8" fill="#e8ebf0" stroke="#6f7582" stroke-width="2"/>
    <!-- small blue panels on the Russian module -->
    ${panel(64, 156, 20, 10, '#2f5bd3', '#16307a', 2, 1)}
    ${panel(116, 156, 20, 10, '#2f5bd3', '#16307a', 2, 1)}`,

  tiangong: (u) => `
    <defs>${metal(`m${u}`, '#ffffff', '#b3b8c4', true)}${metal(`n${u}`, '#ffffff', '#b3b8c4')}</defs>
    <!-- big wings on the two lab modules -->
    <rect x="26" y="70" width="4" height="10" fill="#6f7582"/>
    <rect x="170" y="70" width="4" height="10" fill="#6f7582"/>
    ${panel(16, 22, 24, 50, '#2f5bd3', '#14307e', 2, 4)}
    ${panel(16, 78, 24, 50, '#2f5bd3', '#14307e', 2, 4)}
    ${panel(160, 22, 24, 50, '#2f5bd3', '#14307e', 2, 4)}
    ${panel(160, 78, 24, 50, '#2f5bd3', '#14307e', 2, 4)}
    <!-- lab modules: the top of the T -->
    <rect x="36" y="64" width="128" height="22" rx="10" fill="url(#m${u})" stroke="#6f7582" stroke-width="2.5"/>
    <rect x="60" y="64" width="8" height="22" fill="#f2c94c" opacity=".8"/>
    <rect x="132" y="64" width="8" height="22" fill="#f2c94c" opacity=".8"/>
    <!-- core module: the stem of the T -->
    <rect x="86" y="72" width="28" height="82" rx="10" fill="url(#n${u})" stroke="#6f7582" stroke-width="2.5"/>
    <rect x="86" y="104" width="28" height="7" fill="#d8443a"/>
    <circle cx="100" cy="75" r="13" fill="#eef0f4" stroke="#6f7582" stroke-width="2.5"/>
    <!-- smaller core wings, sideways -->
    <rect x="62" y="128" width="24" height="4" fill="#6f7582"/>
    <rect x="114" y="128" width="24" height="4" fill="#6f7582"/>
    ${panel(40, 120, 28, 20, '#2f5bd3', '#14307e', 3, 2)}
    ${panel(132, 120, 28, 20, '#2f5bd3', '#14307e', 3, 2)}
    <!-- visiting Shenzhou capsule -->
    <rect x="92" y="154" width="16" height="14" fill="#c9cdd6" stroke="#6f7582" stroke-width="2"/>
    <path d="M90 168 L110 168 L114 184 L86 184 Z" fill="#e8eaee" stroke="#6f7582" stroke-width="2" stroke-linejoin="round"/>
    ${panel(64, 172, 22, 10, '#2f5bd3', '#14307e', 2, 1)}
    ${panel(114, 172, 22, 10, '#2f5bd3', '#14307e', 2, 1)}`,

  hubble: (u) => `
    <defs>${metal(`m${u}`, '#ffffff', '#9aa3b2', true)}</defs>
    <g transform="rotate(-28 100 100)">
      <!-- solar wings on booms -->
      <rect x="70" y="56" width="4" height="22" fill="#6f7582"/>
      <rect x="70" y="122" width="4" height="22" fill="#6f7582"/>
      ${panel(34, 40, 96, 20, '#2f5bd3', '#14307e', 6, 2)}
      ${panel(34, 140, 96, 20, '#2f5bd3', '#14307e', 6, 2)}
      <!-- tube -->
      <rect x="18" y="72" width="64" height="56" rx="6" fill="#e9ecf1" stroke="#6f7582" stroke-width="3"/>
      <rect x="76" y="76" width="94" height="48" rx="4" fill="url(#m${u})" stroke="#6f7582" stroke-width="3"/>
      <path d="M96 76 V124 M120 76 V124 M144 76 V124" stroke="#9aa3b2" stroke-width="2"/>
      <path d="M24 84 H76 M24 100 H76 M24 116 H76" stroke="#c4c9d2" stroke-width="2"/>
      <!-- open aperture with door flipped up -->
      <ellipse cx="170" cy="100" rx="7" ry="24" fill="#1d2233" stroke="#6f7582" stroke-width="3"/>
      <path d="M170 76 L194 58 L196 66 L172 82 Z" fill="#dfe3ea" stroke="#6f7582" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- antenna -->
      <line x1="40" y1="128" x2="34" y2="146" stroke="#6f7582" stroke-width="3"/>
      <ellipse cx="32" cy="150" rx="8" ry="4" fill="#f4f6fa" stroke="#6f7582" stroke-width="2"/>
    </g>`,

  voyager: (u) => `
    <defs>
      <radialGradient id="d${u}" cx="45%" cy="40%" r="65%">
        <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c3cad6"/>
      </radialGradient>
    </defs>
    <!-- booms -->
    <line x1="100" y1="128" x2="22" y2="176" stroke="#555b66" stroke-width="4" stroke-linecap="round"/>
    <line x1="110" y1="132" x2="170" y2="166" stroke="#555b66" stroke-width="4" stroke-linecap="round"/>
    <line x1="120" y1="118" x2="186" y2="112" stroke="#555b66" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="7 3"/>
    <line x1="80" y1="96" x2="16" y2="40" stroke="#555b66" stroke-width="2" stroke-linecap="round"/>
    <line x1="84" y1="96" x2="20" y2="86" stroke="#555b66" stroke-width="2" stroke-linecap="round"/>
    <!-- RTG power cylinders -->
    <g fill="#6b6f78" stroke="#3d4048" stroke-width="2">
      <rect x="50" y="148" width="16" height="12" rx="3" transform="rotate(-32 58 154)"/>
      <rect x="36" y="157" width="16" height="12" rx="3" transform="rotate(-32 44 163)"/>
      <rect x="22" y="166" width="16" height="12" rx="3" transform="rotate(-32 30 172)"/>
    </g>
    <!-- science platform -->
    <rect x="158" y="154" width="24" height="20" rx="3" fill="#d6dbe3" stroke="#555b66" stroke-width="2.5"/>
    <circle cx="176" cy="164" r="5" fill="#2b3550"/>
    <!-- bus -->
    <path d="M82 118 L118 118 L124 132 L118 146 L82 146 L76 132 Z" fill="#e0b84a" stroke="#8a6a17" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M90 118 V146 M100 118 V146 M110 118 V146" stroke="#b78f2a" stroke-width="2"/>
    <!-- dish -->
    <ellipse cx="100" cy="72" rx="58" ry="52" fill="url(#d${u})" stroke="#7a808c" stroke-width="3"/>
    <ellipse cx="100" cy="72" rx="40" ry="35" fill="none" stroke="#d2d7df" stroke-width="2"/>
    <ellipse cx="100" cy="72" rx="20" ry="17" fill="none" stroke="#d2d7df" stroke-width="2"/>
    <path d="M60 40 L100 64 M140 40 L100 64 M100 120 L100 64" stroke="#7a808c" stroke-width="2"/>
    <circle cx="100" cy="64" r="7" fill="#9aa1ad" stroke="#5c6270" stroke-width="2"/>
    <ellipse cx="82" cy="48" rx="14" ry="8" fill="#fff" opacity=".7" transform="rotate(-30 82 48)"/>`,

  jwst: (u) => {
    const r = 12;
    const w = Math.sqrt(3) * r;
    const cells: [number, number][] = [];
    for (let q = -2; q <= 2; q++)
      for (let s = -2; s <= 2; s++) {
        const t = -q - s;
        if (Math.abs(t) > 2 || (q === 0 && s === 0)) continue;
        cells.push([100 + w * (q + s / 2), 70 + 1.5 * r * s]);
      }
    return `
    <defs>
      <linearGradient id="g${u}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff2a8"/><stop offset=".5" stop-color="#f2c232"/><stop offset="1" stop-color="#c98a12"/>
      </linearGradient>
    </defs>
    <!-- sunshield layers -->
    <path d="M14 150 L100 118 L186 150 L100 186 Z" fill="#a98ad6" stroke="#5c3f94" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M24 146 L100 118 L176 146 L100 178 Z" fill="#cdb9ef" stroke="#7b5fb5" stroke-width="2" stroke-linejoin="round"/>
    <path d="M34 142 L100 118 L166 142 L100 170 Z" fill="#e7ddf8" stroke="#9b85c9" stroke-width="2" stroke-linejoin="round"/>
    <path d="M44 138 L100 118 L156 138 L100 162 Z" fill="#f6f2fd" stroke="#b6a6d8" stroke-width="2" stroke-linejoin="round"/>
    <!-- mirror backplane -->
    <rect x="94" y="110" width="12" height="22" fill="#3d3550"/>
    ${cells.map(([x, y]) => `<polygon points="${hex(x, y, r)}" fill="url(#g${u})" stroke="#7a5306" stroke-width="2" stroke-linejoin="round"/>`).join('')}
    <polygon points="${hex(100, 70, r)}" fill="#3d3550"/>
    <!-- secondary mirror on three struts -->
    <path d="M60 100 L100 50 L140 100 M100 50 L100 70" stroke="#2c2738" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="100" cy="50" r="6" fill="#f2c232" stroke="#2c2738" stroke-width="2.5"/>
    <ellipse cx="80" cy="44" rx="10" ry="5" fill="#fff" opacity=".55" transform="rotate(-30 80 44)"/>`;
  },

  curiosity: () => `${rover(-2, -2, 1.02, '#e7d8b9', '#9b7a43', '#3a3d44')}`,

  perseverance: () => `${rover(-8, 16, 0.84, '#f8f9fb', '#b3442c', '#4a4f58')}
    <!-- Ingenuity helicopter -->
    <g transform="translate(168 112) scale(.8)">
      <ellipse cx="0" cy="62" rx="20" ry="4" fill="#000" opacity=".12"/>
      <path d="M-8 34 L-18 60 M8 34 L18 60 M-3 36 L-7 62 M3 36 L7 62" stroke="#7a808c" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="-10" y="22" width="20" height="16" rx="3" fill="#e9eef5" stroke="#6f7582" stroke-width="2.5"/>
      <rect x="-1.5" y="-14" width="3" height="38" fill="#6f7582"/>
      ${panel(-9, -24, 18, 8, '#2f5bd3', '#14307e', 2, 1)}
      <rect x="-26" y="-4" width="52" height="5" rx="2.5" fill="#3a3d44"/>
      <rect x="-26" y="10" width="52" height="5" rx="2.5" fill="#3a3d44"/>
    </g>`,

  'space-shuttle': (u) => `
    <defs>${metal(`m${u}`, '#ffffff', '#d4d8e0', true)}</defs>
    <g transform="rotate(-32 100 100)">
      <!-- engine flames -->
      <path d="M14 96 Q0 100 14 104 Q-4 112 16 114 Q4 120 20 118 Z" fill="#ffb547"/>
      <!-- tail fin -->
      <path d="M30 86 L22 40 L36 40 L64 86 Z" fill="url(#m${u})" stroke="#4a4f58" stroke-width="3" stroke-linejoin="round"/>
      <!-- far wing (black underside) -->
      <path d="M74 104 L112 104 L62 148 L44 148 Z" fill="#2a2d33" stroke="#2a2d33" stroke-width="3" stroke-linejoin="round"/>
      <!-- fuselage -->
      <path d="M24 86 L150 86 Q186 90 190 104 L190 106 Q170 120 150 120 L24 120 Z" fill="url(#m${u})" stroke="#4a4f58" stroke-width="3" stroke-linejoin="round"/>
      <!-- black belly and nose -->
      <path d="M24 112 L150 112 Q176 112 190 106 Q170 120 150 120 L24 120 Z" fill="#2a2d33"/>
      <path d="M168 90 Q186 94 190 104 L190 106 Q182 108 172 108 Z" fill="#2a2d33"/>
      <!-- cockpit windows -->
      <path d="M150 90 L164 92 L166 98 L150 98 Z" fill="#2a2d33"/>
      <!-- cargo bay doors line and near wing -->
      <path d="M58 86 L58 104 M58 98 L140 98" stroke="#b9bec8" stroke-width="2"/>
      <path d="M70 112 L120 112 L96 132 L56 132 Z" fill="#2a2d33"/>
      <!-- engines -->
      <path d="M24 90 L14 92 L14 100 L24 102 Z M24 104 L14 106 L14 114 L24 116 Z" fill="#6b6f78" stroke="#3d4048" stroke-width="2"/>
      <rect x="120" y="90" width="10" height="6" rx="1" fill="#d8443a" opacity=".85"/>
    </g>`,

  'saturn-v': (u) => `
    <defs>${metal(`m${u}`, '#ffffff', '#c7ccd6')}</defs>
    <g transform="translate(100 0) scale(1.2 1) translate(-100 0)">
    <!-- flame -->
    <path d="M78 166 Q84 190 100 196 Q116 190 122 166 Z" fill="#ffb547"/>
    <path d="M88 166 Q92 182 100 186 Q108 182 112 166 Z" fill="#fff1a8"/>
    <!-- escape tower and capsule -->
    <line x1="100" y1="6" x2="100" y2="24" stroke="#d8443a" stroke-width="4"/>
    <path d="M96 22 L104 22 L106 30 L94 30 Z" fill="#d8443a"/>
    <path d="M100 26 L114 44 L86 44 Z" fill="#c7ccd6" stroke="#4a4f58" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- third stage -->
    <rect x="88" y="44" width="24" height="30" fill="url(#m${u})" stroke="#4a4f58" stroke-width="2.5"/>
    <path d="M88 74 L112 74 L118 86 L82 86 Z" fill="url(#m${u})" stroke="#4a4f58" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="88" y="52" width="24" height="5" fill="#2a2d33"/>
    <!-- second stage -->
    <rect x="82" y="86" width="36" height="34" fill="url(#m${u})" stroke="#4a4f58" stroke-width="2.5"/>
    <rect x="82" y="86" width="36" height="6" fill="#2a2d33"/>
    <rect x="82" y="112" width="18" height="8" fill="#2a2d33"/>
    <!-- first stage -->
    <rect x="82" y="120" width="36" height="42" fill="url(#m${u})" stroke="#4a4f58" stroke-width="2.5"/>
    <rect x="82" y="120" width="9" height="14" fill="#2a2d33"/><rect x="100" y="120" width="9" height="14" fill="#2a2d33"/>
    <rect x="91" y="134" width="9" height="14" fill="#2a2d33"/><rect x="109" y="134" width="9" height="14" fill="#2a2d33"/>
    <!-- fins -->
    <path d="M82 142 L66 166 L82 166 Z" fill="#2a2d33"/>
    <path d="M118 142 L134 166 L118 166 Z" fill="#2a2d33"/>
    <rect x="80" y="162" width="40" height="6" rx="2" fill="#4a4f58"/>
    </g>`,

  sputnik: (u) => `
    <defs>
      <radialGradient id="g${u}" cx="35%" cy="32%" r="70%">
        <stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#c3c9d4"/><stop offset="1" stop-color="#6f7684"/>
      </radialGradient>
    </defs>
    <!-- four long antennae trailing back -->
    <g stroke="#5c6270" stroke-width="4" stroke-linecap="round">
      <line x1="96" y1="96" x2="186" y2="132"/>
      <line x1="96" y1="96" x2="176" y2="176"/>
      <line x1="92" y1="100" x2="132" y2="188"/>
      <line x1="92" y1="100" x2="186" y2="160"/>
    </g>
    <circle cx="80" cy="80" r="50" fill="url(#g${u})" stroke="#5c6270" stroke-width="3"/>
    <path d="M32 92 Q80 112 128 92" stroke="#8d95a3" stroke-width="2.5" fill="none"/>
    <!-- antenna roots -->
    <circle cx="112" cy="110" r="5" fill="#5c6270"/>
    <circle cx="100" cy="120" r="5" fill="#5c6270"/>
    <circle cx="122" cy="100" r="5" fill="#5c6270"/>
    <circle cx="116" cy="116" r="5" fill="#5c6270"/>
    <ellipse cx="62" cy="58" rx="18" ry="10" fill="#fff" opacity=".7" transform="rotate(-35 62 58)"/>`,

  'lunar-module': (u) => `
    <defs>
      <linearGradient id="f${u}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffe27a"/><stop offset=".5" stop-color="#e0a21a"/><stop offset="1" stop-color="#f5c542"/>
      </linearGradient>
    </defs>
    <!-- legs -->
    <g stroke="#8a8f99" stroke-width="5" stroke-linecap="round" fill="none">
      <path d="M50 120 L22 168 M62 140 L22 168"/>
      <path d="M150 120 L178 168 M138 140 L178 168"/>
      <path d="M86 146 L80 176 M114 146 L120 176"/>
    </g>
    <ellipse cx="22" cy="170" rx="12" ry="4" fill="#8a8f99"/>
    <ellipse cx="178" cy="170" rx="12" ry="4" fill="#8a8f99"/>
    <ellipse cx="80" cy="178" rx="10" ry="3.5" fill="#8a8f99"/>
    <ellipse cx="120" cy="178" rx="10" ry="3.5" fill="#8a8f99"/>
    <!-- gold foil descent stage -->
    <path d="M46 106 L154 106 L160 128 L150 148 L50 148 L40 128 Z" fill="url(#f${u})" stroke="#8a6200" stroke-width="3" stroke-linejoin="round"/>
    <path d="M60 112 L72 130 L64 144 M104 110 L96 126 L108 142 M138 112 L130 128 L142 144" stroke="#b37d06" stroke-width="2" fill="none"/>
    <!-- descent engine -->
    <path d="M90 148 L110 148 L116 160 L84 160 Z" fill="#5c6270"/>
    <!-- grey angular ascent stage -->
    <path d="M56 106 L62 70 L82 52 L124 52 L144 72 L146 106 Z" fill="#c9cdd6" stroke="#4a4f58" stroke-width="3" stroke-linejoin="round"/>
    <path d="M100 52 L100 106 M62 70 L144 72" stroke="#9aa1ad" stroke-width="2"/>
    <rect x="114" y="78" width="26" height="22" fill="#9aa1ad" stroke="#4a4f58" stroke-width="2"/>
    <path d="M70 60 L88 60 L82 76 L68 76 Z" fill="#20263a" stroke="#4a4f58" stroke-width="2" stroke-linejoin="round"/>
    <rect x="86" y="84" width="20" height="22" fill="#e8eaee" stroke="#4a4f58" stroke-width="2"/>
    <!-- antennae -->
    <line x1="118" y1="52" x2="128" y2="30" stroke="#4a4f58" stroke-width="3"/>
    <ellipse cx="130" cy="26" rx="12" ry="7" fill="#f4f6fa" stroke="#4a4f58" stroke-width="2.5" transform="rotate(-20 130 26)"/>
    <line x1="74" y1="52" x2="66" y2="30" stroke="#4a4f58" stroke-width="2.5"/>`,

  astronaut: (u) => `
    <defs>
      <linearGradient id="v${u}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffe680"/><stop offset=".6" stop-color="#f0b429"/><stop offset="1" stop-color="#c98a12"/>
      </linearGradient>
    </defs>
    <!-- backpack -->
    <rect x="52" y="86" width="96" height="70" rx="14" fill="#c9cdd6" stroke="#6f7582" stroke-width="3"/>
    <!-- legs and boots -->
    <rect x="70" y="140" width="26" height="34" rx="10" fill="#fbfcfe" stroke="#6f7582" stroke-width="3"/>
    <rect x="104" y="140" width="26" height="34" rx="10" fill="#fbfcfe" stroke="#6f7582" stroke-width="3"/>
    <rect x="66" y="168" width="32" height="14" rx="6" fill="#8a909c"/>
    <rect x="102" y="168" width="32" height="14" rx="6" fill="#8a909c"/>
    <!-- arms: one waving -->
    <path d="M66 104 Q44 116 40 140" stroke="#6f7582" stroke-width="24" stroke-linecap="round" fill="none"/>
    <path d="M66 104 Q44 116 40 140" stroke="#fbfcfe" stroke-width="18" stroke-linecap="round" fill="none"/>
    <circle cx="40" cy="146" r="10" fill="#8a909c"/>
    <path d="M134 104 Q160 96 166 72" stroke="#6f7582" stroke-width="24" stroke-linecap="round" fill="none"/>
    <path d="M134 104 Q160 96 166 72" stroke="#fbfcfe" stroke-width="18" stroke-linecap="round" fill="none"/>
    <circle cx="167" cy="64" r="10" fill="#8a909c"/>
    <!-- body -->
    <rect x="62" y="94" width="76" height="60" rx="22" fill="#fbfcfe" stroke="#6f7582" stroke-width="3"/>
    <rect x="84" y="112" width="32" height="22" rx="4" fill="#dfe3ea" stroke="#6f7582" stroke-width="2"/>
    <circle cx="93" cy="123" r="4" fill="#d8443a"/><circle cx="107" cy="123" r="4" fill="#2f5bd3"/>
    <rect x="66" y="104" width="12" height="8" rx="1" fill="#2f5bd3"/>
    <!-- helmet -->
    <circle cx="100" cy="62" r="44" fill="#fbfcfe" stroke="#6f7582" stroke-width="3"/>
    <rect x="70" y="98" width="60" height="10" rx="5" fill="#c9cdd6" stroke="#6f7582" stroke-width="2"/>
    <ellipse cx="100" cy="64" rx="34" ry="28" fill="url(#v${u})" stroke="#8a6200" stroke-width="2.5"/>
    ${eye(88, 62, 6)}${eye(112, 62, 6)}
    ${smile(100, 74, 7)}
    ${cheek(80, 74)}${cheek(120, 74)}
    <path d="M76 50 Q84 40 96 40" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`,
};

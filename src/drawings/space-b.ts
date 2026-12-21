import { ball, ring, shine, type Drawing } from '../cartoon-parts';
import type { PictureId } from '../objects';

/**
 * Dwarf planets, moons and deep-sky objects. Bodies follow the planet style
 * (ball gradient + shine, no faces); deep-sky objects sit on a dark disc of
 * sky so their glow reads on the pale card colours.
 */

/** A small cluster of crater circles. */
const craters = (fill: string, list: [number, number, number][], opacity = 0.5) =>
  list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${opacity}"/>`).join('');

/** A dark round patch of night sky, with a clip path `s${u}` for its contents. */
const sky = (u: string, inner = '#1d2a6b', outer = '#070b26') => `
  <defs>
    <radialGradient id="k${u}" cx="50%" cy="50%" r="55%">
      <stop offset="0" stop-color="${inner}"/>
      <stop offset="1" stop-color="${outer}"/>
    </radialGradient>
    <clipPath id="s${u}"><circle cx="100" cy="100" r="84"/></clipPath>
  </defs>
  <circle cx="100" cy="100" r="84" fill="url(#k${u})"/>`;

/** Twinkly background stars (tiny dots plus a few four-point sparkles). */
const STAR_DOTS: [number, number, number][] = [
  [40, 70, 1.6], [58, 40, 1.4], [150, 46, 1.8], [168, 92, 1.4], [140, 162, 1.6], [64, 156, 1.5],
  [34, 116, 1.3], [118, 30, 1.3], [176, 128, 1.2], [96, 176, 1.3], [84, 52, 1.1], [156, 140, 1.1],
];
const stars = (dots = STAR_DOTS) => dots.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".85"/>`).join('');
const sparkle = (x: number, y: number, r: number, fill = '#fff') =>
  `<polygon points="${ring(8, x, y, [r, r * 0.25])}" fill="${fill}"/>`;

/** A glowing radial gradient going transparent at the edge. */
const glow = (id: string, colour: string, opacity = 1) => `
  <radialGradient id="${id}">
    <stop offset="0" stop-color="${colour}" stop-opacity="${opacity}"/>
    <stop offset="1" stop-color="${colour}" stop-opacity="0"/>
  </radialGradient>`;

export const SPACE_B: Partial<Record<PictureId, Drawing>> = {
  // ---------- dwarf planets ----------

  ceres: (u) => `
    <defs>${ball(u, '#d9d6d2', '#6f6a66')}</defs>
    <circle cx="100" cy="100" r="60" fill="url(#g${u})"/>
    ${craters('#5d5854', [[76, 82, 12], [128, 120, 15], [84, 134, 7], [140, 82, 6], [104, 150, 5]], 0.5)}
    <circle cx="112" cy="96" r="13" fill="#5d5854" opacity=".55"/>
    <circle cx="112" cy="96" r="5" fill="#fff"/>
    <circle cx="121" cy="100" r="3" fill="#fff"/>
    <circle cx="104" cy="102" r="2.5" fill="#fff"/>
    ${shine}`,

  pluto: (u) => `
    <defs>${ball(u, '#f1d9bd', '#a0705a')}
      <clipPath id="c${u}"><circle cx="100" cy="100" r="62"/></clipPath></defs>
    <circle cx="100" cy="100" r="62" fill="url(#g${u})"/>
    <g clip-path="url(#c${u})">
      <path d="M30 76 C50 64 64 86 58 106 C52 128 70 146 50 160 L28 160 Z" fill="#6b3b2e" opacity=".75"/>
      <path d="M118 114 C104 102 96 112 100 124 C104 138 122 152 130 160 C140 150 156 138 158 124 C160 110 148 102 136 112 Z" fill="#fff8f0"/>
      <circle cx="146" cy="78" r="6" fill="#8a5644" opacity=".5"/>
      <circle cx="90" cy="64" r="4" fill="#8a5644" opacity=".5"/>
    </g>
    ${shine}`,

  haumea: (u) => `
    <defs>${ball(u, '#ffffff', '#8f8bb0')}</defs>
    <g transform="rotate(-20 100 100)">
      <path d="M18 100 A82 22 0 0 1 182 100" fill="none" stroke="#6e66a8" stroke-width="6"/>
      <ellipse cx="100" cy="100" rx="66" ry="38" fill="url(#g${u})" stroke="#8f8bb0" stroke-width="2"/>
      <ellipse cx="124" cy="106" rx="14" ry="8" fill="#8b4f6b" opacity=".45"/>
      <path d="M18 100 A82 22 0 0 0 182 100" fill="none" stroke="#6e66a8" stroke-width="6"/>
    </g>
    <ellipse cx="72" cy="82" rx="18" ry="9" fill="#fff" opacity=".55" transform="rotate(-25 72 82)"/>`,

  makemake: (u) => `
    <defs>${ball(u, '#e8b48c', '#8a4a2c')}</defs>
    <circle cx="100" cy="100" r="60" fill="url(#g${u})"/>
    <path d="M60 92 C78 84 96 98 118 90 C132 86 146 92 154 100" stroke="#a65d38" stroke-width="10" fill="none" stroke-linecap="round" opacity=".55"/>
    <path d="M56 124 C76 116 100 130 124 122 C134 118 142 120 148 124" stroke="#6e3820" stroke-width="8" fill="none" stroke-linecap="round" opacity=".45"/>
    ${craters('#6e3820', [[130, 70, 6], [86, 148, 5]], 0.5)}
    ${shine}`,

  gonggong: (u) => `
    <defs>${ball(u, '#ff9f8a', '#a8302a')}</defs>
    <circle cx="100" cy="100" r="58" fill="url(#g${u})"/>
    ${craters('#842420', [[80, 116, 13], [126, 88, 9], [124, 134, 7], [96, 76, 5], [146, 114, 5]], 0.45)}
    <circle cx="164" cy="48" r="9" fill="#c9b0ab"/>
    <circle cx="161" cy="45" r="3" fill="#fff" opacity=".5"/>
    ${shine}`,

  orcus: (u) => `
    <defs>${ball(u, '#c9ccd6', '#5c6070')}
      <radialGradient id="v${u}" cx="38%" cy="34%" r="70%"><stop offset="0" stop-color="#e8dccc"/><stop offset="1" stop-color="#8c7f70"/></radialGradient></defs>
    <circle cx="92" cy="108" r="60" fill="url(#g${u})"/>
    ${craters('#4d5160', [[70, 98, 11], [112, 132, 13], [116, 86, 6], [76, 140, 5]], 0.5)}
    <ellipse cx="64" cy="74" rx="20" ry="12" fill="#fff" opacity=".35" transform="rotate(-35 64 74)"/>
    <circle cx="162" cy="46" r="18" fill="url(#v${u})"/>
    <circle cx="168" cy="52" r="4" fill="#7a6e60" opacity=".5"/>`,

  sedna: (u) => `
    <defs>${ball(u, '#ff7a5c', '#7a1010')}</defs>
    <circle cx="100" cy="100" r="58" fill="url(#g${u})"/>
    <path d="M58 108 C80 98 104 116 132 104 C142 100 150 104 156 110" stroke="#5e0c0c" stroke-width="9" fill="none" stroke-linecap="round" opacity=".45"/>
    ${craters('#5e0c0c', [[124, 76, 8], [84, 136, 7], [128, 136, 5]], 0.45)}
    ${shine}`,

  eris: (u) => `
    <defs>${ball(u, '#ffffff', '#a8acb8')}
      <radialGradient id="v${u}" cx="38%" cy="34%" r="70%"><stop offset="0" stop-color="#d7d9e0"/><stop offset="1" stop-color="#6e7282"/></radialGradient></defs>
    <circle cx="92" cy="106" r="62" fill="url(#g${u})"/>
    ${craters('#9a9eac', [[72, 96, 10], [116, 128, 12], [114, 84, 5], [78, 140, 6]], 0.45)}
    <ellipse cx="64" cy="72" rx="20" ry="12" fill="#fff" opacity=".5" transform="rotate(-35 64 72)"/>
    <circle cx="164" cy="46" r="13" fill="url(#v${u})"/>`,

  quaoar: (u) => `
    <defs>${ball(u, '#e0a98e', '#7a4a3c')}
      <radialGradient id="v${u}" cx="38%" cy="34%" r="70%"><stop offset="0" stop-color="#dcd2c8"/><stop offset="1" stop-color="#7d7068"/></radialGradient></defs>
    <g transform="rotate(16 96 104)">
      <ellipse cx="96" cy="104" rx="80" ry="20" fill="none" stroke="#d8c6b4" stroke-width="3" stroke-dasharray="10 7" stroke-dashoffset="0" opacity=".9"/>
      <circle cx="96" cy="104" r="50" fill="url(#g${u})"/>
      ${craters('#5e382c', [[80, 96, 8], [112, 118, 10], [108, 82, 4]], 0.45)}
      <path d="M16 104 A80 20 0 0 0 176 104" fill="none" stroke="#d8c6b4" stroke-width="3" stroke-dasharray="10 7" opacity=".9"/>
    </g>
    <ellipse cx="72" cy="78" rx="16" ry="9" fill="#fff" opacity=".35" transform="rotate(-35 72 78)"/>
    <circle cx="166" cy="40" r="11" fill="url(#v${u})"/>`,

  // ---------- moons ----------

  io: (u) => `
    <defs>${ball(u, '#fff7a0', '#d9a520')}</defs>
    <circle cx="100" cy="100" r="62" fill="url(#g${u})"/>
    <circle cx="78" cy="94" r="10" fill="#e0712a" opacity=".85"/><circle cx="78" cy="94" r="4" fill="#5a2a12"/>
    <circle cx="124" cy="124" r="13" fill="#c94a1f" opacity=".8"/><circle cx="124" cy="124" r="5" fill="#4a1e0c"/>
    <circle cx="130" cy="78" r="7" fill="#f2f2f2"/><circle cx="130" cy="78" r="3" fill="#6a3a1a"/>
    <circle cx="88" cy="140" r="6" fill="#e0712a" opacity=".8"/>
    <circle cx="104" cy="66" r="4" fill="#5a2a12" opacity=".7"/>
    <circle cx="146" cy="108" r="4" fill="#5a2a12" opacity=".6"/>
    <path d="M120 46 Q124 30 132 24 M120 46 Q114 30 104 28" stroke="#ff9a3c" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>
    ${shine}`,

  europa: (u) => `
    <defs>${ball(u, '#fffaf2', '#c8b8a2')}
      <clipPath id="c${u}"><circle cx="100" cy="100" r="62"/></clipPath></defs>
    <circle cx="100" cy="100" r="62" fill="url(#g${u})"/>
    <g clip-path="url(#c${u})" fill="none" stroke="#b5643c" stroke-linecap="round" opacity=".75">
      <path d="M36 70 Q90 92 168 60" stroke-width="4"/>
      <path d="M30 120 Q100 96 170 138" stroke-width="4"/>
      <path d="M70 36 Q86 100 64 170" stroke-width="3"/>
      <path d="M140 40 Q118 110 150 168" stroke-width="3"/>
      <path d="M40 150 Q100 140 150 100" stroke-width="2.5"/>
      <path d="M90 34 Q120 70 170 92" stroke-width="2.5"/>
    </g>
    ${shine}`,

  titan: (u) => `
    <defs>${ball(u, '#ffd27a', '#c26a12')}
      <clipPath id="c${u}"><circle cx="100" cy="100" r="64"/></clipPath>
      ${glow(`h${u}`, '#ffcc66', 0.55)}</defs>
    <circle cx="100" cy="100" r="80" fill="url(#h${u})"/>
    <circle cx="100" cy="100" r="64" fill="url(#g${u})"/>
    <g clip-path="url(#c${u})" fill="none" stroke-linecap="round">
      <path d="M30 84 Q100 72 170 84" stroke="#ffe6a8" stroke-width="10" opacity=".5"/>
      <path d="M30 116 Q100 128 170 116" stroke="#b25a10" stroke-width="10" opacity=".35"/>
      <path d="M40 146 Q100 154 160 146" stroke="#ffe6a8" stroke-width="8" opacity=".4"/>
    </g>
    <circle cx="100" cy="100" r="64" fill="none" stroke="#ffe0a0" stroke-width="5" opacity=".7"/>
    ${shine}`,

  // ---------- small bodies ----------

  comet: (u) => `
    <defs>
      <linearGradient id="t${u}" x1="1" y1="1" x2="0" y2="0">
        <stop offset="0" stop-color="#2fa8f0"/>
        <stop offset=".6" stop-color="#5cc4ff" stop-opacity=".6"/>
        <stop offset="1" stop-color="#8ad8ff" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="d${u}" x1="1" y1="1" x2="0" y2="0">
        <stop offset="0" stop-color="#ffb52e"/>
        <stop offset="1" stop-color="#ffd36b" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="h${u}">
        <stop offset="0" stop-color="#fffbe0"/>
        <stop offset=".45" stop-color="#9fe4ff"/>
        <stop offset="1" stop-color="#3aa8f0" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <path d="M128 158 C96 130 52 86 16 34 C30 30 40 24 46 16 C80 64 120 104 160 128 Z" fill="url(#t${u})"/>
    <path d="M136 162 C96 150 56 128 18 98 C58 116 100 132 146 142 Z" fill="url(#d${u})"/>
    <path d="M150 146 C110 112 76 76 50 36 M146 150 C100 120 66 92 34 58" stroke="#e8f8ff" stroke-width="3" fill="none" opacity=".8" stroke-linecap="round"/>
    <circle cx="150" cy="146" r="40" fill="url(#h${u})"/>
    <circle cx="150" cy="146" r="20" fill="#fff" stroke="#2fa8f0" stroke-width="4"/>
    <ellipse cx="145" cy="140" rx="6" ry="4" fill="#bdeeff" transform="rotate(-35 145 140)"/>
    ${sparkle(44, 156, 9, '#ffb300')}
    ${sparkle(172, 40, 8, '#ffb300')}
    ${sparkle(96, 26, 5, '#ffb300')}`,

  asteroid: (u) => `
    <defs>${ball(u, '#c7b39a', '#5e4d3e')}</defs>
    <path d="M44 92 C36 62 64 34 98 38 C126 40 140 30 160 52 C180 74 170 100 164 120 C158 146 132 168 100 164 C72 162 60 150 48 132 C40 120 48 108 44 92 Z" fill="url(#g${u})"/>
    <path d="M44 92 C36 62 64 34 98 38 C126 40 140 30 160 52 C180 74 170 100 164 120 C158 146 132 168 100 164 C72 162 60 150 48 132 C40 120 48 108 44 92 Z" fill="none" stroke="#4a3c30" stroke-width="3" opacity=".5"/>
    <circle cx="86" cy="80" r="13" fill="#4a3c30" opacity=".45"/><circle cx="84" cy="77" r="13" fill="none" stroke="#e8d8c2" stroke-width="2" opacity=".5"/>
    <circle cx="132" cy="118" r="17" fill="#4a3c30" opacity=".45"/><circle cx="130" cy="115" r="17" fill="none" stroke="#e8d8c2" stroke-width="2" opacity=".5"/>
    <circle cx="80" cy="132" r="8" fill="#4a3c30" opacity=".45"/>
    <circle cx="140" cy="70" r="6" fill="#4a3c30" opacity=".45"/>
    <circle cx="108" cy="100" r="4" fill="#4a3c30" opacity=".45"/>
    ${shine}`,

  // ---------- nebulae ----------

  'orion-nebula': (u) => `
    ${sky(u, '#1a1f55', '#060820')}
    <defs>${glow(`p${u}`, '#ff6fb5', 0.9)}${glow(`t${u}`, '#3fe0d0', 0.85)}${glow(`w${u}`, '#fff3e0', 1)}${glow(`v${u}`, '#9a6bff', 0.7)}</defs>
    <g clip-path="url(#s${u})">
      ${stars()}
      <ellipse cx="88" cy="112" rx="70" ry="54" fill="url(#p${u})" transform="rotate(-20 88 112)"/>
      <ellipse cx="128" cy="78" rx="52" ry="40" fill="url(#v${u})"/>
      <ellipse cx="112" cy="104" rx="46" ry="36" fill="url(#t${u})"/>
      <path d="M50 140 C70 110 92 96 110 90 C92 108 80 126 76 150 Z" fill="#c23a7a" opacity=".55"/>
      <path d="M150 128 C138 108 120 100 104 100 C124 112 134 128 136 150 Z" fill="#c23a7a" opacity=".45"/>
      <circle cx="108" cy="100" r="26" fill="url(#w${u})"/>
      ${sparkle(104, 98, 9)}${sparkle(114, 104, 6)}${sparkle(100, 108, 5)}${sparkle(112, 92, 5)}
    </g>`,

  'crab-nebula': (u) => `
    ${sky(u, '#14204e', '#060820')}
    <defs>${glow(`b${u}`, '#7fb8ff', 0.9)}${glow(`w${u}`, '#ffffff', 1)}</defs>
    <g clip-path="url(#s${u})">
      ${stars()}
      <path d="M48 104 C40 74 64 48 100 48 C138 46 162 72 156 102 C152 130 128 152 98 152 C66 152 54 130 48 104 Z" fill="#4a5fbf" opacity=".55"/>
      <ellipse cx="102" cy="100" rx="50" ry="40" fill="url(#b${u})"/>
      <g fill="none" stroke-linecap="round" stroke-width="5">
        <path d="M50 100 C60 80 74 76 80 60 M80 60 C88 70 96 66 100 52" stroke="#ff8a3d"/>
        <path d="M100 52 C112 64 124 56 134 58 C142 72 154 78 154 96" stroke="#ff6b2e"/>
        <path d="M154 96 C146 110 156 124 144 136 C130 136 124 150 108 150" stroke="#ff8a3d"/>
        <path d="M108 150 C96 140 84 152 70 142 C66 126 52 120 50 100" stroke="#ff6b2e"/>
        <path d="M66 86 Q90 98 82 120 M118 66 Q108 92 132 110 M92 134 Q110 118 138 124 M76 72 Q100 84 128 80" stroke="#ffb347" stroke-width="3.5"/>
        <path d="M60 116 Q76 104 72 92 M140 86 Q126 98 146 112" stroke="#e84a2a" stroke-width="3"/>
      </g>
      <circle cx="102" cy="100" r="14" fill="url(#w${u})"/>
      ${sparkle(102, 100, 7)}
    </g>`,

  'ring-nebula': (u) => `
    ${sky(u, '#151b48', '#05071c')}
    <defs>
      <radialGradient id="r${u}">
        <stop offset="0" stop-color="#bff3ff"/>
        <stop offset=".45" stop-color="#4fb5ff"/>
        <stop offset=".62" stop-color="#9be06b"/>
        <stop offset=".75" stop-color="#ffb347"/>
        <stop offset=".88" stop-color="#ff5a3c"/>
        <stop offset="1" stop-color="#ff3a3a" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g clip-path="url(#s${u})">
      ${stars()}
      <ellipse cx="100" cy="100" rx="68" ry="58" fill="url(#r${u})" transform="rotate(-20 100 100)"/>
      <ellipse cx="100" cy="100" rx="50" ry="41" fill="none" stroke="#ff7a3c" stroke-width="10" opacity=".55" transform="rotate(-20 100 100)"/>
      <ellipse cx="100" cy="100" rx="26" ry="21" fill="#7cd0ff" opacity=".5" transform="rotate(-20 100 100)"/>
      <circle cx="100" cy="100" r="4" fill="#fff"/>
    </g>`,

  'pillars-of-creation': (u) => `
    ${sky(u, '#2f8f94', '#0b2a3a')}
    <defs>
      ${glow(`t${u}`, '#9ff5e0', 0.8)}
      <linearGradient id="p${u}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e3a46a"/>
        <stop offset=".25" stop-color="#9a5a34"/>
        <stop offset="1" stop-color="#4a2a1c"/>
      </linearGradient>
    </defs>
    <g clip-path="url(#s${u})">
      <circle cx="110" cy="80" r="70" fill="url(#t${u})"/>
      ${stars([[40, 70, 1.6], [150, 40, 1.6], [170, 110, 1.4], [120, 160, 1.3], [80, 40, 1.2], [160, 150, 1.4]])}
      <path d="M44 190 C46 150 40 120 46 96 C50 80 46 64 56 56 C68 52 74 62 72 78 C70 96 80 120 78 150 L82 190 Z" fill="url(#p${u})"/>
      <path d="M90 190 C94 160 90 140 96 122 C100 108 98 96 106 92 C116 90 120 100 116 114 C112 132 122 156 124 190 Z" fill="url(#p${u})"/>
      <path d="M134 190 C136 170 132 156 138 142 C142 132 148 128 154 134 C158 142 152 156 156 172 L160 190 Z" fill="url(#p${u})"/>
      <path d="M52 60 C58 54 66 56 68 62" stroke="#ffe2b0" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M100 96 C104 92 110 92 112 96" stroke="#ffe2b0" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M142 136 C146 132 150 132 152 136" stroke="#ffe2b0" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${sparkle(128, 56, 6)}${sparkle(66, 120, 4, '#ffe9c0')}
    </g>`,

  // ---------- galaxies ----------

  'spiral-galaxy': (u) => `
    ${sky(u, '#1d2266', '#070a24')}
    <defs>
      ${glow(`a${u}`, '#8fb4ff', 0.9)}
      <radialGradient id="o${u}"><stop offset="0" stop-color="#fffbe6"/><stop offset=".5" stop-color="#ffe08a"/><stop offset="1" stop-color="#ffcf6b" stop-opacity="0"/></radialGradient>
    </defs>
    <g clip-path="url(#s${u})">
      ${stars()}
      <circle cx="100" cy="100" r="70" fill="url(#a${u})" opacity=".6"/>
      <g fill="none" stroke-linecap="round" transform="rotate(-20 100 100)">
        ${[0, 120, 240]
          .map(
            (r) => `<g transform="rotate(${r} 100 100)">
          <path d="M100 100 C122 84 146 96 146 118 C146 146 116 164 86 156 C64 150 48 132 44 112" stroke="#6f98ff" stroke-width="14" opacity=".45"/>
          <path d="M100 100 C122 84 146 96 146 118 C146 146 116 164 86 156 C64 150 48 132 44 112" stroke="#dbe8ff" stroke-width="5"/>
          <circle cx="132" cy="148" r="3" fill="#ff8fc8" stroke="none"/><circle cx="58" cy="140" r="2.5" fill="#ff8fc8" stroke="none"/>
        </g>`,
          )
          .join('')}
      </g>
      <circle cx="100" cy="100" r="30" fill="url(#o${u})"/>
      <circle cx="100" cy="100" r="8" fill="#fffbe8"/>
    </g>`,

  'ring-galaxy': (u) => `
    ${sky(u, '#141a4a', '#05071c')}
    <defs>
      <radialGradient id="o${u}"><stop offset="0" stop-color="#fff8d8"/><stop offset=".55" stop-color="#ffd25c"/><stop offset="1" stop-color="#ffb030" stop-opacity="0"/></radialGradient>
      <radialGradient id="r${u}">
        <stop offset=".6" stop-color="#4f8cff" stop-opacity="0"/>
        <stop offset=".74" stop-color="#6fb2ff" stop-opacity=".9"/>
        <stop offset=".82" stop-color="#d4ecff"/>
        <stop offset=".9" stop-color="#6fb2ff" stop-opacity=".8"/>
        <stop offset="1" stop-color="#4f8cff" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g clip-path="url(#s${u})">
      ${stars()}
      <circle cx="100" cy="100" r="76" fill="url(#r${u})"/>
      ${Array.from({ length: 14 }, (_, i) => {
        const a = (i * 360) / 14 + 8;
        const x = 100 + 62 * Math.cos((a * Math.PI) / 180);
        const y = 100 + 62 * Math.sin((a * Math.PI) / 180);
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i % 3 ? 2 : 3}" fill="#fff"/>`;
      }).join('')}
      <circle cx="100" cy="100" r="30" fill="url(#o${u})"/>
      <circle cx="100" cy="100" r="9" fill="#fffbe8"/>
    </g>`,

  'milky-way': (u) => `
    ${sky(u, '#1b1f52', '#06081e')}
    <defs>
      <linearGradient id="m${u}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#b9c8ff" stop-opacity="0"/>
        <stop offset=".3" stop-color="#c9b8ff" stop-opacity=".55"/>
        <stop offset=".5" stop-color="#fff4dc" stop-opacity=".95"/>
        <stop offset=".7" stop-color="#ffc9a8" stop-opacity=".55"/>
        <stop offset="1" stop-color="#b9c8ff" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <g clip-path="url(#s${u})">
      ${stars()}
      <g transform="rotate(-35 100 100)">
        <rect x="0" y="62" width="200" height="76" fill="url(#m${u})"/>
        <path d="M10 104 C40 96 60 110 90 100 C120 92 140 108 190 98" stroke="#3a2a4a" stroke-width="6" fill="none" opacity=".55" stroke-linecap="round"/>
        ${Array.from({ length: 40 }, (_, i) => {
          const x = 14 + ((i * 37) % 172);
          const y = 100 + Math.sin(i * 2.3) * 22 * Math.cos(i * 0.7);
          return `<circle cx="${x}" cy="${y.toFixed(1)}" r="${(0.8 + ((i * 7) % 5) * 0.35).toFixed(2)}" fill="#fff"/>`;
        }).join('')}
      </g>
      ${sparkle(60, 52, 7)}${sparkle(148, 150, 6)}${sparkle(150, 56, 5, '#ffe9a8')}
    </g>`,

  'black-hole': (u) => `
    ${sky(u, '#1a1030', '#050308')}
    <defs>
      <radialGradient id="r${u}">
        <stop offset=".42" stop-color="#ff6a00" stop-opacity="0"/>
        <stop offset=".5" stop-color="#fff0b0"/>
        <stop offset=".62" stop-color="#ffb02e"/>
        <stop offset=".8" stop-color="#e8530e" stop-opacity=".8"/>
        <stop offset="1" stop-color="#8a1e00" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g clip-path="url(#s${u})">
      ${stars()}
      <circle cx="100" cy="100" r="76" fill="url(#r${u})"/>
      <path d="M72 64 A40 40 0 0 1 150 92" stroke="#fff6d0" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
      <circle cx="100" cy="100" r="34" fill="#000"/>
    </g>`,

  'star-cluster': (u) => `
    ${sky(u, '#1a2a6e', '#060a26')}
    <defs>${glow(`h${u}`, '#7fb4ff', 0.5)}${glow(`w${u}`, '#e6f2ff', 1)}</defs>
    <g clip-path="url(#s${u})">
      ${stars()}
      <circle cx="100" cy="100" r="74" fill="url(#h${u})"/>
      ${(
        [
          [70, 72, 13], [116, 60, 11], [138, 100, 14], [96, 108, 16], [62, 124, 10], [118, 142, 11], [150, 66, 8], [82, 150, 7],
        ] as [number, number, number][]
      )
        .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r * 2}" fill="url(#w${u})"/>${sparkle(x, y, r, '#eaf4ff')}<circle cx="${x}" cy="${y}" r="${r * 0.3}" fill="#fff"/>`)
        .join('')}
    </g>`,
};

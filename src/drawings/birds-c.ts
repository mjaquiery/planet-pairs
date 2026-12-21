import { cheek, eye, smile, type Drawing } from '../cartoon-parts';
import type { PictureId } from '../objects';

/** Shared scenery bits. */
const branch = (y = 166) => `<path d="M24 ${y + 4} L176 ${y - 4}" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>`;
const grass = `<path d="M22 180 L178 180" stroke="#7cb342" stroke-width="8" stroke-linecap="round"/>
    <path d="M40 180 l-4 -10 M46 180 l2 -11 M150 180 l-3 -10 M157 180 l3 -11" stroke="#7cb342" stroke-width="4" stroke-linecap="round"/>`;
const water = (y: number) =>
  `<path d="M20 ${y} Q40 ${y - 10} 60 ${y} T100 ${y} T140 ${y} T180 ${y}" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>`;
const sand = `<path d="M18 180 Q100 170 182 180" stroke="#e0b97a" stroke-width="10" fill="none" stroke-linecap="round"/>`;
/** Eye with a coloured surround, so it shows up on dark feathers. */
const darkEye = (x: number, y: number, r = 6, ring = '#fff') =>
  `<circle cx="${x}" cy="${y}" r="${r + 3}" fill="${ring}"/>${eye(x, y, r)}`;
/** Mirror some markup across the vertical centre line. */
const flip = (s: string) => `<g transform="translate(200 0) scale(-1 1)">${s}</g>`;
/** Little dabs (spots / flecks) at the given points. */
const dabs = (pts: number[][], fill: string, rx = 3, ry = 3) =>
  pts.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`).join('');
const flecks = (pts: number[][], colour: string) =>
  pts.map(([x, y]) => `<path d="M${x - 4} ${y} q4 -4 8 0" stroke="${colour}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`).join('');

export const BIRDS_C: Partial<Record<PictureId, Drawing>> = {
  'snowy-owl': () => `
    <ellipse cx="46" cy="120" rx="16" ry="42" fill="#fafafa" stroke="#e0e0e0" stroke-width="3" transform="rotate(12 46 120)"/>
    <ellipse cx="154" cy="120" rx="16" ry="42" fill="#fafafa" stroke="#e0e0e0" stroke-width="3" transform="rotate(-12 154 120)"/>
    <ellipse cx="100" cy="110" rx="60" ry="70" fill="#fff" stroke="#e0e0e0" stroke-width="3"/>
    ${flecks([[72, 128], [94, 136], [116, 128], [134, 142], [80, 150], [104, 156], [124, 162], [62, 144], [140, 124], [88, 170], [112, 172], [40, 110], [48, 134], [160, 110], [152, 134], [84, 48], [114, 46], [100, 40]], '#37474f')}
    <ellipse cx="100" cy="84" rx="46" ry="32" fill="#fff" stroke="#eceff1" stroke-width="3"/>
    <circle cx="80" cy="82" r="14" fill="#ffd600"/><circle cx="120" cy="82" r="14" fill="#ffd600"/>
    ${eye(80, 82, 8)}${eye(120, 82, 8)}
    <path d="M94 96 L106 96 L100 108 Z" fill="#37474f"/>
    ${cheek(68, 104)}${cheek(132, 104)}
    <ellipse cx="82" cy="178" rx="14" ry="8" fill="#fff" stroke="#e0e0e0" stroke-width="3"/>
    <ellipse cx="118" cy="178" rx="14" ry="8" fill="#fff" stroke="#e0e0e0" stroke-width="3"/>
    <path d="M74 184 v4 M82 185 v4 M90 184 v4 M110 184 v4 M118 185 v4 M126 184 v4" stroke="#37474f" stroke-width="3" stroke-linecap="round"/>`,

  'barn-owl': () => `
    ${branch(172)}
    <ellipse cx="54" cy="128" rx="16" ry="38" fill="#d39a52" transform="rotate(12 54 128)"/>
    <ellipse cx="146" cy="128" rx="16" ry="38" fill="#d39a52" transform="rotate(-12 146 128)"/>
    ${dabs([[50, 112], [56, 132], [48, 146], [150, 112], [144, 132], [152, 146]], '#90a4ae', 2.5, 2.5)}
    <ellipse cx="100" cy="128" rx="48" ry="46" fill="#e6b46a"/>
    <ellipse cx="100" cy="140" rx="32" ry="34" fill="#fffaf0"/>
    ${dabs([[90, 130], [108, 136], [96, 150], [114, 154], [86, 160], [104, 166]], '#bf8a4a', 1.8, 1.8)}
    <ellipse cx="100" cy="76" rx="58" ry="50" fill="#e6b46a"/>
    ${dabs([[64, 46], [80, 36], [120, 36], [136, 46], [100, 30]], '#90a4ae', 2.5, 2.5)}
    <path d="M100 60 C88 36 46 38 48 76 C50 106 78 122 100 134 C122 122 150 106 152 76 C154 38 112 36 100 60 Z" fill="#fffdf7" stroke="#c98a3c" stroke-width="5"/>
    <path d="M100 62 L100 92" stroke="#f3dfc0" stroke-width="6" stroke-linecap="round"/>
    ${eye(78, 80, 9)}${eye(122, 80, 9)}
    <path d="M94 94 Q100 112 106 94 Z" fill="#f2b8a0"/>
    ${cheek(72, 104)}${cheek(128, 104)}
    <path d="M84 170 v8 M92 170 v8 M108 170 v8 M116 170 v8" stroke="#bdbdbd" stroke-width="5" stroke-linecap="round"/>`,

  'great-tit': () => `
    ${branch(170)}
    <path d="M88 156 L82 190 L118 190 L112 156 Z" fill="#546e7a"/>
    <ellipse cx="56" cy="126" rx="18" ry="38" fill="#78909c" transform="rotate(14 56 126)"/>
    <ellipse cx="144" cy="126" rx="18" ry="38" fill="#78909c" transform="rotate(-14 144 126)"/>
    <path d="M48 112 L62 140 M152 112 L138 140" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="100" cy="124" rx="46" ry="46" fill="#ffd600"/>
    <path d="M62 104 C70 92 84 88 92 92 L80 104 Z M138 104 C130 92 116 88 108 92 L120 104 Z" fill="#9ccc65"/>
    <path d="M88 96 L112 96 L106 164 Q100 172 94 164 Z" fill="#212121"/>
    <circle cx="100" cy="68" r="40" fill="#212121"/>
    <ellipse cx="78" cy="82" rx="16" ry="13" fill="#fff"/>
    <ellipse cx="122" cy="82" rx="16" ry="13" fill="#fff"/>
    ${darkEye(84, 62, 6)}${darkEye(116, 62, 6)}
    <path d="M94 80 L106 80 L100 90 Z" fill="#90a4ae"/>
    <path d="M90 168 v8 M110 168 v8" stroke="#78909c" stroke-width="4" stroke-linecap="round"/>`,

  'long-tailed-tit': () => `
    <path d="M60 136 L184 126" stroke="#8d6e63" stroke-width="9" stroke-linecap="round"/>
    <path d="M86 100 C60 124 36 152 16 178 L30 186 C52 160 76 136 100 114 Z" fill="#fff" stroke="#e0e0e0" stroke-width="2"/>
    <path d="M90 106 C66 128 44 154 24 178 L28 181 C50 158 72 134 96 112 Z" fill="#212121"/>
    <path d="M112 122 v10 M128 122 v10" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/>
    <circle cx="118" cy="88" r="44" fill="#fafafa"/>
    <path d="M90 122 C76 110 74 90 84 76 C96 86 112 100 138 104 C140 120 116 132 90 122 Z" fill="#f8bbd0"/>
    <path d="M76 84 C80 60 100 46 122 44 C112 52 106 62 110 74 C98 82 86 84 76 84 Z" fill="#212121"/>
    <path d="M78 92 C90 84 110 86 124 96 C108 100 92 102 78 92 Z" fill="#424242"/>
    <path d="M84 100 C96 96 110 98 120 104" stroke="#f48fb1" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M110 74 C116 60 136 54 150 62" stroke="#212121" stroke-width="10" fill="none" stroke-linecap="round"/>
    ${darkEye(140, 80, 6, '#ffcc80')}
    <path d="M160 82 L170 86 L160 90 Z" fill="#212121"/>
    ${cheek(144, 98)}`,

  greenfinch: () => `
    ${branch()}
    <path d="M88 150 v14 M108 150 v14" stroke="#c9a3a3" stroke-width="4" stroke-linecap="round"/>
    <path d="M52 116 L16 132 L24 106 Z" fill="#558b2f"/>
    <path d="M50 116 L20 128" stroke="#ffeb3b" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="98" cy="118" rx="52" ry="38" fill="#9ccc65"/>
    <ellipse cx="108" cy="132" rx="38" ry="20" fill="#c5e1a5"/>
    <path d="M46 114 C52 88 86 82 108 94 C104 120 84 136 58 138 C50 132 46 124 46 114 Z" fill="#689f38"/>
    <path d="M46 118 C50 126 54 134 60 138 L76 134 C64 128 54 120 46 118 Z" fill="#78909c"/>
    <path d="M54 108 C70 102 88 100 104 96" stroke="#ffeb3b" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="126" cy="76" r="34" fill="#8bc34a"/>
    <path d="M128 76 L146 74" stroke="#558b2f" stroke-width="6" stroke-linecap="round"/>
    ${eye(134, 70, 6)}
    <path d="M150 62 L178 76 L150 90 Z" fill="#f8bbd0"/>
    <path d="M150 76 L176 76" stroke="#d48aa3" stroke-width="2"/>
    ${cheek(134, 92)}`,

  nuthatch: () => `
    <path d="M18 14 L18 190 L52 190 L52 14 Z" fill="#8d6e63"/>
    <path d="M28 30 q6 14 0 28 M40 80 q-6 16 0 30 M30 130 q6 14 0 30" stroke="#6d4c41" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M50 78 L64 82 M50 66 L60 76 M50 104 L66 104 M50 116 L62 108" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/>
    <g transform="rotate(62 108 100)">
      <path d="M58 100 L22 92 L28 112 L58 112 Z" fill="#546e7a"/>
      <ellipse cx="102" cy="108" rx="54" ry="34" fill="#ffb74d"/>
      <path d="M48 106 C52 80 92 70 132 76 C152 80 166 92 168 104 C128 100 88 104 48 106 Z" fill="#607d9b"/>
      <path d="M64 92 C80 86 96 86 110 90" stroke="#90a4ae" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="142" cy="116" rx="24" ry="14" fill="#fff"/>
      <path d="M114 98 C132 92 152 94 170 102" stroke="#212121" stroke-width="8" fill="none" stroke-linecap="round"/>
      ${darkEye(148, 96, 6)}
      <path d="M166 96 L194 104 L166 110 Z" fill="#37474f"/>
      ${cheek(144, 116)}
    </g>`,

  'song-thrush': () => `
    ${grass}
    <path d="M94 152 L90 178 M112 152 L116 178 M82 178 h14 M110 178 h14" stroke="#f48fb1" stroke-width="4" stroke-linecap="round"/>
    <path d="M62 136 L26 164 L40 172 L74 148 Z" fill="#8d6e63"/>
    <ellipse cx="100" cy="120" rx="48" ry="44" fill="#fff8e1" transform="rotate(-25 100 120)"/>
    <path d="M54 116 C54 86 80 70 106 74 C88 100 80 128 74 158 C60 148 54 132 54 116 Z" fill="#a1887f"/>
    <path d="M60 118 C64 100 74 92 86 90 C80 110 76 128 74 146 C64 140 60 130 60 118 Z" fill="#8d6e63"/>
    ${dabs([[68, 110], [72, 124], [76, 102]], '#fff3c4', 2.5, 2.5)}
    ${[
      [112, 98], [128, 100], [100, 112], [118, 114], [136, 114], [106, 128], [124, 130], [140, 128], [96, 142], [114, 144], [130, 144], [104, 158], [120, 158],
    ]
      .map(([x, y]) => `<path d="M${x - 4} ${y - 3} L${x + 4} ${y - 3} L${x} ${y + 5} Z" fill="#5d4037"/>`)
      .join('')}
    <circle cx="126" cy="66" r="30" fill="#a1887f"/>
    <path d="M110 80 C120 92 140 92 152 78 C146 70 120 70 110 80 Z" fill="#fff3e0"/>
    ${eye(134, 60, 6)}
    <path d="M152 58 L176 66 L152 74 Z" fill="#6d4c41"/>
    ${cheek(132, 82)}
    <path d="M150 180 C148 168 158 160 168 164 C178 168 176 180 166 180 Z" fill="#ffcc80"/>
    <path d="M166 172 m-4 0 a4 4 0 1 1 6 4" stroke="#a1887f" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M140 182 L178 182" stroke="#c8e6c9" stroke-width="2"/>`,

  yellowhammer: () => `
    ${branch()}
    <path d="M88 150 v14 M108 150 v14" stroke="#d7a98c" stroke-width="4" stroke-linecap="round"/>
    <path d="M52 116 L16 132 L24 106 Z" fill="#6d4c41"/>
    <path d="M50 122 L22 128" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="98" cy="118" rx="52" ry="38" fill="#ffeb3b"/>
    <path d="M90 140 l10 -4 M110 142 l10 -5 M96 128 l10 -3" stroke="#c0763e" stroke-width="3" stroke-linecap="round"/>
    <path d="M46 114 C52 88 86 82 108 94 C104 120 84 136 58 138 C50 132 46 124 46 114 Z" fill="#b5673a"/>
    <path d="M56 104 l16 -4 M54 118 l20 -6 M62 130 l20 -8 M80 96 l14 -2" stroke="#4e342e" stroke-width="4" stroke-linecap="round"/>
    <circle cx="126" cy="76" r="34" fill="#ffeb3b"/>
    <path d="M100 58 C112 46 132 44 146 50" stroke="#afb42b" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M112 86 C120 94 136 94 146 88" stroke="#afb42b" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${eye(134, 70, 6)}
    <path d="M154 70 L174 78 L154 86 Z" fill="#78909c"/>
    ${cheek(130, 96)}`,

  skylark: () => `
    <path d="M40 180 C46 160 80 156 120 160 C150 162 162 170 166 180 Z" fill="#9ccc65"/>
    <path d="M56 170 l-4 -12 M66 168 l2 -14 M140 170 l4 -12" stroke="#7cb342" stroke-width="4" stroke-linecap="round"/>
    <path d="M86 146 v14 M104 146 v14" stroke="#d7a98c" stroke-width="4" stroke-linecap="round"/>
    <path d="M52 118 L14 132 L22 106 Z" fill="#8d6e63"/>
    <path d="M50 124 L18 130" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="94" cy="120" rx="50" ry="34" fill="#f3e5cc"/>
    <path d="M114 100 l4 6 M124 106 l4 6 M110 112 l4 6" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/>
    <path d="M44 116 C50 90 84 84 104 96 C100 120 82 134 58 136 C50 130 44 124 44 116 Z" fill="#b08d65"/>
    <path d="M58 106 q6 -6 12 0 M76 100 q6 -6 12 0 M56 120 q6 -6 12 0 M74 116 q6 -6 12 0 M66 130 q6 -6 12 0" stroke="#5d4037" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M104 64 L94 26 L124 56 Z" fill="#8d6e63"/>
    <circle cx="124" cy="80" r="28" fill="#c8a97e"/>
    <path d="M106 66 l4 4 M116 60 l3 5 M104 80 l4 2" stroke="#6d4c41" stroke-width="3" stroke-linecap="round"/>
    <path d="M118 68 C126 62 138 62 146 68" stroke="#f5e6c8" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${eye(132, 76, 6)}
    <path d="M148 74 L170 70 L150 82 Z" fill="#6d4c41"/>
    <path d="M148 86 L166 92 L150 82 Z" fill="#6d4c41"/>
    <path d="M172 62 q8 12 0 24 M182 54 q12 20 0 40" stroke="#ff8a65" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${cheek(128, 96)}`,

  lapwing: () => `
    ${grass}
    <path d="M90 146 L86 178 M108 146 L112 178 M78 178 h14 M106 178 h14" stroke="#e57373" stroke-width="4" stroke-linecap="round"/>
    <path d="M52 112 L22 104 L22 126 L52 124 Z" fill="#fff"/>
    <path d="M24 106 L24 124 L34 124 L34 106 Z" fill="#212121"/>
    <ellipse cx="96" cy="118" rx="50" ry="32" fill="#fff"/>
    <path d="M52 124 C58 136 70 142 82 142 L70 128 Z" fill="#ffab40"/>
    <path d="M46 116 C50 88 96 80 132 96 C112 104 82 112 46 116 Z" fill="#1b5e20"/>
    <path d="M60 104 C78 94 100 92 116 96 C100 102 80 106 60 104 Z" fill="#7b1fa2" opacity=".55"/>
    <path d="M110 96 C122 92 140 96 146 108 C140 118 124 120 112 114 Z" fill="#212121"/>
    <path d="M118 56 C104 30 84 24 68 34" stroke="#212121" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M116 58 C104 40 92 36 80 42" stroke="#212121" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="128" cy="78" r="26" fill="#fff"/>
    <path d="M102 72 C106 54 140 50 152 70 C136 66 116 66 102 72 Z" fill="#212121"/>
    <path d="M128 88 C136 96 146 94 150 86" stroke="#212121" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${eye(136, 76, 6)}
    <path d="M152 76 L168 80 L152 86 Z" fill="#212121"/>
    ${cheek(124, 94)}`,

  oystercatcher: () => `
    ${sand}
    <path d="M150 176 C150 166 166 166 166 176 Z" fill="#ffccbc"/>
    <path d="M82 146 L80 176 M100 146 L102 176" stroke="#f48fb1" stroke-width="6" stroke-linecap="round"/>
    <path d="M48 112 L16 108 L22 128 L48 124 Z" fill="#212121"/>
    <path d="M46 118 L22 118" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="88" cy="122" rx="48" ry="32" fill="#fff"/>
    <path d="M40 120 C42 92 80 84 116 92 C130 96 134 110 126 116 C100 112 70 116 40 120 Z" fill="#212121"/>
    <path d="M50 114 C70 108 92 108 112 110" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="118" cy="80" r="28" fill="#212121"/>
    <circle cx="126" cy="74" r="10" fill="#e53935"/>
    ${eye(126, 74, 6)}
    <path d="M140 76 L186 92 L184 98 L140 92 Z" fill="#ff6d00"/>
    <circle cx="124" cy="94" r="5" fill="#ff6f91" opacity=".45"/>`,

  curlew: () => `
    ${water(178)}
    <path d="M80 136 L74 176 M96 136 L100 176" stroke="#78909c" stroke-width="5" stroke-linecap="round"/>
    <path d="M44 104 L14 108 L24 124 L48 118 Z" fill="#a1887f"/>
    <path d="M18 112 l10 2 M22 118 l10 0" stroke="#6d4c41" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="86" cy="110" rx="48" ry="32" fill="#e8d3b0"/>
    <path d="M70 128 l6 -4 M88 132 l6 -4 M104 126 l6 -4 M118 112 l6 -4 M108 104 l6 -4" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/>
    <path d="M40 106 C44 82 80 76 106 86 C102 108 84 122 58 124 C48 120 40 114 40 106 Z" fill="#a1887f"/>
    <path d="M52 98 q6 -6 12 0 M70 92 q6 -6 12 0 M54 110 q6 -6 12 0 M72 106 q6 -6 12 0 M88 100 q6 -6 12 0" stroke="#5d4037" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <circle cx="116" cy="68" r="24" fill="#d7bf98"/>
    <path d="M104 56 l4 4 M114 50 l3 5 M100 68 l4 2" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/>
    <path d="M134 64 C164 62 182 86 186 126 L180 128 C174 96 160 78 136 76 Z" fill="#5d4037"/>
    ${eye(122, 64, 6)}
    ${cheek(116, 80)}`,

  avocet: () => `
    ${water(178)}
    <path d="M80 126 L72 174 M96 126 L102 174" stroke="#64b5f6" stroke-width="5" stroke-linecap="round"/>
    <path d="M44 104 L18 110 L26 118 L46 114 Z" fill="#fff" stroke="#cfd8dc" stroke-width="2"/>
    <ellipse cx="86" cy="106" rx="48" ry="26" fill="#fff" stroke="#e0e0e0" stroke-width="2"/>
    <path d="M44 100 C60 92 84 90 108 94" stroke="#212121" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M60 116 C76 120 96 118 112 110" stroke="#212121" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M40 104 L22 112 L40 112 Z" fill="#212121"/>
    <path d="M112 98 C126 84 126 70 128 60" stroke="#fff" stroke-width="20" fill="none" stroke-linecap="round"/>
    <circle cx="132" cy="54" r="20" fill="#fff"/>
    <path d="M114 50 C114 30 146 28 152 48 C140 42 126 44 122 56 C120 70 124 84 118 98 C108 84 112 64 114 50 Z" fill="#212121"/>
    ${darkEye(136, 52, 5)}
    <path d="M150 58 C166 60 178 54 186 40 C178 60 166 66 150 64 Z" fill="#212121"/>
    ${cheek(136, 66)}`,

  cormorant: () => {
    const wing = `<path d="M88 92 C66 66 36 58 14 66 L24 76 L14 84 L28 90 L18 100 L34 104 L26 114 L44 116 L40 126 L60 124 C72 120 82 114 90 112 Z" fill="#263238"/>
      <path d="M82 96 C66 82 46 76 30 78 M84 104 C68 96 52 94 36 96 M84 110 C70 106 58 106 46 110" stroke="#4e6b5e" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    return `
    <path d="M28 186 C32 164 60 154 100 154 C140 154 168 164 172 186 Z" fill="#90a4ae"/>
    <path d="M50 174 C70 166 90 166 108 170" stroke="#b0bec5" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${wing}${flip(wing)}
    <path d="M86 150 L80 162 L96 160 M110 150 L108 162 L122 160" stroke="#212121" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M92 140 L88 162 L112 162 L108 140 Z" fill="#1c262b"/>
    <ellipse cx="100" cy="112" rx="28" ry="40" fill="#212121"/>
    <path d="M100 82 C98 70 98 64 102 56" stroke="#212121" stroke-width="20" fill="none" stroke-linecap="round"/>
    <circle cx="104" cy="50" r="20" fill="#212121"/>
    <path d="M102 62 C108 70 118 70 124 62 L118 56 Z" fill="#ffb300"/>
    <path d="M90 60 C94 70 104 72 108 66" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${darkEye(110, 44, 5, '#26a69a')}
    <path d="M120 48 L148 52 C152 54 152 60 146 60 L146 56 L120 58 Z" fill="#78909c"/>`;
  },

  gannet: () => `
    ${water(178)}
    <path d="M30 172 C34 156 60 150 100 150 C140 150 164 158 170 172 Z" fill="#78909c"/>
    <path d="M84 150 L80 160 L94 158 M106 150 L104 160 L118 158" stroke="#455a64" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M50 118 L14 128 L24 104 Z" fill="#fff" stroke="#cfd8dc" stroke-width="2"/>
    <ellipse cx="94" cy="116" rx="52" ry="36" fill="#fff" stroke="#e0e0e0" stroke-width="2"/>
    <path d="M44 112 C52 92 88 88 112 98 C104 118 80 130 54 130 C46 126 42 120 44 112 Z" fill="#f5f5f5" stroke="#cfd8dc" stroke-width="2"/>
    <path d="M44 112 C46 120 50 126 56 130 L30 136 Z" fill="#212121"/>
    <path d="M110 98 C118 86 120 76 122 68" stroke="#fff" stroke-width="30" fill="none" stroke-linecap="round"/>
    <circle cx="126" cy="60" r="28" fill="#ffd54f"/>
    <path d="M100 60 C104 40 140 32 152 52 C136 48 116 52 100 60 Z" fill="#ffca28"/>
    <path d="M148 52 L190 68 L148 78 Z" fill="#b0bec5"/>
    <path d="M148 64 L188 68" stroke="#546e7a" stroke-width="2"/>
    <path d="M150 52 L134 62 L150 78" stroke="#212121" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="132" cy="56" r="9" fill="#bbdefb"/>
    ${eye(132, 56, 5.5)}
    ${cheek(124, 76)}`,

  tern: () => `
    ${water(180)}<g transform="translate(100 104) scale(1.12) translate(-100 -100)">
    <path d="M66 98 L14 74 L36 100 L14 120 Z" fill="#fff" stroke="#cfd8dc" stroke-width="2"/>
    <path d="M96 94 C84 76 70 60 58 50 C78 54 98 66 112 90 Z" fill="#b0bec5"/>
    <ellipse cx="98" cy="100" rx="46" ry="19" fill="#fff" stroke="#e0e0e0" stroke-width="2"/>
    <path d="M86 96 C90 66 112 36 148 18 C136 44 122 72 110 98 Z" fill="#cfd8dc" stroke="#b0bec5" stroke-width="2"/>
    <path d="M136 26 C140 22 144 20 148 18 C144 26 140 34 136 40 Z" fill="#37474f"/>
    <circle cx="140" cy="96" r="16" fill="#fff"/>
    <path d="M124 94 C126 78 150 76 156 92 C146 88 136 88 124 94 Z" fill="#212121"/>
    ${darkEye(144, 92, 4.5)}
    <path d="M154 92 L178 99 L154 104 Z" fill="#e53935"/>
    <path d="M170 97 L178 99 L170 101.5 Z" fill="#212121"/>
    ${cheek(140, 106)}</g>`,

  moorhen: () => `
    <ellipse cx="100" cy="178" rx="70" ry="10" fill="#66bb6a"/>
    <path d="M100 178 L120 170" stroke="#43a047" stroke-width="3"/>
    <path d="M86 140 L82 176 M108 140 L114 176" stroke="#c0ca33" stroke-width="5" stroke-linecap="round"/>
    <path d="M60 176 L82 176 L100 172 M68 180 L82 176 M100 176 L114 176 L136 172 M108 182 L114 176 L130 182" stroke="#c0ca33" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M54 108 L22 78 L30 100 L50 120 Z" fill="#37474f"/>
    <path d="M26 82 L34 100 L44 106 L40 92 Z" fill="#fff"/>
    <ellipse cx="94" cy="116" rx="48" ry="32" fill="#37474f"/>
    <path d="M48 108 C56 86 92 80 120 92 C108 110 76 114 48 108 Z" fill="#5d4037"/>
    <path d="M60 128 C76 120 100 118 118 120" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="130" cy="74" r="26" fill="#37474f"/>
    <path d="M142 54 C152 52 158 60 156 70 L146 72 Z" fill="#e53935"/>
    <path d="M150 66 L176 76 L150 84 Z" fill="#e53935"/>
    <path d="M166 72 L176 76 L166 80 Z" fill="#ffd600"/>
    ${darkEye(136, 70, 5, '#e57373')}
    ${cheek(130, 90)}`,

  coot: () => `
    ${water(176)}
    <path d="M24 176 C30 140 60 122 100 124 C134 126 156 142 162 170 Z" fill="#212121"/>
    <path d="M24 176 C40 168 60 166 80 170" stroke="#37474f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M60 140 C76 130 100 128 120 132" stroke="#37474f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M118 132 C124 112 124 100 122 92" stroke="#212121" stroke-width="30" fill="none" stroke-linecap="round"/>
    <circle cx="124" cy="78" r="32" fill="#212121"/>
    <path d="M140 46 C154 44 160 56 156 70 L144 70 Z" fill="#fff"/>
    <path d="M148 66 L182 82 L148 94 Z" fill="#fff" stroke="#e0e0e0" stroke-width="2"/>
    <path d="M152 80 L180 82" stroke="#e0e0e0" stroke-width="2"/>
    ${darkEye(130, 72, 6, '#e53935')}
    ${smile(120, 98, 6)}
    ${cheek(116, 96)}`,

  'mandarin-duck': () => `
    ${water(178)}
    <path d="M38 146 L16 126 L26 152 Z" fill="#5d4037"/>
    <path d="M28 150 C28 124 60 112 100 114 C132 116 150 132 152 154 C150 168 132 172 100 172 C60 172 28 166 28 150 Z" fill="#d7a86e"/>
    <path d="M40 152 C62 142 88 142 110 150" stroke="#bf8a4a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M62 122 C70 94 84 70 102 56 C110 74 108 100 98 122 Z" fill="#ff7043"/>
    <path d="M70 120 C78 98 88 80 100 66 M82 121 C88 102 96 84 102 70" stroke="#e64a19" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M62 122 C70 94 84 70 102 56" stroke="#fff" stroke-width="3" fill="none"/>
    <path d="M120 120 C146 120 160 140 156 160 C144 166 130 164 120 156 C114 144 114 130 120 120 Z" fill="#6a1b9a"/>
    <path d="M112 124 C108 138 108 150 114 160" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M104 126 C100 138 100 150 106 160" stroke="#212121" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M112 90 C110 110 122 126 140 126 C150 124 156 114 154 100 Z" fill="#ff8f00"/>
    <path d="M118 104 L132 122 M126 100 L140 120 M136 100 L148 116" stroke="#e65100" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="134" cy="76" r="28" fill="#fff3e0"/>
    <path d="M106 76 C102 50 132 40 152 54 C138 54 124 62 106 76 Z" fill="#2e7d32"/>
    <path d="M108 74 C94 72 84 62 80 50 C96 54 114 56 128 60 Z" fill="#6a1b9a"/>
    <path d="M112 74 C118 60 142 58 154 68 C142 68 130 70 112 74 Z" fill="#fff"/>
    ${eye(142, 72, 5)}
    <path d="M158 78 L180 86 L158 94 Z" fill="#e53935"/>
    <circle cx="178" cy="86" r="3" fill="#ffccbc"/>
    ${cheek(138, 92)}`,

  grebe: () => `
    ${water(178)}<g transform="translate(96 108) scale(1.12) translate(-100 -100)">
    <path d="M24 160 C24 140 60 130 100 134 C130 136 146 146 148 164 C140 172 110 174 80 172 C50 170 24 168 24 160 Z" fill="#6d4c41"/>
    <path d="M36 160 C60 150 100 150 136 158 C120 166 80 168 36 160 Z" fill="#d7a86e"/>
    <path d="M118 144 C126 120 124 100 126 82" stroke="#5d4037" stroke-width="26" fill="none" stroke-linecap="round"/>
    <path d="M126 144 C134 120 134 100 136 84" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round"/>
    <path d="M104 64 C92 76 96 104 118 108 C128 108 136 98 134 88 C124 88 112 80 104 64 Z" fill="#e65100"/>
    <path d="M104 64 C96 72 96 90 102 100" stroke="#212121" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="132" cy="64" r="20" fill="#fff"/>
    <path d="M112 58 C114 42 144 38 152 56 C140 50 126 50 112 58 Z" fill="#212121"/>
    <path d="M118 46 L98 22 L126 40 Z M128 42 L114 14 L140 40 Z" fill="#212121"/>
    ${darkEye(138, 60, 5, '#e53935')}
    <path d="M150 60 L176 66 L150 72 Z" fill="#f48fb1"/>
    ${cheek(136, 76)}</g>`,

  'red-kite': () => {
    const wing = `<path d="M88 92 C70 70 44 58 12 66 L22 74 L12 82 L24 88 L16 96 L30 98 L26 106 C50 108 72 112 90 116 Z" fill="#b5532a"/>
      <path d="M88 96 C72 84 56 80 44 82 C58 92 74 102 90 110 Z" fill="#d97a45"/>
      <ellipse cx="42" cy="82" rx="12" ry="7" fill="#f5f5f5" transform="rotate(10 42 82)"/>
      <path d="M12 66 L22 74 L12 82 L24 88 L16 96 L30 98 L26 82 Z" fill="#212121"/>`;
    return `
    ${wing}${flip(wing)}
    <path d="M86 128 L66 186 L100 160 L134 186 L114 128 Z" fill="#e8743b"/>
    <path d="M84 140 L74 178 M116 140 L126 178" stroke="#c75a26" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="100" cy="106" rx="20" ry="34" fill="#c0612f"/>
    <path d="M94 96 v8 M106 100 v8 M98 114 v8 M104 122 v6" stroke="#7a3b1a" stroke-width="3" stroke-linecap="round"/>
    <circle cx="100" cy="64" r="18" fill="#cfd8dc"/>
    ${eye(93, 62, 4.5)}${eye(107, 62, 4.5)}
    <path d="M95 70 L105 70 L100 80 Z" fill="#ffca28"/>
    <path d="M100 78 L100 82" stroke="#37474f" stroke-width="3" stroke-linecap="round"/>`;
  },

  buzzard: () => `
    <path d="M70 150 L130 150 L130 192 L70 192 Z" fill="#8d6e63"/>
    <path d="M66 144 L134 144 L134 154 L66 154 Z" fill="#6d4c41"/>
    <path d="M84 166 v18 M110 162 v22" stroke="#6d4c41" stroke-width="3" stroke-linecap="round"/>
    <path d="M70 120 L50 182 L76 186 L92 130 Z" fill="#6d4c41"/>
    <path d="M60 154 L80 158 M56 168 L76 172" stroke="#a1887f" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="100" cy="110" rx="42" ry="46" fill="#795548"/>
    <path d="M70 116 C84 126 112 128 132 116 C134 104 130 96 124 90 C112 100 90 102 76 98 C70 102 68 110 70 116 Z" fill="#efe0cc"/>
    <path d="M86 108 l4 4 M100 112 l4 4 M114 108 l4 4" stroke="#a1887f" stroke-width="3" stroke-linecap="round"/>
    <path d="M58 92 C54 120 64 146 90 152 C92 126 82 104 58 92 Z" fill="#5d4037"/>
    <path d="M64 110 q8 -4 12 2 M66 124 q8 -4 14 2 M72 138 q8 -4 12 2" stroke="#a1887f" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M88 150 L84 146 M96 150 L96 144 M110 150 L112 144 M118 150 L122 146" stroke="#ffca28" stroke-width="5" stroke-linecap="round"/>
    <circle cx="116" cy="58" r="30" fill="#8d6e63"/>
    <path d="M112 74 C120 84 136 82 140 72 C130 74 120 72 112 74 Z" fill="#efe0cc"/>
    ${darkEye(124, 52, 6, '#ffe082')}
    <path d="M140 50 L148 48 L148 64 L140 62 Z" fill="#ffca28"/>
    <path d="M146 46 C162 46 166 62 156 72 C154 66 150 62 146 62 Z" fill="#37474f"/>
    ${cheek(124, 70)}`,

  kestrel: () => `
    ${grass}
    <path d="M84 132 L42 160 L50 178 L68 182 L94 144 Z" fill="#90a4ae"/>
    <path d="M44 164 L52 176 L70 178" stroke="#212121" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M96 100 C76 72 58 46 30 24 C44 56 58 84 84 112 Z" fill="#8d4a26"/>
    <path d="M30 24 C36 30 42 36 46 42 L40 46 C36 38 33 30 30 24 Z" fill="#212121"/>
    <ellipse cx="104" cy="114" rx="42" ry="28" fill="#ffe0b2" transform="rotate(-40 104 114)"/>
    ${dabs([[96, 126], [110, 122], [102, 138], [120, 112], [88, 140]], '#5d4037', 2.5, 2.5)}
    <path d="M92 104 C88 70 86 44 76 16 C98 40 112 70 116 100 Z" fill="#c1652f"/>
    <path d="M76 16 C80 22 84 30 86 38 L94 32 C90 26 84 20 76 16 Z" fill="#212121"/>
    ${dabs([[92, 80], [98, 60], [104, 88], [90, 46], [98, 98]], '#3e2723', 3, 3)}
    <circle cx="138" cy="80" r="26" fill="#90a4ae"/>
    <path d="M120 90 C128 104 146 108 156 98 C146 94 134 92 120 90 Z" fill="#fff3e0"/>
    <path d="M138 90 L134 104" stroke="#37474f" stroke-width="5" stroke-linecap="round"/>
    ${darkEye(146, 76, 6, '#ffe082')}
    <path d="M160 80 C172 80 176 92 168 100 C166 96 164 94 160 94 Z" fill="#37474f"/>
    <path d="M157 80 L162 80 L162 94 L157 94 Z" fill="#ffca28"/>
    ${cheek(136, 98)}`,

  osprey: () => {
    const wing = `<path d="M90 92 C76 58 50 40 16 52 L26 60 L16 66 L28 72 L20 80 L34 82 L30 90 C54 92 74 104 92 116 Z" fill="#fafafa" stroke="#e0e0e0" stroke-width="2"/>
      <path d="M90 92 C76 58 50 40 16 52 C44 50 66 62 82 88 Z" fill="#5d4037"/>
      <path d="M16 52 L26 60 L16 66 L28 72 L20 80 L34 82 L30 90 L34 66 Z" fill="#4e342e"/>
      <ellipse cx="60" cy="70" rx="8" ry="5" fill="#4e342e" transform="rotate(20 60 70)"/>`;
    return `
    ${wing}${flip(wing)}
    <path d="M90 136 L84 164 L116 164 L110 136 Z" fill="#eceff1"/>
    <path d="M86 156 h28" stroke="#8d6e63" stroke-width="3"/>
    <ellipse cx="100" cy="112" rx="22" ry="32" fill="#fff"/>
    <path d="M84 96 C92 104 108 104 116 96" stroke="#a1887f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M92 140 L90 160 M108 140 L110 160" stroke="#b0bec5" stroke-width="5" stroke-linecap="round"/>
    <path d="M60 170 C76 154 114 154 128 166 L144 156 L142 182 L128 172 C112 184 76 184 60 170 Z" fill="#90caf9"/>
    <path d="M72 166 C88 160 108 160 120 166" stroke="#64b5f6" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${eye(70, 168, 3)}
    <path d="M84 162 l6 -6 l6 6 M104 162 l6 -6 l6 6" stroke="#ffca28" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="100" cy="64" r="22" fill="#fff"/>
    <path d="M80 56 C84 40 116 40 120 56 C110 50 90 50 80 56 Z" fill="#6d4c41"/>
    <path d="M78 64 L122 64" stroke="#4e342e" stroke-width="8" stroke-linecap="round"/>
    ${darkEye(91, 64, 4.5, '#ffd54f')}${darkEye(109, 64, 4.5, '#ffd54f')}
    <path d="M95 72 L105 72 L100 82 Z" fill="#37474f"/>`;
  },

  goldcrest: () => `
    <path d="M18 160 L184 150" stroke="#795548" stroke-width="8" stroke-linecap="round"/>
    ${Array.from({ length: 12 }, (_, i) => {
      const x = 26 + i * 13.5;
      const y = 160 - i * 0.6;
      return `<path d="M${x} ${y} l-8 14 M${x} ${y} l8 14 M${x + 6} ${y} l-6 -12" stroke="#2e7d32" stroke-width="3.5" stroke-linecap="round"/>`;
    }).join('')}
    <path d="M90 152 v8 M106 152 v8" stroke="#a1887f" stroke-width="4" stroke-linecap="round"/>
    <path d="M52 112 L22 128 L32 104 Z" fill="#558b2f"/>
    <circle cx="100" cy="100" r="56" fill="#aed581"/>
    <ellipse cx="108" cy="126" rx="44" ry="28" fill="#f1f8e9"/>
    <path d="M48 104 C52 78 80 70 102 80 C100 108 82 126 58 130 C50 124 46 114 48 104 Z" fill="#689f38"/>
    <path d="M56 98 C68 92 82 92 96 90 M60 110 C72 104 84 104 94 102" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M58 104 C70 98 82 98 94 96" stroke="#212121" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M78 58 C94 42 128 40 146 56" stroke="#212121" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path d="M80 56 C96 44 126 42 144 56" stroke="#ffd600" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path d="M96 48 C108 44 120 44 130 48" stroke="#ff9800" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="128" cy="80" r="12" fill="#f1f8e9"/>
    ${eye(128, 80, 8)}
    <path d="M154 82 L170 86 L154 90 Z" fill="#37474f"/>
    ${cheek(136, 100)}`,
};

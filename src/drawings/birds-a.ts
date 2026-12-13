import { cheek, eye, type Drawing } from '../cartoon-parts';
import type { PictureId } from '../objects';

/** Shared scenery bits. */
const branch = `<path d="M24 170 L176 162" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>`;
const grass = `<path d="M22 180 L178 180" stroke="#7cb342" stroke-width="8" stroke-linecap="round"/>
    <path d="M40 180 l-4 -10 M46 180 l2 -11 M150 180 l-3 -10 M157 180 l3 -11" stroke="#7cb342" stroke-width="4" stroke-linecap="round"/>`;
const water = (y: number) =>
  `<path d="M20 ${y} Q40 ${y - 10} 60 ${y} T100 ${y} T140 ${y} T180 ${y}" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>`;
/** Eye with a white surround, so it shows up on dark feathers. */
const darkEye = (x: number, y: number, r = 6, ring = '#fff') =>
  `<circle cx="${x}" cy="${y}" r="${r + 3}" fill="${ring}"/>${eye(x, y, r)}`;

export const BIRDS_A: Partial<Record<PictureId, Drawing>> = {
  'blue-tit': () => `
    ${branch}
    <path d="M86 150 v14 M106 150 v14" stroke="#78909c" stroke-width="4" stroke-linecap="round"/>
    <path d="M50 122 L18 136 L28 112 Z" fill="#1e88e5"/>
    <ellipse cx="96" cy="118" rx="52" ry="40" fill="#ffd600"/>
    <path d="M46 112 C52 86 82 80 104 90 C100 116 82 136 56 138 C48 132 44 122 46 112 Z" fill="#26a69a"/>
    <path d="M52 112 C66 106 84 108 98 98 C92 122 76 134 58 136 Z" fill="#42a5f5"/>
    <path d="M58 122 L88 112" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <circle cx="124" cy="72" r="38" fill="#fff"/>
    <path d="M88 64 C90 36 152 30 160 62 C140 54 110 52 88 64 Z" fill="#1e88e5"/>
    <path d="M88 64 C110 52 140 54 160 62" stroke="#fff" stroke-width="5" fill="none"/>
    <path d="M90 78 C112 72 136 74 160 76" stroke="#1a237e" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M90 82 C96 108 120 114 146 104" stroke="#1a237e" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M138 104 C144 112 136 118 128 112 Z" fill="#1a237e"/>
    ${darkEye(132, 76, 6)}
    <path d="M160 76 L174 82 L160 88 Z" fill="#37474f"/>
    ${cheek(126, 94)}`,

  blackbird: () => `
    ${branch}
    <path d="M90 150 v14 M108 150 v14" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/>
    <path d="M56 116 L14 150 L24 156 L66 132 Z" fill="#212121"/>
    <ellipse cx="96" cy="118" rx="50" ry="36" fill="#263238"/>
    <path d="M52 110 C70 96 102 100 112 116 C96 134 70 136 52 110 Z" fill="#37474f"/>
    <circle cx="128" cy="82" r="30" fill="#263238"/>
    <circle cx="136" cy="76" r="10" fill="#ffb300"/>
    ${eye(136, 76, 6)}
    <path d="M154 78 L182 88 L154 96 Z" fill="#ff9800"/>
    <path d="M154 88 L182 88" stroke="#e65100" stroke-width="2"/>
    ${cheek(134, 98)}`,

  sparrow: () => `
    ${branch}
    <path d="M88 150 v14 M108 150 v14" stroke="#bc8f6f" stroke-width="4" stroke-linecap="round"/>
    <path d="M52 116 L16 128 L24 106 Z" fill="#6d4c41"/>
    <ellipse cx="98" cy="118" rx="52" ry="38" fill="#d7ccc8"/>
    <path d="M46 116 C50 90 86 82 108 94 C104 120 84 136 58 138 C50 132 46 124 46 116 Z" fill="#8d6e63"/>
    <path d="M56 104 l16 -4 M54 118 l20 -6 M62 130 l20 -8 M80 96 l14 -2" stroke="#4e342e" stroke-width="4" stroke-linecap="round"/>
    <path d="M64 124 L94 110" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <circle cx="126" cy="76" r="34" fill="#d7ccc8"/>
    <path d="M94 66 C98 40 148 36 156 62 C136 56 112 58 94 66 Z" fill="#90a4ae"/>
    <path d="M96 68 C110 60 126 64 128 76 C116 80 104 80 96 92 C92 84 92 74 96 68 Z" fill="#8d4e2a"/>
    <path d="M130 94 C140 92 150 96 152 104 C146 116 132 118 124 108 C122 100 124 96 130 94 Z" fill="#212121"/>
    ${eye(138, 72, 6)}
    <path d="M156 72 L172 80 L156 88 Z" fill="#5d4037"/>
    ${cheek(144, 90)}`,

  starling: () => `
    ${grass}
    <path d="M88 150 L84 178 M108 150 L112 178 M78 178 h12 M106 178 h12" stroke="#f48fb1" stroke-width="4" stroke-linecap="round"/>
    <path d="M54 118 L22 128 L28 108 Z" fill="#212121"/>
    <ellipse cx="98" cy="118" rx="52" ry="38" fill="#263238"/>
    <path d="M56 104 C70 90 104 92 114 110 C100 128 72 132 56 104 Z" fill="#00897b" opacity=".85"/>
    <path d="M80 136 C96 144 124 140 140 124 C134 146 100 156 80 136 Z" fill="#7e57c2" opacity=".85"/>
    <circle cx="128" cy="76" r="30" fill="#263238"/>
    <path d="M108 60 C118 50 140 50 150 62 C136 66 120 66 108 60 Z" fill="#7e57c2" opacity=".85"/>
    <path d="M104 92 C114 104 132 106 146 96 C134 110 112 112 104 92 Z" fill="#00897b" opacity=".85"/>
    ${[
      [64, 120], [80, 128], [96, 132], [112, 126], [126, 116], [72, 108], [104, 140], [122, 138], [88, 112], [136, 130], [118, 98], [110, 82],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.8" fill="#fff"/>`)
      .join('')}
    ${darkEye(134, 72, 6, '#90a4ae')}
    <path d="M152 70 L188 80 L152 88 Z" fill="#fdd835"/>`,

  magpie: () => `<g transform="translate(100 100) scale(1.2) translate(-100 -100)">
    <path d="M28 136 L172 128" stroke="#8d6e63" stroke-width="9" stroke-linecap="round"/>
    <path d="M58 106 L22 168 L36 174 L76 120 Z" fill="#212121"/>
    <path d="M46 128 L30 158 L36 161 L54 132 Z" fill="#00897b"/>
    <path d="M80 118 v12 M100 118 v12" stroke="#37474f" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="98" cy="94" rx="44" ry="30" fill="#212121"/>
    <path d="M90 118 C110 126 136 118 140 98 C130 86 112 88 100 96 C92 102 88 110 90 118 Z" fill="#fff"/>
    <path d="M56 88 C70 70 98 70 106 86 C96 104 76 110 56 88 Z" fill="#fff"/>
    <path d="M60 96 C74 104 92 104 104 92 C100 108 80 114 60 96 Z" fill="#1e88e5"/>
    <circle cx="132" cy="62" r="28" fill="#212121"/>
    ${darkEye(140, 56, 6)}
    <path d="M156 56 L178 64 L156 72 Z" fill="#37474f"/></g>`,

  crow: () => `
    ${grass}
    <path d="M88 156 L84 178 M112 156 L116 178 M74 178 h20 M106 178 h20" stroke="#424242" stroke-width="5" stroke-linecap="round"/>
    <path d="M50 110 L16 140 L40 146 L62 128 Z" fill="#111"/>
    <ellipse cx="96" cy="118" rx="54" ry="44" fill="#212121"/>
    <path d="M50 104 C66 88 106 92 118 116 C100 138 66 138 50 104 Z" fill="#37474f"/>
    <circle cx="124" cy="68" r="34" fill="#212121"/>
    ${darkEye(128, 60, 7)}
    <path d="M148 56 C168 56 186 66 190 74 C178 84 160 86 148 84 Z" fill="#424242"/>
    <path d="M150 72 L188 74" stroke="#111" stroke-width="2.5"/>
    ${cheek(132, 82)}`,

  pigeon: () => `
    ${grass}
    <path d="M90 156 L88 178 M112 156 L114 178 M80 178 h16 M106 178 h16" stroke="#f06292" stroke-width="5" stroke-linecap="round"/>
    <path d="M52 118 L16 128 L20 112 Z" fill="#546e7a"/>
    <ellipse cx="98" cy="124" rx="56" ry="40" fill="#90a4ae"/>
    <path d="M48 116 C60 96 98 96 110 118 C96 138 64 140 48 116 Z" fill="#b0bec5"/>
    <path d="M60 116 L92 112 M64 126 L94 124" stroke="#455a64" stroke-width="5" stroke-linecap="round"/>
    <path d="M110 96 C120 82 140 80 150 92 C152 110 140 124 122 124 C112 118 108 106 110 96 Z" fill="#7e57c2"/>
    <path d="M114 94 C124 84 140 84 148 94 C140 106 124 108 114 94 Z" fill="#26a69a"/>
    <circle cx="134" cy="66" r="24" fill="#78909c"/>
    ${darkEye(140, 62, 5, '#ff9800')}
    <path d="M156 64 L172 70 L156 76 Z" fill="#424242"/>
    <ellipse cx="157" cy="64" rx="4" ry="3" fill="#eceff1"/>
    ${cheek(136, 78)}`,

  seagull: () => `
    <rect x="80" y="160" width="44" height="30" rx="4" fill="#8d6e63"/>
    <path d="M80 172 h44" stroke="#6d4c41" stroke-width="3"/>
    <path d="M90 146 v16 M110 146 v16" stroke="#ffb74d" stroke-width="5" stroke-linecap="round"/>
    <path d="M52 112 L18 118 L22 102 Z" fill="#fff" stroke="#cfd8dc" stroke-width="2"/>
    <ellipse cx="98" cy="118" rx="56" ry="36" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M42 108 C56 88 104 88 128 104 C110 122 70 128 42 108 Z" fill="#90a4ae"/>
    <path d="M56 100 C46 100 34 102 20 106 C30 112 42 114 54 112 Z" fill="#212121"/>
    <circle cx="34" cy="107" r="2.5" fill="#fff"/>
    <circle cx="128" cy="70" r="32" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    ${eye(134, 62, 6)}
    <path d="M152 70 L188 72 C188 80 182 84 176 84 L152 84 Z" fill="#fdd835"/>
    <circle cx="178" cy="80" r="4" fill="#e53935"/>
    ${cheek(132, 84)}`,

  goose: () => `
    ${grass}
    <path d="M86 150 L86 176 M110 150 L110 176" stroke="#ff9800" stroke-width="5" stroke-linecap="round"/>
    <path d="M74 178 L86 172 L98 178 Z M98 178 L110 172 L122 178 Z" fill="#ff9800"/>
    <path d="M42 118 L18 100 L26 130 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M118 120 C126 96 122 72 120 50" stroke="#cfd8dc" stroke-width="26" fill="none" stroke-linecap="round"/>
    <ellipse cx="88" cy="128" rx="56" ry="32" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M118 120 C126 96 122 72 120 50" stroke="#fff" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path d="M50 120 C70 106 100 108 116 122 C98 136 70 136 50 120 Z" fill="#eceff1"/>
    <path d="M60 124 C74 118 90 118 104 124" stroke="#cfd8dc" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="124" cy="46" r="22" fill="#fff"/>
    <path d="M140 38 L170 48 C170 54 166 58 160 58 L140 56 Z" fill="#ff9800"/>
    <circle cx="142" cy="40" r="5" fill="#ff9800"/>
    ${eye(128, 40, 5)}${cheek(126, 56)}`,

  kingfisher: () => `
    ${water(182)}
    ${branch.replace('170', '150').replace('162', '146')}
    <path d="M92 136 v14 M106 136 v12" stroke="#e53935" stroke-width="4" stroke-linecap="round"/>
    <path d="M56 116 L34 132 L48 136 Z" fill="#0277bd"/>
    <ellipse cx="94" cy="110" rx="42" ry="32" fill="#ff7043"/>
    <path d="M52 104 C56 80 90 72 110 84 C108 108 88 128 64 128 C56 122 52 114 52 104 Z" fill="#0288d1"/>
    <path d="M60 96 C70 86 88 84 100 90" stroke="#4dd0e1" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="70" cy="110" r="2.5" fill="#4dd0e1"/><circle cx="80" cy="104" r="2.5" fill="#4dd0e1"/><circle cx="78" cy="116" r="2.5" fill="#4dd0e1"/>
    <circle cx="118" cy="68" r="30" fill="#0288d1"/>
    <path d="M98 74 C110 70 126 74 132 82 C120 92 104 90 98 74 Z" fill="#ff7043"/>
    <path d="M118 92 C126 92 132 96 132 100 C124 102 118 100 118 92 Z" fill="#fff"/>
    <path d="M100 60 C114 54 132 58 142 64" stroke="#4dd0e1" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${eye(126, 66, 6)}
    <path d="M144 66 L192 76 L144 82 Z" fill="#263238"/>
    <path d="M164 80 C166 92 172 98 178 96 C176 104 166 104 160 98 L152 104 L152 90 L158 94 C158 88 160 84 164 80 Z" fill="#b0bec5"/>
    <circle cx="170" cy="94" r="1.8" fill="#222"/>`,

  woodpecker: () => `
    <rect x="138" y="10" width="40" height="184" rx="8" fill="#8d6e63"/>
    <path d="M150 30 v30 M164 80 v30 M150 130 v40" stroke="#6d4c41" stroke-width="4" stroke-linecap="round"/>
    <circle cx="160" cy="62" r="5" fill="#5d4037"/>
    <path d="M110 140 L126 150 M110 152 L126 156" stroke="#616161" stroke-width="4" stroke-linecap="round"/>
    <path d="M70 140 L58 186 L74 186 L84 146 Z" fill="#212121"/>
    <ellipse cx="94" cy="114" rx="32" ry="46" fill="#212121"/>
    <ellipse cx="104" cy="118" rx="22" ry="36" fill="#f5f5f5"/>
    <path d="M70 92 C76 84 84 84 86 92 L82 120 C76 116 70 104 70 92 Z" fill="#fff"/>
    <path d="M72 128 h10 M70 140 h10 M74 104 h8" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <path d="M96 146 C104 150 116 148 120 140 C118 156 100 160 96 146 Z" fill="#e53935"/>
    <circle cx="104" cy="58" r="28" fill="#fff"/>
    <path d="M78 52 C80 28 124 24 132 48 C116 40 94 40 78 52 Z" fill="#212121"/>
    <path d="M76 56 C76 40 86 34 94 36 C88 44 84 54 82 66 Z" fill="#e53935"/>
    <path d="M90 70 C100 82 116 84 126 76" stroke="#212121" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${eye(112, 54, 6)}
    <path d="M128 50 L142 56 L128 62 Z" fill="#455a64"/>
    ${cheek(112, 70)}
    <path d="M144 70 l8 -4 M146 46 l8 2 M144 58 l10 0" stroke="#d7ccc8" stroke-width="3" stroke-linecap="round"/>`,

  heron: () => `
    ${water(184)}
    <path d="M86 120 L82 178 M100 120 L110 178" stroke="#ffb300" stroke-width="5" stroke-linecap="round"/>
    <path d="M34 104 C32 78 88 72 114 88 C130 98 124 126 98 130 C70 134 36 126 34 104 Z" fill="#90a4ae"/>
    <path d="M34 104 C52 92 90 92 110 110 C86 122 54 122 34 104 Z" fill="#607d8b"/>
    <path d="M36 104 L20 116 L40 114 Z" fill="#455a64"/>
    <path d="M108 96 C126 84 128 70 114 60 C100 50 104 36 120 34" stroke="#b0bec5" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M108 96 C126 84 128 70 114 60 C100 50 104 36 120 34" stroke="#eceff1" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="118" cy="66" r="2" fill="#455a64"/><circle cx="122" cy="74" r="2" fill="#455a64"/><circle cx="122" cy="82" r="2" fill="#455a64"/>
    <circle cx="124" cy="36" r="14" fill="#fff"/>
    <path d="M112 30 C120 26 132 28 138 34" stroke="#212121" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M114 30 C102 28 94 32 86 40" stroke="#212121" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${eye(128, 36, 4)}
    <path d="M136 34 L182 44 L136 46 Z" fill="#ffb300"/>`,

  hummingbird: () => `
    <path d="M150 196 C150 170 144 150 140 132" stroke="#43a047" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M146 166 C160 158 170 162 172 170 C160 174 152 172 146 166 Z" fill="#66bb6a"/>
    <path d="M140 132 C128 120 134 96 150 92 C152 104 160 112 170 112 C170 128 156 140 140 132 Z" fill="#ec407a"/>
    <path d="M140 132 C136 112 144 96 160 96 C170 104 172 122 160 132 Z" fill="#f48fb1"/>
    <circle cx="152" cy="122" r="5" fill="#fdd835"/>
    <path d="M42 130 L18 150 L30 154 L52 140 Z" fill="#1b5e20"/>
    <g opacity=".45">
      <ellipse cx="66" cy="66" rx="14" ry="44" fill="#b2dfdb" transform="rotate(-30 66 66)"/>
      <ellipse cx="86" cy="62" rx="14" ry="44" fill="#e0f2f1" transform="rotate(10 86 62)"/>
    </g>
    <ellipse cx="74" cy="118" rx="34" ry="22" fill="#43a047" transform="rotate(-24 74 118)"/>
    <path d="M58 128 C70 136 88 130 98 116 C94 132 76 142 58 128 Z" fill="#e8f5e9"/>
    <circle cx="100" cy="94" r="20" fill="#43a047"/>
    <path d="M86 104 C94 114 108 112 114 104 C108 98 94 98 86 104 Z" fill="#e91e63"/>
    ${eye(104, 88, 5)}
    <path d="M118 92 L154 110 L116 98 Z" fill="#263238"/>
    <path d="M112 122 l6 4 M120 116 l6 4" stroke="#90a4ae" stroke-width="2" stroke-linecap="round"/>`,

  ostrich: () => `
    <path d="M86 128 L80 186 M108 128 L118 186" stroke="#f48fb1" stroke-width="7" stroke-linecap="round"/>
    <path d="M70 190 h16 M112 190 h16" stroke="#f48fb1" stroke-width="6" stroke-linecap="round"/>
    <path d="M116 100 C126 80 124 56 120 36" stroke="#f8bbd0" stroke-width="12" fill="none" stroke-linecap="round"/>
    <path d="M32 98 C22 82 36 66 50 74 C52 60 72 58 78 70 C86 58 106 62 108 76 C124 76 134 92 126 106 C124 128 100 136 78 134 C52 134 34 120 32 98 Z" fill="#263238"/>
    <path d="M32 98 C18 92 14 104 22 112 C14 118 20 130 32 124 C38 118 38 104 32 98 Z" fill="#fff"/>
    <path d="M50 110 C60 120 86 122 96 112" stroke="#fafafa" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M56 100 C66 106 80 106 90 100" stroke="#455a64" stroke-width="4" fill="none" stroke-linecap="round"/>
    <ellipse cx="122" cy="30" rx="18" ry="15" fill="#f8bbd0"/>
    <path d="M112 18 l-2 -8 M118 16 l0 -8 M124 16 l3 -8" stroke="#795548" stroke-width="3" stroke-linecap="round"/>
    <circle cx="126" cy="26" r="7" fill="#fff"/>
    ${eye(127, 27, 5)}
    <path d="M120 20 l2 -4 M126 19 l1 -4 M132 21 l2 -4" stroke="#222" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M136 30 C150 28 158 32 160 36 C154 40 144 40 136 38 Z" fill="#ffab91"/>
    ${cheek(118, 38)}`,

  emu: () => `
    <path d="M90 130 L86 160 L92 184 M112 130 L118 160 L112 184" stroke="#78909c" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M80 188 h16 M104 188 h18" stroke="#78909c" stroke-width="6" stroke-linecap="round"/>
    <path d="M112 100 C124 82 124 62 122 44" stroke="#5c6bc0" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="M116 90 C122 78 122 66 120 56" stroke="#7986cb" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M30 112 C30 82 60 66 92 70 C120 74 136 92 132 112 C136 116 132 122 126 122 L128 130 L118 126 L116 136 L106 128 L100 140 L92 128 L84 140 L78 128 L68 138 L64 126 L52 134 L50 122 L38 126 L40 118 C32 118 28 116 30 112 Z" fill="#8d6e63"/>
    <path d="M44 96 l10 6 M60 86 l8 8 M80 82 l6 10 M100 84 l2 10 M58 106 l10 6 M82 102 l4 10 M104 100 l2 10 M118 96 l-2 10" stroke="#5d4037" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="122" cy="38" rx="17" ry="15" fill="#5d4037"/>
    <path d="M108 30 l-6 -6 M114 24 l-2 -8 M122 22 l2 -8 M130 24 l5 -6" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/>
    <circle cx="127" cy="36" r="7" fill="#ffcc80"/>
    ${eye(128, 37, 5)}
    <path d="M136 40 L156 44 L136 50 Z" fill="#37474f"/>`,

  kiwi: () => `
    ${grass}
    <path d="M86 158 L82 178 M110 158 L114 178 M72 178 h16 M106 178 h18" stroke="#bcaaa4" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="94" cy="118" rx="64" ry="50" fill="#8d6e63"/>
    ${Array.from({ length: 14 }, (_, i) => {
      const a = (-170 + i * 14) * (Math.PI / 180);
      const x = 94 + 62 * Math.cos(a);
      const y = 118 + 48 * Math.sin(a);
      return `<path d="M${x.toFixed(1)} ${y.toFixed(1)} l${(6 * Math.cos(a + 0.5)).toFixed(1)} ${(6 * Math.sin(a + 0.5)).toFixed(1)}" stroke="#6d4c41" stroke-width="4" stroke-linecap="round"/>`;
    }).join('')}
    <path d="M52 112 l8 6 M66 132 l8 6 M74 100 l8 6 M92 136 l8 4 M96 108 l8 6 M62 150 l8 4" stroke="#6d4c41" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="140" cy="98" r="26" fill="#8d6e63"/>
    ${eye(146, 92, 5)}
    <path d="M162 104 C174 116 182 136 186 162" stroke="#f5deb3" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${cheek(144, 110)}`,

  pelican: () => `
    ${water(184)}
    <path d="M36 118 L16 112 L24 128 Z" fill="#eceff1" stroke="#cfd8dc" stroke-width="2"/>
    <ellipse cx="86" cy="140" rx="56" ry="34" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M40 130 C56 116 92 118 106 132 C90 146 58 148 40 130 Z" fill="#cfd8dc"/>
    <path d="M44 134 C58 142 82 144 96 138" stroke="#455a64" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M110 132 C118 108 112 86 108 66" stroke="#fff" stroke-width="22" fill="none" stroke-linecap="round"/>
    <circle cx="110" cy="52" r="22" fill="#fff"/>
    <path d="M102 34 C108 26 118 26 122 32" stroke="#ffe082" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${eye(116, 48, 5)}
    <path d="M126 46 L188 60 L182 66 L126 60 Z" fill="#ffb300"/>
    <path d="M126 60 L182 66 C176 98 150 108 132 100 C122 92 120 74 126 60 Z" fill="#ff8a65"/>
    <path d="M140 84 C150 78 160 80 164 86 C160 92 150 94 140 88 L132 94 L134 80 Z" fill="#90a4ae"/>
    <circle cx="156" cy="84" r="1.8" fill="#222"/>
    ${cheek(108, 64)}`,

  stork: () => `
    <path d="M52 100 L18 112 M54 106 L22 124" stroke="#e53935" stroke-width="5" stroke-linecap="round"/>
    <path d="M72 94 C86 66 104 42 128 22 C130 44 118 74 104 96 Z" fill="#eceff1" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M128 22 C122 34 116 44 108 54 L118 62 C124 50 128 36 128 22 Z" fill="#212121"/>
    <path d="M48 104 C44 92 60 88 74 90 L120 88 C132 90 136 98 128 106 C118 114 96 116 80 114 C64 114 50 112 48 104 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M66 104 C88 100 112 100 120 106 C100 130 74 156 40 170 C46 146 54 124 66 104 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M40 170 C46 156 52 146 58 136 L72 144 C62 154 52 162 40 170 Z" fill="#212121"/>
    <path d="M124 94 C138 86 144 74 146 60" stroke="#cfd8dc" stroke-width="14" fill="none" stroke-linecap="round"/>
    <path d="M124 94 C138 86 144 74 146 60" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>
    <circle cx="150" cy="54" r="14" fill="#fff"/>
    ${eye(154, 50, 4)}
    <path d="M160 52 L194 64 L160 62 Z" fill="#e53935"/>
    <path d="M180 60 L178 90" stroke="#90a4ae" stroke-width="3"/>
    <path d="M164 90 C164 84 192 84 192 90 L190 114 C188 124 166 124 164 114 Z" fill="#90caf9"/>
    <path d="M164 90 L178 86 L192 90 L178 98 Z" fill="#64b5f6"/>
    <circle cx="178" cy="104" r="8" fill="#ffccbc"/>
    <path d="M174 104 h1 M181 104 h1" stroke="#222" stroke-width="2.5" stroke-linecap="round"/>`,

  vulture: () => `
    <path d="M20 176 L180 168 M140 170 L160 150 M60 174 L44 156" stroke="#8d6e63" stroke-width="9" stroke-linecap="round"/>
    <path d="M84 158 v14 M110 158 v14" stroke="#757575" stroke-width="5" stroke-linecap="round"/>
    <path d="M74 150 L64 186 L94 186 L94 156 Z" fill="#4e342e"/>
    <path d="M40 130 C30 98 56 84 74 96 C86 74 124 74 136 96 C152 86 172 104 160 132 C156 156 128 166 100 166 C72 166 46 156 40 130 Z" fill="#5d4037"/>
    <path d="M60 116 C68 136 76 150 92 156 M140 116 C132 136 124 150 108 156" stroke="#3e2723" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M66 92 C70 76 82 78 86 84 C88 72 112 72 114 84 C118 78 130 76 134 92 C126 108 74 108 66 92 Z" fill="#efebe9"/>
    <path d="M100 96 C96 80 98 70 102 62" stroke="#f8bbd0" stroke-width="12" fill="none" stroke-linecap="round"/>
    <ellipse cx="104" cy="48" rx="22" ry="20" fill="#f8bbd0"/>
    ${eye(102, 44, 6)}
    <path d="M120 42 C132 40 142 46 140 60 C136 56 130 54 122 56 Z" fill="#fff8e1"/>
    <path d="M136 54 C140 56 141 60 140 62 C136 60 134 58 134 56 Z" fill="#424242"/>
    ${cheek(108, 60)}`,
};

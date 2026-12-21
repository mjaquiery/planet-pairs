import { cheek, eye, type Drawing } from '../cartoon-parts';
import type { PictureId } from '../objects';

/** Shared scenery bits. */
const branch = (y = 168) => `<path d="M24 ${y + 4} L176 ${y - 4}" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>`;
const grass = (y = 180) => `<path d="M22 ${y} L178 ${y}" stroke="#7cb342" stroke-width="8" stroke-linecap="round"/>
    <path d="M40 ${y} l-4 -10 M46 ${y} l2 -11 M150 ${y} l-3 -10 M157 ${y} l3 -11" stroke="#7cb342" stroke-width="4" stroke-linecap="round"/>`;
const water = (y: number) =>
  `<path d="M20 ${y} Q40 ${y - 10} 60 ${y} T100 ${y} T140 ${y} T180 ${y}" stroke="#4fc3f7" stroke-width="6" fill="none" stroke-linecap="round"/>`;
/** Eye with a coloured surround, so it shows up on dark feathers. */
const darkEye = (x: number, y: number, r = 6, ring = '#fff') =>
  `<circle cx="${x}" cy="${y}" r="${r + 3}" fill="${ring}"/>${eye(x, y, r)}`;
/** Pale eye: light iris with a small pupil. */
const paleEye = (x: number, y: number, r = 8, iris = '#eceff1') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${iris}" stroke="#222" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r * 0.42}" fill="#222"/><circle cx="${x + r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.2}" fill="#fff"/>`;
const legs = (x1: number, x2: number, y1: number, y2: number, c: string, w = 5) =>
  `<path d="M${x1} ${y1} L${x1 - 2} ${y2} M${x2} ${y1} L${x2 + 2} ${y2} M${x1 - 10} ${y2} h14 M${x2 - 4} ${y2} h14" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const perch = (x1: number, x2: number, y1: number, y2: number, c: string) =>
  `<path d="M${x1} ${y1} v${y2 - y1} M${x2} ${y1} v${y2 - y1}" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;
const dots = (pts: number[][], r: number, c: string) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');

export const BIRDS_D: Partial<Record<PictureId, Drawing>> = {
  jackdaw: () => `
    ${grass()}
    ${legs(90, 110, 152, 178, '#37474f')}
    <path d="M54 116 L18 138 L30 150 L64 130 Z" fill="#212121"/>
    <ellipse cx="96" cy="120" rx="52" ry="38" fill="#37474f"/>
    <path d="M50 110 C66 94 102 98 114 118 C98 138 66 138 50 110 Z" fill="#263238"/>
    <circle cx="126" cy="74" r="34" fill="#37474f"/>
    <path d="M94 70 C96 92 108 106 124 110 C108 112 92 104 88 90 C86 82 90 74 94 70 Z" fill="#b0bec5"/>
    <path d="M96 66 C100 50 112 42 128 42 C110 50 104 60 102 78 C100 90 108 100 120 106 C104 106 94 88 96 66 Z" fill="#cfd8dc"/>
    <path d="M110 48 C124 38 148 40 158 58 C146 54 130 54 118 62 Z" fill="#212121"/>
    ${paleEye(136, 70, 9)}
    <path d="M156 70 L178 78 L156 86 Z" fill="#212121"/>
    ${cheek(140, 92)}`,

  dove: () => `
    ${branch(170)}
    ${perch(92, 110, 150, 168, '#f48fb1')}
    <path d="M56 118 L16 126 L20 104 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="98" cy="122" rx="54" ry="36" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M46 112 C58 88 98 88 116 110 C98 130 64 134 46 112 Z" fill="#eceff1"/>
    <path d="M58 106 C70 100 86 100 98 106 M60 116 C72 112 86 112 100 116" stroke="#cfd8dc" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="130" cy="76" r="30" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    ${eye(138, 70, 6)}
    <path d="M156 76 L170 82 L156 88 Z" fill="#f48fb1"/>
    <path d="M164 84 C172 96 180 108 184 122" stroke="#689f38" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="174" cy="96" rx="8" ry="4" fill="#7cb342" transform="rotate(40 174 96)"/>
    <ellipse cx="184" cy="104" rx="8" ry="4" fill="#7cb342" transform="rotate(-30 184 104)"/>
    <ellipse cx="176" cy="114" rx="8" ry="4" fill="#7cb342" transform="rotate(60 176 114)"/>
    ${cheek(134, 92)}`,

  partridge: () => `
    ${grass()}
    ${legs(92, 112, 150, 178, '#e53935')}
    <path d="M50 120 L22 128 L30 110 Z" fill="#8d6e63"/>
    <ellipse cx="100" cy="122" rx="56" ry="38" fill="#bcaaa4"/>
    <path d="M46 116 C52 92 86 84 110 96 C100 120 80 132 56 136 C48 130 44 124 46 116 Z" fill="#a1887f"/>
    <path d="M118 96 C146 96 156 120 150 140 C138 150 122 150 116 140 Z" fill="#90a4ae"/>
    ${[0, 1, 2, 3]
      .map(
        (i) =>
          `<path d="M${70 + i * 14} ${128 - i * 2} l8 22" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M${76 + i * 14} ${128 - i * 2} l8 22" stroke="#212121" stroke-width="3" stroke-linecap="round"/><path d="M${82 + i * 14} ${128 - i * 2} l8 22" stroke="#d84315" stroke-width="4" stroke-linecap="round"/>`,
      )
      .join('')}
    <circle cx="130" cy="74" r="30" fill="#a1887f"/>
    <path d="M110 84 C118 104 142 108 156 90 C150 78 132 76 120 78 Z" fill="#212121"/>
    <path d="M116 84 C124 98 140 100 150 88 C142 82 128 80 116 84 Z" fill="#fff"/>
    <path d="M118 66 C130 58 148 60 156 68" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${darkEye(140, 74, 5.5, '#e53935')}
    <path d="M156 72 L172 78 L156 84 Z" fill="#e53935"/>`,

  grouse: () => `
    <path d="M22 180 L178 180" stroke="#6d4c41" stroke-width="8" stroke-linecap="round"/>
    ${dots([[34, 168], [42, 160], [30, 156], [160, 166], [170, 158], [164, 150], [176, 168]], 5, '#ab47bc')}
    <path d="M36 180 L36 160 M166 180 L168 152" stroke="#558b2f" stroke-width="3"/>
    <path d="M52 124 L20 134 L26 110 Z" fill="#3e2723"/>
    <ellipse cx="98" cy="124" rx="56" ry="42" fill="#8d4e2a"/>
    <path d="M46 116 C54 92 90 86 112 98 C104 124 82 136 56 138 C48 132 44 124 46 116 Z" fill="#6d3a1f"/>
    ${dots([[60, 112], [74, 104], [88, 100], [66, 126], [82, 120], [96, 112], [110, 134], [126, 140], [96, 146], [80, 140], [140, 126], [118, 120]], 3, '#3e2723')}
    <ellipse cx="84" cy="164" rx="14" ry="10" fill="#fff"/>
    <ellipse cx="112" cy="164" rx="14" ry="10" fill="#fff"/>
    <path d="M74 172 l-4 6 M84 174 v6 M94 172 l4 6 M102 172 l-4 6 M112 174 v6 M122 172 l4 6" stroke="#9e9e9e" stroke-width="3" stroke-linecap="round"/>
    <circle cx="130" cy="76" r="32" fill="#8d4e2a"/>
    <path d="M120 58 C126 44 148 44 154 58 C146 62 128 62 120 58 Z" fill="#e53935"/>
    ${eye(138, 72, 6)}
    <path d="M158 76 L174 82 L158 88 Z" fill="#3e2723"/>
    ${cheek(134, 94)}`,

  quail: () => `
    ${grass()}
    ${legs(92, 110, 152, 178, '#8d6e63', 4)}
    <path d="M52 122 L26 126 L32 110 Z" fill="#8d6e63"/>
    <ellipse cx="98" cy="126" rx="56" ry="38" fill="#78909c"/>
    <path d="M60 138 C80 160 124 160 146 136 C138 124 120 118 100 120 C82 122 66 128 60 138 Z" fill="#ffe0b2"/>
    ${[[84, 138], [100, 134], [116, 134], [132, 138], [92, 148], [108, 148], [124, 148]]
      .map(([x, y]) => `<path d="M${x - 6} ${y} Q${x} ${y + 6} ${x + 6} ${y}" stroke="#795548" stroke-width="2.5" fill="none"/>`)
      .join('')}
    <path d="M46 118 C52 96 84 92 102 104 C94 124 74 132 54 132 Z" fill="#8d6e63"/>
    <path d="M58 112 l22 -2 M60 122 l24 -4" stroke="#ffe0b2" stroke-width="3" stroke-linecap="round"/>
    <circle cx="128" cy="82" r="30" fill="#78909c"/>
    <path d="M128 56 C126 38 136 24 152 22 C160 22 164 30 158 36 C150 40 140 44 134 58 Z" fill="#212121"/>
    <path d="M110 66 C122 58 140 58 152 66" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M128 86 C130 104 146 110 158 98 C158 88 156 82 150 78 C140 82 134 84 128 86 Z" fill="#212121"/>
    <path d="M126 88 C128 108 146 116 160 100" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M100 76 C104 64 118 60 128 64" stroke="#8d6e63" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${eye(138, 76, 6)}
    <path d="M156 78 L170 84 L156 90 Z" fill="#37474f"/>`,

  'guinea-fowl': () => `
    ${grass()}
    ${legs(88, 112, 150, 178, '#78909c')}
    <path d="M28 132 C26 82 70 68 112 76 C146 82 160 110 154 132 C146 156 116 160 90 160 C58 160 32 152 28 132 Z" fill="#37474f"/>
    ${dots(
      [
        [46, 116], [60, 104], [76, 96], [94, 92], [112, 96], [40, 132], [56, 122], [72, 114], [90, 108], [108, 112], [126, 108],
        [52, 140], [68, 132], [86, 126], [104, 128], [122, 124], [140, 120], [64, 148], [82, 144], [100, 144], [118, 142], [136, 136],
      ],
      3.2,
      '#fff',
    )}
    <path d="M130 98 C130 80 134 66 140 58" stroke="#37474f" stroke-width="16" fill="none" stroke-linecap="round"/>
    <circle cx="146" cy="56" r="20" fill="#4fc3f7"/>
    <path d="M140 38 L146 18 L154 38 Z" fill="#d7a86e"/>
    <path d="M134 50 C138 42 152 40 158 48" stroke="#eceff1" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${eye(150, 54, 5)}
    <path d="M164 56 L178 60 L164 66 Z" fill="#ff8a65"/>
    <path d="M154 70 C156 82 164 82 164 70 Z" fill="#e53935"/>
    <path d="M140 72 C140 82 150 82 150 72 Z" fill="#e53935"/>`,

  macaw: () => `
    <path d="M60 196 L84 104 L118 104 L100 196 Z" fill="#1e88e5"/>
    <path d="M76 190 L90 110 L104 110 L92 190 Z" fill="#1565c0"/>
    <path d="M26 112 L174 100" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>
    <path d="M86 104 v8 M106 104 v8" stroke="#424242" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="98" cy="72" rx="34" ry="46" fill="#1e88e5"/>
    <path d="M100 40 C128 42 136 70 130 94 C124 108 108 112 98 104 C110 84 112 60 100 40 Z" fill="#ffca28"/>
    <path d="M66 64 C70 92 82 106 96 110 C80 112 66 98 64 80 Z" fill="#1565c0"/>
    <path d="M68 60 C74 80 84 92 96 100" stroke="#43a047" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="108" cy="36" r="26" fill="#1e88e5"/>
    <path d="M96 18 C104 10 120 12 128 22 C116 22 104 24 96 18 Z" fill="#43a047"/>
    <ellipse cx="114" cy="42" rx="14" ry="16" fill="#fff"/>
    <path d="M108 50 l10 2 M106 44 l10 2" stroke="#424242" stroke-width="2" stroke-linecap="round"/>
    ${eye(116, 34, 5)}
    <path d="M126 30 C146 28 154 44 146 62 C140 56 132 54 124 54 Z" fill="#212121"/>
    <path d="M126 46 C134 46 138 52 136 58 C130 58 126 54 124 50 Z" fill="#424242"/>`,

  lovebird: () => `
    ${branch(168)}
    ${perch(90, 108, 148, 166, '#90a4ae')}
    <path d="M24 46 C24 36 36 32 42 42 C48 32 60 36 60 46 C60 58 42 66 42 70 C42 66 24 58 24 46 Z" fill="#ef5350"/>
    <path d="M58 124 L30 138 L36 120 Z" fill="#1e88e5"/>
    <ellipse cx="98" cy="118" rx="50" ry="40" fill="#66bb6a"/>
    <path d="M48 110 C58 88 92 86 108 102 C100 124 78 134 56 134 C50 128 46 120 48 110 Z" fill="#43a047"/>
    <path d="M56 104 C70 98 86 98 98 104" stroke="#2e7d32" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="126" cy="76" r="36" fill="#66bb6a"/>
    <path d="M104 74 C104 50 128 40 148 48 C162 56 166 76 162 92 C156 108 136 112 124 104 C112 98 104 88 104 74 Z" fill="#ffab91"/>
    <path d="M118 52 C130 42 152 46 160 62 C150 58 132 56 118 52 Z" fill="#ff7043"/>
    <circle cx="140" cy="70" r="10" fill="#fff"/>
    ${eye(140, 70, 6)}
    <path d="M156 74 C176 74 178 96 162 100 C158 92 156 84 156 74 Z" fill="#e53935"/>
    ${cheek(132, 92)}`,

  cockatiel: () => `
    ${branch(170)}
    <path d="M76 140 L52 196 L68 198 L90 146 Z" fill="#757575"/>
    ${perch(92, 112, 154, 168, '#f8bbd0')}
    <ellipse cx="100" cy="122" rx="38" ry="46" fill="#9e9e9e"/>
    <path d="M70 100 C62 120 64 148 82 162 C88 142 88 118 82 98 Z" fill="#757575"/>
    <path d="M70 108 C68 126 72 142 80 150 C82 136 80 120 76 108 Z" fill="#fff"/>
    <path d="M108 50 C102 30 104 16 116 10 C112 24 116 36 122 48 Z" fill="#fdd835"/>
    <path d="M114 50 C116 30 124 18 136 16 C128 28 126 40 126 52 Z" fill="#fdd835"/>
    <circle cx="112" cy="70" r="30" fill="#fff59d"/>
    <path d="M82 66 C84 50 96 40 108 40 C96 52 94 72 96 92 C86 88 82 78 82 66 Z" fill="#9e9e9e"/>
    <circle cx="124" cy="84" r="9" fill="#ff7043"/>
    ${eye(120, 64, 6)}
    <path d="M136 66 C148 68 148 82 138 86 C136 80 134 74 136 66 Z" fill="#9e9e9e"/>
`,

  hornbill: () => `
    ${branch(172)}
    ${perch(80, 98, 150, 170, '#424242')}
    <path d="M48 124 L30 186 L52 188 L64 132 Z" fill="#fff"/>
    <path d="M40 152 L36 166 L56 168 L58 154 Z" fill="#212121"/>
    <ellipse cx="80" cy="122" rx="42" ry="36" fill="#212121"/>
    <path d="M44 120 C54 104 84 102 96 116 C84 132 60 136 44 120 Z" fill="#fff"/>
    <path d="M50 126 C62 120 80 120 92 126" stroke="#212121" stroke-width="5" fill="none"/>
    <path d="M90 88 C96 110 112 120 112 120 C96 128 80 116 76 98 Z" fill="#fff59d"/>
    <circle cx="94" cy="76" r="28" fill="#212121"/>
    ${darkEye(100, 72, 5, '#ef5350')}
    <path d="M110 70 C140 58 172 72 186 102 C164 90 136 86 112 90 Z" fill="#fdd835"/>
    <path d="M112 90 C136 86 164 90 186 102 C164 104 132 104 114 98 Z" fill="#fbc02d"/>
    <path d="M100 54 C120 36 160 42 172 64 C170 74 162 76 152 72 C138 64 120 64 110 70 Z" fill="#ffb300"/>
    <path d="M120 52 C136 46 156 50 166 62" stroke="#e65100" stroke-width="3" fill="none" stroke-linecap="round"/>`,

  roadrunner: () => `
    <path d="M18 182 L182 182" stroke="#d7a86e" stroke-width="6" stroke-linecap="round"/>
    <circle cx="28" cy="170" r="8" fill="#e0c9a6"/><circle cx="40" cy="174" r="6" fill="#e0c9a6"/><circle cx="20" cy="176" r="5" fill="#e0c9a6"/>
    <path d="M96 140 L80 160 L58 172 M112 140 L124 162 L142 176" stroke="#4fc3f7" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M50 172 l10 0 M140 176 l10 -2" stroke="#4fc3f7" stroke-width="5" stroke-linecap="round"/>
    <path d="M70 116 C50 90 30 58 18 26 L32 22 C48 54 70 84 90 104 Z" fill="#5d4037"/>
    <path d="M34 34 l10 -4 M42 50 l10 -4 M52 66 l10 -4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="104" cy="122" rx="40" ry="26" fill="#8d6e63" transform="rotate(-18 104 122)"/>
    <path d="M98 136 C114 148 140 136 146 116 C130 120 112 126 98 136 Z" fill="#efebe9"/>
    ${[[80, 116], [94, 110], [108, 104], [88, 126], [102, 120], [116, 114], [124, 104]].map(([x, y]) => `<path d="M${x} ${y} l8 -3" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`).join('')}
    <path d="M130 104 C134 92 138 80 144 70" stroke="#8d6e63" stroke-width="18" fill="none" stroke-linecap="round"/>
    <circle cx="146" cy="60" r="20" fill="#8d6e63"/>
    <path d="M132 48 L112 30 L134 40 L124 20 L142 40 L144 22 L150 42 Z" fill="#3e2723"/>
    <path d="M142 64 C150 66 156 64 160 60 C160 70 150 74 142 72 Z" fill="#4fc3f7"/>
    <path d="M158 66 C162 68 164 72 162 76 C158 74 156 70 158 66 Z" fill="#ef5350"/>
    ${darkEye(150, 56, 4.5)}
    <path d="M162 52 L190 58 L162 64 Z" fill="#37474f"/>`,

  cassowary: () => `
    ${grass(184)}
    <path d="M80 150 L74 182 M110 150 L116 182" stroke="#90a4ae" stroke-width="12" stroke-linecap="round"/>
    <path d="M60 184 h24 M106 184 h24" stroke="#90a4ae" stroke-width="7" stroke-linecap="round"/>
    <path d="M28 120 C28 92 60 78 96 80 C130 82 140 104 136 126 C132 150 110 160 84 160 C56 160 28 148 28 120 Z" fill="#212121"/>
    ${[[34, 128], [44, 142], [58, 152], [74, 158], [92, 158], [108, 154], [122, 144]].map(([x, y]) => `<path d="M${x} ${y - 6} l-4 12" stroke="#424242" stroke-width="5" stroke-linecap="round"/>`).join('')}
    <path d="M44 104 C60 92 84 92 100 98" stroke="#424242" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M120 98 C128 80 132 62 136 48" stroke="#1e88e5" stroke-width="22" fill="none" stroke-linecap="round"/>
    <path d="M124 92 C128 82 130 74 132 66" stroke="#8e24aa" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M130 80 C122 92 124 104 132 104 C138 100 136 88 130 80 Z" fill="#e53935"/>
    <path d="M138 80 C140 92 148 98 152 92 C152 86 146 80 138 80 Z" fill="#e53935"/>
    <circle cx="140" cy="42" r="18" fill="#29b6f6"/>
    <path d="M126 34 C124 18 130 6 140 4 C152 6 156 18 152 34 Z" fill="#a1887f"/>
    <path d="M132 30 C132 18 136 10 142 8" stroke="#d7ccc8" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${darkEye(146, 42, 5, '#ffe082')}
    <path d="M154 42 L178 52 L154 56 Z" fill="#424242"/>`,

  'secretary-bird': () => `
    ${grass(184)}
    <path d="M98 128 L90 158 L84 182 M114 128 L120 154 L132 180" stroke="#ffab91" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M92 124 L88 152 L96 152 L104 124 Z M108 124 L116 150 L124 148 L116 124 Z" fill="#212121"/>
    <path d="M74 182 h16 M128 180 h14" stroke="#ffab91" stroke-width="4" stroke-linecap="round"/>
    <path d="M66 112 L20 168 L28 174 L78 120 Z" fill="#212121"/>
    <path d="M70 116 L36 172 L42 176 L80 122 Z" fill="#9e9e9e"/>
    <ellipse cx="104" cy="106" rx="42" ry="28" fill="#b0bec5"/>
    <path d="M62 102 C76 84 108 88 120 104 C106 124 76 126 62 102 Z" fill="#212121"/>
    <path d="M126 98 C130 82 134 68 138 54" stroke="#b0bec5" stroke-width="18" fill="none" stroke-linecap="round"/>
    <path d="M124 44 L92 28 M124 50 L88 44 M126 38 L98 16 M128 54 L94 60 M130 36 L112 10" stroke="#212121" stroke-width="5" stroke-linecap="round"/>
    <circle cx="94" cy="28" r="3.5" fill="#212121"/><circle cx="90" cy="44" r="3.5" fill="#212121"/><circle cx="100" cy="17" r="3.5" fill="#212121"/>
    <circle cx="140" cy="48" r="20" fill="#cfd8dc"/>
    <path d="M136 38 C150 30 164 40 162 54 C154 58 142 58 136 52 Z" fill="#ff7043"/>
    ${eye(148, 44, 5)}
    <path d="M158 46 C172 44 180 52 176 60 C170 56 164 56 158 58 Z" fill="#455a64"/>
    ${cheek(140, 60)}`,

  shoebill: () => `
    ${water(184)}
    <path d="M70 146 L66 178 M90 146 L94 178" stroke="#455a64" stroke-width="6" stroke-linecap="round"/>
    <path d="M40 126 L18 150 L36 154 Z" fill="#546e7a"/>
    <ellipse cx="72" cy="120" rx="44" ry="36" fill="#78909c"/>
    <path d="M34 112 C46 92 78 92 92 108 C78 130 50 132 34 112 Z" fill="#607d8b"/>
    <path d="M90 104 C94 92 96 84 98 76" stroke="#78909c" stroke-width="26" fill="none" stroke-linecap="round"/>
    <circle cx="100" cy="62" r="34" fill="#90a4ae"/>
    <path d="M76 40 C78 30 86 28 90 32 C88 36 84 40 76 40 Z" fill="#78909c"/>
    ${paleEye(102, 54, 8, '#fff59d')}
    <path d="M114 44 C150 38 182 54 186 76 C184 92 168 104 140 104 C124 104 114 96 110 84 Z" fill="#d7ccc8"/>
    <path d="M114 74 C134 78 160 80 184 78" stroke="#8d6e63" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M176 64 C186 70 188 80 180 90 C178 80 176 72 176 64 Z" fill="#8d6e63"/>
    ${dots([[132, 60], [146, 58], [158, 62], [140, 90], [154, 92]], 3, '#bcaaa4')}`,

  spoonbill: () => `
    ${water(184)}
    <path d="M78 140 L74 182 M98 140 L102 182" stroke="#e57373" stroke-width="5" stroke-linecap="round"/>
    <path d="M44 112 L18 120 L24 100 Z" fill="#f48fb1"/>
    <ellipse cx="82" cy="114" rx="46" ry="32" fill="#f8bbd0"/>
    <path d="M38 104 C52 84 88 84 104 104 C90 126 56 128 38 104 Z" fill="#ec407a"/>
    <path d="M60 116 L84 112" stroke="#d81b60" stroke-width="4" stroke-linecap="round"/>
    <path d="M114 106 C128 94 128 76 118 62" stroke="#fff" stroke-width="20" fill="none" stroke-linecap="round"/>
    <circle cx="122" cy="52" r="22" fill="#fff"/>
    <path d="M114 36 C120 30 134 30 140 38 C132 42 120 42 114 36 Z" fill="#f8bbd0"/>
    ${eye(128, 48, 5)}
    <path d="M140 50 L172 62 L168 70 L138 60 Z" fill="#9e9d24"/>
    <ellipse cx="176" cy="70" rx="13" ry="10" fill="#afb42b" transform="rotate(24 176 70)"/>
    <path d="M144 56 L172 66" stroke="#827717" stroke-width="2"/>
    ${cheek(124, 64)}`,

  ibis: () => `
    ${water(184)}
    <path d="M82 140 L78 182 M100 140 L104 182" stroke="#ef5350" stroke-width="5" stroke-linecap="round"/>
    <path d="M44 106 L16 118 L22 96 Z" fill="#d32f2f"/>
    <path d="M30 104 L16 118 L22 96 Z" fill="#212121"/>
    <ellipse cx="86" cy="112" rx="48" ry="32" fill="#ff5722"/>
    <path d="M40 102 C54 82 92 82 108 102 C92 124 58 126 40 102 Z" fill="#e64a19"/>
    <path d="M42 102 C48 96 54 92 60 90 C56 100 50 106 42 102 Z" fill="#212121"/>
    <path d="M116 104 C128 92 128 76 120 62" stroke="#ff5722" stroke-width="18" fill="none" stroke-linecap="round"/>
    <circle cx="124" cy="52" r="22" fill="#ff5722"/>
    ${darkEye(132, 48, 5)}
    <path d="M142 48 C164 50 178 66 182 92" stroke="#bf360c" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M176 82 C180 88 182 94 182 98" stroke="#212121" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${cheek(126, 64)}`,

  egret: () => `
    ${water(184)}
    <path d="M82 138 L78 182 M100 138 L104 182" stroke="#212121" stroke-width="5" stroke-linecap="round"/>
    <path d="M70 182 h12 M100 182 h12" stroke="#fdd835" stroke-width="5" stroke-linecap="round"/>
    <path d="M60 104 C40 110 26 126 16 148 M64 110 C44 122 34 138 28 156 M58 100 C36 100 22 110 14 126" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>
    <ellipse cx="84" cy="110" rx="44" ry="30" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M44 104 C58 88 90 88 104 104" stroke="#cfd8dc" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M118 102 C138 90 112 72 116 56 C118 48 122 44 126 42" stroke="#cfd8dc" stroke-width="20" fill="none" stroke-linecap="round"/>
    <path d="M118 102 C138 90 112 72 116 56 C118 48 122 44 126 42" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round"/>
    <circle cx="130" cy="38" r="20" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M114 30 C100 26 90 30 82 36" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${eye(136, 34, 5)}
    <path d="M146 30 L188 40 L146 46 Z" fill="#fdd835"/>
    ${cheek(132, 50)}`,

  condor: () => `
    <path d="M100 96 C80 70 50 62 14 72 L18 80 L12 88 L22 94 L16 102 L28 106 L24 114 C50 112 76 112 96 122 Z" fill="#212121"/>
    <path d="M100 96 C120 70 150 62 186 72 L182 80 L188 88 L178 94 L184 102 L172 106 L176 114 C150 112 124 112 104 122 Z" fill="#212121"/>
    <path d="M90 104 C70 92 48 88 30 92 C48 98 68 104 84 114 Z" fill="#eceff1"/>
    <path d="M110 104 C130 92 152 88 170 92 C152 98 132 104 116 114 Z" fill="#eceff1"/>
    <path d="M84 120 L80 164 L100 156 L120 164 L116 120 Z" fill="#212121"/>
    <ellipse cx="100" cy="114" rx="24" ry="30" fill="#263238"/>
    <ellipse cx="100" cy="86" rx="26" ry="12" fill="#fff"/>
    <circle cx="100" cy="64" r="22" fill="#d39486"/>
    <path d="M92 44 C94 36 106 36 108 44 C106 48 94 48 92 44 Z" fill="#c62828"/>
    ${eye(92, 62, 5)}${eye(108, 62, 5)}
    <path d="M94 72 L106 72 L100 86 Z" fill="#424242"/>
    <path d="M96 72 L104 72 L100 80 Z" fill="#fafafa"/>
    ${cheek(84, 74)}${cheek(116, 74)}`,

  'blue-jay': () => `
    ${branch(170)}
    ${perch(90, 108, 150, 168, '#37474f')}
    <path d="M56 116 L16 140 L26 154 L66 130 Z" fill="#1e88e5"/>
    <path d="M26 142 L22 146 L28 152 L34 148 Z M36 136 L32 142 L40 146 L44 140 Z" fill="#fff"/>
    <path d="M24 146 l8 -6 M34 140 l8 -6" stroke="#212121" stroke-width="2.5"/>
    <ellipse cx="98" cy="118" rx="52" ry="38" fill="#eceff1"/>
    <path d="M46 116 C50 88 88 80 112 94 C106 120 84 136 58 138 C48 132 44 124 46 116 Z" fill="#1e88e5"/>
    <path d="M56 112 l10 -4 M64 124 l12 -6 M78 104 l10 -4" stroke="#212121" stroke-width="3" stroke-linecap="round"/>
    <path d="M60 118 l8 -3 M70 130 l10 -5" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <circle cx="126" cy="78" r="32" fill="#eceff1"/>
    <path d="M94 74 C96 50 110 34 104 14 C122 22 136 34 140 48 C150 48 158 56 160 68 C140 62 116 64 94 74 Z" fill="#1e88e5"/>
    <path d="M100 88 C110 108 134 114 156 96" stroke="#212121" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M152 68 C156 72 156 80 150 82" stroke="#212121" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${eye(138, 72, 6)}
    <path d="M158 72 L178 80 L158 86 Z" fill="#212121"/>
    ${cheek(134, 92)}`,

  cardinal: () => `
    ${branch(170)}
    ${perch(90, 108, 150, 168, '#8d6e63')}
    <path d="M56 118 L16 140 L26 154 L66 132 Z" fill="#c62828"/>
    <ellipse cx="98" cy="118" rx="52" ry="38" fill="#e53935"/>
    <path d="M46 116 C50 90 86 82 110 96 C104 120 84 136 58 138 C48 132 44 124 46 116 Z" fill="#c62828"/>
    <path d="M58 110 C70 104 84 102 96 104" stroke="#b71c1c" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="126" cy="78" r="32" fill="#e53935"/>
    <path d="M96 74 C98 52 104 30 96 14 C118 24 134 40 140 52 C122 52 106 60 96 74 Z" fill="#e53935"/>
    <path d="M140 66 C152 60 164 66 168 76 C166 92 152 102 136 98 C132 88 132 74 140 66 Z" fill="#212121"/>
    ${darkEye(140, 72, 5, '#e53935')}
    <path d="M152 70 L176 80 L152 92 Z" fill="#ff8a65"/>
    <path d="M152 81 L176 80" stroke="#e64a19" stroke-width="2"/>`,

  kakapo: () => `
    ${grass()}
    <path d="M82 166 v12 M118 166 v12 M74 178 h18 M110 178 h18" stroke="#90a4ae" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="100" cy="122" rx="66" ry="54" fill="#7cb342"/>
    ${[[54, 112], [64, 132], [52, 150], [148, 112], [138, 132], [150, 150], [80, 160], [120, 160]].map(([x, y]) => `<path d="M${x - 8} ${y} Q${x} ${y + 6} ${x + 8} ${y}" stroke="#33691e" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}
    <path d="M70 144 C80 172 120 172 130 144 C122 132 78 132 70 144 Z" fill="#c0ca33"/>
    <circle cx="100" cy="72" r="52" fill="#7cb342"/>
    ${[[60, 46], [76, 30], [100, 24], [124, 30], [140, 46]].map(([x, y]) => `<path d="M${x - 8} ${y} Q${x} ${y + 6} ${x + 8} ${y}" stroke="#33691e" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}
    <ellipse cx="100" cy="82" rx="42" ry="34" fill="#d4e157"/>
    <path d="M64 88 l-14 4 M64 96 l-14 8 M136 88 l14 4 M136 96 l14 8" stroke="#afb42b" stroke-width="3" stroke-linecap="round"/>
    ${darkEye(80, 74, 7, '#827717')}${darkEye(120, 74, 7, '#827717')}
    <path d="M90 84 C90 76 110 76 110 84 C110 98 104 108 100 110 C96 108 90 98 90 84 Z" fill="#eceff1"/>
    <path d="M94 84 C98 82 102 82 106 84" stroke="#b0bec5" stroke-width="2" fill="none"/>
    ${cheek(74, 96)}${cheek(126, 96)}`,

  hoopoe: () => `
    ${grass()}
    ${legs(90, 108, 150, 178, '#616161', 4)}
    <path d="M52 112 L16 120 L24 136 L60 124 Z" fill="#212121"/>
    <path d="M24 120 l4 14 M36 118 l4 12" stroke="#fff" stroke-width="5"/>
    <ellipse cx="96" cy="120" rx="50" ry="34" fill="#ffab76"/>
    <path d="M46 112 C54 90 92 88 112 102 C102 124 80 134 56 134 C48 128 44 120 46 112 Z" fill="#212121"/>
    <path d="M58 100 L64 130 M74 94 L80 130 M90 94 L94 126 M104 98 L106 116" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <circle cx="126" cy="78" r="28" fill="#ffab76"/>
    ${[-62, -40, -18, 4, 26].map((a, i) => `<g transform="rotate(${a} 118 66)"><path d="M118 66 C110 50 110 ${30 - i} 118 ${18 - (i % 2) * 4} C126 ${30 - i} 126 50 118 66 Z" fill="#ff8a50"/><path d="M118 ${18 - (i % 2) * 4} C114 24 114 28 113 32 L123 32 C122 28 122 24 118 ${18 - (i % 2) * 4} Z" fill="#212121"/><path d="M113 34 L123 34" stroke="#fff" stroke-width="3"/></g>`).join('')}
    ${eye(134, 76, 6)}
    <path d="M150 78 C166 80 180 90 186 104" stroke="#424242" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${cheek(130, 94)}`,

  'bee-eater': () => `
    ${branch(170)}
    ${perch(88, 104, 152, 168, '#5d4037')}
    <path d="M60 122 L16 140 L20 148 L62 132 Z" fill="#43a047"/>
    <path d="M40 132 L8 146 L10 152 L42 140 Z" fill="#2e7d32"/>
    <ellipse cx="96" cy="122" rx="50" ry="34" fill="#26c6da"/>
    <path d="M46 116 C52 92 88 86 110 100 C100 124 80 134 56 136 C48 130 44 124 46 116 Z" fill="#43a047"/>
    <path d="M58 106 C72 96 92 94 104 100 C94 108 76 110 58 106 Z" fill="#a1887f"/>
    <path d="M66 112 C80 106 96 106 106 110" stroke="#1e88e5" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="126" cy="78" r="30" fill="#26c6da"/>
    <path d="M98 74 C98 52 116 44 132 46 C146 48 154 58 156 68 C136 64 114 66 98 74 Z" fill="#8d4e2a"/>
    <path d="M108 86 C116 104 138 108 154 96 C150 86 134 84 120 84 Z" fill="#fdd835"/>
    <path d="M110 92 C122 104 140 106 154 96" stroke="#212121" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M110 74 C126 68 146 70 158 76 L156 82 C142 80 124 80 110 82 Z" fill="#212121"/>
    <path d="M100 60 C110 56 120 56 128 58" stroke="#fdd835" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${darkEye(136, 76, 5, '#e53935')}
    <path d="M156 74 C168 74 180 80 186 90 C176 86 166 84 156 84 Z" fill="#212121"/>
    <ellipse cx="184" cy="88" rx="7" ry="5" fill="#fdd835"/>
    <path d="M181 84 v8 M186 84 v8" stroke="#212121" stroke-width="2"/>
    <ellipse cx="182" cy="81" rx="4" ry="3" fill="#e3f2fd"/>`,

  'blue-footed-booby': () => `
    <path d="M24 176 C30 158 60 154 100 154 C140 154 170 158 176 176 Z" fill="#a1887f"/>
    <path d="M84 140 L80 156 M110 140 L124 146" stroke="#29b6f6" stroke-width="8" stroke-linecap="round"/>
    <path d="M56 160 C58 146 76 144 92 150 L94 162 C80 166 66 166 56 160 Z" fill="#29b6f6"/>
    <path d="M118 150 C124 132 144 126 156 132 L152 144 C144 142 134 146 128 156 Z" fill="#29b6f6"/>
    <path d="M64 160 l6 -8 M74 162 l4 -10 M84 162 l2 -10 M128 150 l10 -8 M134 152 l12 -6 M126 144 l8 -10" stroke="#0288d1" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M58 104 L22 106 L30 90 Z" fill="#5d4037"/>
    <ellipse cx="96" cy="110" rx="42" ry="40" fill="#fff"/>
    <path d="M56 96 C60 74 88 68 104 82 C98 110 82 128 60 128 C54 118 54 106 56 96 Z" fill="#795548"/>
    <path d="M62 92 C72 88 84 88 94 92 M64 104 C74 100 84 100 92 104" stroke="#5d4037" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="114" cy="56" r="28" fill="#efebe9"/>
    ${[[100, 44], [108, 38], [118, 36], [96, 54], [104, 62]].map(([x, y]) => `<path d="M${x} ${y} l4 3" stroke="#a1887f" stroke-width="2.5" stroke-linecap="round"/>`).join('')}
    ${paleEye(124, 52, 7, '#fff176')}
    <path d="M134 50 L172 64 L134 70 Z" fill="#78909c"/>
    ${cheek(120, 70)}`,

  waxwing: () => `
    ${branch(170)}
    <path d="M150 166 v14" stroke="#5d4037" stroke-width="3"/>
    ${dots([[146, 184], [156, 182], [150, 190]], 6, '#e53935')}
    ${perch(86, 104, 150, 168, '#37474f')}
    <path d="M56 116 L20 128 L26 152 L60 132 Z" fill="#78909c"/>
    <path d="M20 128 L28 126 L34 148 L26 152 Z" fill="#fdd835"/>
    <ellipse cx="96" cy="120" rx="50" ry="36" fill="#d7a88a"/>
    <path d="M46 116 C52 92 88 86 110 100 C100 124 80 134 56 136 C48 130 44 124 46 116 Z" fill="#78909c"/>
    <path d="M60 120 L96 106" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <path d="M56 126 L88 116" stroke="#fdd835" stroke-width="4" stroke-linecap="round"/>
    ${dots([[64, 112], [74, 108], [84, 104]], 3.5, '#e53935')}
    <circle cx="126" cy="80" r="30" fill="#d7a88a"/>
    <path d="M110 58 C106 40 92 30 74 28 C88 40 92 52 100 64 Z" fill="#c48a6a"/>
    <path d="M100 66 C102 46 118 36 134 48 C124 52 110 58 100 66 Z" fill="#c48a6a"/>
    <path d="M108 72 C124 66 146 68 160 76 L156 86 C142 82 124 82 108 82 Z" fill="#212121"/>
    <path d="M136 92 C144 90 152 92 156 98 C150 106 138 106 134 98 Z" fill="#212121"/>
    ${darkEye(138, 76, 5, '#d7a88a')}
    <path d="M156 76 L172 82 L156 88 Z" fill="#212121"/>`,
};

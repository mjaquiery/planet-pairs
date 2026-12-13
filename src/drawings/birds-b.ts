import { cheek, eye, type Drawing } from '../cartoon-parts';
import type { PictureId } from '../objects';

/** A straight branch for a bird to perch on, slightly tilted like the others. */
const branch = (y = 168) => `<path d="M26 ${y + 4} L174 ${y - 4}" stroke="#8d6e63" stroke-width="10" stroke-linecap="round"/>`;

/** Mirror some markup across the vertical centre line. */
const flip = (s: string) => `<g transform="translate(200 0) scale(-1 1)">${s}</g>`;

/** A fan of n feathers rotated about (cx, cy). */
const fan = (n: number, cx: number, cy: number, from: number, to: number, f: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => `<g transform="rotate(${from + ((to - from) * i) / (n - 1)} ${cx} ${cy})">${f(i)}</g>`).join('');

export const BIRDS_B: Partial<Record<PictureId, Drawing>> = {
  falcon: () => `
    ${branch(166)}
    <path d="M86 150 L80 190 L120 190 L114 150 Z" fill="#455a64"/>
    <path d="M83 168 h34 M81 180 h38" stroke="#90a4ae" stroke-width="3"/>
    <path d="M64 88 C46 120 52 160 82 176 C84 140 80 110 64 88 Z M136 88 C154 120 148 160 118 176 C116 140 120 110 136 88 Z" fill="#455a64"/>
    <path d="M60 120 q8 -4 12 2 M58 136 q8 -4 14 2 M140 120 q-8 -4 -12 2 M142 136 q-8 -4 -14 2" stroke="#78909c" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="120" rx="38" ry="50" fill="#607d8b"/>
    <ellipse cx="100" cy="130" rx="26" ry="36" fill="#fff8e1"/>
    <path d="M86 116 q4 3 8 0 M106 116 q4 3 8 0 M80 128 q4 3 8 0 M96 128 q4 3 8 0 M112 128 q4 3 8 0 M84 140 q4 3 8 0 M104 140 q4 3 8 0 M92 152 q4 3 8 0 M108 152 q4 3 8 0" stroke="#546e7a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M86 162 v10 M92 162 v10 M108 162 v10 M114 162 v10" stroke="#fdd835" stroke-width="5" stroke-linecap="round"/>
    <circle cx="100" cy="64" r="34" fill="#37474f"/>
    <path d="M74 80 C78 98 90 104 100 104 C110 104 122 98 126 80 C118 90 82 90 74 80 Z" fill="#fff8e1"/>
    <path d="M70 66 C72 80 78 92 84 98 C90 90 90 80 88 72 Z M130 66 C128 80 122 92 116 98 C110 90 110 80 112 72 Z" fill="#212121"/>
    <circle cx="86" cy="62" r="10" fill="#fdd835"/><circle cx="114" cy="62" r="10" fill="#fdd835"/>
    ${eye(86, 62, 7)}${eye(114, 62, 7)}
    <path d="M92 74 Q100 70 108 74 Q106 86 99 92 Q100 82 92 74 Z" fill="#546e7a"/>
    <path d="M92 74 Q100 68 108 74 Q100 78 92 74 Z" fill="#fdd835"/>`,

  hawk: () => {
    const wing = `
      <path d="M90 96 C70 80 40 74 12 84 L22 92 L14 100 L26 104 L20 112 L34 114 L30 122 C56 120 76 118 90 124 Z" fill="#6d4c41"/>
      <path d="M90 100 C72 90 52 88 36 92 C52 100 72 108 90 114 Z" fill="#a1887f"/>
      <path d="M40 100 l6 4 M52 100 l6 5 M64 102 l6 5 M76 104 l6 5" stroke="#6d4c41" stroke-width="3" stroke-linecap="round"/>`;
    return `
    <path d="M88 138 L72 180 Q100 192 128 180 L112 138 Z" fill="#a1887f"/>
    <path d="M78 164 Q100 172 122 164 M74 176 Q100 186 126 176" stroke="#5d4037" stroke-width="4" fill="none"/>
    ${wing}${flip(wing)}
    <ellipse cx="100" cy="114" rx="22" ry="32" fill="#f3e5c8"/>
    <path d="M90 104 h8 M102 104 h8 M86 116 h8 M98 116 h8 M108 116 h6 M90 128 h8 M102 128 h8 M95 140 h10" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/>
    <path d="M92 146 v8 M108 146 v8" stroke="#fdd835" stroke-width="5" stroke-linecap="round"/>
    <circle cx="100" cy="72" r="22" fill="#795548"/>
    <path d="M84 64 Q98 58 112 62" stroke="#f3e5c8" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${eye(104, 70, 6)}
    <path d="M116 68 C130 66 138 76 132 88 C128 82 122 80 116 82 Z" fill="#ffca28"/>
    <path d="M128 80 C132 82 134 86 132 88 C128 86 126 84 126 82 Z" fill="#37474f"/>`;
  },

  turkey: () => `
    ${fan(9, 100, 124, -64, 64, () => `<ellipse cx="100" cy="68" rx="15" ry="48" fill="#d4a373"/>`)}
    ${fan(9, 100, 124, -64, 64, () => `<ellipse cx="100" cy="74" rx="14" ry="42" fill="#3e2723"/>`)}
    ${fan(9, 100, 124, -64, 64, (i) => `<ellipse cx="100" cy="80" rx="13" ry="36" fill="${i % 2 ? '#8d6e63' : '#a1887f'}"/>`)}
    <path d="M88 156 v24 m-8 4 l8 -4 l8 4 M112 156 v24 m-8 4 l8 -4 l8 4" stroke="#ef9a9a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="100" cy="134" rx="42" ry="32" fill="#5d4037"/>
    <path d="M70 126 q8 6 16 0 M92 134 q8 6 16 0 M114 126 q8 6 16 0 M80 146 q8 6 16 0 M104 146 q8 6 16 0" stroke="#8d6e63" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M90 116 C90 100 110 100 110 116 Z" fill="#b3e5fc"/>
    <circle cx="100" cy="88" r="20" fill="#b3e5fc"/>
    ${eye(92, 84, 5)}${eye(108, 84, 5)}
    <path d="M100 100 C92 102 90 112 96 118 C102 122 110 116 106 104 Z" fill="#e53935"/>
    <path d="M94 92 L106 92 L100 102 Z" fill="#ffb300"/>
    <path d="M100 88 C94 92 92 102 90 110 C88 116 96 116 96 110 C96 102 100 96 104 92 Z" fill="#e53935"/>`,

  wren: () => `
    ${branch(170)}
    <path d="M88 150 v18 M104 150 v18" stroke="#d7a99a" stroke-width="4" stroke-linecap="round"/>
    <path d="M62 96 L36 34 L62 34 L80 90 Z" fill="#8d6e63"/>
    <path d="M44 48 h14 M48 60 h14 M52 72 h14" stroke="#5d4037" stroke-width="3" stroke-linecap="round"/>
    <circle cx="100" cy="112" r="50" fill="#a1887f"/>
    <path d="M70 130 C80 160 130 160 140 126 C130 140 90 146 70 130 Z" fill="#ffe0b2"/>
    <path d="M58 104 C70 94 96 96 104 112 C92 130 66 126 58 104 Z" fill="#8d6e63"/>
    <path d="M70 104 l6 6 M80 102 l6 6 M90 104 l6 6" stroke="#5d4037" stroke-width="3" stroke-linecap="round"/>
    <path d="M104 80 Q124 70 146 80" stroke="#ffe0b2" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${eye(124, 90, 7)}
    <path d="M146 92 L176 96 L146 102 Z" fill="#5d4037"/>
    ${cheek(126, 110)}`,

  goldfinch: () => `
    ${branch(168)}
    <path d="M88 148 v18 M104 148 v18" stroke="#d7a99a" stroke-width="4" stroke-linecap="round"/>
    <path d="M58 118 L18 100 L24 116 L16 128 Z" fill="#212121"/>
    <path d="M20 106 l10 4 M20 124 l10 -4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="96" cy="120" rx="50" ry="38" fill="#d7b98e"/>
    <path d="M70 138 C90 160 130 156 138 128 C120 144 90 146 70 138 Z" fill="#fff8e1"/>
    <path d="M52 112 C66 94 104 94 116 116 C104 136 66 138 52 112 Z" fill="#212121"/>
    <path d="M62 112 C76 104 96 104 110 114" stroke="#ffeb3b" stroke-width="9" fill="none" stroke-linecap="round"/>
    <circle cx="62" cy="124" r="3" fill="#fff"/><circle cx="72" cy="128" r="3" fill="#fff"/><circle cx="82" cy="130" r="3" fill="#fff"/>
    <circle cx="128" cy="78" r="32" fill="#fff"/>
    <path d="M98 68 C100 46 128 40 144 52 C134 54 124 60 120 72 C116 86 110 98 102 100 C98 92 96 80 98 68 Z" fill="#212121"/>
    <path d="M140 52 C156 56 164 70 160 88 C150 90 142 84 138 76 C134 66 134 58 140 52 Z" fill="#e53935"/>
    ${eye(132, 72, 6)}
    <path d="M158 70 L180 78 L158 86 Z" fill="#ffe0b2"/>
    ${cheek(132, 94)}`,

  swallow: () => `
    <path d="M70 104 C50 100 32 92 14 74 C34 86 52 92 72 96 Z" fill="#1a237e"/>
    <path d="M70 108 C50 116 32 128 16 148 C36 134 54 124 74 116 Z" fill="#1a237e"/>
    <path d="M106 110 C94 140 70 166 40 182 C74 168 96 146 116 114 Z" fill="#283593"/>
    <path d="M56 102 C60 80 110 72 140 84 C152 92 152 112 138 118 C112 126 72 120 56 102 Z" fill="#283593"/>
    <path d="M70 110 C90 122 124 124 144 110 C140 128 110 132 86 126 C78 122 72 116 70 110 Z" fill="#fff8e1"/>
    <path d="M104 98 C110 66 132 38 170 18 C150 44 136 72 124 104 Z" fill="#1a237e"/>
    <circle cx="146" cy="96" r="20" fill="#283593"/>
    <path d="M152 104 C160 110 162 116 156 120 C146 122 138 118 136 112 C142 110 148 108 152 104 Z" fill="#e53935"/>
    <path d="M160 86 C166 88 168 94 164 98 C162 94 160 90 160 86 Z" fill="#e53935"/>
    ${eye(150, 92, 6)}
    <path d="M164 96 L180 100 L164 104 Z" fill="#212121"/>`,

  cuckoo: () => `
    <path d="M18 76 L100 16 L182 76 Z" fill="#5d4037"/>
    <path d="M30 70 L100 22 L170 70" stroke="#8d6e63" stroke-width="5" fill="none" stroke-linejoin="round"/>
    <rect x="34" y="66" width="132" height="122" rx="6" fill="#8d6e63"/>
    <path d="M70 128 V82 C70 62 130 62 130 82 V128 Z" fill="#3e2723"/>
    <path d="M70 82 C70 70 60 66 52 72 V132 L70 128 Z M130 82 C130 70 140 66 148 72 V132 L130 128 Z" fill="#a1887f"/>
    <circle cx="100" cy="160" r="20" fill="#fff8e1" stroke="#5d4037" stroke-width="3"/>
    <path d="M100 160 V146 M100 160 L110 164" stroke="#3e2723" stroke-width="3" stroke-linecap="round"/>
    <path d="M66 128 H150" stroke="#d7ccc8" stroke-width="5" stroke-linecap="round"/>
    <path d="M70 104 L52 98 L58 112 Z" fill="#546e7a"/>
    <ellipse cx="100" cy="108" rx="30" ry="20" fill="#78909c"/>
    <path d="M86 112 C94 126 118 126 126 110 C114 116 96 118 86 112 Z" fill="#fff"/>
    <path d="M94 118 h8 M106 118 h8 M100 123 h8" stroke="#546e7a" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="120" cy="82" r="18" fill="#78909c"/>
    ${eye(122, 78, 5)}
    <path d="M134 76 L160 66 L138 82 Z" fill="#ffca28"/>
    <path d="M134 84 L158 92 L136 88 Z" fill="#ffca28"/>
    ${cheek(122, 92)}`,

  budgie: () => `
    ${branch(160)}
    <path d="M94 150 L88 196 L104 196 L106 150 Z" fill="#1e88e5"/>
    <ellipse cx="100" cy="116" rx="38" ry="46" fill="#66bb6a"/>
    <path d="M66 90 C50 120 58 152 82 160 C84 130 80 108 66 90 Z M134 90 C150 120 142 152 118 160 C116 130 120 108 134 90 Z" fill="#c5e1a5"/>
    <path d="M62 106 q6 4 10 0 M60 120 q6 4 12 0 M62 134 q6 4 12 0 M68 148 q6 4 10 0 M128 106 q6 4 10 0 M128 120 q6 4 12 0 M126 134 q6 4 12 0 M122 148 q6 4 10 0" stroke="#212121" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M90 156 v8 M110 156 v8" stroke="#90a4ae" stroke-width="6" stroke-linecap="round"/>
    <circle cx="100" cy="64" r="34" fill="#ffeb3b"/>
    <path d="M70 52 q6 -5 12 0 M70 44 q6 -5 12 0 M118 52 q6 -5 12 0 M118 44 q6 -5 12 0 M84 36 q6 -5 12 0 M104 36 q6 -5 12 0" stroke="#212121" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${eye(86, 62, 6)}${eye(114, 62, 6)}
    <path d="M93 70 Q100 66 107 70 Q100 74 93 70 Z" fill="#42a5f5"/>
    <path d="M94 72 Q100 70 106 72 Q104 82 100 86 Q96 82 94 72 Z" fill="#ffb74d"/>
    <circle cx="86" cy="90" r="3.5" fill="#212121"/><circle cx="100" cy="94" r="3.5" fill="#212121"/><circle cx="114" cy="90" r="3.5" fill="#212121"/>
    <circle cx="74" cy="86" r="5" fill="#7e57c2"/><circle cx="126" cy="86" r="5" fill="#7e57c2"/>`,

  cockatoo: () => `
    ${branch(168)}
    <path d="M86 150 L76 196 L100 196 L106 150 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    ${fan(5, 96, 70, -70, 10, (i) => `<path d="M96 70 C86 50 88 28 96 ${8 + i * 3} C104 28 106 50 96 70 Z" fill="#fdd835"/>`)}
    <path d="M100 44 C136 44 140 84 134 112 C130 140 120 162 98 162 C72 162 62 134 64 104 C66 70 72 44 100 44 Z" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M70 100 C62 126 74 156 96 154 C96 128 88 108 70 100 Z" fill="#eceff1" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M78 116 q6 4 10 0 M80 130 q6 4 10 0" stroke="#cfd8dc" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="104" cy="86" rx="9" ry="6" fill="#fff59d"/>
    <circle cx="112" cy="70" r="10" fill="#e3f2fd"/>
    ${eye(113, 70, 6)}
    <path d="M124 66 C146 62 156 84 142 102 C138 90 130 84 122 86 Z" fill="#37474f"/>
    <path d="M124 86 C132 84 138 92 140 102 C130 100 124 94 124 86 Z" fill="#546e7a"/>
    <path d="M88 160 v8 M110 160 v8" stroke="#757575" stroke-width="6" stroke-linecap="round"/>`,

  albatross: () => {
    const wing = `<path d="M88 92 C64 80 36 76 10 86 C14 94 24 96 34 96 C54 96 72 100 88 108 Z" fill="#37474f"/>
      <path d="M86 98 C68 92 48 90 30 92 C50 96 70 102 86 106 Z" fill="#eceff1"/>`;
    return `
    <path d="M14 162 Q34 148 54 162 T94 162 T134 162 T174 162 T194 162" stroke="#4fc3f7" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M6 182 Q26 168 46 182 T86 182 T126 182 T166 182 T206 182" stroke="#29b6f6" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M36 158 q6 -8 12 -2 M116 158 q6 -8 12 -2" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${wing}${flip(wing)}
    <path d="M86 118 L78 134 L100 130 L122 134 L114 118 Z" fill="#cfd8dc"/>
    <ellipse cx="100" cy="102" rx="22" ry="26" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <circle cx="104" cy="70" r="20" fill="#fff" stroke="#cfd8dc" stroke-width="3"/>
    <path d="M100 82 C102 76 102 72 104 68" stroke="#fff" stroke-width="6"/>
    <path d="M94 62 Q102 58 110 62" stroke="#90a4ae" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${eye(104, 68, 5)}
    <path d="M114 70 C130 68 146 72 150 82 C150 88 146 90 144 86 C138 82 126 82 116 82 Z" fill="#f8bbd0"/>
    <path d="M144 76 C150 78 152 84 148 90 C146 86 144 82 142 80 Z" fill="#ffb300"/>
    ${cheek(98, 80)}`;
  },

  pheasant: () => `
    <path d="M30 186 H176" stroke="#8d6e63" stroke-width="6" stroke-linecap="round"/>
    <path d="M62 116 L6 184 L20 186 L74 132 Z" fill="#b5793e"/>
    <path d="M20 162 l10 6 M30 152 l10 6 M40 142 l10 6 M50 132 l10 6 M60 122 l8 6" stroke="#5d4037" stroke-width="3" stroke-linecap="round"/>
    <path d="M92 148 L86 184 M114 148 L120 184 M86 184 l-8 2 M86 184 l6 2 M120 184 l-6 2 M120 184 l8 2" stroke="#8d6e63" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="100" cy="124" rx="46" ry="32" fill="#e07b39"/>
    <path d="M70 116 q5 5 10 0 M86 124 q5 5 10 0 M102 116 q5 5 10 0 M76 136 q5 5 10 0 M94 140 q5 5 10 0 M114 132 q5 5 10 0" stroke="#8d3d12" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M62 116 C76 100 104 102 112 118 C98 132 76 132 62 116 Z" fill="#c8a165"/>
    <path d="M122 110 C124 94 128 84 132 74 L152 80 C148 92 144 104 140 118 Z" fill="#1b5e20"/>
    <path d="M122 108 Q132 102 142 112" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="144" cy="66" r="20" fill="#1b5e20"/>
    <path d="M136 58 C130 48 132 40 140 46 Z M148 52 C148 42 156 40 156 50 Z" fill="#1b5e20"/>
    <ellipse cx="148" cy="66" rx="11" ry="14" fill="#e53935"/>
    ${eye(148, 62, 5)}
    <path d="M160 62 L176 68 L160 74 Z" fill="#fff59d"/>`,

  jay: () => `
    ${branch(168)}
    <path d="M88 148 v18 M104 148 v18" stroke="#a1887f" stroke-width="4" stroke-linecap="round"/>
    <path d="M58 116 L16 104 L18 122 L56 128 Z" fill="#212121"/>
    <path d="M58 112 L50 122 L58 130 Z" fill="#fff"/>
    <ellipse cx="96" cy="118" rx="50" ry="38" fill="#d7a99a"/>
    <path d="M72 138 C92 158 128 152 136 126 C120 142 92 144 72 138 Z" fill="#efdcd4"/>
    <path d="M50 114 C64 96 104 98 116 118 C100 136 66 136 50 114 Z" fill="#212121"/>
    <path d="M62 118 C76 128 94 128 108 120 L106 110 C92 104 74 104 62 110 Z" fill="#fff"/>
    <path d="M86 102 L110 106 L112 120 L88 118 Z" fill="#1e88e5"/>
    <path d="M92 103 v15 M100 104 v15 M107 105 v14" stroke="#0d47a1" stroke-width="3"/>
    <circle cx="128" cy="78" r="32" fill="#d7a99a"/>
    <path d="M104 62 C112 46 136 42 150 54" stroke="#efdcd4" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M112 56 l4 6 M124 50 l2 7 M136 50 l0 7" stroke="#424242" stroke-width="3" stroke-linecap="round"/>
    <path d="M150 86 C146 96 140 104 132 108 C130 100 136 92 146 84 Z" fill="#212121"/>
    <circle cx="136" cy="72" r="8" fill="#e3f2fd"/>
    ${eye(137, 72, 5)}
    <path d="M156 70 L180 78 L156 86 Z" fill="#424242"/>`,

  bullfinch: () => `
    ${branch(170)}
    <path d="M88 154 v12 M112 154 v12" stroke="#6d4c41" stroke-width="4" stroke-linecap="round"/>
    <path d="M86 150 L80 186 L120 186 L114 150 Z" fill="#212121"/>
    <circle cx="100" cy="106" r="58" fill="#90a4ae"/>
    <path d="M44 104 C40 136 60 158 82 162 C74 136 64 116 44 104 Z M156 104 C160 136 140 158 118 162 C126 136 136 116 156 104 Z" fill="#212121"/>
    <path d="M48 120 C56 128 64 132 70 132 M152 120 C144 128 136 132 130 132" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="122" rx="40" ry="42" fill="#f0607a"/>
    <path d="M48 84 C50 50 150 50 152 84 C148 92 132 86 128 94 C120 80 80 80 72 94 C68 86 52 92 48 84 Z" fill="#212121"/>
    <path d="M72 94 C80 80 120 80 128 94 C124 102 112 106 100 106 C88 106 76 102 72 94 Z" fill="#f0607a"/>
    ${eye(84, 88, 7)}${eye(116, 88, 7)}
    <path d="M88 96 Q100 90 112 96 Q108 110 100 112 Q92 110 88 96 Z" fill="#212121"/>
    ${cheek(76, 108)}${cheek(124, 108)}`,

  canary: () => `
    ${branch(170)}
    <path d="M78 150 v18 M96 150 v18" stroke="#f8bbd0" stroke-width="4" stroke-linecap="round"/>
    <path d="M46 116 L14 106 L18 132 Z" fill="#fbc02d"/>
    <ellipse cx="86" cy="122" rx="46" ry="36" fill="#ffeb3b"/>
    <path d="M54 116 C66 100 96 102 104 122 C92 138 64 136 54 116 Z" fill="#fdd835"/>
    <path d="M64 118 q6 5 12 0 M78 122 q6 5 12 0" stroke="#f9a825" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="112" cy="82" r="30" fill="#ffeb3b"/>
    ${eye(118, 76, 6)}
    <path d="M136 76 L156 70 L140 84 Z" fill="#ffab91"/>
    <path d="M138 86 L156 94 L136 92 Z" fill="#ffab91"/>
    ${cheek(116, 96)}
    <g fill="#5c6bc0" stroke="#5c6bc0" stroke-width="3" stroke-linecap="round">
      <ellipse cx="158" cy="54" rx="6" ry="4.5" stroke="none" transform="rotate(-20 158 54)"/><path d="M163 53 V30" fill="none"/>
      <ellipse cx="176" cy="40" rx="6" ry="4.5" stroke="none" transform="rotate(-20 176 40)"/><path d="M181 39 V16 L163 21 V30" fill="none"/>
      <ellipse cx="134" cy="36" rx="5" ry="4" stroke="none" transform="rotate(-20 134 36)"/><path d="M138 35 V18 q6 4 8 10" fill="none"/>
    </g>`,

  kookaburra: () => `
    ${branch(172)}
    <path d="M90 156 v12 M108 156 v12" stroke="#8d6e63" stroke-width="5" stroke-linecap="round"/>
    <path d="M78 150 L58 194 L84 196 L96 154 Z" fill="#d84315"/>
    <path d="M70 168 l14 4 M64 182 l16 4" stroke="#3e2723" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="96" cy="128" rx="38" ry="38" fill="#fff8e1"/>
    <path d="M60 112 C52 140 64 164 94 164 C88 140 80 120 60 112 Z" fill="#6d4c41"/>
    <circle cx="70" cy="136" r="4" fill="#4fc3f7"/><circle cx="78" cy="146" r="4" fill="#4fc3f7"/><circle cx="68" cy="150" r="4" fill="#4fc3f7"/>
    <circle cx="92" cy="74" r="44" fill="#fff8e1"/>
    <path d="M50 64 C56 36 100 26 126 40 C112 44 104 50 100 58 Z" fill="#8d6e63"/>
    <path d="M52 76 C70 70 88 70 104 76 L104 84 C88 80 70 80 52 86 Z" fill="#5d4037"/>
    <circle cx="84" cy="78" r="9" fill="#fff8e1"/>${eye(84, 78, 6)}
    <path d="M104 70 C130 62 160 64 182 72 C160 74 134 78 108 84 Z" fill="#37474f"/>
    <path d="M108 92 C132 92 156 94 176 100 C154 108 128 110 106 104 Z" fill="#ffe0b2"/>
    <path d="M108 84 L172 80 L108 94 Z" fill="#c62828"/>
    ${cheek(82, 96)}`,

  crane: () => {
    const wing = `<path d="M90 104 C74 82 52 60 24 40 L30 52 L18 54 L30 62 L18 68 L34 74 L26 82 C48 94 70 110 92 118 Z" fill="#90a4ae"/>
      <path d="M24 40 L30 52 L18 54 L30 62 L18 68 L34 74 L26 82 C34 80 42 72 44 60 C38 52 30 46 24 40 Z" fill="#37474f"/>`;
    return `
    <path d="M40 188 H160" stroke="#8d6e63" stroke-width="6" stroke-linecap="round"/>
    <path d="M94 126 L88 154 L94 184 M108 126 L114 154 L108 184" stroke="#37474f" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M94 184 l-10 2 M94 184 l6 2 M108 184 l-6 2 M108 184 l10 2" stroke="#37474f" stroke-width="4" stroke-linecap="round"/>
    ${wing}${flip(wing)}
    <path d="M78 116 C64 124 60 140 70 146 C76 136 84 130 92 126 Z" fill="#455a64"/>
    <ellipse cx="100" cy="114" rx="26" ry="20" fill="#b0bec5"/>
    <path d="M100 100 C100 80 104 66 108 50" stroke="#263238" stroke-width="11" fill="none" stroke-linecap="round"/>
    <path d="M110 54 C112 66 110 80 108 92" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="108" cy="42" r="13" fill="#263238"/>
    <path d="M100 32 C104 26 114 26 116 32 Z" fill="#e53935"/>
    <path d="M112 44 C116 40 120 44 120 50" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="108" cy="39" r="5" fill="#fff"/>${eye(109, 39, 3.5)}
    <path d="M118 38 L146 44 L118 48 Z" fill="#8d6e63"/>`;
  },

  chaffinch: () => `
    ${branch(168)}
    <path d="M88 148 v18 M104 148 v18" stroke="#d7a99a" stroke-width="4" stroke-linecap="round"/>
    <path d="M58 116 L16 102 L18 124 L56 128 Z" fill="#455a64"/>
    <path d="M22 108 L40 112 M22 120 L40 120" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="96" cy="120" rx="50" ry="38" fill="#e8977a"/>
    <path d="M72 140 C92 160 128 154 136 128 C120 144 92 146 72 140 Z" fill="#fbe9e7"/>
    <path d="M50 116 C56 100 76 94 96 98 L104 112 C90 128 64 132 50 116 Z" fill="#8d6e63"/>
    <path d="M54 118 C66 100 98 100 110 120 C96 138 66 138 54 118 Z" fill="#263238"/>
    <path d="M60 112 C74 104 92 106 104 114 M62 126 C74 130 88 130 100 126" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="128" cy="80" r="32" fill="#e8977a"/>
    <path d="M98 74 C98 48 132 38 152 52 C142 56 132 62 126 66 C116 70 108 76 98 74 Z" fill="#78909c"/>
    ${eye(134, 74, 6)}
    <path d="M156 72 L178 80 L156 88 Z" fill="#90a4ae"/>
    ${cheek(132, 96)}`,

  dodo: () => `
    <path d="M30 186 H176" stroke="#8d6e63" stroke-width="6" stroke-linecap="round"/>
    <path d="M86 156 v26 m-10 4 l10 -4 l10 4 M110 156 v26 m-10 4 l10 -4 l10 4" stroke="#fdd835" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M44 110 C28 96 24 80 32 72 C38 84 44 90 50 94 C40 82 40 66 48 60 C52 76 58 86 64 92 Z" fill="#fff8e1"/>
    <ellipse cx="94" cy="124" rx="56" ry="44" fill="#90a4ae"/>
    <path d="M78 104 C96 96 116 108 112 128 C100 138 82 132 74 120 Z" fill="#cfd8dc"/>
    <path d="M86 112 q4 4 8 0 M90 122 q4 4 8 0" stroke="#90a4ae" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M118 104 C118 90 124 84 132 82 L144 98 C136 104 128 108 118 104 Z" fill="#90a4ae"/>
    <circle cx="132" cy="70" r="26" fill="#b0bec5"/>
    <ellipse cx="138" cy="66" rx="12" ry="11" fill="#eceff1"/>
    ${eye(138, 66, 6)}
    <path d="M148 58 C168 54 186 64 186 82 C186 92 178 96 174 90 C172 84 166 82 158 84 C152 84 148 80 146 76 Z" fill="#c0ca33"/>
    <path d="M174 72 C182 74 186 80 186 86 C184 92 178 94 174 90 C176 84 176 78 174 72 Z" fill="#8d6e63"/>
    <path d="M150 74 Q164 78 176 78" stroke="#827717" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${cheek(130, 86)}`,

  raven: () => `
    <path d="M22 190 C20 160 50 148 100 148 C150 148 182 160 178 190 Z" fill="#9e9e9e"/>
    <path d="M50 164 C70 156 100 154 120 158" stroke="#bdbdbd" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M84 140 v12 m-6 4 l6 -4 l6 4 M104 140 v12 m-6 4 l6 -4 l6 4" stroke="#424242" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M56 112 L14 118 L22 130 L16 140 L60 128 Z" fill="#212121"/>
    <ellipse cx="94" cy="112" rx="52" ry="36" fill="#263238"/>
    <path d="M52 104 C66 84 108 86 124 110 C106 134 66 132 52 104 Z" fill="#1c262b"/>
    <path d="M62 102 C76 94 96 94 110 104 M64 114 C78 120 94 120 106 116" stroke="#5c6bc0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M110 98 C112 70 126 52 146 52 C162 52 172 62 172 76 L160 92 L150 110 L144 100 L138 120 L130 106 L122 124 L118 108 Z" fill="#263238"/>
    <path d="M128 60 C136 54 148 54 154 58" stroke="#5c6bc0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
    <circle cx="148" cy="68" r="8" fill="#fff"/>${eye(149, 68, 5)}
    <path d="M164 62 C176 58 192 66 194 80 C186 76 176 78 164 84 Z" fill="#111"/>
    <path d="M164 84 C176 80 186 80 192 82 C184 88 174 92 162 90 Z" fill="#37474f"/>`,
};


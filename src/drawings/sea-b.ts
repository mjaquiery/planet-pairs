import { cheek, eye, smile, type Drawing } from '../cartoon-parts';
import type { PictureId } from '../objects';

const f = (n: number) => n.toFixed(1);

/** Little triangle teeth along a line from (x1,y1) to (x2,y2), pointing `dir` (+1 down, -1 up). */
const teeth = (x1: number, y1: number, x2: number, y2: number, n: number, size: number, dir: number, fill = '#fff') =>
  Array.from({ length: n }, (_, i) => {
    const t0 = i / n;
    const t1 = (i + 1) / n;
    const tm = (t0 + t1) / 2;
    const p = (t: number) => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
    const [ax, ay] = p(t0);
    const [bx, by] = p(t1);
    const [mx, my] = p(tm);
    return `<path d="M${f(ax)} ${f(ay)} L${f(mx)} ${f(my + dir * size)} L${f(bx)} ${f(by)} Z" fill="${fill}"/>`;
  }).join('');

const waves = (y: number, colour = '#4fc3f7') =>
  `<path d="M14 ${y} Q34 ${y - 10} 54 ${y} T94 ${y} T134 ${y} T174 ${y} T194 ${y - 4}" stroke="${colour}" stroke-width="6" fill="none" stroke-linecap="round"/>`;

/** Spiral polyline points: centre, start radius, end radius, start angle (deg), turns. */
const spiral = (cx: number, cy: number, r0: number, r1: number, a0: number, turns: number) => {
  const steps = Math.round(turns * 48);
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const r = r0 * Math.pow(r1 / r0, t);
    const a = ((a0 + t * turns * 360) * Math.PI) / 180;
    return `${f(cx + r * Math.cos(a))},${f(cy + r * Math.sin(a))}`;
  }).join(' ');
};

export const SEA_B: Partial<Record<PictureId, Drawing>> = {
  'sea-anemone': () => {
    const tent = [
      'M74 106 C54 104 36 96 26 76',
      'M78 100 C62 86 52 66 54 40',
      'M88 96 C80 74 80 50 84 26',
      'M100 94 C106 72 96 50 104 22',
      'M112 96 C120 74 120 50 118 26',
      'M122 100 C138 86 148 66 146 40',
      'M126 106 C146 104 164 96 174 76',
    ];
    const tips = [[26, 76], [54, 40], [84, 26], [104, 22], [118, 26], [146, 40], [174, 76]];
    return `
    ${tent.map((d) => `<path d="${d}" stroke="#ff6fa8" stroke-width="13" fill="none" stroke-linecap="round"/>`).join('')}
    ${tips.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#b146c2"/>`).join('')}
    <path d="M26 184 C24 164 52 156 100 158 C148 156 176 164 174 184 Z" fill="#8d99ae"/>
    <ellipse cx="66" cy="170" rx="10" ry="4" fill="#b8c1cf"/>
    <path d="M70 102 C68 128 64 150 60 168 L140 168 C136 150 132 128 130 102 Z" fill="#ff8a65"/>
    <ellipse cx="100" cy="102" rx="30" ry="9" fill="#f4511e"/>
    <path d="M76 120 v40 M124 120 v40" stroke="#ffab91" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    ${eye(88, 130, 7)}${eye(112, 130, 7)}${smile(100, 144, 8)}${cheek(80, 146)}${cheek(120, 146)}`;
  },

  'sea-slug': () => {
    const gills = Array.from({ length: 7 }, (_, i) => {
      const a = ((-160 + i * 23) * Math.PI) / 180;
      const x = 62 + 40 * Math.cos(a);
      const y = 102 + 40 * Math.sin(a);
      return `<path d="M62 104 L${f(x)} ${f(y)}" stroke="#ff9800" stroke-width="8" stroke-linecap="round"/><circle cx="${f(x)}" cy="${f(y)}" r="6" fill="#ffd54f"/>`;
    }).join('');
    const frill = [36, 52, 68, 84, 100, 116, 132, 148, 162].map((x) => `<circle cx="${x}" cy="${x > 150 ? 146 : 150}" r="10" fill="#ff9800"/>`).join('');
    return `
    ${gills}
    <path d="M140 106 Q136 82 126 64 M156 108 Q160 84 170 66" stroke="#ff9800" stroke-width="9" fill="none" stroke-linecap="round"/>
    <circle cx="126" cy="62" r="7" fill="#ffd54f"/><circle cx="170" cy="64" r="7" fill="#ffd54f"/>
    ${frill}<circle cx="24" cy="140" r="10" fill="#ff9800"/><circle cx="176" cy="132" r="10" fill="#ff9800"/>
    <path d="M20 138 C24 110 60 98 110 100 C152 100 180 112 180 130 C180 146 156 150 110 150 L44 150 C28 150 18 148 20 138 Z" fill="#8e44ad"/>
    <path d="M34 132 C60 118 120 114 170 124" stroke="#d1a3ff" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${[[46, 140], [74, 142], [98, 138], [60, 118], [88, 114]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#ffd54f"/>`).join('')}
    ${eye(140, 124, 6)}${eye(162, 122, 6)}${smile(152, 136, 7)}${cheek(132, 138)}`;
  },

  oyster: (u) => {
    // rough bumpy rim made of lumps
    const rimTop = Array.from({ length: 10 }, (_, i) => {
      const a = ((-180 + i * 20) * Math.PI) / 180;
      return `<circle cx="${f(100 + 72 * Math.cos(a))}" cy="${f(94 + 58 * Math.sin(a))}" r="${i % 2 ? 9 : 11}" fill="#8a7b6c"/>`;
    }).join('');
    const rimBot = Array.from({ length: 10 }, (_, i) => {
      const a = ((0 + i * 20) * Math.PI) / 180;
      return `<circle cx="${f(100 + 70 * Math.cos(a))}" cy="${f(120 + 54 * Math.sin(a))}" r="${i % 2 ? 9 : 11}" fill="#8a7b6c"/>`;
    }).join('');
    return `
    <defs><radialGradient id="g${u}" cx="35%" cy="32%" r="70%">
      <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9d2f0"/></radialGradient></defs>
    ${rimTop}
    <path d="M28 98 C28 50 62 36 100 36 C138 36 172 50 172 98 Z" fill="#9e8f80"/>
    <path d="M40 98 C40 60 68 48 100 48 C132 48 160 60 160 98 Z" fill="#efe4f7"/>
    <path d="M56 96 C58 72 76 62 100 62 C124 62 142 72 144 96" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>
    ${rimBot}
    <path d="M30 116 C30 156 66 176 100 176 C134 176 170 156 170 116 Z" fill="#9e8f80"/>
    <ellipse cx="100" cy="116" rx="70" ry="16" fill="#efe4f7"/>
    <ellipse cx="100" cy="116" rx="54" ry="10" fill="#e1cfee"/>
    <circle cx="100" cy="106" r="17" fill="url(#g${u})"/>
    <ellipse cx="94" cy="100" rx="5" ry="3.5" fill="#fff" transform="rotate(-30 94 100)"/>
    <path d="M48 142 Q60 150 72 146 M128 146 Q140 150 152 142 M84 166 Q100 170 116 166" stroke="#7a6c5e" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${eye(82, 146, 6)}${eye(118, 146, 6)}${smile(100, 156, 7)}${cheek(70, 156)}${cheek(130, 156)}`;
  },

  scallop: () => {
    const cx = 100;
    const cy = 168;
    const rx = 84;
    const ry = 140;
    const n = 9;
    const a0 = -158;
    const a1 = -22;
    const pt = (deg: number, k = 1) => {
      const a = (deg * Math.PI) / 180;
      return [cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)];
    };
    const step = (a1 - a0) / n;
    let d = `M${cx} ${cy} L${pt(a0).map(f).join(' ')}`;
    for (let i = 0; i < n; i++) {
      const [qx, qy] = pt(a0 + step * (i + 0.5), 1.1);
      const [ex, ey] = pt(a0 + step * (i + 1));
      d += ` Q${f(qx)} ${f(qy)} ${f(ex)} ${f(ey)}`;
    }
    d += ' Z';
    const ribs = Array.from({ length: n - 1 }, (_, i) => {
      const [x, y] = pt(a0 + step * (i + 1), 0.98);
      return `<path d="M${cx} ${cy} L${f(x)} ${f(y)}" stroke="#f57c00" stroke-width="4" stroke-linecap="round"/>`;
    }).join('');
    return `
    <path d="M100 172 L58 182 L66 156 Z M100 172 L142 182 L134 156 Z" fill="#ff9e40"/>
    <path d="${d}" fill="#ffb74d" stroke="#ffb74d" stroke-width="6" stroke-linejoin="round"/>
    ${ribs}
    <ellipse cx="100" cy="114" rx="34" ry="22" fill="#ffcc80"/>
    ${eye(88, 108, 7)}${eye(112, 108, 7)}${smile(100, 122, 8)}${cheek(76, 122)}${cheek(124, 122)}`;
  },

  anglerfish: () => {
    const lipY = (x: number) => 128 - ((x - 120) * 14) / 58;
    return `
    <path d="M112 70 C116 40 134 22 158 28" stroke="#5c6bc0" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="162" cy="38" r="20" fill="#fff59d" opacity=".55"/>
    <circle cx="162" cy="38" r="10" fill="#ffeb3b"/>
    <circle cx="159" cy="35" r="3.5" fill="#fff"/>
    <path d="M46 118 L16 90 Q26 118 16 148 Z" fill="#3a4580"/>
    <path d="M70 70 Q84 50 100 66 Z" fill="#3a4580"/>
    <path d="M40 118 C40 76 78 62 112 66 C150 70 180 96 180 124 C180 154 150 168 110 168 C70 168 40 154 40 118 Z" fill="#4a5899"/>
    <path d="M60 140 C80 162 130 166 160 150 C140 166 90 170 60 140 Z" fill="#6f7fc4"/>
    <circle cx="70" cy="100" r="5" fill="#6f7fc4"/><circle cx="58" cy="122" r="4" fill="#6f7fc4"/><circle cx="84" cy="84" r="3.5" fill="#6f7fc4"/>
    <path d="M122 128 Q150 ${lipY(150) - 2} 176 ${lipY(176)} Q170 152 140 150 Q122 144 122 128 Z" fill="#2a1438"/>
    <path d="M136 146 Q152 140 164 144 Q156 152 140 150 Z" fill="#ef6f8f"/>
    ${teeth(130, lipY(130) + 0.5, 170, lipY(170) + 0.5, 4, 5, 1)}
    <path d="M86 128 Q70 140 74 156 Q90 146 96 132 Z" fill="#3a4580"/>
    <circle cx="124" cy="98" r="16" fill="#fff"/>
    ${eye(127, 98, 9)}${cheek(108, 118)}`;
  },

  'flying-fish': () => `
    ${waves(176)}
    <g transform="rotate(-12 100 110)">
      <path d="M92 116 C80 140 60 154 36 162 C50 144 62 128 76 116 Z" fill="#7cc8f5"/>
      <path d="M46 112 L14 82 Q28 112 8 146 Z" fill="#2f6fbf"/>
      <path d="M44 112 C64 96 120 92 162 104 C174 108 180 112 176 116 C142 128 82 130 44 112 Z" fill="#3f7fd0"/>
      <path d="M60 118 C90 128 140 126 176 116 C142 128 90 132 60 118 Z" fill="#d6ebff"/>
      <path d="M76 120 C100 126 150 124 170 117 C140 130 96 130 76 120 Z" fill="#d6ebff"/>
      <path d="M120 104 C104 66 76 38 26 26 C38 46 42 54 44 64 C38 70 34 80 38 90 C64 92 92 102 110 112 Z" fill="#8fd3ff"/>
      <path d="M116 106 L34 34 M114 108 L42 62 M112 110 L42 86" stroke="#4aa3e0" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      ${eye(150, 106, 6)}
      <path d="M164 114 Q170 117 176 114" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${cheek(152, 117)}
    </g>
    <circle cx="40" cy="186" r="4" fill="#4fc3f7"/><circle cx="56" cy="190" r="3" fill="#4fc3f7"/>`,

  blobfish: () => `
    <path d="M24 136 C10 144 12 160 28 160 Z M176 136 C190 144 188 160 172 160 Z" fill="#f48fb1"/>
    <path d="M26 148 C14 96 46 44 100 44 C154 44 186 96 174 148 C166 180 34 180 26 148 Z" fill="#f8b3c4"/>
    <ellipse cx="72" cy="66" rx="18" ry="10" fill="#fff" opacity=".4" transform="rotate(-25 72 66)"/>
    <path d="M60 92 Q72 86 84 92 M116 92 Q128 86 140 92" stroke="#e07a98" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${eye(72, 102, 7)}${eye(128, 102, 7)}
    <path d="M84 104 C74 124 72 150 100 154 C128 150 126 124 116 104 C110 98 90 98 84 104 Z" fill="#f48fb1"/>
    <ellipse cx="94" cy="116" rx="5" ry="8" fill="#fff" opacity=".45"/>
    <path d="M84 166 Q100 174 116 166" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${cheek(56, 124)}${cheek(144, 124)}`,

  lionfish: (u) => {
    const spines = Array.from({ length: 8 }, (_, i) => {
      const bx = 64 + i * 11;
      const by = 84 - Math.sin((i / 7) * Math.PI) * 8;
      const tx = bx - 14;
      const ty = 22 + Math.abs(i - 3) * 5;
      return `<path d="M${bx} ${f(by)} L${tx} ${ty}" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M${bx} ${f(by)} L${tx} ${ty}" stroke="#d32f2f" stroke-width="6" stroke-dasharray="7 6"/>`;
    }).join('');
    const fan = (ox: number, oy: number, from: number, to: number, r: number, n: number) => {
      const pts = Array.from({ length: n }, (_, i) => {
        const a = ((from + ((to - from) * i) / (n - 1)) * Math.PI) / 180;
        return [ox + r * Math.cos(a), oy + r * Math.sin(a)];
      });
      return `<polygon points="${ox},${oy} ${pts.map(([x, y]) => `${f(x)},${f(y)}`).join(' ')}" fill="#ffcdd2" opacity=".8"/>
        ${pts.map(([x, y]) => `<path d="M${ox} ${oy} L${f(x)} ${f(y)}" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M${ox} ${oy} L${f(x)} ${f(y)}" stroke="#d32f2f" stroke-width="5" stroke-dasharray="6 5"/>`).join('')}`;
    };
    return `
    <defs><clipPath id="c${u}"><ellipse cx="104" cy="112" rx="58" ry="34"/></clipPath></defs>
    <polygon points="64,84 50,22 80,90" fill="#ffcdd2" opacity=".7"/>
    <polygon points="64,84 50,22 72,26 83,35 94,40 105,35 116,30 127,32 130,84" fill="#ffcdd2" opacity=".7"/>
    ${spines}
    ${fan(56, 112, 150, 210, 38, 5)}
    ${fan(116, 132, 100, 170, 62, 7)}
    <ellipse cx="104" cy="112" rx="58" ry="34" fill="#fff"/>
    <g clip-path="url(#c${u})">
      ${[54, 74, 94, 114, 134, 152].map((x) => `<path d="M${x} 70 Q${x + 8} 112 ${x} 150" stroke="#e53935" stroke-width="11" fill="none"/>`).join('')}
    </g>
    ${fan(116, 132, 100, 170, 62, 7).replace(/opacity=".8"/, 'opacity="0"')}
    <circle cx="140" cy="102" r="13" fill="#fff"/>
    ${eye(142, 102, 7)}${smile(150, 122, 7)}${cheek(132, 122)}`;
  },

  sunfish: () => {
    const clavus = [70, 86, 100, 114, 130].map((y) => `<circle cx="38" cy="${y}" r="10" fill="#90a4ae"/>`).join('');
    return `
    <path d="M58 62 C56 40 62 22 76 12 C88 30 92 48 90 58 Z" fill="#78909c"/>
    <path d="M58 138 C56 160 62 178 76 188 C88 170 92 152 90 142 Z" fill="#78909c"/>
    ${clavus}
    <path d="M40 100 C40 56 76 40 112 40 C152 40 180 68 180 100 C180 132 152 160 112 160 C76 160 40 144 40 100 Z" fill="#a7b8c3"/>
    <path d="M52 126 C70 150 120 162 160 140 C140 160 90 164 52 126 Z" fill="#dfe7ec"/>
    <path d="M44 100 C44 120 56 140 70 148 C76 130 76 70 70 52 C56 60 44 80 44 100 Z" fill="#90a4ae" opacity=".6"/>
    ${[[96, 70], [120, 62], [108, 134], [84, 118], [138, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#cfd8dc"/>`).join('')}
    <path d="M130 108 Q120 122 132 132 Q140 120 130 108 Z" fill="#78909c"/>
    ${eye(152, 88, 8)}
    <ellipse cx="174" cy="106" rx="6" ry="7" fill="#37474f"/>
    ${cheek(158, 110)}`;
  },

  'sea-cucumber': () => {
    const bumps = [[44, 100], [64, 92], [86, 90], [108, 90], [130, 90], [152, 96]]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#e57373"/>`)
      .join('');
    const spots = [[52, 120], [74, 112], [96, 122], [118, 112], [72, 136], [104, 140], [46, 140], [126, 132]]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#ffab91"/>`)
      .join('');
    const tent = [-50, -25, 0, 25, 50].map((a) => {
      const r = (a * Math.PI) / 180;
      const x = 172 + 16 * Math.cos(r);
      const y = 124 + 16 * Math.sin(r);
      return `<path d="M168 124 L${f(x)} ${f(y)}" stroke="#ffd54f" stroke-width="6" stroke-linecap="round"/><circle cx="${f(x)}" cy="${f(y)}" r="5" fill="#ffca28"/>`;
    }).join('');
    return `
    <path d="M20 168 Q60 158 100 166 T180 164" stroke="#d7c4a4" stroke-width="8" fill="none" stroke-linecap="round"/>
    ${tent}
    ${bumps}
    <path d="M24 128 C20 100 56 90 100 92 C140 90 172 96 172 124 C172 152 140 156 100 154 C60 156 28 156 24 128 Z" fill="#ef6f6c"/>
    ${spots}
    <path d="M30 150 C60 158 140 158 166 146" stroke="#c94f4f" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${[40, 62, 84, 106, 128].map((x) => `<circle cx="${x}" cy="158" r="4" fill="#c94f4f"/>`).join('')}
    ${eye(138, 116, 7)}${eye(158, 114, 6)}${smile(150, 132, 7)}${cheek(132, 134)}`;
  },

  'blue-tang': (u) => `
    <defs><clipPath id="c${u}"><ellipse cx="106" cy="100" rx="64" ry="46"/></clipPath></defs>
    <path d="M50 100 L18 68 Q30 100 18 132 Z" fill="#ffd600"/>
    <path d="M60 64 C90 46 140 48 160 72 L150 80 C120 64 90 62 60 74 Z" fill="#1d4fb8"/>
    <path d="M62 136 C90 154 130 152 150 132 L140 124 C110 138 90 138 62 128 Z" fill="#1d4fb8"/>
    <ellipse cx="106" cy="100" rx="64" ry="46" fill="#1e63d6"/>
    <g clip-path="url(#c${u})">
      <path d="M154 78 C126 58 76 60 40 92 C58 96 66 110 72 132 C78 106 94 92 118 88 C136 85 148 84 154 78 Z" fill="#1a1a2e"/>
      <ellipse cx="92" cy="100" rx="16" ry="8" fill="#1e63d6" transform="rotate(-20 92 100)"/>
    </g>
    <path d="M48 96 L44 104 L50 112 Z" fill="#ffd600"/>
    <path d="M128 112 Q118 128 132 134 Q138 122 128 112 Z" fill="#ffd600"/>
    <circle cx="146" cy="96" r="12" fill="#fff"/>
    ${eye(148, 96, 7)}${smile(156, 116, 7)}${cheek(140, 118)}`,

  angelfish: (u) => `
    <defs><clipPath id="c${u}">
      <path d="M160 100 C150 78 120 60 92 66 C70 72 60 88 58 100 C60 112 70 128 92 134 C120 140 150 122 160 100 Z"/>
      <path d="M102 68 C92 44 72 24 50 14 C58 40 62 62 70 84 Z"/>
      <path d="M102 132 C92 156 72 176 50 186 C58 160 62 138 70 116 Z"/>
    </clipPath></defs>
    <path d="M62 100 L30 78 Q38 100 30 122 Z" fill="#ffe082"/>
    <path d="M114 128 C112 150 104 168 96 184" stroke="#ffd54f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g clip-path="url(#c${u})">
      <rect x="20" y="0" width="160" height="200" fill="#ffe9a8"/>
      <path d="M58 0 L58 200" stroke="#3a3a46" stroke-width="12"/>
      <path d="M92 0 Q86 100 92 200" stroke="#3a3a46" stroke-width="14"/>
      <path d="M126 50 Q122 100 126 150" stroke="#3a3a46" stroke-width="10"/>
      <path d="M50 10 C58 40 62 60 70 84" stroke="#3a3a46" stroke-width="4" fill="none" opacity=".4"/>
    </g>
    <path d="M118 126 C118 150 112 168 106 184" stroke="#ffd54f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="140" cy="90" r="11" fill="#fff"/>
    ${eye(142, 90, 6)}${smile(150, 108, 6)}${cheek(132, 110)}`,

  tuna: () => `
    <path d="M50 104 L22 54 Q42 104 22 154 Z" fill="#1f3c88"/>
    <path d="M92 80 L104 46 L120 78 Z" fill="#1f3c88"/>
    <path d="M86 126 L100 146 L108 126 Z" fill="#9fb3c8"/>
    <path d="M40 104 C70 76 120 70 158 86 C174 94 184 102 182 108 C172 122 140 130 100 130 C70 130 50 120 40 104 Z" fill="#c9d6e3"/>
    <path d="M40 104 C70 76 120 70 158 86 C174 94 184 102 182 106 C150 96 100 94 40 104 Z" fill="#2a56b8"/>
    <path d="M52 108 C90 102 140 104 176 110" stroke="#eaf1f8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
    ${[56, 66, 76].map((x) => `<path d="M${x} ${x === 56 ? 92 : 88 - (x - 66) * 0.4} l4 -9 l4 9 Z" fill="#ffd600"/>`).join('')}
    ${[56, 66, 76].map((x) => `<path d="M${x} ${x === 56 ? 116 : 120} l4 8 l4 -8 Z" fill="#ffd600"/>`).join('')}
    <path d="M134 106 Q112 118 96 132 Q120 124 138 114 Z" fill="#2a56b8"/>
    ${eye(158, 98, 7)}
    <path d="M168 114 Q174 117 180 112" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${cheek(158, 114)}`,

  salmon: () => `
    ${waves(170)}
    <circle cx="44" cy="186" r="4" fill="#4fc3f7"/><circle cx="62" cy="184" r="3" fill="#4fc3f7"/><circle cx="30" cy="190" r="3" fill="#4fc3f7"/>
    <g transform="translate(0 -8) rotate(-28 100 104)">
      <path d="M46 110 L14 82 Q28 112 14 142 Z" fill="#7d93ab"/>
      <path d="M94 84 Q102 66 118 82 Z" fill="#6d8299"/>
      <path d="M58 92 Q62 84 70 90 Z" fill="#6d8299"/>
      <path d="M40 110 C70 82 130 78 166 96 C178 102 184 108 180 114 C150 134 80 138 40 110 Z" fill="#f8bbd0"/>
      <path d="M40 110 C70 82 130 78 166 96 C172 99 176 102 178 104 C140 98 90 98 40 110 Z" fill="#7d93ab"/>
      <path d="M50 112 C90 104 140 104 176 108" stroke="#f06292" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>
      <path d="M60 120 C100 130 150 128 178 116 C150 134 96 136 60 120 Z" fill="#fff"/>
      ${[[70, 98], [86, 94], [102, 92], [120, 92], [138, 94], [94, 100], [112, 98], [78, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#2b2b3a"/>`).join('')}
      <path d="M128 120 Q110 130 102 140 Q120 136 132 126 Z" fill="#e57373"/>
      ${eye(156, 102, 6)}
      <path d="M170 116 Q176 118 181 114" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${cheek(154, 116)}
    </g>`,

  cod: () => `
    <path d="M38 106 L14 80 L14 134 Z" fill="#8a7f4a" stroke="#8a7f4a" stroke-width="6" stroke-linejoin="round"/>
    <path d="M128 80 C126 60 142 56 150 82 Z M94 76 C92 56 112 54 120 78 Z M58 84 C56 66 76 64 84 80 Z" fill="#8a7f4a"/>
    <path d="M110 128 C108 146 126 148 128 126 Z M66 124 C64 142 84 144 88 126 Z" fill="#8a7f4a"/>
    <path d="M30 106 C56 80 120 72 160 86 C176 92 184 102 182 110 C170 130 130 138 90 136 C60 134 40 124 30 106 Z" fill="#a69a5e"/>
    <path d="M60 124 C96 136 150 134 180 116 C168 132 130 140 92 138 C76 137 66 132 60 124 Z" fill="#f1ead0"/>
    <path d="M40 108 C80 96 130 92 166 104" stroke="#f1ead0" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${[[54, 98], [70, 90], [86, 86], [104, 84], [122, 84], [140, 88], [76, 106], [96, 104], [116, 102], [60, 114], [86, 118], [134, 104], [108, 116]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#6b6136"/>`).join('')}
    <path d="M150 112 Q136 124 128 132 Q144 130 154 120 Z" fill="#8a7f4a"/>
    <path d="M170 124 Q170 136 164 142" stroke="#8a7f4a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="163" cy="144" r="3.5" fill="#8a7f4a"/>
    ${eye(158, 98, 7)}
    <path d="M168 116 Q176 120 182 112" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${cheek(150, 114)}`,

  nautilus: (u) => {
    const cx = 86;
    const cy = 96;
    const stripes = Array.from({ length: 9 }, (_, i) => {
      const a = ((110 + i * 26) * Math.PI) / 180;
      const a2 = a + 0.25;
      const x1 = cx + 34 * Math.cos(a);
      const y1 = cy + 34 * Math.sin(a);
      const x2 = cx + 80 * Math.cos(a2);
      const y2 = cy + 80 * Math.sin(a2);
      const qx = cx + 56 * Math.cos(a + 0.22);
      const qy = cy + 56 * Math.sin(a + 0.22);
      return `<path d="M${f(x1)} ${f(y1)} Q${f(qx)} ${f(qy)} ${f(x2)} ${f(y2)}" stroke="#c0622f" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    }).join('');
    const tent = [
      'M140 128 C150 150 148 166 140 178',
      'M148 128 C162 148 164 164 160 180',
      'M154 124 C172 140 178 154 180 170',
      'M158 118 C176 126 186 134 190 148',
    ];
    return `
    <defs><clipPath id="c${u}"><circle cx="${cx}" cy="${cy}" r="66"/></clipPath></defs>
    ${tent.map((d) => `<path d="${d}" stroke="#e8a77c" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}
    <circle cx="${cx}" cy="${cy}" r="66" fill="#fff4e3"/>
    <g clip-path="url(#c${u})">${stripes}</g>
    <polyline points="${spiral(cx + 6, cy + 4, 6, 40, 60, 1.6)}" stroke="#c0622f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="${cx + 6}" cy="${cy + 4}" r="6" fill="#c0622f"/>
    <circle cx="${cx}" cy="${cy}" r="66" fill="none" stroke="#e0b48a" stroke-width="4"/>
    <path d="M128 70 C156 74 172 96 166 124 C160 136 140 140 128 132 C138 112 138 88 128 70 Z" fill="#d9894f"/>
    <path d="M132 76 C152 82 162 98 160 112" stroke="#f0b483" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="150" cy="110" r="10" fill="#fff"/>
    ${eye(152, 110, 6)}
    <path d="M150 126 Q156 130 162 126" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  },

  parrotfish: () => `
    <path d="M44 102 L14 72 Q30 102 14 132 Z" fill="#ff7eb6"/>
    <path d="M44 102 L24 84 Q32 102 24 120 Z" fill="#26c6da"/>
    <path d="M62 64 C90 48 132 50 150 66 L140 74 C114 62 88 62 62 74 Z" fill="#ff7eb6"/>
    <path d="M66 140 C92 154 126 152 142 138 L132 130 C110 140 90 140 66 130 Z" fill="#ff7eb6"/>
    <path d="M40 102 C40 66 80 56 112 56 C150 56 172 80 172 104 C172 130 148 150 112 150 C80 150 40 140 40 102 Z" fill="#1ec7a8"/>
    ${[[70, 84], [92, 78], [114, 78], [70, 108], [92, 102], [114, 102], [80, 128], [102, 126]].map(([x, y]) => `<path d="M${x} ${y} q8 8 0 16" stroke="#7ff0d6" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('')}
    <path d="M128 74 Q138 96 150 92 M134 112 Q146 124 158 118" stroke="#ff7eb6" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M160 90 C176 86 190 96 190 106 C190 116 176 124 160 120 C166 110 166 100 160 90 Z" fill="#e9f7f3"/>
    <path d="M166 106 Q178 104 189 106" stroke="#7fb5a8" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M118 112 Q104 124 104 136 Q118 130 126 118 Z" fill="#ff7eb6"/>
    <circle cx="144" cy="88" r="11" fill="#ffd54f"/>
    ${eye(146, 88, 6)}${cheek(142, 108)}`,

  sawfish: () => {
    const tooth = (x: number, up: boolean) =>
      up ? `<path d="M${x - 3} 97 L${x} 87 L${x + 3} 97 Z" fill="#fff8e1"/>` : `<path d="M${x - 3} 109 L${x} 119 L${x + 3} 109 Z" fill="#fff8e1"/>`;
    const xs = [132, 144, 156, 168, 180];
    return `
    ${xs.map((x) => tooth(x, true) + tooth(x, false)).join('')}
    <path d="M120 96 L184 96 Q192 96 192 103 Q192 110 184 110 L120 110 Z" fill="#b39a7a"/>
    <path d="M36 104 L10 70 L18 104 L8 130 Z" fill="#8f7a5e"/>
    <path d="M70 86 L82 56 L98 86 Z M44 98 L50 80 L60 96 Z" fill="#8f7a5e"/>
    <path d="M100 116 C96 140 80 156 64 162 C70 146 76 130 80 116 Z" fill="#8f7a5e"/>
    <path d="M30 104 C50 84 100 80 128 92 C134 96 134 110 128 114 C100 126 50 124 30 104 Z" fill="#a8916f"/>
    <path d="M50 112 C80 122 110 122 130 112 C110 126 76 128 50 112 Z" fill="#efe2cc"/>
    ${eye(112, 96, 6)}
    <path d="M116 110 Q122 113 128 110" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
    ${cheek(108, 110)}`;
  },

  coral: () => {
    const branches = [
      'M100 150 C84 130 70 110 60 84',
      'M60 84 L40 62',
      'M60 84 L64 46',
      'M100 140 L100 70',
      'M100 72 L84 36',
      'M100 72 L118 32',
      'M100 150 C118 130 132 110 142 84',
      'M142 84 L164 62',
      'M142 84 L136 46',
      'M72 112 L44 108 L28 88',
      'M130 112 L158 110 L174 92',
    ];
    const tips = [[40, 62], [64, 46], [84, 36], [118, 32], [164, 62], [136, 46], [28, 88], [174, 92]];
    return `
    ${branches.map((d) => `<path d="${d}" stroke="#ff7b8a" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    ${tips.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#ffb3bd"/>`).join('')}
    ${[[70, 100], [96, 96], [130, 98], [52, 74], [150, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#ffd0d6"/>`).join('')}
    <path d="M30 186 C30 168 60 162 100 164 C140 162 170 168 170 186 Z" fill="#a1887f"/>
    <path d="M78 172 C76 150 80 128 100 124 C120 128 124 150 122 172 Z" fill="#ff7b8a"/>
    ${eye(92, 146, 6)}${eye(108, 146, 6)}${smile(100, 158, 6)}${cheek(84, 158)}${cheek(116, 158)}`;
  },
};

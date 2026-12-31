// Draws the three keyboards of the landing page into src/assets/keyboards, each with its keys held and at rest. Run it again after a change:
// npm run keyboards. They are pictures and not part of the page, so a visitor loads only the one they need.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const font = readFileSync('node_modules/@fontsource/host-grotesk/files/host-grotesk-latin-500-normal.woff2').toString('base64');
const S0 = 90, D = 11, HC = 10.2, HY = -518;
/** From a place on the desk to a place in the picture: x along the keyboard, z away from us, h up. */
const P = (x, z, h) => {
  const s = (S0 * D) / (D + z);
  return [720 + (x - 7.5) * s, HY + (HC - h) * s];
};
const f = (n) => Math.round(n * 10) / 10;
const poly = (pts) => 'M' + pts.map((p) => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z';
const round = (x0, x1, z0, z1, h, r) =>
  [[x1 - r, z0 + r, -90], [x1 - r, z1 - r, 0], [x0 + r, z1 - r, 90], [x0 + r, z0 + r, 180]].flatMap(([cx, cz, a]) =>
    [0, 1, 2, 3, 4, 5].map((i) => {
      const t = ((a + i * 18) * Math.PI) / 180;
      return P(cx + Math.cos(t) * r, cz + Math.sin(t) * r, h);
    }));
const hull = (pts) => {
  const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (q) => {
    const o = [];
    for (const k of q) {
      while (o.length > 1 && cr(o[o.length - 2], o[o.length - 1], k) <= 0) o.pop();
      o.push(k);
    }
    o.pop();
    return o;
  };
  return half(p).concat(half(p.slice().reverse()));
};

const L = (s) => s.split(' ').map((k) => [k, 1]);
/** Name, width, and 1 for a key that is held. A width under 0 is a gap. */
const windows = (de) => [
  { z: 5.3, k: [['Esc', 1], ['', -0.5], ...L('F1 F2 F3 F4'), ['', -0.25], ...L('F5 F6 F7 F8'), ['', -0.25], ...L('F9 F10 F11 F12'), [de ? 'Entf' : 'Del', 1]] },
  { z: 4, k: [...L(de ? '^ 1 2 3 4 5 6 7 8 9 0 ß ´' : '` 1 2 3 4 5 6 7 8 9 0 - ='), [de ? '' : 'Back', 2]] },
  { z: 3, k: [['Tab', 1.5], ...L(de ? 'Q W E R T Z U I O P Ü +' : 'Q W E R T Y U I O P [ ]'), [de ? '#' : '\\', 1.5]] },
  { z: 2, k: [[de ? '' : 'Caps', 1.75], ...L(de ? 'A S D F G H J K L Ö Ä' : "A S D F G H J K L ; '"), ['Enter', 2.25]] },
  { z: 1, k: [[de ? '' : 'Shift', 2.25], ...L(de ? 'Y X C V B N M , . -' : 'Z X C V B N M , . /'), [de ? '' : 'Shift', 2.75]] },
  { z: 0, k: [[de ? 'Strg' : 'Ctrl', 1.25, 1], ['Win', 1.25, 1], ['Alt', 1.25], ['', 6.25], [de ? 'Alt Gr' : 'Alt', 1.25], ['Fn', 1.25], [de ? '' : 'Menu', 1.25], [de ? 'Strg' : 'Ctrl', 1.25]] },
];
const mac = [
  { z: 5.3, k: [['esc', 1.5], ...L('F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12'), ['', 1.5]] },
  { z: 4, k: [...L('` 1 2 3 4 5 6 7 8 9 0 - ='), ['delete', 2]] },
  { z: 3, k: [['tab', 1.5], ...L('Q W E R T Y U I O P [ ]'), ['\\', 1.5]] },
  { z: 2, k: [['caps', 1.75], ...L("A S D F G H J K L ; '"), ['return', 2.25]] },
  { z: 1, k: [['shift', 2.25], ...L('Z X C V B N M , . /'), ['shift', 2.75]] },
  { z: 0, k: [['fn', 1.25, 1], ['control', 1.25], ['option', 1.25], ['command', 1.5], ['', 5.75], ['command', 1.5], ['option', 1.25], ['control', 1.25]] },
];

const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const stops = (list) => list.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('');
const down = (id, y1, y2, list) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y1}" x2="0" y2="${y2}">${stops(list)}</linearGradient>`;

/** `held`: whether the keys are down. If not, only a little light is left around them. */
function draw(rows, heatX, held) {
  const glow = (value) => Math.round(value * (held ? 1 : 0.34) * 100) / 100;
  let defs = `<radialGradient id="heat" gradientUnits="userSpaceOnUse" cx="${heatX}" cy="356" r="700">${stops([[0, '#FF7A42', 1], [0.17, '#FF5B1A', 0.78], [0.38, '#E8480C', 0.34], [0.68, '#C2410C', 0.09], [1, '#C2410C', 0]])}</radialGradient>`
    + `<radialGradient id="screen" gradientUnits="userSpaceOnUse" cx="1040" cy="-60" r="600">${stops([[0, '#FAF6F1', 0.72], [0.35, '#FAF6F1', 0.3], [0.7, '#FAF6F1', 0.07], [1, '#FAF6F1', 0]])}</radialGradient>`
    + down('slab', 428, 475, [[0, '#3A332E'], [0.3, '#1F1B19'], [1, '#0C0A0A']])
    + down('lit', 310, 385, [[0, '#FF6A2A'], [1, '#FFA077']])
    + down('litDish', 305, 365, [[0, '#FFB08A'], [1, '#FF7236']])
    + down('litBody', 358, 398, [[0, '#FF6A2A'], [1, '#B8380A']]);
  let keys = '';
  for (const row of rows) {
    let x = 0, marks = '';
    const d = { body: '', top: '', dish: '', rim: '', litBody: '', litTop: '', litDish: '', litRim: '' };
    const id = 'front' + Math.floor(row.z);
    defs += down(id, f(P(0, row.z + 0.15, 0.46)[1]), f(P(0, row.z + 0.04, 0)[1]), [[0, '#38312C'], [0.35, '#1C1816'], [1, '#0B0A09']]);
    for (const [name, w, dictates] of row.k) {
      if (w < 0) { x -= w; continue; }
      const down = dictates && held, h = down ? 0.3 : 0.46;
      const add = (part, value) => { d[down ? 'lit' + part[0].toUpperCase() + part.slice(1) : part] += value; };
      const top = round(x + 0.12, x + w - 0.12, row.z + 0.15, row.z + 0.92, h, 0.13);
      add('body', poly(hull(round(x + 0.04, x + w - 0.04, row.z + 0.04, row.z + 0.96, 0, 0.1).concat(top))));
      add('top', poly(top));
      add('dish', poly(round(x + 0.19, x + w - 0.19, row.z + 0.22, row.z + 0.87, h - 0.03, 0.11)));
      const a = P(x + 0.25, row.z + 0.15, h), b = P(x + w - 0.25, row.z + 0.15, h);
      add('rim', 'M' + f(a[0]) + ' ' + f(a[1]) + 'H' + f(b[0]));
      if (name) {
        const o = P(x + 0.3, row.z + 0.5, h), up = P(x + 0.3, row.z + 0.6, h), s = (S0 * D) / (D + row.z + 0.5);
        const m = [s / 90, 0, (o[0] - up[0]) / 9, (o[1] - up[1]) / 9, o[0], o[1]].map((n) => Math.round(n * 1000) / 1000).join(' ');
        marks += `<text transform="matrix(${m})" font-size="${name.length > 5 ? 18 : name.length > 1 ? 20 : 27}"${down ? ' style="fill:#12100F;fill-opacity:1"' : dictates ? ' style="fill:#FF9A6B;fill-opacity:1"' : ''}>${xml(name)}</text>`;
      }
      x += w;
    }
    keys += `<path d="${d.body}" fill="url(#${id})"/><path d="${d.body}" fill="url(#heat)" fill-opacity="${glow(0.72)}"/>`
      + `<path d="${d.top}" fill="#37302B"/><path d="${d.top}" fill="url(#screen)"/><path d="${d.top}" fill="url(#heat)" fill-opacity="${glow(0.62)}"/>`
      + `<path d="${d.dish}" fill="#1A1614" fill-opacity=".5"/>`
      + `<path d="${d.rim}" fill="none" stroke="#FFECE0" stroke-opacity=".3" stroke-width="1.5" stroke-linecap="round"/><path d="${d.rim}" fill="none" stroke="url(#heat)" stroke-opacity="${glow(1)}" stroke-width="2.2" stroke-linecap="round"/>`
      + (d.litBody && `<path d="${d.litBody}" fill="url(#litBody)"/><path d="${d.litTop}" fill="url(#lit)"/><path d="${d.litDish}" fill="url(#litDish)"/><path d="${d.litRim}" fill="none" stroke="#FFE1D2" stroke-width="2" stroke-linecap="round"/>`)
      + marks;
  }
  const deck = poly(round(-0.35, 15.35, -0.35, 6.65, 0, 0.4));
  const slab = poly(hull(round(-0.35, 15.35, -0.35, 6.65, 0, 0.4).concat(round(-0.4, 15.4, -0.42, 6.65, -0.42, 0.4))));
  const e0 = P(0.1, -0.35, 0), e1 = P(14.9, -0.35, 0), lip = `M${f(e0[0])} ${f(e0[1])}H${f(e1[0])}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 40 1500 460" width="1500" height="460"><style>@font-face{font-family:K;src:url(data:font/woff2;base64,${font})}text{font-family:K;font-weight:500;fill:#E6DED6;fill-opacity:.86}</style><defs>${defs}</defs>`
    + `<path d="${slab}" fill="url(#slab)"/><path d="${slab}" fill="url(#heat)" fill-opacity="${glow(0.5)}"/><path d="${deck}" fill="#080706"/><path d="${deck}" fill="url(#heat)" fill-opacity="${glow(1)}"/>`
    + `<path d="${lip}" fill="none" stroke="#FFECE0" stroke-opacity=".22" stroke-width="1.5"/><path d="${lip}" fill="none" stroke="url(#heat)" stroke-opacity="${glow(1)}" stroke-width="2.5"/>${keys}</svg>\n`;
}

mkdirSync('src/assets/keyboards', { recursive: true });
for (const [name, rows, heat] of [['windows', windows(false), 176], ['windows-de', windows(true), 176], ['mac', mac, 126]]) {
  for (const held of [true, false]) {
    const svg = draw(rows, heat, held), file = held ? name : `${name}-rest`;
    writeFileSync(`src/assets/keyboards/${file}.svg`, svg);
    console.log(file, Math.round(svg.length / 1024) + ' KB');
  }
}

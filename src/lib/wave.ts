/** The line of the voice, as the app draws it in its little bar (ui/bar.js): it runs into the cursor and
 * ends there with a round tip. `ran`: how far it has run. `loud`: how loud the voice is, 0 to 1. */
export const WAVE = { height: 25, long: 61, turn: 40, gap: 12.5 };

export function wave(ran: number, loud: (part: number) => number): string {
  const { height, long, turn } = WAVE;
  let path = '';
  for (let d = 0; d <= long; d += 2.5) {
    const y = height / 2 + height * 0.32 * loud(d / long) * Math.sin(((d + ran) / turn) * 2 * Math.PI);
    path += `${path ? 'L' : 'M'}${(long - d).toFixed(1)} ${y.toFixed(2)}`;
  }
  return path;
}
/** Somebody speaks, for a picture that does not move. */
export const speaking = (part: number) => 0.75 + 0.05 * Math.sin(part * Math.PI);

/** The app's tick (ui/bar.js, `drawTick`): the line folds into its white part, the cursor becomes its orange
 * tip. In heights of the cursor, from the middle of the cursor. */
const TICK = [[-1.076, 0.046], [-0.702, 0.42], [-0.111, -0.296]] as const;
const TIP = [[-0.015, -0.412], [-0.21, -0.176]] as const;
const between = (a: number, b: number, part: number) => a + (b - a) * part;

/** The line and the cursor, `fold` of the way to the tick. 0: they are as in the logo. 1: a tick. */
export function sign(ran: number, loud: (part: number) => number, fold: number) {
  const { height, long, turn, gap } = WAVE;
  const x = long + gap, middle = height / 2, k = 1 - (1 - fold) ** 3, points = 32;
  let line = '';
  for (let i = 0; i <= points; i++) {
    const u = i / points, d = long * (1 - u);
    const [from, to, part] = u < 0.4 ? [TICK[0], TICK[1], u / 0.4] : [TICK[1], TICK[2], (u - 0.4) / 0.6];
    const y = middle + height * 0.32 * loud(d / long) * Math.sin(((d + ran) / turn) * 2 * Math.PI);
    line += `${line ? 'L' : 'M'}${between(long - d, x + between(from[0], to[0], part) * height, k).toFixed(1)} ${between(y, middle + between(from[1], to[1], part) * height, k).toFixed(2)}`;
  }
  const foot = 3.75 * (1 - k);
  const [top, end] = TIP.map(([tx, ty], i) => [between(x, x + tx * height, k), between(i ? height - 1.2 : 1.2, middle + ty * height, k)]);
  const feet = foot > 0.05 ? [top, end].map(([fx, fy]) => `M${(fx - foot).toFixed(1)} ${fy.toFixed(2)}H${(fx + foot).toFixed(1)}`).join('') : '';
  return { line, cursor: `M${top.map((n) => n.toFixed(2)).join(' ')}L${end.map((n) => n.toFixed(2)).join(' ')}${feet}`, thick: k };
}

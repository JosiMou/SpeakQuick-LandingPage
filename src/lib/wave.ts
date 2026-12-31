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

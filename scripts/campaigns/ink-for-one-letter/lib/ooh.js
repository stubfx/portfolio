// Out of home: twelve billboards, one word each. Laid end to end they write the letter, and the line enters and leaves
// every poster at the same height, so wherever two of them meet, the line goes on. Sydney first, Honolulu last,
// each one unveiled at eight in the morning, local time.
import { C, hand, spline, nibStroke, caps, SERIF, inkAge } from './ink.js';

export const RELAY = [
  ['I', 'SYDNEY', 21], ['only', 'TOKYO', 23], ['had', 'SHANGHAI', 0], ['ink', 'MUMBAI', 2.5], ['for', 'DUBAI', 4], ['one', 'PARIS', 7],
  ['letter,', 'LONDON', 8], ['so', 'SÃO PAULO', 11], ['this', 'NEW YORK', 13], ['one', 'MEXICO CITY', 14], ['is', 'LOS ANGELES', 16], ['yours.', 'HONOLULU', 18],
]; // word, city, the UTC hour when it is 08:00 there (the launch day, Sydney's morning first)

const title = (s) => s.split(' ').map((w) => w[0] + w.slice(1).toLowerCase()).join(' ');

/** The line of poster k (0-based) in poster units: x 0..3 across, y down, the baseline at 0.62. */
export function posterLine(k) {
  const word = RELAY[k][0];
  const { pts, width } = hand(word, { join: true });
  const xh = 0.21, x0 = 1.5 - (width * xh) / 2, by = 0.62, edge = 0.1;
  const ctrl = [{ x: -0.02, y: by - edge * xh, corner: 0 }, { x: x0 - 0.35, y: by - edge * xh, corner: 0 },
    ...pts.map((p) => ({ ...p, x: x0 + p.x * xh, y: by - p.y * xh })),
    { x: x0 + width * xh + 0.35, y: by - edge * xh, corner: 0 }, { x: 3.02, y: by - edge * xh, corner: 0 }];
  return { pts: spline(ctrl, 0.002), xh };
}

/** Draws poster k at (x, y), w px wide (3:1). sealed: the morning after, Sydney's poster gets the seal. */
export function drawPoster(ctx, k, x, y, w, { sealed = false, drawSeal } = {}) {
  const s = w / 3, h = s;
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = C.vellum; ctx.fillRect(x, y, w, h);
  const { pts, xh } = posterLine(k);
  const S = pts.map((p) => ({ x: x + p.x * s, y: y + p.y * s }));
  const a = (40 * Math.PI) / 180, hw = (0.2 * xh * s) / 2;
  nibStroke(ctx, S, 0, S.length, () => [Math.cos(a) * hw, -Math.sin(a) * hw], () => C.ink, Math.max(1, s * 0.0016));
  const [word, city, utc] = RELAY[k];
  const m = 0.075 * s;
  caps(ctx, `${city} · 08:00`, x + m, y + m + 0.03 * s, 0.03 * s, { track: 0.42, align: 'left', weight: 500 });
  caps(ctx, `${k + 1} / 12`, x + w - m, y + m + 0.03 * s, 0.03 * s, { track: 0.42, align: 'right', weight: 500 });
  caps(ctx, 'MAISON VÉLIN', x + w - m, y + h - m, 0.026 * s, { track: 0.5, align: 'right', weight: 500 });
  caps(ctx, 'UNE', x + m, y + h - m, 0.026 * s, { track: 0.5, align: 'left', weight: 500 });
  ctx.font = `italic 400 ${0.034 * s}px ${SERIF}`; ctx.fillStyle = C.ink; ctx.textAlign = 'left';
  ctx.fillText('Ink for one letter.', x + m + 0.13 * s, y + h - m);
  const next = k < 11 ? `The line goes on in ${title(RELAY[k + 1][1])}.` : 'The line goes back to Sydney.';
  ctx.font = `italic 400 ${0.03 * s}px ${SERIF}`; ctx.textAlign = 'right';
  ctx.fillText(next, x + w - m, y + (0.62 - 0.1 * xh) * s - 0.04 * s);
  if (sealed && drawSeal) drawSeal(ctx, x + 0.62 * s, y + 0.5 * s, 0.13 * s, { press: 1, rot: -0.3 });
  ctx.restore();
}

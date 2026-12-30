// page.mjs: the ink page: captions, the presenter and the map. Shared by the videos after the first.
import { L, P, T, G, O, inked, fig, port, disc, box, clip, clamp, go, arms, HANG, YOU, RED } from './look.mjs';
import { WORLDS, VIEWS } from './worlds.mjs';
const I = '#1d1d20', MID = 'middle', PAPER = '#fbfaf6';
export const cap = (t, a, b, s, c = '#fff4e2', y = 74, z = 42, x = 560, an = MID, f = 'FR') => { const o = Math.min(go(t, a, .35), 1 - go(t, b - .3, .3)); return O(o, T(x, y + 10 * (1 - go(t, a, .4)), s, z, c, an, f)); };
export const wipe = (x, y, w, h, u, inner) => u <= 0 ? '' : u >= 1 ? inner : clip(box(x, y, w * u, h), inner);
export const you = (t, x, o = {}) => { const m = o.talk, r = arms(HANG, o.pose || { e: [70, -246], w: [106, -262], open: 1 }, o.up ?? 1); r.w = [r.w[0] + 3 * Math.sin(t * 1.7), r.w[1] + 5 * Math.sin(t * 2.1)]; return inked(() => `<circle cx="${x}" cy="262" r="190" fill="#e9b9a0" opacity=".5"/>` + L(disc(x - 7, 256, 190), 1.4) + fig(x, 860 + 1.5 * Math.sin(t * 2), 1.75, { ...YOU, brow: o.brow ?? .6, look: o.look, talk: m, blink: (t + .4) % 3.3 < .13, tilt: (o.tilt || 0) + 1.6 * Math.sin(t * 1.3), R: r })); };
// the map
export const STOPS = [[130, 455], [290, 300], [455, 445], [610, 270], [765, 425], [900, 255], [1010, 430]], RR = 60;
export const TR = [[40, 545], ...STOPS, [1090, 330]], trail = TR.slice(1).map((b, i) => L(`M${TR[i].join(' ')}Q${(TR[i][0] + b[0]) / 2} ${(TR[i][1] + b[1]) / 2 + 40} ${b.join(' ')}`, 2.6, RED, 'stroke-dasharray="3 11"')).join('');
export const badge = (i, x, y, r, t, s = 1, red = 0) => s <= 0 ? '' : G(x, y, s, port(0, 0, r, VIEWS[i], WORLDS[i](1, t)) + inked(() => L(disc(0, 0, r), 2.4) + L(disc(2, 2, r + 5), red ? 3 : 1, red ? RED : I)));
export const hill = (x, y, s) => G(x, y, s, P('M-70 40L-8 -56L18 -22L34 -40L84 40Z', PAPER) + `<path d="M-70 40L-8 -56L-22 40Z" fill="url(#h2)"/>`);
export const map = (t, { lit = () => 0, tx = 1140, grow = () => 1, show = () => 1 } = {}) => inked(() => hill(470, 190, .9) + hill(1000, 150, .7) + hill(120, 250, .6) + L('M300 545q14 -12 28 0t28 0t28 0M800 560q14 -12 28 0t28 0t28 0M560 575q14 -12 28 0t28 0', 1.6) + clip(box(0, 0, Math.max(1, tx), 630), trail) + STOPS.map(([x, y], i) => { const s = show(i); return s > 0 && lit(i) < 1 ? G(x, y, s, P(disc(0, 0, RR), PAPER)) : ''; }).join('')) + STOPS.map(([x, y], i) => { const s = show(i), u = lit(i); return (s > .4 && u < 1 ? T(x, y + 18 * s, i + 1, 50 * s, I, MID) : '') + (u > 0 ? badge(i, x, y, RR, t, Math.max(.01, u) * grow(i)) : ''); }).join('');

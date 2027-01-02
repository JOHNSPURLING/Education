// Video 8, Habit 7: Sharpen the saw. at(T) gives the picture at T seconds. V(v) turns a time in the recording into a time in the film.
import fs from 'fs'; import { L, P, T, G, O, inked, box, clip, mix, clamp, ease, go, pop, setBoil, RED } from '../style/look.mjs';
import { cap, wipe, you as man, map, open, slide, stop as win, mouth, STOPS } from '../style/page.mjs';
import { inkCells, sawing, sharpen, four, body, mind, heart, spirit, crowd, say, zoom } from './scenes.mjs';
const I = '#1d1d20', AC = '#ffbf75', MID = 'middle', W = '#fff4e2', S = Math.sin, INK2 = '#16223c';
// where the recording is cut, and how much quiet goes in
export const CUTS = [[0, .5], [2.95, .5], [6.8, 6], [11.9, .4], [13.6, 1], [19.7, 1], [23.7, .4], [27, 1.5], [28.7, 1.6], [30.45, 1.6], [31.95, 3.2], [34.45, .6], [36.75, .9], [40.5, .9], [45.35, 1], [48.95, 1.2], [51.28, .8], [54.4, 2.2], [59.55, 1.2], [60.9, .3], [62.6, .3], [67.8, 1.2], [69.25, .3], [70.3, .3], [71.5, .35], [73.1, .3], [74.9, .3], [75.65, .3], [76.9, .3], [78.35, 1.2], [81.6, .7]], VOICE = 82.4, TAIL = 5.6;
export const V = v => v + CUTS.reduce((s, [a, q]) => s + (v >= a ? q : 0), 0), B = i => V(CUTS[i][0]) - CUTS[i][1], DUR = V(VOICE) + TAIL;
export const WORDS = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url))).map(([w, a, b]) => [w, V(a), V(a) + b - a]);
export const MUSIC = [[0, .5], [.5, .16], [B(2) + .3, .16], [B(2) + 1.1, .85], [V(6.8) - .9, .85], [V(6.8) - .1, .16], [B(7), .16], [B(7) + .6, .05], [B(9), .05], [V(30.5), .16], [B(10), .16], [B(10) + .6, .65], [V(31.97) - .7, .65], [V(31.97), .16], [B(15), .16], [B(15) + .8, .07], [B(17) + 1, .07], [V(54.5), .16], [VOICE && V(82.3), .16], [V(82.4) + 1, .85], [DUR - 2, .85], [DUR, 0]];
const you = (t, x, o = {}) => man(t, x, { ...o, talk: mouth(WORDS, t) }), at01 = (t, a, d) => clamp((t - a) / d), push = (t, a, d = .7) => S(at01(t, a, d) * Math.PI);
const HOOK = t => { const m = B(2) + .9, mv = go(t, m, .9), x = mix(285, 845, mv), out = go(t, m - .15, .4); let g = '';
  if (out < 1) g += O((1 - out) * go(t, V(.24), .4), G(0, 14 * (1 - go(t, V(.24), .5)), 1, inkCells(.1 + .9 * go(t, V(2.3), 1), .1 - .07 * go(t, V(5), 1.2), go(t, V(2.05), .25), go(t, V(3.0), .4))));
  g += you(t, x, { up: go(t, .7, .5), look: t > V(1.9) && t < V(3) ? 1.4 : 0, brow: t > V(3.1) ? 1.8 : .8 });
  if (mv > .3) { const a = m + .6; g += cap(t, a, 1e3, 'Habit 7', RED, 160, 34, 80, 'start') + wipe(70, 175, 600, 120, go(t, a + .15, 1), T(76, 262, 'Sharpen the saw', 62, I)) + wipe(80, 300, 95, 10, go(t, a + 1.1, .3), `<rect x="83" y="302" width="90" height="5" fill="${RED}"/>`) + cap(t, a + 1.2, 1e3, 'Look after yourself', I, 356, 27, 82, 'start', 'IN') + cap(t, a + 1.5, 1e3, 'Based on the book by Stephen R. Covey', I, 560, 17, 82, 'start', 'IN'); } return g; };
const MAP = t => map(t, { lit: i => i < 6 ? 1 : 0, grow: i => 1 + .15 * push(t, V(9.2) + i * .17, .7), show: i => i === 6 ? 1 + .22 * go(t, V(10.9), .4) : 1 }) + cap(t, V(8.45), V(10.75), 'The one that keeps them going', I, 82, 42) + cap(t, V(12.1), B(4) + .5, 'Sharpen the saw', RED, 82, 46);
// her story
const SAW = t => { const halt = go(t, V(27.95), .5), z = .2 + .22 * go(t, V(15.7), 2) * (1 - go(t, B(5) - .2, .9)) + .12 * go(t, V(27.9), 2), by = at01(t, B(5) - .1, 1.5);
  return zoom(1 + z, 690, 420, sawing(t, { cut: .03 + .09 * at01(t, B(4), 20), move: 1 - halt, tired: go(t, V(17), .8) * (1 - .6 * go(t, V(23.8), .4)) * (1 - halt), by }) + say(886, 190, 'Your saw’s blunt.', { u: go(t, V(19.96), .3) * (1 - go(t, V(21.85), .25)) }) + say(874, 190, 'Why not sharpen it?', { u: go(t, V(22.1), .3) * (1 - go(t, V(23.9), .3)) }) + say(420, 168, 'I’m too busy sawing!', { c: '#f6c9b8', u: go(t, V(25.3), .3) * (1 - go(t, B(7) + .7, .3)) })); };
const FILE = t => { const a = B(8) + .5, k = at01(t, a, B(9) + .5 - a), on = 1 - go(t, B(9) + .5, .3); return zoom(1.25 + .1 * at01(t, B(8), 6), 575, 440, sharpen(t, k, on)) + cap(t, V(29.5), B(9) + 1.1, 'Ten minutes.', W, 606, 40); };
const DONE = () => B(10) + 1.7;
const CUT = t => zoom(1.2 + .06 * (1 - go(t, DONE() + .5, 1.2)), 690, 420, sawing(t, { k: 1, sp: 9, cut: .1 + .92 * at01(t, V(30.7), DONE() - V(30.7)), move: 1 - go(t, DONE() - .1, .3), off: at01(t, DONE(), .6), turn: .6 * go(t, DONE() + .3, .5), by: 1 })) + cap(t, V(33.1), B(11) + .3, 'You are the saw.', AC, 84, 50);
// the four sides
const PAGE = i => { const p = [[36.8, 37.96, 38.56, 39.84], [40.6, 41.7, 42.4, 43.3], [45.5, 46.9], [49.3, 50.3, 51.5, 53.3]][i].map(V), w = [['Move', 'Eat well', 'Sleep'], ['Read', 'Learn', 'Make'], ['With people who are glad you’re there'], ['Quiet', 'Music', 'What matters']][i], xs = w.length > 1 ? [375, 560, 745] : [560]; return t => w.map((s, j) => cap(t, p[j + 1], 1e3, s, W, 126, 32, xs[j], MID, 'IN')).join('') + cap(t, -1, 1e3, ['Body', 'Mind', 'Heart', 'Spirit'][i], W, 78, 50); };
const PG = [0, 1, 2, 3].map(PAGE), SIDE = [t => body(t), t => zoom(1 + .07 * at01(t, B(13), 7), 470, 470, mind(t)), t => zoom(1 + .06 * at01(t, B(14), 6), 560, 480, heart(t)), t => zoom(1 + .16 * ease(at01(t, B(15), 10)), 430, 360, spirit(t))].map((f, i) => t => f(t) + PG[i](t));
const QUAD = t => four(t, [1, 1, 1, 1], [0, 1, 2, 3].map(i => at01(t, B(11) + .1 + i * .32, .7)));
const grow = (i, u, inner) => { const e = ease(clamp(u)); return e >= 1 ? inner : e <= 0 ? '' : clip(box(mix(i * 280, 0, e), -5, mix(280, 1120, e), 640), G(mix(i * 280 - 420, 0, e), 0, 1, inner)); };
const next = (t, a, A, Z) => { const u = go(t, a, .7); return u <= 0 ? A(t) : u >= 1 ? Z(t) : G(-1120 * u, 0, 1, clip(box(0, 0, 1120, 630), A(t))) + G(1120 * (1 - u), 0, 1, clip(box(0, 0, 1120, 630), Z(t))); };
const MISS = t => { const a = push(t, V(54.9), 1.5), b = go(t, V(57.1), 1), c = go(t, V(57.97), 1.4); return four(t, [1 - .68 * c, 1 - .68 * c, 1 - .5 * a * (1 - b) - b, 1 - .68 * c]); };
const SPOT = [[700, 230], [930, 230], [700, 330], [930, 330]];
const TRY = t => { const r = [[0, V(61.15)], [3, V(61.55)], [2, V(61.95)]].filter(q => t > q[1]).pop(), i = r ? r[0] : -1; return you(t, 285, { up: go(t, V(60.1), .5), look: t > V(61) && t < V(62.6) ? 1.4 : 0 }) + cap(t, V(60.1), 1e3, 'Try this today', RED, 120, 30, 604, 'start') + SPOT.map(([x, y], j) => cap(t, V(60.5) + j * .13, 1e3, ['Body', 'Mind', 'Heart', 'Spirit'][j], i === j ? RED : I, y, 50, x)).join('') + (r ? `<ellipse cx="${SPOT[i][0]}" cy="${SPOT[i][1] - 16}" rx="98" ry="44" fill="none" stroke="${RED}" stroke-width="4" pathLength="100" stroke-dasharray="${(100 * go(t, r[1], .3)).toFixed(1)} 100"/>` : '') + wipe(600, 420, 470, 80, go(t, V(62.75), .8), T(815, 468, 'Give it 10 minutes.', 44, I, MID)) + cap(t, V(65.7), 1e3, 'It makes the rest work.', I, 530, 28, 815, MID, 'IN'); };
const ALL = ['Take charge', 'Know where', 'What matters', 'Both win', 'Listen', 'Together', 'Recharge'], AT = [69.4, 70.5, 71.7, 73.3, 75.1, 75.9, 77.1];
const SEVEN = t => map(t, { lit: () => 1, grow: i => 1 + .18 * push(t, V(AT[i]), .9) }) + STOPS.map(([x, y], i) => O(go(t, V(AT[i]), .3), P(box(x - 64, y + 73, 128, 27, 6), '#fbfaf6'))  + cap(t, V(AT[i]), 1e3, ALL[i], i === 6 ? RED : I, y + 93, 21, x)).join('') + cap(t, V(68.5), 1e3, 'The 7 habits', I, 82, 48);
const LAST = t => zoom(1.1 - .1 * ease(at01(t, B(29), 9)), 560, 420, crowd(t)) + cap(t, V(80.85), 1e3, 'Pick one.', W, 112, 56, 548, 'end') + cap(t, V(81.95), 1e3, 'And start.', W, 112, 56, 572, 'start') + cap(t, V(82.4) + 1, 1e3, 'The 7 habits, based on the book by Stephen R. Covey', W, 606, 18, 560, MID, 'IN') + O(go(t, DUR - 1.2, 1.1), '<rect width="1120" height="630" fill="#050b12"/>');
const fade = (t, a, d, A, Z) => { const u = go(t, a, d); return u <= 0 ? A(t) : u >= 1 ? Z(t) : A(t) + O(u, Z(t)); };
export const at = t => { setBoil(4 + Math.floor(t * 5) % 3);
  if (t < B(4)) return slide(t, V(6.8) - .75, () => HOOK(t), () => MAP(t));
  if (t < B(5)) { const u = (t - B(4)) / .65; return (u < 1 ? MAP(t) : '') + O(clamp(u * 5), open(6, SAW(t), u, win(6))); }
  if (t < B(9)) return fade(t, B(8) + .05, .6, SAW, FILE);
  if (t < B(11)) return fade(t, B(9) + 1.05, .5, FILE, CUT);
  if (t < B(12) + .2) return (t < B(11) + 1.9 ? CUT(t) : '') + QUAD(t);
  if (t < B(13)) { const u = at01(t, B(12) + .2, .8); return (u < 1 ? QUAD(t) : '') + grow(0, u, SIDE[0](t)); }
  if (t < B(14)) return next(t, B(13) + .15, SIDE[0], SIDE[1]);
  if (t < B(15)) return next(t, B(14) + .2, SIDE[1], SIDE[2]);
  if (t < B(17)) return next(t, B(15) + .3, SIDE[2], SIDE[3]);
  if (t < B(18)) { const u = at01(t, B(17) + 1.2, .8); return (u > 0 ? MISS(t) : '') + grow(3, 1 - u, u < 1 ? SIDE[3](t) : ''); }
  if (t < B(21)) return slide(t, B(18) + .75, () => MISS(t), () => TRY(t));
  if (t < B(29)) return slide(t, B(21) + .4, () => TRY(t), () => SEVEN(t));
  return fade(t, B(29) + .25, .8, SEVEN, LAST);
};

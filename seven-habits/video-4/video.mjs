// Video 4, Habit 3: Put first things first. at(T) gives the picture at T seconds. V(v) turns a time in the recording into a time in the film.
import fs from 'fs'; import { L, P, T, G, O, inked, box, mix, clamp, ease, go, pop, setBoil, RED } from '../style/look.mjs';
import { station, canyon } from '../style/worlds.mjs'; import { cap, wipe, you as man, map, open, slide, stop as win, mouth } from '../style/page.mjs';
import { inkList, pack, grid, loud, board, no, aboard, zoom } from './scenes.mjs';
const I = '#1d1d20', AC = '#ffbf75', MID = 'middle', W = '#fff4e2', S = Math.sin;
// where the recording is cut, and how much quiet goes in
export const CUTS = [[0, .5], [8.24, .2], [10.16, 5.7], [17.28, .8], [22.2, .7], [28.32, .6], [34.52, .6], [36, 1.1], [38.32, .8], [39.92, .7], [43.32, .6], [46.26, .9], [49.8, .3], [52.52, 3.1], [57.36, .8], [65.92, .8], [70.28, 1], [73.24, .7], [75.22, 1.8], [80.8, .9], [83.88, .8], [87.68, .9]], VOICE = 92.5, TAIL = 4.6;
export const V = v => v + CUTS.reduce((s, [a, q]) => s + (v >= a ? q : 0), 0), B = i => V(CUTS[i][0]) - CUTS[i][1], DUR = V(VOICE) + TAIL;
export const WORDS = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url))).map(([w, a, b]) => [w, V(a), V(a) + b - a]);
export const MUSIC = [[0, .5], [.5, .16], [B(2) + .3, .16], [B(2) + 1.1, .85], [V(10.3) - .9, .85], [V(10.3) - .1, .16], [V(57.6) - .5, .16], [V(57.6), .08], [V(65.7), .08], [V(66.3), .16], [V(92.5), .16], [V(92.5) + 1, .85], [DUR - 1.8, .85], [DUR, 0]];
const you = (t, x, o = {}) => man(t, x, { ...o, talk: mouth(WORDS, t) }), at01 = (t, a, d) => clamp((t - a) / d), push = (t, a, d = .7) => S(at01(t, a, d) * Math.PI);
const HOOK = t => { const s = V(8.35), out = go(t, s - .1, .5), m = B(2) + .9, mv = go(t, m, .9), x = mix(285, 845, mv); let g = '';
  const n = [1.9, 2.9, 3.9, 4.75].filter(v => t > V(v)).length; if (out < 1) g += O(go(t, .3, .6) * (1 - out), G(60 * out, 0, 1, inkList(t, n, go(t, V(5.3), .4))));
  g += you(t, x, { up: go(t, .7, .5), look: t > V(1.6) && t < V(5) ? 1.4 : 0, brow: t > s ? 1.8 : .8 });
  const w = go(t, m - .1, .4); if (t > s && w < 1) g += O(1 - w, wipe(590, 200, 520, 80, go(t, V(8.48), .5), T(600, 260, 'So where did', 62, I)) + wipe(590, 280, 520, 90, go(t, V(9), .6), T(600, 340, 'the day go?', 62, RED)));
  if (mv > .3) { const a = m + .6; g += cap(t, a, 1e3, 'Habit 3', RED, 160, 34, 80, 'start') + wipe(70, 180, 600, 92, go(t, a + .15, .7), T(76, 245, 'Put first', 72, I)) + wipe(70, 262, 600, 84, go(t, a + .7, .8), T(76, 325, 'things first', 72, I)) + wipe(80, 350, 95, 10, go(t, a + 1.3, .3), `<rect x="83" y="352" width="90" height="5" fill="${RED}"/>`) + cap(t, a + 1.4, 1e3, 'Make room for what matters', I, 402, 27, 82, 'start', 'IN') + cap(t, a + 1.7, 1e3, 'Based on the book by Stephen R. Covey', I, 560, 17, 82, 'start', 'IN'); } return g; };
const MAP = (t, l = pop(t, V(13.25), .45)) => map(t, { lit: i => i < 2 ? 1 : i === 2 ? l : 0, grow: i => i === 1 ? 1 + .12 * push(t, V(10.5), 1.6) : i === 2 ? 1 + .15 * go(t, V(13.25), .4) : 1 }) + cap(t, V(11.1), V(12.85), 'Know where you’re going', I, 82, 44) + cap(t, V(13.5), V(15.55), 'Make room for it', I, 82, 44) + cap(t, V(15.68), B(3) + .5, 'Put first things first', RED, 82, 44);
const PLAT = t => zoom(1 + .12 * ease((t - B(3)) / 7), 640, 400, station(0, t, clamp((t - B(3) - .2) / 5), 1)) + O(go(t, V(19.2), .5), '<rect width="1120" height="112" fill="#140c16" opacity=".6"/>') + cap(t, V(19.35), B(4) + .5, 'Your week is only so big.', W, 72);
const CASE = t => { const again = .9 * push(t, V(34.9), .8), big = [0, 1, 2].map(i => at01(t, V(38.5) + i * .42, .8)), show = [31.1, 31.8, 32.75].map(v => at01(t, V(v), .55)), bump = [31.5, 32.2, 33.4].map(v => push(t, V(v) + .15) + again), q = at01(t, V(40.35), 2.9), z = go(t, B(10) + .1, 1.6);
  return zoom(1 + .5 * z, 870, 330, pack(t, at01(t, V(22.7), 4.9), 0, 1, { big, show, bump, small: t > V(40.35) ? Math.max(.001, q) : 0, out: at01(t, V(36.45), 1.5) })) + [['Replies', 290, 24.85], ['Scrolling', 500, 25.8], ['Little jobs for others', 780, 26.75]].map(([s, x, v]) => cap(t, V(v), B(5) + .3, s, W, 88, 36, x)).join('') + cap(t, V(34.75), B(7) + .2, 'The big things don’t fit.', W, 88) + cap(t, V(38.55), V(40.9), 'Big things first', AC, 88) + cap(t, V(41.1), B(10) + .3, 'The small stuff fits around them.', W, 88); };
const GRID = t => grid(t, go(t, B(13) + .5, .6), [50.35, 50.9, 51.5, 52].map(v => go(t, V(v), .4)), [go(t, V(50), .4), go(t, V(51.2), .4)]) + cap(t, V(46.5), V(50) + .1, 'How do you know what’s big?', W, 74) + cap(t, B(13) + .5, B(13) + 3.1, 'Most of us forget this one', AC, 74, 38);
const NOISE = t => { const off = go(t, B(14) + .15, .5), on = go(t, V(64.9), .4), l = Math.max(1 - off, .75 * on), q = [60.85, 61.65, 60.1].map(v => go(t, V(v), .5) * (1 - .55 * on)); return zoom(1 + .05 * at01(t, B(13) + 2.6, 15), 560, 330, loud(t, l, .5 * go(t, V(58.8), .8) * (1 - .6 * on), q)) + cap(t, V(53.8), B(14) + .2, 'Urgent is loud.', W, 84) + cap(t, V(58.75), V(65), 'Important is often quiet.', AC, 84); };
const WEEK = t => zoom(1 + .04 * at01(t, B(15), 6), 560, 300, board(t, 4.2 * at01(t, V(66.9), 2.9)));
const KIND = t => no(t, go(t, B(16) + .75, .3), go(t, V(73.45), .35), go(t, V(74.9), .3)) + cap(t, V(72.5), 1e3, 'Say no, kindly.', W, 84);
const TICKET = t => { const c = pop(t, V(76.2), .5), st = pop(t, V(82.05), .3); return c <= 0 ? '' : G(825, 295, c, inked(() => P('M-225 -105H225V-45A20 20 0 0 0 225 -5V105H-225V-5A20 20 0 0 0 -225 -45Z', '#fff', 2.4) + L(`M-185 -5H${mix(-184, 185, go(t, V(77.5), .8))}`, 2) + (t > V(79.3) ? L(`M-185 57H${mix(-184, -35, go(t, V(79.3), .4))}`, 2) : '') + (t > V(80.1) ? L(`M25 57H${mix(26, 185, go(t, V(80.1), .4))}`, 2) : '')) + cap(t, V(77), 1e3, 'One big thing', I, -55, 38, -185, 'start') + cap(t, V(79.3), 1e3, 'Day', I, 85, 19, -185, 'start', 'IN') + cap(t, V(80.1), 1e3, 'Time', I, 85, 19, 25, 'start', 'IN') + (st > 0 ? G(150, 128, mix(1.8, 1, clamp(st)), inked(() => P(box(-98, -28, 196, 56, 8), '#fff', 0) + L(box(-98, -28, 196, 56, 8), 4, RED)) + T(0, 11, 'Can’t miss', 32, RED, MID), -7) : '')); };
const TRY = t => you(t, 285, { up: go(t, V(75.6), .5), look: t > V(79) && t < V(80.9) ? 1.4 : 0 }) + cap(t, V(75.7), 1e3, 'Try this today', RED, 150, 30, 604, 'start') + TICKET(t);
const RIDE = t => aboard(t) + cap(t, V(85.75), B(21) + .1, 'You can fit in what matters.', W, 74);
const END = t => { const c = (t - B(21)) / .55, o = (t - V(89.65)) / .7, u = pop(t, V(88.75), .45), y = go(t, DUR - 1.1, 1);
  return (o >= 1 ? '' : map(t, { lit: i => i < 2 ? 1 : i === 2 ? (c < 1 ? 0 : 1) : i === 3 ? (o > 0 ? 0 : u) : 0, grow: i => i === 3 ? 1 + .15 * go(t, V(88.9), .4) : 1 }) + (c < 1 ? open(2, RIDE(t), 1 - c, win(2)) : '')) + (o > 0 ? open(3, canyon(0, t), o, win(3)) : '') + cap(t, V(90.9), 1e3, 'Next: Habit 4', AC, 62, 25, 560, MID, 'IN') + cap(t, V(91.3), 1e3, 'Think win-win', W, 112, 46) + O(y, '<rect width="1120" height="630" fill="#050b12"/>'); };
const fade = (t, a, d, A, Z) => { const u = go(t, a, d); return u <= 0 ? A() : u >= 1 ? Z() : A() + O(u, Z()); };
export const at = t => { setBoil(4 + Math.floor(t * 5) % 3);
  if (t < B(3)) return slide(t, V(10.3) - .75, () => HOOK(t), () => MAP(t));
  if (t < B(4) + .1) { const u = (t - B(3)) / .65; return (u < 1 ? MAP(t, u < .15 ? 1 : 0) : '') + O(clamp(u * 5), open(2, PLAT(t), u, win(2))); }
  if (t < B(11)) return fade(t, B(4) + .1, .6, () => PLAT(t), () => CASE(t));
  if (t < B(13) + 2.8) return fade(t, B(11), .7, () => CASE(t), () => GRID(t));
  if (t < B(15)) return fade(t, B(13) + 2.8, .5, () => GRID(t), () => NOISE(t));
  if (t < B(16)) return fade(t, B(15), .7, () => NOISE(t), () => WEEK(t));
  if (t < B(18) + 1.1) return fade(t, B(16), .7, () => WEEK(t), () => KIND(t));
  if (t < B(20)) return slide(t, B(18) + 1.1, () => KIND(t), () => TRY(t));
  if (t < B(21)) { const u = (t - B(20)) / .65; return (u < 1 ? TRY(t) : '') + open(2, RIDE(t), u, [825, 295, 40]); }
  return END(t);
};

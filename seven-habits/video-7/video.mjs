// Video 7, Habit 6: Synergise. at(T) gives the picture at T seconds. V(v) turns a time in the recording into a time in the film.
import fs from 'fs'; import { L, P, T, G, O, inked, box, mix, clamp, ease, go, pop, setBoil, RED } from '../style/look.mjs';
import { wood } from '../style/worlds.mjs'; import { cap, wipe, you as man, map, open, slide, stop as win, mouth } from '../style/page.mjs';
import { inkGroup, inkBird, mural, corners, mud, same, table, say, zoom } from './scenes.mjs';
const I = '#1d1d20', AC = '#ffbf75', MID = 'middle', W = '#fff4e2', S = Math.sin;
// where the recording is cut, and how much quiet goes in
export const CUTS = [[0, .5], [13.85, 5.7], [19.2, .3], [23.2, .9], [28.4, .8], [33.9, .7], [37.85, .4], [40, .9], [43.2, .9], [48.03, .9], [51.8, 2.4], [53.2, .3], [57.45, 1.2], [60.1, .4], [64.8, 1.2], [72.35, .5], [74.85, 1.6], [79.55, .4], [81.25, .5], [83.5, 1.5], [87.75, 1.8]], VOICE = 91.52, TAIL = 4.6;
export const V = v => v + CUTS.reduce((s, [a, q]) => s + (v >= a ? q : 0), 0), B = i => V(CUTS[i][0]) - CUTS[i][1], DUR = V(VOICE) + TAIL;
export const WORDS = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url))).map(([w, a, b]) => [w, V(a), V(a) + b - a]);
export const MUSIC = [[0, .5], [.5, .16], [B(1) + .3, .16], [B(1) + 1.1, .85], [V(13.92) - .9, .85], [V(13.92) - .1, .16], [V(34), .16], [V(36), .07], [B(7) + .2, .07], [V(40.1), .16], [B(10), .16], [B(10) + .6, .65], [V(51.92) - .7, .65], [V(51.92), .17], [V(91.52), .16], [V(91.52) + 1, .85], [DUR - 1.8, .85], [DUR, 0]];
const you = (t, x, o = {}) => man(t, x, { ...o, talk: mouth(WORDS, t) }), at01 = (t, a, d) => clamp((t - a) / d), push = (t, a, d = .7) => S(at01(t, a, d) * Math.PI);
const HOOK = t => { const s = V(7.75), out = go(t, s, .4), m = B(1) + .9, mv = go(t, m, .9), x = mix(285, 845, mv); let g = '';
  const n = [V(.9), V(5.6), V(6.35)].filter(v => t > v).length; if (out < 1 && n) g += O((1 - out) * go(t, V(.9), .3), G(60 * out, 0, 1, inkGroup(t, n, .9 * at01(t, V(1), 1.8) + 3.1 * at01(t, V(3.5), 1.9))));
  g += you(t, x, { up: go(t, .7, .5), look: t > V(3.4) && t < V(6.9) ? 1.4 : 0, brow: t > s ? 1.8 : .8 });
  const w = go(t, m - .1, .4); if (t > s && w < 1) g += O(1 - w, wipe(590, 200, 520, 80, go(t, V(8.2), .45), T(600, 260, 'Better off', 60, I)) + wipe(590, 280, 520, 90, go(t, V(8.68), .6), T(600, 340, 'on your own?', 60, RED)));
  if (mv > .3) { const a = m + .6; g += cap(t, a, 1e3, 'Habit 6', RED, 160, 34, 80, 'start') + wipe(70, 175, 600, 120, go(t, a + .15, 1), T(76, 264, 'Synergise', 82, I)) + wipe(80, 300, 95, 10, go(t, a + 1.1, .3), `<rect x="83" y="302" width="90" height="5" fill="${RED}"/>`) + cap(t, a + 1.2, 1e3, 'Make more together', I, 356, 27, 82, 'start', 'IN') + cap(t, a + 1.5, 1e3, 'Based on the book by Stephen R. Covey', I, 560, 17, 82, 'start', 'IN'); } return g; };
const MAP = (t, l = pop(t, V(20.75), .45)) => map(t, { lit: i => i < 5 ? 1 : i === 5 ? l : 0, grow: i => i === 3 ? 1 + .16 * push(t, V(14), 1.6) : i === 4 ? 1 + .16 * push(t, V(17.05), 1.6) : i === 5 ? 1 + .15 * go(t, V(20.75), .4) : 1 }) + cap(t, V(15.1), V(17.2), 'A win for everyone', I, 82, 44) + cap(t, V(17.5), V(20.6), 'A win for everyone + listening', I, 82, 42) + cap(t, V(21.95), B(3) + .5, 'Synergise', RED, 82, 46);
// a caption on a soft dark band along the bottom
const low = (t, a, b, s, c = W) => { const o = go(t, a, .3) * (1 - go(t, b - .25, .3)); return (o > 0 ? O(o, '<defs><linearGradient id="lo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1020" stop-opacity="0"/><stop offset=".45" stop-color="#0b1020" stop-opacity=".88"/><stop offset="1" stop-color="#0b1020" stop-opacity=".96"/></linearGradient></defs><rect y="470" width="1120" height="165" fill="url(#lo)"/>') : '') + cap(t, a, b, s, c, 590, 42); };
// the wall
const IDEAS = t => mural(t, { ideas: at01(t, V(26.1), 1.9), up: [0, 1, 2, 3].map(i => go(t, V(25.9) + i * .35, .5) * (1 - go(t, B(4) - .5, .5))) }) + cap(t, V(24.5), V(25.95) - .05, 'One big wall', W, 84);
const SPLIT = t => corners(t, go(t, V(28.75), 1), at01(t, V(28.9), 1.2)) + low(t, V(30.7), V(31.65), 'It’s fair.') + low(t, V(31.7), B(5) + .4, 'But it’s only four small pictures.');
const MUD = t => mud(t, at01(t, V(34.35), 2.8)) + cap(t, V(36.7), B(6) + .3, 'Nobody minds it.', '#26231f', 275, 48) + cap(t, V(38.15), B(7) + .4, 'Nobody loves it.', '#26231f', 275, 48);
const ASK = t => { const z = go(t, V(40.6), 1.3) * (1 - go(t, V(44.9), .9)), p = go(t, V(43) + .4, .9), one = go(t, V(45.4), .4) * (1 - go(t, V(48.1), .5)), two = go(t, V(46.8), .4) * (1 - go(t, V(48.1), .5)), k = at01(t, V(48.3), B(10) + .3 - V(48.3)), done = go(t, B(10) + .2, .5), look = go(t, V(40.5), .6) * (1 - go(t, V(44.6), .6));
  return zoom(1 + .75 * z + .15 * go(t, B(10) + .4, 2.5), mix(mix(190, 950, p), 565, 1 - z), mix(540, 300, 1 - z), mural(t, { k, look, fly: done, up: [one, two, 0, 0], hi: [one, 0, two, 0] }) + say(262, 338, 'Why that shape?', { u: go(t, V(42.05), .3) * (1 - go(t, V(43) + .5, .3)) }) + say(842, 338, 'What can you see?', { c: '#cfe3e6', u: go(t, V(43.3), .35) * (1 - go(t, V(44.95), .3)) }))
    + [['1 + 1 = 3', 53.4, 55.25], ['1 + 1 = 10', 55.3, 56.05], ['1 + 1 = something new', 56.15, 57.44]].map(([s, a, b], i) => low(t, V(a), V(b) + (i === 2 ? 1 : 0), s, AC)).join(''); };
const DIFF = t => zoom(1.15 - .15 * go(t, B(12) + .6, 1.5), 565, 300, mural(t, { k: 1, fly: 1, hi: [0, 1, 2, 3].map(i => push(t, V(57.9) + i * .4, .8)) })) + low(t, V(58.6), B(13) + .3, 'It works because they’re different.');
const SAME = t => same(t, at01(t, V(62.3), 2), go(t, V(61.9), .5)) + cap(t, V(60.9), V(62.2), 'What if they all thought the same?', W, 84, 38) + cap(t, V(63.1), B(14) + .5, 'One wing, four times', W, 84);
const TABLE = t => { const on = [67.3, 69, 71.05, 72.6].map(v => go(t, V(v), .4)), act = on.map((u, i) => i < 3 ? u * (1 - go(t, V([68.65, 70.05, 72.34][i]), .5)) : u), q = go(t, V(72.5), 1.6); return zoom(1 + .04 * at01(t, B(14), 9) + .26 * q, 860, 420, table(t, on.reduce((a, b) => a + b, 0), act, go(t, V(72.5), .8))); };
const TRY = t => { const x = go(t, V(79.3), .35), y = go(t, V(80.2), .4); return you(t, 285, { up: go(t, V(75.1), .5), look: t > V(81.3) && t < V(83.4) ? 1.4 : 0 }) + cap(t, V(75.2), 1e3, 'Try this today', RED, 100, 30, 604, 'start') + O(go(t, V(76.4), .6), G(0, 10, 1, inkBird(go(t, V(82.1), .8)))) + cap(t, V(78.6), 1e3, '“You’re wrong.”', x > .5 ? '#8b8780' : I, 508, 34, 822) + (x > 0 ? L(`M692 500Q${mix(693, 820, x)} ${mix(500, 494, x)} ${mix(694, 952, x)} ${mix(500, 496, x)}`, 3) : '') + wipe(600, 520, 470, 70, y, T(822, 568, '“Tell me more.”', 44, RED, MID)); };
const IN = () => B(19) + .7, Q = () => B(20) + 1;
const LAST = t => zoom(1 + .08 * at01(t, B(19), 8), 565, 300, mural(t, { k: at01(t, V(84.95), 1.6), fly: go(t, V(86.5), .5), hi: [go(t, V(84.3), .4) * (1 - go(t, V(85.2), .5)), 0, 0, 0] })) + low(t, V(84.1), V(85.45), 'On your own, a piece.') + low(t, V(85.6), Q() - .1, 'Together, the picture.', AC);
const END = t => { const c = (t - Q()) / .55, o = (t - V(89.72)) / .7, u = pop(t, V(88.85), .45), y = go(t, DUR - 1.1, 1);
  return (o >= 1 ? '' : map(t, { lit: i => i < 5 ? 1 : i === 5 ? (c < 1 ? 0 : 1) : (o > 0 ? 0 : u), grow: i => i === 6 ? 1 + .15 * go(t, V(89), .4) : 1 }) + (c < 1 ? open(5, LAST(t), 1 - c, win(5)) : '')) + (o > 0 ? open(6, wood(0, t), o, win(6)) : '') + cap(t, V(90.8), 1e3, 'Next: Habit 7', AC, 56, 25, 560, MID, 'IN') + cap(t, V(91.1), 1e3, 'Sharpen the saw', W, 106, 46) + O(y, '<rect width="1120" height="630" fill="#050b12"/>'); };
const fade = (t, a, d, A, Z) => { const u = go(t, a, d); return u <= 0 ? A() : u >= 1 ? Z() : A() + O(u, Z()); };
export const at = t => { setBoil(4 + Math.floor(t * 5) % 3);
  if (t < B(3)) return slide(t, V(13.92) - .75, () => HOOK(t), () => MAP(t));
  if (t < B(4) + .1) { const u = (t - B(3)) / .65; return (u < 1 ? MAP(t, u < .15 ? 1 : 0) : '') + O(clamp(u * 5), open(5, IDEAS(t), u, win(5))); }
  if (t < B(5)) return fade(t, B(4) + .1, .6, () => IDEAS(t), () => SPLIT(t));
  if (t < B(7)) return fade(t, B(5) + .1, .6, () => SPLIT(t), () => MUD(t));
  if (t < B(12)) return fade(t, B(7) + .2, .7, () => MUD(t), () => ASK(t));
  if (t < B(13)) return fade(t, B(12) + .5, .6, () => ASK(t), () => DIFF(t));
  if (t < B(14)) return fade(t, B(13) + .05, .6, () => DIFF(t), () => SAME(t));
  if (t < B(16)) return fade(t, B(14) + .2, .7, () => SAME(t), () => TABLE(t));
  if (t < IN()) return slide(t, B(16) + .9, () => TABLE(t), () => TRY(t));
  if (t < Q()) { const u = (t - IN()) / .65; return (u < 1 ? TRY(t) : '') + open(5, LAST(t), u, [822, 310, 60]); }
  return END(t);
};

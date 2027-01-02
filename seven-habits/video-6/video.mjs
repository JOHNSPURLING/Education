// Video 6, Habit 5: Seek first to understand. at(T) gives the picture at T seconds. V(v) turns a time in the recording into a time in the film.
import fs from 'fs'; import { L, P, T, G, O, inked, box, mix, clamp, ease, go, pop, setBoil, RED } from '../style/look.mjs';
import { wall } from '../style/worlds.mjs'; import { cap, wipe, you as man, map, open, slide, stop as win, mouth } from '../style/page.mjs';
import { inkReply, inkTalk, talk, say, lamp, zoom } from './scenes.mjs';
const I = '#1d1d20', AC = '#ffbf75', MID = 'middle', W = '#fff4e2', S = Math.sin;
// where the recording is cut, and how much quiet goes in
export const CUTS = [[0, .5], [9.4, 5.7], [14.6, .4], [20.1, .9], [25.74, 1], [30.2, .4], [31.74, .9], [35.88, 1.5], [37.5, 1], [39.6, .5], [41.83, 2.6], [44.1, .5], [46.84, 1.1], [49.86, .5], [51.68, 1.4], [53.95, .4], [56.35, 1], [59.38, .8], [61.15, .8], [62.74, .8], [68.46, 1.3], [76.36, .4], [78.34, 1.1], [83.08, 1.9]], VOICE = 88.56, TAIL = 4.6;
export const V = v => v + CUTS.reduce((s, [a, q]) => s + (v >= a ? q : 0), 0), B = i => V(CUTS[i][0]) - CUTS[i][1], DUR = V(VOICE) + TAIL;
export const WORDS = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url))).map(([w, a, b]) => [w, V(a), V(a) + b - a]);
export const MUSIC = [[0, .5], [.5, .16], [B(1) + .3, .16], [B(1) + 1.1, .85], [V(9.5) - .9, .85], [V(9.5) - .1, .16], [B(7), .16], [B(7) + .7, .06], [V(40.7), .06], [B(10), .02], [V(42), .02], [V(44.2), .08], [V(48.9), .08], [V(49.5), .2], [V(51.3), .2], [B(14) + .6, .45], [V(51.84) - .1, .18], [V(88.56), .16], [V(88.56) + 1, .85], [DUR - 1.8, .85], [DUR, 0]];
const you = (t, x, o = {}) => man(t, x, { ...o, talk: mouth(WORDS, t) }), at01 = (t, a, d) => clamp((t - a) / d), push = (t, a, d = .7) => S(at01(t, a, d) * Math.PI);
const HOOK = t => { const s = V(6.1), out = go(t, s, .45), m = B(1) + .9, mv = go(t, m, .9), x = mix(285, 845, mv), sw = go(t, V(2.5), .45); let g = '';
  if (sw < 1) g += O(go(t, .3, .5) * (1 - sw), inkTalk(3 * at01(t, .5, 2.2)));
  if (sw > 0 && out < 1) g += O(sw * (1 - out), G(60 * out, 0, 1, inkReply(t, at01(t, V(3.9), 1.5))));
  g += you(t, x, { up: go(t, .7, .5), look: t > V(.2) && t < V(2.4) ? 1.4 : 0, tilt: 3 * push(t, V(1.6), .35) + 3 * push(t, V(2), .35), brow: t > V(2.7) ? 1.8 : .8 });
  const w = go(t, m - .1, .4); if (t > s && w < 1) g += O(1 - w, wipe(590, 200, 520, 80, go(t, V(6.75), .55), T(600, 260, 'Listening?', 60, I)) + wipe(590, 280, 520, 90, go(t, V(7.9), .6), T(600, 340, 'Or waiting?', 60, RED)));
  if (mv > .3) { const a = m + .6; g += cap(t, a, 1e3, 'Habit 5', RED, 150, 34, 80, 'start') + wipe(70, 170, 600, 84, go(t, a + .15, .7), T(76, 236, 'Seek first to', 68, I)) + wipe(70, 254, 600, 84, go(t, a + .7, .8), T(76, 314, 'understand', 68, I)) + wipe(80, 342, 95, 10, go(t, a + 1.3, .3), `<rect x="83" y="344" width="90" height="5" fill="${RED}"/>`) + cap(t, a + 1.4, 1e3, 'Listen before you answer', I, 394, 27, 82, 'start', 'IN') + cap(t, a + 1.7, 1e3, 'Based on the book by Stephen R. Covey', I, 560, 17, 82, 'start', 'IN'); } return g; };
const MAP = (t, l = pop(t, V(14.75), .45)) => map(t, { lit: i => i < 4 ? 1 : i === 4 ? l : 0, grow: i => i === 3 ? 1 + .16 * push(t, V(9.55), 1.5) : i === 4 ? 1 + .15 * go(t, V(14.75), .4) : 1 }) + cap(t, V(10.7), V(13.9), 'What do people need?', I, 82, 44) + cap(t, V(16.05), V(18), 'Seek first to understand.', I, 82, 44) + cap(t, V(18.1), B(3) + .5, 'Then to be understood.', RED, 82, 44);
// the bad version: she talks, he jumps in, the line knots up
const QUIT = 'I’m quitting the team.', R1 = [['Talk to the coach.', 590, 168, '#8fbcc4', -3, 27.04, 1], ['Don’t be silly!', 500, 238, '#e9b9a0', 3, 28.12, 0], ['That happened to me once.', 590, 528, '#d9c9a0', -2, 30.26, 0]];
const BAD = t => { const mess = (go(t, V(27.1), .6) + go(t, V(28.2), .6) + go(t, V(30.3), .7)) / 3, off = go(t, V(32.2), .9), low = go(t, V(32.4), 1), z = go(t, V(31.9), 3.5), zi = go(t, V(21.2), 2) * (1 - go(t, V(23.3), 1.3));
  return zoom(1 + .3 * z + .45 * zi, mix(400, 420, z), mix(430, 380, zi), talk(t, { phone: 1, l: { mess, d: at01(t, V(21.7), 2.1) }, low, dim: .85 * low })) + say(168, 186, QUIT, { m: 1, u: go(t, V(23.64), .4) * (1 - go(t, V(26.4), .4)) }) + R1.map(([s, x, y, c, r, v, m]) => { const u = go(t, V(v), .35); return off >= 1 ? '' : O(1 - off, say(mix(800, x, u), mix(300, y, u), s, { c, r: r * u, m, u })); }).join('') + cap(t, V(34.5), B(7) + 1.3, 'He hasn’t understood.', W, 78, 40, 612); };
// So rewind: the same scene runs backwards to where she first spoke
const RW = [B(7) + 1.3, B(8) + .75], REW = t => { const u = at01(t, RW[0], RW[1] - RW[0]), r = mix(RW[0], V(24.2), ease(u)); return BAD(r) + O(Math.min(1, u * 8, (1 - u) * 8), P('M500 300L560 335V265ZM560 300L620 335V265Z', 'rgba(255,244,226,.9)') + Array.from({ length: 5 }, (_, i) => `<rect x="0" y="${(i * 131 + t * 900) % 630}" width="1120" height="3" fill="#fff4e2" opacity=".16"/>`).join('')); };
// the good version: phone away, wait, say it back
const GOOD = t => { const k = .22 * at01(t, B(10), 2.8) + .38 * go(t, V(45), 1.8) + .4 * go(t, V(48.85), 1.3), z = go(t, V(51.84), 2.4), wt = go(t, V(39.7), 2.5) * (1 - go(t, V(43.2), 1.2)), gone = go(t, V(55.1), .7);
  return zoom(1 + .35 * z + .3 * wt, 560, mix(mix(330, 410, wt), 400, z), talk(t, { phone: 1 - go(t, V(38.4), 1), care: go(t, V(39.4), .9), l: { k: clamp(k) }, warm: go(t, V(49), 1.4) })) + say(168, 186, QUIT, { m: 1, u: 1 - go(t, V(37.65), .4) })
    + cap(t, B(10) + .2, V(42.1), 'Wait.', W, 78, 48) + say(566, 212, 'Sounds like you’re fed up?', { m: 1, c: '#cfe3d4', u: go(t, V(44.3), .4) * (1 - go(t, V(46.9), .4)) }) + say(190, 186, 'Not fed up…', { m: 1, u: go(t, V(46.95), .35) * (1 - go(t, V(48.45), .3)) }) + say(190, 186, 'I feel left out.', { m: 1, u: go(t, V(48.85), .4) * (1 - go(t, V(51.84), .4)) })
    + cap(t, V(52.8), V(56.35) - .7, 'The real problem', AC, 78, 42) + R1.map(([s, x, , c, r, v], i) => O(.75 * go(t, V(54.15) + i * .12, .35) * (1 - gone), say([190, 500, 850][i], 560 + 90 * gone, s, { c, r, u: 1 }))).join(''); };
const SIDE = t => { const a = at01(t, B(17) + .1, 2.1), b = at01(t, B(18) + .5, 1.9); return zoom(1 + .05 * at01(t, B(16), 9), 560, 330, lamp(t, a * (1 - b) + (a >= 1 && b > 0 ? 0 : 0), b > 0 ? 0 : 0)) + cap(t, V(56.95), B(17) + .2, 'Understanding', W, 90, 38, 290) + cap(t, V(57.75), B(17) + .2, 'isn’t agreeing', W, 90, 38, 830) + cap(t, V(60.1), B(18) + .6, 'See her side', W, 90, 38, 250) + cap(t, V(61.4), B(19) + .5, 'Keep your own', W, 90, 38, 870); };
const TURN = t => zoom(1 + .12 * at01(t, B(19), 9), 560, 380, talk(t, { care: 1 - go(t, V(63.4), .5), turn: go(t, V(63.4), .6), warm: 1, l: { k: 1, rev: 1, d: at01(t, V(63.9), 1.5), c: '#a9dfe2' } })) + cap(t, V(64), 1e3, 'Then be understood', W, 78, 42);
const BUB = t => { const u = pop(t, V(75), .45); return u <= 0 ? '' : G(814, 378, u, inked(() => P('M-182 -52H182A28 28 0 0 1 210 -24V24A28 28 0 0 1 182 52H-118L-186 90L-164 52H-182A28 28 0 0 1 -210 24V-24A28 28 0 0 1 -182 -52Z', '#fff', 2.6)) + T(0, 14, '“It sounds like…”', 42, RED, MID)); };
const TRY = t => { const x1 = go(t, V(72.75), .35), x2 = go(t, V(73.8), .35); return you(t, 285, { up: go(t, V(68.8), .5), look: t > V(74.9) && t < V(76.3) ? 1.4 : 0 }) + cap(t, V(68.9), 1e3, 'Try this today', RED, 140, 30, 604, 'start') + cap(t, V(70.5), 1e3, 'Fix it', x1 > .5 ? '#8b8780' : I, 222, 40, 604, 'start') + cap(t, V(71.1), 1e3, 'Top it', x2 > .5 ? '#8b8780' : I, 284, 40, 604, 'start') + inked(() => (x1 > 0 ? L(`M596 209H${mix(597, 722, x1)}`, 2.6) : '') + (x2 > 0 ? L(`M596 271H${mix(597, 728, x2)}`, 2.6) : '')) + BUB(t) + cap(t, V(76.6), 1e3, 'Then stop, and listen.', I, 530, 32, 604, 'start'); };
const LAST = t => zoom(1.4 - .4 * ease(at01(t, B(22) + .5, 7)), 560, 420, talk(t, { care: 1, warm: 1, l: { k: 1 } })) + cap(t, V(81.1), B(23) + 1, 'Sometimes, you just need to listen.', W, 78, 38);
const Q = () => B(23) + 1.1, IN = () => B(22) + .6;
const END = t => { const c = (t - Q()) / .55, o = (t - V(85.3)) / .7, u = pop(t, V(84.2), .45), y = go(t, DUR - 1.1, 1);
  return (o >= 1 ? '' : map(t, { lit: i => i < 4 ? 1 : i === 4 ? (c < 1 ? 0 : 1) : i === 5 ? (o > 0 ? 0 : u) : 0, grow: i => i === 5 ? 1 + .15 * go(t, V(84.4), .4) : 1 }) + (c < 1 ? open(4, LAST(t), 1 - c, win(4)) : '')) + (o > 0 ? open(5, wall(0, t), o, win(5)) : '') + cap(t, V(87), 1e3, 'Next: Habit 6', AC, 56, 25, 560, MID, 'IN') + cap(t, V(87.4), 1e3, 'Synergise', W, 106, 46) + O(y, '<rect width="1120" height="630" fill="#050b12"/>'); };
const fade = (t, a, d, A, Z) => { const u = go(t, a, d); return u <= 0 ? A() : u >= 1 ? Z() : A() + O(u, Z()); };
export const at = t => { setBoil(4 + Math.floor(t * 5) % 3);
  if (t < B(3)) return slide(t, V(9.5) - .75, () => HOOK(t), () => MAP(t));
  if (t < RW[0]) { const u = (t - B(3)) / .65; return (u < 1 ? MAP(t, u < .15 ? 1 : 0) : '') + O(clamp(u * 5), open(4, BAD(t), u, win(4))); }
  if (t < RW[1]) return REW(t);
  if (t < B(17)) return fade(t, B(16) + .1, .7, () => GOOD(t), () => SIDE(t));
  if (t < B(20) + .5) return fade(t, B(19) + .1, .7, () => SIDE(t), () => TURN(t));
  if (t < IN()) return slide(t, B(20) + .5, () => TURN(t), () => TRY(t));
  if (t < Q()) { const u = (t - IN()) / .65; return (u < 1 ? TRY(t) : '') + open(4, LAST(t), u, [814, 378, 44]); }
  return END(t);
};

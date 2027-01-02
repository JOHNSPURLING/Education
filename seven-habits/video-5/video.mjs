// Video 5, Habit 4: Think win-win. at(T) gives the picture at T seconds. V(v) turns a time in the recording into a time in the film.
import fs from 'fs'; import { L, P, T, G, O, inked, box, disc, clip, mix, clamp, ease, go, pop, setBoil, RED } from '../style/look.mjs';
import { night } from '../style/worlds.mjs'; import { cap, wipe, you as man, map, open, slide, stop as win, mouth } from '../style/page.mjs';
import { inkPizza, cliffs, fine, room, evening, zoom } from './scenes.mjs';
const I = '#1d1d20', AC = '#ffbf75', MID = 'middle', W = '#fff4e2', S = Math.sin;
// where the recording is cut, and how much quiet goes in
export const CUTS = [[0, .5], [9.8, 5.7], [12.2, .3], [16.2, .9], [22.4, .8], [26.3, 1.1], [29.15, .5], [32.1, .9], [36.95, 1.2], [43.2, .8], [45.03, .8], [46.45, 2.2], [54.05, .8], [57.98, .6], [59.9, .9], [62.05, .5], [63.75, .8], [66.3, 2.1], [71.9, 1.4], [76.35, .5], [79, .6], [81.5, 1.7], [83.75, 1.7]], VOICE = 88.48, TAIL = 4.6;
export const V = v => v + CUTS.reduce((s, [a, q]) => s + (v >= a ? q : 0), 0), B = i => V(CUTS[i][0]) - CUTS[i][1], DUR = V(VOICE) + TAIL;
export const WORDS = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url))).map(([w, a, b]) => [w, V(a), V(a) + b - a]);
export const MUSIC = [[0, .5], [.5, .16], [B(1) + .3, .16], [B(1) + 1.1, .85], [V(10.08) - .9, .85], [V(10.08) - .1, .16], [B(7), .16], [B(7) + .6, .07], [B(8) + .1, .07], [B(8) + 1, .16], [B(11), .16], [B(11) + .7, .5], [V(46.7) - .8, .5], [V(46.7), .16], [VOICE && V(88.48), .16], [V(88.48) + 1, .85], [DUR - 1.8, .85], [DUR, 0]];
const you = (t, x, o = {}) => man(t, x, { ...o, talk: mouth(WORDS, t) }), at01 = (t, a, d) => clamp((t - a) / d), push = (t, a, d = .7) => S(at01(t, a, d) * Math.PI);
const HOOK = t => { const s = V(6.1), out = go(t, s, .5), m = B(1) + .9, mv = go(t, m, .9), x = mix(285, 845, mv); let g = '';
  if (out < 1) g += O(go(t, .3, .6) * (1 - out), G(60 * out, 0, 1, inkPizza(t, go(t, V(3.2), 1.1) + .05 * push(t, V(5.3), .5))));
  g += you(t, x, { up: go(t, .7, .5), look: t > V(1.1) && t < V(4.9) ? 1.4 : 0, brow: t > V(5.2) ? 1.8 : .8 });
  const w = go(t, m - .1, .4); if (t > s && w < 1) g += O(1 - w, wipe(590, 200, 520, 80, go(t, V(7.9), .6), T(600, 260, 'If you win,', 62, I)) + wipe(590, 280, 520, 90, go(t, V(8.94), .5), T(600, 340, 'I lose?', 62, RED)));
  if (mv > .3) { const a = m + .6; g += cap(t, a, 1e3, 'Habit 4', RED, 160, 34, 80, 'start') + wipe(70, 180, 600, 110, go(t, a + .15, 1), T(76, 260, 'Think win-win', 70, I)) + wipe(80, 292, 95, 10, go(t, a + 1.1, .3), `<rect x="83" y="294" width="90" height="5" fill="${RED}"/>`) + cap(t, a + 1.2, 1e3, 'Find an answer that works for both', I, 346, 27, 82, 'start', 'IN') + cap(t, a + 1.5, 1e3, 'Based on the book by Stephen R. Covey', I, 560, 17, 82, 'start', 'IN'); } return g; };
const MAP = (t, l = pop(t, V(12.5), .45)) => map(t, { lit: i => i < 3 ? 1 : i === 3 ? l : 0, grow: i => i < 3 ? 1 + .14 * push(t, V(10.3) + i * .22, .9) : i === 3 ? 1 + .15 * go(t, V(12.5), .4) : 1 }) + cap(t, V(10.6), V(12.3), 'Habits 1 to 3: you', I, 82, 44) + cap(t, V(12.9), V(14.8), 'Habit 4: us', I, 82, 44) + cap(t, V(14.9), B(3) + .5, 'Think win-win', RED, 82, 44);
// the cliffs: half the planks each, then a tug of rope, then he wins
const PULL = t => { const k = .8 * (-push(t, V(23.6), 1.1) + push(t, V(24.7), 1.9)); return k + .12 * S(t * 5); };
const CLIFF = t => { const rope = go(t, V(22.5), .6) * (1 - go(t, V(27.55), .3)), won = go(t, V(27), .55), k = .5 * at01(t, V(27.9), 1.5), got = go(t, V(27.5), .6);
  return zoom(1 + .1 * go(t, V(22.6), 2) * (1 - go(t, V(27.2), 1.2)), 560, 300, cliffs(t, { rope, pull: mix(PULL(t), 1.1, won), a: mix(5 - Math.round(2 * go(t, V(22.5), .4)), 0, got), b: mix(5 - Math.round(1 * go(t, V(22.5), .4)), 10, got) - 7 * at01(t, V(27.9), 1.5), k, gone: at01(t, V(28.8), 3.4), sad: .85 * go(t, V(29.3), 2.2) }))
    + cap(t, V(18.6), V(20.2), 'Both want to get across', W, 84) + cap(t, V(20.5), B(4) + .5, 'Half the planks each', W, 84) + cap(t, V(23.75), V(24.68), '“I want yours.”', W, 110, 40, 270) + cap(t, V(24.75), B(5) + .4, '“No, I want YOURS.”', W, 110, 40, 840) + cap(t, V(27.25), V(29.2), 'He won…', W, 84) + cap(t, V(29.9), B(7) + .4, '…and lost.', W, 84); };
const GIVE = t => { const n = 5 * at01(t, V(32.9), 2.9) + at01(t, V(36.4), .4); return zoom(1.45 + .1 * at01(t, B(7), 6), 150, 330, cliffs(t, { a: 3 - 3 * at01(t, V(32.9), 2.5), b: 7 + 3 * at01(t, V(32.9), 2.5), sad: .9 })) + fine(t, n); };
const BUILD = t => { const c = at01(t, V(39.3), 1.6), q = at01(t, V(41.2), 1.6), j = at01(t, V(43.5), 1.5), near = at01(t, B(10) - .1, 2.3), k = [mix(.25 * c, .5, j), mix(.25 * q, .5, j)], z = go(t, B(10), 2.4);
  return zoom(1 + .5 * z, 560, 330, cliffs(t, { k, a: 5 - 2 * c - 2 * j, b: 5 - 2 * q - 2 * j, near, shake: at01(t, B(10) + 2.1, .6) })) + cap(t, V(37.3), V(39.1), 'Win-win takes two things', W, 84) + cap(t, V(39.3), B(9) + .7, 'Courage', AC, 82, 46, 300) + cap(t, V(39.8), B(9) + .7, 'say what you need', W, 120, 25, 300, MID, 'IN') + cap(t, V(41.25), B(9) + .7, 'Kindness', AC, 82, 46, 820) + cap(t, V(41.9), B(9) + .7, 'care what they need', W, 120, 25, 820, MID, 'IN'); };
const HOME = t => { const n = go(t, V(57.2), .5); return zoom(1 + .05 * at01(t, B(11) + 1.6, 18), 560, 330, room(t, at01(t, V(50.9), .5), at01(t, V(52.9), .5), n, at01(t, V(60.5), .5), at01(t, V(62.4), .5))) + cap(t, V(48.1), V(50.6), 'Friday night. One living room.', W, 72, 38) + cap(t, V(54.35), V(57.2), 'Whose night is it?', W, 72, 38) + cap(t, V(58.25), V(64) - .3, 'What do you really need?', AC, 72, 38); };
const EVE = t => evening(t, .03 + .94 * at01(t, V(64.1), 3.9)) + cap(t, V(64.7), 1e3, 'Enough night for both', W, 84);
const PART = t => zoom(1 + .05 * at01(t, B(17) + 2, 7), 560, 320, cliffs(t, { wave: go(t, V(70.85), .5) })) + cap(t, V(66.9), V(69.6), 'No answer that works for both?', W, 84) + cap(t, V(69.8), V(70.85), 'Not this time.', W, 84) + cap(t, V(70.95), 1e3, 'Still friends.', AC, 84);
const CIRC = t => { const a = pop(t, V(76.5), .5), b = pop(t, V(77.65), .5), j = go(t, V(79.5), .9), f = go(t, V(80.55), .4), x1 = mix(690, 734, j), x2 = mix(965, 916, j), y = 325, lab = (x, l) => T(x, y - 7, 'What do', 25, I, MID) + T(x, y + 25, l, 25, I, MID);
  const h = Math.sqrt(130 * 130 - ((x2 - x1) / 2) ** 2) || 0, cx = (x1 + x2) / 2;
  return inked(() => (f > 0 ? O(f, P(`M${cx} ${y - h}A130 130 0 0 1 ${cx} ${y + h}A130 130 0 0 1 ${cx} ${y - h}Z`, '#e9b9a0', 0)) : '') + (a > 0 ? L(disc(x1, y, 130 * a), 2.6) : '') + (b > 0 ? L(disc(x2, y, 130 * b), 2.6) : '')) + (a > .8 ? lab(x1 - 38 * j, 'you need?') : '') + (b > .8 ? lab(x2 + 38 * j, 'I need?') : '') + O(f, T(cx, y + 9, 'Both', 25, RED, MID)); };
const TRY = t => you(t, 285, { up: go(t, V(72.5), .5), look: t > V(76.4) && t < V(81.2) ? 1.4 : 0 }) + cap(t, V(72.6), 1e3, 'Try this today', RED, 130, 30, 604, 'start') + cap(t, V(74), B(19) + .3, 'When you disagree,', I, 290, 42, 604, 'start') + cap(t, V(75), B(19) + .3, 'ask two questions', I, 345, 42, 604, 'start') + CIRC(t);
const WON = t => zoom(1.65 - .4 * at01(t, B(21), 6), 560, 330, cliffs(t, { k: .5, near: 1, shake: 1, a: 1, b: 1 })) + cap(t, V(81.85), B(22) + .9, 'You don’t have to beat someone to win.', W, 74, 40);
const Q = () => B(22) + .9;
const END = t => { const c = (t - Q()) / .55, o = (t - V(85.85)) / .7, u = pop(t, V(84.95), .45), y = go(t, DUR - 1.1, 1);
  return (o >= 1 ? '' : map(t, { lit: i => i < 3 ? 1 : i === 3 ? (c < 1 ? 0 : 1) : i === 4 ? (o > 0 ? 0 : u) : 0, grow: i => i === 4 ? 1 + .15 * go(t, V(85.1), .4) : 1 }) + (c < 1 ? open(3, WON(t), 1 - c, win(3)) : '')) + (o > 0 ? open(4, night(0, t), o, win(4)) : '') + cap(t, V(87), 1e3, 'Next: Habit 5', AC, 50, 25, 560, MID, 'IN') + cap(t, V(87.4), 1e3, 'Seek first to understand', W, 98, 44) + O(y, '<rect width="1120" height="630" fill="#050b12"/>'); };
const fade = (t, a, d, A, Z) => { const u = go(t, a, d); return u <= 0 ? A() : u >= 1 ? Z() : A() + O(u, Z()); };
export const at = t => { setBoil(4 + Math.floor(t * 5) % 3);
  if (t < B(3)) return slide(t, V(10.08) - .75, () => HOOK(t), () => MAP(t));
  if (t < B(7)) { const u = (t - B(3)) / .65; return (u < 1 ? MAP(t, u < .15 ? 1 : 0) : '') + O(clamp(u * 5), open(3, CLIFF(t), u, win(3))); }
  if (t < B(8)) return fade(t, B(7) + .1, .7, () => CLIFF(t), () => GIVE(t));
  if (t < B(11) + 1.5) return fade(t, B(8) + .3, .8, () => GIVE(t), () => BUILD(t));
  if (t < B(15) + 2) return fade(t, B(11) + 1.5, .7, () => BUILD(t), () => HOME(t));
  if (t < V(66.3) - .7) return fade(t, V(64) - .5, .6, () => HOME(t), () => EVE(t));
  if (t < B(18)) return fade(t, V(66.3) - .7, .6, () => EVE(t), () => PART(t));
  if (t < B(21) + .9) return slide(t, B(18) + .6, () => PART(t), () => TRY(t));
  if (t < Q()) { const u = (t - B(21) - .9) / .65; return (u < 1 ? TRY(t) : '') + open(3, WON(t), u, [825, 325, 36]); }
  return END(t);
};

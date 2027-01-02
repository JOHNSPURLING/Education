// Video 3, Habit 2: Begin with the end in mind. at(T) gives the picture at T seconds. V(v) turns a time in the recording into a time in the film.
import fs from 'fs'; import { L, P, T, G, O, inked, glow, disc, box, mix, clamp, ease, go, pop, setBoil, RED } from '../style/look.mjs';
import { plan, station } from '../style/worlds.mjs'; import { cap, wipe, you as man, map, open, slide, stop as win, mouth } from '../style/page.mjs';
import { inkNav, wonky, party, others, chat, scroll, zoom, back } from './scenes.mjs';
const I = '#1d1d20', AC = '#ffbf75', MID = 'middle', W = '#fff4e2', S = Math.sin;
// where the recording is cut, and how much quiet goes in
export const CUTS = [[0, .5], [6.586, .3], [10.26, 5.7], [17.067, .8], [23.61, .5], [27.38, .7], [30.32, 1.1], [34.1, .6], [36.59, .3], [38.9, 1.1], [40.5, .5], [44.8, .8], [47.49, .8], [49.13, 2.2], [50.25, .6], [51.317, .6], [52.83, 1.3], [56.79, 1.6], [61.12, 1.6], [67.336, .8], [70.89, 1.7], [73.91, .4], [75.886, 1.8], [78.43, .9], [82.27, 1]], VOICE = 86.9, TAIL = 4.6;
export const V = v => v + CUTS.reduce((s, [a, q]) => s + (v >= a ? q : 0), 0), B = i => V(CUTS[i][0]) - CUTS[i][1], DUR = V(VOICE) + TAIL;
export const WORDS = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url))).map(([w, a, b]) => [w, V(a), V(a) + b - a]);
export const MUSIC = [[0, .5], [.5, .16], [B(2) + .3, .16], [B(2) + 1.1, .85], [V(10.47) - .9, .85], [V(10.47) - .1, .16], [B(13), .16], [B(13) + .4, .05], [V(49.4), .05], [V(50), .16], [V(86.9), .16], [V(86.9) + 1, .85], [DUR - 1.8, .85], [DUR, 0]];
const you = (t, x, o = {}) => man(t, x, { ...o, talk: mouth(WORDS, t) });
const HOOK = t => { const s = V(8.5), out = go(t, s - .1, .5), m = B(2) + .9, mv = go(t, m, .9), x = mix(285, 845, mv); let g = '';
  if (out < 1) g += O(go(t, .5, .6) * (1 - out), G(60 * out, 0, 1, inkNav(t, go(t, V(3.6), .3), go(t, V(5.5), .3))));
  g += you(t, x, { up: go(t, .9, .5), look: t > V(2.5) && t < V(5.4) ? 1.4 : 0, brow: t > s ? 1.8 : .8 });
  const w = go(t, m - .1, .4); if (t > s && w < 1) g += O(1 - w, wipe(590, 200, 520, 80, go(t, V(8.7), .6), T(600, 260, 'So why do it', 62, I)) + wipe(590, 280, 520, 90, go(t, V(9.3), .7), T(600, 340, 'with your life?', 62, RED)));
  if (mv > .3) { const a = m + .6; g += cap(t, a, 1e3, 'Habit 2', RED, 160, 34, 80, 'start') + wipe(70, 180, 600, 92, go(t, a + .15, .8), T(76, 245, 'Begin with the', 72, I)) + wipe(70, 262, 600, 84, go(t, a + .7, .8), T(76, 325, 'end in mind', 72, I)) + wipe(80, 350, 95, 10, go(t, a + 1.3, .3), `<rect x="83" y="352" width="90" height="5" fill="${RED}"/>`) + cap(t, a + 1.4, 1e3, 'Know where you’re going', I, 402, 27, 82, 'start', 'IN') + cap(t, a + 1.7, 1e3, 'Based on the book by Stephen R. Covey', I, 560, 17, 82, 'start', 'IN'); } return g; };
const MAP = (t, l = pop(t, V(14.24), .45)) => map(t, { lit: i => i === 0 ? 1 : i === 1 ? l : 0, grow: i => i === 1 ? 1 + .15 * go(t, V(14.24), .4) : 1 }) + cap(t, V(11.7), V(13.85), 'Where do you want to end up?', I, 82, 44) + cap(t, V(15.15), B(3) + .5, 'Begin with the end in mind', RED, 82, 44);
// the house with no plan. ph counts the pieces that have landed
const STEPS = [[B(3) + .7, 1], [V(19.1), 1], [V(20.1), 1], [V(21.4), 1], [V(24.1), 1], [V(26), 1], [V(28.1), 1], [V(28.9), 1]];
const MESS = t => { const rw = ease((t - B(6) - .2) / (V(32) - B(6) - .2)), ph = STEPS.reduce((s, [a]) => s + clamp((t - a) / .55), 0) * (1 - rw), hit = STEPS.reduce((s, [a]) => s + (t > a + .5 && rw === 0 ? Math.exp(-(t - a - .5) * 9) * S((t - a) * 60) : 0), 0);
  const zi = go(t, V(23.9), 1.2), zs = go(t, V(25.9), .9), zo = go(t, V(27.5), 1.3), z = mix(1, 1.7, zi * (1 - zo)), cx = mix(790, 960, zs), cy = mix(350, 440, zs), work = (1 - go(t, V(23.5), .5)); const k = zi * (1 - zo);
  let g = `<g transform="translate(${mix(560, 560, k)} ${315 + 2.5 * hit}) scale(${z}) translate(${-mix(560, Math.min(cx, 1120 - 560 / z), k)} ${-mix(315, Math.min(cy, 630 - 315 / z), k)})">${wonky(ph / 8.8, t, work)}</g>`;
  return g + cap(t, V(19.3), V(23.5), 'No plan. Just bricks.', W, 78) + cap(t, V(28), B(6) + .2, 'Busy isn’t the same as getting somewhere.', W, 78) + back(t, go(t, B(6) + .2, .2) * (1 - go(t, V(31.7), .3)) * .9); };
const DRAW = t => { const k = .999 * go(t, V(37.9), 1.7), d = clamp((t - V(32.3)) / 4.6), zz = ease((t - B(10)) / 1.1), z = 1 + 8 * zz * zz, q = mix(1, 1.05, go(t, V(34.4), 6)) * z;
  return `<g transform="translate(${mix(560, 560, zz)} 315) scale(${q}) translate(${-mix(560, 802, clamp(zz * 1.6))} ${-mix(315, 380, clamp(zz * 1.6))})">${plan(k, t, d)}</g>` + cap(t, V(34.5), V(36.6) + .05, 'Everything gets made twice.', W, 78) + cap(t, V(36.8), B(9) + .6, 'First in your mind.', W, 78, 42, 588, 'end') + cap(t, V(38), B(9) + .6, 'Then for real.', AC, 78, 42, 604, 'start') + cap(t, V(39.3), B(10) + .5, 'What are you building?', W, 78); };
const KW = [['Kind', 250, 49.76], ['Brave', 560, 50.8], ['Always there', 870, 52.1]];
const PARTY = (t, words = 1) => { const zi = ease((t - V(43.2)) / 5), zo = go(t, B(13) + 1.1, 1.5), z = 1 + .35 * zi * (1 - zo), hush = go(t, B(13), .5) * (1 - go(t, V(49.3), .6)); return zoom(z, 540, 420, party(t, KW.map(([, , v]) => words * go(t, V(v), .5)), go(t, V(46.3), .6), clamp((t - V(52)) / 1.2))) + O(.3 * hush, '<rect width="1120" height="630" fill="#120a18"/>') + cap(t, V(41.9), V(44.6), 'Five years from now', W, 152) + cap(t, V(47.8), B(13) + 1.9, 'What do you hope they say?', W, 84); };
// the same words come down and become the foundations
const STONES = t => { const near = go(t, B(16) + .5, 1.4) * (1 - go(t, V(54.5), 1.5)), d = clamp((t - V(54.5)) / 2);
  const ws = KW.map(([s, x], i) => { const a = B(16) + .25 + i * .22, u = ease((t - a) / 1.3), on = go(t, a + 1.15, .3), X = mix(x, [558, 674, 805][i], u), Y = mix(160, 554, u) - 30 * S(u * Math.PI); return O(on, P(box([502, 618, 734][i], 526, [112, 112, 143][i], 42, 4), ['#2f6aa6', '#2b5f98', '#2f6aa6'][i])) + T(X, Y, s, mix(46, 20, u), '#ffe9c4', MID); }).join('');
  return zoom(1 + .9 * near, 770, 600, O(go(t, B(16), .9), plan(0, t, d)) + O(go(t, B(16) + 1.4, .3), P(box(486, 522, 408, 48), '#06142b')) + ws); };
const OTHERS = t => zoom(1 + .05 * clamp((t - B(17)) / 6), 560, 315, others(ease((t - V(57.5)) / 1.5), t));
const CHAT = t => zoom(1 + .1 * ease((t - B(18)) / 8), 560, 400, chat(t, go(t, V(65.4), 1.6))) + cap(t, V(61.7), V(63.3), 'It works for small things too', W, 592) + cap(t, V(65.1), B(19) + .4, 'How do we both want to feel?', AC, 592);
const PHONE = t => zoom(1.03, 560, 315, scroll(clamp((t - V(67.5)) / 1.9), t, clamp((t - V(70.3)) / 1.3))) + cap(t, V(69.6), V(71.2), 'What am I here for?', AC, 78);
const CARD = t => { const c = pop(t, V(73.5), .5), pin = pop(t, V(77.1), .35), bl = t > V(75.7) && t < V(76.3) && Math.floor(t * 2.5) % 2; return c > 0 ? G(825, 305, c, inked(() => P(box(-225, -115, 450, 230, 6), '#fff', 2.4) + (t > V(75.5) ? L(`M-185 65H${mix(-184, 185, go(t, V(75.5), .7))}`, 2) : '') + (bl ? L('M-180 28V58', 3, RED) : '')) + cap(t, V(74.3), 1e3, 'I want to be', I, -45, 50, -185, 'start') + cap(t, V(75), 1e3, 'someone who…', I, 20, 50, -185, 'start') + (pin > 0 ? G(0, -112, pin, inked(() => L('M0 0V20', 2.4) + P(disc(0, -4, 11), RED, 2))) : ''), mix(0, -1.5, clamp(pin))) : ''; };
const TRY = t => you(t, 285, { up: go(t, V(71.3), .5), look: t > V(75.6) && t < V(76.1) ? 1.4 : 0 }) + cap(t, V(71.5), 1e3, 'Try this today', RED, 150, 30, 604, 'start') + CARD(t);
const HOME = t => zoom(1 + .07 * clamp((t - B(23)) / (B(24) - B(23))), 690, 400, plan(mix(.55, 1, go(t, B(23) + .4, 2.2)), t, 1)) + cap(t, V(79), V(80.35), 'Your plan can change.', W, 78) + cap(t, V(80.6), B(24) + .1, 'Make sure it’s yours.', AC, 78);
const END = t => { const c = (t - B(24)) / .55, o = (t - V(84.5)) / .7, u = pop(t, V(83.4), .45), y = go(t, DUR - 1.1, 1);
  return (o >= 1 ? '' : map(t, { lit: i => i === 0 ? 1 : i === 1 ? (c < 1 ? 0 : 1) : i === 2 ? (o > 0 ? 0 : u) : 0, grow: i => i === 2 ? 1 + .15 * go(t, V(83.6), .4) : 1 }) + (c < 1 ? open(1, HOME(t), 1 - c, win(1)) : '')) + (o > 0 ? open(2, station(0, t, clamp((t - V(84.5)) / 3)), o, win(2)) : '') + O(go(t, V(85.3), .5), '<rect width="1120" height="150" fill="#140c16" opacity=".55"/>') + cap(t, V(85.4), 1e3, 'Next: Habit 3', AC, 62, 25, 560, MID, 'IN') + cap(t, V(85.7), 1e3, 'Put first things first', W, 112, 46) + O(y, '<rect width="1120" height="630" fill="#050b12"/>'); };
const fade = (t, a, d, A, Z) => { const u = go(t, a, d); return u <= 0 ? A() : u >= 1 ? Z() : A() + O(u, Z()); };
export const at = t => { setBoil(4 + Math.floor(t * 5) % 3);
  if (t < B(3)) return slide(t, V(10.47) - .75, () => HOOK(t), () => MAP(t));
  if (t < V(31.6)) { const u = (t - B(3)) / .65; return (u < 1 ? MAP(t, u < .15 ? 1 : 0) : '') + O(clamp(u * 5), open(1, MESS(t), u, win(1))); }
  if (t < B(10) + .5) return fade(t, V(31.6), .7, () => MESS(t), () => DRAW(t));
  if (t < B(16)) return fade(t, B(10) + .5, .6, () => DRAW(t), () => PARTY(t));
  if (t < B(17)) return (t < B(16) + 1 ? PARTY(t, 0) : '<rect width="1120" height="630" fill="#071a38"/>') + STONES(t);
  if (t < B(18)) return fade(t, B(17), .7, () => '<rect width="1120" height="630" fill="#071a38"/>' + STONES(t), () => OTHERS(t));
  if (t < B(19)) return fade(t, B(18), .7, () => OTHERS(t), () => CHAT(t));
  if (t < V(70.89) - .6) return fade(t, B(19), .7, () => CHAT(t), () => PHONE(t));
  if (t < B(23)) return slide(t, V(71.16) - .65, () => PHONE(t), () => TRY(t));
  if (t < B(24)) { const u = (t - B(23)) / .65; return (u < 1 ? TRY(t) : '') + open(1, HOME(t), u, [825, 305, 40]); }
  return END(t);
};

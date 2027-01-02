// The new places in video 5. All of them move with t.
import { L, P, T, shade, sky, glow, G, O, box, disc, clip, fig, mix, inked, clamp, ease, arms, HANG, ELLA, SAM, JO, KIT, MAYA } from '../style/look.mjs';
import { canyon } from '../style/worlds.mjs'; export { zoom } from '../video-3/scenes.mjs';
const S = Math.sin, MID = 'middle', PAPER = '#fbfaf6', RED = '#b9482f', W = '#fff4e2', AC = '#ffbf75', INK = '#1d1d20', DK = '#8a5a45', LT = '#e0a987', TEAL = '#3c7f88', RUST = '#b9643a';
const fist = (x, y, c, z = 1, a = 0) => G(x, y, z, P(box(-10, -10, 20, 20, 7), c) + L('M-5 -3H7M-5 3H7', 1.2, 'rgba(60,30,20,.4)'), a);
// ink: one last slice. u: how far the two forks have come in
const fork = () => P('M-17 -70H-11V-36H-3V-70H3V-36H11V-70H17V-30Q17 -14 6 -10V150H-6V-10Q-17 -14 -17 -30Z', PAPER, 2.4);
export const inkPizza = (t = 0, u = 1) => inked(() => P('M610 470L650 330H1000L1040 470Z', PAPER, 2.6) + P('M650 330L664 176H986L1000 330Z', '#fff', 2.6) + L('M640 440H1010', 1.4) + P('M610 470H1040V496H610Z', PAPER, 2.6) + P(disc(825, 400, 0), PAPER) + P('M736 378Q825 340 914 378L900 392Q825 360 750 392Z', '#e3b98a', 2.4) + P('M750 392Q825 360 900 392L832 462Q825 468 818 462Z', '#f1cf9a', 2.4) + [[796, 394, 11], [846, 392, 12], [824, 424, 10]].map(([x, y, r]) => P(disc(x, y, r), RED, 2)).join('') + G(mix(640, 752, u) + 3 * S(t * 7), mix(300, 372, u), 1, G(0, 0, .82, fork(), 118)) + G(mix(1010, 898, u) - 3 * S(t * 7 + 1), mix(300, 372, u), 1, G(0, 0, .82, fork(), -118)));
const stack = (x, n, y = 420) => Array.from({ length: Math.round(n) }, (_, i) => P(box(x - 42 + (i % 3) * 3, y - 11 - i * 11, 84, 9, 2), ['#b07a4a', '#9a6538', '#c08a56'][i % 3])).join('');
const on = (x, z, o) => fig(x, 420, z, o);
// two cliffs, each with half the planks. pull: -1 to 1, who is winning the rope. rope: 1 while they pull
export const cliffs = (t = 0, { k = 0, rope = 0, pull = 0, a = 5, b = 5, wave = 0, sad = 0 } = {}) => { let g = canyon(k, t, 1); g += stack(118, a) + stack(1002, b); const X1 = 226 + 10 * pull, X2 = 894 + 10 * pull, z = .62;
  const grip = { R: { e: [58, -238], w: [92, -232], none: 1 }, L: { e: [44, -232], w: [-52, -226], none: 1 } }, up = { e: [64, -262], w: [92 + 9 * S(t * 6), -334], open: 1 }, rest = { R: arms(HANG, up, wave), L: HANG };
  // each of them leans back into the pull, turning about the feet; the rope starts at the front fist
  const A1 = rope ? -11 - 4 * pull + 1.2 * S(t * 9) : 0, A2 = rope ? 11 - 4 * pull + 1.2 * S(t * 9 + 1) : 0, hand = (X, m, A, zz) => { const r = A * Math.PI / 180, x = m * 92 * zz, y = -232 * zz; return [X + x * Math.cos(r) - y * S(r), 420 + x * S(r) + y * Math.cos(r)]; };
  if (rope) { const mx = 560 + 26 * pull, j = 2 * S(t * 23), [ax, ay] = hand(X1, 1, A1, z), [bx, by] = hand(X2, -1, A2, z + .02), y = (ay + by) / 2, d = `M${ax} ${ay}L${mx - 54} ${y + 8 + j}M${mx + 54} ${y + 8 - j}L${bx} ${by}`;
    g += L(d, 5, '#160f1a') + L(d, 2.4, '#d8b88a') + [0, 1, 2].map(i => P(box(mx - 58, y - 8 + i * 12 + j, 116, 10, 2), ['#b07a4a', '#9a6538', '#c08a56'][i])).join('') + L(`M${mx - 36} ${y - 12 + j}V${y + 30 + j}M${mx + 36} ${y - 12 + j}V${y + 30 + j}`, 4, '#d8b88a'); }
  const who = (X, zz, A, m, o, c) => G(X, 420, 1, fig(0, 0, zz, { ...o, ...(rope ? { ...grip, tilt: 0 } : rest) }) + (rope ? L(`M${m * 92 * zz} ${-232 * zz}L${m * 52 * zz} ${-226 * zz}`, 2.4, '#d8b88a') + fist(m * 92 * zz, -232 * zz, c, zz * 1.25) + fist(m * 52 * zz, -226 * zz, c, zz * 1.25) : ''), A);
  g += who(X1, z, A1, 1, { ...ELLA, tilt: sad ? 7 : 1.5 * S(t) }, LT) + who(X2, z + .02, A2, -1, { ...SAM, flip: 1, tilt: 1.5 * S(t + 2) }, DK);
  return g + O(sad * .5, '<rect width="1120" height="630" fill="#1a1a38"/>'); };
// one living room, two plans. n: the thoughts (0 what they want, 1 what they need)
const tv = (t) => P(box(456, 250, 208, 122, 8), '#0d1222') + P(box(464, 258, 192, 106, 4), '#1d2a48') + P(box(480, 372, 160, 12, 3), '#3a2433');
const back = (t, warm) => sky('#2a2140', '#4a3350', '#7a5058') + P(box(90, 110, 170, 210, 4), '#151a36') + [[120, 150], [210, 180], [150, 250], [235, 290]].map(([x, y]) => P(disc(x, y, 2.2), W)).join('') + L('M175 110V320M90 215H260', 6, '#3c2c48') + L(box(90, 110, 170, 210, 4), 7, '#3c2c48') + P('M-5 540H1125V640H-5Z', '#33212f') + glow(1010, 190, 300 + 60 * warm, AC, .5 + .2 * warm) + L('M1010 250V560', 7, '#33212f') + P('M965 250L985 176H1035L1055 250Z', '#ffd995');
const sofa = P(box(350, 410, 420, 110, 26), '#5a4268') + P(box(330, 440, 70, 130, 24), '#6a4f78') + P(box(720, 440, 70, 130, 24), '#6a4f78') + P(box(380, 478, 360, 66, 16), '#6a4f78');
const thought = (x, y, w, a, c, m, u) => O(clamp(u * 3), G(x, y, mix(.8, 1, ease(u)), P(box(-w / 2, -36, w, 72, 30), c) + P(disc(m * (w / 2 - 50), 52, 10), c) + P(disc(m * (w / 2 - 38), 74, 6), c) + T(0, 11, a, 29, W, MID, 'IN')));
const BOOK = P('M-44 -26L0 -18L44 -26V30L0 38L-44 30Z', TEAL) + P('M-38 -30L0 -22V30L-38 23Z', '#fff4e2') + P('M38 -30L0 -22V30L38 23Z', '#f1e2c8') + L('M-30 -16L-8 -11M-30 -4L-8 1M30 -16L8 -11M30 -4L8 1', 1.6, 'rgba(60,40,40,.35)');
const reader = (x, y, z, t, o = {}) => { const h = { e: [58, -238], w: [34, -228], none: 1 }; return fig(x, y, z, { ...ELLA, tilt: 5 + S(t), R: h, L: h, ...o }) + G(x, y - 236 * z, z, BOOK + [-1, 1].map(m => fist(m * 44, 8, LT, 1.05)).join('')); };
export const room = (t = 0, a = 1, b = 1, n = 0) => { const w = ['A quiet night', 'Friends over'], q = ['Two quiet hours', 'The room from nine']; let g = back(t, 0) + tv(t) + sofa;
  const ask = { e: [64, -246], w: [98, -262 + 4 * S(t * 1.8)], open: 1 }; g += reader(250, 700, 1.1, t) + fig(860, 700, 1.12, { ...SAM, flip: 1, tilt: 3 + S(t + 1), R: ask, L: HANG });
  return g + O(1 - n, thought(400, 150, 250, w[0], TEAL, -1, a) + thought(730, 150, 250, w[1], RUST, 1, b)) + O(n, thought(408, 150, 284, q[0], TEAL, -1, 1) + thought(742, 150, 340, q[1], RUST, 1, 1)); };
// the same evening, shared out. u: how far the clock has gone
export const evening = (t = 0, u = 1) => { const A = clip(box(70, 130, 470, 340, 18), G(-60, 0, 1, back(t, 0)) + P(box(150, 372, 300, 200, 30), '#5a4268') + reader(300, 620, .98, t)), c = 'rgba(0,0,0,0)';
  const cup = { e: [62, -242], w: [34, -262], none: 1 }, pal = (x, y, z, o, m, i) => G(x, y + 2 * S(t * 2 + i), z, fig(0, 0, 1, { ...o, tilt: m * 5 + 2 * S(t * 1.6 + i), [m > 0 ? 'R' : 'L']: cup }) + G(m * 30, -266, 1, P('M-10 -30H10L7 8H-7Z', i % 2 ? '#e9b9a0' : '#8fbcc4') + P(box(-9, -11, 18, 21, 7), o === SAM || o === MAYA ? DK : LT) + L('M-4 -4H8M-4 2H8', 1.2, 'rgba(60,30,20,.4)')));
  const Bp = clip(box(580, 130, 470, 340, 18), G(-30, 0, 1, back(t, 1)) + pal(650, 625, .88, JO, 1, 0) + pal(985, 625, .88, KIT, -1, 1) + pal(890, 640, .92, MAYA, -1, 2) + pal(762, 640, .95, SAM, 1, 3));
  let g = sky('#171226', '#1f1830', '#2a1f3a') + O(mix(.3, 1, clamp(u * 3)), A) + O(mix(.3, 1, clamp(u * 3 - 1.5)), Bp); g += P(box(70, 510, 980, 26, 13), '#3a2d4a') + P(box(70, 510, Math.max(26, 490 * clamp(u * 2)), 26, 13), TEAL) + (u > .5 ? P(box(560, 510, Math.max(26, 490 * clamp(u * 2 - 1)), 26, 13), RUST) : ''); const x = 70 + 980 * clamp(u); g += P(disc(x, 523, 20), W) + L(`M${x} 523V511M${x} 523L${x + 8} 527`, 3, INK);
  return g + T(84, 578, '7:00', 25, '#cfc4d8', 'start', 'IN') + T(560, 578, '9:00', 25, '#cfc4d8', MID, 'IN') + T(1036, 578, '11:00', 25, '#cfc4d8', 'end', 'IN'); };
// the far end: the bridge is built, and they meet on it
export const meet = (t = 0, k = 1) => canyon(k, t);

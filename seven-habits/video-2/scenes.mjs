// The new places in video 2. All of them move with t.
import { L, P, T, shade, sky, glow, G, O, box, disc, fig, mix, mc, inked, clamp, ease, arms, HANG, MAYA } from '../style/look.mjs';
import { sea } from '../style/worlds.mjs';
const S = Math.sin, rain = (t, n = 70, w = 1.5, c = 'rgba(220,238,245,.34)') => { let d = ''; for (let i = 0; i < n; i++) { const y = (i * 97 + t * 760) % 700 - 40, x = ((i * 157 - (t * 760 + i * 97) * .35) % 1200 + 2400) % 1200 - 20; d += `M${x.toFixed(0)} ${y.toFixed(0)}l-13 36`; } return L(d, w, c); };
export const zoom = (z, x, y, g) => `<g transform="translate(560 315) scale(${z}) translate(${-x} ${-y})">${g}</g>`;
const ROCKS = P('M800 470L842 330L872 372L908 262L950 340L986 300L1040 400L1125 350V520H800Z', '#0a1722') + shade('M800 470L842 330L872 372L908 262L950 340L986 300L1040 400L1125 350V520H800Z', 'M842 330L872 372L850 520H790ZM908 262L950 340L930 520H880ZM986 300L1040 400L1020 520H965Z', .5) + L('M790 452q22 -20 44 0t44 0t44 0t44 0', 3, 'rgba(255,245,225,.4)');
// she lets go: arms down, the rocks get closer. u 0 to 1
export const drift = (u, t = 0) => sea(0, t, { L: { e: [54, -250], w: [38, -190] }, behind: G(mix(230, 0, u), 0, 1, ROCKS) });
export const steer = (k, t = 0) => sea(k, t, { L: { e: [62, -254], w: [92 + 6 * S(t * 1.35), -214] }, R: { e: [48, -262], w: [-34, -222] } });
// time stops: rain hangs in the air, and light fills the gap. u 0 to 1
export const gap = (u, t = 0) => { const y = 250; return zoom(1.12, 600, 330, sea(0, 3.1)) + O(.5 * u, `<rect width="1120" height="630" fill="#0a1626"/>`) + L('M205 118L170 190H204L160 285', 6, '#fff1cf') + glow(185, 200, 150, '#fff1cf', .5) + glow(560, y, 330, '#ffc98a', .7 * u) + L(`M300 ${y}H${mix(300, 820, u)}`, 3, '#ffdca6', 'stroke-dasharray="2 12"') + P(disc(300, y, 8), '#ffdca6') + O(u, P(disc(820, y, 8), '#ffdca6')) + O(u, P(disc(560, y, 15 + 3 * S(t * 2.2)), '#fff4e2') + L(disc(560, y, 34 + 7 * S(t * 2.2)), 2, '#ffdca6')); };
// the lantern on dark water, from above. r = how far the light reaches; a, b = how much of each circle's words show
export const rings = (r, a = 1, b = 1, t = 0) => { let g = sky('#071521', '#0c2536', '#0a1c2a'), d = ''; for (let i = 0; i < 46; i++) { const x = (i * 211) % 1100, y = (i * 83) % 620; d += `M${x} ${y}q14 ${-5 - 3 * S(t * 1.2 + i)} 28 0t28 0`; } g += L(d, 1.6, 'rgba(140,190,205,.2)');
  g += O(a, L(disc(560, 335, 268), 2.2, 'rgba(215,232,240,.7)', 'stroke-dasharray="4 9"')) + glow(560, 335, r * 1.55, '#ffc070', .75) + P(disc(560, 335, r), 'rgba(255,196,112,.2)') + O(b, L(disc(560, 335, r), 2.6, '#ffd591'));
  g += G(560, 335, 1.05, P('M0 -38C15 -20 17 14 11 32H-11C-17 14 -15 -20 0 -38Z', '#2a1712') + L('M0 -31C10 -16 12 12 8 27H-8C-12 12 -10 -16 0 -31Z', 2.2, '#c8803f') + P(disc(0, 4, 8), '#d0933f') + P(disc(0, 2, 5), '#17141a') + P(disc(0, -16, 5), '#fff1cf'), 4 * S(t));
  const w = (o, x, y, s, c, z = 23) => O(o, T(x, y, s, z, c, 'middle', 'IN')), C = '#c4d6de', D = '#ffe9c4'; g += w(a, 560, 108, 'The weather', C) + w(a, 362, 305, 'The news', C) + w(a, 757, 305, 'Late buses', C) + w(a, 560, 558, 'What people think', C);
  return g + w(b, 560, 262, 'Your effort', D, 21) + w(b, 560, 408, 'Your words', D, 21) + w(b, 560, 436, 'Your next step', D, 21) + O(a, T(60, 92, 'What you care about', 30, C)) + O(b, T(60, 134, 'What you can change', 30, '#ffc070')); };
const PHONE = P(box(-9, -17, 18, 34, 4), '#0d1420') + P(box(-6.500, -13, 13, 25, 2), '#bfe3f0');
// the bus stop. k: 0 waiting, 1 walking on under an umbrella
export const stop = (k, t = 0) => {
  let g = sky(...['#0d1524', '#26364e', '#6a5a66'].map((c, i) => mc(c, ['#1a2338', '#4a4a66', '#d08a68'][i], k))); for (let i = 0; i < 10; i++) { const x = i * 122 - 30, h = 150 + (i * 71) % 170; g += P(box(x, 470 - h, 108, h + 10), '#131c2d'); for (let j = 0; j < 8; j++) if ((i * 3 + j * 5) % 7 < 3) g += P(box(x + 16 + (j % 3) * 30, 492 - h + Math.floor(j / 3) * 40, 14, 20), '#d89c58'); }
  g += P('M-5 470H1125V640H-5Z', '#2b3548') + P('M-5 470H1125V482H-5Z', '#465268') + P('M-5 596H1125V640H-5Z', '#1a2230');
  g += L('M300 480V120Q300 96 330 96H356', 7, '#0c121d') + glow(362, 104, 210, '#ffca86', .8) + P(box(340, 92, 44, 10, 4), '#ffe2ad') + `<ellipse cx="362" cy="540" rx="150" ry="20" fill="#ffca86" opacity=".16"/>`;
  g += P(box(560, 214, 380, 18, 3), '#0c121d') + P(box(576, 232, 348, 260), 'rgba(150,195,215,.16)') + L('M576 232V500M924 232V500M750 232V492', 7, '#0c121d') + P(box(620, 432, 240, 13, 3), '#6b4a32') + L('M650 445V498M830 445V498', 6, '#0c121d') + L('M1006 500V190', 7, '#0c121d') + P(box(966, 176, 80, 62, 6), RED2) + T(1006, 216, 'BUS', 27, '#fff4e2', 'middle', 'IN') + P(box(972, 252, 68, 30, 3), '#0c121d') + T(1006, 273, 'LATE', 17, '#ffbf75', 'middle', 'IN');
  const x = mix(520, 330, k), w = k > 0 && k < 1 ? x / 9 : k === 1 ? 2.1 : 0; g += rain(t, 80, 1.5);
  const f = fig(0, 0, .86, { ...MAYA, flip: k > .3, tilt: mix(9, -2, k), walk: w, R: arms({ e: [52, -250], w: [38, -284], open: 1 }, { e: [54, -262], w: [40, -318] }, k), L: HANG });
  return g + G(x, 585, 1, f + (k > .5 ? L('M-34 -272V-436', 4, '#17141a') + P('M-150 -408C-140 -500 72 -500 82 -408C62 -424 40 -424 24 -408C6 -424 -14 -424 -34 -408C-54 -424 -74 -424 -92 -408C-108 -424 -130 -424 -150 -408Z', '#d0933f') + shade('M-150 -408C-140 -500 72 -500 82 -408C62 -424 40 -424 24 -408C6 -424 -14 -424 -34 -408C-54 -424 -74 -424 -92 -408C-108 -424 -130 -424 -150 -408Z', 'M-150 -400L-34 -490L-92 -400Z', .2) : glow(38, -262, 60, '#bfe3f0', .5) + G(38, -262, .95, PHONE, 10)));
};
const RED2 = '#b9482f';
// the same bus stop, in ink, for the opening
export const inkStop = (t = 0) => inked(() => P(box(690, 196, 340, 14, 2), '#fbfaf6', 2) + L('M704 210V606M1016 210V606', 2.2) + P(box(760, 470, 210, 12, 2), '#fbfaf6') + L('M784 482V606M946 482V606M640 606H1100', 2) + L('M640 606V230', 2.6) + P(box(606, 176, 68, 54, 5), RED2) + fig(850, 604, .72, { ...MAYA, top: '#e9b9a0', skin: '#c9a08a', tilt: 8, R: { e: [52, -250], w: [36, -284], open: 1 } }) + G(878, 416, .9, P(box(-9, -17, 18, 34, 4), '#fbfaf6')) + rain(t, 60, 1.3, '#8d9aa3')) + T(640, 211, 'BUS', 23, '#fbfaf6', 'middle', 'IN');

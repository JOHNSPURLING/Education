// look.mjs: the 7 Habits look. Ink on paper for the presenter and the map; cinematic light for the habit worlds.
import fs from 'fs';
let ink = false, uid = 0; const INK = '#1d1d20', PAPER = '#fbfaf6';
export const RED = '#b9482f', mix = (a, b, k) => a + (b - a) * k;
const font = (n, f) => `@font-face{font-family:${n};src:url(data:font/woff2;base64,${fs.readFileSync(new URL(f, import.meta.url), 'base64')})}`;
export const FONTS = font('FR', './fraunces.woff2') + font('IN', './inter.woff2');
export const L = (d, w = 2, c = INK, o = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
export const P = (d, c, h = 0, w = 1.7) => ink ? `<path d="${d}" fill="${c}"/>${h ? `<path d="${d}" fill="url(#h${h})"/>` : ''}${L(d, w)}` : `<path d="${d}" fill="${c}"/>`;
export const T = (x, y, t, z, c = '#fff4e2', a = 'start', f = 'FR', x2 = '') => `<text x="${x}" y="${y}" font-family="${f}" font-size="${z}" fill="${c}" text-anchor="${a}" ${x2}>${t}</text>`;
export const clip = (d, inner) => { const i = 'k' + uid++; return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${inner}</g>`; };
export const shade = (d, s, o = .36) => clip(d, `<path d="${s}" fill="${ink ? 'url(#h4)' : `rgba(5,12,24,${o})`}"/>`);
export const sky = (...c) => { const i = 'g' + uid++; return `<linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1">${c.map((v, j) => `<stop offset="${j / (c.length - 1)}" stop-color="${v}"/>`).join('')}</linearGradient><rect x="-5" y="-5" width="1130" height="640" fill="url(#${i})"/>`; };
export const glow = (x, y, r, c = '#ffc98a', o = .75) => { const i = 'r' + uid++; return `<radialGradient id="${i}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${i})"/>`; };
export const G = (x, y, s, inner, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${inner}</g>`;
export const box = (x, y, w, h, r = 0) => r ? `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z` : `M${x} ${y}h${w}v${h}h${-w}Z`;
export const disc = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}Z`;
export const inked = fn => { ink = true; const g = fn(); ink = false; return `<g filter="url(#wob)">${g}</g>`; };
const DEFS = `<defs>${[[1, 9, 1.1, 52], [2, 5, 1.1, 38], [3, 5.5, 1.4, -12], [4, 4.6, .9, 52]].map(([n, g, w, a]) => `<pattern id="h${n}" width="${g}" height="${g}" patternUnits="userSpaceOnUse" patternTransform="rotate(${a})"><path d="M0 0V${g}" stroke="${INK}" stroke-width="${w}"/></pattern>`).join('')}<filter id="wob" x="-.05" y="-.05" width="1.1" height="1.1"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter><filter id="gr" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1.4 -.35"/></filter></defs>`;
export const frame = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 630" width="1120" height="630">${DEFS}<rect width="1120" height="630" fill="${PAPER}"/>${inner}<rect width="1120" height="630" filter="url(#gr)" opacity=".14" style="mix-blend-mode:overlay"/></svg>`;
export const reset = () => { uid = 0; ink = false; };
// a round window from the page into a world
export const port = (x, y, r, view, inner) => clip(disc(x, y, r), `<svg x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" viewBox="${view}" preserveAspectRatio="xMidYMid slice">${inner}</svg>`);

/* people: feet at x, y; about 412 high at size 1. L and R: { e: elbow, w: wrist, open } measured from between the feet */
export const YOU = { top: '#16202e', leg: '#101a26', suit: 1, face: 1 };
export const MAYA = { top: '#d0933f', skin: '#8a5a45', fem: 1, hair: 'bob' }, ELLA = { top: '#dfc79c', fem: 1, hair: 'bob' }, SAM = { top: '#3c7f88', skin: '#8a5a45', hair: 'crop' }, JO = { top: '#4f8a6a', hair: 'crop', hairCol: '#5a2f1c' }, LIN = { top: '#a8506a', skin: '#d9a57c', fem: 1, hair: 'bob' }, KIT = { top: '#c9604a', hair: 'bob', fem: 1, hairCol: '#a87a3c' };
export function fig(x, y, z, o) {
  const W = o.fem ? .86 : 1, sk = ink && !o.skin ? PAPER : o.skin || '#e0a987', top = ink && o.suit ? PAPER : o.top, leg = ink ? PAPER : o.leg || '#141d2a', hc = o.hairCol || '#17141a', seam = ink ? INK : '#55657a';
  const HD = 'M-20 -384C-22 -409 22 -409 20 -384L19.5 -364C18 -350 10 -342 0 -341C-10 -342 -18 -350 -19.5 -364Z', J = o.fem ? 'M-12 -336C-26 -330 -42 -326 -44 -308L-36 -262L-31 -236L-41 -176L41 -176L31 -236L36 -262L44 -308C42 -326 26 -330 12 -336Z' : 'M-14 -338C-30 -331 -53 -328 -55 -308L-45 -250L-40 -222L-43 -174L43 -174L40 -222L45 -250L55 -308C53 -328 30 -331 14 -338Z';
  const limb = (p, w, c, h) => { const d = `M${p[0]}Q${p[1]} ${p[1]}T${p[2]}`, e = `M${p[0].join(' ')}L${p[1].join(' ')}L${p[2].join(' ')}`; return (ink ? L(e, w + 3.4) : '') + L(e, w, c) + (ink && h ? L(e, w, 'url(#h2)') : ''); };
  const arm = (m, a = {}) => { const el = a.e || [60, -246], wr = a.w || [55, -186], ang = Math.atan2(wr[1] - el[1], m * (wr[0] - el[0]) * (a.w ? 1 : W)) * 180 / Math.PI, k = a.w ? 1 : W;
    const hand = a.open ? P('M-2 -6C8 -9 20 -8 29 -4L30 1C20 6 8 7 -2 6Z', sk) + P('M5 -6C8 -14 13 -18 17 -16L13 -6Z', sk) : P('M-2 -6C8 -8 16 -6 18 0C16 6 8 7 -2 6Z', sk);
    return `<g transform="translate(${m * wr[0] * k} ${wr[1]}) rotate(${ang}) scale(1 ${m})">${hand}</g>` + limb([[m * (o.fem ? 36 : 45), -308], [m * el[0] * k, el[1]], [m * wr[0] * k, wr[1]]], o.fem ? 16 : 20, top, o.suit); };
  let g = o.hair === 'bob' ? P('M-24 -386C-30 -416 30 -416 24 -386L28 -330C16 -322 -16 -322 -28 -330Z', hc) : '';
  for (const m of [-1, 1]) g += P(`M${-m} -186L${m * 38 * W} -186L${m * 34 * W} -95L${m * 28} -8L${m * 9} -8L${m * 6} -95Z`, leg, 2) + P(`M${m * 8} -10L${m * 29} -10L${m * 38} 1L${m * 8} 1Z`, '#17141a');
  const N = 'M-9 -352L9 -352L11 -330L-11 -330Z'; g += P(N, sk) + shade(N, 'M-20 -356L20 -356L20 -341L-20 -335Z') + arm(-1, o.L) + P(J, top, o.suit ? 2 : 0) + (ink && o.suit ? '' : shade(J, 'M-60 -340L-14 -340L-24 -250L-14 -170L-60 -170Z'));
  if (o.suit) g += P('M-13 -338L13 -338L2 -240L-2 -240Z', '#fdfaf2') + P('M-5 -331L5 -331L3 -322L7 -262L0 -248L-7 -262L-3 -322Z', RED) + [-1, 1].map(m => P(`M${m * 13} -340L${m * 24} -330L${m * 21} -305L${m * 27} -299L${m} -236Z`, top, 2)).join('') + L('M1 -236L2 -176', 1.3, seam); else g += P('M-11 -338C-8 -326 8 -326 11 -338L9 -345L-9 -345Z', sk);
  g += arm(1, o.R);
  let h = (o.suit ? [-1, 1].map(m => P(`M${m * 19} -380C${m * 26} -384 ${m * 26} -362 ${m * 18} -364Z`, sk)).join('') : '') + P(HD, sk) + (ink ? '' : shade(HD, 'M-30 -415L-14 -415L-15 -372L-12 -352L-6 -336L-30 -336Z', .26));
  if (o.hair) h += P(o.hair === 'bob' ? 'M-22 -362C-27 -418 27 -418 22 -362C20 -380 12 -392 -4 -392C-14 -390 -19 -380 -22 -362Z' : 'M-21 -376C-26 -412 24 -416 21 -376C17 -390 6 -393 -8 -391C-16 -389 -19 -384 -21 -376Z', hc);
  if (o.face) { const lk = o.look || 0; h += [-1, 1].map(m => L(`M${m * 4.5} ${-384.5 - (o.brow || 0)}Q${m * 9} ${-387 - (o.brow || 0)} ${m * 14} -385`, 1.7) + `<ellipse cx="${m * 9 + lk}" cy="-376" rx="1.6" ry="1.8" fill="${INK}"/><rect x="${m * 9 - 7.2}" y="-380.5" width="14.4" height="9" rx="1.8" fill="none" stroke="${INK}" stroke-width="1.6"/>` + L(`M${m * 16.4} -377L${m * 20} -378`, 1.3)).join('') + L('M-1.8 -377L1.8 -377', 1.3) + L('M1 -371L3.2 -363L-.5 -362', 1) + (o.talk ? `<path d="M-5.500 -356.500Q0 -355 6 -357Q3 -350 -1 -350.500Q-5 -351 -5.500 -356.500Z" fill="${INK}"/>` : L('M-6 -355Q0 -351.500 7 -356', 1.5)); }
  return `<g transform="translate(${x} ${y}) scale(${o.flip ? -z : z} ${z})">${g}<g transform="rotate(${o.tilt || 0} 0 -345)">${h}</g></g>`;
}

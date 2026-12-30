// Video 1 storyboard, new look: ink page for the presenter and map, cinematic worlds for the habits.
import { L, P, T, G, inked, fig, port, disc, box, YOU, ELLA, RED } from '../style/look.mjs';
import { WORLDS, VIEWS, sea, plan, station, canyon, night, wall, wood } from '../style/worlds.mjs';
const I = '#1d1d20', AC = '#ffbf75', MID = 'middle';
const STOPS = [[130, 455], [290, 300], [455, 445], [610, 270], [765, 425], [900, 255], [1010, 430]];
const badge = (i, x, y, r) => port(x, y, r, VIEWS[i], WORLDS[i](1)) + inked(() => L(disc(x, y, r), 2.4) + L(disc(x + 2, y + 2, r + 5), 1));
const trail = () => { const R = [[40, 545], ...STOPS, [1090, 330]]; return R.slice(1).map((b, i) => L(`M${R[i].join(' ')}Q${(R[i][0] + b[0]) / 2} ${(R[i][1] + b[1]) / 2 + 40} ${b.join(' ')}`, 2.6, RED, 'stroke-dasharray="3 11"')).join(''); };
const hill = (x, y, s) => G(x, y, s, P('M-70 40L-8 -56L18 -22L34 -40L84 40Z', '#fbfaf6') + `<path d="M-70 40L-8 -56L-22 40Z" fill="url(#h2)"/>`);
const map = (n, title) => inked(() => hill(470, 190, .9) + hill(1000, 150, .7) + hill(120, 250, .6) + L('M300 545q14 -12 28 0t28 0t28 0M800 560q14 -12 28 0t28 0t28 0M560 575q14 -12 28 0t28 0', 1.6) + trail() + STOPS.slice(n).map(([x, y]) => P(disc(x, y, 60), '#fbfaf6')).join('')) + STOPS.map(([x, y], i) => i < n ? badge(i, x, y, 60) : T(x, y + 18, i + 1, 50, I, MID)).join('') + title;
const you = (x, o = {}) => inked(() => `<circle cx="${x}" cy="262" r="190" fill="#e9b9a0" opacity=".5"/>` + L(disc(x - 7, 256, 190), 1.4) + fig(x, 860, 1.75, { ...YOU, brow: 1, R: { e: [70, -246], w: [106, -262], open: 1 }, ...o }));
const cap = (a, b, c = '#fff4e2') => T(560, 74, a, 42, c, MID) + (b ? T(560, 122, b, 42, AC, MID) : '');
const S = (say, see, draw, seconds) => ({ say, see, draw, seconds: seconds || +(say.split(/\s+/).length / 2.4 + .2).toFixed(1) });
export default [
  S('Why do some people get the right things done, while others are just busy?', 'INK. He speaks to us. Behind him, paper piles higher on a desk.', () => { let g = inked(() => { let s = fig(800, 655, .95, { ...ELLA, tilt: 5, skin: '#f6e6da', top: '#e9b9a0' }) + P(box(590, 430, 430, 16), '#fbfaf6') + P(box(612, 446, 386, 200), '#fbfaf6', 1); for (const [x, n] of [[618, 15], [885, 21]]) for (let i = 0; i < n; i++) s += P(box(x + (i * 7) % 13, 420 - i * 11, 108, 10), i % 5 === 2 ? '#e9b9a0' : '#fff', 0, 1.3); return s; }); return g + you(285, { talk: 1 }); }),
  S("It's not always talent. And it's not always luck. Often, it's HABIT.", 'Two words are struck out in red. The third stays.', () => you(285, { look: 1.5 }) + T(620, 200, 'Talent', 64, '#8b8a86') + T(620, 290, 'Luck', 64, '#8b8a86') + inked(() => L('M608 182L835 174', 5, RED) + L('M608 272L772 264', 5, RED)) + T(614, 450, 'Habit', 150, I)),
  S('(title screen: theme music only)', 'The pen draws him, then the title. All 8 videos open with this layout.', () => you(845) + T(80, 265, 'The 7 Habits', 88, I) + `<rect x="83" y="292" width="90" height="5" fill="${RED}"/>` + T(82, 345, 'What they are, and why they work', 27, I, 'start', 'IN') + T(82, 560, 'Based on the book by Stephen R. Covey', 17, I, 'start', 'IN'), 4),
  S('In 1989, Stephen Covey wrote a book about seven habits that help people live and work well. Think of them as a journey, with seven stops.', 'The page becomes a map. The red trail draws itself from stop to stop as the camera follows.', () => map(0, T(560, 82, 'Seven habits. One journey.', 46, I, MID))),
  S('The first three are about YOU.', 'Three stops open like windows into other worlds.', () => map(3, T(560, 82, '1 to 3: you', 46, I, MID))),
  S("Habit one: be proactive. You can't choose the weather,", 'CINEMATIC. We fall through the first window into a storm at sea.', () => sea(0) + T(70, 92, 'You can’t choose the weather.', 42)),
  S('but you can steer the boat. So put your energy into what you can change.', 'She takes the tiller. The sail fills, the rain stops, light breaks through.', () => sea(1) + T(70, 92, 'You can steer the boat.', 42)),
  S('Habit two: begin with the end in mind. Nobody builds a house without a plan.', 'Glowing lines draw a house in the dark.', () => plan(0) + cap('Begin with the end in mind')),
  S("Decide where you're going, before you set off.", 'The lines turn solid, the windows light up, dawn arrives.', () => plan(1) + cap('Know where you’re going')),
  S('Habit three: put first things first. Your time is a small suitcase.', 'A night train is waiting. Little things fill the case. What matters is left out.', () => station(0) + cap('Your time is a small suitcase')),
  S('Pack what matters most, before the little things fill it up.', 'It empties and repacks, with the big things first.', () => station(1) + cap('Pack what matters first')),
  S('Get those right, and you can rely on yourself. The next three are about OTHER PEOPLE.', 'INK. Back to the map. Stops 4, 5 and 6 open.', () => map(6, T(560, 82, '4 to 6: other people', 46, I, MID))),
  S("Habit four: think win-win. Don't ask, how do I beat you?", 'CINEMATIC. Two people, two unfinished bridges, one gap.', () => canyon(0) + cap('How do I beat you?')),
  S('Ask, how can we both do well?', 'The bridge joins. They walk out and meet in the light.', () => canyon(1) + cap('How can we both do well?')),
  S('Habit five: seek first to understand, then to be understood.', 'Her words leave her as a glowing tangle. His arms are folded.', () => night(0) + cap('Seek first to understand')),
  S('Listen properly, before you give your answer.', 'He drops his arms and leans in. The tangle settles into one clear line.', () => night(1) + cap('Listen before you answer')),
  S("Habit six: synergise. It's a big word for a simple idea.", 'Four people put four separate pieces on a wall.', () => wall(0) + T(560, 84, 'Four people. Four pieces.', 42, '#fff4e2', MID)),
  S('Together, we can make something none of us could make alone.', 'The pieces slide together into a bird, and the wall lights up.', () => wall(1) + T(560, 76, 'Better together', 42, '#fff4e2', MID)),
  S('And habit seven keeps all the others going. Sharpen the saw. A blunt saw makes every job harder,', 'She saws in a dark forest. The log is hardly marked.', () => wood(0) + cap('A blunt saw makes every job harder')),
  S('so look after your body, your mind, your heart and your spirit.', 'Four seasons slide in, one on each word.', () => wood(1) + ['Body', 'Mind', 'Heart', 'Spirit'].map((w, i) => T(140 + i * 280, 580, w, 42, i === 3 ? '#1b2a44' : '#fff4e2', MID)).join('')),
  S('Seven habits. First yourself. Then other people. Then keep yourself sharp.', 'INK. The finished map, every window open and moving.', () => map(7, T(560, 82, 'Yourself. Others. Stay sharp.', 46, I, MID))),
  S("You don't have to do them all today. Just pick ONE, and start there.", 'He is back. Seven windows beside him; one grows.', () => you(285, { talk: 1 }) + [[600, 150], [735, 150], [870, 150], [1005, 150], [667, 275], [802, 275], [937, 275]].map(([x, y], i) => badge(i, x, y, 52)).join('') + T(802, 445, 'Pick one.', 84, I, MID) + T(802, 505, 'Which one is yours?', 28, RED, MID, 'IN')),
  S("Next time, habit one. How do you steer, when you can't control the wind?", 'CINEMATIC. The first window opens and we are at sea. Music up, then out.', () => sea(0) + T(70, 88, 'Next: Habit 1', 26, AC, 'start', 'IN') + T(70, 142, 'Be proactive', 54)),
];

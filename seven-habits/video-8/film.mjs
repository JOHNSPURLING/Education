// Video 8, Habit 7: Sharpen the saw. Storyboard. JONO 3 throughout.
import { T, O, RED } from '../style/look.mjs';
import { you, map, STOPS } from '../style/page.mjs';
import { inkCells, sawing, sharpen, four, body, mind, heart, spirit, crowd, say } from './scenes.mjs';
const I = '#1d1d20', AC = '#ffbf75', MID = 'middle', W = '#fff4e2', cap = (a, c = W, y = 84, z = 42, x = 560) => T(x, y, a, z, c, MID);
const S = (say, see, draw, extra = .2, fixed) => ({ say, see, draw, seconds: fixed || +(say.split(/\s+/).length / 2.8 + extra).toFixed(1) });
const WORD = ['Take charge', 'Know where', 'What matters', 'Both win', 'Listen', 'Together', 'Recharge'];
export default [
  S("Your phone hits ten per cent, and you plug it in. YOU hit ten per cent. And you just keep going.", 'INK. Two batteries, both nearly empty. The phone gets its charge. "You" does not.', () => you(1, 285, { talk: 'talk' }) + inkCells(.1, .1, 1, 1), 1),
  S('(title screen: theme music only)', 'Same layout and music as the others.', () => you(1, 845) + T(80, 160, 'Habit 7', 34, RED) + T(76, 262, 'Sharpen the saw', 62, I) + `<rect x="83" y="302" width="90" height="5" fill="${RED}"/>` + T(82, 356, 'Look after yourself', 27, I, 'start', 'IN') + T(82, 560, 'Based on the book by Stephen R. Covey', 17, I, 'start', 'IN'), 0, 5),
  S("You've met six habits. This is the one that keeps them all going. Habit seven. Sharpen the saw.", 'The map. Six windows glow in a row, then window 7 opens.', () => map(2, { lit: () => 1, grow: i => i === 6 ? 1.25 : 1 }) + T(560, 82, 'The one that keeps them going', 42, I, MID), .8),
  S("She's been sawing for hours. Pushing harder, and harder. And she's getting nowhere.", 'CINEMATIC. The saw is rusty and blunt. It scrapes to and fro and barely marks the log.', () => sawing(1.2, { cut: .1, tired: 1 }), .6),
  S("Your saw's blunt, says a friend. Why don't you stop and sharpen it? I can't, she says. I'm too busy sawing.", 'He walks up and points it out. She does not even look round.', () => sawing(1.4, { cut: .12, by: 1 }) + say(900, 200, 'Your saw’s blunt.', { m: 0 }) + say(400, 180, 'I’m too busy sawing!', { m: 0, c: '#f6c9b8' }), .9),
  S("But then, she stops. It only takes ten minutes.", 'Quiet. Warm light. She draws a file along the teeth, and the rust turns to bright steel.', () => sharpen(.4, .55), 1.4),
  S("And look at it now.", 'The saw drops through the log in a few strokes. Sawdust flies, and the slice falls.', () => sawing(.35, { cut: .72, k: 1, sp: 8 }), 1.8),
  S("Here's the thing. YOU are the saw. And you've got four sides to keep sharp.", 'The woodland splits into four seasons, one after another.', () => four(1), .6),
  S("Your body. Move. Eat well. And get some sleep.", 'SPRING. Star jumps under the blossom.', () => body(.4) + cap('Body', W, 90, 54), .5),
  S("Your mind. Read. Learn. Make something, just because you want to.", 'SUMMER. She is lost in a book under a big tree.', () => mind(1) + cap('Mind', W, 90, 54), .4),
  S("Your heart. Spend time with people who are glad you're there.", 'AUTUMN. Friends and mugs round a fire.', () => heart(1) + cap('Heart', W, 90, 54), .5),
  S("And your spirit. Somewhere quiet. Some music. Whatever reminds you what matters.", 'WINTER. Alone under the northern lights. The music drops right down.', () => spirit(2) + cap('Spirit', W, 90, 54), 1.2),
  S("Skip one for a day, and you'll be fine. Skip it for months, and everything gets harder.", 'Back to the four seasons. One goes dark, then the other three start to dim.', () => four(1.5, [.75, .75, 0, .75]), .6),
  S("So try this today. Pick the side you've been forgetting. And give it ten minutes. That's not wasted time. That's what makes the rest of it work.", 'INK. He is back. The four words, and one gets a red ring. Then "10 minutes".', () => you(1, 285, { talk: 'talk' }) + T(604, 120, 'Try this today', 30, RED) + ['Body', 'Mind', 'Heart', 'Spirit'].map((s, i) => T(700 + (i % 2) * 230, 230 + Math.floor(i / 2) * 100, s, 50, i === 2 ? RED : I, MID)).join('') + `<ellipse cx="700" cy="314" rx="98" ry="44" fill="none" stroke="${RED}" stroke-width="4"/>` + T(815, 470, 'Give it 10 minutes.', 44, I, MID), .6),
  S("So that's all seven. Take charge. Know where you're going. Do what matters first. Find the win for both. Listen. Make more together. And look after yourself.", 'The whole map. Each window jumps as it is named, and its words appear underneath.', () => map(2, { lit: () => 1 }) + STOPS.map(([x, y], i) => T(x, y + 92, WORD[i], 21, i === 6 ? RED : I, MID)).join('') + T(560, 82, 'The 7 habits', 46, I, MID), .8),
  S("You don't have to be perfect at any of them. Just pick one. And start.", 'CINEMATIC. People from every story, together on the hill as the sun comes up. Music lifts, then the end.', () => crowd(1) + cap('Pick one. And start.', W, 110, 56), 4),
];

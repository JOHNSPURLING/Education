// Video 3, Habit 2: Begin with the end in mind. Storyboard. JONO 3 throughout.
import { T, O, inked, L, P, box, RED } from '../style/look.mjs';
import { plan } from '../style/worlds.mjs'; import { you, map } from '../style/page.mjs';
import { inkNav, wonky, party, stones, others, chat, scroll, zoom } from './scenes.mjs';
const I = '#1d1d20', AC = '#ffbf75', MID = 'middle', W = '#fff4e2', cap = (a, c = W, y = 78, z = 42) => T(560, y, a, z, c, MID);
const S = (say, see, draw, extra = .2, fixed) => ({ say, see, draw, seconds: fixed || +(say.split(/\s+/).length / 2.75 + extra).toFixed(1) });
export default [
  S("You get in the car. You start the engine. The sat nav asks, where to? And you say: just drive.", 'INK. He talks to us. Beside him a sat nav draws itself in, asks, and gets its answer.', () => inkNav(1) + you(1, 285, { talk: 'talk' }), .6),
  S("You'd never do that in a car. So why do it with your life?", 'The sat nav fades. The question writes itself.', () => you(1, 285, { talk: 'oh', brow: 2 }) + T(600, 260, 'So why do it', 62, I) + T(600, 340, 'with your life?', 62, RED), 1),
  S('(title screen: theme music only)', 'Same layout and music as the others. He slides across and the title draws in.', () => you(1, 845) + T(80, 160, 'Habit 2', 34, RED) + T(76, 245, 'Begin with the', 72, I) + T(76, 325, 'end in mind', 72, I) + `<rect x="83" y="352" width="90" height="5" fill="${RED}"/>` + T(82, 402, 'Know where you’re going', 27, I, 'start', 'IN') + T(82, 560, 'Based on the book by Stephen R. Covey', 17, I, 'start', 'IN'), 0, 5),
  S("Before you set off, decide where you want to end up. That's habit two: begin with the end in mind.", 'The map. Window 1 is already lit. Window 2 lights up and opens.', () => map(2, { lit: i => i < 2 ? 1 : 0, grow: i => i === 1 ? 1.2 : 1 }) + cap('Where do you want to end up?', I, 82, 44), .6),
  S("Picture someone building a house. No plan. Just bricks. She's working hard. She's working fast.", 'CINEMATIC. Ella from Video 1. Walls drop in, quickly, one on top of another.', () => wonky(.4, 1) + cap('No plan. Just bricks.'), .4),
  S("But the front door's halfway up the wall. And the stairs go nowhere.", 'The camera finds the door, then the stairs. She stops, and looks up at it.', () => zoom(1.3, 800, 420, wonky(1, 2)), .5),
  S("Being busy isn't the same as getting somewhere.", 'We pull back. The whole lopsided house. A beat of silence.', () => wonky(1, 2) + cap('Busy isn’t the same as getting somewhere.'), 1),
  S('So, rewind. This time, she starts with a drawing.', 'The bricks fly back off. Night falls. One clean blue line begins the house.', () => plan(0, 1, .55), .5),
  S('Everything you make gets made TWICE. First in your mind. Then for real.', 'The lines finish. Then the drawing fills in, and the windows light up.', () => plan(.75, 2, 1) + cap('First in your mind. Then for real.'), .6),
  S("So what are YOU building? Try this. It's five years from now. There's a party, just for you.", 'We drift in through a lit window of the house, into a warm room full of people.', () => party(1, [0, 0, 0]), .6),
  S('Someone who knows you well stands up to speak. What do you HOPE they say?', 'Her friend raises a glass. The room goes quiet, and so does the music.', () => zoom(1.35, 540, 420, party(2, [0, 0, 0])) + cap('What do you hope they say?'), 1.6),
  S('That you were kind? That you were brave? That you were always there?', 'The words glow up among the lights, one at a time.', () => party(3), .5),
  S('Those words are your plan. Everything else gets built on top.', 'The same words settle under the drawing, as foundation stones. The house draws itself on top.', () => stones(0, 1, 1), .5),
  S("And if you don't draw your own plan, other people will happily draw it for you.", 'From above: her plan on a table. Hands reach in from every side and scribble on it.', () => others(1, 1), .5),
  S('It works for small things too. Before a tricky chat, ask: how do we BOTH want to feel at the end?', 'A kitchen table, two mugs, two friends. Steam rises.', () => chat(1) + cap('How do we both want to feel?', W, 592), .4),
  S('Before you pick up your phone, ask: what am I here for?', 'Late at night. Notifications crowd round her. She asks, and they all drop away.', () => scroll(1, 1) + cap('What am I here for?', AC), .7),
  S("So try this today. Finish one sentence: I want to be someone who... Write it down, and keep it where you'll see it.", 'INK. He is back. The sentence writes itself on a card, with a line left blank for you.', () => you(1, 285, { talk: 'talk' }) + T(622, 150, 'Try this today', 30, RED) + inked(() => P(box(600, 190, 450, 230, 6), '#fff', 2.4) + L('M640 370H1010', 2)) + T(640, 260, 'I want to be', 50, I) + T(640, 325, 'someone who…', 50, I), .8),
  S('Your plan can change as you go. Just make sure that it\'s yours.', 'CINEMATIC. Dawn. She stands by the finished house, holding her plan.', () => plan(1, 3, 1) + cap('Make sure it’s yours.'), .6),
  S("Next time, habit three. You know where you're going. So what comes first?", 'INK. Window 2 stays lit. The trail runs on to window 3, which opens on the station.', () => map(2, { lit: i => i < 3 ? 1 : 0, grow: i => i === 2 ? 1.25 : 1 }) + T(560, 50, 'Next: Habit 3', 24, RED, MID, 'IN') + T(560, 96, 'Put first things first', 42, I, MID), 4),
];

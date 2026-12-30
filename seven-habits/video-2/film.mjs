// Video 2, Habit 1: Be proactive. Storyboard. who: M = the woman's own voice (Samara X), otherwise JONO 3.
import { T, G, O, L, P, disc, inked, RED } from '../style/look.mjs';
import { sea } from '../style/worlds.mjs';
import { you, map, badge, STOPS } from '../style/page.mjs';
import { drift, steer, gap, rings, stop, inkStop, zoom } from './scenes.mjs';
const I = '#1d1d20', AC = '#ffbf75', MID = 'middle', W = '#fff4e2', cap = (a, c = W, y = 78) => T(560, y, a, 42, c, MID);
const S = (say, see, draw, extra = .2, fixed) => ({ say, see, draw, seconds: fixed || +(say.replace(/^[A-Z]+: /, '').split(/\s+/).length / 2.65 + extra).toFixed(1) });
export default [
  S("Your bus is late. It's pouring with rain. And your phone's on two per cent.", 'INK. He talks to us. Beside him, a rainy bus stop draws itself in.', () => inkStop(1) + you(1, 285, { talk: 'talk' }), .5),
  S('Whose fault is your bad mood?', 'The rain keeps falling. The question writes itself. A beat of silence.', () => you(1, 285, { talk: 'oh', brow: 2 }) + T(600, 260, 'Whose fault is', 62, I) + T(600, 340, 'your bad mood?', 62, RED), 1),
  S('(title screen: theme music only)', 'Same layout and music as Video 1. He slides across and the title draws in.', () => you(1, 845) + T(80, 200, 'Habit 1', 34, RED) + T(76, 290, 'Be proactive', 88, I) + `<rect x="83" y="318" width="90" height="5" fill="${RED}"/>` + T(82, 370, 'You choose what happens next', 27, I, 'start', 'IN') + T(82, 560, 'Based on the book by Stephen R. Covey', 17, I, 'start', 'IN'), 0, 5),
  S("You can't always choose what happens to you. But you can choose what you do next. That's being proactive.", 'The map. We move in on window 1, and it opens.', () => zoom(1.7, 330, 380, map(2, { lit: i => i ? 0 : 1 })), .8),
  S('Picture a small boat in a storm. The wind howls. The waves hit. None of that is up to you.', 'CINEMATIC. The storm from Video 1, now much closer.', () => zoom(1.35, 610, 340, sea(0, 2.2))),
  S('You could let go, and drift. The weather decides where you end up. That\'s being REACTIVE.', 'Her hand slips off the tiller. The sail flaps. Rocks slide into view.', () => drift(1, 2.6) + T(70, 92, 'Reactive', 42)),
  S("Or you could take hold of the tiller. Same storm. Same boat. But now, YOU'RE steering.", 'She grips it with both hands. The bow swings away from the rocks. It is still raining.', () => zoom(1.3, 600, 350, steer(.22, 4.1)) + T(70, 92, 'Proactive', 42, AC)),
  S("Here's the secret. Between what happens, and what you do, there's a GAP.", 'Lightning. Then everything freezes. Raindrops hang in the air. A line of light joins the two.', () => gap(1, 0) + T(300, 318, 'What happens', 27, W, MID, 'IN') + T(820, 318, 'What you do', 27, W, MID, 'IN'), .6),
  S("It might only last one breath. But that's where you choose.", 'The light in the gap swells and shrinks, once, like a breath. The music drops to almost nothing.', () => gap(1, .7) + T(560, 158, 'Choose', 46, W, MID), 1.6),
  S('It helps to sort your worries into two circles. The big one is everything you care about. The weather. The news. What people think.', 'Seen from above: one small boat on dark water. The outer ring draws itself, a word at a time.', () => rings(40, 1, 0, 1), .8),
  S('The small one is what you can actually change. Your effort. Your words. Your next step.', 'Her lantern lights up the water around the boat.', () => rings(134, 1, 1, 2)),
  S('Put your energy there, and that circle GROWS.', 'The light spreads outwards and warms the dark water.', () => rings(205, .55, 1, 3), .5),
  S("So, back to the bus stop. It's still late. You can't fix that.", 'CINEMATIC. The same bus stop, now a real street at night. She is the woman from the boat.', () => stop(0, 1), .7),
  S("WOMAN: This always happens to me. There's nothing I can do.", 'She stares at her phone. Her words appear, grey and flat.', () => zoom(1.35, 590, 390, stop(0, 2)) + cap('“There’s nothing I can do.”', '#b9c4d2')),
  S('Now, take a breath, and try that again.', 'Time freezes, just as it did at sea. The same light breathes in the gap.', () => zoom(1.35, 590, 390, stop(0, 2)) + `<rect width="1120" height="630" fill="#0a1626" opacity=".45"/>` + O(1, P(disc(560, 130, 15), W) + L(disc(560, 130, 38), 2, '#ffdca6')), .8),
  S('WOMAN: OK. What CAN I do?', 'Rain starts again. She looks up.', () => zoom(1.35, 590, 390, stop(.12, 3)) + cap('“What can I do?”', AC), .4),
  S('She texts ahead. She starts walking. Same rain. Different day.', 'Umbrella up, she walks out from the shelter towards the warm light.', () => stop(1, 4) + cap('Same rain. Different day.'), .6),
  S("So try this today. When something goes wrong, stop. Take one breath. Then ask: what's ONE thing I can do?", 'INK. He is back. The three steps write in, one on each word.', () => you(1, 285, { talk: 'talk' }) + ['Stop.', 'Breathe.', 'Ask.'].map((s, i) => T(620, 200 + i * 95, i + 1, 40, RED, MID) + T(665, 204 + i * 95, s, 66, I)).join('') + T(612, 490, 'What’s one thing I can do?', 30, RED, 'start', 'IN'), .9),
  S("You can't choose the weather. But you can keep your hand on the tiller.", 'CINEMATIC. The storm clears. She sails into open water.', () => sea(1, 3) + T(70, 92, 'Keep your hand on the tiller.', 42), .5),
  S('Next time, habit two. How do you know which way to steer?', 'INK. Window 1 closes and stays lit. The trail runs on to window 2, which opens on the blueprint.', () => map(2, { lit: i => i < 2 ? 1 : 0, grow: i => i === 1 ? 1.25 : 1 }) + T(560, 60, 'Next: Habit 2', 24, RED, MID, 'IN') + T(560, 106, 'Begin with the end in mind', 42, I, MID), 4),
];

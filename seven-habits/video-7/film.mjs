// Video 7, Habit 6: Synergise. Storyboard. JONO 3 throughout.
import { T, RED } from '../style/look.mjs';
import { you, map } from '../style/page.mjs';
import { inkGroup, inkBird, mural, corners, mud, same, table, say, zoom } from './scenes.mjs';
const I = '#1d1d20', AC = '#ffbf75', MID = 'middle', W = '#fff4e2', cap = (a, c = W, y = 84, z = 40, x = 560) => T(x, y, a, z, c, MID);
const S = (say, see, draw, extra = .2, fixed) => ({ say, see, draw, seconds: fixed || +(say.split(/\s+/).length / 2.8 + extra).toFixed(1) });
export default [
  S("Ever been stuck in a group that just doesn't work? One person won't stop talking. One says nothing. And you think: I'd be better off on my own.", 'INK. He talks to us. Speech bubbles crowd in: one huge, one empty, one cross.', () => you(1, 285, { talk: 'talk' }) + inkGroup(1, 3), .6),
  S("Sometimes, you would. But not when a group gets THIS right.", 'The bubbles clear. He smiles.', () => you(1, 285, { talk: 'oh', brow: 2 }) + T(600, 260, 'Better off', 60, I) + T(600, 340, 'on your own?', 60, RED), 1),
  S('(title screen: theme music only)', 'Same layout and music as the others.', () => you(1, 845) + T(80, 160, 'Habit 6', 34, RED) + T(76, 268, 'Synergise', 82, I) + `<rect x="83" y="302" width="90" height="5" fill="${RED}"/>` + T(82, 356, 'Make more together', 27, I, 'start', 'IN') + T(82, 560, 'Based on the book by Stephen R. Covey', 17, I, 'start', 'IN'), 0, 5),
  S("Habit four: want a win for everyone. Habit five: listen. Put those together, and you get habit six. Synergise.", 'The map. Windows 4 and 5 glow in turn, then window 6 lights up and opens.', () => map(2, { lit: i => i < 6 ? 1 : 0, grow: i => i === 5 ? 1.2 : 1 }) + T(560, 82, 'Win-win + listening = ?', 42, I, MID), .6),
  S("Four painters. One big wall. And four very different ideas.", 'CINEMATIC. The four painters from Video 1. Each one sends a shape up onto the wall.', () => mural(1, { up: 1 }), .8),
  S("They could split it up. A corner each. It's fair. But it's only four small pictures.", 'White lines cut the wall into four. The shapes shrink into the corners.', () => corners(1) , .6),
  S("They could compromise. Mix it all together, until nobody minds it. But nobody loves it, either.", 'The shapes spin into each other and turn into one big muddy patch.', () => mud(1), .6),
  S("Or they could get curious. Why that shape? What can you see that I can't?", 'The mud washes away. They turn towards each other, and the questions appear.', () => mural(1, { look: 1 }) + say(250, 328, 'Why that shape?', { m: 0 }) + say(850, 328, 'What can you see?', { m: 0, c: '#cfe3e6' }), .6),
  S("She sees a wing. He sees a tail. And suddenly, there's something on that wall that none of them had planned.", 'The shapes drift, turn and lock together. It is a bird.', () => mural(1, { k: 1, up: 0 }), 1.2),
  S("That's synergy. One plus one makes three. Or ten. Or something brand new.", 'The bird beats its wings, and light spreads over the whole wall.', () => zoom(1.15, 565, 300, mural(1.4, { k: 1, fly: 1 })) + cap('1 + 1 = 3', AC, 84, 52), .8),
  S("And it only works because they're different. Four people who all think the same? They'd have painted one wing, four times.", 'The four of them again. But this time, every one of them paints the same orange wing.', () => same(1), .8),
  S("So look around your own group. There's the one with the wild ideas. The one who makes the list. The one who asks the awkward question. And the quiet one, who's noticed something.", 'A cafe table in the evening. A label appears over each of them as they are named. The quiet one is last.', () => table(1), .8),
  S("So try this today. When someone disagrees with you, don't say: you're wrong. Say: tell me more. They might be holding the piece you're missing.", 'INK. He is back. A bird with one wing missing. The last piece slides in, in red.', () => you(1, 285, { talk: 'talk' }) + T(604, 110, 'Try this today', 30, RED) + inkBird(1) + T(822, 520, '“Tell me more.”', 42, I, MID), .9),
  S("On your own, you've got a piece. Together, you've got the picture.", 'CINEMATIC. The finished bird, with the four of them underneath looking up.', () => mural(2, { k: 1, fly: 1, up: 0 }) + cap('Together, you’ve got the picture.', W, 58, 36), 1.2),
  S("Next time, the last habit. What keeps all the others going?", 'INK. The trail runs on to window 7, which opens on the woodland.', () => map(2, { lit: () => 1, grow: i => i === 6 ? 1.25 : 1 }) + T(560, 50, 'Next: Habit 7', 24, RED, MID, 'IN') + T(560, 96, 'Sharpen the saw', 42, I, MID), 4),
];

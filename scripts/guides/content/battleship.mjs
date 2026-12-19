import { moment, GOOD_GAME } from '../common.mjs';
export default {
  published: true,
  slug: 'battleship', name: 'Battleship', no: 6, ages: 'Ages 7–13',
  blurb: 'Keeping track, learning from a miss, and being honest when no one can see your board.',
  legal: 'Battleship is a trademark of Hasbro. Level Up Gloucester is not affiliated with or endorsed by Hasbro.',
  guide: {
    hero: 'It\'s a guessing game for about two turns. After that, it\'s about keeping track, making a plan, and telling the truth.',
    skills: [
      ['Learning from a miss', 'A miss isn\'t a wasted turn. It tells you where <em>not</em> to look. That\'s real information.{klayman}'],
      ['Finding the spot', 'B-7 means across <em>and</em> down. Reading a grid is spatial thinking, and spatial skills can grow with practice.{uttal}'],
      ['Telling the truth', 'Nobody can see your board. Every "hit" or "miss" is a small choice to be honest.'],
    ],
    rungs: [
      ['Ages 7–8', 'Deckhands', ['Trace with two fingers: one on the <strong>letter</strong>, one on the <strong>number</strong>, until they meet.', 'Mark every miss. <em>"Why would we write that down?"</em>', 'Use just three ships for a shorter game.', 'Play one practice round with boards showing.'], 'They find B-7 without help and mark every shot.', 'You kept track of every single shot. Now you can see the pattern.'],
      ['Ages 9–10', 'Navigators', ['Got a hit? <em>"Which four spots could be next?"</em>', '<em>"Where could a ship not fit anymore?"</em>', 'Try a pattern, like every other square. <em>"Why might that work?"</em>', 'Keep a list of ships you\'ve sunk.'], 'They aim next to a hit instead of guessing somewhere new.', 'You used that hit to plan your next shot.'],
      ['Ages 11–13', 'Captains', ['<em>"What\'s the smallest ship left? How does that change your search?"</em>', '<em>"Where do people usually hide ships?"</em>', 'Have them <strong>predict</strong> hit or miss before each shot, and say why.', 'After the game, compare boards. What gave it away?'], 'They can explain why they picked a square.', 'Walk me through your search. How did you narrow it down?'],
    ],
    panel: ['When it\'s miss after miss', ['<strong>Say it plainly.</strong> "Six misses in a row. That\'s frustrating."', '<strong>Look at the board.</strong> "Look how much ocean you\'ve ruled out."', '<strong>Ask for a plan.</strong> "Where is there still room for a big ship?"', '<strong>Keep the pace up.</strong> Quick turns help when someone feels stuck.']],
    reflect: ['When a “miss” wasn\'t a miss', 'a ship moves mid-game, a hit gets called a miss, or someone peeks.', ['<strong>Leave room for a mistake.</strong> "Let\'s both double-check that one."', '<strong>Talk in private.</strong> Being called out in front of people makes it harder to be honest.', '<strong>Name why it matters.</strong> "This game only works if we can trust each other."', '<strong>Thank the truth.</strong> "Thanks for telling me. That took guts."']],
    praise: [['"Lucky shot!"', '"You aimed next to your last hit. Good thinking."'], ['"You\'re so smart!"', '"You kept track of every miss, and it paid off."'], ['"You should have guessed there."', '"What do you know now that you didn\'t before?"']],
    example: ['After the first hit', ['C-4', 'D-5', 'E-4', 'D-3'], [['You hit D-4.', 'Ships go across or down, never diagonal.'], ['So the next spot is:', 'C-4, D-5, E-4, or D-3. Four choices, not a hundred.'], ['D-5 is a hit too?', 'Now the ship runs along row D. Try D-3 or D-6.'], ['Ask:', '"How did one hit rule out so much?"']]],
    honest: 'These studies didn\'t test Battleship. A review of 217 studies found that spatial skills <strong>improve with training</strong>,{uttal} but that training was usually more focused than a board game. What the game gives you is a good reason to practice reading a grid, and to talk about honesty.',
  },
  coach: {
    ages: ['7–8', '9–10', '11–13'],
    setup: { lead: ['Make the grid easy to read first.', 'Set up, then talk about keeping track.', 'Let them hide a fleet and make a plan.'],
      steps: [['Show them how B-7 works: one finger on the letter, one on the number, and slide until they meet.', 'Use three ships each for a shorter game.', 'Check that their ships sit across or down, never diagonal.', 'Say: "I can\'t see your board, so I\'m trusting you. You can trust me too."'],
        ['Place all the ships across or down, never diagonal.', 'Ask: "How will you keep track of your misses?"', 'Say: "I can\'t see your board, so I\'m trusting you. You can trust me too."', 'Agree on when to stop if the game runs long.'],
        ['Place all the ships across or down, never diagonal.', 'Ask: "Where do most people hide their ships?"', 'Have them pick a search pattern before the first shot.', 'Agree on whether you\'ll announce which ship was hit.']] },
    rules: ['Hide your ships on your own grid, across or down. Once you start, they can\'t move.', 'Take turns calling one spot, such as B-7.', 'The other player says "hit" or "miss." Mark it with a peg.', 'When every hole in a ship is hit, say that it sank.', 'Sink the whole fleet to win.'],
    moments: [
      { id: 'misses', title: 'Miss after miss', do: 'Name the frustration, then look at the board together.', say: ['"Lots of misses! Look at all the places it isn\'t."', '"That\'s frustrating. Look how much ocean you\'ve ruled out."', '"Where is there still room for the biggest ship?"'], nextLabel: 'Then', next: 'Ask them to pick the next three shots as a plan.' },
      { id: 'hit', title: 'They got a hit', do: 'Cheer, then wait. See if they figure out where to aim next.', say: ['"A hit! Where could the rest of the ship be?"', '"Nice! Which spots touch that one?"', '"What does that hit tell you?"'], nextLabel: 'If they guess far away', next: 'Ask: "Could the ship still be near your hit?" Then let them choose.' },
      { id: 'truth', title: 'That "miss" was really a hit', do: 'Leave room for an honest mistake. Talk quietly, away from other players.', say: ['"Let\'s both check our boards again."', '"Oops, I think we mixed one up. Can you double-check?"', '"This game only works if we trust each other. Anything you want to fix?"'], nextLabel: 'If they tell you', next: 'Say "Thanks for telling me. That took guts." Fix the peg and keep playing.' },
      { id: 'sunk', title: 'Their ship got sunk', do: 'Give them a moment. Then point them back to their own search.', say: ['"Oh no, your ship! You still have more."', '"They found it. What do you know about their fleet?"', '"That one hurt. How do you think they found it?"'], nextLabel: 'When yours sinks', next: 'Say "You got me!" in a fun voice and tell them what they did well.' },
      moment('upset'), moment('rules'), moment('lost'), moment('won')],
    lookup: { title: 'How big is each ship?', prompt: 'Tap a ship. Names vary by edition.', words: true, items: [
      ['Carrier', 'Five holes.', 'Where is there room for five in a row?'],
      ['Battleship', 'Four holes.', 'Where could it not fit anymore?'],
      ['Destroyer', 'Three holes. Older sets call it the Cruiser.', 'How many three-hole ships are left?'],
      ['Submarine', 'Three holes.', 'Did that hit belong to this ship or another one?'],
      ['Patrol Boat', 'Two holes. Older sets call this one the Destroyer.', 'Why is the smallest ship so hard to find?']] },
    wrap: { do: GOOD_GAME, say: ['"You marked every shot. That\'s careful work."', '"You used your hits to make a plan."', '"I trusted you the whole game, and you earned it."'], ask: ['"Where was your best hiding spot?"', '"What did your misses teach you?"', '"What would you change about where you hid your ships?"'], next: ['Add one more ship.', 'Try a new search pattern.', 'Have them draw a bigger grid on paper and play on that.'] },
  },
};

import { moment, GOOD_GAME, PRAISE_NOTE } from '../common.mjs';
export default {
  published: true,
  slug: 'taco-cat', name: 'Taco Cat Goat Cheese Pizza', short: 'Taco Cat', no: 5, ages: 'Ages 6–13',
  blurb: 'Stopping your own hand, laughing at mistakes, and keeping it gentle when everyone slaps.',
  legal: 'Taco Cat Goat Cheese Pizza is a trademark of its owner. Level Up Gloucester is not affiliated with or endorsed by its publisher.',
  guide: {
    hero: 'In Taco Cat Goat Cheese Pizza, you say one thing, see another, and don\'t slap too soon. It looks like chaos. It\'s really practice at stopping.',
    skills: [
      ['Hitting the brakes', 'The hard part isn\'t slapping. It\'s <em>not</em> slapping. Stopping an action you want to do is a core thinking skill.{diamond}'],
      ['Tuning out the noise', 'Your mouth says "goat" while your eyes see a taco. When words and eyes disagree, everyone slows down.{stroop}'],
      ['Laughing it off', 'Everybody flinches, grown-ups too. Mistakes here are fast, small, and funny.'],
    ],
    rungs: [
      ['Ages 6–7', 'Warm-up crew', ['Practice the chant first with no cards: <em>"Taco, cat, goat, cheese, pizza!"</em>', 'Go slowly. Speed comes later.', 'Take out the <strong>special cards</strong> at first.', 'A wrong slap? Say "oops" and play on.'], 'They can keep the chant going while looking at the cards.', 'You almost slapped and you stopped yourself. That\'s hard!'],
      ['Ages 8–10', 'Quick hands', ['Play the full rules, with the special cards.', 'Ask: <em>"What helps you wait?"</em> Some kids hover. Some sit on their hand.', 'Pick a <strong>gentle hands</strong> rule together before the first slap.', 'Speed up a little each round.'], 'They laugh at a flinch and take the pile without a fight.', 'You flinched, laughed, and jumped right back in.'],
      ['Ages 11–13', 'Chaos masters', ['Let them set the pace and run the table.', '<em>"What tricks your brain the most?"</em> Let them explain it.', 'Have them <strong>invent a new special card</strong> and its action.', 'Ask them to teach a younger player, slowly.'], 'They slow down on purpose so someone else can keep up.', 'You made that fun for someone who was just learning.'],
    ],
    panel: ['Keep it safe and silly', ['<strong>Rings and watches off.</strong> Do it before you deal.', '<strong>Flat, open hands.</strong> Show what a gentle slap looks like.', '<strong>Same distance.</strong> Everyone starts with hands the same distance from the pile.', '<strong>Offer another way.</strong> Some kids don\'t like being touched. Let them slap the table beside the pile.']],
    reflect: ['When it gets too rough', 'hard slaps, grabbing, or laughing <em>at</em> someone instead of <em>with</em> them.', ['<strong>Stop the chant.</strong> "Freeze! Hands in laps."', '<strong>Check on people first.</strong> "Is everybody\'s hand okay?"', '<strong>Reset the rule.</strong> "Show me gentle hands."', '<strong>Start slower.</strong> Play one round at half speed, then build back up.']],
    praise: [['"You\'re so fast!"', '"You waited until you were sure."'], ['"You messed up."', '"That card got me too! Ready for the next one?"'], ['"Calm down."', '"Let\'s take one big breath and go again."']],
    example: ['Why your brain trips', ['Say: goat', 'See: taco', 'Don\'t slap'], [['The chant:', 'keeps going in order, no matter which card is turned over.'], ['No match:', 'you say "goat" and see a taco. Hands stay still.'], ['Match:', 'you say "goat" and see a goat. Slap!'], ['Ask:', '"Did you hear it or see it first?" Kids love figuring out what fooled them.']]],
    honest: 'These studies didn\'t test this game. One study of preschool stop-and-go games found <strong>no gain for the whole group</strong>, but kids who started with weaker self-control did improve.{tominey} So play it because it\'s fun, and treat the practice as a bonus.',
  },
  coach: {
    ages: ['6–7', '8–10', '11–13'],
    setup: { lead: ['Learn the chant before you touch the cards.', 'Agree on gentle hands before the first slap.', 'Let them run the table.'],
      steps: [['Take off rings and watches.', 'Say the chant together five times: "Taco, cat, goat, cheese, pizza!"', 'Take out the gorilla, narwhal, and groundhog cards for now.', 'Deal the rest face down. No peeking.'],
        ['Take off rings and watches.', 'Deal all the cards face down. No peeking.', 'Practice the special card actions once.', 'Ask: "What does a gentle slap look like?"'],
        ['Take off rings and watches.', 'Deal all the cards face down. No peeking.', 'Let them explain the rules and set the speed.', 'If someone is new, ask: "How will we help them keep up?"']] },
    rules: ['Take turns flipping a card into the middle while saying the next word: taco, cat, goat, cheese, pizza.', 'If the card matches the word, everyone slaps the pile. The last hand down takes it.', 'Slap or flinch at the wrong time, and you take the pile.', 'Special cards: everyone does the action, then slaps.', 'Out of cards? Keep chanting and slapping. To win, be first to slap the next match.'],
    moments: [
      { id: 'flinch', title: 'They slapped too soon', do: 'Laugh with them, not at them. Keep the game moving.', say: ['"Oops! Sneaky card. Let\'s keep going."', '"That one almost got me too!"', '"What fooled you, the word or the picture?"'], nextLabel: 'When you flinch', next: 'Make a big show of it: "It got me! Give me that pile."' },
      { id: 'rough', title: 'The slapping got rough', urgent: true, do: 'Stop the round and have everyone put their hands in their laps. Check that nobody is hurt.', say: ['"Freeze! Show me gentle hands."', '"Hands in laps. Is everybody okay?"', '"That was too hard. How do we keep it fun for everyone?"'], nextLabel: 'Then', next: 'Play one round at half speed. If it happens again, slap the table instead of the pile.' },
      { id: 'behind', title: 'They can\'t keep up', do: 'Slow the whole table down instead of singling anyone out.', say: ['"Let\'s all go turtle speed."', '"New rule: one slow round."', '"Can you set a pace that works for everybody?"'], nextLabel: 'Still too fast?', next: 'Let them be the caller. They say the chant while the others flip and slap.' },
      { id: 'tie', title: 'Two hands landed at once', do: 'Don\'t study it. Pick a quick, fair fix and move on.', say: ['"Tie! Split the pile."', '"Looks like a tie to me. Split it?"', '"How do you two want to settle it?"'], nextLabel: 'If it keeps happening', next: 'Agree on one rule for ties before the next round.' },
      moment('upset'), moment('rules'), moment('lost'), moment('won')],
    lookup: { title: 'What does this special card do?', prompt: 'Tap a card. Other editions have different special cards.', words: true, items: [
      ['Gorilla', 'Pound your chest, then slap the pile.', 'Can you do it without laughing?'],
      ['Narwhal', 'Clap your hands together over your head like a horn, then slap the pile.', 'Which action is the hardest to remember?'],
      ['Groundhog', 'Knock on the table with both hands, then slap the pile.', 'What action would you invent?']] },
    wrap: { do: GOOD_GAME, say: ['"You stopped your hand so many times!"', '"You made mistakes and kept laughing."', '"You kept it fun for everybody."'], ask: ['"Which card is the silliest?"', '"What helped you wait?"', '"What other times do you have to stop yourself like that?"'], next: ['Add one special card.', 'Let them set the speed.', 'Make up a new special card together.'] },
  },
};

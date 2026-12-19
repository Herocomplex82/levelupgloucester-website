import { moment, GOOD_GAME, PRAISE_NOTE } from '../common.mjs';
export default {
  published: true,
  slug: 'uno', name: 'UNO', no: 4, ages: 'Ages 4–13',
  blurb: 'Switching gears, planning ahead, and taking a Draw Four without falling apart.',
  legal: 'UNO is a trademark of Mattel. Level Up Gloucester is not affiliated with or endorsed by Mattel.',
  guide: {
    hero: 'Match a color, match a number, dodge a Draw Four. Under the noise, kids are practicing how to change plans fast.',
    skills: [
      ['Switching gears', 'Match the color, then the number, then the color again. Switching rules is hard at 3 and gets easier with age.{zelazo}'],
      ['Taking a hit', 'Someone <em>will</em> hand you four cards. Kids who can calm big feelings tend to have fewer behavior problems.{feelings}'],
      ['Saving it for later', 'Play the Wild now, or hold it? Stopping to think first is self-control.{diamond}'],
    ],
    rungs: [
      ['Ages 4–5', 'Color matchers', ['Use <strong>number cards only</strong>, and deal 3 cards each.', 'Say it together: <em>"Blue! Who has a blue?"</em>', 'Lay hands face up so you can help.', 'Only matching colors? That\'s fine. Add numbers when they notice them.'], 'They look through their cards before drawing a new one.', 'You waited for your turn and you found a match!'],
      ['Ages 6–8', 'Card players', ['Add Skip and Draw Two first. Save the Wilds for later.', 'Ask: <em>"Is there another card that works?"</em>', 'Count draw cards out loud together.', 'Between hands, line cards up from lowest to highest.'], 'They see two cards that work and stop to choose.', 'You had two choices and you thought about it.'],
      ['Ages 9–13', 'Strategists', ['<em>"Which color do you have the least of? Don\'t say it!"</em> Plan around it.', '<em>"When is it smart to hold a Wild?"</em>', 'Let the table <strong>vote on house rules</strong> before you deal, and write them down.', 'Stacking draw cards is a house rule, not an official one. Let them decide.'], 'They hold a good card for later.', 'You gave up a card now to help yourself later. Tell me about that.'],
    ],
    panel: ['When the Draw Four lands', ['<strong>Let it sting.</strong> "Four cards! Ugh. That\'s a lot."', '<strong>Find something good.</strong> "More cards, more choices. What did you get?"', '<strong>Show them how.</strong> Take yours with a laugh: "Okay, okay. I\'ll be back."', '<strong>Keep going.</strong> A hand can turn around in one turn.']],
    reflect: ['When everyone picks on one player', 'every Skip and Draw Two lands on the same kid, or someone cheers about it.', ['<strong>Pause the game.</strong> "Hold on. Let\'s look at who keeps getting hit."', '<strong>Ask, don\'t lecture.</strong> "How would that feel if it were you?"', '<strong>Check the reason.</strong> Stopping someone with one card left is strategy. Piling on isn\'t.', '<strong>Then keep playing.</strong> Action cards are allowed. Gloating isn\'t.']],
    praise: [['"You\'re so good at this!"', '"You checked every card before you drew."'], ['"You won!"', '"You saved that Wild for the right moment."'], ['"It\'s only four cards."', '"That was a tough one. What\'s your plan now?"']],
    example: ['Two rules at once', ['Red 5', 'Blue 5', 'Red Skip'], [['On the pile:', 'Red 5. The player holds a Blue 5 and a Red Skip.'], ['Color rule:', 'the Red Skip works.'], ['Number rule:', 'the Blue 5 works too, and it changes the color.'], ['Ask:', '"Which color do you want next?" Now they\'re planning, not just matching.']]],
    honest: 'These studies looked at the skills, not at UNO. In one common test, kids sort cards by one rule, then switch to another.{zelazo} UNO asks for a similar switch, so it\'s a fun place to practice. We\'re <strong>not</strong> claiming it raises test scores.',
  },
  coach: {
    ages: ['4–5', '6–8', '9–13'],
    setup: { lead: ['Keep the hands small and the rules simple.', 'Agree on the rules before you deal.', 'Let the table choose its rules.'],
      steps: [['Take out every card that isn\'t a number.', 'Deal 3 cards each and lay them face up.', 'Play by color. Add numbers when they notice a match.', 'Call it done when someone runs out, then deal again.'],
        ['Deal 7 cards each, or 5 for a shorter game.', 'Start with number cards, Skip, and Draw Two. Add the rest over time.', 'Agree now: if you draw a card that works, can you play it right away?', 'Say it out loud: "Somebody is going to draw a lot of cards today. What will we do when it happens?"'],
        ['Deal 7 cards each.', 'Vote on house rules, such as stacking. Write down what you decide.', 'Pick who settles arguments about who said "UNO!" first.', 'Ask: "What\'s your plan for your Wild cards?"']] },
    rules: ['Match the top card by color, number, or symbol.', 'Can\'t play? Draw one card. If it works, you can play it.', 'Say "UNO!" when you have one card left. If someone catches you first, draw two.', 'Officially, you can only play a Wild Draw Four when you have no card that matches the color.', 'First player out of cards wins the round.'],
    moments: [
      { id: 'draw', title: 'They got hit with a Draw Four', do: 'Give them a second to groan. Then help them look for something good in the new cards.', say: ['"Whoa, so many cards! Let\'s count them together."', '"Ugh, four cards. Did you get anything good?"', '"That one hurt. What can you do with a bigger hand?"'], nextLabel: 'When it happens to you', next: 'Take your cards with a laugh: "Okay, okay. I\'ll be back."' },
      { id: 'target', title: 'Someone keeps getting picked on', do: 'Pause the game. Talk about the pattern without blaming one player.', say: ['"Let\'s give someone else a turn to draw."', '"Let\'s look at who keeps getting hit. How would that feel?"', '"Is that strategy, or are we piling on?"'], nextLabel: 'Then', next: 'Keep playing. Stopping someone who has one card left is fair.' },
      { id: 'uno', title: 'A fight over who said "UNO!"', do: 'Don\'t be the judge. Ask what each player saw.', say: ['"Let\'s all say UNO together!"', '"You both saw something different. What\'s fair?"', '"You two work it out. What rule do you want from here on?"'], nextLabel: 'If they\'re stuck', next: 'Nobody draws, and the next call counts.' },
      { id: 'stuck', title: 'They don\'t see a card to play', do: 'Wait. Let them look at every card before you help.', say: ['"What color is on top? Do you have that color?"', '"You checked the color. What about the number?"', '"You have more than one move. Want a hint?"'], nextLabel: 'If nothing works', next: 'Drawing is a normal turn, not a mistake. Say so.' },
      moment('upset'), moment('rules'), moment('lost'), moment('won')],
    lookup: { title: 'What does this card do?', prompt: 'Tap a card.', words: true, items: [
      ['Number', 'Play it on the same color or the same number.', 'Is there another card that would work?'],
      ['Skip', 'The next player loses a turn.', 'Who does this help?'],
      ['Reverse', 'Play goes the other way. With two players, it works like a Skip.', 'Who goes next now?'],
      ['Draw Two', 'The next player draws two cards and loses a turn.', 'Use it now, or save it?'],
      ['Wild', 'Play it on anything and choose the color.', 'Which color do you have the most of?'],
      ['Wild Draw Four', 'Choose the color. The next player draws four and loses a turn. Officially, only play it if you have no card in the current color.', 'Do you have to use it right now?']] },
    wrap: { do: GOOD_GAME, say: ['"You waited for your turn, and that\'s hard!"', '"You drew all those cards and you kept going."', '"I liked how you held that card until you needed it."'], ask: ['"What\'s your favorite color card?"', '"What was the hardest part? What did you do about it?"', '"Which house rule should we keep? Which one should go?"'], next: ['Add one new kind of card.', 'Let them deal and explain the rules.', 'Have them invent a house rule and test it.'] },
  },
};

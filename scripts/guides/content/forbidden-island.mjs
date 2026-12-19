import { moment } from '../common.mjs';
export default {
  published: true,
  slug: 'forbidden-island', name: 'Forbidden Island', no: 7, ages: 'Ages 7–13',
  blurb: 'Winning or losing as a team, making a plan together, and letting everyone steer.',
  legal: 'Forbidden Island is a trademark of Gamewright. Level Up Gloucester is not affiliated with or endorsed by Gamewright.',
  guide: {
    css: '.hero h1 { font-size: 25pt; } .rung ul { font-size: 11pt; }',
    hero: 'Nobody beats anybody here. The whole team escapes the sinking island, or nobody does.',
    skills: [
      ['Winning together', 'In one study of 4- and 5-year-olds, cooperative games led to more cooperation and less aggression.{bayhinitz}'],
      ['Planning as a team', 'Three actions, one flooding island. The team has to choose what matters most right now.{diamond}'],
      ['Sharing the wheel', 'The hardest rule isn\'t in the box: give advice, then let the player <em>decide</em>.'],
    ],
    rungs: [
      ['Ages 7–8', 'Crew members', ['Start at the <strong>easiest water level</strong>.', 'Give choices: <em>"Save this tile, or move closer to the treasure?"</em>', 'Let them be the one who flips the flood cards.', 'Say what their adventurer does in one short sentence.'], 'They think about what helps the team, not just their own pawn.', 'You gave up your card to help the team. That was generous.'],
      ['Ages 9–10', 'Adventurers', ['Ask before each turn: <em>"What\'s our biggest problem?"</em>', 'Pick two tiles the team <strong>can\'t lose</strong>. Fools\' Landing is always one.', '<em>"Who can do this best?"</em> Match jobs to each adventurer\'s power.', 'Let a quiet player give the first idea.'], 'They ask a teammate what they think.', 'You asked for an idea before you moved. Good teamwork.'],
      ['Ages 11–13', 'Expedition leaders', ['Plan <strong>a full round ahead</strong>, not just one turn.', '<em>"What could go wrong? What\'s our backup?"</em>', 'Try a round where only the person whose turn it is can ask for advice.', 'Raise the water level once they win a few.'], 'They hold back an idea so someone else can find it.', 'I saw you let them figure it out. That\'s real leadership.'],
    ],
    panel: ['When the island is sinking', ['<strong>Take a breath together.</strong> "Okay, team. What do we know?"', '<strong>Pick one problem.</strong> "If we only fix one thing, what is it?"', '<strong>Hear two ideas.</strong> Then the player whose turn it is decides.', '<strong>Own it as a team.</strong> Say "we" when it goes well and when it doesn\'t.']],
    reflect: ['When one player takes over', 'one kid (or grown-up!) tells everyone what to do, and the others stop talking.', ['<strong>Name it kindly.</strong> "Great ideas. Let\'s hear from someone else."', '<strong>Hand it back.</strong> "It\'s Sam\'s turn. Sam, what do you think?"', '<strong>Turn orders into questions.</strong> Not "Go there." Try "What if you went there?"', '<strong>Let a plan fail.</strong> A team that chose together can laugh about it together.']],
    praise: [['"You saved us!"', '"You saw what the team needed."'], ['"Just do what I said."', '"What are you thinking?"'], ['"It\'s your fault we lost."', '"We lost that one together. What should we try next time?"']],
    example: ['One turn, three actions', ['Move', 'Shore up', 'Give a card'], [['The problem:', 'Fools\' Landing is flooded. If it sinks, the team loses.'], ['One plan:', 'move next to it, shore it up, and use the last action to save another tile.'], ['The trade:', 'that means nobody goes for the treasure this turn.'], ['Ask:', '"What happens if we don\'t fix it?" Then let the player choose.']]],
    honest: 'The preschool study watched 70 kids play other cooperative games, not this one.{bayhinitz} A review of 148 studies linked working toward <strong>shared goals</strong> to better friendships and grades in middle school, but those were mostly about class work, not board games.{roseth} We think the game is a good fit. Nobody has proven it.',
  },
  coach: {
    ages: ['7–8', '9–10', '11–13'],
    setup: { lead: ['Start easy, and play as one team.', 'Pick your adventurers and talk about the plan.', 'Let them lead the expedition.'],
      steps: [['Set the water level to Novice.', 'Tell them: "We\'re all on the same team. We win together or lose together."', 'Explain their adventurer\'s power in one sentence.', 'Play with everyone\'s treasure cards face up.'],
        ['Set the water level to Novice or Normal.', 'Have each player say what their adventurer can do.', 'Find Fools\' Landing together. The team needs it to escape.', 'Agree: we can give advice, but the player decides.'],
        ['Let them choose the water level.', 'Have them set up the island and explain the rules.', 'Agree: we can give advice, but the player decides.', 'Ask: "What will we do if we disagree?"']] },
    rules: ['On your turn, take up to three actions: move, shore up a tile, give a treasure card, or capture a treasure.', 'You usually have to be on the same tile to give someone a card.', 'Turn in four matching cards at the right tile to capture that treasure.', 'Then draw two treasure cards, and flip flood cards to match the water level.', 'You can hold five cards. A flooded tile that floods again is gone for good.', 'Get all four treasures and bring everyone to Fools\' Landing. Then use a Helicopter Lift card to win.'],
    moments: [
      { id: 'bossy', title: 'One player is running everything', do: 'Thank them for the ideas, then hand the turn back to the player whose turn it is.', say: ['"Good idea! Let\'s see what they want to do."', '"Let\'s hear from someone who hasn\'t talked yet."', '"Can you turn that into a question instead of an order?"'], nextLabel: 'If it\'s you', next: 'It happens to grown-ups a lot. Say "I\'ll be quiet this round" and mean it.' },
      { id: 'waters', title: 'A Waters Rise! card came up', do: 'Let everyone groan. Then bring the team back to one problem.', say: ['"Uh-oh! Let\'s all take a big breath."', '"Okay, team. Which tile worries you the most?"', '"What did that change about our plan?"'], nextLabel: 'Then', next: 'Ask each player for one idea before the next turn.' },
      { id: 'disagree', title: 'The team can\'t agree', do: 'Ask for two ideas, with one reason for each. Then the player whose turn it is picks.', say: ['"You both want to help! What\'s one good thing about each idea?"', '"It\'s their turn, so they choose. How can we help?"', '"What does each plan risk?"'], nextLabel: 'If the plan fails', next: 'Say "We tried it together." No one says "I told you so."' },
      { id: 'quiet', title: 'Someone stopped talking', do: 'Give them something only they can answer, like how to use their own power.', say: ['"You\'re the only one who can do that! Want to?"', '"What do you see that we\'re missing?"', '"We need your call on this one."'], nextLabel: 'Then', next: 'Wait. Count to ten in your head before anyone else talks.' },
      moment('upset'), moment('rules'),
      moment('lost', { title: 'The island sank', do: 'Lose out loud as a team. Let it be dramatic, then look back together.', say: ['"Glub, glub! We all went down together."', '"So close. What almost worked?"', '"Where did it turn? What would we do differently?"'], next: 'Give every player credit for one thing they did to help. Then ask if they want to try again.' }),
      moment('won', { title: 'The team escaped', do: 'Celebrate together. Ask who helped, not who was best.', say: ['"We did it! High fives for everybody."', '"Who helped you today?"', '"What was the moment we pulled it off?"'], next: 'Have each player thank a teammate for one thing. Next time, raise the water level.' })],
    lookup: { title: 'What does this card or action do?', prompt: 'Tap one.', words: true, items: [
      ['Shore Up', 'Flip a flooded tile back over. It has to be your tile or one right next to it, not diagonal.', 'Which tile can we not lose?'],
      ['Give a card', 'Hand a treasure card to a player on your tile. The Messenger can do it from anywhere.', 'Who is closest to four of a kind?'],
      ['Waters Rise!', 'The water level goes up, and the flooded tiles you already drew go back on top of the pile.', 'Which tiles might flood again soon?'],
      ['Sandbags', 'Shore up any one tile on the island, at any time.', 'Use it now, or save it?'],
      ['Helicopter Lift', 'Move players who are together on one tile to any other tile. You also need one to win.', 'Should we save one for the end?']] },
    wrap: { do: 'High five every teammate. You won or lost together, so finish together.', say: ['"You helped the team today."', '"You listened to other people\'s ideas."', '"You led without taking over."'], ask: ['"How did someone help you?"', '"When did we work best as a team?"', '"What\'s hard about letting someone else decide?"'], next: ['Let them pick their adventurer.', 'Try new adventurers together.', 'Start at a higher water level.'] },
  },
};

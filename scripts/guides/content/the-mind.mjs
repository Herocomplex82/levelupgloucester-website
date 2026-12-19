import { moment } from '../common.mjs';
export default {
  published: true,
  slug: 'the-mind', name: 'The Mind', no: 9, ages: 'Ages 8–13',
  blurb: 'Reading the room, waiting without words, and forgiving a teammate fast.',
  legal: 'The Mind is a trademark of its owner. Level Up Gloucester is not affiliated with or endorsed by its publisher.',
  guide: {
    hero: 'Play your cards in order, lowest to highest, as a team. The catch: nobody can talk, point, or signal.',
    skills: [
      ['Reading people', 'With no words, kids have to watch faces, breathing, and pauses to guess what a teammate is thinking.'],
      ['Waiting it out', 'You\'re holding a 60. Is it time yet? Holding back while your hand itches is self-control.{diamond}'],
      ['Letting it go', 'Every mistake costs the whole team a life. Calming down and starting fresh is the real game.{feelings}'],
    ],
    rungs: [
      ['Ages 8–9', 'Getting in sync', ['Play levels 1 to 3 only, then start over.', 'Before each level, everyone puts <strong>a hand on the table</strong> and takes a breath.', 'Feel the gaps: <em>"Is 12 to 15 a long wait or a short one? What about 12 to 80?"</em>', 'Add a life or two to keep it friendly.'], 'They wait longer when their number is high.', 'You waited, and it was the right time. How did you know?'],
      ['Ages 10–11', 'Reading the table', ['Play the real rules.', 'After each level, talk: <em>"What did you notice about each other?"</em>', 'Use a <strong>throwing star</strong> when the team feels stuck.', 'Switch seats. Does it change anything?'], 'They look at their teammates, not just their cards.', 'You were watching everyone, not just your own hand.'],
      ['Ages 12–13', 'One mind', ['Go for as many levels as you can.', '<em>"Who plays fast? Who waits? How do you adjust?"</em>', 'After a mistake, try to move on in <strong>one breath</strong>.', '<em>"When else do you know what a friend feels without words?"</em>'], 'They change their pace to fit the group.', 'You slowed down for the team. I noticed.'],
    ],
    panel: ['When the team loses a life', ['<strong>Stop for one breath.</strong> Everyone puts a hand back on the table.', '<strong>Say "we."</strong> "We lost one. We\'re okay."', '<strong>Look at the numbers.</strong> "34 and 35. Nobody could have called that!"', '<strong>Start together.</strong> Nobody plays until everyone nods.']],
    reflect: ['When someone gets blamed', 'groaning, staring, or "Why did you play that?!"', ['<strong>Step in early.</strong> "We win as a team, so we miss as a team."', '<strong>Flip it.</strong> "What was it like to hold that card?"', '<strong>Share your own miss.</strong> "I\'ve jumped the gun too."', '<strong>Give them the next start.</strong> Let that player say when the level begins.']],
    praise: [['"You\'re a mind reader!"', '"You really watched your teammates."'], ['"Why did you wait so long?"', '"What made you hold back?"'], ['"You ruined it."', '"That was a close call. Let\'s go again."']],
    example: ['Feeling the gap', ['12', '15', '80'], [['On the pile:', '12. One player holds 15. Another holds 80.'], ['The 15:', 'it\'s close, so a short wait feels right.'], ['The 80:', 'it\'s far, so that player sits still and watches.'], ['Ask after the level:', '"How did you know when it was your turn?"']]],
    honest: 'Nobody in these studies played The Mind. Kids\' feel for <strong>how far apart numbers are</strong> sharpens between kindergarten and second grade.{booth} In another study, 4-year-olds who made music together helped each other more afterward.{kirschner} Being in sync may bring people closer, but that doesn\'t prove this game does.',
  },
  coach: {
    ages: ['8–9', '10–11', '12–13'],
    setup: { lead: ['Keep it short and calm.', 'Play the real rules, and talk between levels.', 'See how far the team can go.'],
      steps: [['Start with one extra life.', 'Practice with numbers: "12, then 15. Quick or slow? 12, then 80?"', 'Deal one card each. That\'s level 1.', 'Everyone puts a hand on the table and takes a breath.'],
        ['Set out the lives and one throwing star.', 'Deal one card each for level 1, two for level 2, and so on.', 'Agree: no talking, no pointing, no faces that give away a number.', 'Everyone puts a hand on the table and takes a breath.'],
        ['Set out the lives and one throwing star.', 'Let one of them deal and run the levels.', 'Agree: no talking and no signals.', 'Ask: "How will we bounce back after a mistake?"']] },
    rules: ['Each player gets as many cards as the level number: one card in level 1, two in level 2.', 'Together, play all the cards from lowest to highest. There are no turns.', 'You can\'t talk or signal about your cards.', 'If someone plays too high, the team loses one life. Set aside any lower cards and keep going.', 'Throwing star: raise a hand to suggest it. If everyone agrees, each player sets aside their lowest card.', 'Lives: 2 for two players, 3 for three, 4 for four. Run out, and the game ends.'],
    moments: [
      { id: 'life', title: 'The team lost a life', do: 'Pause for one breath. Keep your own face relaxed, because they\'re watching it.', say: ['"Oops! We\'re okay. Hands on the table."', '"We lost one together. Ready?"', '"What did we just learn about each other?"'], nextLabel: 'Then', next: 'Nobody plays again until everyone nods.' },
      { id: 'blame', title: 'Someone is getting blamed', do: 'Step in quickly and make it about the team.', say: ['"We\'re all on the same team."', '"We win as a team, so we miss as a team."', '"Anyone here ever jump too soon? I have."'], nextLabel: 'Then', next: 'Let the player who got blamed say when the next level starts.' },
      { id: 'talking', title: 'They\'re talking or signaling', do: 'Keep it light. Staying quiet is hard.', say: ['"Shh, secret agents! No clues."', '"That was a clue! Let\'s reset."', '"Can you do it with no signals at all?"'], nextLabel: 'Between levels', next: 'Talk all you want. Ask what they noticed about each other.' },
      { id: 'frozen', title: 'Nobody will play a card', do: 'Let the quiet last a little. If it drags on, raise your hand to suggest a star.', say: ['"It\'s okay to try one!"', '"Should we use a star?"', '"What is everyone waiting for? Tell me after this level."'], nextLabel: 'After the level', next: 'Ask who was close to playing and what held them back.' },
      moment('upset'), moment('rules', { title: 'They peeked or gave it away' }),
      moment('lost', { title: 'The team ran out of lives', say: ['"We made it to a new level! Want to try again?"', '"Good run. What was our best moment?"', '"Where did we fall out of sync?"'], next: 'Write down the level you reached. Next time, try to beat it.' }),
      moment('won', { title: 'The team beat a level', do: 'Celebrate fast, then ask how they did it.', say: ['"We did it without talking!"', '"How did you know when to go?"', '"What are you starting to notice about each other?"'], next: 'Check the level card for a reward, then deal the next level.' })],
    lookup: { title: 'What does this do?', prompt: 'Tap one.', words: true, items: [
      ['Lives', 'You lose one each time a card gets played too high. The most you can have is five.', 'How do we want to act when we lose one?'],
      ['Throwing star', 'If everyone agrees, each player sets aside their lowest card face up.', 'Are we stuck, or just nervous?'],
      ['Level', 'The level number is how many cards each player gets.', 'What gets harder with more cards?'],
      ['Rewards', 'Some levels give the team a new life or a star. Look at the corner of the level card.', 'Which would help us more?']] },
    wrap: { do: 'Put all your hands on the table one last time. Then thank each other out loud.', say: ['"You waited when it was really hard to wait."', '"You paid attention to your teammates."', '"You made it easy for people to mess up and keep going."'], ask: ['"Was it hard to be quiet?"', '"Who was easy to read? What gave it away?"', '"When do you notice how a friend feels without words?"'], next: ['Take away the extra life.', 'Try to beat your best level.', 'Play with someone you don\'t know well.'] },
  },
};

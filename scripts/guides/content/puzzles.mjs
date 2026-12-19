import { moment } from '../common.mjs';
export default {
  published: true,
  slug: 'puzzles', name: 'Puzzles', no: 10, ages: 'Ages 3–13',
  blurb: 'Sticking with it, turning shapes in your mind, and asking for help without giving up.',
  legal: 'Level Up Gloucester is a 501(c)(3) nonprofit. This guide works with any jigsaw puzzle.',
  guide: {
    caption: 'Promising,<br>but not proof',
    hero: 'No winner, no loser, no turns. Just a picture, a pile of pieces, and a lot of chances to try again.',
    skills: [
      ['Sticking with it', 'Wrong piece, try again. In one study, babies who watched a grown-up keep trying tried harder themselves.{leonard}'],
      ['Turning shapes in your mind', 'Kids who did puzzles from ages 2 to 4 did better on a shape task at 4½.{levine}'],
      ['Making a plan', 'Edges first? Sort by color? Breaking a big job into small ones helps far beyond puzzles.{diamond}'],
    ],
    rungs: [
      ['Ages 3–5', 'Piece finders', ['Start small: pieces they can <strong>finish in one sitting</strong>.', 'Use shape words: <em>"flat side," "corner," "turn it," "flip it."</em>', 'Name the picture: <em>"You have an ear. Where does an ear go?"</em>', 'Let them place the last piece.'], 'They turn a piece around before they give up on it.', 'You turned it and tried again. That\'s how puzzles get done!'],
      ['Ages 6–8', 'Puzzle builders', ['Sort first: edges, then colors.', '<em>"What\'s your plan for this part?"</em>', 'Work on <strong>different corners</strong>, then join them up.', 'Leave it out overnight. Coming back counts.'], 'They start with a plan and can tell you what it is.', 'You sorted first, and now it\'s going faster.'],
      ['Ages 9–13', 'Master builders', ['Pick a puzzle that takes <strong>more than one day</strong>.', 'Put the box lid away for ten minutes. <em>"What do you notice now?"</em>', 'Have them explain how they know a piece fits.{chi}', 'Let them run the table and hand out jobs.'], 'They switch plans when one stops working.', 'You got stuck and tried a new way. Tell me how you thought of it.'],
    ],
    panel: ['When they\'re stuck', ['<strong>Wait.</strong> Count to ten before you help.', '<strong>Ask, don\'t place.</strong> "What color are you looking for?"', '<strong>Make it smaller.</strong> Push five pieces over: "I think it\'s one of these."', '<strong>Take a break.</strong> Walking away for a bit isn\'t quitting.']],
    reflect: ['When helping turns into taking over', 'someone grabs pieces, fixes other people\'s spots, or says "That\'s easy."', ['<strong>Hands back.</strong> "Let\'s let them find it."', '<strong>Ask first.</strong> "Do you want a hint, or do you want time?"', '<strong>Give everyone a spot.</strong> Each person has a section that\'s theirs.', '<strong>Drop "easy."</strong> If it\'s hard for you, "easy" feels awful to hear.']],
    praise: [['"You\'re so smart!"', '"You tried four pieces before you found it."'], ['"That\'s easy, look."', '"That\'s a tricky spot. What have you tried?"'], ['"Here, let me."', '"Want a hint, or more time?"']],
    example: ['Words that build shape skills', ['Corner', 'Flat edge', 'Turn it', 'Flip it'], [['Instead of:', '"Put that there."'], ['Try:', '"That piece has a flat edge. Where do flat edges go?"'], ['Or:', '"It almost fits. What happens if you turn it?"'], ['Ask:', '"How did you know it would fit?"']]],
    honest: 'The puzzle study followed 53 families.{levine} Kids who did puzzles scored higher on a shape task, but that <strong>doesn\'t prove</strong> the puzzles caused it. Other studies show that spatial skills can improve with training.{uttal} The study on sticking with it was done with 15-month-olds.{leonard}',
  },
  coach: {
    ages: ['3–5', '6–8', '9–13'],
    setup: { lead: ['Pick one they can finish today.', 'Sort first, then build.', 'Pick a challenge and let them lead.'],
      steps: [['Choose a small puzzle with big pieces.', 'Turn all the pieces picture side up together.', 'Look at the box and name what you see.', 'Find the corners first.'],
        ['Turn all the pieces picture side up.', 'Sort the edges into one pile.', 'Ask: "What\'s our plan?"', 'Give each person a section to build.'],
        ['Let them pick the puzzle.', 'Set it up somewhere it can stay for a few days.', 'Have them choose how to sort and who does what.', 'Agree: ask before you help with someone else\'s section.']] },
    rulesTitle: 'A simple plan', rulesNote: 'There\'s no wrong way to do a puzzle. If they have their own system, go with it.',
    rules: ['Turn every piece picture side up.', 'Find the corners and edges.', 'Sort the rest by color or pattern.', 'Build the parts that stand out first.', 'Join the parts, then fill in the hard spots.'],
    moments: [
      { id: 'stuck', title: 'They\'re stuck', do: 'Count to ten before you help. Then ask a question instead of placing a piece.', say: ['"What color are we looking for?"', '"What have you tried so far?"', '"Do you want a hint, or more time?"'], nextLabel: 'Still stuck?', next: 'Push five pieces toward them and say "I think it\'s one of these."' },
      { id: 'force', title: 'They\'re forcing a piece', do: 'Don\'t fix it right away. Help them notice how a good fit looks and feels.', say: ['"Hmm, does it lie flat? Let\'s turn it."', '"Close! Does the picture match up?"', '"How can you tell when a piece really fits?"'], nextLabel: 'Then', next: 'If they want to leave it for now, let them. They\'ll find the mistake later.' },
      { id: 'quit', title: 'They want to quit', do: 'Find out if they need a break or an easier puzzle. Both are fine.', say: ['"Let\'s find one more piece, then take a break."', '"This is a hard part. Want to switch to another spot?"', '"Leave it out. We can come back tomorrow."'], nextLabel: 'When they come back', next: 'Tell them you noticed: "You took a break and came back to it."' },
      { id: 'takeover', title: 'Someone took over', do: 'Ask for hands back, then give everyone their own section.', say: ['"Let\'s let them find it."', '"Ask first: do you want a hint, or time?"', '"How can you help without doing it for them?"'], nextLabel: 'If it\'s you', next: 'Sit on your hands. Your job is to ask questions.' },
      { id: 'missing', title: 'A piece is missing', do: 'Make it a hunt. Check the floor, the box, and under sleeves.', say: ['"Piece hunt! Who can find it?"', '"Where have we not looked yet?"', '"If it\'s gone, what could we do about the hole?"'], nextLabel: 'If it\'s really gone', next: 'Trace the hole onto cardboard, then draw and cut a new piece.' },
      moment('upset', { do: 'Move the puzzle aside. Get down at their level and keep your voice low.', say: ['"You\'re really upset. I\'m right here. The puzzle can wait."', '"That\'s so frustrating. Let\'s take a break. It\'ll be here."', '"Looks like you need a minute. Take it. We can come back to it or not."'], next: 'Offer two choices: keep going, or stop for today. Stopping is fine.' }),
      { id: 'done', title: 'They finished it', do: 'Stop and look at it together before anyone takes it apart.', say: ['"You did it! Look at the whole picture."', '"Which part was the hardest? You did that."', '"How is that different from how you started?"'], nextLabel: 'Then', next: 'Take a photo with them next to it, if they\'d like one.' }],
    lookup: { title: 'Need a hint to give?', prompt: 'Tap what they\'re working on.', words: true, items: [
      ['Edges', 'Look for pieces with one flat side.', 'Where would a flat side go?'],
      ['Colors', 'Sort pieces by color, then match them to the box.', 'Where is that color in the picture?'],
      ['Shapes', 'Look at the tabs and holes around the empty spot.', 'How many tabs does this spot need?'],
      ['All one color', 'For sky or grass, sort by shape and try pieces one by one.', 'How could we keep track of what we tried?']] },
    wrap: { do: 'Look at what got done today, even if it isn\'t finished. Point to one part each person built.', say: ['"You kept trying until it fit."', '"You got stuck and you didn\'t give up."', '"You changed your plan when it wasn\'t working."'], ask: ['"What\'s your favorite part of the picture?"', '"What did you do when you got stuck?"', '"What else in your life works like this?"'], next: ['Try a puzzle with a few more pieces.', 'Try it without looking at the box.', 'Make your own puzzle from a photo or drawing.'] },
  },
};

import { moment, GOOD_GAME } from '../common.mjs';
export default {
  published: true,
  slug: 'guess-who', name: 'Guess Who?', no: 8, ages: 'Ages 5–13',
  blurb: 'Asking better questions, ruling things out, and talking kindly about how people look.',
  legal: 'Guess Who? is a trademark of Hasbro. Level Up Gloucester is not affiliated with or endorsed by Hasbro.',
  guide: {
    hero: 'One good question can knock out half the board. Kids learn to ask smarter questions, and to describe people with respect.',
    skills: [
      ['Asking good questions', '"Is it Anna?" checks one face. "Do they have glasses?" can check many. Kids get better at this as they grow.{ruggeri}'],
      ['Ruling it out', '"Not this one, so it must be one of those." Even preschoolers can start to think this way.{mody}'],
      ['Describing with care', 'Every question is about how somebody looks. It\'s a good time to practice kind, plain words.'],
    ],
    rungs: [
      ['Ages 5–6', 'Face finders', ['Name what you see first: <em>"Who has a hat? Who has glasses?"</em>', 'Play with <strong>half the faces</strong> closed.', 'After each answer, flip faces together: <em>"No glasses. So who goes down?"</em>', 'Play as a team against the board.'], 'They flip down the right faces after a "no."', 'The answer was no, and you knew just what to do.'],
      ['Ages 7–9', 'Question askers', ['Before they ask: <em>"How many faces would that knock out?"</em>', 'Save names for the end. Ask about groups first.', 'Count how many faces are left after each turn.', 'Try asking about two things: <em>"Glasses or a hat?"</em>'], 'They ask about groups before they guess a name.', 'That question knocked out six faces. Nice question!'],
      ['Ages 10–13', 'Interviewers', ['Try to split the board <strong>in half</strong> every time.', '<em>"Is there a risky question that could pay off?"</em>', 'Play with no questions about looks: <em>"Would they like camping?"</em> Then talk about <strong>why that\'s only a guess</strong>.', 'Draw your own cards and make a new set.'], 'They plan two questions ahead.', 'You set up that last question really well. How did you plan it?'],
    ],
    panel: ['Better questions, step by step', ['<strong>Look first.</strong> "What do a lot of these faces have in common?"', '<strong>Count.</strong> "How many have it? How many don\'t?"', '<strong>Ask.</strong> One thing at a time, yes or no.', '<strong>Flip carefully.</strong> On a "yes," the faces <em>without</em> it go down. This trips up everyone.']],
    reflect: ['When a question turns unkind', '"Is yours the ugly one?" or jokes about someone\'s hair, skin, size, or age.', ['<strong>Stop and reset.</strong> "Let\'s try that question again."', '<strong>Offer plain words.</strong> "Ask about something you can see, like glasses or curly hair."', '<strong>Make it personal.</strong> "What if that card looked like someone you love?"', '<strong>Keep going.</strong> Noticing differences is fine. Making fun of them isn\'t.']],
    praise: [['"You\'re so smart!"', '"You picked a question that split the board."'], ['"Good guess!"', '"You waited until you had enough clues."'], ['"That was a silly question."', '"What did that answer tell you?"']],
    example: ['One question, two sizes', ['24 faces', 'Anna?', 'Glasses?'], [['A name:', '"Is it Anna?" A "no" closes 1 face. 23 to go.'], ['A group:', 'say 8 faces have glasses. A "no" closes 8. A "yes" closes 16.'], ['Either way:', 'the group question helps more.'], ['Ask:', '"What could we ask that would close about half?"']]],
    honest: 'In one study, kids 7 to 11 asked broader questions when a lucky guess <strong>wasn\'t likely to pay off</strong>.{ruggeri} That\'s the skill this game uses, but the study didn\'t use Guess Who. The part about kindness comes from us, not from a study.',
  },
  coach: {
    ages: ['5–6', '7–9', '10–13'],
    setup: { lead: ['Start with fewer faces.', 'Practice one question together.', 'Make it harder.'],
      steps: [['Close half the faces on each board so there\'s less to look at.', 'Name things you both see: hats, glasses, beards, hair.', 'Practice one: "No hat. So who goes down?"', 'Read the names out loud for them.'],
        ['Open all the faces and pick your mystery card.', 'Practice one question and flip the faces together.', 'Say: "Let\'s ask about things we can see, and use kind words."', 'Decide if a wrong guess ends the game or just the turn.'],
        ['Open all the faces and pick your mystery card.', 'Set a challenge: win in six questions or fewer.', 'Ask: "What first question would split the board in half?"', 'Agree to keep questions kind.']] },
    rules: ['Each player picks a secret face.', 'Take turns asking one yes-or-no question.', 'Close every face that can\'t be the answer.', 'When you think you know, use your turn to guess.', 'In the official rules, a wrong guess loses the game. For younger kids, just lose a turn.'],
    moments: [
      { id: 'names', title: 'They keep guessing names', do: 'Let them finish the turn. Then count how many faces it closed.', say: ['"One face down! Can we find a question that closes lots?"', '"That closed one. What would close more?"', '"What question would split what\'s left in half?"'], nextLabel: 'On your turn', next: 'Think out loud: "Lots of these faces have hats, so I\'ll ask about hats."' },
      { id: 'flip', title: 'They flipped the wrong faces', do: 'Slow down and talk through what the answer means. It\'s a common mix-up.', say: ['"I said yes, glasses. So who stays up?"', '"The answer was yes. Who can\'t it be?"', '"Check your board against my last answer."'], nextLabel: 'Then', next: 'Open the faces that closed by mistake and keep playing. No penalty.' },
      { id: 'unkind', title: 'A question got unkind', do: 'Pause with a calm voice. Give them better words instead of a lecture.', say: ['"Let\'s try that with kind words."', '"Ask about something you can see, like curly hair."', '"What if that card looked like someone you love?"'], nextLabel: 'Then', next: 'Let them ask again. Noticing differences is fine. Making fun of them isn\'t.' },
      { id: 'early', title: 'They want to guess too soon', do: 'Ask how many faces are left. Then let them decide.', say: ['"How many are still standing?"', '"You have five left. Guess, or one more question?"', '"What are the odds? Is it worth it?"'], nextLabel: 'If they guess wrong', next: 'Say "Bold guess!" and help them see what they still didn\'t know.' },
      moment('upset'), moment('rules'), moment('lost'), moment('won')],
    lookup: { title: 'Need a question idea?', prompt: 'Tap one. Every edition has different faces, so check your board.', words: true, items: [
      ['Wearing', 'Ask about hats, glasses, or jewelry.', 'How many faces have one?'],
      ['Hair', 'Ask about color, length, curls, or a beard.', 'Is that more than half the board?'],
      ['Two at once', 'Ask about two things: "Do they have glasses or a hat?"', 'Why might asking two things help?'],
      ['Letters', 'Ask about the name: "Does it start with A through M?"', 'Would that split the board in half?']] },
    wrap: { do: GOOD_GAME, say: ['"You listened to every answer."', '"Your questions got better as we played."', '"You planned ahead. I could tell."'], ask: ['"Which face did you like best?"', '"What was your best question?"', '"When else is it smart to ask a big question first?"'], next: ['Open a few more faces.', 'Count your questions and try to beat your score.', 'Draw your own cards, with family or friends who say it\'s okay.'] },
  },
};

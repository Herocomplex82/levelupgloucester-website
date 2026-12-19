import { moment, GOOD_GAME } from '../common.mjs';
export default {
  published: true,
  slug: 'clue', name: 'Clue', no: 2, ages: 'Ages 8–13', guide: 'print-source',
  blurb: 'Crossing things off, noticing what\'s missing, and proof before blame.',
  description: 'A free Level Up Gloucester game guide for grown-ups: what kids practice when they play Clue, and how to teach deduction and checking the evidence before blaming someone.',
  legal: 'Clue is a trademark of Hasbro. Level Up Gloucester is not affiliated with or endorsed by Hasbro.',
  coach: {
    ages: ['8–9', '10–11', '12–13'],
    setup: { lead: ['Go slowly, and practice using the notebook before you start.', 'Agree on how you\'ll take notes.', 'Make every question count.'],
      steps: [['Say it plainly: "It\'s a murder mystery, and it\'s make-believe, like a book."', 'Put one suspect, one weapon, and one room in the envelope without looking.', 'Deal the rest. Have them cross off every card in their own hand.', 'Show them how to hide their notes.'],
        ['Say it plainly: "It\'s a mystery story, and it\'s make-believe."', 'Fill the envelope and deal the rest.', 'Cross off your own cards first.', 'Ask: "How will you mark it when someone can\'t show a card?"'],
        ['Let them fill the envelope and deal.', 'Have each player choose their own way to take notes.', 'Ask: "What can you learn when it isn\'t your turn?"', 'Agree: no accusations until you can prove it.']] },
    rules: ['One suspect, one weapon, and one room are hidden in the envelope.', 'Move into a room and make a suggestion: who, with what, in that room.', 'Going left, the first player who has one of those cards secretly shows you one.', 'Cross off anything you see. Those cards can\'t be in the envelope.', 'When you\'re sure, make an accusation and check the envelope.', 'If you\'re wrong, you can\'t win, but you keep showing cards.'],
    moments: [
      { id: 'noshow', title: 'Nobody could show a card', do: 'Stop and let it sink in. This is the biggest clue in the game.', say: ['"Nobody has them! So where could they be?"', '"What does that tell us?"', '"What are the only two places those cards can be?"'], nextLabel: 'The answer', next: 'They\'re in the envelope or in the hand of the player who asked.' },
      { id: 'early', title: 'They want to accuse too soon', do: 'Help them slow down, then let them decide. Don\'t ask to see their notebook. Their own cards are in there.', say: ['"How sure are you, 1 to 10?"', '"Look over your notes one more time. Keep them secret."', '"Anything you haven\'t ruled out? Don\'t tell me."'], nextLabel: 'If they\'re wrong', next: 'Say "Bold guess! What did the evidence miss?" They still show cards, so the game needs them.' },
      { id: 'notes', title: 'Their notes are a mess', do: 'Help them catch up without reading their secrets out loud.', say: ['"Let\'s check your own cards first. Are they all crossed off?"', '"Start with what you know for sure. Keep it secret."', '"Is there a faster way to mark a maybe?"'], nextLabel: 'Then', next: 'Give them a fresh sheet if they want one. Starting over is fine.' },
      { id: 'blame', title: 'Someone yelled "You cheated!"', do: 'Pause the game. Treat it like a case: ask for the evidence.', say: ['"Hold on, detective. What did you see?"', '"Do you think so, or do you know so?"', '"What else could explain it?"'], nextLabel: 'If they were wrong', next: 'Help them make it right: "My mistake. Sorry."' },
      { id: 'scary', title: 'The story feels scary', do: 'Take it seriously. Remind them it\'s a story, and change it if that helps.', say: ['"It\'s pretend, like a movie. Want to change the story?"', '"We could say someone stole the cookies. Better?"', '"Want to rewrite the mystery?"'], nextLabel: 'An easy swap', next: 'Make it a missing treasure: who took it, what did they use, and where?' },
      moment('upset'), moment('rules'), moment('lost'), moment('won', { say: ['"You solved it! You used your notes so well."', '"You waited until you were sure."', '"Walk me through how you cracked it."'] })],
    lookup: { title: 'What does this clue mean?', prompt: 'Tap what just happened.', words: true, items: [
      ['They showed me a card', 'That card isn\'t in the envelope. Cross it off.', 'What\'s left in that group?'],
      ['They couldn\'t show one', 'That player has none of the three cards.', 'How will you mark that?'],
      ['They showed someone else', 'That player has at least one of the three. You just don\'t know which.', 'Can you rule out any of them?'],
      ['Secret passage', 'Corner rooms connect. You can use one instead of rolling.', 'Which room do you need to check?']] },
    wrap: { do: `${GOOD_GAME} Then open the notebooks. The game is over, so it\'s safe to share.`, say: ['"You kept careful notes the whole time."', '"You learned something from every no."', '"You built a real case."'], ask: ['"Show me in your notebook. What was your best clue?"', '"Show me in your notebook. When did you know for sure?"', '"When have you been sure about something and been wrong?"'], next: ['Let them write down a "maybe."', 'Take notes on other players\' turns.', 'Have them write their own mystery.'] },
  },
};

// Moments that happen in almost every game. Override any field per game.
const MOMENTS = {
  upset: { id: 'upset', title: 'Tears or a meltdown', urgent: true,
    do: 'Stop the game. Get down at their level and keep your voice low. Skip the lesson for now.',
    say: ['"You\'re really sad. I\'m right here. The game can wait."', '"That felt really unfair. Let\'s take a break. The game will be here."', '"Looks like you need a minute. Take it. We can finish or not, your call."'],
    nextLabel: 'Once they\'re calm', next: 'Offer two choices: keep playing, or stop for today. Stopping is fine. If they come back to the table, tell them you noticed.' },
  rules: { id: 'rules', title: 'They bent the rules',
    do: 'Assume it was a mistake first. Fix it together without making it a big deal.',
    say: ['"Let\'s try that turn again together."', '"Hmm, I saw that differently. Let\'s check."', '"That\'s not the rule we agreed on. Do you want to change it for everyone?"'],
    nextLabel: 'If it keeps happening', next: 'They may be worried about losing. Try: "It\'s hard when you\'re behind. I still like playing with you."' },
  lost: { id: 'lost', title: 'They lost',
    do: 'Let them be disappointed. Don\'t rush to cheer them up or explain that it\'s only a game.',
    say: ['"You kept playing even when it got hard. I saw that!"', '"Losing stinks. You stuck with it to the end."', '"Tough one. You played it out, and I noticed."'],
    nextLabel: 'Then', next: 'Say "Good game," and ask if they want to play again today or another day.' },
  won: { id: 'won', title: 'They won',
    do: 'Celebrate, and talk about how they played more than the win.',
    say: ['"You did it! And you took such good turns."', '"Good game! You were kind to play with."', '"Nice game. Which move made the difference?"'],
    nextLabel: 'Then', next: 'Have them say "Good game" to everyone and tell one player something they did well.' },
};
export const moment = (key, override = {}) => ({ ...MOMENTS[key], ...override });

export const GOOD_GAME = 'Shake hands and say "Good game." Do it every time, win or lose, and let them see you do it when you lose.';
export const PRAISE_NOTE = 'Kids praised for being "smart" tend to give up after a hard problem. Kids praised for <strong>how they worked</strong> keep trying.{praise}';

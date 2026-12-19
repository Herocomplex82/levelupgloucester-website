export default {
  slug: 'sorry', name: 'Sorry!', published: true, guide: 'existing',
  legal: 'Sorry! is a trademark of Hasbro. Level Up Gloucester is not affiliated with or endorsed by Hasbro.',
  coach: {
    "ages": [
      "4–5",
      "6–8",
      "9–13"
    ],
    "setup": {
      "lead": [
        "Keep it short and easy to win.",
        "Agree on a few things before the first card.",
        "Let them run the game."
      ],
      "steps": [
        [
          "Use two pawns each, and put one on the space just outside Start so nobody waits for a 1 or 2.",
          "Teach them a silly line to say when they get bumped: \"Back to Start, here I come!\" Practice it in a goofy voice, or let them make up their own.",
          "Let them draw the cards and tap each space as they count.",
          "Decide when you'll stop, such as when the first pawn gets Home."
        ],
        [
          "Use three or four pawns each. Three makes a shorter game.",
          "Say it out loud: \"We're all going to get bumped today. What will we do when it happens?\"",
          "Ask them to teach you the rules. Help only where they get stuck.",
          "Agree on when you'll stop if the game runs long."
        ],
        [
          "Use all the pawns in your box.",
          "Put them in charge of setup and rules questions.",
          "For more strategy, try a house rule: everyone holds three cards, plays one, then draws one.",
          "Ask: \"What's your plan this game?\" Check back at the end."
        ]
      ]
    },
    "rules": [
      "Draw a card and do what it says. If you can't move, your turn is over.",
      "You need a 1 or a 2 to leave Start. A Sorry! card also gets you out.",
      "Land on someone's pawn and it goes back to their Start.",
      "Land on the triangle of a slide that isn't your color and you slide to the end. Every pawn on the slide gets bumped, even your own.",
      "Pawns are safe in their own color's Safety Zone.",
      "You need the exact number to get Home. First to bring all their pawns Home wins."
    ],
    "moments": [
      {
        "id": "bumped",
        "title": "They got bumped",
        "do": [
          "Wait a second, then name the feeling. When they're ready, say a silly line together to shake it off.",
          "Wait a second before you talk. Then name the feeling and leave it there.",
          "Wait a second before you talk. Then name the feeling and leave it there."
        ],
        "say": [
          "\"Oh no, back to Start! That stinks. Let's say it together: Back to Start, here I come!\"",
          "\"That was frustrating. You were so close.\"",
          "\"Ouch. That one hurt. What's your move from here?\""
        ],
        "nextLabel": "When you get bumped",
        "next": [
          "Say the silly line yourself, as goofy as you can: \"Back to Start, here I come!\"",
          "Show them how it's done: \"Aw! Oh well. Maybe my next card is better.\"",
          "Show them how it's done: \"Aw! Oh well. Maybe my next card is better.\""
        ]
      },
      {
        "id": "upset",
        "title": "Tears or a meltdown",
        "urgent": true,
        "do": "Stop the game. Get down at their level and keep your voice low. Skip the lesson for now.",
        "say": [
          "\"You're really sad. I'm right here. The game can wait.\"",
          "\"That felt really unfair. Let's take a break. The game will be here.\"",
          "\"Looks like you need a minute. Take it. We can finish or not, your call.\""
        ],
        "nextLabel": "Once they're calm",
        "next": "Offer two choices: keep playing, or stop for today. Stopping is fine. If they come back to the table, tell them you noticed."
      },
      {
        "id": "mean",
        "title": "A “Sorry!” got mean",
        "do": "Pause the game with a calm voice and no blame. Bumping is allowed. Gloating or going after one person is what you're talking about.",
        "say": [
          "\"Let's try that again with a kind voice. Sorry!\"",
          "\"Let's stop for a second. How do you think that felt for them?\"",
          "\"You can bump anyone you want. What made you pick them again?\""
        ],
        "nextLabel": "Then",
        "next": "Ask if there was another move they could have made, and keep playing."
      },
      {
        "id": "choosing",
        "title": "They're choosing who to bump",
        "do": "Give them time, and don't point out the best move.",
        "say": [
          "\"You get to pick! Which pawn?\"",
          "\"Who are you picking, and why?\"",
          "\"What would a kind player do? What would a smart one do? Can it be both?\""
        ],
        "nextLabel": "After they pick",
        "next": [
          "Help them say \"Sorry!\" in a kind voice.",
          "Any answer is fine. Try: \"You thought about who to pick. That's what good players do.\"",
          "Try: \"Walk me through that choice. I want to hear how you thought about it.\""
        ]
      },
      {
        "id": "restless",
        "title": "They're bored or can't wait",
        "do": [
          "Give them a job: flip everyone's cards, or count your spaces with you.",
          "Have them guess where each pawn will land before it moves.",
          "Ask them to predict what the next player will do, and why."
        ],
        "say": [
          "\"Can you be my counter? Tap the spaces with me.\"",
          "\"Where do you think I'll land?\"",
          "\"If you were me, which pawn would you move?\""
        ],
        "nextLabel": "Still restless?",
        "next": "End the game early: whoever is closest to Home on the next three turns wins. A short, happy game beats a long one."
      },
      {
        "id": "cheating",
        "title": "They bent the rules",
        "do": "Assume it was a mistake first. Fix the move together without making it a big deal.",
        "say": [
          "\"Let's count that one again together.\"",
          "\"Hmm, I counted different. Let's check it.\"",
          "\"That's not the rule we agreed on. Do you want to change it for everyone?\""
        ],
        "nextLabel": "If it keeps happening",
        "next": "They may be worried about losing. Try: \"It's hard when you're behind. I still like playing with you.\""
      },
      {
        "id": "lost",
        "title": "They lost",
        "do": "Let them be disappointed. Don't rush to cheer them up or explain that it's only a game.",
        "say": [
          "\"You got sent back and you kept playing. That was hard, and you did it!\"",
          "\"Losing stinks. You stuck with it to the end.\"",
          "\"Tough one. You played it out, and I noticed.\""
        ],
        "nextLabel": "Then",
        "next": "Shake hands, say \"Good game,\" and ask if they want to play again today or another day."
      },
      {
        "id": "won",
        "title": "They won",
        "do": "Celebrate, and talk about how they played more than the win.",
        "say": [
          "\"You did it! And you took such good turns.\"",
          "\"Good game! You were kind to play with.\"",
          "\"Nice game. Which move made the difference?\""
        ],
        "nextLabel": "Then",
        "next": "Have them say \"Good game\" to everyone and tell one player something they did well."
      }
    ],
    "lookup": {
      "title": "What does this card do?",
      "prompt": "Tap the card you drew.",
      "items": [
        [
          "1",
          "Move a pawn out of Start, or move forward 1.",
          "Which pawn needs it more?"
        ],
        [
          "2",
          "Move a pawn out of Start, or move forward 2. Then draw again.",
          "What are you hoping to draw next?"
        ],
        [
          "3",
          "Move forward 3.",
          "Where will you land?"
        ],
        [
          "4",
          "Move backward 4.",
          "Where will you land? When is going backward smart?"
        ],
        [
          "5",
          "Move forward 5.",
          "Where will you land?"
        ],
        [
          "7",
          "Move forward 7, or split the 7 between two pawns. You can't use it to leave Start.",
          "What are all the ways to make 7?"
        ],
        [
          "8",
          "Move forward 8.",
          "Will you land on a slide?"
        ],
        [
          "10",
          "Move forward 10, or move backward 1.",
          "Which one gets you closer to Home?"
        ],
        [
          "11",
          "Move forward 11, or swap places with another player's pawn.",
          "Who does the swap help? Who does it hurt?"
        ],
        [
          "12",
          "Move forward 12.",
          "Where will you land?"
        ],
        [
          "Sorry!",
          "Take a pawn from your Start and trade places with another player's pawn. Theirs goes back to Start.",
          "Who are you picking, and why?"
        ]
      ]
    },
    "wrap": {
      "do": "Shake hands and say \"Good game.\" Do it every time, win or lose, and let them see you do it when you lose.",
      "say": [
        "\"I loved playing with you. You waited for your turns!\"",
        "\"You got bumped and you kept going. I saw that.\"",
        "\"I liked hearing how you thought through your moves.\""
      ],
      "ask": [
        "\"What was the silliest part?\"",
        "\"How did it feel to get bumped? How about when you bumped someone?\"",
        "\"What would you do differently next game?\""
      ],
      "next": [
        "Let them choose your pawn color.",
        "Let them explain the rules to someone new.",
        "Have them invent one new card, then play with it."
      ]
    }
  },
};

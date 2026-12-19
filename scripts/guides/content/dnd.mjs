import { moment } from '../common.mjs';
export default {
  published: true,
  slug: 'dnd', name: 'Dungeons & Dragons', short: 'D&D', no: 3, ages: 'Ages 6–13+', guide: 'existing',
  legal: 'Dungeons & Dragons and D&D are trademarks of Wizards of the Coast. Level Up Gloucester is not affiliated with or endorsed by Wizards of the Coast.',
  coach: {
    ages: ['6–8', '9–11', '12+'],
    setup: { lead: ['One die, one hero, one short story.', 'Keep the sheet simple and the story moving.', 'Let them shape the world.'],
      steps: [['Skip the paperwork. Each kid has a hero with a name and one thing they\'re good at.', 'Give everyone 10 hit points.', 'To do something hard, roll the 20-sided die. If they\'re good at it, add 2.', 'Agree on a pause signal anyone can use if it gets too scary.'],
        ['Give each player a simple character sheet. Circle the two or three numbers they\'ll use most.', 'Have them name their hero and share one fun fact.', 'Agree on a pause signal anyone can use.', 'Open with two sentences and a problem.'],
        ['Let them build their own heroes.', 'Ask: "What kind of story do you want today?"', 'Agree on topics to leave out, and on a pause signal.', 'Give each hero a reason to trust the others.']] },
    rulesNote: 'You don\'t need every rule. If you\'re not sure, make a fair call, keep the story moving, and look it up later.',
    rules: ['One person is the Dungeon Master (DM). They describe the world and play everyone the heroes meet.', 'The DM says what\'s happening and asks, "What do you do?"', 'Players say what their heroes try.', 'If it might fail, roll the 20-sided die and add a bonus if the hero is good at it.', 'Meet or beat the target number and it works. 10 is easy, 15 is harder, and 20 is very hard.', 'Miss it, and the story takes a turn. It doesn\'t stop.'],
    moments: [
      { id: 'low', title: 'They rolled low', do: 'Don\'t just say no. Make something interesting happen.', say: ['"You slip and land in the mud. Splat! Now what?"', '"You made it across, but something heard you."', '"It doesn\'t work the way you planned. What went wrong?"'], nextLabel: 'Then', next: 'Ask: "Could anyone in the party help?"' },
      { id: 'leftout', title: 'Someone is being left out', do: 'Go around the table so every hero acts before anyone goes twice.', say: ['"Every hero gets a turn. You\'re next!"', '"Ranger, you notice something the others missed. What do you do?"', '"We haven\'t heard from your hero. What are they thinking?"'], nextLabel: 'Then', next: 'Give that hero a problem only they can solve.' },
      { id: 'argue', title: 'The party is arguing', do: 'Let the heroes argue for a minute. Step in if the players are upset.', say: ['"What does your hero want to do?"', '"Each hero gets one sentence. Then we vote."', '"Is this your characters, or is this you?"'], nextLabel: 'If it\'s the players', next: 'Pause the story. Ask: "Is everyone having fun?"' },
      { id: 'scared', title: 'It got too scary', urgent: true, do: 'Stop right away. Nobody has to explain why.', say: ['"Pause! We\'re safe. It\'s just a story."', '"Let\'s stop there. Want to skip ahead or change it?"', '"Thanks for saying so. What should we change?"'], nextLabel: 'Then', next: 'Change the scene. The monster can be lost, hungry, or gone.' },
      { id: 'wild', title: 'They want to do something wild', do: 'Find a way to say "Yes, and…" or "You can try."', say: ['"You can try! Roll the big die."', '"Point to your sheet. What could help you do that?"', '"What does that look like? What\'s the risk?"'], nextLabel: 'If it would hurt the fun', next: 'Ask how the other heroes feel about it. Let the group decide.' },
      { id: 'choice', title: 'They face a hard choice', do: 'Don\'t give the answer, and don\'t show which one you like.', say: ['"What would your hero do? Why?"', '"How does the troll see it?"', '"What happens to everyone else if you do that?"'], nextLabel: 'Later', next: 'Let the choice matter. Kindness and greed should both change the story.' },
      moment('upset'),
      { id: 'hero', title: 'A hero went down', do: 'Make it a moment for the team, not the end.', say: ['"Your hero is hurt! Who can help?"', '"You\'re down, but not out. What do the others do?"', '"What does your hero say to the party?"'], nextLabel: 'For younger kids', next: 'Heroes don\'t die. They get knocked out, rescued, or captured, and that\'s a new story.' }],
    lookup: { title: 'Which die do I roll?', prompt: 'Tap a die.', words: true, items: [
      ['d20', 'For trying anything hard: climbing, sneaking, persuading, or attacking.', 'What number do you need?'],
      ['d4', 'Small damage, like a dagger. It\'s the pointy one.', 'What\'s the most you could roll?'],
      ['d6', 'Medium damage, like a shortsword. It\'s the usual kind of die.', 'What do you get with two of them?'],
      ['d8', 'Bigger damage, like a longsword.', 'Is an 8 as likely as a 1?'],
      ['d10', 'Heavy damage, like a big two-handed polearm. Two of them can make 1 to 100.', 'How would you make a number up to 100?'],
      ['d12', 'The biggest weapon damage, like a greataxe.', 'Would you rather roll one d12 or two d6?']] },
    wrap: { do: 'End on a win and a cliffhanger. Then have each player thank another hero for something.', say: ['"Your hero was so brave, and so were you."', '"You asked for help right when the party needed it."', '"You made room for other people in the story."'], ask: ['"What was your hero\'s best moment?"', '"Who helped you today?"', '"Would you make the same choice in real life? Why?"'], next: ['Draw your hero.', 'Let them name a place or a villain.', 'Let them run a short scene as the DM.'] },
  },
};

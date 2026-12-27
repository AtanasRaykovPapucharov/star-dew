export default {
  app: { title: 'Star-dew', tagline: 'A gamebook about Nada, Maura and the herbs of the ridge' },
  nav: { story: 'Story', map: 'Map', herbs: 'Herbarium', learn: 'Lessons', journal: 'Journal', main: 'Main menu', home: 'To the cover' },
  ui: { dark: 'Switch to night', light: 'Switch to day', lang: 'Превключи на български', textSmaller: 'Smaller text', textBigger: 'Larger text', close: 'Close', back: 'Back', next: 'Next', cancel: 'Cancel', strength: 'Strength', love: 'Love', seeds: 'Seeds', of: '{a} of {b}', skip: 'Skip to content' },
  home: {
    start: 'Begin the story', resume: 'Continue the story', restart: 'Start over',
    restartQ: 'Start from the beginning?', restartText: 'Herbs, lessons, skills and the road so far will be erased. This cannot be undone.', restartYes: 'Erase and start',
    intro: 'Nada is thirteen and speaks three languages with an accent. Maura is a herbalist who has laid three plates on the table for nine years, though she lives alone. A storm in March brings them together.',
    how: 'You read, choose and roll dice. Between chapters you study herbs, gather them on the map and help the people of the town.',
    care: 'All the herbs in the game are real, except one. Here you learn to recognise them, not to treat yourself. Before taking anything, ask an adult and a doctor.'
  },
  story: {
    chapter: 'Chapter {n}', nada: 'Told by Nada', maura: 'Told by Maura', open: 'Open the chapter', needs: 'Maura wants you ready first:', needLesson: 'Pass the lesson “{name}”', needHerbs: 'Gather more herbs: you have {have}, you need {want}',
    toLessons: 'To the lesson', toMap: 'To the map', done: 'End of chapter {n}', free: 'Before you go on you can study, gather herbs or open the workshop.',
    grow: 'You have seeds for a new gift. Choose it in the journal.',
    dice: 'Roll the dice', needRoll: 'at least {n} needed', packTitle: 'Choose {n} things for the rucksack', packGo: 'Buckle the rucksack', packed: '{a} of {b} chosen',
    theEnd: 'The end', endingName: 'Your ending: {name}', endings: 'The story has three endings. Found so far: {a} of 3.', again: 'Reread a chapter', toJournal: 'To the journal', reward: 'New herbarium page: {name}'
  },
  dice: { title: 'Test of {skill}', roll: 'Roll the dice', again: 'Roll again', cost: 'costs {n} strength', target: 'You need at least {n}', dice: 'dice', total: 'Total {n}', ok: 'You did it!', fail: 'Not this time.', sixes: 'Double six! You receive a seed.', ones: 'Double one. The dice have a mind of their own.', go: 'Continue', noStr: 'You have no strength for another roll.', maura: 'Maura’s experience', a: 'Dice show {a} and {b}' },
  quiz: { check: 'Question {a} of {b}', right: 'Exactly.', wrong: 'Not quite.', next: 'Next question', finish: 'Done', begin: 'Begin', trial: 'Trial', need: 'You need {a} right answers out of {b}.', hinted: 'Keen sight removed one wrong answer.' },
  map: {
    title: 'Luka’s map', titleEarly: 'Map of the valley', lead: 'Choose a place. Where something new is growing, you can go out for herbs.', alt: '{n} m', here: 'The story is here', locked: 'Unknown place', lockedText: 'Opens in chapter {n}.', forage: 'Go out for herbs', forageCost: 'costs 1 strength', forageFree: 'costs no strength',
    found: 'Found here: {a} of {b}', nothing: 'Nothing new for you here just now.', tired: 'You have no strength. Rest at the cabin.', rest: 'Rest by the stove', rested: 'Tea, a blanket and a goat at your feet. Strength returns.', restUsed: 'You have already rested in this chapter. The next one brings new strength.', notYet: 'Begin the story to open the map.'
  },
  forage: { title: 'Out for herbs', which: 'Which one are you looking for?', ok: 'You found it: {name}', wrong: 'That is {name}. Not this one.', poison: 'Stop! That is {name}. It is poisonous. The fright costs 2 strength, but now you know it.', spotted: 'And you walked past {name}, a poisonous one. You write it down.', how: 'How do you pick?', good: 'Clean work.', bad: 'The herb is yours, but Maura sighed.', close: 'Go home', again: 'Go out again', added: 'Added to the herbarium', open: 'See it in the herbarium' },
  herbs: {
    title: 'Herbarium', count: '{a} of {b} collected', tabHerbs: 'Herbs', tabPoison: 'Hands off', locked: 'Empty page', where: 'Look for it here: {place}', later: 'You will meet it after chapter {n}', lockedPoison: 'You do not know it yet',
    folk: 'Also called', look: 'How to know it', habitat: 'Where it grows', part: 'What is gathered', season: 'When', dry: 'Drying', use: 'What people use it for', prep: 'How it is prepared', safety: 'Take care', danger: 'Why it is dangerous', twin: 'Mistaken for', protected: 'Protected', src: 'Source', page: 'p. {n}', invented: 'Invented plant', foundIn: 'Found in chapter {n}',
    note: 'Uses are given as the books on folk medicine describe them. This is not medical advice.'
  },
  learn: {
    title: 'Maura’s lessons', tabLessons: 'Lessons', tabWorkshop: 'Workshop', passed: 'Passed', open: 'Open the lesson', review: 'Review', locked: 'Opens after chapter {n}', quiz: 'I am ready for the questions', need: 'Two right answers pass the lesson.', pass: 'Lesson passed!', passText: '+3 experience in {skill}, 1 seed and 2 strength.', already: 'You had passed it already. Repetition is the mother of herbalists.', failed: 'Read the cards once more and try again.', retry: 'Try again', all: 'All lessons', cards: 'Read, then answer three questions.'
  },
  work: { lead: 'Someone is waiting at the door. Listen, then choose a herb from your herbarium and a way to prepare it.', none: 'No one has knocked yet. The first people come after chapter 5.', herb: 'Choose a herb', noHerbs: 'Your herbarium is empty.', method: 'Choose a method', give: 'Hand it over', wrongHerb: 'Maura shakes her head: this herb is not for that.', wrongMethod: 'Maura stops you: not like that.', hint: 'Hint', done: 'Filled', reward: 'You receive preparation experience and a seed.', noneNeeded: 'none needed', waiting: 'Waiting', missing: 'Perhaps the herb you need is still growing somewhere on the map.' },
  journal: { title: 'Nada’s journal', progress: 'Road travelled', chapters: 'Chapters', lessons: 'Lessons', herbs: 'Herbs', orders: 'Orders', skills: 'Skills', level: 'level {n}', toNext: '{n} more experience to the next', max: 'highest level', perks: 'Gifts', perksLead: 'Each gift costs seeds. You have {n}.', buy: 'Unlock for {n}', bought: 'Unlocked', needLevel: 'needs level {n}', badges: 'Keepsakes', badgeLocked: 'Still to come.', road: 'The road so far', replay: 'Go back here', replayQ: 'Go back to chapter {n}?', replayText: 'Choices made after it will be forgotten. Herbs, lessons and skills stay.', replayYes: 'Take me back', love: 'Love between Nada and Maura', loveStages: ['Strangers', 'Neighbours over tea', 'Teacher and pupil', 'Friends', 'Family'], endings: 'Endings found', empty: 'The story has not begun yet.', now: 'You are here' },
  notFound: { title: 'This path leads nowhere', back: 'Back to the cover' }
}

export default {
  app: { title: 'Star-dew', tagline: 'A gamebook about Neda, Laura and the herbs of the ridge' },
  nav: { story: 'Story', map: 'Map', herbs: 'Herbarium', learn: 'Lessons', journal: 'Journal', main: 'Main menu', home: 'To the cover' },
  ui: { dark: 'Switch to night', light: 'Switch to day', lang: 'Превключи на български', textSmaller: 'Smaller text', textBigger: 'Larger text', close: 'Close', back: 'Back', cancel: 'Cancel', strength: 'Strength', love: 'Love', seeds: 'Seeds', of: '{a} of {b}', skip: 'Skip to content' },
  home: {
    start: 'Begin the story', resume: 'Continue the story', restart: 'Start over',
    restartQ: 'Start from the beginning?', restartText: 'Herbs, lessons, skills and the road so far will be erased. This cannot be undone.', restartYes: 'Erase and start',
    intro: 'Neda is thirteen and speaks three languages with an accent. Laura is a herbalist who has laid three plates on the table for nine years, though she lives alone. A storm in March brings them together.',
    how: 'You read, choose and roll dice. Between chapters you study herbs, gather them on the map and help the people of the town.',
    care: 'All the herbs in the game are real, except one. Here you learn to recognise them, not to treat yourself. Before taking anything, ask an adult and a doctor.'
  },
  story: {
    chapter: 'Chapter {n}', neda: 'Told by Neda', laura: 'Told by Laura', open: 'Open the chapter', needs: 'Laura wants you ready first:', needLesson: 'Pass the lesson “{name}”', needHerbs: 'Gather more herbs: you have {have}, you need {want}',
    done: 'End of chapter {n}', free: 'Before you go on you can study, gather herbs or open the workshop.',
    grow: 'You have seeds for a new gift. Choose it in the journal.',
    needRoll: 'at least {n} needed', packTitle: 'Choose {n} things for the rucksack', packGo: 'Buckle the rucksack', packed: '{a} of {b} chosen',
    theEnd: 'The end', endingName: 'Your ending: {name}', endings: 'The story has three endings. Found so far: {a} of 3.', toJournal: 'To the journal', reward: 'New herbarium page: {name}'
  },
  dice: { title: 'Test of {skill}', roll: 'Roll the dice', again: 'Roll again', cost: 'costs {n} strength', target: 'You need at least {n}', total: 'Total {n}', ok: 'You did it!', fail: 'Not this time.', sixes: 'Double six! You receive a seed.', ones: 'Double one. The dice have a mind of their own.', go: 'Continue', noStr: 'You have no strength for another roll.', laura: 'Laura’s experience', a: 'Dice show {a} and {b}' },
  quiz: { check: 'Question {a} of {b}', right: 'Exactly.', wrong: 'Not quite.', next: 'Next question', finish: 'Done', begin: 'Begin', need: 'You need {a} right answers out of {b}.', hinted: 'Keen sight removed one wrong answer.' },
  map: {
    title: 'Luka’s map', titleEarly: 'Map of the valley', lead: 'Choose a place. Where something new is growing, you can go out for herbs.', alt: '{n} m', here: 'The story is here', locked: 'Unknown place', lockedText: 'Opens in chapter {n}.', forage: 'Go out for herbs', forageCost: 'costs 1 strength', forageFree: 'costs no strength',
    found: 'Found here: {a} of {b}', nothing: 'Nothing new for you here just now.', tired: 'You have no strength. Rest at the cabin.', rest: 'Rest by the stove', rested: 'Tea, a blanket and a goat at your feet. Strength returns.', restUsed: 'You have already rested in this chapter. The next one brings new strength.', notYet: 'Begin the story to open the map.'
  },
  forage: { title: 'Out for herbs', which: 'Which one are you looking for?', ok: 'You found it: {name}', wrong: 'That is {name}. Not this one.', poison: 'Stop! That is {name}. It is poisonous. The fright costs 2 strength, but now you know it.', spotted: 'And you walked past {name}, a poisonous one. You write it down.', good: 'Clean work.', bad: 'The herb is yours, but Laura sighed.', close: 'Go home', again: 'Go out again', open: 'See it in the herbarium' },
  herbs: {
    title: 'Herbarium', count: '{a} of {b} collected', tabHerbs: 'Herbs', tabPoison: 'Hands off', locked: 'Empty page', where: 'Look for it here: {place}', later: 'You will meet it after chapter {n}', lockedPoison: 'You do not know it yet',
    folk: 'Also called', look: 'How to know it', habitat: 'Where it grows', part: 'What is gathered', season: 'When', dry: 'Drying', use: 'What people use it for', prep: 'How it is prepared', safety: 'Take care', danger: 'Why it is dangerous', twin: 'Mistaken for', protected: 'Protected', src: 'Source', page: 'p. {n}', invented: 'Invented plant',
    note: 'Uses are given as the books on folk medicine describe them. This is not medical advice.'
  },
  learn: {
    title: 'Laura’s lessons', tabLessons: 'Lessons', tabWorkshop: 'Workshop', tabPractice: 'Practice', passed: 'Passed', open: 'Open the lesson', review: 'Review', locked: 'Opens after chapter {n}', quiz: 'I am ready for the questions', need: 'Two right answers pass the lesson.', pass: 'Lesson passed!', passText: '+3 experience in {skill}, 1 seed and 2 strength.', already: 'You had passed it already. Repetition is the mother of herbalists.', failed: 'Read the cards once more and try again.', retry: 'Try again', all: 'All lessons'
  },
  work: { lead: 'Someone is waiting at the door. Listen, then choose a herb from your herbarium and a way to prepare it.', none: 'No one has knocked yet. The first people come after chapter 5.', herb: 'Choose a herb', noHerbs: 'Your herbarium is empty.', method: 'Choose a method', give: 'Hand it over', wrongHerb: 'Laura shakes her head: this herb is not for that.', wrongMethod: 'Laura stops you: not like that.', hint: 'Hint', done: 'Filled', reward: 'You receive preparation experience and a seed.', missing: 'Perhaps the herb you need is still growing somewhere on the map.' },
  practice: { lead: 'Eight questions about plants you have already met. The ones you know least come first.', few: 'Here you will practise the plants you have met. Come back when your herbarium holds at least three.', start: 'Begin', again: 'Eight more questions', good: 'Well done! You gain 1 strength.', more: 'Six right answers bring 1 strength. Look through the herbarium pages and try again.', known: 'You know {a} of {b} plants by heart' },
  journal: { title: 'Neda’s journal', notes: 'Letters and labels', notesLead: 'Every chapter leaves one page behind. Neda writes to her grandmother, Laura labels jars.', letter: 'Neda’s letter after chapter {n}', label: 'Laura’s label after chapter {n}', sign: 'Your Neda', progress: 'Road travelled', chapters: 'Chapters', lessons: 'Lessons', herbs: 'Herbs', orders: 'Orders', skills: 'Skills', level: 'level {n}', toNext: '{n} more experience to the next', max: 'highest level', perksLead: 'Each gift costs seeds. You have {n}.', buy: 'Unlock for {n}', bought: 'Unlocked', needLevel: 'needs level {n}', badges: 'Keepsakes', badgeLocked: 'Still to come.', road: 'The road so far', replay: 'Go back here', replayQ: 'Go back to chapter {n}?', replayText: 'Choices made after it will be forgotten. Herbs, lessons and skills stay.', replayYes: 'Take me back', love: 'Love between Neda and Laura', loveStages: ['Strangers', 'Neighbours over tea', 'Teacher and pupil', 'Friends', 'Family'], endings: 'Endings found', empty: 'The story has not begun yet.', now: 'You are here' },
  notFound: { title: 'This path leads nowhere', back: 'Back to the cover' }
}

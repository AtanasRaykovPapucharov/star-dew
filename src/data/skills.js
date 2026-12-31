const t = (bg, en) => ({ bg, en })

/** XP needed to reach level 0..5 */
export const LEVELS = [0, 2, 5, 9, 14, 20]
export const levelOf = (xp) => LEVELS.reduce((lv, need, i) => (xp >= need ? i : lv), 0)

export const SKILLS = [
  { id: 'observe', name: t('Наблюдателност', 'Observation'), about: t('Да видиш разликата между две зелени неща.', 'Seeing the difference between two green things.') },
  { id: 'gather', name: t('Бране', 'Gathering'), about: t('Да вземеш, без да ограбиш.', 'Taking without robbing.') },
  { id: 'prepare', name: t('Приготвяне', 'Preparation'), about: t('Вода, огън, масло и търпение.', 'Water, fire, oil and patience.') },
  { id: 'mountain', name: t('Планинарство', 'Mountain sense'), about: t('Да четеш облаци, сняг и камък.', 'Reading cloud, snow and stone.') },
  { id: 'heart', name: t('Сърцатост', 'Heart'), about: t('Да останеш, когато е трудно.', 'Staying when it is hard.') }
]

/** Perks cost seeds and need a skill level. `bonus` is added to dice rolls of that skill. */
export const PERKS = [
  { id: 'eye', skill: 'observe', level: 1, cost: 1, bonus: 1, name: t('Око на билкар', 'Herbalist’s eye'), about: t('+1 при всяко хвърляне за наблюдателност.', '+1 to every Observation roll.') },
  { id: 'lens', skill: 'observe', level: 3, cost: 2, name: t('Остър поглед', 'Keen sight'), about: t('При разпознаване един грешен отговор изчезва.', 'One wrong answer vanishes when identifying plants.') },
  { id: 'lighthand', skill: 'gather', level: 1, cost: 1, bonus: 1, name: t('Лека ръка', 'Light hand'), about: t('+1 при всяко хвърляне за бране.', '+1 to every Gathering roll.') },
  { id: 'basket', skill: 'gather', level: 3, cost: 2, name: t('Кошница с две дръжки', 'Two-handled basket'), about: t('Излизането за билки не струва сили.', 'Foraging trips cost no strength.') },
  { id: 'warmhands', skill: 'prepare', level: 1, cost: 1, bonus: 1, name: t('Топли ръце', 'Warm hands'), about: t('+1 при всяко хвърляне за приготвяне.', '+1 to every Preparation roll.') },
  { id: 'apron', skill: 'prepare', level: 3, cost: 2, name: t('Престилката на Лаура', 'Laura’s apron'), about: t('Всяка изпълнена поръчка носи допълнително семенце.', 'Every filled order brings one extra seed.') },
  { id: 'goatstep', skill: 'mountain', level: 1, cost: 1, bonus: 1, name: t('Козя стъпка', 'Goat step'), about: t('+1 при всяко хвърляне за планинарство.', '+1 to every Mountain roll.') },
  { id: 'secondwind', skill: 'mountain', level: 3, cost: 2, name: t('Втори дъх', 'Second wind'), about: t('Новото хвърляне струва 1 сила вместо 2.', 'A reroll costs 1 strength instead of 2.') },
  { id: 'steady', skill: 'heart', level: 1, cost: 1, bonus: 1, name: t('Тих глас', 'Quiet voice'), about: t('+1 при всяко хвърляне за сърцатост.', '+1 to every Heart roll.') },
  { id: 'hope', skill: 'heart', level: 3, cost: 2, name: t('Неделно дете', 'Sunday’s child'), about: t('Две единици вече не са провал.', 'Double ones are no longer a failure.') }
]
export const perkById = Object.fromEntries(PERKS.map((p) => [p.id, p]))

/** Laura has forty years on the mountain, so her chapters use fixed values. */
export const LAURA_SKILLS = { observe: 4, gather: 4, prepare: 5, mountain: 4, heart: 2 }

export const BADGES = [
  { id: 'rescued', name: t('Намерена в снега', 'Found in the snow'), about: t('Лаура и Неда се срещнаха.', 'Laura and Neda met.') },
  { id: 'firstherb', name: t('Първа билка', 'First herb'), about: t('Първа страница в хербария.', 'First page in the herbarium.') },
  { id: 'ten', name: t('Десет страници', 'Ten pages'), about: t('Десет билки в хербария.', 'Ten herbs in the herbarium.') },
  { id: 'all', name: t('Пълен хербарий', 'Full herbarium'), about: t('Всичките двайсет билки.', 'All twenty herbs.') },
  { id: 'scholar', name: t('Ученичка на билото', 'Pupil of the ridge'), about: t('Осем взети урока.', 'All eight lessons passed.') },
  { id: 'heart', name: t('Знае ги наизуст', 'By heart'), about: t('Всички растения, познати в упражненията.', 'Every plant recognised in practice.') },
  { id: 'healer', name: t('Тенджерата ври', 'The pot is on'), about: t('Пет изпълнени поръчки.', 'Five orders filled.') },
  { id: 'wise', name: t('Знае кога да спре', 'Knows when to stop'), about: t('Прати Уели на лекар вместо чай.', 'Sent Ueli to a doctor instead of brewing tea.') },
  { id: 'stillkar', name: t('Отвъд картата', 'Beyond the map'), about: t('Стигна до Щилкар.', 'Reached Stillkar.') },
  { id: 'left', name: t('Остави я да цъфти', 'Let it bloom'), about: t('Не откъсна звездната роса.', 'Did not pick the star-dew.') },
  { id: 'saver', name: t('Две по две', 'Two by two'), about: t('Разпозна чемериката навреме.', 'Recognised the hellebore in time.') },
  { id: 'sixes', name: t('Две шестици', 'Double six'), about: t('Зарът те обича.', 'The dice love you.') },
  { id: 'end', name: t('Тримата на масата', 'Three at the table'), about: t('Историята стигна до своя край.', 'The story reached its end.') }
]

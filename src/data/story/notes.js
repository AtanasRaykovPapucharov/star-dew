const t = (bg, en) => ({ bg, en })

/**
 * One page left behind by every chapter: Neda writes to her grandmother, Laura labels a jar.
 * They mention only what happens whichever way the reader chose, and give nothing away in advance.
 */
export const NOTES = [
  { n: 1, title: t('Мила бабо,', 'Dear Baba,'), p: t(
    ['това го пиша наум, защото пръстите ми са в ръкавите. Намерих я, твоята аглика. Жълта е точно колкото си я нарисувала. Само снега не си нарисувала.', 'Свирката на татко залепва за устните. Дано някой горе има уши.'],
    ['I am writing this one in my head, because my fingers are up my sleeves. I found it, your cowslip. It is exactly as yellow as you drew it. You only left out the snow.', 'Dad’s whistle sticks to your lips. I hope somebody up there has ears.']) },
  { n: 2, title: t('Невен, маслен извлек', 'Marigold, steeped in oil'), p: t(
    ['Бран през юли, в края на градината.', 'Отворен тази вечер. За една длан, детски размер.'],
    ['Picked in July, at the end of the garden.', 'Opened this evening. For one palm, child’s size.']) },
  { n: 3, title: t('Мила бабо,', 'Dear Baba,'), p: t(
    ['спах под градина, обърната наопаки. Има една жена, която нарича козата си Госпожа Професор и слага три чинии, а яде от едната. За третата не съм я питала.', 'Мама още кашля. Татко се сърди на глас, значи му минава.'],
    ['I slept under an upside-down garden. There is a woman who calls her goat Madam Professor and lays three plates but eats from one. I have not asked her about the third.', 'Mum is still coughing. Dad is cross out loud, which means it is passing.']) },
  { n: 4, title: t('Мащерка, стръкове', 'Thyme, tops'), p: t(
    ['Сушена миналото лято. Стига за една зима на сам човек.', 'Тази година да се набере двойно.'],
    ['Dried last summer. Enough for one person for one winter.', 'This year: pick twice as much.']) },
  { n: 5, title: t('Мила бабо,', 'Dear Baba,'), p: t(
    ['днес казах „иглика“ на три езика и никой не се засмя. Козата изяде дръжката на кошницата. Флориан Цурбухен се крие зад камъни, за да учи растения.', 'Лаура пита как си. Казах, че си добре. Пиша ти го, за да знаеш какво да отговориш, ако някой те попита.'],
    ['today I said “cowslip” in three languages and nobody laughed. The goat ate the handle of the basket. Florian Zurbuchen hides behind rocks to study plants.', 'Laura asks how you are. I said you are well. I am telling you so that you know what to answer, if anyone asks.']) },
  { n: 6, title: t('Карта на Лука', 'Luka’s map'), p: t(
    ['Намерена зад рамка за сушене.', 'Да се пази на сухо. Да не се плаче върху мастилото.'],
    ['Found behind a drying frame.', 'Keep dry. No crying on the ink.']) },
  { n: 7, title: t('Мила бабо,', 'Dear Baba,'), p: t(
    ['тук горе арниката расте, без никой да я е карал. Не я набрах. Нарисувах я на съседната страница до твоята мащерка, да си правят компания.', 'Видях и лудо биле. Лъскаво е като око. Не го пипнах. Небето отзад има цвета на коляното ми, когато паднах от сливата.'],
    ['up here arnica grows without anyone telling it to. I did not pick it. I drew it on the page next to your thyme, so they can keep each other company.', 'I saw deadly nightshade too. It shines like an eye. I did not touch it. The sky behind us is the colour of my knee that time I fell out of the plum tree.']) },
  { n: 8, title: t('Арника, компрес', 'Arnica, compress'), p: t(
    ['Сложен от ученичката, сред лед, почти на тъмно.', 'Държа цяла нощ. Ученичката – също.'],
    ['Applied by the pupil, among ice, almost in the dark.', 'It held all night. So did the pupil.']) },
  { n: 9, title: t('Мила бабо,', 'Dear Baba,'), p: t(
    ['днес го казах на глас. Небето не падна. Дори се повдигна малко.', 'Лаура поиска да ѝ разкажа за теб и аз ѝ разказах: за козите, за киселото мляко и как никога не си обичала да пишеш. Сега знам защо ти пиша всяка неделя. Не за да ми отговориш. За да си имам теб в неделя.'],
    ['today I said it aloud. The sky did not fall. It even rose a little.', 'Laura asked me to tell her about you, so I did: the goats, the yoghurt, and how you never liked writing. Now I know why I write to you every Sunday. Not so that you will answer. So that on Sundays I have you.']) },
  { n: 10, title: t('Кутия от бисквити', 'Biscuit tin'), p: t(
    ['Съдържание: едно писмо. Една изненада, закъсняла с девет години.', 'Срок на годност: още не е изтекъл.'],
    ['Contents: one letter. One surprise, nine years late.', 'Best before: not yet past.']) },
  { n: 11, title: t('Мила бабо,', 'Dear Baba,'), p: t(
    ['ти ме учи да броя до сто по листата на ясена. Днес броих до едно и това стигна.', 'Флориан отлетя с хеликоптер и аз му завиждам, но съвсем малко. Казаха, че ще се оправи. Исках да ти се обадя. После ми стана спокойно, защото броенето си е от теб.'],
    ['you taught me to count to a hundred on the leaves of the ash tree. Today I counted to one, and that was enough.', 'Florian flew off in a helicopter and I envy him, but only a little. They say he will get well. I wanted to ring you. Then I felt calm, because the counting is yours.']) },
  { n: 12, title: t('Липов цвят', 'Linden flowers'), p: t(
    ['Голям буркан, на най-ниската полица, да стигат и децата.', 'Надписан на три езика. Правописът е на Флориан.'],
    ['Big jar, lowest shelf, where children can reach it.', 'Labelled in three languages. The spelling is Florian’s.']) },
  { n: 13, title: t('Мила бабо,', 'Dear Baba,'), p: t(
    ['взех изпита. От кой път – няма да ти кажа. Имам престилка с джоб, а Лаура гледа през лупата, все едно някой ѝ маха оттам.', 'Твоята тетрадка свърши. Купих си нова, пак зелена. На първата страница нарисувах теб. Дали си приличаш, решаваш ти.', 'До неделя.'],
    ['I passed the exam. After how many tries, I am not telling. I have an apron with a pocket, and Laura looks through the lens as if somebody were waving at her from inside.', 'Your notebook is full. I bought a new one, green again. On the first page I drew you. Whether it looks like you is for you to say.', 'Until Sunday.']) },
  { n: 14, title: t('Първи сняг', 'First snow'), p: t(
    ['Не се бере, не се суши, не се вари.', 'Гледа се от прозореца. По възможност с някого.'],
    ['Not to be picked, dried or boiled.', 'To be looked at from the window. With someone, if possible.']) }
]
export const noteOf = Object.fromEntries(NOTES.map((n) => [n.n, n]))

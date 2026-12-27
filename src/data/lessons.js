const t = (bg, en) => ({ bg, en })

/**
 * Eight lessons. `after` = chapter that must be finished before the lesson opens.
 * Quiz: `a` is the index of the right answer. An option may be a text or `{ herb: id }` (picture).
 */
export const LESSONS = [
  {
    id: 'rules', after: 3, skill: 'gather',
    title: t('Правилата на Маура', 'Maura’s rules'),
    lead: t('Преди първата билка идват правилата. Изписани са с тебешир над вратата, с детски почерк.', 'Before the first herb come the rules. They are chalked above the door in a child’s hand.'),
    cards: [
      { h: t('Познавай, преди да посегнеш', 'Know it before you reach'), p: t('Береш само растение, което разпознаваш по поне три белега: листа, стъбло, цвят или мирис. Ако се колебаеш, значи не го познаваш.', 'Pick only a plant you can name by at least three marks: leaves, stem, flower or scent. If you hesitate, you do not know it.') },
      { h: t('Оставяй повече, отколкото вземаш', 'Leave more than you take'), p: t('Здравите, добре развити растения остават, за да се размножат. От едно и също място не се бере всяка година.', 'Healthy, well-grown plants stay so they can multiply. The same spot is not picked every year.') },
      { h: t('Режи, не скубй', 'Cut, do not pull'), p: t('Стръкът се отрязва на 20–30 см от върха. Коренът остава в земята.', 'Cut the stem 20–30 cm from the tip. The root stays in the ground.') },
      { h: t('Сухо и слънчево', 'Dry and sunny'), p: t('Бере се в сухо време, след като росата се вдигне. Никога в дъжд или веднага след него.', 'Gather in dry weather, once the dew has lifted. Never in rain or right after it.') },
      { h: t('Една билка на излизане', 'One herb per outing'), p: t('Така нищо не се смесва в кошницата. Отровните не се пипат, а ръцете се мият винаги.', 'That way nothing gets mixed in the basket. Poisonous plants are left alone, and hands are always washed.') }
    ],
    quiz: [
      { q: t('Кога се берат билките?', 'When are herbs gathered?'), o: [t('Рано, докато са мокри от роса', 'Early, while wet with dew'), t('В сухо време, след вдигане на росата', 'In dry weather, once the dew has lifted'), t('Веднага след дъжд', 'Right after rain')], a: 1, why: t('Влажната билка се запарва и почернява.', 'A damp herb overheats and turns black.') },
      { q: t('Намираш малка полянка с дванайсет иглики. Какво правиш?', 'You find a small patch of twelve cowslips. What do you do?'), o: [t('Вземам всички – може да не се върна', 'Take them all, I may not come back'), t('Вземам няколко, а силните оставям', 'Take a few and leave the strong ones'), t('Изскубвам ги с корените', 'Pull them up by the roots')], a: 1, why: t('Силните растения дават семена за следващата година.', 'The strong plants make next year’s seed.') },
      { q: t('Колко различни билки събираш наведнъж?', 'How many kinds of herb do you gather on one outing?'), o: [t('Една', 'One'), t('Три', 'Three'), t('Колкото се поберат', 'As many as fit')], a: 0, why: t('Една билка в кошницата – никаква грешка в чашата.', 'One herb in the basket means no mistake in the cup.') }
    ]
  },
  {
    id: 'parts', after: 3, skill: 'observe',
    title: t('Да четеш листата', 'Reading the leaves'),
    lead: t('Цветът идва и си отива. Листата говорят през цялото лято.', 'Flowers come and go. Leaves speak all summer long.'),
    cards: [
      { h: t('Последователни', 'Alternate'), p: t('На всеки възел има по един лист: веднъж отляво, веднъж отдясно. Така растат чемериката и невенът.', 'One leaf at each node: now left, now right. Hellebore and marigold grow like this.'), pic: 'hellebore' },
      { h: t('Срещуположни', 'Opposite'), p: t('Листата са две по две, едно срещу друго. Така растат тинтявата, маточината и копривата.', 'Leaves stand two by two, facing each other. Gentian, lemon balm and nettle grow like this.'), pic: 'gentian' },
      { h: t('Прешленести', 'Whorled'), p: t('Три или повече на един възел, като спици на колело. Погледни иглите на хвойната.', 'Three or more at one node, like the spokes of a wheel. Look at juniper needles.'), pic: 'juniper' },
      { h: t('Приосновни', 'Basal'), p: t('Всички излизат от основата и лягат в розетка. Така са живовлякът, игликата и глухарчето.', 'All rise from the base and lie in a rosette: plantain, cowslip and dandelion.'), pic: 'plantain' },
      { h: t('Прости и сложни', 'Simple and compound'), p: t('Простият лист има една петура. Сложният е от няколко листчета на обща дръжка, както при бъза и шипката.', 'A simple leaf has one blade. A compound leaf has several leaflets on one stalk, as in elder and dog rose.'), pic: 'elder' }
    ],
    quiz: [
      { q: t('Кое растение има срещуположни листа?', 'Which plant has opposite leaves?'), o: [{ herb: 'gentian' }, { herb: 'hellebore' }, { herb: 'dandelion' }], a: 0, why: t('Тинтявата носи листата си на двойки.', 'Gentian carries its leaves in pairs.') },
      { q: t('Как се нарича розетката от листа до земята?', 'What do we call leaves in a rosette on the ground?'), o: [t('Прешленести', 'Whorled'), t('Приосновни', 'Basal'), t('Последователни', 'Alternate')], a: 1, why: t('Приосновни – защото излизат от основата.', 'Basal, because they rise from the base.') },
      { q: t('По какво познаваш мащерка в тъмното?', 'How would you know thyme in the dark?'), o: [t('По миризмата', 'By its scent'), t('По бодлите', 'By its thorns'), t('По млечния сок', 'By its milky sap')], a: 0, why: t('Власинките по листата ѝ пазят ароматно масло.', 'The hairs on its leaves hold fragrant oil.') }
    ]
  },
  {
    id: 'season', after: 4, skill: 'gather',
    title: t('Часовникът на билките', 'The herb clock'),
    lead: t('Всяка част от растението си има час, в който е най-силна.', 'Each part of a plant has its strongest hour.'),
    cards: [
      { h: t('Пъпки', 'Buds'), p: t('Рано напролет, когато набъбнат, но още не са се разпукали.', 'Early spring, when they swell but have not yet burst.') },
      { h: t('Цветове', 'Flowers'), p: t('Лайката – с разперени бели езичета. Липата и жълтият кантарион – напълно разтворени. Бъзът – малко преди това. Слагат се рехаво в кошница, без да се тъпчат.', 'Chamomile once its white rays spread. Linden and St John’s wort fully open. Elder just before that. Lay them loosely in the basket, never pressed.') },
      { h: t('Листа', 'Leaves'), p: t('Обикновено докато растението цъфти. Маточината е изключение: тя се бере преди цъфтежа.', 'Usually while the plant is flowering. Lemon balm is the exception: pick it before it flowers.') },
      { h: t('Корени', 'Roots'), p: t('Наесен, след като семената паднат. Тогава силата се е прибрала под земята.', 'In autumn, once the seeds have dropped. By then the strength has gone underground.') },
      { h: t('Плодове', 'Fruits'), p: t('Узрели, но не презрели. Сочните се берат сутрин рано или привечер, на хладно.', 'Ripe but not overripe. Soft ones are picked early or at dusk, when it is cool.') }
    ],
    quiz: [
      { q: t('Кога се вадят корените?', 'When are roots lifted?'), o: [t('През юни', 'In June'), t('Наесен, след падането на семената', 'In autumn, after the seeds drop'), t('По всяко време', 'Any time')], a: 1, why: t('Наесен растението складира силата си долу.', 'In autumn the plant stores its strength below ground.') },
      { q: t('Коя билка се бере ПРЕДИ да цъфне?', 'Which herb is picked BEFORE it flowers?'), o: [{ herb: 'yarrow' }, { herb: 'lemonbalm' }, { herb: 'stjohn' }], a: 1, why: t('Листата на маточината са най-ароматни преди цъфтежа.', 'Lemon balm leaves are most fragrant before flowering.') },
      { q: t('Как слагаш цветовете в кошницата?', 'How do flowers go into the basket?'), o: [t('Рехаво, без да ги натискам', 'Loosely, without pressing'), t('Плътно, за да се поберат', 'Tightly, so more fit'), t('В найлонов плик', 'In a plastic bag')], a: 0, why: t('Смачканите цветове почерняват при сушене.', 'Crushed flowers turn black when dried.') }
    ]
  },
  {
    id: 'drying', after: 5, skill: 'prepare',
    title: t('Таванът, който ухае', 'The fragrant loft'),
    lead: t('Набраното още е живо. Остане ли накуп, ще се развали до вечерта.', 'What you picked is still alive. Left in a heap, it will spoil by evening.'),
    cards: [
      { h: t('Първо прочисти', 'Clean first'), p: t('Махаш пожълтялото, наяденото и чуждите тревички, докато билката е прясна. После е късно.', 'Take out yellowed or nibbled bits and stray grass while the herb is fresh. Later is too late.') },
      { h: t('До пет-шест часа', 'Within five or six hours'), p: t('Толкова време имаш, преди сушенето да започне. Иначе билката се запарва.', 'That is how long you have before drying must start. After that the herb overheats.') },
      { h: t('Сянка и въздух', 'Shade and air'), p: t('Тънък пласт върху рамка или китки на канап. Прякото слънце избелва листата и цветовете.', 'A thin layer on a frame or bunches on a string. Direct sun bleaches leaves and flowers.') },
      { h: t('Кога е готово', 'When it is ready'), p: t('Стъблото се чупи с пукот, вместо да се огъва. Листът се рони между пръстите.', 'The stem snaps instead of bending. The leaf crumbles between your fingers.') },
      { h: t('Къде се пази', 'Where it is kept'), p: t('На сухо, тъмно и хладно, с етикет: име и дата. Листата и цветовете държат по-кратко от корените.', 'Somewhere dry, dark and cool, with a label: name and date. Leaves and flowers last less than roots.') }
    ],
    quiz: [
      { q: t('Къде сушиш цвят от невен?', 'Where do you dry marigold flowers?'), o: [t('На силно слънце', 'In strong sun'), t('На сянка, където духа', 'In shade, where air moves'), t('В затворен буркан', 'In a closed jar')], a: 1, why: t('На слънце цветът избледнява, а в буркан мухлясва.', 'Sun fades the colour and a jar brings mould.') },
      { q: t('Как познаваш, че стръкът е изсъхнал?', 'How do you know a stem is dry?'), o: [t('Чупи се', 'It snaps'), t('Огъва се', 'It bends'), t('Мирише на сено', 'It smells of hay')], a: 0, why: t('Ако се огъва, вътре още има вода.', 'If it bends there is still water inside.') },
      { q: t('Какво задължително пише на буркана?', 'What must a jar say?'), o: [t('Името и датата', 'Name and date'), t('Цената', 'The price'), t('Нищо, познава се по цвета', 'Nothing, the colour tells')], a: 0, why: t('Сухите билки си приличат. И всяка има срок.', 'Dried herbs look alike, and each one has its term.') }
    ]
  },
  {
    id: 'brew', after: 5, skill: 'prepare',
    title: t('Вода, огън и търпение', 'Water, fire and patience'),
    lead: t('Една билка може да бъде чай, отвара или масло. Начинът решава.', 'The same herb can be tea, decoction or oil. The method decides.'),
    cards: [
      { h: t('Запарка', 'Infusion'), p: t('За цветове и листа. Заливаш с вряща вода, похлупваш и чакаш около 15 минути. Похлупакът пази летливите масла.', 'For flowers and leaves. Pour boiling water, cover and wait about 15 minutes. The lid keeps the volatile oils in.') },
      { h: t('Отвара', 'Decoction'), p: t('За корени, кори и твърди плодове. Те отдават силата си само ако поврат.', 'For roots, barks and hard fruits. They give up their strength only when simmered.') },
      { h: t('Студен извлек', 'Cold extract'), p: t('Билката стои 4–12 часа в преварена и изстудена вода, под капак.', 'The herb stands 4–12 hours in boiled, cooled water, covered.') },
      { h: t('Маслен извлек', 'Infused oil'), p: t('Цвят в зехтин, едно към десет. За кожата, не за чашата.', 'Flowers in olive oil, one to ten. For the skin, not for the cup.') },
      { h: t('Съдът', 'The pot'), p: t('Порцелан, стъкло, глина или здрав емайл. Никога алуминий! Прави се прясно всеки ден; в хладилник трае най-много три.', 'Porcelain, glass, clay or sound enamel. Never aluminium! Make it fresh daily; in the fridge it lasts three days at most.') }
    ],
    quiz: [
      { q: t('Как се приготвят цветове от лайка?', 'How do you prepare chamomile flowers?'), o: [t('Варят се един час', 'Boil for an hour'), t('Запарка под похлупак', 'Infusion under a lid'), t('Пържат се в масло', 'Fry in butter')], a: 1, why: t('Варенето прогонва ароматното масло.', 'Boiling drives off the fragrant oil.') },
      { q: t('А счукани шипки?', 'And crushed rosehips?'), o: [t('Отвара – кратко варене и прецеждане', 'Decoction: simmer, then strain'), t('Само се мирисват', 'Just smell them'), t('Маслен извлек', 'Infused oil')], a: 0, why: t('Твърдият плод иска огън.', 'A hard fruit needs fire.') },
      { q: t('Кой съд НЕ става?', 'Which pot is NOT suitable?'), o: [t('Глинен', 'Clay'), t('Алуминиев', 'Aluminium'), t('Стъклен', 'Glass')], a: 1, why: t('Алуминият реагира с веществата в билката.', 'Aluminium reacts with substances in the herb.') }
    ]
  },
  {
    id: 'twins', after: 6, skill: 'observe',
    title: t('Опасни двойници', 'Dangerous doubles'),
    lead: t('Планината не слага етикети. Това е урокът, който Маура повтаря най-често.', 'The mountain does not write labels. This is the lesson Maura repeats most.'),
    cards: [
      { h: t('Тинтява и чемерика', 'Gentian and hellebore'), p: t('Растат една до друга. Тинтява: листата две по две, голи. Чемерика: едно по едно, надиплени, мъхести отдолу. Бройката спасява живот.', 'They grow side by side. Gentian: leaves in pairs, smooth. Hellebore: one by one, pleated, downy beneath. Counting saves lives.'), pic: 'gentian', pic2: 'hellebore' },
      { h: t('Боровинка и лудо биле', 'Bilberry and belladonna'), p: t('Боровинката е ниско храстче със синкав плод. Лудото биле е високо растение, а черната му лъскава ягода седи върху зелена звезда.', 'Bilberry is a low bush with bluish fruit. Belladonna is a tall plant and its glossy black berry sits on a green star.'), pic: 'bilberry', pic2: 'belladonna' },
      { h: t('Мразовецът', 'Autumn crocus'), p: t('Цъфти наесен без листа, а напролет вади само листа. Тогава го бъркат с див чесън. Чесънът мирише на чесън, мразовецът – не.', 'It flowers in autumn without leaves and in spring shows only leaves. That is when people take it for wild garlic. Garlic smells of garlic; crocus does not.'), pic: 'autumncrocus' },
      { h: t('Лекарство и отрова', 'Medicine and poison'), p: t('От вълнестия напръстник правят лекарство за сърце. Разликата между лек и отрова там е колкото прашинка. Затова го правят в завод, а го предписва лекар.', 'Woolly foxglove gives a heart medicine. There the gap between cure and poison is a speck of dust. So it is made in a factory and prescribed by a doctor.'), pic: 'foxglove' }
    ],
    quiz: [
      { q: t('Коя е чемериката?', 'Which one is the hellebore?'), o: [{ herb: 'gentian' }, { herb: 'hellebore' }], a: 1, why: t('Листата ѝ вървят едно по едно.', 'Its leaves come one by one.') },
      { q: t('Коя ягода никога не слагаш в устата?', 'Which berry never goes in your mouth?'), o: [{ herb: 'bilberry' }, { herb: 'belladonna' }], a: 1, why: t('Черна, лъскава, сама върху зелена звезда – лудо биле.', 'Black, glossy, alone on a green star: belladonna.') },
      { q: t('Някой е ял непознато растение и му е добре. Какво правиш?', 'Someone ate an unknown plant and feels fine. What do you do?'), o: [t('Чакам да видя', 'Wait and see'), t('Давам му мляко', 'Give milk'), t('Звъня веднага и пазя остатък от растението', 'Call at once and keep a piece of the plant')], a: 2, why: t('Някои отрови действат след часове. Остатъкът помага на лекарите.', 'Some poisons act hours later. The leftover helps the doctors.') }
    ]
  },
  {
    id: 'firstaid', after: 6, skill: 'mountain',
    title: t('Планината и първата помощ', 'Mountain and first aid'),
    lead: t('Билките са за малките болежки. За големите има телефон.', 'Herbs are for small hurts. For big ones there is the telephone.'),
    cards: [
      { h: t('Номерата', 'The numbers'), p: t('112 – навсякъде в Европа. В Швейцария: 144 за линейка, 1414 за спасителен хеликоптер, 145 при отравяне.', '112 anywhere in Europe. In Switzerland: 144 ambulance, 1414 rescue helicopter, 145 poisoning.') },
      { h: t('Навехнато', 'Sprain'), p: t('Спри. Студено през кърпа, превръзка, кракът нависоко. Ако не можеш да стъпиш – лекар.', 'Stop. Cold through a cloth, a bandage, leg up. If you cannot put weight on it: a doctor.') },
      { h: t('Премръзване', 'Chilled through'), p: t('Сухи дрехи, завивка, топло сладко питие на глътки. Не се разтрива със сняг.', 'Dry clothes, a blanket, a warm sweet drink in sips. Never rub with snow.') },
      { h: t('Мъгла и буря', 'Fog and storm'), p: t('Не бързай надолу. Скрий се от вятъра, стой на едно място и давай знак: шест пъти в минута, после минута тишина.', 'Do not rush down. Shelter from the wind, stay put and signal: six times a minute, then a minute of silence.') },
      { h: t('Отравяне', 'Poisoning'), p: t('Не предизвиквай повръщане и не давай мляко. Обади се, кажи какво, колко и кога. Запази растението.', 'Do not make them vomit and do not give milk. Call and say what, how much and when. Keep the plant.') }
    ],
    quiz: [
      { q: t('Какъв е сигналът за помощ в планината?', 'What is the mountain distress signal?'), o: [t('Шест знака в минута, после минута пауза', 'Six signals a minute, then a minute’s pause'), t('Едно дълго викане', 'One long shout'), t('Три знака на час', 'Three signals an hour')], a: 0, why: t('Шест в минута значи „нужна ми е помощ“. Отговарят с три.', 'Six a minute means “I need help”. The answer is three.') },
      { q: t('Мога ли да сложа арника върху разранено коляно?', 'Can arnica go on a scraped knee?'), o: [t('Да, щипе, но помага', 'Yes, it stings but helps'), t('Не, само върху здрава кожа', 'No, only on unbroken skin'), t('Да, ако е прясна', 'Yes, if fresh')], a: 1, why: t('Арниката е за натъртено без рана.', 'Arnica is for bruises without a wound.') },
      { q: t('Кой номер е еднакъв в цяла Европа?', 'Which number works all over Europe?'), o: [t('145', '145'), t('112', '112'), t('1414', '1414')], a: 1, why: t('112 работи и в България, и в Сърбия, и в Швейцария.', '112 works in Bulgaria, Serbia and Switzerland alike.') }
    ]
  },
  {
    id: 'heart', after: 10, skill: 'heart',
    title: t('Билкар с чисто сърце', 'An honest herbalist'),
    lead: t('Последният урок няма рецепта.', 'The last lesson has no recipe.'),
    cards: [
      { h: t('Старите билери', 'The old herbalists'), p: t('На Балканите билките лекували още траките. По-късно знаещите се наричали билери, а рецептите си пазели в ръкописни лекарственици.', 'On the Balkans the Thracians already healed with herbs. Later the wise ones were called bileri and kept their recipes in handwritten books.') },
      { h: t('Знанието пътува', 'Knowledge travels'), p: t('Тетрадката на баба Ружа и чекмеджетата на Маура говорят за едни и същи цветя на два езика.', 'Baba Ruža’s notebook and Maura’s drawers speak of the same flowers in two languages.') },
      { h: t('„Не знам“', '“I don’t know”'), p: t('Най-важните думи на билкаря. Който не може да ги каже, е опасен.', 'The herbalist’s most important words. Whoever cannot say them is dangerous.') },
      { h: t('До лекаря, не вместо него', 'Beside the doctor, not instead'), p: t('Билкарят пита какви лекарства пие човекът. Билка и хапче могат да си пречат.', 'A herbalist asks what medicines a person takes. A herb and a pill can work against each other.') },
      { h: t('Слушай', 'Listen'), p: t('Понякога човек идва за чай, а му трябва някой, който да го попита как е.', 'Sometimes a person comes for tea but needs someone to ask how they are.') }
    ],
    quiz: [
      { q: t('Възрастен мъж пие хапчета за сърце и иска жълт кантарион. Ти:', 'An old man takes heart pills and wants St John’s wort. You:'), o: [t('Му давам малко', 'Give him a little'), t('Казвам му първо да пита лекаря си', 'Tell him to ask his doctor first'), t('Му казвам да спре хапчетата', 'Tell him to stop the pills')], a: 1, why: t('Кантарионът отслабва много лекарства.', 'St John’s wort weakens many medicines.') },
      { q: t('Не си сигурна кое е растението. Какво казваш?', 'You are not sure which plant it is. What do you say?'), o: [t('„Не знам.“', '“I don’t know.”'), t('„Сигурно е добро.“', '“It is probably fine.”'), t('„Опитай и ще видим.“', '“Try it and we’ll see.”')], a: 0, why: t('Две думи, които са спасили повече хора от всяка билка.', 'Words that have saved more people than any herb.') },
      { q: t('Как са се наричали старите лечители с билки?', 'What were the old herb healers called?'), o: [t('Билери', 'Bileri'), t('Калайджии', 'Tinsmiths'), t('Кираджии', 'Carters')], a: 0, why: t('От старата дума за биле.', 'From the old Slavic word for herb.') }
    ]
  }
]

export const METHODS = [
  { id: 'infusion', icon: 'cup', name: t('Запарка под похлупак', 'Infusion under a lid') },
  { id: 'decoction', icon: 'pot', name: t('Отвара на тих огън', 'Decoction on a low flame') },
  { id: 'oil', icon: 'jar', name: t('Маслен извлек за кожата', 'Infused oil for the skin') },
  { id: 'compress', icon: 'cloth', name: t('Компрес върху здрава кожа', 'Compress on unbroken skin') },
  { id: 'doctor', icon: 'phone', name: t('Без билка – звъним на лекар', 'No herb: call a doctor') }
]

/** Orders that arrive at the workshop. `herbs` lists every acceptable answer. */
export const ORDERS = [
  { id: 'milena', after: 5, who: t('Милена, майката на Нада', 'Milena, Nada’s mother'), ask: t('„Кашлям още от март, главно вечер. Д-р Бюлер ме преслуша и каза, че дробовете са чисти. Има ли нещо, което да смекчи гърдите?“', '“I have been coughing since March, mostly in the evening. Dr Bühler listened to my chest and says the lungs are clear. Is there something to ease my chest?”'), herbs: ['thyme', 'primrose', 'plantain'], method: 'infusion', ok: t('Кухнята мирише на поляна. Милена изпива чашата до дъно и за пръв път от седмици спи до сутринта.', 'The kitchen smells of meadow. Milena drinks the cup to the last drop and, for the first time in weeks, sleeps till morning.'), hint: t('Търси билка „за гърдите“. Цветовете и стръковете се запарват, не се варят.', 'Look for a herb “of the chest”. Flowers and tops are infused, not boiled.') },
  { id: 'baker', after: 5, who: t('Урс, хлебарят', 'Urs the baker'), ask: t('„Ръцете ми са напукани от брашното като стара стена. Щипят, но рана няма.“', '“The flour has cracked my hands like an old wall. They sting, but there is no wound.”'), herbs: ['calendula'], method: 'oil', ok: t('След седмица Урс ти носи хлебче във формата на невен.', 'A week later Urs brings you a roll shaped like a marigold.'), hint: t('Оранжев цвят и зехтин, едно към десет.', 'An orange flower and olive oil, one to ten.') },
  { id: 'teacher', after: 6, who: t('Госпожа Аебли, учителката', 'Ms Aebli the teacher'), ask: t('„Проверявам контролни до полунощ и после лежа с отворени очи. Не пия никакви лекарства.“', '“I mark tests till midnight and then lie there with my eyes open. I take no medicines.”'), herbs: ['lemonbalm', 'valerian', 'primrose'], method: 'infusion', ok: t('На следващия ден госпожа Аебли забравя да даде домашно. Класът ти е вечно благодарен.', 'Next day Ms Aebli forgets to set homework. Your class is eternally grateful.'), hint: t('Коя билка мирише на лимон и успокоява?', 'Which herb smells of lemon and calms?') },
  { id: 'dragan', after: 7, who: t('Драган, бащата на Нада', 'Dragan, Nada’s father'), ask: t('„Една греда ме перна по рамото. Синьо е, ама кожата си е цяла и ръката се движи.“', '“A beam caught my shoulder. It is blue, but the skin is whole and the arm moves.”'), herbs: ['arnica'], method: 'compress', ok: t('„Мирише на планина“, казва татко. От него това е комплимент.', '“Smells like a mountain,” says Dad. From him that is a compliment.'), hint: t('Жълта планинска кошничка, само отвън.', 'A yellow mountain daisy, outside only.') },
  { id: 'ueli', after: 7, who: t('Старият Уели', 'Old Ueli'), ask: t('„Стяга ме в гърдите, и лявата ръка ми изтръпна. Дай ми нещо горчиво и ще мине.“', '“My chest is tight and my left arm has gone numb. Give me something bitter and it will pass.”'), herbs: null, method: 'doctor', ok: t('Линейката идва за дванайсет минути. Лекарят казва, че чай е щял да му струва живота. Уели още те поздравява с шапка.', 'The ambulance arrives in twelve minutes. The doctor says a tea would have cost him his life. Ueli still tips his hat to you.'), hint: t('Болка в гърдите и изтръпнала ръка не са за билка.', 'Chest pain and a numb arm are not for herbs.') },
  { id: 'reto', after: 8, who: t('Д-р Рето Бюлер', 'Dr Reto Bühler'), ask: t('„Изядох цяла тава сливов сладкиш. Коремът ми свири като духова музика. Не съм болен, само съм лаком.“', '“I ate a whole tray of plum tart. My belly is playing like a brass band. I am not ill, only greedy.”'), herbs: ['chamomile', 'lemonbalm'], method: 'infusion', ok: t('Докторът признава, че има лекарства, които и той си поръчва от билото.', 'The doctor admits there are remedies even he orders from the ridge.'), hint: t('Кух жълт конус и бели езичета.', 'A hollow yellow cone and white rays.') },
  { id: 'florian', after: 11, who: t('Флориан', 'Florian'), ask: t('„От болницата съм на сухари. Докторът разреши боровинки, само че сушени. Как се правят?“', '“Since the hospital I live on rusks. The doctor allows bilberries, but dried ones. How do you make them?”'), herbs: ['bilberry'], method: 'decoction', ok: t('Флориан изплезва тъмносин език. „Сега приличам на глетчер.“', 'Florian sticks out a dark blue tongue. “Now I look like a glacier.”'), hint: t('Твърд сушен плод иска огън.', 'A hard dried fruit needs fire.') }
]

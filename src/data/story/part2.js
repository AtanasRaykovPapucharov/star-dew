const t = (bg, en) => ({ bg, en })

export default {
  // ───────────── 5 · НЕДА ─────────────
  c5a: {
    ch: 5, art: 'meadow', season: 'spring',
    text: t([
      'Снегът си е тръгнал и е оставил вратата отворена. Камбанената ливада е жълта, бяла и мокра. Лаура върви отпред с тояга, козата – отзад с мнение.',
      '„Една билка на излизане“, казвам на глас. „Режа, не скубя. Оставям повече, отколкото вземам.“',
      '„А ако не си сигурна?“',
      '„Значи не я познавам.“',
      'Лаура спира, оглежда се и сочи с тоягата нещо в тревата, после друго, после трето. „Покажи ми“, казва. Разбирам, че това е изпит. Косата ѝ е сива, но очите ѝ днес са по-скоро зелени.'
    ], [
      'The snow has gone and left the door open. Bell Meadow is yellow, white and wet. Laura walks ahead with a staff, the goat behind with an opinion.',
      '“One herb per outing,” I say aloud. “I cut, I don’t pull. I leave more than I take.”',
      '“And if you are not sure?”',
      '“Then I don’t know it.”',
      'Laura stops, looks round and points her staff at something in the grass, then something else, then a third thing. “Show me,” she says. I realise this is an exam. Her hair is grey, but today her eyes are more like green.'
    ]),
    trial: {
      name: t('Изпитанието на ливадата', 'The meadow trial'), skill: 'observe', pass: 3, ok: 'c5b', fail: 'c5c',
      qs: [
        { q: t('„Коя е игликата?“', '“Which is the cowslip?”'), o: [{ herb: 'dandelion' }, { herb: 'primrose' }, { herb: 'stjohn' }], a: 1, why: t('Сенник от цветчета, обърнати на една страна.', 'An umbel of flowers, all facing one way.') },
        { q: t('„С кой лист би покрила ужилено?“', '“Which leaf would you put on a sting?”'), o: [{ herb: 'plantain' }, { herb: 'nettle' }, { herb: 'autumncrocus' }], a: 0, why: t('Живовляк с дъговидни жилки. Копривата само ще добави.', 'Plantain, with arching veins. Nettle would only add to it.') },
        { q: t('„Кой лист пази росата като мънисто?“', '“Which leaf keeps the dew like a bead?”'), o: [{ herb: 'yarrow' }, { herb: 'dandelion' }, { herb: 'ladysmantle' }], a: 2, why: t('Шапичето. Прилича на разтворена пелерина.', 'Lady’s mantle. It looks like an opened cloak.') },
        { q: t('„А кое от трите не пипаме?“', '“And which of the three do we leave alone?”'), o: [{ herb: 'autumncrocus' }, { herb: 'primrose' }, { herb: 'yarrow' }], a: 0, why: t('Мразовецът е силно отровен. Цъфти наесен, а сега, напролет, показва само листа.', 'Autumn crocus is highly poisonous. It flowers in autumn; now, in spring, it shows only leaves.') }
      ]
    }
  },
  c5b: {
    ch: 5, art: 'meadow', season: 'spring',
    fx: { bond: 1, seeds: 1, herb: 'primrose' },
    text: t([
      '„Не е зле“, казва Лаура. На езика на Лаура това е фойерверк.',
      'Клякаме до игликите. Край южния камък има дванайсет. Преброявам ги два пъти, защото ръцете ми искат всичките. Мама още кашля. Дванайсет са повече от шест.',
      'Лаура не казва нищо. Само гледа накъде лети една пчела.'
    ], [
      '“Not bad,” says Laura. In Laura’s language that is a firework.',
      'We crouch by the cowslips. There are twelve beside the southern stone. I count them twice, because my hands want them all. Mum is still coughing. Twelve is more than six.',
      'Laura says nothing. She just watches where a bee is flying.'
    ]),
    choices: [
      { t: t('Режа четири и оставям най-едрите', 'Cut four and leave the biggest'), roll: { skill: 'gather', dc: 7 }, ok: 'c5d', fail: 'c5e', fx: { bond: 1, xp: { gather: 1 } } },
      { t: t('Режа всички – заради мама', 'Cut them all, for Mum'), to: 'c5f', fx: { flag: 'tookAll', bond: -1 } }
    ]
  },
  c5c: {
    ch: 5, art: 'meadow', season: 'spring',
    fx: { herb: 'primrose', xp: { observe: 1 } },
    text: t([
      'Бузите ми горят. Лаура обаче сяда в мокрото до мен, без да се оплаква от коленете си. „Първото ми лято тук сварих на Томас чай от нещо, което мислех за мащерка“, казва. „Беше килимът на съседката. Парченце, искам да кажа. Вятърът го беше довял.“',
      'Показва ми пак, бавно. Лист, стъбло, мирис. Три белега за всяко растение. После намираме иглика – дванайсет стръка край южния камък.',
      '„Мама още кашля“, казвам. Ръцете ми искат всичките.'
    ], [
      'My cheeks burn. But Laura sits down in the wet beside me without complaining about her knees. “My first summer here I brewed Thomas a tea from what I thought was thyme,” she says. “It was the neighbour’s carpet. A bit of it, I mean. The wind had brought it.”',
      'She shows me again, slowly. Leaf, stem, scent. Three marks for every plant. Then we find cowslips: twelve stems by the southern stone.',
      '“Mum is still coughing,” I say. My hands want them all.'
    ]),
    choices: [
      { t: t('Режа четири и оставям най-едрите', 'Cut four and leave the biggest'), roll: { skill: 'gather', dc: 7 }, ok: 'c5d', fail: 'c5e', fx: { bond: 1, xp: { gather: 1 } } },
      { t: t('Режа всички – заради мама', 'Cut them all, for Mum'), to: 'c5f', fx: { flag: 'tookAll', bond: -1 } }
    ]
  },
  c5d: {
    ch: 5, art: 'meadow', season: 'spring',
    fx: { bond: 1, xp: { gather: 1 } },
    text: t([
      'Четири чисти среза. Осем иглики остават да си клюкарстват на южната страна. Слагам цветовете в кошницата рехаво, както се слага птица в гнездо.',
      '„Баба казва, че ако оставиш половината, планината те запомня“, обяснявам.',
      '„Баба ти говори умно“, казва Лаура. После добавя, като че ли между другото: „Как е тя?“',
      '„Добре е“, отговарям. Много бързо. Намествам кърпата върху кошницата, макар че тя си стои както трябва.'
    ], [
      'Four clean cuts. Eight cowslips stay behind to gossip on the south side. I lay the flowers loosely in the basket, the way you put a bird back in its nest.',
      '“Baba says if you leave half, the mountain remembers you,” I explain.',
      '“Your grandmother talks sense,” says Laura. Then adds, as if in passing: “How is she?”',
      '“She’s fine,” I answer. Very fast. I straighten the cloth on the basket, though it is already straight.'
    ]),
    choices: [{ t: t('Нещо шумоли зад нас', 'Something rustles behind us'), to: 'c5g' }]
  },
  c5e: {
    ch: 5, art: 'meadow', season: 'spring',
    text: t([
      'Първият срез е чист. При втория ножът се хлъзва и измъквам цялото растение с корена. То лежи в ръката ми и изглежда изненадано.',
      '„Копай“, казва Лаура. Копаем дупка с пръсти, връщаме корена, притискаме, поливаме от манерката. „Някои неща се хващат отново, ако не чакаш твърде дълго.“',
      'Не съм сигурна, че говори за игликата.',
      '„Как е баба ти?“, пита.',
      '„Добре е.“ Много бързо го казвам. Водата от манерката свършва.'
    ], [
      'The first cut is clean. On the second the knife slips and I pull up the whole plant, root and all. It lies in my hand looking surprised.',
      '“Dig,” says Laura. We dig a hole with our fingers, put the root back, press it down, water it from the flask. “Some things take hold again if you do not wait too long.”',
      'I am not sure she is talking about the cowslip.',
      '“How is your grandmother?” she asks.',
      '“She’s fine.” I say it very fast. The water in the flask runs out.'
    ]),
    choices: [{ t: t('Нещо шумоли зад нас', 'Something rustles behind us'), to: 'c5g' }]
  },
  c5f: {
    ch: 5, art: 'meadow', season: 'spring',
    text: t([
      'Режа и дванайсетте. Кошницата е пълна, а мястото край камъка изглежда като уста без зъби.',
      'Лаура не ми се кара. Това е най-лошото. Само казва: „Догодина тук ще е зелено.“ И аз разбирам, че зелено значи без жълто.',
      'Пчелата обикаля камъка. Веднъж. Два пъти. После отлита някъде, където никой не е минал преди нея.',
      '„Ще посея нови“, казвам с дрезгав глас. „Обещавам.“',
      '„Това“, казва Лаура, „ще го запомня.“'
    ], [
      'I cut all twelve. The basket is full, and the place by the stone looks like a mouth without teeth.',
      'Laura doesn’t scold me. That is the worst part. She only says: “Next year this will be green.” And I understand that green means without yellow.',
      'The bee circles the stone. Once. Twice. Then it flies off somewhere no one has been before it.',
      '“I’ll sow new ones,” I say hoarsely. “I promise.”',
      '“That,” says Laura, “I will remember.”'
    ]),
    choices: [{ t: t('Нещо шумоли зад нас', 'Something rustles behind us'), to: 'c5g', fx: { flag: 'promise' } }]
  },
  c5g: {
    ch: 5, art: 'florian', season: 'spring',
    text: t([
      'Госпожа Професор стои насред ливадата и дъвче. От устата ѝ виси дръжката на втората ни кошница.',
      'А зад камъка, свит като крадец, клечи Флориан Цурбухен с тетрадка по биология. „Аз такова... минавах“, казва той. На хиляда и четиристотин метра.',
      '„Записваш ли си?“, питам.',
      'Флориан почервенява чак до ушите. „Имам двойка по растения. Дядо казва, че щом съм Цурбухен, трябвало да ги знам по рождение.“ Поглежда към мен, после към обувките си. „За трънката... беше тъпо.“'
    ], [
      'Frau Professor is standing in the middle of the meadow, chewing. From her mouth hangs the handle of our second basket.',
      'And behind the stone, hunched like a thief, sits Florian Zurbuchen with a biology notebook. “I was just, um... passing,” he says. At fourteen hundred metres.',
      '“Are you taking notes?” I ask.',
      'Florian goes red to the ears. “I’m failing plants. Grandpa says since I’m a Zurbuchen I should have been born knowing them.” He looks at me, then at his shoes. “About the blackthorn... that was stupid.”'
    ]),
    choices: [
      { t: t('„Сядай. Това тук е живовляк.“', '“Sit down. This here is plantain.”'), to: 'c6a', fx: { flag: 'florian', bond: 1, xp: { heart: 2 }, herb: 'plantain' } },
      { t: t('„Беше.“ И си тръгвам с кошницата', '“It was.” And I walk off with the basket'), to: 'c6a', fx: { xp: { observe: 1 } } }
    ]
  },

  // ───────────── 6 · ЛАУРА ─────────────
  c6a: {
    ch: 6, art: 'loft', season: 'summer',
    text: t([
      'До юни съботите се бяха разраснали в сряди и петъци. Милена вече не кашляше. Неда знаеше да връзва китки, да говори с козата и да чупи стръкче до ухото си, за да чуе сухо ли е.',
      'Онзи петък рамките за сушене не стигнаха. „Ще намеря още!“, извика тя и хукна навътре, преди да съм казала, че няма.',
      'Чух как се отваря врата. Имам само една врата, която скърца така. Заключена е от девет години, но ключът виси до нея. Кой слага ключ до заключена врата? Човек, който се надява някой друг да я отвори.'
    ], [
      'By June the Saturdays had spread into Wednesdays and Fridays. Milena no longer coughed. Neda had learned to tie bunches, talk to the goat and snap a stem beside her ear to hear whether it was dry.',
      'That Friday we ran out of drying frames. “I’ll find more!” she called and dashed inside before I could say there were none.',
      'I heard a door open. I have only one door that creaks like that. It has been locked for nine years, but the key hangs beside it. Who hangs a key beside a locked door? Someone who hopes another person will open it.'
    ]),
    choices: [
      { t: t('Извиквам: „Излез оттам!“', 'Shout: “Get out of there!”'), to: 'c6b', fx: { bond: -1, flag: 'shouted' } },
      { t: t('Изтривам си ръцете и отивам при нея', 'Wipe my hands and go to her'), roll: { skill: 'heart', dc: 8 }, ok: 'c6c', fail: 'c6b' }
    ]
  },
  c6b: {
    ch: 6, art: 'luka', season: 'summer',
    text: t([
      { if: 'shouted', p: 'Гласът ми излезе като камък. Тя изскочи пребледняла, с рамка в ръцете, и я остави на пода толкова внимателно, сякаш беше от стъкло.' },
      { ifNot: ['shouted'], p: 'Стигнах до прага и краката ми не пожелаха да продължат. Исках да кажа нещо меко. Излезе ми: „Тук не се влиза.“ Тя остави рамката на пода толкова внимателно, сякаш беше от стъкло.' },
      '„Извинете“, каза. И си отиде. Гледах я как слиза по пътеката, малка точка с жълта раница, и познавах тази гледка. И друг път бях оставяла някого да тръгне, без да кажа каквото трябва.',
      'Козата застана на пътеката и ме изгледа. Не съм си научила урока. Добре.',
      'Догоних я при кладенеца. Задъхана, на петдесет и осем години, по престилка.'
    ], [
      { if: 'shouted', p: 'My voice came out like a stone. She shot out, pale, with a frame in her hands, and laid it on the floor as carefully as if it were glass.' },
      { ifNot: ['shouted'], p: 'I reached the threshold and my legs declined to go further. I wanted to say something gentle. What came out was: “No one goes in here.” She laid the frame on the floor as carefully as if it were glass.' },
      '“I’m sorry,” she said. And left. I watched her going down the path, a small dot with a yellow rucksack, and I knew that sight. I had let someone set out before without saying what needed to be said.',
      'The goat planted herself on the path and looked at me. I have not done my homework. All right.',
      'I caught up with her at the well. Out of breath, fifty-eight years old, in my apron.'
    ]),
    choices: [{ t: t('„Казваше се Лука“, изричам', '“His name was Luka,” I say'), to: 'c6d', fx: { bond: 1, flag: 'told' } }]
  },
  c6c: {
    ch: 6, art: 'luka', season: 'summer',
    fx: { bond: 1 },
    text: t([
      'Тя стоеше в средата на стаята, с ръце зад гърба, като в музей. Леглото беше оправено. На стената – карта на звездите. На бюрото – буркан с перца, компас и половин молив.',
      '„Нищо не съм пипала“, прошепна.',
      'От девет години си представях този миг и всеки път крещях. А сега видях само едно момиче, което си беше събуло обувките, преди да влезе.',
      'Седнах на леглото. Пружината изскърца на същото място.'
    ], [
      'She was standing in the middle of the room with her hands behind her back, as in a museum. The bed was made. On the wall, a star chart. On the desk, a jar of feathers, a compass and half a pencil.',
      '“I haven’t touched anything,” she whispered.',
      'For nine years I had imagined this moment and every time I shouted. And now I saw only a girl who had taken off her shoes before coming in.',
      'I sat down on the bed. The spring creaked in the same place.'
    ]),
    choices: [{ t: t('„Казваше се Лука“, изричам', '“His name was Luka,” I say'), to: 'c6d', fx: { bond: 1, flag: 'told' } }]
  },
  c6d: {
    ch: 6, art: 'luka', season: 'summer',
    text: t([
      '„Лука и Томас. Синът ми и мъжът ми. Беше октомври. Слизаха към Кур с колата. На прохода имаше лед.“ Спрях. Всички си мислят, че това е трудната част.',
      'Неда чакаше. Тя умее да чака така, че мълчанието да не натиска.',
      '„Аз ги пратих“, казах. „Бяха ми свършили бурканите за мехлема. Казах: вземете ми десет буркана, ако минавате. Лука щеше да навърши четиринайсет след седмица. Заради десет буркана, Неда.“',
      'Не бях казвала това на никого. Нито на Бюлер, нито на свещеника. Момичето не рече „не сте виновна“. Всички го казват. Тя сложи глава на рамото ми и остана там, докато слънцето се премести от бюрото до вратата.'
    ], [
      '“Luka and Thomas. My son and my husband. It was October. They were driving down to Chur. There was ice on the pass.” I stopped. Everybody thinks that is the hard part.',
      'Neda waited. She knows how to wait so that the silence does not press.',
      '“I sent them,” I said. “I had run out of jars for the ointment. I said: get me ten jars if you are passing. Luka would have turned fourteen a week later. For ten jars, Neda.”',
      'I had not told that to anyone. Not to Bühler, not to the priest. The girl did not say “it wasn’t your fault”. Everyone says that. She put her head on my shoulder and stayed there until the sun had moved from the desk to the door.'
    ]),
    choices: [{ t: t('Тя вдига рамката, за която е дошла', 'She picks up the frame she came for'), to: 'c6e', fx: { bond: 2 } }]
  },
  c6e: {
    ch: 6, art: 'maproom', season: 'summer',
    text: t([
      'Рамката беше стара, облепена отзад с вестник. От едното ъгълче се подаваше друга хартия. „Лаура“, каза Неда странно. „Тук има карта.“',
      'Почеркът на Лука. Къщичката, гората, Високото пасище, после пунктир през място, за което всички знаят, че няма път, и накрая кръгче между три върха. До него: „Щилкар. Тук расте звездна роса. С татко я видяхме!!! НЕ КАЗВАЙ на мама – изненада.“',
      'Томас разправяше тази приказка всяка зима. Долина, в която годината не си е тръгнала. Цвете, което цъфти само една нощ, при онзи, който каже истината на глас. Мислех я за приказка.',
      '„Дванайсети август“, прочете Неда най-долу. Погледна ме. „Това е след два месеца.“'
    ], [
      'The frame was old, backed with newspaper. From one corner another paper stuck out. “Laura,” said Neda in an odd voice. “There’s a map in here.”',
      'Luka’s handwriting. The cabin, the wood, the High Alp, then a dotted line through a place where everyone knows there is no path, and at the end a small circle between three peaks. Beside it: “Stillkar. Star-dew grows here. Dad and I SAW it!!! DON’T TELL Mum – surprise.”',
      'Thomas told that tale every winter. A valley where the year never left. A flower that blooms on one night only, beside whoever speaks the truth aloud. I thought it was a tale.',
      '“The twelfth of August,” Neda read at the very bottom. She looked at me. “That’s in two months.”'
    ]),
    choices: [
      { t: t('„Ще отидем. Но първо ще те науча на планина.“', '“We will go. But first I will teach you the mountain.”'), to: 'c7a', fx: { bond: 1, xp: { mountain: 1 } } },
      { t: t('„Не.“ Мълча цяла нощ. На сутринта вадя раниците', '“No.” I stay silent all night. In the morning I take out the rucksacks'), to: 'c7a', fx: { flag: 'hesitated' } }
    ]
  },

  // ───────────── 7 · НЕДА ─────────────
  c7a: {
    ch: 7, art: 'maproom', season: 'summer',
    text: t([
      'Татко разглежда картата дълго. Дърводелец е и гледа всичко, сякаш ще трябва да го сглоби.',
      '„Три дни“, казва. „Радиостанция. Обаждате се всяка вечер в осем. Ако закъснеете с пет минути, тръгвам. Пеша. По чехли, ако трябва.“',
      'Мама ми зашива вътрешен джоб за тетрадката. Флориан стои на прага с кутия сладки от дядо си и гледа раницата ми, както козата гледа зеле.',
      '„Донеси ми камък“, казва. „От там.“',
      'На масата лежат шест неща. В раницата ми има място за три.'
    ], [
      'Dad studies the map for a long time. He is a carpenter and looks at everything as if he will have to assemble it.',
      '“Three days,” he says. “A radio. You call every evening at eight. If you are five minutes late, I set out. On foot. In slippers, if need be.”',
      'Mum sews an inside pocket for the notebook. Florian stands on the doorstep with a tin of biscuits from his grandfather and looks at my rucksack the way the goat looks at cabbage.',
      '“Bring me a stone,” he says. “From there.”',
      'Six things lie on the table. My rucksack has room for three.'
    ]),
    pack: {
      count: 3, to: 'c7b',
      items: [
        { id: 'rope', name: t('Тънко въже', 'Thin rope'), about: t('За лед и стръмно', 'For ice and steep ground') },
        { id: 'lantern', name: t('Челник', 'Head torch'), about: t('За пещери и нощ', 'For caves and night') },
        { id: 'blanket', name: t('Спасително одеяло', 'Rescue blanket'), about: t('Тънко колкото лист, топло колкото печка', 'Thin as a leaf, warm as a stove') },
        { id: 'honey', name: t('Бурканче мед', 'Small jar of honey'), about: t('Сила на лъжички', 'Strength by the spoon') },
        { id: 'compass', name: t('Компасът на Лука', 'Luka’s compass'), about: t('За мъгла', 'For fog') },
        { id: 'notebook', name: t('Празни листове', 'Blank pages'), about: t('За отпечатъци и рисунки', 'For prints and drawings') }
      ]
    }
  },
  c7b: {
    ch: 7, art: 'forest', season: 'summer',
    text: t([
      'Шепнещата гора шепне наистина. Лишеите висят от смърчовете като бради на стари професори и когато духне, си шушукат за нас.',
      'Лаура върви с отмерена крачка, все една и съща. „Който бърза нагоре, почива на глас“, казва. Козата е с нас. Никой не я е канил.',
      'Край пътеката има храстче с тъмни плодове. До него – високо растение с една-единствена черна ягода, лъскава като око.'
    ], [
      'The Whispering Wood really does whisper. Lichens hang from the spruces like the beards of old professors, and when the wind blows they gossip about us.',
      'Laura walks at a measured pace, always the same. “Who hurries uphill, rests out loud,” she says. The goat is with us. Nobody invited her.',
      'Beside the path is a low bush with dark fruit. Next to it, a tall plant with one single black berry, shiny as an eye.'
    ]),
    choices: [
      { t: t('Заставам между козата и високото растение', 'Step between the goat and the tall plant'), to: 'c7c', fx: { xp: { observe: 2 }, bond: 1, herb: 'bilberry', poison: 'belladonna' } },
      { t: t('Оглеждам чашката под ягодата, без да пипам', 'Look at the calyx under the berry without touching'), roll: { skill: 'observe', dc: 8 }, ok: 'c7c', fail: 'c7d', fx: { poison: 'belladonna' } }
    ]
  },
  c7c: {
    ch: 7, art: 'forest', season: 'summer',
    fx: { xp: { observe: 1 } },
    text: t([
      '„Зелена звезда под ягодата“, казвам. „Лудо биле.“',
      'Лаура бавно кимва. „Някога жените го капели в очите си, за да им станат големи зениците. Белладона, красива дама. Красивата дама не ги питала дали искат да виждат след това.“',
      'Боровинките обаче са си боровинки: ниски, синкави, срамежливи. Ядем по шепа. Езиците ни посиняват и Лаура ми се изплезва за пръв път, откакто се познаваме.',
      'Записвам часа.'
    ], [
      '“A green star under the berry,” I say. “Belladonna.”',
      'Laura nods slowly. “Women once dripped it into their eyes to make the pupils large. Bella donna, beautiful lady. The beautiful lady did not ask whether they wished to see afterwards.”',
      'The bilberries, though, are just bilberries: low, bluish, shy. We eat a handful each. Our tongues turn blue and Laura sticks hers out at me for the first time since we met.',
      'I write down the time.'
    ]),
    choices: [{ t: t('Излизаме над гората', 'We come out above the trees'), to: 'c7e', fx: { herb: 'bilberry' } }]
  },
  c7d: {
    ch: 7, art: 'forest', season: 'summer',
    fx: { bond: 1 },
    text: t([
      'Навеждам се твърде близо. Лаура ме хваща за раницата и ме дърпа назад, без дума. Ръката ѝ е студена.',
      '„Не я пипах“, казвам.',
      '„Знам. Аз не бях готова.“ Пуска ме чак след малко. „Виждаш ли звездата под нея? Пет зелени лъча. Това е лудо биле. Две-три ягоди. Толкова стига.“',
      'Дълго вървим мълчаливо. После откъсва боровинка, слага я на дланта ми и казва: „А тази е приятел. Виж колко е различна. Гледай, докато ти омръзне. После погледни пак.“'
    ], [
      'I lean in too close. Laura grabs my rucksack and pulls me back without a word. Her hand is cold.',
      '“I didn’t touch it,” I say.',
      '“I know. I was not ready.” She lets go only after a while. “Do you see the star beneath it? Five green points. That is belladonna. Two or three berries. That is all it takes.”',
      'We walk in silence for a long time. Then she picks a bilberry, puts it on my palm and says: “And this one is a friend. See how different it is. Look until you are bored. Then look again.”'
    ]),
    choices: [{ t: t('Излизаме над гората', 'We come out above the trees'), to: 'c7e', fx: { herb: 'bilberry' } }]
  },
  c7e: {
    ch: 7, art: 'highalp', season: 'summer',
    text: t([
      'Високото пасище е по-близо до небето, отколкото до Оберлихт. Арниката свети навсякъде, разрошена, сякаш току-що е станала от сън. Между нея стърчат едри растения с жълти цветове на етажи.',
      '„Тинтява“, казва Лаура. „Някои от тези са по-стари от теб. Не копаем. Никога. А това до нея...“ Тоягата ѝ се премества с една педя. „Чемерика. Същият ръст, същото зелено. Стоят като сестри. Едната лекува, другата убива.“',
      'По склона има прясно разкопана пръст. Някой наскоро е вадил корени. Лаура се намръщва, снима мястото и записва деня.',
      'Пред нас пътеката се разделя. Картата на Лука минава през билото. Небето на запад е с цвят на синина.'
    ], [
      'The High Alp is closer to the sky than to Oberlicht. Arnica glows everywhere, tousled, as if it had just got out of bed. Among it stand tall plants with yellow flowers in storeys.',
      '“Gentian,” says Laura. “Some of these are older than you. We do not dig. Ever. And that one beside it...” Her staff moves by a hand’s breadth. “Hellebore. Same height, same green. They stand like sisters. One heals, the other kills.”',
      'On the slope there is freshly turned earth. Someone has been digging roots not long ago. Laura frowns, takes a photograph and writes down the day.',
      'Ahead of us the path divides. Luka’s map runs along the ridge. The western sky is the colour of a bruise.'
    ]),
    choices: [
      { t: t('По билото – по-бързо е и бурята още е далеч', 'Along the ridge: it is quicker and the storm is still far'), roll: { skill: 'mountain', dc: 9, item: 'rope' }, ok: 'c8a', fail: 'c8b', fx: { poison: 'hellebore', flag: 'dug' } },
      { t: t('Под билото, покрай скалите – по-дълго, но на завет', 'Below the ridge, along the rocks: longer but sheltered'), to: 'c8a', fx: { str: -1, xp: { mountain: 2 }, poison: 'hellebore', flag: 'dug' } }
    ]
  },

  // ───────────── 8 · ЛАУРА ─────────────
  c8a: {
    ch: 8, art: 'icecave', season: 'summer',
    text: t([
      'Бурята ни настигна при скалите. Градушка колкото лешници. Неда видя процепа първа – черна уста с бели зъби.',
      'Вътре беше тихо. После вятърът влезе след нас и ледът запя. Никой не ми беше казвал, че ледът пее. Дълги тънки тръби висяха от тавана, всяка с друг глас, и бурята свиреше на тях, както дете на пиано: наслуки, а красиво.',
      'По стените растеше лишей, който светеше. Слабо, синкаво, колкото да видиш ръката си. „Това го няма в тетрадката“, прошепна Неда.',
      '„Няма го в никоя тетрадка“, казах аз. Томас беше прав. Девет години му дължах това изречение.'
    ], [
      'The storm caught us at the rocks. Hail like hazelnuts. Neda saw the crack first: a black mouth with white teeth.',
      'Inside it was quiet. Then the wind came in after us and the ice began to sing. No one had ever told me that ice sings. Long thin pipes hung from the roof, each with its own voice, and the storm played them the way a child plays a piano: at random, yet beautifully.',
      'On the walls grew a lichen that glowed. Faintly, bluish, just enough to see your own hand. “This isn’t in the notebook,” whispered Neda.',
      '“It is in no notebook,” I said. Thomas had been right. For nine years I had owed him that sentence.'
    ]),
    choices: [
      { need: { item: 'honey' }, t: t('Спираме за миг и изяждаме по лъжица мед', 'Stop for a moment and eat a spoonful of honey each'), to: 'c8c', fx: { str: 4 } },
      { t: t('Тръгваме навътре, към песента', 'We go further in, towards the song'), to: 'c8c' }
    ]
  },
  c8b: {
    ch: 8, art: 'storm', season: 'summer',
    fx: { str: -2, bond: 1 },
    text: t([
      'На билото бурята не идва. Тя вече е там и те чака.',
      'Градушка, после вятър, който повдигна Неда от земята на цяла педя. Хванах я за раницата. Козата легна и ние легнахме до нея, три същества, притиснати в един камък. Броях между светкавицата и гръма. Пет. Три. Две.',
      '„Лаура!“, извика Неда в ухото ми. „Има дупка!“ Пропълзяхме до нея на лакти.',
      'Вътре вятърът влезе след нас и ледът запя. Дълги тръби, всяка с друг глас. По стените синкаво светеше лишей. Две мокри жени и една мокра коза стояха и слушаха, без да могат да кажат и дума.'
    ], [
      'On the ridge the storm does not arrive. It is already there, waiting for you.',
      'Hail, then a wind that lifted Neda a hand’s breadth off the ground. I caught her by the rucksack. The goat lay down and we lay down beside her, three creatures pressed against one stone. I counted between flash and thunder. Five. Three. Two.',
      '“Laura!” Neda shouted in my ear. “There’s a hole!” We crawled to it on our elbows.',
      'Inside, the wind came in after us and the ice began to sing. Long pipes, each with its own voice. On the walls a lichen glowed bluish. Two wet women and one wet goat stood listening, unable to say a word.'
    ]),
    choices: [
      { need: { item: 'honey' }, t: t('Спираме за миг и изяждаме по лъжица мед', 'Stop for a moment and eat a spoonful of honey each'), to: 'c8c', fx: { str: 4 } },
      { t: t('Тръгваме навътре, към песента', 'We go further in, towards the song'), to: 'c8c' }
    ]
  },
  c8c: {
    ch: 8, art: 'icecare', season: 'summer',
    text: t([
      'Гледах тавана, вместо да гледам в краката си. Четирийсет години планина и паднах като туристка. Ледът ме взе, завъртя ме и ме подаде на една скала.',
      'Бедрото. Китката. Нещо топло над веждата. Болката беше бяла и много спокойна. Опитах да стана и пещерата се наклони.',
      '„Не мърдайте“, каза Неда. Гласът ѝ беше друг. Познавах го. Моят, от печката, през март.',
      'Исках да ѝ кажа какво да прави. Отворих уста, а после я затворих. Ако сега говоря аз, тя никога няма да разбере, че знае.'
    ], [
      'I was looking at the roof instead of at my feet. Forty years of mountains and I fell like a tourist. The ice took me, spun me and handed me to a rock.',
      'My hip. My wrist. Something warm above my eyebrow. The pain was white and very calm. I tried to get up and the cave tilted.',
      '“Don’t move,” said Neda. Her voice was different. I knew it. It was mine, from beside the stove, in March.',
      'I wanted to tell her what to do. I opened my mouth, and then I closed it. If I speak now, she will never find out that she knows.'
    ]),
    trial: {
      name: t('Изпитанието в леда', 'The trial in the ice'), skill: 'prepare', pass: 3, ok: 'c8d', fail: 'c8e',
      qs: [
        { q: t('Неда първо:', 'First of all, Neda:'), o: [t('ме изправя на крака', 'pulls me to my feet'), t('ме пита къде боли, мога ли да мърдам пръсти и ме завива', 'asks where it hurts, whether my fingers move, and wraps me up'), t('хуква за помощ в бурята', 'runs for help into the storm')], a: 1, why: t('Първо оглед и топлина. Бурята навън е по-опасна от натъртване.', 'First check and keep warm. The storm outside is more dangerous than a bruise.') },
        { q: t('Китката е подута и синя, кожата е цяла. Какво има в аптечката за това?', 'The wrist is swollen and blue, the skin unbroken. What in the kit is for that?'), o: [{ herb: 'arnica' }, { herb: 'gentian' }, { herb: 'nettle' }], a: 0, why: t('Арника – върху здрава кожа и само отвън.', 'Arnica: on whole skin, outside only.') },
        { q: t('А на разкървавеното чело?', 'And the graze on my forehead?'), o: [t('Също арника', 'Arnica too'), t('Чиста преварена вода и стерилна марля', 'Clean boiled water and sterile gauze'), t('Сняг', 'Snow')], a: 1, why: t('По рана арника не се слага.', 'Arnica never goes on a wound.') },
        { q: t('Осем вечерта е. Неда:', 'It is eight in the evening. Neda:'), o: [t('не звъни, за да не плаши баща си', 'does not call, so as not to scare her father'), t('се обажда по радиостанцията и казва точно какво е станало', 'calls on the radio and says exactly what has happened')], a: 1, why: t('Помощта знае къде да дойде само ако ѝ кажеш истината.', 'Help only knows where to come if you tell the truth.') }
      ]
    }
  },
  c8d: {
    ch: 8, art: 'icecare', season: 'summer',
    fx: { bond: 2, seeds: 1, herb: 'arnica', xp: { prepare: 2 } },
    text: t([
      'Не сбърка нищо. Говореше ми, докато работеше, а ръцете ѝ не трепереха. „Сега ще е студено. Сега ще стегна. Кажете ми, ако боли.“ По радиостанцията обясни всичко на Бюлер, ясно и по ред. „Натъртено“, рече той. „Слушайте лекарката си, Лаура. И утре вижте дали можете да ходите.“',
      'После тя сгъна шала си под главата ми. Дълго мълча.',
      '„Можеше да ви загубя“, каза накрая.',
      'Не знаех какво да отговоря. Ледът свиреше нещо в минор. Подадох ѝ здравата си ръка и тя я държа, докато заспа.'
    ], [
      'She did not get a thing wrong. She talked to me while she worked and her hands did not shake. “This will be cold. Now I’ll tighten it. Tell me if it hurts.” On the radio she explained it all to Bühler, clearly and in order. “Bruised,” he said. “Listen to your doctor, Laura. And see tomorrow whether you can walk.”',
      'Then she folded her scarf under my head. She was silent for a long time.',
      '“I could have lost you,” she said at last.',
      'I did not know what to answer. The ice was playing something in a minor key. I gave her my good hand and she held it until she fell asleep.'
    ]),
    choices: [
      { need: { item: 'blanket' }, t: t('Увиваме се и двете в спасителното одеяло', 'We wrap ourselves together in the rescue blanket'), to: 'c8f', fx: { str: 4, bond: 1 } },
      { t: t('На сутринта в дъното на пещерата има светлина', 'In the morning there is light at the back of the cave'), to: 'c8f' }
    ]
  },
  c8e: {
    ch: 8, art: 'icecare', season: 'summer',
    fx: { bond: 1, herb: 'arnica', str: -1 },
    text: t([
      'Обърка се. Посегна към едно, спря, погледна ме. В очите ѝ видях онзи ужас, който познавам отвътре: ами ако направя по-лошо?',
      '„Тетрадката“, казах тихо. „Дишай. После тетрадката.“',
      { if: 'arnicaPause', p: 'Тя отвори на страницата, където през март си беше записала: „Арника – САМО здрава кожа. Лаура спря.“ Беше подчертала „спря“ два пъти.' },
      { ifNot: ['arnicaPause'], p: 'Тя отвори на страницата от първата ни вечер: „Рана – невен. Синина – арника. Никога обратното.“ Беше подчертала „никога“ два пъти.' },
      'След това всичко потръгна. По радиостанцията Бюлер потвърди: натъртено, нищо счупено.',
      'Не ми е нужна ученичка, която не греши. Нужна ми е такава, която записва.'
    ], [
      'She got muddled. She reached for one thing, stopped, looked at me. In her eyes I saw the terror I know from the inside: what if I make it worse?',
      '“The notebook,” I said quietly. “Breathe. Then the notebook.”',
      { if: 'arnicaPause', p: 'She opened it at the page where in March she had written: “Arnica – ONLY whole skin. Laura stopped.” She had underlined “stopped” twice.' },
      { ifNot: ['arnicaPause'], p: 'She opened it at the page from our first evening: “Wound – marigold. Bruise – arnica. Never the other way round.” She had underlined “never” twice.' },
      'After that everything went smoothly. On the radio Bühler confirmed it: bruised, nothing broken.',
      'I do not need a pupil who makes no mistakes. I need one who writes them down.'
    ]),
    choices: [
      { need: { item: 'blanket' }, t: t('Увиваме се и двете в спасителното одеяло', 'We wrap ourselves together in the rescue blanket'), to: 'c8f', fx: { str: 4, bond: 1 } },
      { t: t('На сутринта в дъното на пещерата има светлина', 'In the morning there is light at the back of the cave'), to: 'c8f' }
    ]
  },
  c8f: {
    ch: 8, art: 'icecave', season: 'summer',
    text: t([
      'Не беше светлина от вход. Беше зелена. Миришеше на пролет и на ябълки едновременно, а това не е редно.',
      'Можех да ходя, ако някой ме подпира. Проходът беше тесен и хлъзгав. От онази октомврийска нощ не бях позволявала на никого да върви пред мен. Който върви отпред, може да падне пръв.',
      'Неда държеше края на моето въже. „Аз ще водя“, каза. Не питаше. Предлагаше.'
    ], [
      'It was not the light of an entrance. It was green. It smelled of spring and of apples at the same time, which is not proper.',
      'I could walk if someone supported me. The passage was narrow and slippery. Since that October night I had let no one walk ahead of me. Whoever goes first can fall first.',
      'Neda was holding the end of my rope. “I’ll lead,” she said. She was not asking. She was offering.'
    ]),
    choices: [
      { t: t('Давам ѝ въжето', 'Give her the rope'), to: 'c9a', fx: { bond: 2, flag: 'trusted' } },
      { need: { item: 'lantern' }, t: t('„Светни с челника. Двете ще видим еднакво.“', '“Switch on the head torch. We will both see the same.”'), to: 'c9a', fx: { bond: 2, flag: 'trusted', xp: { mountain: 1 } } },
      { t: t('„Заедно. Рамо до рамо.“', '“Together. Shoulder to shoulder.”'), to: 'c9a', fx: { bond: 1 } }
    ]
  }
}

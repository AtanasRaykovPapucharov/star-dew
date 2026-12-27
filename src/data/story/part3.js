const t = (bg, en) => ({ bg, en })

export default {
  // ───────────── 9 · НЕДА ─────────────
  c9a: {
    ch: 9, art: 'stillkar', season: 'wonder',
    fx: { badge: 'stillkar', seeds: 1 },
    text: t([
      'Излизаме и аз забравям да издишам.',
      'Три върха, а между тях езеро, кръгло като монета. На източния бряг цъфтят череши. На южния зрее жито, което никой не е сял. На западния листата падат, без да свършват, а на северния вали сняг. Нагоре. Снежинките се вдигат от земята и се връщат в небето, сякаш са си забравили нещо.',
      'В езерото посред бял ден се виждат звезди. Поглеждам нагоре – няма ги. Поглеждам надолу – там са.',
      'Мармот изсвирва три ноти. Аз му отвръщам. Той повтаря моите и добавя една.',
      '„Томас казваше“, обажда се Лаура и гласът ѝ е на дете, „че тук годината се прибира, когато я няма навън.“'
    ], [
      'We step out and I forget to breathe out.',
      'Three peaks, and between them a lake as round as a coin. On the eastern shore cherries are in blossom. On the southern, wheat is ripening that nobody sowed. On the western, leaves are falling and never run out, and on the northern it is snowing. Upwards. The flakes lift off the ground and go back to the sky as if they had forgotten something.',
      'In the lake, in broad daylight, you can see stars. I look up: they’re not there. I look down: there they are.',
      'A marmot whistles three notes. I answer. It repeats mine and adds one.',
      '“Thomas used to say,” says Laura, and her voice is a child’s, “that this is where the year goes home when it isn’t out.”'
    ]),
    choices: [
      { t: t('Тръгвам по снега, който вали нагоре', 'Walk into the snow that falls upwards'), to: 'c9b' },
      { t: t('Тръгвам под безкрайните листа', 'Walk under the endless leaves'), to: 'c9c' },
      { need: { item: 'notebook' }, t: t('Вадя празните листове и рисувам, докато още е тук', 'Take out the blank pages and draw while it is still here'), to: 'c9d', fx: { xp: { observe: 3 } } },
      { t: t('Клякам до мъха, който свети под стъпките ни', 'Crouch by the moss that glows under our steps'), to: 'c9d' }
    ]
  },
  c9b: {
    ch: 9, art: 'snowup', season: 'winter',
    fx: { xp: { mountain: 1 } },
    text: t([
      'Под нозете ми снегът изтънява. Всяка снежинка, която се вдига, оставя мъничка дупка с формата си, и през дупките пониква трева.',
      'Протягам ръка. Снежинките минават през пръстите ми отдолу нагоре и за миг ми е леко, сякаш и аз съм била нечия тежест, която някой е решил да пусне.',
      'На един камък е седнал заек, наполовина бял, наполовина кафяв. Явно и той още не е решил.'
    ], [
      'The snow thins under my feet. Each flake that rises leaves a tiny hole of its own shape, and through the holes grass comes up.',
      'I hold out my hand. The flakes pass between my fingers from below, and for a moment I feel light, as if I too had been somebody’s weight that somebody decided to let go.',
      'On a stone sits a hare, half white, half brown. Clearly he hasn’t decided yet either.'
    ]),
    choices: [{ t: t('Слънцето залязва. Брегът започва да свети', 'The sun sets. The shore begins to glow'), to: 'c9e' }]
  },
  c9c: {
    ch: 9, art: 'leaves', season: 'autumn',
    fx: { str: 3, flag: 'stone' },
    text: t([
      'Листата падат, но по клоните не намаляват. Хващам едно. На него, ситно като почерк, са изписани жилки, които приличат на карта на долината. Хващам друго – друга карта.',
      'Под дървото има ябълки. Малки, ръбати, кисели, после сладки, после пак кисели. Козата изяжда седем и за пръв път изглежда доволна от човечеството.',
      'Слагам в джоба си един плосък бял камък. За Флориан.'
    ], [
      'The leaves fall, but there are no fewer on the branches. I catch one. On it, fine as handwriting, run veins like a map of the valley. I catch another: another map.',
      'Under the tree there are apples. Small, knobbly, sour, then sweet, then sour again. The goat eats seven and for the first time looks pleased with humanity.',
      'I put a flat white stone in my pocket. For Florian.'
    ]),
    choices: [{ t: t('Слънцето залязва. Брегът започва да свети', 'The sun sets. The shore begins to glow'), to: 'c9e' }]
  },
  c9d: {
    ch: 9, art: 'moss', season: 'wonder',
    fx: { xp: { observe: 2 }, bond: 1 },
    text: t([
      'Натискам мъха с палец и отпечатъкът ми остава там, осветен отвътре. Лаура стъпва до мен. Две светещи следи, голяма и малка.',
      'После ги виждам. По-нататък има още следи, бледи, почти угаснали. Едни големи. И едни точно колкото моите.',
      'Лаура също ги вижда. Сяда на земята, просто така, и слага длан до по-малката. „Девет години“, казва. „И още светят.“'
    ], [
      'I press the moss with my thumb and my print stays there, lit from inside. Laura steps beside me. Two glowing tracks, a big one and a small one.',
      'Then I see them. Further on there are more tracks, pale, almost gone out. One pair big. And one pair exactly the size of mine.',
      'Laura sees them too. She sits down on the ground, just like that, and lays her palm beside the smaller one. “Nine years,” she says. “And still glowing.”'
    ]),
    choices: [{ t: t('Слънцето залязва. Брегът започва да свети', 'The sun sets. The shore begins to glow'), to: 'c9e' }]
  },
  c9e: {
    ch: 9, art: 'stones', season: 'night',
    text: t([
      'Дванайсети август. Звездите падат в небето и се издигат в езерото и някъде по средата се срещат.',
      'По брега има само камъни. Чакаме. Лаура е увита в шала ми. Нищо не цъфти.',
      '„Казва се истината на глас“, напомням. „Така пише Лука.“ Мълчим и двете. Оказва се, че да изкачиш две хиляди и петстотин метра е по-лесната част.',
      'Нещо в гърлото ми се е свило на топка от януари насам.'
    ], [
      'The twelfth of August. The stars fall in the sky and rise in the lake, and somewhere halfway they meet.',
      'On the shore there are only stones. We wait. Laura is wrapped in my scarf. Nothing blooms.',
      '“You say the truth aloud,” I remind her. “That’s what Luka wrote.” We are both silent. It turns out that climbing two and a half thousand metres is the easy part.',
      'Something in my throat has been curled into a ball since January.'
    ]),
    choices: [
      { t: t('„Баба Ружа почина през януари.“', '“Baba Ruža died in January.”'), roll: { skill: 'heart', dc: 7 }, ok: 'c9f', fail: 'c9g' },
      { t: t('Вадя неизпратените писма и ги слагам на камъните', 'Take out the unsent letters and lay them on the stones'), to: 'c9f', fx: { flag: 'letters' } }
    ]
  },
  c9f: {
    ch: 9, art: 'stardew', season: 'night',
    fx: { bond: 2, xp: { heart: 2 }, herb: 'stardew' },
    text: t([
      '„Баба Ружа почина през януари“, казвам. „Мама и татко отидоха на погребението. Аз останах, защото имах контролно по немски. Не съм казала на никого тук. Пиша ѝ всяка неделя и не пускам писмата. Ако спра да пиша, ще стане истина.“',
      'Гласът ми излиза на парчета. Но излиза.',
      'Камъкът до коляното ми се пропуква. Без звук. Осем сребърни листчета се разтварят, а в средата им стои капка светлина, като сълза, която се е отказала да падне.',
      'Лаура не казва, че съжалява. Казва: „Разкажи ми я.“ И аз ѝ я разказвам, докато небето се обърне.'
    ], [
      '“Baba Ruža died in January,” I say. “Mum and Dad went to the funeral. I stayed because I had a German test. I haven’t told anyone here. I write to her every Sunday and I don’t post the letters. If I stop writing, it will become true.”',
      'My voice comes out in pieces. But it comes out.',
      'The stone by my knee cracks. Without a sound. Eight silver petals open, and in the middle of them stands a drop of light, like a tear that has decided not to fall.',
      'Laura doesn’t say she is sorry. She says: “Tell me about her.” And I tell her, until the sky has turned round.'
    ]),
    choices: [
      { t: t('Протягам ръка да я откъсна – за мама, за всички', 'Reach out to pick it: for Mum, for everyone'), to: 'c10b', fx: { flag: 'picked' } },
      { t: t('Оставям я да си свети', 'Let it glow where it is'), to: 'c10a', fx: { flag: 'left', badge: 'left', bond: 1, xp: { gather: 2 } } }
    ]
  },
  c9g: {
    ch: 9, art: 'stones', season: 'night',
    fx: { bond: 1, xp: { heart: 1 } },
    text: t([
      'Отварям уста. „Баба...“ И нататък няма думи. Само въздух.',
      'Лаура не ме кара. Слага ръка на гърба ми, между лопатките, там, където баба я слагаше, когато се давех с кисело мляко.',
      'И тогава излиза. Не като изречение. Като вода. Плача на глас, на сръбски, с хълцане, пред една коза и три върха. По средата някъде се чуват думите „почина“ и „януари“, и „не отидох“.',
      'Когато си избърсвам очите, думите са се подредили сами. Чакат ме.'
    ], [
      'I open my mouth. “Baba...” And after that there are no words. Only air.',
      'Laura doesn’t push me. She lays a hand on my back, between the shoulder blades, where Baba used to put hers when I choked on yoghurt.',
      'And then it comes. Not as a sentence. As water. I cry out loud, in Serbian, with hiccups, in front of one goat and three peaks. Somewhere in the middle you can hear the words “died” and “January” and “I didn’t go”.',
      'When I wipe my eyes, the words have lined up by themselves. They are waiting for me.'
    ]),
    choices: [{ t: t('Казвам ги пак, този път цели', 'I say them again, whole this time'), to: 'c9f' }]
  },

  // ───────────── 10 · ЛАУРА ─────────────
  c10a: {
    ch: 10, art: 'stardew', season: 'night',
    text: t([
      'Тя прибра ръката си. „Не е моя“, каза. Цяло лято правила и ето че правилото си беше намерило дом.',
      'Тогава дойде моят ред. Мислех, че вече съм казала истината, онази, за бурканите. Но цветето до мен остана камък. Значи е имало още нещо отдолу.',
      '„Сърдя им се“, рекох. И се уплаших от гласа си. „На Томас и на Лука. Че тръгнаха без мен. Че ме оставиха да слагам масата. Девет години се правя, че съм виновна, защото е по-лесно, отколкото да съм изоставена.“'
    ], [
      'She drew back her hand. “It isn’t mine,” she said. A whole summer of rules, and here the rule had found itself a home.',
      'Then it was my turn. I thought I had already told the truth, the one about the jars. But the flower beside me stayed a stone. So there was something more underneath.',
      '“I am angry with them,” I said. And my own voice frightened me. “With Thomas and Luka. For going without me. For leaving me to lay the table. For nine years I have pretended to be guilty, because it is easier than being left.”'
    ]),
    choices: [{ t: t('Камъкът се пропуква', 'The stone cracks'), to: 'c10c', fx: { bond: 1 } }]
  },
  c10b: {
    ch: 10, art: 'stones', season: 'night',
    text: t([
      'Щом стъблото се отдели, светлината угасна. В дланта ѝ остана сива прашинка. Неда я гледаше, сякаш сама себе си беше угасила.',
      '„Исках да го занеса на мама“, прошепна. „На всички.“',
      '„Знам“, казах. „И аз цял живот искам да нося в буркан неща, които не се носят.“ После ѝ показах брега: още десет камъка чакаха. Не беше счупила света. Почти никога не успяваме.',
      'И понеже някой трябваше да ги събуди, проговорих аз. „Сърдя им се. На Томас и на Лука. Че тръгнаха без мен. Девет години се правя на виновна, защото е по-лесно, отколкото да съм изоставена.“'
    ], [
      'As soon as the stem parted, the light went out. In her palm lay a grey speck of dust. Neda looked at it as if she had put herself out.',
      '“I wanted to take it to Mum,” she whispered. “To everyone.”',
      '“I know,” I said. “All my life I too have wanted to carry in a jar things that cannot be carried.” Then I showed her the shore: ten more stones were waiting. She had not broken the world. We hardly ever manage to.',
      'And since someone had to wake them, I spoke. “I am angry with them. With Thomas and Luka. For going without me. For nine years I have pretended to be guilty, because it is easier than being left.”'
    ]),
    choices: [{ t: t('Камъкът се пропуква', 'The stone cracks'), to: 'c10c', fx: { bond: 1 } }]
  },
  c10c: {
    ch: 10, art: 'letter', season: 'night',
    text: t([
      'Цветето се разтвори и освети онова, което беше стояло зад него: купчинка камъни, наредени от човешка ръка, а вътре – кутия от бисквити. Нашата кутия. Мислех, че съм я загубила.',
      'Вътре имаше лист. Почеркът на Лука, с неговите правописни грешки.',
      '„Мамо! Ако четеш това, значи сме те довели и изненатата е станала. На 14 октомври с татко отиваме в Кур. Поръчяхме ти ИСТИНСКА лупа за билки, с надпис. Ще ти кажем, че отиваме за зимни гуми. Татко вика, че ти сигурно ще ни пратиш и за нещо друго, и ще се смеем цял път.“',
      'Прочетох го три пъти. На четвъртия вече не виждах буквите. „Те щяха да тръгнат“, каза Неда много тихо. „И без бурканите. Щяха да тръгнат – и щяха да се смеят.“'
    ], [
      'The flower opened and lit what had been standing behind it: a small heap of stones, laid by a human hand, and inside, a biscuit tin. Our tin. I thought I had lost it.',
      'In it was a sheet of paper. Luka’s handwriting, with his own spelling.',
      '“Mum! If you are reading this then we have brought you here and the suprise worked. On 14 October Dad and me are going to Chur. We orderd you a REAL herb lens with writing on it. We’ll tell you we are going for winter tyres. Dad says you’ll be sure to send us for something else too, and we will laugh all the way.”',
      'I read it three times. By the fourth I could no longer see the letters. “They would have gone,” said Neda very quietly. “Even without the jars. They would have gone, and they would have been laughing.”'
    ]),
    choices: [
      { t: t('Изричам имената им към езерото', 'Say their names to the lake'), to: 'c10d', fx: { bond: 1, flag: 'names' } },
      { t: t('Смея се. За пръв път – заедно с тях', 'Laugh. For the first time, together with them'), to: 'c10d', fx: { bond: 1, flag: 'laughed' } }
    ]
  },
  c10d: {
    ch: 10, art: 'bloom', season: 'night',
    text: t([
      { if: 'names', p: '„Томас“, казах. „Лука.“ Езерото ги повтори, но не като ехо. Като някой, който се обръща, щом го повикаш. По целия бряг камъните започнаха да се разтварят.' },
      { if: 'laughed', p: 'Смехът ми излезе ръждясал, после не съвсем, после изобщо не. Неда се разсмя, защото аз се смеех, и козата изблея. По целия бряг камъните започнаха да се разтварят.' },
      'Радиостанцията изпращя в седем сутринта. Не беше Драган. Беше Бюлер и не поздрави.',
      '„Лаура, седем души са в кабинета ми. Повръщат, пулсът им е бавен. Снощи на празника са пили горчива лимонада. От корени. Хората казват...“ Замълча. „Казват, че корените са твои.“',
      '„Нямам никакви корени“, рекох. „Кой я е правил?“',
      '„Не знам. Но едно от децата е Флориан.“'
    ], [
      { if: 'names', p: '“Thomas,” I said. “Luka.” The lake repeated them, but not like an echo. Like someone who turns round when you call. All along the shore the stones began to open.' },
      { if: 'laughed', p: 'My laugh came out rusty, then not quite, then not at all. Neda laughed because I was laughing, and the goat bleated. All along the shore the stones began to open.' },
      'The radio crackled at seven in the morning. It was not Dragan. It was Bühler, and he did not say hello.',
      '“Laura, I have seven people in my surgery. They are vomiting, their pulse is slow. Last night at the fair they drank bitter lemonade. Made from roots. People are saying...” He paused. “They are saying the roots are yours.”',
      '“I have no roots at all,” I said. “Who made it?”',
      '“I don’t know. But one of the children is Florian.”'
    ]),
    choices: [
      { t: t('„Неда, ти си по-бърза. Тичай. Аз идвам след теб.“', '“Neda, you are faster. Run. I am right behind you.”'), to: 'c11a', fx: { bond: 1, flag: 'sentAhead' } },
      { need: { item: 'compass' }, t: t('„Компасът на Лука. Право надолу, и двете.“', '“Luka’s compass. Straight down, both of us.”'), to: 'c11a', fx: { bond: 2, xp: { mountain: 2 } } },
      { t: t('„Слизаме заедно. Козята пътека е по-къса.“', '“We go down together. The goat track is shorter.”'), roll: { skill: 'mountain', dc: 8 }, ok: 'c11a', fail: 'c11b' }
    ]
  },

  // ───────────── 11 · НЕДА ─────────────
  c11a: {
    ch: 11, art: 'clinic', season: 'summer',
    text: t([
      'Слизам за четири часа. Пътеводителят пише шест и половина, но той не познава никого в кабинета.',
      { ifNot: ['sentAhead'], p: 'Под гората Лаура спира и се хваща за бедрото. „Тичай“, казва. „Аз ще дойда.“' },
      'Пред лекарската врата стои половината градче. Разтварят се, за да мина, но не от учтивост. „Това е момичето на билкарката“, казва някой. Вчера бях момичето от пекарната.',
      'Вътре Флориан е с цвят на стар сняг. Доктор Бюлер е свалил очилата си, а това прави само когато е зле. „Бурята отнесе пътя и линейките заобикалят през прохода. Хеликоптерът чака мъглата да се вдигне. Токсикологията пита едно: какво е растението? От това зависи какво да им даваме.“',
      'На стола седи дядо Уели. Държи шапката си с две ръце. „Тинтява“, шепне. „Копах си тинтява преди две седмици, както баща ми. От Високото пасище. Само че тази година не беше цъфнала.“',
      'Не беше цъфнала. А ние я видяхме цялата в жълто.'
    ], [
      'I get down in four hours. The guidebook says six and a half, but the guidebook doesn’t know anyone in the surgery.',
      { ifNot: ['sentAhead'], p: 'Below the wood Laura stops and clutches her hip. “Run,” she says. “I will come.”' },
      'Half the town is standing outside the doctor’s door. They part to let me through, but not out of politeness. “That’s the herb woman’s girl,” says someone. Yesterday I was the girl from the bakery.',
      'Inside, Florian is the colour of old snow. Dr Bühler has taken off his glasses, which he only does when things are bad. “The storm took the road, so the ambulances are coming round by the pass. The helicopter is waiting for the fog to lift. Poison control asks one thing: which plant is it? What we give them depends on that.”',
      'On the chair sits Grandpa Ueli. He holds his hat in both hands. “Gentian,” he whispers. “I dug my gentian two weeks ago, like my father did. From the High Alp. Only this year it had no flowers.”',
      'No flowers. And we saw it all in yellow.'
    ]),
    choices: [{ t: t('„Дядо Уели, останали ли са листа?“', '“Grandpa Ueli, are there any leaves left?”'), to: 'c11c', fx: { xp: { observe: 1 } } }]
  },
  c11b: {
    ch: 11, art: 'clinic', season: 'summer',
    fx: { str: -2 },
    text: t([
      'Козята пътека е по-къса, ако си коза. Губим час в една осипана урва. Лаура ме бута напред: „Върви. Аз ще дойда.“',
      'Пред кабинета стои половината градче. „Това е момичето на билкарката“, казва някой. Вчера бях момичето от пекарната.',
      'Флориан е с цвят на стар сняг. Доктор Бюлер говори по телефона с токсикологията и ме пуска с поглед. „Пътят е отнесен, хеликоптерът чака мъглата да се вдигне. А те питат какво е растението. От това зависи какво да им даваме.“',
      'На стола дядо Уели мачка шапката си. „Тинтява“, шепне. „Копах си тинтява преди две седмици, както баща ми. От Високото пасище. Само че тази година не беше цъфнала.“',
      'Не беше цъфнала. А ние я видяхме цялата в жълто.'
    ], [
      'The goat track is shorter if you are a goat. We lose an hour in a crumbling gully. Laura pushes me on: “Go. I will come.”',
      'Half the town is standing outside the surgery. “That’s the herb woman’s girl,” says someone. Yesterday I was the girl from the bakery.',
      'Florian is the colour of old snow. Dr Bühler is on the phone with poison control and lets me in with a look. “The road is gone and the helicopter is waiting for the fog to lift. And they ask which plant it is. What we give them depends on that.”',
      'On the chair Grandpa Ueli is crushing his hat. “Gentian,” he whispers. “I dug my gentian two weeks ago, like my father did. From the High Alp. Only this year it had no flowers.”',
      'No flowers. And we saw it all in yellow.'
    ]),
    choices: [{ t: t('„Дядо Уели, останали ли са листа?“', '“Grandpa Ueli, are there any leaves left?”'), to: 'c11c', fx: { xp: { observe: 1 } } }]
  },
  c11c: {
    ch: 11, art: 'clinic', season: 'summer',
    text: t([
      'Останали са. Дядо Уели ги е хвърлил в компоста зад плевнята. Сестрата на Флориан тича и ги донася в кофа: увехнали, кални, но цели.',
      'В стаята става тихо. Всички гледат ръцете ми. Слагам ръкавици, защото Лаура е в главата ми. Изваждам едно стъбло и го вдигам срещу прозореца.',
      'Гледай, докато ти омръзне. После погледни пак.'
    ], [
      'There are. Grandpa Ueli threw them on the compost behind the barn. Florian’s sister runs and brings them in a bucket: wilted, muddy, but whole.',
      'The room goes quiet. Everyone is looking at my hands. I put on gloves, because Laura is in my head. I take out one stem and hold it up to the window.',
      'Look until you are bored. Then look again.'
    ]),
    trial: {
      name: t('Двете сестри', 'The two sisters'), skill: 'observe', pass: 3, ok: 'c11d', fail: 'c11e',
      qs: [
        { q: t('Как са подредени листата на тинтявата?', 'How are the leaves of gentian arranged?'), o: [t('Две по две, едно срещу друго', 'In pairs, facing each other'), t('Едно по едно нагоре по стъблото', 'One by one up the stem'), t('В розетка от перести листа', 'In a rosette of feathery leaves')], a: 0, why: t('Тинтявата е със срещуположни листа.', 'Gentian has opposite leaves.') },
        { q: t('На стъблото от кофата листата вървят едно по едно, надиплени и мъхести отдолу. Кое е растението?', 'On the stem from the bucket the leaves go one by one, pleated and downy beneath. Which plant is it?'), o: [{ herb: 'gentian' }, { herb: 'hellebore' }, { herb: 'arnica' }], a: 1, why: t('Бяла чемерика: едно по едно.', 'White hellebore. One by one.') },
        { q: t('Какво казваш на токсикологията?', 'What do you tell poison control?'), o: [t('„Сигурно е тинтява, дядо Уели я познава.“', '“Probably gentian, Grandpa Ueli knows it.”'), t('„Бяла чемерика, корен, във вода и захар. Пили са снощи около девет.“', '“White hellebore, root, in water and sugar. They drank it about nine last night.”'), t('„Нещо зелено.“', '“Something green.”')], a: 1, why: t('Какво, колко, кога – това им трябва.', 'What, how much, when: that is what they need.') },
        { q: t('Леля на Флориан носи мляко „да измие отровата“. Ти:', 'Florian’s aunt brings milk “to wash out the poison”. You:'), o: [t('ѝ благодаря и спирам чашата – нищо без лекаря', 'thank her and stop the glass: nothing without the doctor'), t('му го давам, няма да навреди', 'give it to him, it can’t hurt')], a: 0, why: t('При отравяне не се дава нищо през устата без указание.', 'In poisoning nothing goes in by mouth without instructions.') }
      ]
    }
  },
  c11d: {
    ch: 11, art: 'helicopter', season: 'summer',
    fx: { badge: 'saver', bond: 1, seeds: 2, xp: { observe: 2 }, flag: 'saved' },
    text: t([
      '„Едно по едно“, казвам. Броя на глас, за да чуят всички. „Едно. По. Едно. Не е тинтява. Бяла чемерика е.“',
      'Доктор Бюлер повтаря думите ми в слушалката, на латински. Veratrum album. От другата страна някой издиктува нещо бързо и той вече пълни спринцовка. „Сега знаем“, казва ми. „Преди пет минути не знаехме.“',
      'Мъглата се вдига. Качват Флориан в хеликоптера. Мониторът до него пише малки зелени планини, първо равни, после по-високи. „Трънка“, промърморва той, като минават край мен. Произнася го с моя акцент.',
      'Обръщам се. На вратата стои Лаура, подпряна на рамката, кална до коленете. Не казва нищо. Само вдига два пръста, един до друг. Две по две.'
    ], [
      '“One by one,” I say. I count aloud so everyone can hear. “One. By. One. It isn’t gentian. It’s white hellebore.”',
      'Dr Bühler repeats my words into the phone in Latin. Veratrum album. At the other end someone dictates something quickly and he is already filling a syringe. “Now we know,” he tells me. “Five minutes ago we didn’t.”',
      'The fog lifts. They carry Florian to the helicopter. The monitor beside him draws small green mountains, flat at first, then higher. “Blackthorn,” he mumbles as they pass me. He says it in my accent.',
      'I turn round. In the doorway stands Laura, leaning on the frame, muddy to the knees. She says nothing. She only raises two fingers side by side. Two by two.'
    ]),
    choices: [{ t: t('Отвън гласовете не стихват', 'Outside, the voices do not die down'), to: 'c12a' }]
  },
  c11e: {
    ch: 11, art: 'helicopter', season: 'summer',
    fx: { bond: 1, xp: { observe: 1, heart: 1 } },
    text: t([
      'Главата ми е празна. Листата са увехнали, всичко е зелено, всичко е кал. „Не съм сигурна“, казвам на глас. Трудно е да го кажеш пред половин град.',
      '„Това е най-доброто изречение, което чух днес“, обажда се някой от вратата. Лаура, подпряна на рамката, кална до коленете. „Брой ги, Неда. Просто ги брой.“',
      'Броя. Едно. После едно. После едно. „Не са две по две“, казвам. „Едно по едно са. Чемерика!“',
      'Доктор Бюлер вече го повтаря в слушалката. Мъглата се вдига и качват Флориан в хеликоптера. Мониторът до него пише малки зелени планини, които постепенно стават по-високи.'
    ], [
      'My head is empty. The leaves are wilted, everything is green, everything is mud. “I’m not sure,” I say aloud. It is hard to say in front of half a town.',
      '“That is the best sentence I have heard today,” says someone from the door. Laura, leaning on the frame, muddy to the knees. “Count them, Neda. Just count them.”',
      'I count. One. Then one. Then one. “They’re not two by two,” I say. “They’re one by one. Hellebore!”',
      'Dr Bühler is already repeating it into the phone. The fog lifts and they carry Florian to the helicopter. The monitor beside him draws small green mountains that slowly grow taller.'
    ]),
    choices: [{ t: t('Отвън гласовете не стихват', 'Outside, the voices do not die down'), to: 'c12a' }]
  },

  // ───────────── 12 · ЛАУРА ─────────────
  c12a: {
    ch: 12, art: 'hall', season: 'autumn',
    text: t([
      'И седмината оздравяха. Флориан последен, защото беше пил две чаши, за да се направи на мъж. Тогава на градчето му остана време да търси виновен.',
      'Събраха се в салона на общината. Кметицата, госпожа Фрай, почука с молив по чаша. „Въпросът е дали е редно на билото да се... практикува.“',
      'Някой каза, че билките са опасни. Друг – че откакто съм сама, не съм наред. Трети – че щом съм учила чуждото дете, сигурно съм учила и Уели.',
      'Уели седеше на първия ред и гледаше в шапката си. Знаех какво е да носиш вина, която те премазва. Можех да мълча. Умея го отлично.'
    ], [
      'All seven recovered. Florian last, because he had drunk two glasses to look like a man. Then the town had time to look for someone to blame.',
      'They gathered in the town hall. The mayor, Mrs Frei, tapped a glass with a pencil. “The question is whether it is proper for this to be... practised on the ridge.”',
      'Someone said herbs are dangerous. Another, that since I have been alone I am not right. A third, that if I had been teaching that foreign child, I had surely taught Ueli too.',
      'Ueli sat in the front row and looked into his hat. I knew what it is to carry a guilt that crushes you. I could have kept silent. I am excellent at it.'
    ]),
    choices: [
      { t: t('Ставам и говоря', 'Stand up and speak'), roll: { skill: 'heart', dc: 8 }, ok: 'c12b', fail: 'c12c', fx: { flag: 'spoke' } },
      { t: t('Отивам при Уели и сядам до него', 'Go to Ueli and sit down beside him'), to: 'c12c', fx: { flag: 'satUeli', bond: 1 } }
    ]
  },
  c12b: {
    ch: 12, art: 'hall', season: 'autumn',
    fx: { bond: 1 },
    text: t([
      '„Имате право“, казах. Това ги накара да млъкнат. „Билките са опасни. Затова девет години мълчанието ми беше по-опасно от тях. Уели е копал там, където баща му е копал, и никой не му е казал, че очите му вече не са същите. Аз знаех кое къде расте. И си мълчах горе, с моите буркани.“',
      'Погледнах към вратата. Неда стоеше там между майка си и баща си.',
      '„Това дете дойде тук преди две години и вие се смеехте на думите му. Седем души са живи, защото тя може да брои до едно.“'
    ], [
      '“You are right,” I said. That silenced them. “Herbs are dangerous. That is why for nine years my silence was more dangerous than they are. Ueli dug where his father dug, and nobody told him his eyes are no longer the same. I knew what grows where. And I kept quiet up there with my jars.”',
      'I looked towards the door. Neda was standing there between her mother and father.',
      '“This child came here two years ago and you laughed at her words. Seven people are alive because she can count to one.”'
    ]),
    choices: [{ t: t('Уели се изправя', 'Ueli gets to his feet'), to: 'c12d' }]
  },
  c12c: {
    ch: 12, art: 'hall', season: 'autumn',
    fx: { bond: 1 },
    text: t([
      { if: 'spoke', p: 'Станах и думите ми свършиха при второто изречение. Стоях пред деветдесет души с отворена уста. Тогава вратата се отвори и по дървения под изтракаха детски обувки.' },
      { if: 'satUeli', p: 'Седнах до него и сложих ръката си върху шапката му. Не казах нищо. Той се разтрепери. Салонът утихна, защото никой не знаеше какво означава това. Тогава вратата се отвори и по дървения под изтракаха детски обувки.' },
      '„Казвам се Неда Петрович“, рече Неда. Качи се на един стол, без да пита. „Говоря с акцент, ще ви се наложи да внимавате.“ Вдигна два стръка, увити в хартия. „Това е тинтява. Това е чемерика. Който ги различи от мястото си, може да се кара на Лаура.“',
      'Никой не ги различи. В салона беше много тихо.'
    ], [
      { if: 'spoke', p: 'I stood up and my words ran out at the second sentence. I stood before ninety people with my mouth open. Then the door opened and a child’s shoes clattered across the wooden floor.' },
      { if: 'satUeli', p: 'I sat down beside him and laid my hand on his hat. I said nothing. He began to shake. The hall fell silent, because no one knew what it meant. Then the door opened and a child’s shoes clattered across the wooden floor.' },
      '“My name is Neda Petrović,” said Neda. She climbed on a chair without asking. “I speak with an accent, so you’ll have to pay attention.” She held up two stems wrapped in paper. “This is gentian. This is hellebore. Whoever can tell them apart from their seat may scold Laura.”',
      'Nobody could. The hall was very quiet.'
    ]),
    choices: [{ t: t('Уели се изправя', 'Ueli gets to his feet'), to: 'c12d' }]
  },
  c12d: {
    ch: 12, art: 'hall', season: 'autumn',
    text: t([
      '„Аз ги изкопах“, каза Уели. Гласът му се пречупи като съчка. „Аз ги сварих. На внука си ги дадох. Лаура не е виновна за нищо. Преди девет години също не беше и всички го знаехме, ама никой не се качи да ѝ го каже.“',
      'Никой не помръдна. Някъде изскърца стол.',
      'Девет години бях чакала това изречение. Мислех, че когато дойде, ще ми олекне. А то дойде и видях един старец, който нямаше да спи и тази нощ.'
    ], [
      '“I dug them,” said Ueli. His voice snapped like a twig. “I boiled them. I gave them to my own grandson. Laura is not to blame for anything. Nine years ago she wasn’t either, and we all knew it, but no one climbed up to tell her.”',
      'Nobody moved. Somewhere a chair creaked.',
      'For nine years I had waited for that sentence. I thought that when it came I would feel lighter. It came, and I saw an old man who was not going to sleep that night either.'
    ]),
    choices: [
      { t: t('„Ела в събота, Уели. В седем. Не обичам да чакам.“', '“Come on Saturday, Ueli. At seven. I do not like waiting.”'), to: 'c12e', fx: { bond: 1, flag: 'forgave' } },
      { t: t('Кимвам му. За повече още не съм готова', 'Nod to him. I am not ready for more yet'), to: 'c12e', fx: { flag: 'nodded' } }
    ]
  },
  c12e: {
    ch: 12, art: 'luka', season: 'autumn',
    text: t([
      { if: 'forgave', p: 'В събота Уели дойде в седем без четвърт. Зад него вървяха Флориан, госпожа Аебли, хлебарят Урс и още единайсет души. Козата ги преброи с неодобрение.' },
      { ifNot: ['forgave'], p: 'Флориан дойде още в събота. После госпожа Аебли. После Урс. Уели се появи чак на третата седмица и остана до оградата. На четвъртата му изнесох стол.' },
      'В кухнята нямаше място. Застанах пред скърцащата врата с ключа в ръка. Неда не каза нищо. Умее да чака.',
      'Отключих. Отворихме прозореца на Лука и вятърът разлюля картата на звездите. „Тук ще е класната стая“, казах. „Бурканът с перата остава.“'
    ], [
      { if: 'forgave', p: 'On Saturday Ueli came at a quarter to seven. Behind him walked Florian, Ms Aebli, Urs the baker and eleven more. The goat counted them with disapproval.' },
      { ifNot: ['forgave'], p: 'Florian came that very Saturday. Then Ms Aebli. Then Urs. Ueli turned up only in the third week and stayed by the fence. In the fourth I carried a chair out to him.' },
      'There was no room in the kitchen. I stood before the creaking door with the key in my hand. Neda said nothing. She knows how to wait.',
      'I unlocked it. We opened Luka’s window and the wind rocked the star chart. “This will be the classroom,” I said. “The jar of feathers stays.”'
    ]),
    choices: [{ t: t('Идва октомври', 'October comes'), to: 'c13a', fx: { bond: 1 } }]
  },

  // ───────────── 13 · НЕДА ─────────────
  c13a: {
    ch: 13, art: 'hearth', season: 'autumn',
    text: t([
      'Четиринайсети октомври. Цяла седмица всички се правят, че не знаят коя дата е. Аз знам.',
      'Вчера с татко ходихме до Кур. Казах, че отиваме за зимни гуми. В малкия магазин на оптика старецът дълго търси в едно чекмедже. „Девет години“, каза. „Жена ми все викаше да го изхвърля. Аз ѝ виках: някой ще дойде.“',
      'Сега пакетчето е в джоба ми и тежи повече от камък. А Лаура е строга като понеделник. На масата е наредила стръкове, листа и корени.',
      '„Последен изпит“, казва. „После вече няма да съм ти учителка.“',
      '„А какво?“',
      '„Първо изпитът.“'
    ], [
      'The fourteenth of October. All week everyone has been pretending not to know what date it is. I know.',
      'Yesterday Dad and I went to Chur. I said we were going for winter tyres. In the optician’s little shop the old man searched a drawer for a long time. “Nine years,” he said. “My wife kept telling me to throw it out. I kept telling her: someone will come.”',
      'Now the small parcel is in my pocket and weighs more than a stone. And Laura is as strict as a Monday. She has laid out stems, leaves and roots on the table.',
      '“The last exam,” she says. “After this I will no longer be your teacher.”',
      '“What will you be, then?”',
      '“First, the exam.”'
    ]),
    trial: {
      name: t('Последният изпит', 'The last exam'), skill: 'observe', pass: 5, retry: true, ok: 'c13b', fail: 'c13c',
      qs: [
        { q: t('Кое от тези растения изкопаваме в планината заради корена?', 'Which of these do we dig up on the mountain for its root?'), o: [{ herb: 'gentian' }, { herb: 'valerian' }, t('Никое. Защитените и редките остават там', 'None. The protected and the rare stay where they are')], a: 2, why: t('Коренът е целият живот на растението.', 'The root is the plant’s whole life.') },
        { q: t('Коя билка, накисната в зехтин, помага на кожата?', 'Which herb helps the skin when steeped in olive oil?'), o: [{ herb: 'calendula' }, { herb: 'icelandmoss' }, { herb: 'juniper' }], a: 0, why: t('Невен, едно към десет.', 'Marigold, one to ten.') },
        { q: t('Коя е лайката?', 'Which is the chamomile?'), o: [{ herb: 'yarrow' }, { herb: 'chamomile' }, { herb: 'ladysmantle' }], a: 1, why: t('Жълт конус, кух отвътре.', 'A yellow cone, hollow inside.') },
        { q: t('Запарката от мащерка стои непохлупена. Какво губим?', 'The thyme infusion stands uncovered. What do we lose?'), o: [t('Нищо', 'Nothing'), t('Летливото масло – най-ценното', 'The volatile oil, the best part'), t('Захарта', 'The sugar')], a: 1, why: t('Каквото ухае из стаята, вече не е в чашата.', 'What you smell in the room is no longer in the cup.') },
        { q: t('Кой плод е пълен с власинки, та прецеждаме чая му през кърпа?', 'Which fruit is full of hairs, so we strain its tea through a cloth?'), o: [{ herb: 'rosehip' }, { herb: 'bilberry' }, { herb: 'elder' }], a: 0, why: t('Власинките на шипката дразнят гърлото.', 'Rosehip hairs irritate the throat.') },
        { q: t('Човек иска билка за болка, която го буди всяка нощ от месец. Ти:', 'Someone wants a herb for a pain that has woken them every night for a month. You:'), o: [t('правиш по-силна запарка', 'make a stronger infusion'), t('първо го пращаш на лекар', 'send them to a doctor first'), t('даваш две билки наведнъж', 'give two herbs at once')], a: 1, why: t('Билката може да заглуши сигнал, който трябва да се чуе.', 'A herb can muffle a signal that needs to be heard.') },
        { q: t('И последно. Кое е най-важното, което носи билкарят?', 'And last. What is the most important thing a herbalist carries?'), o: [t('Нож', 'A knife'), t('Кошница', 'A basket'), t('Две уши и време', 'Two ears and time')], a: 2, why: t('Лаура кима, преди да съм довършила.', 'Laura nods before I have finished.') }
      ]
    }
  },
  c13c: {
    ch: 13, art: 'hearth', season: 'autumn',
    text: t([
      '„Не още“, казва Лаура и събира стръковете.',
      'Гърлото ми се стяга. Тя слага пред мен чаша чай и чиния сладки. „Знаеш ли колко пъти се явявах аз пред моята учителка? Четири. На третия нарекох живовляка „салата“. Тя ме накара да го ям цяла седмица.“',
      'Пием. Дъждът барабани по покрива. После тя пак нарежда стръковете, в друг ред.',
      '„Пак“, казва. „Имаме време.“'
    ], [
      '“Not yet,” says Laura and gathers up the stems.',
      'My throat tightens. She puts a cup of tea and a plate of biscuits in front of me. “Do you know how many times I sat before my own teacher? Four. The third time I called plantain ‘salad’. She made me eat it for a week.”',
      'We drink. The rain drums on the roof. Then she lays out the stems once more, in a different order.',
      '“Again,” she says. “We have time.”'
    ]),
    choices: [{ t: t('Започвам отначало', 'Start again'), to: 'c13a' }]
  },
  c13b: {
    ch: 13, art: 'lens', season: 'autumn',
    fx: { seeds: 2, xp: { heart: 2, prepare: 2 } },
    text: t([
      'Тя мълчи дълго. После сваля от гвоздея престилка, моят размер, с пришит джоб. На джоба има два стръка, избродирани един до друг. Две по две.',
      '„Вече не съм ти учителка“, казва. „Аз съм на петдесет и осем. На моите години човек си търси компания за работа.“',
      'Сега е моментът. Слагам пакетчето на масата. „И аз имам нещо. Не е от мен. Само го взех.“',
      'Лупа. Месингова, с дървена дръжка. По ръба, със ситни букви: „На мама, която вижда всичко. Т. и Л.“',
      'Лаура я държи срещу светлината. През стъклото окото ѝ е огромно и мокро, и зелено.'
    ], [
      'She is silent for a long time. Then she takes an apron off its nail, my size, with a pocket sewn on. On the pocket two stems are embroidered side by side. Two by two.',
      '“I am no longer your teacher,” she says. “I am fifty-eight. At my age one looks for company at work.”',
      'Now is the moment. I put the small parcel on the table. “I have something too. It isn’t from me. I only fetched it.”',
      'A lens. Brass, with a wooden handle. Around the rim, in tiny letters: “For Mum, who sees everything. T. and L.”',
      'Laura holds it up to the light. Through the glass her eye is huge and wet and green.'
    ]),
    choices: [{ t: t('Отвън пада първият сняг', 'Outside, the first snow falls'), to: 'ending' }]
  },

  // ───────────── 14 · ЛАУРА ─────────────
  c14a: {
    ch: 14, art: 'feast', season: 'winter', ending: 'garden',
    fx: { badge: 'end' },
    text: t([
      'Първият сняг падна същата вечер. Сложих масата. Ръката ми извади чиниите сама, както винаги, и после ги погледнах: три.',
      '„Една за мен“, каза Неда. „Една за вас. За кого е третата?“',
      { if: 'stone', p: 'На вратата се почука. Милена, с хляб. Зад нея Драган. Зад него Флориан с белия камък на врата си, и Уели с шапка в ръце. Трябваха ни още чинии. Не знаех, че имам толкова.' },
      { ifNot: ['stone'], p: 'На вратата се почука. Милена, с хляб. Зад нея Драган. Зад него Флориан с кутия сладки, и Уели с шапка в ръце. Трябваха ни още чинии. Не знаех, че имам толкова.' },
      'По-късно Неда излезе да нахрани козата и ме извика с особен глас. Край кладенеца, където бяхме изтърсили раниците, един камък се беше пропукал. Осем сребърни листчета. Бяхме оставили цветето там, горе. А то беше слязло само.',
      '„Лаура“, каза тя. „Кой е казал истината?“',
      'Помислих. После казах онова, което от месеци стоеше на езика ми като бучка захар. „Обичам те, дете.“ Снегът около цветето заваля нагоре. „И аз ви обичам“, каза Неда. „Отдавна. Чаках ви да си научите урока.“'
    ], [
      'The first snow fell that same evening. I laid the table. My hand took down the plates by itself, as always, and then I looked at them: three.',
      '“One for me,” said Neda. “One for you. Who is the third for?”',
      { if: 'stone', p: 'There was a knock. Milena, with bread. Behind her Dragan. Behind him Florian, with the white stone round his neck, and Ueli, hat in hand. We needed more plates. I had not known I had so many.' },
      { ifNot: ['stone'], p: 'There was a knock. Milena, with bread. Behind her Dragan. Behind him Florian, with a tin of biscuits, and Ueli, hat in hand. We needed more plates. I had not known I had so many.' },
      'Later Neda went out to feed the goat and called me in a strange voice. By the well, where we had shaken out our rucksacks, a stone had cracked. Eight silver petals. We had left the flower up there. And it had come down by itself.',
      '“Laura,” she said. “Who told the truth?”',
      'I thought. Then I said what had been sitting on my tongue for months like a lump of sugar. “I love you, child.” Around the flower the snow began to fall upwards. “I love you too,” said Neda. “I have for ages. I was waiting for you to do your homework.”'
    ]),
    end: true
  },
  c14b: {
    ch: 14, art: 'feast', season: 'winter', ending: 'door',
    fx: { badge: 'end' },
    text: t([
      'Първият сняг падна същата вечер. Сложих масата и ръката ми пак извади три чинии. Този път не върнах третата.',
      '„За който дойде“, казах. Неда кимна, сякаш това е най-обикновеното нещо.',
      'Дойде Милена, с хляб и с Драган. После Флориан и Уели. Седяха, пиха липа и говориха на два езика и половина. Никой не каза „горката Лаура“.',
      'Вратата в дъното стоеше отворена и от стаята на Лука влизаше студен, чист въздух. На прозореца му Неда беше залепила листче с дебели букви: „СЪБОТА. В СЕДЕМ.“',
      'Когато си тръгваха, тя се върна от пътеката, прегърна ме бързо и силно, както се затваря буркан, и рече нещо на сръбски. „Какво значи?“, попитах. „Ще ви кажа другата събота“, извика тя вече отдолу.',
      'Знаех какво значи. Има думи, които се разбират по листата.'
    ], [
      'The first snow fell that same evening. I laid the table and my hand again took down three plates. This time I did not put the third one back.',
      '“For whoever comes,” I said. Neda nodded as if it were the most ordinary thing.',
      'Milena came, with bread and with Dragan. Then Florian and Ueli. They sat and drank linden tea and talked in two and a half languages. Nobody said “poor Laura”.',
      'The door at the far end stood open, and cold clean air came in from Luka’s room. On his window Neda had stuck a note in thick letters: “SATURDAY. AT SEVEN.”',
      'As they were leaving she ran back up the path, hugged me fast and hard, the way one closes a jar, and said something in Serbian. “What does it mean?” I asked. “I’ll tell you next Saturday,” she called, already below.',
      'I knew what it meant. Some words can be told by their leaves.'
    ]),
    end: true
  },
  c14c: {
    ch: 14, art: 'cabin', season: 'winter', ending: 'path',
    fx: { badge: 'end' },
    text: t([
      'Първият сняг падна същата вечер. Неда си тръгна преди мрак. Стояхме на прага и никоя не знаеше къде да си сложи ръцете.',
      '„Много мълчахме през това лято“, каза тя.',
      '„Мълчахме“, съгласих се. „Аз повече.“',
      'Гледах я как слиза. На завоя спря, извади свирката и изсвири три пъти. Това е отговорът. Значи: чух те. Прибрах се, сложих масата с две чинии вместо с три и оставих лампата на прозореца.',
      'Не всичко пораства за едно лято. Тинтявата цъфти чак след години и пак си струва да минаваш край нея всеки път.',
      'В събота, в седем без пет, козата се обърна към пътеката и задрънка.'
    ], [
      'The first snow fell that same evening. Neda left before dark. We stood on the doorstep and neither knew where to put her hands.',
      '“We were silent a lot this summer,” she said.',
      '“We were,” I agreed. “I more than you.”',
      'I watched her go down. At the bend she stopped, took out the whistle and blew three times. That is the answer. It means: I heard you. I went in, laid the table with two plates instead of three and left the lamp in the window.',
      'Not everything grows up in one summer. Gentian flowers only after years, and still it is worth walking past it every time.',
      'On Saturday, at five to seven, the goat turned to face the path and began to clank.'
    ]),
    end: true
  }
}

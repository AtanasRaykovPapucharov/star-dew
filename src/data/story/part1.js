const t = (bg, en) => ({ bg, en })

export default {
  // ───────────── 1 · НЕДА ─────────────
  c1a: {
    ch: 1, art: 'town', season: 'winter',
    text: t([
      'Казвам се Неда Петрович, на тринайсет съм и днес целият седми клас се смя на думата „трънка“.',
      'Не на самата трънка. На това как я казвам. Госпожа Аебли попита кой познава диво растение, аз вдигнах ръка и от устата ми излезе сръбски, немски и нещо, което не е нито едно от двете. Флориан Цурбухен го повтори с моя акцент. Добре го докара, между другото.',
      'Под чина стисках тетрадката на баба Ружа. Зелена корица, мирис на мащерка, рисунки на цветя и ситни букви. Баба знаеше билките на Златибор така, както другите знаят съседите си. Пиша ѝ всяка неделя. Тя не отговаря, но баба никога не си е падала по писането.',
      'Вкъщи мама кашля от три седмици. На страница дванайсета баба е нарисувала жълто цвете и под него: „Аглика. За гърди. Излиза първа, още през снега.“'
    ], [
      'My name is Neda Petrović, I am thirteen, and today the whole seventh grade laughed at the word “blackthorn”.',
      'Not at the blackthorn itself. At the way I say it. Ms Aebli asked who knew a wild plant, I put my hand up, and out came Serbian, German and something that is neither. Florian Zurbuchen repeated it in my accent. He got it rather well, by the way.',
      'Under the desk I was gripping Baba Ruža’s notebook. Green cover, smell of thyme, drawings of flowers and tiny letters. Baba knew the herbs of Zlatibor the way other people know their neighbours. I write to her every Sunday. She doesn’t answer, but Baba was never one for writing.',
      'At home Mum has been coughing for three weeks. On page twelve Baba drew a yellow flower and wrote beneath it: “Cowslip. For the chest. Comes up first, while there is still snow.”'
    ]),
    choices: [
      { t: t('Показвам тетрадката на госпожа Аебли и питам къде расте аглика', 'Show Ms Aebli the notebook and ask where cowslips grow'), to: 'c1b', fx: { xp: { heart: 1 }, flag: 'askedTeacher' } },
      { t: t('Прибирам тетрадката и тръгвам сама към планината', 'Put the notebook away and head for the mountain alone'), to: 'c1b', fx: { xp: { mountain: 1 } } }
    ]
  },
  c1b: {
    ch: 1, art: 'trail', season: 'winter',
    text: t([
      'Краят на март е, но над Оберлихт зимата още не е чула. Последната къща свършва, асфалтът също, и остава табела с три стрелки. На едната пише „Билото – 1 ч 40“. На другата нещо е надраскано с ножче: „По-бързо“.',
      { if: 'askedTeacher', p: 'Госпожа Аебли каза, че игликите излизат първо на Камбанената ливада, на южната страна. Каза и да не ходя сама. Кимнах на първото.' },
      'Небето е бяло. Не като облак, а като лист, на който някой се кани да напише нещо.',
      'Имам ябълка, шал, тетрадка и свирката, която татко ми даде, когато пристигнахме тук. „Планината не говори сръбски“, рече той. „Но свирка разбира.“'
    ], [
      'It is the end of March, but above Oberlicht winter has not heard yet. The last house stops, so does the tarmac, and what is left is a signpost with three arrows. One says “Ridge – 1 h 40”. On another someone has scratched with a penknife: “Quicker”.',
      { if: 'askedTeacher', p: 'Ms Aebli said cowslips come up first on Bell Meadow, on the south side. She also said not to go alone. I nodded at the first part.' },
      'The sky is white. Not like a cloud, more like a page on which someone is about to write something.',
      'I have an apple, a scarf, a notebook and the whistle Dad gave me when we came here. “The mountain does not speak Serbian,” he said. “But it understands a whistle.”'
    ]),
    choices: [
      { t: t('Поемам по маркираната пътека, макар да е по-дълга', 'Take the marked path, though it is longer'), to: 'c1c', fx: { xp: { mountain: 1 } } },
      { t: t('Хващам прекия път през улея', 'Take the short cut up the gully'), roll: { skill: 'mountain', dc: 9 }, ok: 'c1c', fail: 'c1d', fx: { flag: 'shortcut' } }
    ]
  },
  c1c: {
    ch: 1, art: 'storm', season: 'winter',
    text: t([
      'Намирам я. Една-единствена аглика, жълта като лампа, до петно сняг. Стъблото ѝ е мъхесто, цветовете гледат все на едната страна, точно като на рисунката. Клякам и ѝ казвам добър ден на сръбски, за да не се чувства сама.',
      'Когато вдигам глава, долината я няма. Листът се е изписал: мъгла, вятър и сняг, който вали настрани.',
      'Правя три крачки към мястото, където беше пътеката. На четвъртата снегът под мен въздъхва.'
    ], [
      'I find it. A single cowslip, yellow as a lamp, beside a patch of snow. Its stem is downy and the flowers all look to one side, exactly as in the drawing. I crouch and say good day to it in Serbian so it won’t feel alone.',
      'When I look up, the valley is gone. The page has been written on: fog, wind, and snow that falls sideways.',
      'I take three steps towards where the path was. On the fourth, the snow under me sighs.'
    ]),
    choices: [
      { t: t('Хвърлям се назад, към скалата', 'Throw myself back towards the rock'), roll: { skill: 'mountain', dc: 8 }, ok: 'c1e', fail: 'c1d' },
      { t: t('Притискам тетрадката до гърдите си и се свивам на топка', 'Hug the notebook to my chest and curl into a ball'), to: 'c1d', fx: { flag: 'savedBook' } }
    ]
  },
  c1d: {
    ch: 1, art: 'ravine', season: 'winter',
    fx: { str: -2 },
    text: t([
      'Падането е кратко и много шумно. После е дълго и съвсем тихо.',
      'Лежа в тесен улей, над мен има ивица небе колкото шал. Глезенът ми пулсира, дланта ми е ожулена, а снегът вече ме рисува в бяло. Опитвам да стана. Глезенът казва „не“ на всички езици, които знам.',
      'Долу в класа биха се смели. Тук няма кой.'
    ], [
      'The fall is short and very loud. After that it is long and perfectly quiet.',
      'I am lying in a narrow gully with a strip of sky the size of a scarf above me. My ankle throbs, my palm is scraped, and the snow is already painting me white. I try to stand. My ankle says “no” in every language I know.',
      'Down in class they would laugh. Here there is no one to.'
    ]),
    choices: [{ t: t('Търся свирката', 'Feel for the whistle'), to: 'c1f' }]
  },
  c1e: {
    ch: 1, art: 'ledge', season: 'winter',
    fx: { str: -1, xp: { mountain: 1 } },
    text: t([
      'Ръката ми хваща корен. Козирката от сняг се откъртва и изчезва надолу, а аз увисвам, риейки с ботуши, докато стъпвам на тясна тераса. Глезенът се е извил, но съм цяла.',
      'Проблемът е, че терасата няма изход. Над мен – лед. Под мен – бяло. Коренът, който ме спаси, мирише на смола. Хвойна е. Баба пише, че хвойната била инат и растяла там, където другите се отказват.',
      '„Добре“, казвам ѝ. „Тогава сме две.“'
    ], [
      'My hand catches a root. The snow cornice breaks off and vanishes below while I hang there, scrabbling with my boots until I find a narrow ledge. My ankle is twisted, but I am in one piece.',
      'The trouble is that the ledge leads nowhere. Above me, ice. Below me, white. The root that saved me smells of resin. It is a juniper. Baba writes that juniper is stubborn and grows where others give up.',
      '“Fine,” I tell it. “Then there are two of us.”'
    ]),
    choices: [{ t: t('Търся свирката', 'Feel for the whistle'), to: 'c1f' }]
  },
  c1f: {
    ch: 1, art: 'ravine', season: 'winter',
    text: t([
      'Свирката е ледена и залепва за устната ми. Стъмва се. Снегът скърца, сякаш някой ходи наоколо, но никой не ходи.',
      'Някъде над мен, много далеч, дрънва звънче. Веднъж. После пак.'
    ], [
      'The whistle is icy and sticks to my lip. It is getting dark. The snow creaks as if someone were walking about, but nobody is.',
      'Somewhere above me, very far off, a bell clinks. Once. Then again.'
    ]),
    choices: [
      { t: t('Свиря шест пъти, чакам минута и пак шест', 'Blow six times, wait a minute, then six again'), to: 'c2a', fx: { xp: { mountain: 2 }, flag: 'signal' } },
      { t: t('Свиря с все сила, докато ми свърши въздухът', 'Blow as hard as I can until I run out of air'), to: 'c2a', fx: { str: -1, xp: { heart: 1 } } },
      { t: t('Пея песента, с която баба викаше козите', 'Sing the song Baba used to call her goats'), to: 'c2a', fx: { xp: { heart: 2 }, flag: 'sang' } }
    ]
  },

  // ───────────── 2 · ЛАУРА ─────────────
  c2a: {
    ch: 2, art: 'cabin', season: 'winter',
    text: t([
      'Козата ми се казва Госпожа Професор, защото гледа хората така, сякаш не са си научили урока. Онази вечер тя отказа да се прибере.',
      'Стоеше на прага, обърната към улея, и дрънкаше. Аз държах вратата, снегът влизаше, супата изстиваше. На масата имаше три чинии. Девет години, а ръката ми още вади три.',
      { if: 'signal', p: 'Тогава го чух. Шест къси изсвирвания. Тишина. Пак шест. Който и да беше там долу, знаеше какво прави.' },
      { if: 'sang', p: 'Тогава го чух. Някой пееше. Тънко, фалшиво, на език, който не познавах. Козата сякаш го познаваше.' },
      { ifNot: ['signal', 'sang'], p: 'Тогава го чух. Свирка, дълга и отчаяна, като чайник, забравен на огъня.' },
      'Последния път, когато планината ме повика, отидох твърде късно. Свалих въжето от куката, преди да съм решила каквото и да е.'
    ], [
      'My goat is called Frau Professor, because she looks at people as if they had not done their homework. That evening she refused to come in.',
      'She stood on the doorstep facing the gully and clanked her bell. I held the door, the snow came in, the soup went cold. There were three plates on the table. Nine years, and my hand still takes down three.',
      { if: 'signal', p: 'Then I heard it. Six short whistles. Silence. Six again. Whoever was down there knew what they were doing.' }, { if: 'sang', p: 'Then I heard it. Someone was singing. Thin, off key, in a language I did not know. The goat seemed to know it.' }, { ifNot: ['signal', 'sang'], p: 'Then I heard it. A whistle, long and desperate, like a kettle forgotten on the stove.' },
      'The last time the mountain called me, I came too late. I had the rope off its hook before I had decided anything at all.'
    ]),
    choices: [
      { t: t('Слизам право надолу по въжето', 'Go straight down on the rope'), roll: { skill: 'mountain', dc: 9 }, ok: 'c2b', fail: 'c2c' },
      { t: t('Заобикалям през гората – по-бавно, но сигурно', 'Go round through the trees: slower but safe'), to: 'c2b', fx: { flag: 'wayround' } }
    ]
  },
  c2b: {
    ch: 2, art: 'rescue', season: 'winter',
    fx: { badge: 'rescued' },
    text: t([
      'Беше дете. Свито под един корен, с вежди от сняг и зелена тетрадка под якето. Гледаше ме, сякаш аз съм изгубената.',
      '„Добър вечер“, каза тя. На немски, с акцент като камъчета в поток. „Извинете, че ви безпокоя.“',
      'Тринайсет години, може би. Не позволих на тази мисъл да седне. Вързах я за себе си, казах ѝ да държи главата си ниско и да ми разказва нещо, каквото и да е, само да не заспива.',
      'Разказа ми за трънките. Целия път нагоре.'
    ], [
      'It was a child. Curled under a root, with eyebrows of snow and a green notebook under her jacket. She looked at me as if I were the one who was lost.',
      '“Good evening,” she said. In German, with an accent like pebbles in a stream. “I am sorry to disturb you.”',
      'Thirteen, perhaps. I did not let that thought sit down. I tied her to me, told her to keep her head low and to tell me something, anything, so long as she did not fall asleep.',
      'She told me about blackthorns. All the way up.'
    ]),
    choices: [{ t: t('Нося я вкъщи', 'Carry her home'), to: 'c2d' }]
  },
  c2c: {
    ch: 2, art: 'rescue', season: 'winter',
    fx: { badge: 'rescued', bond: 1 },
    text: t([
      'Въжето се плъзна по леда, аз – по въжето, и последните три метра минах по начин, който на моите години не се препоръчва. Приземих се до едно дете.',
      '„Добре ли сте?“, попита то. То – мен.',
      'Имаше вежди от сняг, зелена тетрадка под якето и акцент като камъчета в поток. Бях си ударила рамото и за пръв път от години ми се прииска да се засмея. Вместо това вързах въжето около двете ни.',
      '„Говори ми нещо, докато се качваме“, рекох. „Каквото и да е.“ Тя ми разказа за трънките.'
    ], [
      'The rope slid on the ice, I slid on the rope, and I covered the last three metres in a way not recommended at my age. I landed beside a child.',
      '“Are you all right?” it asked. It asked me.',
      'She had eyebrows of snow, a green notebook under her jacket and an accent like pebbles in a stream. I had banged my shoulder, and for the first time in years I wanted to laugh. Instead I tied the rope round the two of us.',
      '“Talk to me while we climb,” I said. “About anything.” She told me about blackthorns.'
    ]),
    choices: [{ t: t('Нося я вкъщи', 'Carry her home'), to: 'c2d' }]
  },
  c2d: {
    ch: 2, art: 'hearth', season: 'winter',
    text: t([
      'Сложих я до печката. Сухи дрехи, одеяло, крака на столче. Глезенът беше подут, но пръстите се движеха и тя усещаше всяко докосване. Обадих се по радиостанцията на доктор Бюлер. „Навехнат, не счупен“, рече той, като ме изслуша. „Студено през кърпа и покой. Идвам, щом отворят пътя. Родителите ѝ вече звънят на половината долина.“',
      'Дланта ѝ беше ожулена. Измих я с преварена вода. На рафта стояха бурканите, наредени по азбучен ред – единственият ред в живота ми, който не се беше разпаднал.',
      'Момичето следеше ръцете ми. „Какво ще сложите?“, попита. Не „ще боли ли“. Това го забелязах.'
    ], [
      'I put her by the stove. Dry clothes, a blanket, her leg on a stool. The ankle was swollen, but the toes moved and she felt every touch. I called Dr Bühler on the radio. “Sprained, not broken,” he said once he had heard me out. “Cold through a cloth, and rest. I’ll come as soon as they open the road. Her parents are already ringing half the valley.”',
      'Her palm was scraped. I washed it with boiled water. On the shelf stood the jars in alphabetical order, the only order in my life that had not fallen apart.',
      'The girl was watching my hands. “What will you put on it?” she asked. Not “will it hurt”. I noticed that.'
    ]),
    choices: [
      { t: t('Маслото от невен', 'The marigold oil'), to: 'c2e', fx: { flag: 'marigold', bond: 1, xp: { prepare: 1 } } },
      { t: t('Мехлема от арника', 'The arnica ointment'), to: 'c2f', fx: { flag: 'arnicaPause' } }
    ]
  },
  c2f: {
    ch: 2, art: 'hearth', season: 'winter',
    text: t([
      'Посегнах към арниката и ръката ми спря по средата. Арниката е за синини, никога за рана. Знам го от четирийсет години. Уморените ръце обаче забравят онова, което главата помни.',
      '„Не“, казах на глас. „Това е за здрава кожа. Ако сгреша тук, ще те заболи два пъти.“ И взех невена.',
      'Момичето кимна, сякаш си записва. После видях, че наистина си записва.'
    ], [
      'I reached for the arnica and my hand stopped halfway. Arnica is for bruises, never for a wound. I have known that for forty years. But tired hands forget what the head remembers.',
      '“No,” I said aloud. “This is for whole skin. If I get it wrong, it will hurt you twice.” And I took the marigold.',
      'The girl nodded as if she were making a note. Then I saw that she really was making a note.'
    ]),
    choices: [{ t: t('Намазвам дланта с невен', 'Dress her palm with marigold'), to: 'c2e', fx: { xp: { prepare: 1 } } }]
  },
  c2e: {
    ch: 2, art: 'hearth', season: 'winter',
    text: t([
      'Направих ѝ чай от липа с мед. Тя обхвана чашата с две ръце и се огледа: китките на гредите, рамките за сушене, заключената врата в дъното.',
      '„Кой живее тук с вас?“',
      'Бях сложила три чинии. Разбира се, че ги беше преброила.',
      'Трябваха ѝ сухи чорапи. Имах само едни с нейния размер. Лежаха в чекмедже, което не бях отваряла от девет зими. Сини, с кръпка на петата. Когато ги обу, огънят изпращя и аз излязох да нахраня козата, която вече беше яла.'
    ], [
      'I made her linden tea with honey. She wrapped both hands round the cup and looked about: the bunches on the beams, the drying frames, the locked door at the far end.',
      '“Who lives here with you?”',
      'I had put out three plates. Of course she had counted them.',
      'She needed dry socks. I had only one pair in her size. They lay in a drawer I had not opened for nine winters. Blue, with a darn on the heel. When she pulled them on, the fire crackled and I went out to feed the goat, who had already eaten.'
    ]),
    choices: [
      { t: t('Връщам се и казвам: „Живея сама.“', 'Go back in and say: “I live alone.”'), to: 'c3a' },
      { t: t('Връщам се и казвам: „Бяхме трима.“', 'Go back in and say: “There used to be three of us.”'), to: 'c3a', fx: { bond: 1, flag: 'three' } }
    ]
  },

  // ───────────── 3 · НЕДА ─────────────
  c3a: {
    ch: 3, art: 'hearth', season: 'winter',
    text: t([
      'Събуждам се и най-напред подушвам въздуха. Дим, мед, сено и още двайсет неща, на които не знам името. От тавана виси цяла градина, обърната наопаки.',
      { if: 'three', p: '„Бяхме трима“, каза ми снощи Лаура, преди да угаси лампата. Не каза какво е станало. Аз не попитах. Баба ме е учила, че на някои врати се чука с мълчание.' },
      { ifNot: ['three'], p: '„Живея сама“, каза ми снощи Лаура. Но чиниите бяха три, а чорапите ми са на момче.' },
      'Жената до прозореца разчиства сухи листа. Косата ѝ е сива като скала, а очите – като нещо, което е стояло дълго на дъжд. Козата зад стъклото ми показва език.',
      '„Неда“, казвам. „Така се казвам. Идва от неделя. В неделя съм се родила.“',
      'Ръцете ѝ спират за миг. „Тук казват, че неделните деца носят късмет.“',
      '„Още го чакам“, казвам аз.'
    ], [
      'I wake up and the first thing I do is smell. Smoke, honey, hay and twenty other things I have no name for. The ceiling is hung with a garden turned upside down.',
      { if: 'three', p: '“There used to be three of us,” Laura told me last night before she put out the lamp. She didn’t say what happened. I didn’t ask. Baba taught me that some doors are knocked on with silence.' }, { ifNot: ['three'], p: '“I live alone,” Laura told me last night. But there were three plates, and my socks belong to a boy.' },
      'The woman by the window is sorting dry leaves. Her hair is grey as rock and her eyes look like something left out in the rain a long time. Behind the glass the goat sticks out her tongue at me.',
      '“Neda,” I say. “That’s my name. It comes from our word for Sunday. I was born on one.”',
      'Her hands stop for a moment. “Around here they say Sunday’s children bring luck.”',
      '“I’m still waiting for it,” I say.'
    ]),
    choices: [
      { t: t('Питам за имената на билките по гредите', 'Ask for the names of the herbs on the beams'), roll: { skill: 'observe', dc: 7 }, ok: 'c3b', fail: 'c3c' },
      { t: t('Ставам и помагам да разчистим листата', 'Get up and help sort the leaves'), to: 'c3b', fx: { str: -1, bond: 1, xp: { gather: 1 } } }
    ]
  },
  c3b: {
    ch: 3, art: 'hearth', season: 'winter',
    fx: { herb: 'linden', xp: { observe: 1 } },
    text: t([
      'Вземам едно стръкче: сухо цветче, което виси от бледо крилце, като парашут. „Това е липа“, казвам. „Снощи беше в чашата ми.“',
      'Лаура ме поглежда така, както козата гледа Лаура. „Откъде знаеш?“',
      '„От крилцето. Баба го е нарисувала.“ Отварям тетрадката. Липата е на страница четири.',
      'Тя докосва рисунката с един пръст, без да докосва хартията. После става рязко и слага чайника, макар че вече ври.'
    ], [
      'I pick up a sprig: a dry flower hanging from a pale wing, like a parachute. “This is linden,” I say. “It was in my cup last night.”',
      'Laura looks at me the way the goat looks at Laura. “How do you know?”',
      '“By the wing. Baba drew it.” I open the notebook. Linden is on page four.',
      'She touches the drawing with one finger without touching the paper. Then she gets up sharply and puts the kettle on, though it is already boiling.'
    ]),
    choices: [{ t: t('Отвън лае куче. Някой идва', 'A dog barks outside. Someone is coming'), to: 'c3d' }]
  },
  c3c: {
    ch: 3, art: 'hearth', season: 'winter',
    fx: { herb: 'linden' },
    text: t([
      '„Това е... жасмин?“, опитвам.',
      '„Това е метла“, казва Лаура.',
      'Мълчим. После издава звук, който прилича на ръждясала панта. Минава ми време да разбера, че се е засмяла. Сваля друга китка и я слага в дланта ми: сухи цветчета, всяко виси от бледо крилце. „Липа. Снощи я пи. Запомни крилцето и няма да я сбъркаш.“',
      'Запомням крилцето. Запомням и пантата.'
    ], [
      '“That is... jasmine?” I try.',
      '“That is a broom,” says Laura.',
      'We are silent. Then she makes a sound like a rusty hinge. It takes me a while to understand that she has laughed. She takes down another bunch and puts it in my palm: dry flowers, each hanging from a pale wing. “Linden. You drank it last night. Remember the wing and you won’t mistake it.”',
      'I remember the wing. I remember the hinge too.'
    ]),
    choices: [{ t: t('Отвън лае куче. Някой идва', 'A dog barks outside. Someone is coming'), to: 'c3d' }]
  },
  c3d: {
    ch: 3, art: 'cabin', season: 'winter',
    text: t([
      'Татко влиза пръв. Не вика. По-страшно е: прегръща ме и усещам как трепери. Зад него доктор Бюлер си чисти очилата и преглежда глезена ми. „Който те е превързал, си разбира от работата“, казва той. Гледа Лаура. Тя гледа в пода.',
      '„Искам да се науча“, казвам. Излиза ми наведнъж, на два езика. „На това. На всичко, дето виси тук.“',
      '„Ти повече няма да стъпиш на тази планина“, казва татко.',
      '„Аз никого не уча“, казва Лаура в същия миг.',
      'Козата блее. Тя единствена е на моя страна.'
    ], [
      'Dad comes in first. He doesn’t shout. It’s worse: he hugs me and I feel him trembling. Behind him Dr Bühler wipes his glasses and examines my ankle. “Whoever bandaged you knows her business,” he says. He looks at Laura. She looks at the floor.',
      '“I want to learn,” I say. It comes out all at once, in two languages. “This. Everything that hangs here.”',
      '“You are never setting foot on this mountain again,” says Dad.',
      '“I do not teach anyone,” says Laura at the same moment.',
      'The goat bleats. She is the only one on my side.'
    ]),
    choices: [
      { t: t('Оставям тетрадката на баба на масата – нарочно', 'Leave Baba’s notebook on the table. On purpose'), to: 'c4a', fx: { flag: 'leftBook', bond: 1, xp: { heart: 2 } } },
      { t: t('„Тогава ще ви върна чорапите. Лично.“', '“Then I’ll return the socks. In person.”'), to: 'c4a', fx: { flag: 'socks', xp: { heart: 1 } } },
      { t: t('Казвам на татко истината: тръгнах заради кашлицата на мама', 'Tell Dad the truth: I went because of Mum’s cough'), to: 'c4a', fx: { flag: 'truthDad', xp: { heart: 2 } } }
    ]
  },

  // ───────────── 4 · ЛАУРА ─────────────
  c4a: {
    ch: 4, art: 'notebook', season: 'spring',
    text: t([
      { if: 'leftBook', p: 'Тетрадката лежа на масата ми четири дни. На петия я отворих, за да проверя дали не се е намокрила. Това си казах.' },
      { ifNot: ['leftBook'], p: 'Момичето си беше забравило тетрадката зад печката. Стоя там четири дни. На петия я отворих, за да проверя дали не се е намокрила. Това си казах.' },
      'Не разбирах и дума. Но рисунките ги разбирах. Мащерка. Равнец с листа като пера. Живовляк, а до него детска ръка, залепила лист върху коляно. Някой беше учил дете по същия начин, по който и аз някога.',
      'Между последните страници лежеше пресована аглика, а до нея – неизпратено писмо. Пликът беше адресиран с детски почерк: „Баба Ружа“. Нямаше марка. Нямаше и улица.',
      'Затворих я бързо. Има неща, които не се четат, дори когато не знаеш езика.'
    ], [
      { if: 'leftBook', p: 'The notebook lay on my table for four days. On the fifth I opened it to check whether it had got damp. That is what I told myself.' }, { ifNot: ['leftBook'], p: 'The girl had forgotten her notebook behind the stove. It lay there four days. On the fifth I opened it to check whether it had got damp. That is what I told myself.' },
      'I did not understand a word. But I understood the drawings. Thyme. Yarrow with leaves like feathers. Plantain, and beside it a child’s hand pressing a leaf to a knee. Somebody had taught a child the same way I once did.',
      'Between the last pages lay a pressed cowslip, and beside it an unsent letter. The envelope was addressed in a child’s hand: “Baba Ruža”. There was no stamp. There was no street either.',
      'I closed it quickly. Some things are not to be read, even when you do not know the language.'
    ]),
    choices: [
      { t: t('Слизам в градчето, за да върна тетрадката', 'Go down to town to return the notebook'), to: 'c4b', fx: { bond: 1 } },
      { t: t('Пращам я по пощальона. После го догонвам и си я вземам', 'Send it with the postman. Then run after him and take it back'), to: 'c4b' }
    ]
  },
  c4b: {
    ch: 4, art: 'bakery', season: 'spring',
    text: t([
      'От две години не бях слизала в Оберлихт за повече от сол и кибрит. Липата на площада беше пораснала. Аз се бях смалила.',
      'Хората ме поздравяваха със същия глас, с който говорят в църква. „Горката Лаура.“ Мислят, че не чувам. Старият Уели Цурбухен свали шапка. Внукът му Флориан ме гледаше, сякаш съм излязла от приказка, и то не като феята.',
      'В пекарната една жена бършеше тезгяха и кашляше в лакътя си. Имаше очите на момичето. „Вие сте Лаура“, каза Милена Петрович. „Вие ми върнахте детето.“',
      'Никой не ме беше учил какво се отговаря на такова изречение. Знам само какво е да не ти го кажат.'
    ], [
      'For two years I had not come down to Oberlicht for more than salt and matches. The linden on the square had grown. I had shrunk.',
      'People greeted me in the voice they use in church. “Poor Laura.” They think I do not hear. Old Ueli Zurbuchen took off his hat. His grandson Florian stared at me as if I had stepped out of a fairy tale, and not as the fairy.',
      'In the bakery a woman was wiping the counter and coughing into her elbow. She had the girl’s eyes. “You are Laura,” said Milena Petrović. “You gave me back my child.”',
      'No one had ever taught me what one answers to such a sentence. I only know what it is like when nobody comes to say it.'
    ]),
    choices: [
      { t: t('„Тя е умна. Би било жалко да се учи от снега.“', '“She is clever. It would be a pity to let the snow teach her.”'), to: 'c4c', fx: { bond: 1 } },
      { t: t('Оставям тетрадката на тезгяха и тръгвам към вратата', 'Leave the notebook on the counter and make for the door'), to: 'c4d' }
    ]
  },
  c4d: {
    ch: 4, art: 'bakery', season: 'spring',
    text: t([
      'Стигнах до прага. Вратата се отвори отвън и Неда едва не ме събори. Носеше чорапите. Изпрани, изгладени и вързани с панделка. Никой на този свят не глади чорапи.',
      '„Щях да ги донеса в събота“, каза тя, останала без дъх. „После в другата събота. Да проверя дали стават. После пак.“',
      'Зад мен Милена се засмя, закашля се и пак се засмя. А аз стоях с един чифт сини чорапи в ръце и не намирах нито една причина, която да издържи на глас.'
    ], [
      'I got as far as the doorstep. The door opened from outside and Neda nearly knocked me over. She was carrying the socks. Washed, ironed and tied with a ribbon. Nobody in this world irons socks.',
      '“I was going to bring them on Saturday,” she said, out of breath. “Then the Saturday after. To check that they fit. And then again.”',
      'Behind me Milena laughed, coughed and laughed again. And I stood there with a pair of blue socks in my hands and could not find a single reason that would survive being said aloud.'
    ]),
    choices: [{ t: t('„Съботите“, казвам. „В седем. Не обичам да чакам.“', '“Saturdays,” I say. “At seven. I do not like waiting.”'), to: 'c4c', fx: { bond: 2 } }]
  },
  c4c: {
    ch: 4, art: 'bakery', season: 'spring',
    text: t([
      'Договорихме се над кифла с мак. Съботите. До смрачаване. Бащата, Драган, ще я качва до ливадата и ще я чака там. Доктор Бюлер, който уж случайно купуваше хляб, добави: „И нищо не влиза в ничия уста, без да ми кажете.“ Съгласих се. Той е единственият човек в градчето, който никога не ме е съжалявал на глас.',
      '„Има правила“, казах на Неда. „Ще ги научиш, преди да откъснеш и една тревичка.“',
      '„Колко са?“',
      '„Повече, отколкото би искала. По-малко, отколкото ти трябват.“',
      'По пътя нагоре открих, че си тананикам. Спрях веднага. После, понеже нямаше никой освен козата, продължих.'
    ], [
      'We settled it over a poppy-seed bun. Saturdays. Until dusk. The father, Dragan, would bring her up to the meadow and wait there. Dr Bühler, who happened to be buying bread, added: “And nothing goes into anyone’s mouth without my hearing of it.” I agreed. He is the only person in town who has never pitied me aloud.',
      '“There are rules,” I told Neda. “You will learn them before you pick a single blade of grass.”',
      '“How many are there?”',
      '“More than you would like. Fewer than you need.”',
      'On the way up I found I was humming. I stopped at once. Then, since there was no one about but the goat, I went on.'
    ]),
    choices: [{ t: t('Идва първата събота', 'The first Saturday comes'), to: 'c5a' }]
  }
}

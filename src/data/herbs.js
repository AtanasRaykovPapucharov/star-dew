/**
 * The herbarium.
 *
 * Facts are condensed in our own words from the three books:
 *   73 – Иванов, Ланджев, Нешев: „Билките в България и използването им“, 1973
 *   89 – Нешев, Ланджев: „Справочник на билките“, 1989
 *   05 – Кънчев: „Разпознаване и събиране на билки“, 2005
 * `src` holds the book key and the page where the entry starts.
 * `keep: true` marks plants that are drawn in the notebook and left in the ground, never picked.
 * `safety` notes add present-day cautions. Doses are left out on purpose:
 * the heroine is 13 and so are many readers.
 */
export const BOOKS = {
  73: { bg: 'Иванов, Ланджев, Нешев. Билките в България и използването им, 1973', en: 'Ivanov, Landzhev, Neshev. Herbs in Bulgaria and Their Use, 1973' },
  89: { bg: 'Нешев, Ланджев. Справочник на билките, 1989', en: 'Neshev, Landzhev. Handbook of Herbs, 1989' },
  '05': { bg: 'Кънчев. Разпознаване и събиране на билки, 2005', en: 'Kanchev. Recognising and Gathering Herbs, 2005' }
}

const t = (bg, en) => ({ bg, en })

export const HERBS = [
  {
    id: 'primrose', latin: 'Primula veris', kind: 'herb', from: 5, locs: ['meadow'],
    name: t('Лечебна иглика', 'Cowslip'), folk: t('аглика, ключанка, Христово цвете', 'key flower, paigle'),
    clue: t('Жълти цветчета, обърнати на една страна, над розетка от грапави листа.', 'Yellow flowers all nodding to one side above a rosette of crinkled leaves.'),
    look: t('Листата седят в розетка на земята и рязко се стесняват в крилата дръжка. Стъблото носи сенник от жълти цветове. Чашката и дръжките са влакнести, а при близките видове са голи.', 'The leaves sit in a ground rosette and narrow suddenly into a winged stalk. The stem carries an umbel of yellow flowers. Calyx and stalks are downy; in its close relatives they are bare.'),
    habitat: t('Храсталаци, горски поляни и планински ливади.', 'Scrub, forest clearings and mountain meadows.'),
    part: t('Цветове, листа, коренище', 'Flowers, leaves, rhizome'), season: t('Март – юли', 'March – July'),
    dry: t('Веднага, на сянка; цветът до 40 °C.', 'At once, in shade; flowers up to 40 °C.'),
    use: t('Стара билка за кашлица и простуда: помага храчките да се отделят. Народът я пие и за спокоен сън.', 'An old herb for coughs and colds: it helps loosen phlegm. Folk medicine also uses it for quiet sleep.'),
    prep: t('Запарка от цветовете; отвара от коренището.', 'Infusion of the flowers; decoction of the rhizome.'),
    safety: t('Може да предизвика алергия при докосване. Не се дава на хора, чувствителни към иглики или аспирин.', 'Touching it can trigger an allergy. Not for anyone sensitive to primroses or aspirin.'),
    src: [['89', 63], ['05', 210]]
  },
  {
    id: 'plantain', latin: 'Plantago major', kind: 'herb', from: 5, locs: ['town', 'meadow'],
    name: t('Едролистен живовляк', 'Greater plantain'), folk: t('жиловлек, жилоглав, платънце', 'waybread'),
    clue: t('Широки листа до земята с дъговидни жилки и изправен кафеникав клас.', 'Broad leaves flat on the ground, arching veins, an upright brownish spike.'),
    look: t('Яйцевидни листа с 3 до 9 дъговидни жилки и дълга дръжка. Цветовете са дребни, събрани в дълъг цилиндричен клас.', 'Egg-shaped leaves with 3 to 9 arching veins and a long stalk. Tiny flowers packed in a long cylindrical spike.'),
    habitat: t('Край пътища и по влажни тревисти места до 2000 м.', 'Beside paths and in damp grass up to 2000 m.'),
    part: t('Напълно развити листа', 'Fully grown leaves'), season: t('Цяло лято, докато цъфти', 'All summer, while in flower'),
    dry: t('На сянка, до 40 °C.', 'In shade, up to 40 °C.'),
    use: t('Първата помощ на пътешественика: пресният лист се слага на ужилено и на трудно зарастващи рани. При кашлица се пие запарка.', 'The traveller’s first aid: a fresh leaf goes on stings and slow-healing wounds. An infusion is taken for coughs.'),
    prep: t('Пресен измит лист отвън; запарка от сухите листа.', 'Fresh washed leaf outside; infusion of the dried leaves.'),
    safety: t('Мръсна или дълбока рана се чисти и се показва на лекар.', 'A dirty or deep wound needs cleaning and a doctor.'),
    src: [['05', 223], ['89', 59]]
  },
  {
    id: 'nettle', latin: 'Urtica dioica', kind: 'herb', from: 5, locs: ['town', 'gorge'],
    name: t('Обикновена коприва', 'Stinging nettle'), folk: t('жарка, жиговица, парниче', 'common nettle'),
    clue: t('Срещуположни напилени листа и парливи власинки по цялото растение.', 'Opposite saw-edged leaves and stinging hairs all over.'),
    look: t('Четириръбесто стъбло до 2 м, сърцевидни в основата листа с едри зъбци. Зелените цветове висят като реси.', 'Square stem up to 2 m, leaves heart-shaped at the base with coarse teeth. The green flowers hang like catkins.'),
    habitat: t('Край огради, реки и стари къщи, където почвата е богата.', 'By fences, rivers and old houses, wherever the soil is rich.'),
    part: t('Листа, коренище', 'Leaves, rhizome'), season: t('Май – септември', 'May – September'),
    dry: t('Листата на сянка, до 40 °C. Щом завехнат, спират да парят.', 'Leaves in shade, up to 40 °C. Once wilted they stop stinging.'),
    use: t('Пролетна храна и билка за сила при изтощение и малокръвие. С отвара от корена се мие коса.', 'Spring food and a strengthening herb for tiredness and anaemia. A root decoction is used to wash hair.'),
    prep: t('Запарка от листата; отвара от корените отвън.', 'Infusion of the leaves; root decoction outside.'),
    safety: t('Бере се с ръкавици. Малокръвието се установява с кръвен тест, не на око.', 'Pick with gloves. Anaemia is found by a blood test, not by eye.'),
    src: [['05', 139], ['89', 78]]
  },
  {
    id: 'dandelion', latin: 'Taraxacum officinale', kind: 'herb', from: 5, locs: ['meadow', 'town'],
    name: t('Глухарче', 'Dandelion'), folk: t('радика, жълтиче', 'blowball'),
    clue: t('Кух стрък без листа, млечен сок и една жълта кошничка.', 'A hollow leafless stalk, milky sap and a single yellow head.'),
    look: t('Розетка от едро назъбени листа. Кошничката се затваря нощем и при лошо време, а после се превръща в пухче.', 'A rosette of coarsely toothed leaves. The head closes at night and in bad weather, then turns into a clock.'),
    habitat: t('Ливади, пасища и край пътища до 2000 м.', 'Meadows, pastures and roadsides up to 2000 m.'),
    part: t('Корен и цялото растение', 'Root and whole plant'), season: t('Корен – ранна пролет или есен', 'Root – early spring or autumn'),
    dry: t('Корените на сянка, до 50 °C.', 'Roots in shade, up to 50 °C.'),
    use: t('Горчивината му събужда апетита и подпомага жлъчката. Младите листа са салата срещу пролетна умора.', 'Its bitterness wakes the appetite and helps the bile flow. Young leaves make a salad against spring tiredness.'),
    prep: t('Пресни листа в салата; запарка.', 'Fresh leaves in salad; infusion.'),
    safety: t('Не е за хора с камъни или запушване в жлъчните пътища.', 'Not for people with gallstones or blocked bile ducts.'),
    src: [['89', 47], ['05', 207], ['73', 98]]
  },
  {
    id: 'ladysmantle', latin: 'Alchemilla vulgaris', kind: 'herb', from: 5, locs: ['meadow', 'highalp'],
    name: t('Шапиче', 'Lady’s mantle'), folk: t('цариче, самодивска ягода, лъвска стъпка', 'dewcup, lion’s foot'),
    clue: t('Закръглен лист с 7–11 дяла, в който капката роса стои като мънисто.', 'A rounded leaf with 7–11 lobes that holds a dewdrop like a bead.'),
    look: t('Листът прилича на разтворена пелерина. Цветовете са дребни, жълтозелени и нямат венче.', 'The leaf looks like an opened cloak. The flowers are tiny, yellow-green and have no petals.'),
    habitat: t('Влажни ливади и потоци над 1000 м.', 'Damp meadows and streams above 1000 m.'),
    part: t('Цялото растение', 'Whole plant'), season: t('Май – септември', 'May – September'),
    dry: t('На сянка, до 45 °C.', 'In shade, up to 45 °C.'),
    use: t('Стипчива билка, която народът ползва при разстроен стомах и за промиване.', 'An astringent herb used in folk medicine for an upset stomach and for rinsing.'),
    prep: t('Запарка.', 'Infusion.'),
    safety: t('Разстройство, което трае повече от ден-два, е работа за лекар.', 'An upset stomach that lasts more than a day or two is a job for a doctor.'),
    src: [['05', 222], ['73', 256]]
  },
  {
    id: 'yarrow', latin: 'Achillea millefolium', kind: 'herb', from: 5, locs: ['meadow', 'scree'],
    name: t('Бял равнец', 'Yarrow'), folk: t('хайдушка трева, пачи пера, сърчьово биле', 'soldier’s woundwort'),
    clue: t('Листа, нарязани ситно като перо, и плосък щит от бели кошнички.', 'Leaves cut fine as a feather and a flat shield of small white heads.'),
    look: t('Изправено мъхесто стъбло до 80 см. Всяка кошничка има пет бели езичести цветчета.', 'Upright downy stem up to 80 cm. Each little head has five white ray florets.'),
    habitat: t('Сухи тревисти и каменисти места до 2000 м.', 'Dry grassy and stony places up to 2000 m.'),
    part: t('Стръкове и съцветия', 'Flowering tops'), season: t('Цяло лято', 'All summer'),
    dry: t('На китки, на сянка; до 40 °C.', 'In bunches, in shade; up to 40 °C.'),
    use: t('Хайдутите спирали с него кръвта. Пие се при липса на апетит и лек стомашен катар.', 'Outlaws used it to stop bleeding. It is drunk for poor appetite and mild stomach upset.'),
    prep: t('Запарка; отвара за жабурене.', 'Infusion; decoction as a mouthwash.'),
    safety: t('Не е за хора, алергични към сложноцветни растения (лайка, невен, арника).', 'Not for people allergic to the daisy family.'),
    src: [['05', 162], ['89', 125], ['73', 82]]
  },
  {
    id: 'chamomile', latin: 'Matricaria chamomilla', kind: 'herb', from: 5, locs: ['cabin'],
    name: t('Лайка', 'Chamomile'), folk: t('лайкучка, подрумиче, бяла рада', 'German chamomile'),
    clue: t('Бели езичета около жълт конус, който отвътре е кух.', 'White rays around a yellow cone that is hollow inside.'),
    look: t('Нишковидни листа и приятен мирис. Разрежеш ли кошничката, цветното легло е изпъкнало и кухо; при кучешката лайка е плътно и мирише неприятно.', 'Thread-like leaves and a pleasant scent. Cut the head: the base is domed and hollow; in stinking mayweed it is solid and smells bad.'),
    habitat: t('Поляни и край пътища до 1000 м. На билото расте само в градината на Маура.', 'Fields and roadsides up to 1000 m. On the ridge it grows only in Maura’s garden.'),
    part: t('Цветни кошнички', 'Flower heads'), season: t('Май – септември', 'May – September'),
    dry: t('На сянка, до 40 °C. Пази се до една година.', 'In shade, up to 40 °C. Keeps for a year.'),
    use: t('Успокоява корема и нервите, действа противовъзпалително. С нея се плакнат устата и гърлото.', 'Calms the stomach and nerves and soothes inflammation. Used to rinse mouth and throat.'),
    prep: t('Запарка под похлупак, всеки път прясна.', 'Infusion under a lid, freshly made each time.'),
    safety: t('Не е за хора, алергични към сложноцветни растения.', 'Not for people allergic to the daisy family.'),
    src: [['05', 168], ['89', 88]]
  },
  {
    id: 'calendula', latin: 'Calendula officinalis', kind: 'herb', from: 5, locs: ['cabin'],
    name: t('Невен', 'Pot marigold'), folk: t('ружица, месиче, жълта ружа', 'calendula'),
    clue: t('Едри оранжеви кошнички и мъхести, леко лепкави листа.', 'Large orange heads and downy, slightly sticky leaves.'),
    look: t('Едногодишно растение до 50 см. Листата са последователни, долните – като лопатки. Любимо на пчелите.', 'An annual up to 50 cm tall. Leaves alternate, the lower ones like little paddles. Loved by bees.'),
    habitat: t('Градините; родината му е Средиземноморието.', 'Gardens; its home is the Mediterranean.'),
    part: t('Цветни кошнички', 'Flower heads'), season: t('Юли – август', 'July – August'),
    dry: t('На сянка, до 40–45 °C.', 'In shade, up to 40–45 °C.'),
    use: t('Помага на кожата да зарасне. Цветовете се киснат в зехтин и с него се мажат драскотини и напукани ръце.', 'Helps skin to heal. The flowers are steeped in olive oil and rubbed on scratches and chapped hands.'),
    prep: t('Маслен извлек: 1 част цвят към 10 части зехтин.', 'Infused oil: 1 part flowers to 10 parts olive oil.'),
    safety: t('Не е за хора, алергични към сложноцветни растения. Не се маже върху дълбока рана.', 'Not for people allergic to the daisy family. Not for deep wounds.'),
    src: [['73', 192], ['89', 109]]
  },
  {
    id: 'lemonbalm', latin: 'Melissa officinalis', kind: 'herb', from: 5, locs: ['cabin'],
    name: t('Маточина', 'Lemon balm'), folk: t('лимонче, пчеларник, пчелно биле', 'balm, balm mint'),
    clue: t('Срещуположни назъбени листа, които миришат на лимон.', 'Opposite, scalloped leaves that smell of lemon.'),
    look: t('Четириръбесто стъбло, сърцевидни в основата листа. Дребни белезникави цветове в пазвите им.', 'Square stem, leaves heart-shaped at the base. Small whitish flowers where leaf meets stem.'),
    habitat: t('Слънчеви места край гори, огради и градини.', 'Sunny places near woods, fences and gardens.'),
    part: t('Листа, брани преди цъфтежа', 'Leaves, picked before flowering'), season: t('Юни; след месец се бере пак', 'June; again a month later'),
    dry: t('На сянка и тънък пласт, до 35 °C.', 'In shade, in a thin layer, up to 35 °C.'),
    use: t('Успокоява при тревога, неспокоен сън и нервен стомах. Пчеларите примамват с нея нови рояци.', 'Settles worry, restless sleep and a nervous stomach. Beekeepers use it to attract new swarms.'),
    prep: t('Запарка под похлупак.', 'Infusion under a lid.'),
    safety: t('Може леко да приспива.', 'May make you a little drowsy.'),
    src: [['05', 119], ['89', 101]]
  },
  {
    id: 'thyme', latin: 'Thymus sp.', kind: 'herb', from: 5, locs: ['scree', 'highalp'],
    name: t('Мащерка', 'Wild thyme'), folk: t('бабина душица, овчарски босилек', 'mother of thyme'),
    clue: t('Пълзящо храстче с дребни листа и розово-лилави главички; ухае отдалеч.', 'A creeping cushion of tiny leaves and pink-purple heads you smell from afar.'),
    look: t('Леко вдървенели стъбълца. Дребните срещуположни листа имат жлезисти власинки с етерично масло.', 'Slightly woody stems. The tiny opposite leaves carry glandular hairs full of essential oil.'),
    habitat: t('Сухи каменисти поляни – от ниското до най-високите върхове.', 'Dry stony grassland, from the lowlands to the highest slopes.'),
    part: t('Цъфтящи стръкове', 'Flowering tops'), season: t('Лято до късна есен', 'Summer to late autumn'),
    dry: t('На сянка, до 35–40 °C.', 'In shade, up to 35–40 °C.'),
    use: t('Билката на гърдите: при кашлица и задръстени дихателни пътища. Маслото ѝ пречи на микробите.', 'The herb of the chest, for coughs and blocked airways. Its oil holds back germs.'),
    prep: t('Запарка под похлупак, за да не избяга ароматът.', 'Infusion under a lid, so the aroma cannot escape.'),
    safety: t('Задух, висока температура или кашлица над седмица се показват на лекар.', 'Shortness of breath, high fever or a cough beyond a week need a doctor.'),
    src: [['05', 149], ['89', 103], ['73', 177]]
  },
  {
    id: 'elder', latin: 'Sambucus nigra', kind: 'herb', from: 6, locs: ['gorge'],
    name: t('Черен бъз', 'Elder'), folk: t('свирчовина, бъзе', 'black elder'),
    clue: t('Храст с щитове от жълтеникавобели цветчета с жълти прашници.', 'A shrub with plates of creamy flowers and yellow anthers.'),
    look: t('Дървесен храст до 10 м, листа от 3–7 листчета, бяла сърцевина в клоните. Рисковият му двойник, тревистият бъз, няма дървесина и прашниците му са червени.', 'A woody shrub up to 10 m, leaves of 3–7 leaflets, white pith in the branches. Its risky double, dwarf elder, has no wood and red anthers.'),
    habitat: t('Край реки, огради и влажни гори.', 'By rivers, fences and damp woods.'),
    part: t('Цветове', 'Flowers'), season: t('Май – юни, преди да се разтворят напълно', 'May – June, before fully open'),
    dry: t('На сянка, до 35–45 °C, докато цветчетата се ронят сами.', 'In shade, up to 35–45 °C, until the florets drop off by themselves.'),
    use: t('Чай за изпотяване при настинка. От сварения зрял плод правят сироп.', 'A sweating tea for colds. Syrup is made from the cooked ripe berries.'),
    prep: t('Запарка от цветовете.', 'Infusion of the flowers.'),
    safety: t('Листата, кората, зелените и суровите плодове са отровни.', 'Leaves, bark, unripe and raw berries are poisonous.'),
    src: [['05', 176], ['89', 39]]
  },
  {
    id: 'valerian', latin: 'Valeriana officinalis', kind: 'herb', from: 6, locs: ['gorge'], keep: true,
    name: t('Лечебна дилянка', 'Valerian'), folk: t('валериана, котешка трева', 'all-heal'),
    clue: t('Високо набраздено стъбло, перести листа и бледорозов щит. Коренът мирише силно.', 'Tall grooved stem, feathered leaves and a pale pink shield. The root smells strongly.'),
    look: t('Срещуположни листа, съставени от много тесни листчета. Кухо стъбло до 2 м.', 'Opposite leaves made of many narrow leaflets. A hollow stem up to 2 m tall.'),
    habitat: t('Влажни сенчести места край реки до 2000 м.', 'Damp shady spots by rivers up to 2000 m.'),
    part: t('Корен и коренище', 'Root and rhizome'), season: t('Есен или март – април', 'Autumn or March – April'),
    dry: t('На сянка, до 40 °C, далеч от другите билки и от котките.', 'In shade, up to 40 °C, away from other herbs and from cats.'),
    use: t('Най-познатата билка за сън и опънати нерви.', 'The best known herb for sleep and frayed nerves.'),
    prep: t('Запарка или студен извлек от корена.', 'Infusion or cold extract of the root.'),
    safety: t('Не е за деца под 12 години. Не се смесва с приспивателни. В много находища е намаляла – не я копаем.', 'Not for children under 12. Never with sleeping pills. It has declined in many places, so we do not dig it.'),
    src: [['05', 169]]
  },
  {
    id: 'linden', latin: 'Tilia cordata', kind: 'herb', from: 6, locs: ['town'],
    name: t('Липа', 'Linden'), folk: t('дребнолистна липа', 'small-leaved lime'),
    clue: t('Дърво със сърцевидни листа; цветовете висят от бледо крилце.', 'A tree with heart-shaped leaves; the flowers hang from a pale wing.'),
    look: t('Дръжката на съцветието е сраснала до средата с дълъг бледожълт прицветник.', 'The flower stalk is joined halfway along a long, pale yellow bract.'),
    habitat: t('Гори, паркове и улици до 1500 м.', 'Woods, parks and streets up to 1500 m.'),
    part: t('Цветове', 'Flowers'), season: t('Юни – юли, напълно разтворени', 'June – July, fully open'),
    dry: t('На сянка, до 30–45 °C. Пази се до година.', 'In shade, up to 30–45 °C. Keeps for a year.'),
    use: t('Зимният чай на всяка къща: топли, помага за изпотяване и смекчава гърлото.', 'Every household’s winter tea: it warms, brings on a sweat and soothes the throat.'),
    prep: t('Запарка.', 'Infusion.'),
    safety: t('При висока температура, която не спада, се търси лекар.', 'If a high fever does not come down, see a doctor.'),
    src: [['05', 65], ['89', 90], ['73', 164]]
  },
  {
    id: 'stjohn', latin: 'Hypericum perforatum', kind: 'herb', from: 7, locs: ['scree'],
    name: t('Жълт кантарион', 'St John’s wort'), folk: t('звъника, порезниче, сечено биле', 'goatweed'),
    clue: t('Срещу светлината листата изглеждат надупчени; стъблото има два ръба.', 'Held to the light the leaves look pierced; the stem has two ridges.'),
    look: t('Златни цветове с пет листчета и много тичинки. Четириръбестото стъбло издава друг вид кантарион.', 'Golden flowers with five petals and many stamens. A square stem gives away a different species.'),
    habitat: t('Сухи поляни и сечища до 2000 м.', 'Dry meadows and clearings up to 2000 m.'),
    part: t('Цъфтящи стръкове', 'Flowering tops'), season: t('Май – септември', 'May – September'),
    dry: t('На сянка, до 40–45 °C.', 'In shade, up to 40–45 °C.'),
    use: t('Цветовете се киснат 40 дни в маслинено масло и то почервенява. С него се маже натъртено и леко изгорено.', 'The flowers steep for 40 days in olive oil, which turns red. It is rubbed on bruises and light burns.'),
    prep: t('Маслен извлек отвън.', 'Infused oil, outside only.'),
    safety: t('Отслабва действието на много лекарства и прави кожата чувствителна към слънце. Не се пие без лекар; не е за под 18 години.', 'It weakens many medicines and makes skin sensitive to sun. Never drunk without a doctor; not for under-18s.'),
    src: [['89', 69], ['05', 127], ['73', 115]]
  },
  {
    id: 'bilberry', latin: 'Vaccinium myrtillus', kind: 'herb', from: 7, locs: ['forest'],
    name: t('Черна боровинка', 'Bilberry'), folk: t('черника, боровница', 'whortleberry, blaeberry'),
    clue: t('Ниско храстче с ръбести зелени клонки и черно-сини плодове, които боядисват езика.', 'A low bush with ridged green twigs and blue-black berries that stain your tongue.'),
    look: t('Дребни назъбени листа, които падат наесен. Плодът расте единично, върху храст.', 'Small toothed leaves that drop in autumn. The berries grow singly, on a bush.'),
    habitat: t('Иглолистни гори и високи пасища над 800 м.', 'Conifer woods and high pastures above 800 m.'),
    part: t('Плодове, листа', 'Berries, leaves'), season: t('Плод: август – септември', 'Berries: August – September'),
    dry: t('Плодовете на сянка, до 60 °C.', 'Berries in shade, up to 60 °C.'),
    use: t('Сушените плодове стягат разстроен стомах. С отварата се прави и гаргара.', 'The dried berries settle a loose stomach. The decoction also makes a gargle.'),
    prep: t('Отвара от сушените плодове.', 'Decoction of the dried berries.'),
    safety: t('Не я бъркай с лудото биле: там плодът е единична лъскава черна ягода върху зелена звезда.', 'Never confuse it with belladonna, whose single shiny black berry sits on a green star.'),
    src: [['05', 113], ['89', 33]]
  },
  {
    id: 'juniper', latin: 'Juniperus communis', kind: 'herb', from: 7, locs: ['forest', 'highalp'],
    name: t('Обикновена хвойна', 'Juniper'), folk: t('смрика, синя хвойна', 'common juniper'),
    clue: t('Бодливи игли по три в прешлен и синкави шишарко-зърна.', 'Prickly needles in whorls of three and bluish cones like berries.'),
    look: t('Вечнозелен храст. Плодчето узрява чак на втората година: от зелено става тъмносиньо, с восъчен налеп.', 'An evergreen shrub. The cones ripen only in the second year, turning from green to dark blue with a waxy bloom.'),
    habitat: t('Сухи и каменисти места сред горите до 1700 м.', 'Dry stony ground among woods up to 1700 m.'),
    part: t('Зрели шишарко-зърна', 'Ripe cones'), season: t('Есен', 'Autumn'),
    dry: t('На сянка, до 35 °C.', 'In shade, up to 35 °C.'),
    use: t('Подправка и билка с пикочогонно действие. С клонките опушват хижите.', 'A spice and a diuretic herb. The twigs are burned to smoke out mountain huts.'),
    prep: t('Подправка; запарка от счукани зърна.', 'Spice; infusion of crushed cones.'),
    safety: t('Не е за хора с болни бъбреци, за бременни и за деца.', 'Not for people with kidney disease, pregnant women or children.'),
    src: [['05', 42]]
  },
  {
    id: 'arnica', latin: 'Arnica montana', kind: 'herb', from: 7, locs: ['highalp'], protected: true, keep: true,
    name: t('Арника', 'Arnica'), folk: t('планинска арника', 'mountain tobacco'),
    clue: t('Едра оранжево-жълта кошничка, розетка до земята и само 2–3 двойки листа по стъблото.', 'A large orange-yellow head, a ground rosette and just 2–3 pairs of stem leaves.'),
    look: t('Стъбло до 60 см с жлезисти власинки. Езичестите цветчета често изглеждат разрошени.', 'Stem up to 60 cm with glandular hairs. The ray florets often look windblown.'),
    habitat: t('Високопланински ливади в Средна и Северна Европа; в България се отглежда в градини.', 'High mountain meadows of central and northern Europe; in Bulgaria a garden plant.'),
    part: t('Цветни кошнички', 'Flower heads'), season: t('Юни – юли', 'June – July'),
    dry: t('На сянка, до 60 °C.', 'In shade, up to 60 °C.'),
    use: t('Компрес при натъртено и навехнато, когато кожата е здрава.', 'A compress for bruises and sprains where the skin is whole.'),
    prep: t('Разреден извлек или мехлем отвън.', 'Diluted extract or ointment, outside only.'),
    safety: t('Само отвън и само върху здрава кожа, от 12 години нагоре. Погълната е опасна. На много места е защитена.', 'Outside only and on unbroken skin only, from age 12. Dangerous if swallowed. Protected in many places.'),
    src: [['73', 62], ['89', 27]]
  },
  {
    id: 'gentian', latin: 'Gentiana lutea', kind: 'herb', from: 7, locs: ['highalp'], protected: true, keep: true,
    name: t('Жълта тинтява', 'Yellow gentian'), folk: t('горчивка, жълта линцура', 'bitterwort'),
    clue: t('Едри голи листа, две по две едно срещу друго, и жълти цветове в пазвите им.', 'Large bare leaves in pairs facing each other, with yellow flowers where they meet.'),
    look: t('Стъбло до 1,5 м. Цъфти чак след години. Коренът е жълтеникав отвътре и е много горчив.', 'Stem up to 1.5 m. It flowers only after years. The root is yellowish inside and extremely bitter.'),
    habitat: t('Каменисти склонове около 2000 м.', 'Stony slopes around 2000 m.'),
    part: t('Корен', 'Root'), season: t('Есен, само от отглеждани растения', 'Autumn, from cultivated plants only'),
    dry: t('Веднага след копаене, до 60 °C, за да не ферментира.', 'Right after digging, up to 60 °C, so it does not ferment.'),
    use: t('Царицата на горчивите билки: събужда апетита и храносмилането.', 'Queen of the bitter herbs: it wakes appetite and digestion.'),
    prep: t('Отвара или студен извлек.', 'Decoction or cold extract.'),
    safety: t('Преди цъфтеж се бърка със смъртно отровната бяла чемерика. Защитена в България. Не се копае!', 'Before flowering it is confused with deadly white hellebore. Protected in Bulgaria. Never dig it!'),
    src: [['05', 130], ['73', 121]]
  },
  {
    id: 'icelandmoss', latin: 'Cetraria islandica', kind: 'herb', from: 8, locs: ['icecave', 'forest'],
    name: t('Исландски лишей', 'Iceland moss'), folk: t('планински лишей', 'Iceland lichen'),
    clue: t('Не е цвете, нито мъх: твърди кафяво-зелени ленти, разклонени като еленови рога.', 'Neither flower nor moss: stiff brown-green ribbons forked like antlers.'),
    look: t('До 10 см. По ръба има къси четинки, а отдолу е по-светъл, с белезникави петна.', 'Up to 10 cm. Short bristles line the edge; the paler underside has whitish spots.'),
    habitat: t('Каменисти и сенчести места във високата планина.', 'Stony, shady places high in the mountains.'),
    part: t('Целият лишей', 'The whole lichen'), season: t('През цялата година', 'All year round'),
    dry: t('На сянка, до 60 °C.', 'In shade, up to 60 °C.'),
    use: t('Слузта му обвива и смекчава раздразненото гърло, а горчивината събужда апетита.', 'Its mucilage coats and soothes a sore throat; its bitterness wakes the appetite.'),
    prep: t('Кратка отвара.', 'Short decoction.'),
    safety: t('Расте много бавно и попива замърсяване. Бере се малко и далеч от пътища.', 'It grows very slowly and soaks up pollution. Take little, far from roads.'),
    src: [['73', 134]]
  },
  {
    id: 'rosehip', latin: 'Rosa canina', kind: 'herb', from: 11, locs: ['scree', 'gorge'],
    name: t('Шипка', 'Dog rose'), folk: t('дива роза, див трендафил', 'rosehip'),
    clue: t('Дъговиден бодлив храст с червени лъскави плодчета.', 'An arching thorny shrub with shiny red hips.'),
    look: t('Шиповете са извити надолу като сърпове. Листата имат 5–7 назъбени листчета, цветът е бледорозов.', 'The thorns curve down like sickles. Leaves have 5–7 toothed leaflets; the flower is pale pink.'),
    habitat: t('Храсталаци и каменисти склонове до 2000 м.', 'Scrub and stony slopes up to 2000 m.'),
    part: t('Зрели, но още твърди плодове', 'Ripe but still firm hips'), season: t('Есен', 'Autumn'),
    dry: t('Цели, на сянка или в сушилня.', 'Whole, in shade or a dryer.'),
    use: t('Плод, богат на витамин C – зимната сила на планинците.', 'A fruit rich in vitamin C, the winter strength of mountain folk.'),
    prep: t('Отвара от счукани плодове.', 'Decoction of the crushed hips.'),
    safety: t('Прецежда се през кърпа: власинките вътре дразнят гърлото.', 'Strain through a cloth: the hairs inside irritate the throat.'),
    src: [['05', 194], ['89', 157]]
  },

  // --- Poisonous plants: they can be recognised, never picked. ---
  {
    id: 'hellebore', latin: 'Veratrum album', kind: 'poison', from: 7, locs: ['highalp'],
    name: t('Бяла чемерика', 'White hellebore'), folk: t('мечкина трева', 'false helleborine'),
    clue: t('Едри надиплени листа, едно по едно нагоре по стъблото, мъхести отдолу.', 'Large pleated leaves placed one by one up the stem, downy beneath.'),
    look: t('Последователни листа, които обхващат стъблото. Зеленикави цветове в разклонена метлица. Често расте до тинтявата.', 'Alternate leaves that clasp the stem. Greenish flowers in a branching plume. It often grows right beside gentian.'),
    habitat: t('Влажни планински поляни до 2000 м.', 'Damp mountain meadows up to 2000 m.'),
    twin: 'gentian',
    danger: t('Цялото растение е силно отровно: гадене, повръщане, бавен пулс, спадане на кръвното.', 'The whole plant is highly poisonous: nausea, vomiting, slow pulse, falling blood pressure.'),
    src: [['05', 57], ['73', 258]]
  },
  {
    id: 'belladonna', latin: 'Atropa bella-donna', kind: 'poison', from: 7, locs: ['forest'],
    name: t('Лудо биле', 'Deadly nightshade'), folk: t('беладона, старо биле, бясно биле', 'belladonna'),
    clue: t('Единична лъскава черна ягода върху зелена петолъчна чашка.', 'A single glossy black berry on a green five-pointed calyx.'),
    look: t('Стъбло до 3 м, кафяво-виолетови увиснали камбанки. Плодът има виолетов сок.', 'Stem up to 3 m, drooping brown-violet bells. The berry has violet juice.'),
    habitat: t('Влажни сечища в букови гори до 1600 м.', 'Damp clearings in beech woods up to 1600 m.'),
    twin: 'bilberry',
    danger: t('Няколко плода могат да убият дете. Признаци: сухи уста, огромни зеници, бълнуване.', 'A few berries can kill a child. Signs: dry mouth, huge pupils, delirium.'),
    src: [['05', 74], ['89', 93]]
  },
  {
    id: 'foxglove', latin: 'Digitalis lanata', kind: 'poison', from: 7, locs: ['scree'],
    name: t('Вълнест напръстник', 'Woolly foxglove'), folk: t('бесниче, овча опашка, дедов зъб', 'Grecian foxglove'),
    clue: t('Кълбести сивожълти цветове с лилави жилки, наредени по дълъг мъхест грозд.', 'Bulging grey-yellow flowers with purple veins along a tall woolly spike.'),
    look: t('Единично тъмнолилаво стъбло до 1 м и продълговати последователни листа.', 'A single dark purple stem up to 1 m and long alternate leaves.'),
    habitat: t('Сухи припечни места на Балканите. На сипея го е засял старият аптекар – зад ограда.', 'Dry sunny places in the Balkans. On the scree the old pharmacist sowed it, behind a fence.'),
    twin: null,
    danger: t('От него се прави лекарство за сърце, но само в завод и само по рецепта. Вкъщи е отрова.', 'It is the source of a heart medicine, but only from a factory and on prescription. At home it is a poison.'),
    src: [['05', 58], ['89', 108]]
  },
  {
    id: 'autumncrocus', latin: 'Colchicum autumnale', kind: 'poison', from: 5, locs: ['meadow'],
    name: t('Мразовец', 'Autumn crocus'), folk: t('есенен минзухар, кърпикожух', 'meadow saffron'),
    clue: t('Наесен – гол бледолилав цвят без листа. Напролет – само сочни листа с плод в средата.', 'In autumn a bare pale lilac flower without leaves; in spring only fleshy leaves around a seed pod.'),
    look: t('Цветът има шест дяла и шест тичинки. Пролетните му листа се бъркат с тези на дивия чесън.', 'The flower has six lobes and six stamens. In spring its leaves are mistaken for wild garlic.'),
    habitat: t('Ливади и пасища до 2000 м.', 'Meadows and pastures up to 2000 m.'),
    twin: null,
    danger: t('Съдържа колхицин. Признаците идват със закъснение от часове, затова звъним веднага.', 'It contains colchicine. The signs come hours late, so call at once.'),
    src: [['05', 228]]
  },

  // --- The one invented plant in the book. ---
  {
    id: 'stardew', latin: 'Ros stellarum', kind: 'legend', from: 9, locs: ['stillkar'],
    name: t('Звездна роса', 'Star-dew'), folk: t('цветето на Щилкар', 'the flower of Stillkar'),
    clue: t('Цъфти една нощ в годината – до онзи, който каже истината на глас.', 'It blooms one night a year, beside whoever speaks the truth aloud.'),
    look: t('Осем сребърни листчета и капка светлина в средата. През деня прилича на обикновен камък.', 'Eight silver petals with a drop of light in the middle. By day it looks like an ordinary stone.'),
    habitat: t('Само на брега на езерото в Щилкар.', 'Only on the shore of the lake in Stillkar.'),
    part: t('Нищо. Тя не се бере.', 'Nothing. It is not for picking.'), season: t('Нощта на 12 август', 'The night of 12 August'),
    dry: t('–', '–'),
    use: t('Не лекува тялото. Помага да изречеш онова, което те боли.', 'It does not heal the body. It helps you say the thing that hurts.'),
    prep: t('Сядаш до нея и говориш.', 'You sit beside it and speak.'),
    safety: t('Това растение е измислено за тази история. Няма го в никоя книга за билки.', 'This plant was invented for this story. You will not find it in any herbal.'),
    src: []
  }
]

export const herbById = Object.fromEntries(HERBS.map((h) => [h.id, h]))
export const REAL_HERBS = HERBS.filter((h) => h.kind === 'herb')
export const POISONS = HERBS.filter((h) => h.kind === 'poison')

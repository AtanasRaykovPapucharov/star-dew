const t = (bg, en) => ({ bg, en })
/** x / y are coordinates on the 1000 × 700 map drawing; `from` = chapter that opens the place. */
export const PLACES = [
  { id: 'town', x: 210, y: 590, from: 1, alt: 1240, name: t('Оберлихт', 'Oberlicht'), about: t('Градче с 900 души, една пекарна и една липа на площада. Името значи „горна светлина“: слънцето идва тук първо и си тръгва последно.', 'A town of 900 people, one bakery and one linden on the square. The name means “upper light”: the sun comes here first and leaves last.') },
  { id: 'meadow', x: 415, y: 545, from: 1, alt: 1410, name: t('Камбанената ливада', 'Bell Meadow'), about: t('Напролет снегът се дръпва на ивици и под него вече чакат игликите.', 'In spring the snow draws back in strips and the cowslips are already waiting beneath.') },
  { id: 'gorge', x: 105, y: 440, from: 6, alt: 1130, name: t('Долът на Луната', 'Moon Gorge'), about: t('Хладен дол с река, която се чува и когато не се вижда.', 'A cool gorge with a river you can hear even when you cannot see it.') },
  { id: 'cabin', x: 455, y: 385, from: 2, alt: 1680, name: t('Къщичката на билото', 'The cabin on the ridge'), about: t('Лиственица, каменен покрив, син прозорец. Градина колкото два чаршафа.', 'Larch wood, a stone roof, a blue window. A garden the size of two bedsheets.') },
  { id: 'forest', x: 265, y: 300, from: 7, alt: 1570, name: t('Шепнещата гора', 'Whispering Wood'), about: t('Смърчове с бради от лишей. Под тях е тихо като в библиотека.', 'Spruces with beards of lichen. Beneath them it is as quiet as a library.') },
  { id: 'scree', x: 655, y: 420, from: 5, alt: 1820, name: t('Слънчевият сипей', 'Sunny Scree'), about: t('Камъните пазят топлината до полунощ. Гущерите знаят това.', 'The stones hold their warmth till midnight. The lizards know it.') },
  { id: 'highalp', x: 610, y: 255, from: 7, alt: 2050, name: t('Високото пасище', 'The High Alp'), about: t('Арника, тинтява и чемерика растат рамо до рамо. Тук гледаш два пъти.', 'Arnica, gentian and hellebore grow shoulder to shoulder. Here you look twice.') },
  { id: 'icecave', x: 795, y: 205, from: 8, alt: 2390, name: t('Пеещият лед', 'The Singing Ice'), about: t('Пещера, в която вятърът свири на ледени тръби.', 'A cave where the wind plays pipes of ice.') },
  { id: 'stillkar', x: 880, y: 90, from: 9, alt: 2510, name: t('Щилкар', 'Stillkar'), about: t('Циркус между три върха. Няма го на нито една официална карта.', 'A hollow between three peaks. It is on no official map.') }
]
export const placeById = Object.fromEntries(PLACES.map((p) => [p.id, p]))
/** Pairs of places joined by a path on the map. */
export const PATHS = [['town', 'meadow'], ['town', 'gorge'], ['meadow', 'cabin'], ['cabin', 'forest'], ['cabin', 'scree'], ['forest', 'highalp'], ['scree', 'highalp'], ['highalp', 'icecave'], ['icecave', 'stillkar']]

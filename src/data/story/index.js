import part1 from './part1.js'
import part2 from './part2.js'
import part3 from './part3.js'

const t = (bg, en) => ({ bg, en })

export const NODES = { ...part1, ...part2, ...part3 }

/** Odd chapters belong to Nada, even ones to Maura. `lessons` gate a chapter. */
export const CHAPTERS = [
  { n: 1, pov: 'nada', start: 'c1a', place: 'meadow', title: t('Снегът въздъхва', 'The snow sighs') },
  { n: 2, pov: 'maura', start: 'c2a', place: 'cabin', title: t('Козата, която не искаше да се прибере', 'The goat that would not come in') },
  { n: 3, pov: 'nada', start: 'c3a', place: 'cabin', title: t('Градина, обърната наопаки', 'A garden upside down') },
  { n: 4, pov: 'maura', start: 'c4a', place: 'town', title: t('Чифт сини чорапи', 'A pair of blue socks') },
  { n: 5, pov: 'nada', start: 'c5a', place: 'meadow', lessons: ['rules', 'parts'], title: t('Дванайсет иглики', 'Twelve cowslips') },
  { n: 6, pov: 'maura', start: 'c6a', place: 'cabin', title: t('Врата с ключ до нея', 'A door with its key beside it') },
  { n: 7, pov: 'nada', start: 'c7a', place: 'highalp', lessons: ['season', 'twins'], title: t('Картата на Лука', 'Luka’s map') },
  { n: 8, pov: 'maura', start: 'c8a', place: 'icecave', lessons: ['firstaid'], title: t('Пеещият лед', 'The singing ice') },
  { n: 9, pov: 'nada', start: 'c9a', place: 'stillkar', title: t('Където годината се прибира', 'Where the year goes home') },
  { n: 10, pov: 'maura', start: 'c10a', place: 'stillkar', title: t('Кутия от бисквити', 'A biscuit tin') },
  { n: 11, pov: 'nada', start: 'c11a', place: 'town', title: t('Две сестри', 'Two sisters') },
  { n: 12, pov: 'maura', start: 'c12a', place: 'town', title: t('Салонът', 'The hall') },
  { n: 13, pov: 'nada', start: 'c13a', place: 'cabin', lessons: ['brew', 'heart'], herbs: 10, title: t('Зимни гуми', 'Winter tyres') },
  { n: 14, pov: 'maura', start: 'c14a', place: 'cabin', title: t('Тримата на масата', 'Three at the table') }
]
export const chapterByN = Object.fromEntries(CHAPTERS.map((c) => [c.n, c]))

/** Bond needed for each ending, best first. The first match wins. */
export const ENDINGS = [
  { node: 'c14a', id: 'garden', bond: 24, notFlag: 'picked', title: t('Цветето, което слезе само', 'The flower that came down') },
  { node: 'c14b', id: 'door', bond: 20, title: t('Отворената врата', 'The open door') },
  { node: 'c14c', id: 'path', bond: -99, title: t('Лампа на прозореца', 'A lamp in the window') }
]
export const pickEnding = (bond, flags) => ENDINGS.find((e) => bond >= e.bond && !(e.notFlag && flags[e.notFlag]))

/** A paragraph is a string or { if: flag, p } / { ifNot: [flags], p }. */
export function visibleText (paras, flags) {
  return paras
    .filter((x) => typeof x === 'string' || (x.if ? !!flags[x.if] : x.ifNot.every((f) => !flags[f])))
    .map((x) => (typeof x === 'string' ? x : x.p))
}

import { HERBS, herbById } from './herbs.js'
import { ORDERS } from './lessons.js'

const t = (bg, en) => ({ bg, en })
export const BY_HEART = 3      // right answers in practice until a plant counts as known by heart
export const ROUND = 8
export const ROUND_PASS = 6
const PLANTS = HERBS.filter((h) => h.kind !== 'legend')
export const PLANT_COUNT = PLANTS.length

/** Plants the reader has met: collected herbs and recognised poisons. */
export const metPlants = (s) => PLANTS.filter((h) => s.herbs[h.id] || s.poisons[h.id]).map((h) => h.id)

// Herbs that help with the same complaint must not stand side by side in a question about use.
const alike = (a, b) => ORDERS.some((o) => o.herbs?.includes(a) && o.herbs.includes(b))
const pic = (h) => ({ herb: h.id })
const why = (h) => t(`${h.name.bg}: ${lower(h.clue.bg)}`, `${h.name.en}: ${lower(h.clue.en)}`)
const lower = (s) => s[0].toLowerCase() + s.slice(1)

const KINDS = {
  name: { q: () => t('Кое е това растение?', 'Which plant is this?'), show: true, n: 4, o: (h) => h.name },
  clue: { q: (h) => t(`Намери растението по описанието. ${h.clue.bg}`, `Find the plant by its description. ${h.clue.en}`), n: 3, o: pic },
  use: { q: (h) => t(`Коя билка е това? ${h.use.bg}`, `Which herb is this? ${h.use.en}`), n: 3, o: (h) => h.name, fits: (h, d) => d.kind === 'herb' && !alike(h.id, d.id) },
  danger: { q: () => t('Кое от трите никога не пипаш?', 'Which of the three do you never touch?'), n: 3, o: pic, fits: (h, d) => d.kind === 'herb' }
}

/** Eight questions, the least known plants first. The right answer is always option 0; the quiz shuffles. */
export function buildRound (ids, memo = {}, rand = Math.random) {
  const mix = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
  const queue = mix([...ids]).sort((a, b) => (memo[a] || 0) - (memo[b] || 0))
  return Array.from({ length: ROUND }, (_, i) => {
    const h = herbById[queue[i % queue.length]]
    const kinds = h.kind === 'poison' ? ['name', 'clue', 'danger'] : ['name', 'clue', 'use']
    const k = KINDS[kinds[(Math.floor(i / queue.length) + Math.floor(rand() * 3)) % 3]]
    const others = mix(PLANTS.filter((d) => d.id !== h.id && (!k.fits || k.fits(h, d)))).slice(0, k.n - 1)
    return { id: h.id, q: k.q(h), pic: k.show ? h.id : undefined, o: [h, ...others].map(k.o), a: 0, why: why(h) }
  })
}

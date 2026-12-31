// Game Book Hub: какво споделя книгата с профила на читателя – докъде е стигнал, отговорите и финалите.
// Без връзка с хъба всяко от тези извиквания е безобидно: SDK-то пази финалите и ги праща по-късно.
import { watch } from 'vue'
import { gbh } from './gbh.js'
import { CHAPTERS, NODES } from './data/story/index.js'

/** открит край → в профила в хъба („N от M края“) и книгата се отбелязва като завършена */
export function reportEnding(id) {
  if (!id) return
  gbh.ending(String(id)).catch(() => {})
  gbh.complete().catch(() => {})
}

/** отговор на въпрос → в отчета за родителя */
export const reportAnswer = (ref, right) => gbh.task(ref, right)

/** краищата, открити преди връзката с хъба (или на друго устройство) – от запазената игра в localStorage */
export function reportSavedEndings(key = 'zvezdna-rosa.save', field = 'endings') {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null')
    const ids = Array.isArray(saved?.[field]) ? saved[field] : []
    const known = new Set(gbh.localEndings())
    for (const id of ids) if (!known.has(id)) gbh.ending(String(id)).catch(() => {})
  } catch {
    /* няма запис или е повреден */
  }
}

/** „Глава 4: Чифт сини чорапи, 40%“ – това, което хъбът показва до книгата */
export function statusOf(game) {
  const ch = game.started && CHAPTERS.find((c) => c.n === NODES[game.gate || game.node]?.ch)
  return ch ? { label: `Глава ${ch.n}: ${ch.title.bg}`, label_en: `Chapter ${ch.n}: ${ch.title.en}`, percent: game.progress } : null
}

/** Следи играта и съобщава на хъба, когато се отвори глава или напредъкът се промени. */
export function followGame(game) {
  watch(() => JSON.stringify(statusOf(game)), (s) => { if (s !== 'null') gbh.status(JSON.parse(s)) }, { immediate: true })
  watch(() => game.chapter, (n, old) => { if (n > old) gbh.chapter(`ch-${n}`) })
}

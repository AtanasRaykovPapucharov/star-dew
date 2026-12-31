/**
 * Walks the whole game without a browser: `npm test`.
 * Checks links, translations, pictures, quizzes, and that no player can get stuck.
 */
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { createPinia, setActivePinia } from 'pinia'
import { NODES, CHAPTERS, ENDINGS, pickEnding } from '../src/data/story/index.js'
import { HERBS, REAL_HERBS, herbById, BOOKS } from '../src/data/herbs.js'
import { LESSONS, ORDERS, METHODS } from '../src/data/lessons.js'
import { SKILLS, PERKS, BADGES } from '../src/data/skills.js'
import { PLACES, placeById } from '../src/data/places.js'
import { CUTS, KEEP } from '../src/data/cuts.js'
import { HERB_ART_IDS } from '../src/art/herbArt.js'
import { SCENE_IDS } from '../src/art/sceneArt.js'
import { NOTES } from '../src/data/story/notes.js'
import { buildRound, metPlants, ROUND, BY_HEART, PLANT_COUNT } from '../src/data/practice.js'
import { statusOf } from '../src/hub.js'
import { useGame, restore } from '../src/stores/game.js'
import bgUi from '../src/i18n/bg/index.js'
import enUi from '../src/i18n/en/index.js'

const runs = Number(process.argv[2] || 3000)
const CYR = /[А-Яа-я]/
const LAT = /[A-Za-z]/
let texts = 0
function bilingual (x, path) {
  if (!x || typeof x !== 'object') return
  if ('bg' in x && 'en' in x) {
    texts++
    if (Array.isArray(x.bg)) {
      assert.equal(x.bg.length, x.en.length, `${path}: different number of paragraphs`)
      x.bg.forEach((p, i) => { const q = x.en[i]; assert.equal(typeof p, typeof q, path); if (typeof p === 'object') assert.deepEqual([p.if, p.ifNot], [q.if, q.ifNot], path); const [a, b] = [p.p || p, q.p || q]; assert.ok(CYR.test(a) && !/[А-Яа-я]/.test(b) && b.length > 5, `${path}[${i}]`) })
    } else { assert.ok(x.bg && x.en, `${path}: empty text`); assert.ok(!CYR.test(x.en), `${path}: Cyrillic in English`); if (LAT.test(x.en) && x.en.length > 3) assert.ok(CYR.test(x.bg), `${path}: no Bulgarian`) }
    return
  }
  Object.entries(x).forEach(([k, v]) => bilingual(v, `${path}.${k}`))
}
Object.entries({ NODES, HERBS, LESSONS, ORDERS, METHODS, SKILLS, PERKS, BADGES, PLACES, CHAPTERS, ENDINGS, CUTS, KEEP, BOOKS }).forEach(([k, v]) => bilingual(v, k))

// Links, pictures and questions
const quiz = (qs, where) => qs.forEach((q, i) => { assert.ok(q.a >= 0 && q.a < q.o.length, `${where} q${i}`); q.o.forEach((o) => { if (o.herb) assert.ok(herbById[o.herb], `${where}: ${o.herb}`) }) })
const reach = new Set(CHAPTERS.map((c) => c.start).concat(ENDINGS.map((e) => e.node)))
const link = (id, from) => { if (id === 'ending') return; assert.ok(NODES[id], `${from} -> ${id}`); reach.add(id) }
Object.entries(NODES).forEach(([id, n]) => {
  assert.ok(SCENE_IDS.includes(n.art), `${id}: scene ${n.art}`)
  ;(n.choices || []).forEach((c) => { if (c.roll) { link(c.ok, id); link(c.fail, id) } else link(c.to, id) })
  if (n.trial) { link(n.trial.ok, id); link(n.trial.fail, id); quiz(n.trial.qs, id) }
  if (n.pack) link(n.pack.to, id)
  assert.ok(n.end || n.choices || n.trial || n.pack, `${id}: dead end`)
  const fx = [n.fx, ...(n.choices || []).map((c) => c.fx)].filter(Boolean)
  fx.forEach((f) => { if (f.herb) assert.ok(herbById[f.herb]); if (f.poison) assert.ok(herbById[f.poison]); if (f.badge) assert.ok(BADGES.some((b) => b.id === f.badge), f.badge) })
})
assert.deepEqual(Object.keys(NODES).filter((id) => !reach.has(id)), [], 'unreachable pages')
CHAPTERS.forEach((c, i) => { assert.equal(c.pov, i % 2 ? 'laura' : 'neda', 'chapters must alternate'); assert.ok(placeById[c.place]) })
LESSONS.forEach((l) => { quiz(l.quiz, l.id); l.cards.forEach((c) => [c.pic, c.pic2].filter(Boolean).forEach((p) => assert.ok(herbById[p]))) })
ORDERS.forEach((o) => { assert.ok(METHODS.some((m) => m.id === o.method)); (o.herbs || []).forEach((h) => assert.ok(herbById[h])) })
HERBS.forEach((h) => { assert.ok(HERB_ART_IDS.includes(h.id), `no picture: ${h.id}`); h.locs.forEach((l) => assert.ok(placeById[l])); h.src.forEach(([b]) => assert.ok(BOOKS[b])) })

// Every chapter leaves one page behind
bilingual(NOTES, 'notes'); assert.deepEqual(NOTES.map((n) => n.n), CHAPTERS.map((c) => c.n))
// Practice: every question has one right answer, no option twice, and never gives the name away
const all = metPlants({ herbs: Object.fromEntries(REAL_HERBS.map((h) => [h.id, 1])), poisons: Object.fromEntries(HERBS.filter((h) => h.kind === 'poison').map((h) => [h.id, true])) })
assert.equal(all.length, PLANT_COUNT)
for (let i = 0; i < 400; i++) {
  const qs = buildRound(i % 2 ? all : all.slice(0, 3), { [all[0]]: BY_HEART })
  assert.equal(qs.length, ROUND)
  qs.forEach((q) => {
    const [bg, en] = ['bg', 'en'].map((l) => herbById[q.id].name[l].toLowerCase().split(' ').pop())
    assert.ok(!q.q.bg.toLowerCase().includes(bg) && (q.id === 'icelandmoss' || !q.q.en.toLowerCase().includes(en)), `the question names the plant: ${q.q.bg} | ${q.q.en}`)
    assert.equal(new Set(q.o.map((o) => o.herb || o.bg)).size, q.o.length)
    assert.ok((q.o[0].herb || q.o[0].bg) === (q.o[0].herb ? q.id : herbById[q.id].name.bg))
  })
}

// Damaged or old saves must still open
const good = { started: true, node: 'c5a', chapter: 5, done: [1, 2, 3, 4], xp: { observe: 4 }, str: 6 }
assert.equal(restore(JSON.stringify(good)).node, 'c5a'); assert.equal(restore(good).xp.heart, 2)
;[null, '', '{', '[]', '7', { started: true, node: 'gone' }, { herbs: null, badges: 'x', str: 'many' }].forEach((raw) => { const s = restore(raw); assert.equal(typeof s.str, 'number'); assert.ok(Array.isArray(s.badges)); assert.ok(!s.started || s.node || s.gate) })
// Saves from before version 1.2 hold the heroines' old names inside the reward keys
assert.deepEqual(Object.keys(restore({ ...good, earned: { 'c:c4b:Ask Nada about Maura': true } }).earned), ['c:c4b:Ask Neda about Laura'])
assert.deepEqual(restore({ ...good, earned: null }).earned, {})
// A restart keeps what belongs to the reader; the hub hears the right chapter; an unchanged game is not written again
{
  setActivePinia(createPinia()); const g = useGame(); let writes = 0; const box = {}
  const old = globalThis.localStorage
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: (k) => box[k] ?? null, setItem: (k, v) => { box[k] = v; writes++ } } })
  assert.equal(statusOf(g), null)
  g.endings = ['path']; g.practise('thyme', true); g.practise('thyme', false); g.practise('nettle', true); g.newGame()
  assert.deepEqual([g.endings, g.memo.thyme, g.memo.nettle, g.herbCount], [['path'], 0, 1, 0])
  assert.equal(statusOf(g).label, 'Глава 1: Снегът въздъхва')
  g.save(); g.save(); assert.equal(writes, 1)
  box['zvezdna-rosa.save'] = JSON.stringify({ ...JSON.parse(box['zvezdna-rosa.save']), gate: 'c5a', chapter: 4 }); g.reload(); assert.equal(g.gate, 'c5a')
  g.save(); assert.equal(writes, 1)
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: old })
}
// Every interface text is used, and every text the code asks for exists in both languages
const flat = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' && !Array.isArray(v) ? flat(v, `${p}${k}.`) : [p + k]))
const uiKeys = flat(bgUi); assert.deepEqual(uiKeys, flat(enUi))
const files = readdirSync(new URL('../src', import.meta.url), { recursive: true }).filter((f) => /\.(vue|js)$/.test(f))
const code = files.map((f) => readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf8')).join('\n')
const dynamic = /^(nav\.|story\.(neda|laura)$|herbs\.(habitat|part|season|dry|use|prep)$|journal\.(chapters|lessons|herbs|orders|endings)$)/
uiKeys.forEach((k) => assert.ok(dynamic.test(k) || code.includes(`'${k}'`), `unused interface text: ${k}`))
for (const [, k] of code.matchAll(/\bt\('([a-z]\w*\.\w+)'/gi)) assert.ok(uiKeys.includes(k), `missing interface text: ${k}`)
assert.ok(!/Маура|Нада\b|Maura\b(?!\\b)|\bNada\b(?!\\b)/.test(code.replace(/^.*earned.*$|^.*were called.*$/gm, '')), 'an old name is left')
// A paragraph with a condition must always have at least one page state in which it shows
const setFlags = new Set(Object.values(NODES).flatMap((n) => [n.fx, ...(n.choices || []).map((c) => c.fx)]).filter(Boolean).map((f) => f.flag).filter(Boolean))
Object.entries(NODES).forEach(([id, n]) => n.text.bg.forEach((q) => { if (typeof q === 'object') [q.if, ...(q.ifNot || [])].filter(Boolean).forEach((f) => assert.ok(setFlags.has(f), `${id}: nothing sets "${f}"`)) }))

// Random players
const ends = {}; const bonds = []; const stats = { steps: 0, seeds: 0, herbs: 0 }; const seen = new Set()
for (let i = 0; i < runs; i++) {
  setActivePinia(createPinia())
  const g = useGame(); g.newGame()
  const lazy = i % 3 === 0 // does only what the gates demand
  let guard = 0
  while (true) {
    assert.ok(guard++ < 900, `stuck at ${g.gate || g.node}`)
    if (g.gate) {
      LESSONS.filter((l) => g.isLessonOpen(l)).forEach((l) => { if (!lazy || g.gateNeeds.some((x) => x.id === l.id)) g.passLesson(l.id) })
      if (!lazy || g.gateNeeds.some((x) => x.type === 'herbs')) {
        for (let k = 0; k < 60 && (!lazy || g.gateNeeds.some((x) => x.type === 'herbs')); k++) {
          const spots = PLACES.filter((p) => p.from <= g.chapter && g.herbsAt(p.id).some((h) => !g.herbs[h.id]))
          if (!spots.length) break
          const trip = g.startForage(spots[Math.floor(Math.random() * spots.length)].id)
          if (!trip) { if (!g.rest()) break; continue }
          const pick = Math.random() < 0.7 ? trip.target : trip.options[Math.floor(Math.random() * 3)]
          if (g.identify(trip, pick) === 'ok') g.collect(trip.target, Math.random() < 0.7)
        }
      }
      PERKS.forEach((p) => g.buyPerk(p.id))
      if (!lazy) ORDERS.filter((o) => g.isOrderOpen(o)).forEach((o) => { const h = (o.herbs || [null]).find((x) => !x || g.herbs[x]); if (h !== undefined) assert.equal(g.tryOrder(o.id, h, o.method), 'ok') })
      assert.ok(g.openChapter(), `gate closed at ${g.gate}: ${JSON.stringify(g.gateNeeds)}`)
      continue
    }
    const n = g.current; seen.add(g.node)
    if (n.end) break
    if (n.pack) { const it = n.pack.items.map((x) => x.id).sort(() => Math.random() - 0.5).slice(0, n.pack.count); g.pack(it); continue }
    if (n.trial) { g.finishTrial(Math.random() < 0.7 ? n.trial.qs.length : 1); continue }
    const cs = g.visibleChoices(); const c = cs[Math.floor(Math.random() * cs.length)]
    if (c.roll) g.settleRoll(c, g.throwDice(c.roll)); else g.choose(c)
    stats.steps++
  }
  assert.equal(g.done.length, 14); assert.ok(g.str >= 0 && g.seeds >= 0)
  ends[g.current.ending] = (ends[g.current.ending] || 0) + 1; bonds.push(g.bond); stats.seeds += g.seeds; stats.herbs += g.herbCount
}
assert.equal(seen.size, Object.keys(NODES).length, `never visited: ${Object.keys(NODES).filter((x) => !seen.has(x))}`)
bonds.sort((a, b) => a - b)
assert.ok(pickEnding(99, {}).id === 'garden' && pickEnding(99, { picked: true }).id === 'door' && pickEnding(0, {}).id === 'path')
console.log(`OK  ${texts} bilingual texts, ${Object.keys(NODES).length} pages, ${REAL_HERBS.length} herbs, ${LESSONS.length} lessons`)
console.log(`OK  ${runs} full games, endings:`, ends, `| love min/median/max: ${bonds[0]}/${bonds[runs >> 1]}/${bonds[runs - 1]} p10 ${bonds[Math.floor(runs * 0.1)]} p75 ${bonds[Math.floor(runs * 0.75)]}`)

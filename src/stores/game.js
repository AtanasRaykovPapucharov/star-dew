import { defineStore } from 'pinia'
import { NODES, CHAPTERS, chapterByN, pickEnding } from '../data/story/index.js'
import { HERBS, REAL_HERBS, herbById } from '../data/herbs.js'
import { LESSONS, ORDERS } from '../data/lessons.js'
import { BY_HEART, PLANT_COUNT } from '../data/practice.js'
import { PERKS, perkById, levelOf, LAURA_SKILLS } from '../data/skills.js'
import { reportEnding } from '../hub.js'

export const SAVE_KEY = 'zvezdna-rosa.save'
export const STR_MAX = 10

const fresh = () => ({
  started: false,
  node: null,            // current story node
  gate: null,            // node that opens the next chapter, while its title page is shown
  chapter: 0,            // furthest chapter reached
  done: [],              // finished chapters
  str: STR_MAX,          // strength
  bond: 0,               // love between Neda and Laura
  flags: {},
  items: [],
  xp: { observe: 2, gather: 0, prepare: 0, mountain: 0, heart: 2 },
  seeds: 1,              // spent on perks
  perks: [],
  herbs: {},             // id -> chapter in which it was collected
  poisons: {},           // recognised poisonous plants
  lessons: {},           // id -> true when passed
  orders: {},            // id -> true when filled
  badges: [],
  endings: [],
  earned: {},            // keys of rewards already paid, so replaying never pays twice
  snaps: {},             // chapter -> state at its first page
  restedIn: 0,
  memo: {}               // id -> 0..3, how well the plant is known from practice
})

/** Merges a saved game over a fresh one and drops anything this version does not know. */
export function restore (raw) {
  const base = fresh()
  let s = null
  try { s = typeof raw === 'string' ? JSON.parse(raw) : raw } catch { /* damaged record */ }
  if (!s || typeof s !== 'object') return base
  Object.keys(base).forEach((k) => {
    const v = s[k]; const b = base[k]
    if (v === undefined || v === null) return
    if (b === null || (Array.isArray(b) ? Array.isArray(v) : typeof v === typeof b && !Array.isArray(v))) base[k] = v
  })
  base.xp = { ...fresh().xp, ...base.xp }
  // Reward keys hold the English text of a choice; the heroines were called Nada and Maura before version 1.2.
  base.earned = Object.fromEntries(Object.entries(base.earned).map(([k, v]) => [k.replace(/\bNada\b/g, 'Neda').replace(/\bMaura\b/g, 'Laura'), v]))
  if (base.node && !NODES[base.node]) base.node = null
  if (base.gate && !NODES[base.gate]) base.gate = null
  if (base.started && !base.node && !base.gate) base.gate = (chapterByN[base.chapter] || CHAPTERS[0]).start
  return base
}
const read = () => { try { return restore(localStorage.getItem(SAVE_KEY)) } catch { return fresh() } }

export const useGame = defineStore('game', {
  state: read,

  getters: {
    current: (s) => (s.node ? NODES[s.node] : null),
    pov: (s) => { const n = NODES[s.gate || s.node]; return n ? chapterByN[n.ch].pov : 'neda' },
    level: (s) => (skill) => levelOf(s.xp[skill]),
    herbCount: (s) => REAL_HERBS.filter((h) => s.herbs[h.id]).length,
    lessonCount: (s) => Object.keys(s.lessons).length,
    orderCount: (s) => Object.keys(s.orders).length,
    isLessonOpen: (s) => (l) => s.done.includes(l.after) || s.chapter > l.after,
    isOrderOpen: (s) => (o) => s.done.includes(o.after) || s.chapter > o.after,
    lensOn: (s) => s.perks.includes('lens'),
    rerollCost: (s) => (s.perks.includes('secondwind') ? 1 : 2),
    canRest: (s) => s.str < STR_MAX && (s.str === 0 || s.restedIn !== s.chapter),
    progress (s) {
      const parts = [s.done.length / CHAPTERS.length, this.lessonCount / LESSONS.length, this.herbCount / REAL_HERBS.length, this.orderCount / ORDERS.length]
      return Math.round((parts[0] * 0.4 + parts[1] * 0.2 + parts[2] * 0.25 + parts[3] * 0.15) * 100)
    },
    /** What the next chapter still asks for. */
    gateNeeds (s) {
      if (!s.gate) return []
      const ch = chapterByN[NODES[s.gate].ch]
      const out = (ch.lessons || []).filter((id) => !s.lessons[id]).map((id) => ({ type: 'lesson', id }))
      if (ch.herbs && this.herbCount < ch.herbs) out.push({ type: 'herbs', have: this.herbCount, want: ch.herbs })
      return out
    }
  },

  actions: {
    /** Writes only real changes: the hub takes every write for new progress. */
    save () {
      const now = JSON.stringify(this.$state)
      try { if (localStorage.getItem(SAVE_KEY) !== now) localStorage.setItem(SAVE_KEY, now) } catch { /* private mode */ }
    },
    /** Takes over the saved game when another tab or device has moved on. */
    reload () {
      const s = read()
      if (JSON.stringify(s) !== JSON.stringify(this.$state)) this.$patch((now) => { Object.assign(now, s) })
    },

    /** Endings found and plants learned by heart belong to the reader, so they outlive a restart. */
    newGame () { this.$patch((s) => { Object.assign(s, fresh(), { started: true, gate: 'c1a', endings: s.endings, memo: s.memo }) }) },

    // ── Rewards ──────────────────────────────────────────
    badge (id) { if (!this.badges.includes(id)) this.badges.push(id) },
    addXp (skill, n) { this.xp[skill] += n },
    addStr (n) { this.str = Math.max(0, Math.min(STR_MAX, this.str + n)) },
    addHerb (id) {
      if (this.herbs[id]) return false
      this.herbs[id] = this.chapter || 1
      this.badge('firstherb')
      if (this.herbCount >= 10) this.badge('ten')
      if (this.herbCount >= REAL_HERBS.length) this.badge('all')
      return true
    },
    /** `key` marks one-time rewards. Strength, love and flags are story state and always apply. */
    applyFx (fx, key) {
      if (!fx) return
      if (fx.str) this.addStr(fx.str)
      if (fx.bond) this.bond += fx.bond
      if (fx.flag) this.flags[fx.flag] = true
      if (this.earned[key]) return
      this.earned[key] = true
      Object.entries(fx.xp || {}).forEach(([k, n]) => this.addXp(k, n))
      if (fx.seeds) this.seeds += fx.seeds
      if (fx.herb) this.addHerb(fx.herb)
      if (fx.poison) this.poisons[fx.poison] = true
      if (fx.badge) this.badge(fx.badge)
    },

    // ── Moving through the story ─────────────────────────
    go (to) {
      if (to === 'ending') to = pickEnding(this.bond, this.flags).node
      const from = this.node && NODES[this.node].ch
      const next = NODES[to].ch
      if (next !== from) {
        if (from && !this.done.includes(from)) this.done.push(from)
        this.gate = to
      } else this.enter(to)
    },
    openChapter () {
      if (!this.gate || this.gateNeeds.length) return false
      const to = this.gate
      const ch = NODES[to].ch
      this.chapter = Math.max(this.chapter, ch)
      this.str = STR_MAX
      this.gate = null
      this.snaps[ch] = JSON.parse(JSON.stringify({ node: to, bond: this.bond, flags: this.flags, items: this.items }))
      this.enter(to)
      return true
    },
    enter (id) {
      this.node = id
      const n = NODES[id]
      this.applyFx(n.fx, `n:${id}`)
      if (n.end) { if (!this.done.includes(n.ch)) this.done.push(n.ch); if (!this.endings.includes(n.ending)) { this.endings.push(n.ending); reportEnding(n.ending) } }
    },
    visibleChoices () { return (this.current?.choices || []).filter((c) => !c.need || this.items.includes(c.need.item)) },
    choiceKey (c) { return `c:${this.node}:${c.t.en}` },
    /** A choice without dice. */
    choose (c) { this.applyFx(c.fx, this.choiceKey(c)); this.go(c.to) },
    pack (items) { this.items = [...items]; this.go(this.current.pack.to) },
    finishTrial (score) {
      const tr = this.current.trial
      const ok = score >= tr.pass
      if (ok && !this.earned[`t:${this.node}`]) { this.earned[`t:${this.node}`] = true; this.addXp(tr.skill, 2) }
      this.go(ok ? tr.ok : tr.fail)
    },
    replayChapter (n) {
      const snap = this.snaps[n]
      if (!snap) return
      const copy = JSON.parse(JSON.stringify(snap))
      this.bond = copy.bond; this.flags = copy.flags; this.items = copy.items
      this.done = this.done.filter((d) => d < n)
      Object.keys(this.snaps).forEach((k) => { if (+k > n) delete this.snaps[k] })
      this.node = null
      this.gate = copy.node
    },

    // ── Dice ─────────────────────────────────────────────
    rollMods (roll) {
      const laura = this.pov === 'laura'
      const mods = [{ type: 'skill', id: roll.skill, n: laura ? LAURA_SKILLS[roll.skill] : this.level(roll.skill) }]
      if (!laura) PERKS.filter((p) => p.bonus && p.skill === roll.skill && this.perks.includes(p.id)).forEach((p) => mods.push({ type: 'perk', id: p.id, n: p.bonus }))
      if (roll.item && this.items.includes(roll.item)) mods.push({ type: 'item', id: roll.item, n: 2 })
      return mods
    },
    throwDice (roll, rand = Math.random) {
      const a = 1 + Math.floor(rand() * 6)
      const b = 1 + Math.floor(rand() * 6)
      const mods = this.rollMods(roll)
      const total = a + b + mods.reduce((s, m) => s + m.n, 0)
      const sixes = a === 6 && b === 6
      const ones = a === 1 && b === 1
      const ok = sixes || (total >= roll.dc && !(ones && !this.perks.includes('hope')))
      return { a, b, mods, total, sixes, ones, ok }
    },
    reroll (roll, rand) {
      if (this.str < this.rerollCost) return null
      this.addStr(-this.rerollCost)
      return this.throwDice(roll, rand)
    },
    settleRoll (c, res) {
      const key = this.choiceKey(c)
      if (res.sixes) { this.badge('sixes'); if (!this.earned[`${key}:66`]) { this.earned[`${key}:66`] = true; this.seeds++ } }
      if (!this.earned[`${key}:roll`]) { this.earned[`${key}:roll`] = true; this.addXp(c.roll.skill, res.ok ? 2 : 1) }
      this.applyFx(c.fx, key)
      this.go(res.ok ? c.ok : c.fail)
    },

    // ── Learning ─────────────────────────────────────────
    passLesson (id) {
      if (this.lessons[id]) return false
      this.lessons[id] = true
      this.addXp(LESSONS.find((l) => l.id === id).skill, 3)
      this.seeds++
      this.addStr(2)
      if (id === 'twins') ['hellebore', 'belladonna', 'autumncrocus', 'foxglove'].forEach((p) => { this.poisons[p] = true })
      if (this.lessonCount >= LESSONS.length) this.badge('scholar')
      return true
    },
    /** One answer in practice: a plant climbs a step towards being known by heart, or slips back. */
    practise (id, right) {
      this.memo[id] = Math.max(0, Math.min(BY_HEART, (this.memo[id] || 0) + (right ? 1 : -1)))
      if (Object.values(this.memo).filter((n) => n >= BY_HEART).length >= PLANT_COUNT) this.badge('heart')
    },
    buyPerk (id) {
      const p = perkById[id]
      if (this.perks.includes(id) || this.seeds < p.cost || this.level(p.skill) < p.level) return false
      this.seeds -= p.cost
      this.perks.push(id)
      return true
    },
    /** Returns 'ok' or what was wrong: 'herb' | 'method'. */
    tryOrder (id, herb, method) {
      const o = ORDERS.find((x) => x.id === id)
      if (method !== o.method) return 'method'
      if (o.herbs && !o.herbs.includes(herb)) return 'herb'
      if (!this.orders[id]) {
        this.orders[id] = true
        this.addXp('prepare', 2)
        this.seeds += this.perks.includes('apron') ? 2 : 1
        if (id === 'ueli') this.badge('wise')
        if (this.orderCount >= 5) this.badge('healer')
      }
      return 'ok'
    },

    // ── Foraging ─────────────────────────────────────────
    herbsAt (place) { return HERBS.filter((h) => h.kind === 'herb' && h.locs.includes(place) && h.from <= this.chapter) },
    /** Pays the trip and returns { target, options } or null when nothing new grows here. */
    startForage (place, rand = Math.random) {
      const free = this.perks.includes('basket')
      const left = this.herbsAt(place).filter((h) => !this.herbs[h.id])
      if (!left.length || (!free && this.str < 1)) return null
      if (!free) this.addStr(-1)
      const target = left[Math.floor(rand() * left.length)]
      const twin = HERBS.find((h) => h.kind === 'poison' && h.twin === target.id)
      const poisons = HERBS.filter((h) => h.kind === 'poison' && h.locs.includes(place) && h.from <= this.chapter)
      const danger = twin || poisons[Math.floor(rand() * poisons.length)]
      const pool = REAL_HERBS.filter((h) => h.id !== target.id)
      const options = [target.id]
      if (danger) options.push(danger.id)
      while (options.length < 3) { const h = pool[Math.floor(rand() * pool.length)]; if (!options.includes(h.id)) options.push(h.id) }
      for (let i = options.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [options[i], options[j]] = [options[j], options[i]] }
      return { target: target.id, options }
    },
    /** First step of a trip. */
    identify (trip, picked) {
      trip.options.filter((id) => herbById[id].kind === 'poison').forEach((id) => { this.poisons[id] = true })
      if (picked === trip.target) { this.addXp('observe', 1); return 'ok' }
      if (herbById[picked].kind === 'poison') { this.addStr(-2); return 'poison' }
      return 'wrong'
    },
    /** Second step: a good cut brings the herb and experience, a poor one only the herb. */
    collect (id, goodCut) { this.addHerb(id); if (goodCut) this.addXp('gather', 1) },
    rest () { if (!this.canRest) return false; this.restedIn = this.chapter; this.addStr(5); return true }
  }
})

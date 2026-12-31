<template>
  <q-page class="wrap">
    <h1>{{ t('journal.title') }}</h1>
    <section class="jr-top">
      <div>
        <p class="jr-big">{{ game.progress }}%</p>
        <div class="meter" role="progressbar" :aria-valuenow="game.progress" aria-valuemin="0" aria-valuemax="100" :aria-label="t('journal.progress')"><i :style="{ width: game.progress + '%' }" /></div>
        <p class="muted">{{ t('journal.progress') }}</p>
      </div>
      <dl class="jr-counts">
        <div v-for="c in counts" :key="c.k"><dt>{{ t('journal.' + c.k) }}</dt><dd>{{ c.a }}<small>/{{ c.b }}</small></dd></div>
      </dl>
      <div class="jr-love"><p><Ico name="heart" /> {{ t('journal.love') }}</p><p class="jr-stage">{{ stage }}</p><div class="meter love"><i :style="{ width: Math.min(100, Math.max(3, game.bond / 28 * 100)) + '%' }" /></div></div>
    </section>

    <section>
      <h2>{{ t('journal.skills') }}</h2>
      <p class="muted">{{ t('journal.perksLead', { n: game.seeds }) }}</p>
      <div class="skills">
        <article v-for="s in SKILLS" :key="s.id" class="skill">
          <header><h3>{{ x(s.name) }}</h3><span>{{ t('journal.level', { n: game.level(s.id) }) }}</span></header>
          <p class="muted">{{ x(s.about) }}</p>
          <div class="steps" aria-hidden="true"><i v-for="n in 5" :key="n" :class="{ on: n <= game.level(s.id) }"><b v-if="n === game.level(s.id) + 1" :style="{ width: part(s.id) + '%' }" /></i></div>
          <p class="muted small">{{ game.level(s.id) >= 5 ? t('journal.max') : t('journal.toNext', { n: LEVELS[game.level(s.id) + 1] - game.xp[s.id] }) }}</p>
          <div v-for="p in PERKS.filter((q) => q.skill === s.id)" :key="p.id" class="perk" :class="{ on: game.perks.includes(p.id) }">
            <div><strong>{{ x(p.name) }}</strong><br><span class="muted">{{ x(p.about) }}</span></div>
            <span v-if="game.perks.includes(p.id)" class="good perk__state"><Ico name="check" /> {{ t('journal.bought') }}</span>
            <span v-else-if="game.level(s.id) < p.level" class="muted perk__state">{{ t('journal.needLevel', { n: p.level }) }}</span>
            <button v-else type="button" class="plain" :disabled="game.seeds < p.cost" @click="game.buyPerk(p.id)"><Ico name="seed" size="18" /> {{ t('journal.buy', { n: p.cost }) }}</button>
          </div>
        </article>
      </div>
    </section>

    <section>
      <h2>{{ t('journal.road') }}</h2>
      <p v-if="!game.started" class="muted">{{ t('journal.empty') }}</p>
      <ol class="road">
        <li v-for="c in reached" :key="c.n" :class="'pov-' + c.pov">
          <span class="road__pic" v-html="portraitSvg(c.pov)" />
          <div><strong>{{ c.n }}. {{ x(c.title) }}</strong><br><span class="muted">{{ t('story.' + c.pov) }}</span></div>
          <span v-if="c.n === nowCh && !finished" class="good road__now">{{ t('journal.now') }}</span>
          <button v-if="game.snaps[c.n] && (c.n !== nowCh || finished)" type="button" class="plain" @click="ask = c.n">{{ t('journal.replay') }}</button>
        </li>
      </ol>
    </section>

    <section v-if="notes.length">
      <h2>{{ t('journal.notes') }}</h2>
      <p class="muted">{{ t('journal.notesLead') }}</p>
      <div class="notes"><NotePage v-for="c in notes" :key="c.n" :n="c.n" /></div>
    </section>

    <section>
      <h2>{{ t('journal.badges') }}</h2>
      <ul class="badges">
        <li v-for="b in BADGES" :key="b.id" :class="{ on: game.badges.includes(b.id) }"><BadgeStar :on="game.badges.includes(b.id)" /><strong>{{ x(b.name) }}</strong><span class="muted">{{ game.badges.includes(b.id) ? x(b.about) : t('journal.badgeLocked') }}</span></li>
      </ul>
    </section>

    <q-dialog :model-value="!!ask" :aria-label="t('journal.replayQ', { n: ask })" @update:model-value="ask = null">
      <div class="dialog"><h2>{{ t('journal.replayQ', { n: ask }) }}</h2><p>{{ t('journal.replayText') }}</p>
        <div class="row-btns"><button type="button" class="board inline" @click="back"><span>{{ t('journal.replayYes') }}</span></button><button type="button" class="plain" @click="ask = null">{{ t('ui.cancel') }}</button></div></div>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useGame } from '@/stores/game'
import { useText } from '@/composables/useText'
import { SKILLS, PERKS, BADGES, LEVELS } from '@/data/skills'
import { LESSONS, ORDERS } from '@/data/lessons'
import { REAL_HERBS } from '@/data/herbs'
import { CHAPTERS, NODES } from '@/data/story'
import { portraitSvg } from '@/art/sceneArt'
import BadgeStar from '@/components/BadgeStar.vue'
import NotePage from '@/components/NotePage.vue'
import Ico from '@/components/Ico.vue'

const router = useRouter()
const game = useGame()
const { t, tm, rt, x } = useText()
const counts = computed(() => [
  { k: 'chapters', a: game.done.length, b: CHAPTERS.length }, { k: 'lessons', a: game.lessonCount, b: LESSONS.length },
  { k: 'herbs', a: game.herbCount, b: REAL_HERBS.length }, { k: 'orders', a: game.orderCount, b: ORDERS.length }, { k: 'endings', a: game.endings.length, b: 3 }
])
const stage = computed(() => rt(tm('journal.loveStages')[[3, 9, 16, 23].filter((n) => game.bond >= n).length]))
const part = (id) => { const l = game.level(id); return ((game.xp[id] - LEVELS[l]) / (LEVELS[l + 1] - LEVELS[l])) * 100 }
const nowCh = computed(() => NODES[game.gate || game.node]?.ch)
const finished = computed(() => !game.gate && !!game.current?.end)
const reached = computed(() => CHAPTERS.filter((c) => game.snaps[c.n] || game.done.includes(c.n) || c.n === nowCh.value))
const notes = computed(() => CHAPTERS.filter((c) => game.done.includes(c.n)))
const ask = ref(null)
const back = () => { game.replayChapter(ask.value); ask.value = null; router.push({ name: 'story' }) }
</script>

<style lang="scss">
.wrap > section { margin-top: 44px; }
.jr-top { display: grid; grid-template-columns: 1fr 1.6fr 1fr; gap: 32px; align-items: end; margin-top: 24px !important; p { margin: 0 0 6px; } @media (max-width: 900px) { grid-template-columns: 1fr; gap: 24px; } }
.jr-big { font-family: var(--read); font-weight: 900; font-size: 3.4rem; line-height: 1; }
.jr-counts { display: flex; flex-wrap: wrap; gap: 10px 28px; margin: 0; dt { color: var(--muted); font-size: .95rem; } dd { margin: 0; font-family: var(--read); font-size: 1.7rem; font-weight: 800; line-height: 1.1; small { font-size: 1rem; color: var(--muted); font-weight: 500; } } }
.jr-stage { font-family: var(--read); font-size: 1.35rem; font-weight: 700; }
.meter.love > i { background: var(--neda); }
.jr-love .ico { color: var(--neda); }
.skills { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 330px), 1fr)); gap: 36px 40px; margin-top: 20px; }
.skill { header { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; font-weight: 600; } p { margin: 4px 0; } .small { font-size: .92rem; } }
.steps { display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px; margin: 8px 0; i { height: 12px; background: var(--card2); overflow: hidden; &.on { background: var(--moss); } b { display: block; height: 100%; background: var(--moss); opacity: .55; } } }
.perk { display: flex; flex-wrap: wrap; gap: 6px 14px; > div { flex: 1 1 150px; min-width: 0; } justify-content: space-between; align-items: center; padding: 10px 0; border-top: 1px solid var(--line); line-height: 1.35; &__state { flex: none; font-weight: 600; font-size: .95rem; } .plain { flex: none; } }
.road { list-style: none; padding: 0; margin: 16px 0 0; max-width: 760px; li { display: flex; align-items: center; gap: 14px; padding: 8px 0; border-top: 1px solid var(--line); line-height: 1.3; > :last-child:not(div) { margin-left: auto; } } &__pic { width: 44px; height: 44px; flex: none; border-radius: 50%; overflow: hidden; border: 2.5px solid var(--pov); --s-l1: #bfe0dc; --s-l2: #cdd8f4; --s-skin: #f3cda9; --s-hair: #5a3422; --s-grey: #b9bdbc; --s-coat: #2f6f7e; --s-shawl: #7b86a8; --s-ink: #17302b; svg { display: block; } } &__now { font-weight: 650; } }
.notes { columns: 2; column-gap: 28px; margin-top: 18px; .note { max-width: none; margin-bottom: 22px; break-inside: avoid; } @media (max-width: 760px) { columns: 1; } }
.badges { list-style: none; padding: 0; margin: 16px 0 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 20px; li { display: grid; gap: 2px; justify-items: start; align-content: start; line-height: 1.3; &:not(.on) strong { color: var(--muted); } } }
</style>

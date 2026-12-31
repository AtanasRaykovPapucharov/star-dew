<template>
  <q-page class="story" :class="'pov-' + game.pov">
    <div v-if="!game.started" class="wrap">
      <h1>{{ t('journal.empty') }}</h1><br>
      <button type="button" class="board inline" @click="game.newGame()"><span>{{ t('home.start') }}</span></button>
    </div>

    <template v-else>
      <SceneView :key="scene.art" :art="scene.art" :season="scene.season" class="story__scene" />
      <div class="ribbon story__ribbon" aria-hidden="true" />
      <div class="story__col">
        <!-- Title page of the next chapter -->
        <article v-if="game.gate" class="page gatep">
          <template v-if="ch.n > 1"><p class="muted">{{ t('story.done', { n: ch.n - 1 }) }}</p><NotePage :n="ch.n - 1" /></template>
          <div class="teller"><span class="teller__pic" v-html="portraitSvg(ch.pov)" /><span>{{ t('story.' + ch.pov) }}</span></div>
          <h1 ref="head" tabindex="-1"><small>{{ t('story.chapter', { n: ch.n }) }}</small>{{ x(ch.title) }}</h1>
          <template v-if="needs.length">
            <h2 class="gatep__needs">{{ t('story.needs') }}</h2>
            <div class="boards">
              <template v-for="n in needs" :key="n.id || n.type">
                <router-link v-if="n.type === 'lesson'" class="board" :to="{ name: 'lesson', params: { id: n.id } }"><span>{{ t('story.needLesson', { name: x(lesson(n.id).title) }) }}</span></router-link>
                <router-link v-else class="board" :to="{ name: 'map' }"><span>{{ t('story.needHerbs', n) }}</span></router-link>
              </template>
            </div>
          </template>
          <template v-else>
            <div class="boards"><button type="button" class="board" @click="game.openChapter()"><span>{{ t('story.open') }}</span></button></div>
            <p v-if="ch.n > 3" class="muted">{{ t('story.free') }}</p>
            <p v-if="canGrow"><router-link :to="{ name: 'journal' }"><Ico name="seed" size="18" /> {{ t('story.grow') }}</router-link></p>
          </template>
        </article>

        <!-- A page of the story -->
        <article v-else :key="game.node" class="page">
          <div class="teller">
            <span class="teller__pic" v-html="portraitSvg(ch.pov)" />
            <span><strong>{{ t('story.' + ch.pov) }}</strong><br><span class="muted">{{ t('story.chapter', { n: ch.n }) }}: {{ x(ch.title) }}</span></span>
            <span class="teller__size">
              <button type="button" class="tool" :disabled="settings.textSize <= 0" :aria-label="t('ui.textSmaller')" @click="settings.textSize--"><Ico name="small" /></button>
              <button type="button" class="tool" :disabled="settings.textSize >= 3" :aria-label="t('ui.textBigger')" @click="settings.textSize++"><Ico name="big" /></button>
            </span>
          </div>
          <h1 ref="head" tabindex="-1" class="sr">{{ t('story.chapter', { n: ch.n }) }}. {{ x(ch.title) }}</h1>
          <div class="prose"><p v-for="(p, i) in paras" :key="i">{{ p }}</p></div>

          <DicePanel v-if="dice" :roll="dice.roll" @settle="settle" @cancel="dice = null" />

          <section v-else-if="node.pack" class="packs">
            <h2>{{ t('story.packTitle', { n: node.pack.count }) }}</h2>
            <div class="packs__grid">
              <button v-for="it in node.pack.items" :key="it.id" type="button" class="packs__item sheet" :aria-pressed="bag.includes(it.id)" :disabled="!bag.includes(it.id) && bag.length >= node.pack.count" @click="toggle(it.id)">
                <strong>{{ x(it.name) }}</strong><span class="muted">{{ x(it.about) }}</span><Ico v-if="bag.includes(it.id)" name="check" />
              </button>
            </div>
            <button type="button" class="board inline" :disabled="bag.length < node.pack.count" @click="game.pack(bag)"><span>{{ t('story.packGo') }} <em>{{ t('story.packed', { a: bag.length, b: node.pack.count }) }}</em></span></button>
          </section>

          <section v-else-if="node.trial" class="trial">
            <template v-if="!inTrial">
              <h2>{{ x(node.trial.name) }}</h2>
              <p>{{ t('quiz.need', { a: node.trial.pass, b: node.trial.qs.length }) }}</p>
              <button type="button" class="board inline" @click="inTrial = true"><span>{{ t('quiz.begin') }}</span></button>
            </template>
            <QuizRunner v-else :qs="node.trial.qs" :lens="game.lensOn" @answer="(i, ok) => reportAnswer(`${game.node}-${i + 1}`, ok)" @done="game.finishTrial" />
          </section>

          <section v-else-if="node.end" class="theend">
            <h2>{{ t('story.theEnd') }}</h2>
            <p><strong>{{ t('story.endingName', { name: x(ENDINGS.find((e) => e.id === node.ending).title) }) }}</strong></p>
            <p>{{ t('story.endings', { a: game.endings.length }) }}</p>
            <NotePage :n="node.ch" />
            <router-link class="board inline" :to="{ name: 'journal' }"><span>{{ t('story.toJournal') }}</span></router-link>
          </section>

          <nav v-else class="boards">
            <button v-for="c in game.visibleChoices()" :key="c.t.en" type="button" class="board" @click="choose(c)">
              <span>{{ x(c.t) }}<em v-if="c.roll"><Ico name="dice" size="20" />{{ t('story.needRoll', { n: c.roll.dc }) }}</em></span>
            </button>
          </nav>
        </article>
      </div>
    </template>
  </q-page>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useQuasar } from 'quasar'
import { useGame } from '@/stores/game'
import { useSettings } from '@/stores/settings'
import { useText } from '@/composables/useText'
import { NODES, chapterByN, visibleText, ENDINGS } from '@/data/story'
import { LESSONS } from '@/data/lessons'
import { PERKS } from '@/data/skills'
import { herbById } from '@/data/herbs'
import { portraitSvg } from '@/art/sceneArt'
import SceneView from '@/components/SceneView.vue'
import DicePanel from '@/components/DicePanel.vue'
import QuizRunner from '@/components/QuizRunner.vue'
import NotePage from '@/components/NotePage.vue'
import { reportAnswer } from '@/hub'
import Ico from '@/components/Ico.vue'

const $q = useQuasar()
const game = useGame()
const settings = useSettings()
const { t, x } = useText()

const node = computed(() => game.current)
const scene = computed(() => NODES[game.gate || game.node])
const ch = computed(() => chapterByN[scene.value.ch])
const needs = computed(() => game.gateNeeds)
const paras = computed(() => visibleText(x(node.value.text), game.flags))
const canGrow = computed(() => PERKS.some((p) => !game.perks.includes(p.id) && game.seeds >= p.cost && game.level(p.skill) >= p.level))
const lesson = (id) => LESSONS.find((l) => l.id === id)

const dice = ref(null)
const inTrial = ref(false)
const bag = ref([])
const head = ref(null)
const choose = (c) => { if (c.roll) dice.value = c; else game.choose(c) }
const settle = (res) => { const c = dice.value; dice.value = null; game.settleRoll(c, res) }
const toggle = (id) => { bag.value = bag.value.includes(id) ? bag.value.filter((b) => b !== id) : [...bag.value, id] }

watch(() => [game.node, game.gate], () => {
  dice.value = null; inTrial.value = false; bag.value = []
  window.scrollTo(0, 0)
  nextTick(() => head.value?.focus({ preventScroll: true }))
})
watch(() => Object.keys(game.herbs), (now, old) => {
  const added = now.filter((id) => !old.includes(id))
  if (added.length > 1) return // a saved game came in from another device
  added.forEach((id) => $q.notify({ message: t('story.reward', { name: x(herbById[id].name) }), timeout: 3200, position: 'top' }))
})
</script>

<style lang="scss">
.story { display: grid; grid-template-columns: minmax(0, 45fr) 28px minmax(0, 55fr); align-items: start;
  > .wrap { grid-column: 1 / -1; }
  &__scene { position: sticky !important; top: 62px; height: calc(100vh - 62px); }
  &__ribbon { align-self: stretch; }
  &__col { padding: clamp(24px, 4vw, 56px) clamp(20px, 4vw, 64px) 64px; }
  @media (max-width: 1023px) { grid-template-columns: minmax(0, 1fr); &__scene { position: relative !important; top: 0; height: 38vh; min-height: 230px; } &__ribbon { height: 28px; } &__col { padding: 22px 18px 40px; } }
}
.page { max-width: 640px; margin-inline: auto; display: grid; gap: 24px; h1:focus { outline: none; } }
.gatep { gap: 20px; &__needs { font-size: 1.2rem; } align-content: center; min-height: min(560px, 60vh); h1 { font-size: clamp(2.3rem, 1.6rem + 2.8vw, 3.6rem); font-weight: 900; } h1 small { display: block; font-size: 1.15rem; font-weight: 600; color: var(--pov); margin-bottom: 8px; letter-spacing: 0; } p { margin: 0; } @media (max-width: 1023px) { min-height: 0; } }
.teller { display: flex; align-items: center; gap: 14px; line-height: 1.35; strong { color: var(--pov); }
  &__pic { width: 58px; height: 58px; flex: none; border-radius: 50%; overflow: hidden; border: 3px solid var(--pov); svg { display: block; width: 100%; height: 100%; } }
  &__size { margin-left: auto; display: flex; .tool:disabled { opacity: .35; cursor: default; } }
}
.teller__pic { --s-l1: #bfe0dc; --s-l2: #cdd8f4; --s-skin: #f3cda9; --s-hair: #5a3422; --s-grey: #b9bdbc; --s-coat: #2f6f7e; --s-skirt: #2f4b9b; --s-apron: #dfe6f0; --s-shawl: #7b86a8; --s-ink: #17302b; }
.prose { font-family: var(--read); font-size: calc(1.19rem * var(--read-scale)); line-height: 1.62; hanging-punctuation: first; p { margin: 0 0 1em; } p:last-child { margin: 0; } }
.trial, .theend, .packs { display: grid; gap: 14px; justify-items: start; border-top: 2px solid var(--line); padding-top: 22px; p { margin: 0; } }
.packs__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; width: 100%; }
.packs__item { position: relative; border: 2px solid transparent; padding: 14px; display: grid; text-align: left; cursor: pointer; align-content: start; .ico { position: absolute; right: 10px; top: 12px; color: var(--moss); } &[aria-pressed=true] { border-color: var(--moss); } &:disabled { opacity: .5; cursor: default; } }
</style>

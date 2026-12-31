<template>
  <section class="practice">
    <template v-if="mode === 'rest'">
      <p class="lead">{{ t(ids.length < 3 ? 'practice.few' : 'practice.lead') }}</p>
      <div v-if="last" role="status" class="practice__last sheet">
        <h2>{{ t('ui.of', { a: last.right, b: last.all }) }}</h2>
        <p>{{ t(last.right >= ROUND_PASS ? 'practice.good' : 'practice.more') }}</p>
      </div>
      <button v-if="ids.length >= 3" type="button" class="board inline" @click="start"><span>{{ t(last ? 'practice.again' : 'practice.start') }}</span></button>
      <template v-if="ids.length">
        <h2>{{ t('practice.known', { a: heart, b: PLANT_COUNT }) }}</h2>
        <ul class="practice__list">
          <li v-for="id in ids" :key="id"><HerbPlate :id="id" /><span>{{ x(herbById[id].name) }}<i class="dots" role="img" :aria-label="t('ui.of', { a: game.memo[id] || 0, b: BY_HEART })"><b v-for="k in BY_HEART" :key="k" :class="{ on: k <= (game.memo[id] || 0) }" /></i></span></li>
        </ul>
      </template>
    </template>
    <QuizRunner v-else :qs="qs" @answer="(i, ok) => game.practise(qs[i].id, ok)" @done="done" />
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useGame } from '../stores/game'
import { useText } from '../composables/useText'
import { herbById } from '../data/herbs'
import { buildRound, metPlants, BY_HEART, PLANT_COUNT, ROUND_PASS } from '../data/practice'
import HerbPlate from './HerbPlate.vue'
import QuizRunner from './QuizRunner.vue'

const game = useGame()
const { t, x } = useText()
const ids = computed(() => metPlants(game))
const heart = computed(() => ids.value.filter((id) => game.memo[id] >= BY_HEART).length)
const mode = ref('rest')
const qs = ref([])
const last = ref(null)
const start = () => { qs.value = buildRound(ids.value, game.memo); mode.value = 'quiz'; window.scrollTo(0, 0) }
const done = (right) => { last.value = { right, all: qs.value.length }; if (right >= ROUND_PASS) game.addStr(1); mode.value = 'rest'; window.scrollTo(0, 0) }
</script>

<style lang="scss">
.practice { display: grid; gap: 18px; justify-items: start; > .quiz { width: 100%; max-width: 720px; } h2 { margin-top: 14px; }
  &__last { padding: 18px 22px; border-left: 6px solid var(--moss); h2 { margin: 0 0 4px; } p { margin: 0; } }
  &__list { list-style: none; margin: 0; padding: 0; width: 100%; display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 4px 20px;
    li { display: flex; align-items: center; gap: 12px; padding: 6px 0; border-top: 1px solid var(--line); line-height: 1.25; font-weight: 600; } .plate { width: 54px; flex: none; } } }
.dots { display: flex; gap: 5px; margin-top: 5px; b { width: 11px; height: 11px; border-radius: 50%; border: 1.5px solid var(--moss); &.on { background: var(--moss); } } }
</style>

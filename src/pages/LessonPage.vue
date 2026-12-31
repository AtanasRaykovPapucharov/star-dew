<template>
  <q-page class="wrap lesson">
    <router-link class="plain" :to="{ name: 'learn' }"><Ico name="back" size="18" /> {{ t('learn.all') }}</router-link>
    <template v-if="l && game.isLessonOpen(l)">
      <h1>{{ x(l.title) }}</h1>
      <p class="lead">{{ x(l.lead) }}</p>

      <template v-if="mode === 'read'">
        <div class="lesson__cards">
          <section v-for="(c, i) in l.cards" :key="i" class="lesson__card" :class="{ haspic: c.pic }">
            <div v-if="c.pic" class="lesson__pics"><figure v-for="id in [c.pic, c.pic2].filter(Boolean)" :key="id"><HerbPlate :id="id" /><figcaption v-if="c.pic2">{{ x(herbById[id].name) }}</figcaption></figure></div>
            <div><h2>{{ x(c.h) }}</h2><p>{{ x(c.p) }}</p></div>
          </section>
        </div>
        <p class="muted">{{ t('learn.need') }}</p>
        <button type="button" class="board inline" @click="mode = 'quiz'"><span>{{ t('learn.quiz') }}</span></button>
      </template>

      <div v-else-if="mode === 'quiz'" class="lesson__quiz"><QuizRunner :key="tries" :qs="l.quiz" @answer="(i, ok) => reportAnswer(`${l.id}-${i + 1}`, ok)" @done="done" /></div>

      <div v-else class="lesson__quiz" role="status">
        <template v-if="score >= 2">
          <h2>{{ t('learn.pass') }}</h2>
          <p>{{ first ? t('learn.passText', { skill: x(SKILLS.find((s) => s.id === l.skill).name) }) : t('learn.already') }}</p>
          <div class="row-btns"><router-link v-if="game.gate" class="board inline" :to="{ name: 'story' }"><span>{{ t('home.resume') }}</span></router-link><router-link class="plain" :to="{ name: 'learn' }">{{ t('learn.all') }}</router-link></div>
        </template>
        <template v-else>
          <h2>{{ t('ui.of', { a: score, b: l.quiz.length }) }}</h2><p>{{ t('learn.failed') }}</p>
          <button type="button" class="board inline" @click="mode = 'read'; tries++"><span>{{ t('learn.retry') }}</span></button>
        </template>
      </div>
    </template>
    <template v-else><h1>{{ l ? x(l.title) : t('notFound.title') }}</h1><p v-if="l">{{ t('learn.locked', { n: l.after }) }}.</p></template>
  </q-page>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useGame } from '@/stores/game'
import { useText } from '@/composables/useText'
import { LESSONS } from '@/data/lessons'
import { SKILLS } from '@/data/skills'
import { herbById } from '@/data/herbs'
import { reportAnswer } from '@/hub'
import HerbPlate from '@/components/HerbPlate.vue'
import QuizRunner from '@/components/QuizRunner.vue'
import Ico from '@/components/Ico.vue'

const route = useRoute()
const game = useGame()
const { t, x } = useText()
const l = computed(() => LESSONS.find((q) => q.id === route.params.id))
const mode = ref('read')
const score = ref(0)
const first = ref(false)
const tries = ref(0)
const done = (n) => { score.value = n; first.value = n >= 2 && game.passLesson(l.value.id); mode.value = 'result'; window.scrollTo(0, 0) }
watch(mode, () => window.scrollTo(0, 0))
watch(() => route.params.id, () => { mode.value = 'read' })
</script>

<style lang="scss">
.lesson { width: min(780px, 100% - 32px) !important; h1 { margin-top: 20px; }
  &__cards { display: grid; margin: 24px 0; }
  &__card { padding: 22px 0; border-top: 2px solid var(--line); h2 { font-size: 1.4rem; margin-bottom: 6px; } p { font-family: var(--read); font-size: 1.14rem; line-height: 1.55; margin: 0; } &.haspic { display: grid; grid-template-columns: auto 1fr; gap: 24px; align-items: center; } @media (max-width: 599px) { &.haspic { grid-template-columns: 1fr; gap: 12px; } } }
  &__pics { display: flex; gap: 10px; figure { margin: 0; width: 128px; background: var(--card2); padding: 6px; text-align: center; font-size: .88rem; font-weight: 600; } }
  &__quiz { margin-top: 26px; display: grid; gap: 16px; justify-items: start; > .quiz { width: 100%; } p { margin: 0; } }
}
</style>

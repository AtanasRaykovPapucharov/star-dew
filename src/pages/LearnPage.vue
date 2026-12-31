<template>
  <q-page class="wrap">
    <h1>{{ t('learn.title') }}</h1>
    <div class="tabs" role="tablist">
      <button type="button" role="tab" :aria-selected="tab === 'lessons'" @click="go('lessons')">{{ t('learn.tabLessons') }} ({{ game.lessonCount }}/{{ LESSONS.length }})</button>
      <button type="button" role="tab" :aria-selected="tab === 'work'" @click="go('work')">{{ t('learn.tabWorkshop') }} ({{ game.orderCount }}/{{ ORDERS.length }})</button>
      <button type="button" role="tab" :aria-selected="tab === 'practice'" @click="go('practice')">{{ t('learn.tabPractice') }}</button>
    </div>
    <ol v-if="tab === 'lessons'" class="lessons">
      <li v-for="l in LESSONS" :key="l.id" class="lessonc" :class="{ shut: !game.isLessonOpen(l), sheet: game.isLessonOpen(l) }">
        <div><h2>{{ x(l.title) }}</h2><p>{{ x(l.lead) }}</p><p class="muted">{{ x(skill(l.skill).name) }}</p></div>
        <div class="lessonc__act">
          <span v-if="game.lessons[l.id]" class="good"><Ico name="check" /> {{ t('learn.passed') }}</span>
          <router-link v-if="game.isLessonOpen(l) && !game.lessons[l.id]" class="board inline" :to="{ name: 'lesson', params: { id: l.id } }"><span>{{ t('learn.open') }}</span></router-link>
          <router-link v-else-if="game.isLessonOpen(l)" class="plain" :to="{ name: 'lesson', params: { id: l.id } }">{{ t('learn.review') }}</router-link>
          <span v-else class="muted"><Ico name="lock" size="18" /> {{ t('learn.locked', { n: l.after }) }}</span>
        </div>
      </li>
    </ol>
    <WorkshopPanel v-else-if="tab === 'work'" />
    <PracticePanel v-else />
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useGame } from '@/stores/game'
import { useText } from '@/composables/useText'
import { LESSONS, ORDERS } from '@/data/lessons'
import { SKILLS } from '@/data/skills'
import WorkshopPanel from '@/components/WorkshopPanel.vue'
import PracticePanel from '@/components/PracticePanel.vue'
import Ico from '@/components/Ico.vue'

const route = useRoute()
const router = useRouter()
const game = useGame()
const { t, x } = useText()
const tab = computed(() => (['work', 'practice'].includes(route.query.tab) ? route.query.tab : 'lessons'))
const go = (k) => router.replace({ name: 'learn', query: k === 'lessons' ? {} : { tab: k } })
const skill = (id) => SKILLS.find((s) => s.id === id)
</script>

<style lang="scss">
.lessons { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
.lessonc { display: flex; gap: 20px; align-items: center; justify-content: space-between; padding: 20px 22px; h2 { font-size: 1.4rem; margin-bottom: 4px; } p { margin: 0; max-width: 62ch; }
  &__act { flex: none; display: flex; align-items: center; gap: 14px; font-weight: 600; } &.shut { border: 2px dashed var(--line); h2, p { color: var(--muted); } }
  @media (max-width: 700px) { flex-direction: column; align-items: flex-start; gap: 14px; } }
</style>

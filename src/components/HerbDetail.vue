<template>
  <article class="herbd">
    <header class="herbd__head">
      <div class="herbd__art"><HerbPlate :id="h.id" /></div>
      <div>
        <h2>{{ x(h.name) }}</h2>
        <p class="herbd__latin" lang="la">{{ h.latin }}</p>
        <p v-if="h.folk" class="muted">{{ t('herbs.folk') }}: {{ x(h.folk) }}</p>
        <p v-if="h.kind === 'poison'" class="flag bad"><Ico name="warn" /> {{ t('herbs.tabPoison') }}</p>
        <p v-else-if="h.kind === 'legend'" class="flag"><Ico name="story" /> {{ t('herbs.invented') }}</p>
        <p v-else-if="h.protected" class="flag bad"><Ico name="lock" /> {{ t('herbs.protected') }}</p>
        <p class="herbd__look"><strong>{{ t('herbs.look') }}.</strong> {{ x(h.look) }}</p>
      </div>
    </header>

    <dl class="herbd__facts">
      <template v-for="k in facts" :key="k"><dt>{{ t('herbs.' + k) }}</dt><dd>{{ x(h[k]) }}</dd></template>
      <template v-if="h.twin"><dt>{{ t('herbs.twin') }}</dt><dd>{{ x(herbById[h.twin].name) }}</dd></template>
    </dl>
    <p v-if="h.safety || h.danger" class="herbd__care"><Ico name="warn" /><span><strong>{{ t(h.danger ? 'herbs.danger' : 'herbs.safety') }}.</strong> {{ x(h.safety || h.danger) }}</span></p>
    <footer v-if="h.src.length" class="muted herbd__src">
      <p v-if="h.kind === 'herb'">{{ t('herbs.note') }}</p>
      <p>{{ t('herbs.src') }}: <span v-for="([b, p], i) in h.src" :key="b">{{ x(BOOKS[b]) }}, {{ t('herbs.page', { n: p }) }}{{ i < h.src.length - 1 ? '; ' : '.' }}</span></p>
    </footer>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { useText } from '../composables/useText'
import { herbById, BOOKS } from '../data/herbs'
import HerbPlate from './HerbPlate.vue'
import Ico from './Ico.vue'

const props = defineProps({ id: { type: String, required: true } })
const { t, x } = useText()
const h = computed(() => herbById[props.id])
const facts = computed(() => (h.value.kind === 'poison' ? ['habitat'] : ['habitat', 'part', 'season', 'dry', 'use', 'prep']))
</script>

<style lang="scss">
.herbd {
  &__head { display: grid; grid-template-columns: 200px 1fr; gap: 24px; p { margin: 0 0 8px; } }
  &__art { background: var(--card2); padding: 10px; }
  &__latin { font-family: var(--read); font-style: italic; font-size: 1.1rem; }
  &__look { font-family: var(--read); font-size: 1.05rem; }
  .flag { display: flex; gap: 8px; align-items: center; font-weight: 650; }
  &__facts { display: grid; grid-template-columns: max-content 1fr; gap: 0 20px; margin: 20px 0; dt, dd { padding: 9px 0; border-top: 1px solid var(--line); margin: 0; } dt { font-weight: 650; } }
  &__care { display: flex; gap: 12px; padding: 14px 16px; background: var(--card2); border-left: 0; .ico { color: var(--bad); margin-top: 2px; } }
  &__src { font-size: .92rem; p { margin: 0 0 6px; } }
  @media (max-width: 620px) { &__head { grid-template-columns: 1fr; } &__art { max-width: 210px; } &__facts { grid-template-columns: 1fr; dt { padding-bottom: 0; } dd { border: 0; padding-top: 2px; } } }
}
</style>

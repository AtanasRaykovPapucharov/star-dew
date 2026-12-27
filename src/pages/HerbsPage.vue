<template>
  <q-page class="wrap">
    <h1>{{ t('herbs.title') }}</h1>
    <p class="lead">{{ t('herbs.count', { a: game.herbCount, b: REAL_HERBS.length }) }}</p>
    <div class="tabs" role="tablist">
      <button v-for="k in ['herbs', 'poison']" :key="k" type="button" role="tab" :aria-selected="tab === k" @click="tab = k">{{ t(k === 'herbs' ? 'herbs.tabHerbs' : 'herbs.tabPoison') }}</button>
    </div>
    <div class="hgrid">
      <button v-for="h in list" :key="h.id" type="button" class="hcard sheet" :class="{ shut: !known(h) }" @click="open(h)">
        <HerbPlate :id="h.id" :shade="!known(h)" />
        <strong>{{ known(h) ? x(h.name) : t(h.kind === 'poison' ? 'herbs.lockedPoison' : 'herbs.locked') }}</strong>
        <span v-if="known(h)" class="hcard__lat" lang="la">{{ h.latin }}</span>
        <span v-else-if="h.kind !== 'poison'" class="muted">{{ h.from <= game.chapter ? t('herbs.where', { place: x(placeById[h.locs[0]].name) }) : t('herbs.later', { n: h.from - 1 }) }}</span>
      </button>
    </div>
    <q-dialog v-model="show" :aria-label="cur ? x(herbById[cur].name) : t('herbs.title')" @hide="closed">
      <div v-if="cur" class="dialog wide" role="document">
        <button v-close-popup type="button" class="plain hclose" :aria-label="t('ui.close')"><Ico name="close" /></button>
        <HerbDetail :id="cur" />
      </div>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useGame } from '@/stores/game'
import { useText } from '@/composables/useText'
import { HERBS, REAL_HERBS, POISONS, herbById } from '@/data/herbs'
import { placeById } from '@/data/places'
import HerbPlate from '@/components/HerbPlate.vue'
import HerbDetail from '@/components/HerbDetail.vue'
import Ico from '@/components/Ico.vue'

const route = useRoute()
const router = useRouter()
const game = useGame()
const { t, x } = useText()
const tab = ref('herbs')
const known = (h) => !!(h.kind === 'poison' ? game.poisons[h.id] : game.herbs[h.id])
// The invented flower appears only after it has bloomed.
const list = computed(() => (tab.value === 'poison' ? POISONS : HERBS.filter((h) => h.kind === 'herb' || (h.kind === 'legend' && known(h))).sort((a, b) => known(b) - known(a))))
const show = ref(false)
const cur = ref(null)
const open = (h) => { if (known(h)) router.push({ name: 'herbs', params: { id: h.id } }) }
const closed = () => { if (route.name === 'herbs' && route.params.id) router.replace({ name: 'herbs', params: {} }) }
watch(() => route.params.id, (id) => {
  const h = herbById[id]
  if (h && known(h)) { cur.value = id; tab.value = h.kind === 'poison' ? 'poison' : 'herbs'; show.value = true } else show.value = false
}, { immediate: true })
</script>

<style lang="scss">
.hclose { position: sticky; top: 0; float: right; z-index: 2; background: var(--card); padding: 8px; min-width: 44px; }
.hgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(168px, 1fr)); gap: 18px; @media (max-width: 599px) { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; } }
.hcard { border: 2px solid transparent; padding: 12px 12px 14px; display: grid; gap: 4px; text-align: center; align-content: start; cursor: pointer; .plate { aspect-ratio: 218 / 262; } strong { font-family: var(--read); font-size: 1.1rem; line-height: 1.2; } &__lat { font-family: var(--read); font-style: italic; color: var(--muted); }
  &:hover:not(.shut) { border-color: var(--ink); } &.shut { cursor: default; background: transparent; box-shadow: none; border: 2px dashed var(--line); font-size: .92rem; strong { font-size: 1rem; color: var(--muted); } } }
</style>

<template>
  <q-page class="wrap">
    <h1>{{ t(game.chapter > 6 || game.done.includes(6) ? 'map.title' : 'map.titleEarly') }}</h1>
    <p class="lead">{{ t(game.chapter ? 'map.lead' : 'map.notYet') }}</p>
    <div class="mapg">
      <div class="mapp sheet">
        <MapDrawing :open="openIds" />
        <button v-for="p in PLACES" :key="p.id" type="button" class="pin" :class="{ shut: !isOpen(p), here: here === p.id, sel: sel === p.id, fresh: isOpen(p) && fresh(p) }" :style="{ left: p.x / 10 + '%', top: p.y / 7 + '%' }" :aria-pressed="sel === p.id" :aria-label="isOpen(p) ? x(p.name) : t('map.locked')" @click="sel = p.id">
          <i aria-hidden="true"><Ico v-if="!isOpen(p)" name="lock" size="15" /><Ico v-else-if="here === p.id" name="story" size="16" /><Ico v-else name="herbs" size="16" /></i><span v-if="isOpen(p)" aria-hidden="true">{{ x(p.name) }}</span>
        </button>
      </div>

      <aside class="placep" aria-live="polite">
        <template v-if="isOpen(place)">
          <h2>{{ x(place.name) }}</h2>
          <p class="muted">{{ t('map.alt', { n: place.alt }) }}<template v-if="here === place.id">. {{ t('map.here') }}</template></p>
          <p class="placep__about">{{ x(place.about) }}</p>
          <template v-if="game.chapter">
            <p v-if="total(place)">{{ t('map.found', { a: total(place) - left(place), b: total(place) }) }}</p>
            <template v-if="left(place)">
              <button type="button" class="board" :disabled="!canGo" @click="go"><span>{{ t('map.forage') }} <em>{{ t(free ? 'map.forageFree' : 'map.forageCost') }}</em></span></button>
              <p v-if="!canGo" class="bad">{{ t('map.tired') }}</p>
            </template>
            <p v-else class="muted">{{ t('map.nothing') }}</p>
            <template v-if="place.id === 'cabin' && game.str < STR_MAX">
              <button v-if="game.canRest" type="button" class="plain" @click="rest">{{ t('map.rest') }}</button>
              <p v-else class="muted">{{ t('map.restUsed') }}</p>
            </template>
          </template>
        </template>
        <template v-else><h2>{{ t('map.locked') }}</h2><p>{{ t('map.lockedText', { n: place.from }) }}</p></template>
      </aside>
    </div>
    <ForageDialog :trip="trip" :can-again="!!left(place) && canGo" @close="trip = null" @again="go" />
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'
import { useGame, STR_MAX } from '@/stores/game'
import { useText } from '@/composables/useText'
import { PLACES, placeById } from '@/data/places'
import { NODES, chapterByN } from '@/data/story'
import MapDrawing from '@/components/MapDrawing.vue'
import ForageDialog from '@/components/ForageDialog.vue'
import Ico from '@/components/Ico.vue'

const $q = useQuasar()
const game = useGame()
const { t, x } = useText()
const here = computed(() => { const n = NODES[game.gate || game.node]; return n ? chapterByN[n.ch].place : 'town' })
const isOpen = (p) => p.from <= Math.max(1, game.chapter)
const openIds = computed(() => PLACES.filter(isOpen).map((p) => p.id))
const sel = ref(isOpen(placeById[here.value]) ? here.value : 'town')
const place = computed(() => placeById[sel.value])
const total = (p) => game.herbsAt(p.id).length
const left = (p) => game.herbsAt(p.id).filter((h) => !game.herbs[h.id]).length
const fresh = (p) => game.chapter > 0 && left(p) > 0
const free = computed(() => game.perks.includes('basket'))
const canGo = computed(() => free.value || game.str > 0)
const trip = ref(null)
const go = () => { trip.value = game.startForage(sel.value) }
const rest = () => { if (game.rest()) $q.notify({ message: t('map.rested'), timeout: 3000 }) }
</script>

<style lang="scss">
.mapg { display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 28px; margin-top: 24px; align-items: start; @media (max-width: 1023px) { grid-template-columns: 1fr; gap: 20px; } }
.mapp { position: relative; aspect-ratio: 10 / 7; }
.pin { position: absolute; transform: translate(-50%, -50%); width: 46px; height: 46px; padding: 0; border: 0; background: none; cursor: pointer;
  i { display: grid; place-items: center; width: 34px; height: 34px; margin: 6px; border-radius: 50%; background: var(--card); color: var(--ink); box-shadow: 0 0 0 2.5px var(--ink), 0 4px 6px rgb(0 0 0 / .3); }
  span { position: absolute; left: 50%; top: 45px; transform: translateX(-50%); width: max-content; max-width: 150px; text-align: center; font-weight: 700; font-size: .88rem; line-height: 1.15; color: var(--ink); background: var(--card); padding: 2px 7px; border-radius: 3px; }
  &.fresh i { background: var(--sign); color: var(--on-sign); } &.here i { background: var(--pov); color: var(--card); } &.shut i { opacity: .6; scale: .8; }
  &.sel i { box-shadow: 0 0 0 3px var(--card), 0 0 0 6px var(--ink); }
  @media (max-width: 700px) { width: 44px; i { width: 26px; height: 26px; margin: 9px; } &:not(.sel) span { display: none; } span { top: 40px; z-index: 2; font-size: .8rem; } &.sel { z-index: 3; } }
}
.placep { display: grid; gap: 12px; p { margin: 0; } &__about { font-family: var(--read); font-size: 1.12rem; line-height: 1.5; } }
</style>

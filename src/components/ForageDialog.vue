<template>
  <q-dialog :model-value="!!trip" :aria-label="t('forage.title')" @update:model-value="close">
    <div v-if="trip" class="dialog forage" role="document">
      <div class="forage__top"><h2>{{ t('forage.title') }}</h2><button type="button" class="plain" :aria-label="t('ui.close')" @click="close"><Ico name="close" /></button></div>

      <template v-if="step === 'which'">
        <p class="forage__clue">{{ x(target.clue) }}</p>
        <p class="muted">{{ t('forage.which') }}</p>
        <div class="forage__pics">
          <button v-for="id in shown" :key="id" type="button" class="opt pic sheet" @click="pick(id)"><HerbPlate :id="id" /><span class="sr">{{ x(herbById[id].look) }}</span></button>
        </div>
        <p v-if="shown.length < trip.options.length" class="muted">{{ t('quiz.hinted') }}</p>
      </template>

      <template v-else-if="step === 'miss'">
        <div class="forage__one"><HerbPlate :id="picked" /></div>
        <p role="status" :class="{ bad: poison }"><strong>{{ t(poison ? 'forage.poison' : 'forage.wrong', { name: x(herbById[picked].name) }) }}</strong></p>
        <p>{{ x(herbById[picked].look) }}</p>
        <div class="row-btns"><button type="button" class="board inline" :disabled="!canAgain" @click="emit('again')"><span>{{ t('forage.again') }}</span></button><button type="button" class="plain" @click="close">{{ t('forage.close') }}</button></div>
      </template>

      <template v-else>
        <div class="forage__one"><HerbPlate :id="trip.target" /></div>
        <p role="status" class="good"><strong>{{ t('forage.ok', { name: x(target.name) }) }}</strong></p>
        <p v-if="spotted" class="muted">{{ t('forage.spotted', { name: x(herbById[spotted].name) }) }}</p>
        <template v-if="step === 'how'">
          <h3>{{ x(cut.q) }}</h3>
          <div class="quiz__opts"><button v-for="k in order" :key="k" type="button" class="opt sheet" @click="take(k)"><span>{{ x(cut.o[k]) }}</span></button></div>
        </template>
        <template v-else>
          <p role="status"><strong>{{ t(good ? 'forage.good' : 'forage.bad') }}</strong> {{ x(cut.why) }}</p>
          <div class="row-btns"><button type="button" class="board inline" @click="close"><span>{{ t('forage.close') }}</span></button><router-link class="plain" :to="{ name: 'herbs', params: { id: trip.target } }">{{ t('forage.open') }}</router-link></div>
        </template>
      </template>
    </div>
  </q-dialog>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useGame } from '../stores/game'
import { useText } from '../composables/useText'
import { herbById } from '../data/herbs'
import { CUTS, KEEP } from '../data/cuts'
import HerbPlate from './HerbPlate.vue'
import Ico from './Ico.vue'

const props = defineProps({ trip: { type: Object, default: null }, canAgain: Boolean })
const emit = defineEmits(['close', 'again'])
const game = useGame()
const { t, x } = useText()

const step = ref('which')
const picked = ref(null)
const good = ref(false)
const cut = ref(CUTS[0])
const order = ref([0, 1])
const target = computed(() => herbById[props.trip.target])
const poison = computed(() => herbById[picked.value]?.kind === 'poison')
const spotted = computed(() => props.trip.options.find((id) => herbById[id].kind === 'poison'))
const shown = computed(() => {
  if (!game.lensOn) return props.trip.options
  const wrong = props.trip.options.filter((id) => id !== props.trip.target)
  const drop = wrong.find((id) => herbById[id].kind !== 'poison') || wrong[0]
  return props.trip.options.filter((id) => id !== drop)
})
watch(() => props.trip, () => {
  step.value = 'which'; picked.value = null; good.value = false
  if (!props.trip) return
  cut.value = target.value.keep ? KEEP : CUTS[Math.floor(Math.random() * CUTS.length)]
  order.value = Math.random() < 0.5 ? [0, 1] : [1, 0]
})
function pick (id) { picked.value = id; step.value = game.identify(props.trip, id) === 'ok' ? 'how' : 'miss' }
function take (k) { good.value = k === cut.value.a; game.collect(props.trip.target, good.value); step.value = 'done' }
/** Closing after the right plant was named still brings it home. */
function close () { if (step.value === 'how') game.collect(props.trip.target, false); emit('close') }
</script>

<style lang="scss">
.forage { display: grid; gap: 14px; p { margin: 0; }
  &__top { display: flex; justify-content: space-between; align-items: center; gap: 12px; .plain { padding: 8px; min-width: 44px; } }
  &__clue { font-family: var(--read); font-size: 1.25rem; line-height: 1.4; }
  &__pics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  &__one { width: 170px; background: var(--card2); padding: 8px; }
  .opt.sheet { background: var(--card2); box-shadow: none; }
}
</style>

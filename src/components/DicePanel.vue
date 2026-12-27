<template>
  <section class="dicep sheet" :aria-label="t('dice.title', { skill: skillName })">
    <h3>{{ t('dice.title', { skill: skillName }) }}</h3>
    <p class="dicep__need">{{ t('dice.target', { n: roll.dc }) }}</p>
    <div class="dicep__row">
      <div v-for="k in 2" :key="k" class="die" :class="{ tumble: rolling, ['t' + k]: true }" aria-hidden="true">
        <svg viewBox="0 0 60 60"><circle v-for="(p, n) in PIPS[faces[k - 1]]" :key="n" :cx="p[0]" :cy="p[1]" r="5.6" /></svg>
      </div>
      <ul class="dicep__mods">
        <li v-for="m in mods" :key="m.type + m.id"><strong>+{{ m.n }}</strong> {{ modName(m) }}</li>
      </ul>
    </div>

    <div aria-live="polite">
      <template v-if="res && !rolling">
        <p class="dicep__total">{{ t('dice.total', { n: res.total }) }}. <strong :class="res.ok ? 'good' : 'bad'">{{ t(res.ok ? 'dice.ok' : 'dice.fail') }}</strong><span class="sr">{{ t('dice.a', { a: res.a, b: res.b }) }}</span></p>
        <p v-if="res.sixes" class="good">{{ t('dice.sixes') }}</p>
        <p v-if="res.ones" class="muted">{{ t('dice.ones') }}</p>
      </template>
    </div>

    <div class="row-btns">
      <button v-if="!res" type="button" class="board inline" :disabled="rolling" @click="first"><span><Ico name="dice" />{{ t('dice.roll') }}</span></button>
      <template v-else>
        <button type="button" class="board inline" :disabled="rolling" @click="emit('settle', res)"><span>{{ t('dice.go') }}</span></button>
        <button v-if="!res.ok" type="button" class="plain" :disabled="rolling || game.str < game.rerollCost" @click="again">{{ t('dice.again') }} <span class="muted">{{ t('dice.cost', { n: game.rerollCost }) }}</span></button>
      </template>
      <button v-if="!res && !rolling" type="button" class="plain" @click="emit('cancel')">{{ t('ui.back') }}</button>
    </div>
    <p v-if="res && !res.ok && game.str < game.rerollCost" class="muted">{{ t('dice.noStr') }}</p>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { useGame } from '../stores/game'
import { useText } from '../composables/useText'
import { SKILLS, perkById } from '../data/skills'
import { NODES } from '../data/story'
import Ico from './Ico.vue'

const props = defineProps({ roll: { type: Object, required: true } })
const emit = defineEmits(['settle', 'cancel'])
const game = useGame()
const { t, x } = useText()

const PIPS = { 1: [[30, 30]], 2: [[17, 17], [43, 43]], 3: [[16, 16], [30, 30], [44, 44]], 4: [[17, 17], [43, 17], [17, 43], [43, 43]], 5: [[16, 16], [44, 16], [30, 30], [16, 44], [44, 44]], 6: [[17, 15], [43, 15], [17, 30], [43, 30], [17, 45], [43, 45]] }
const skillName = computed(() => x(SKILLS.find((s) => s.id === props.roll.skill).name))
const mods = computed(() => game.rollMods(props.roll))
const items = Object.values(NODES).find((n) => n.pack).pack.items
const modName = (m) => {
  if (m.type === 'perk') return x(perkById[m.id].name)
  if (m.type === 'item') return x(items.find((i) => i.id === m.id).name)
  return game.pov === 'maura' ? t('dice.maura') : skillName.value
}

const faces = ref([3, 4])
const rolling = ref(false)
const res = ref(null)
let timer = null
function show (r) {
  if (!r) return
  res.value = r
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (calm) { faces.value = [r.a, r.b]; return }
  rolling.value = true
  let n = 0
  timer = setInterval(() => {
    if (++n > 9) { clearInterval(timer); faces.value = [r.a, r.b]; rolling.value = false } else faces.value = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)]
  }, 80)
}
const first = () => show(game.throwDice(props.roll))
const again = () => show(game.reroll(props.roll))
onBeforeUnmount(() => clearInterval(timer))
</script>

<style lang="scss">
.dicep { padding: 20px; display: grid; gap: 12px; p { margin: 0; }
  &__need { font-weight: 600; }
  &__row { display: flex; gap: 16px; align-items: center; flex-wrap: wrap; padding: 6px 4px; }
  &__mods { list-style: none; margin: 0; padding: 0; font-size: .96rem; strong { display: inline-block; min-width: 2ch; } }
  &__total { font-size: 1.25rem; font-family: var(--read); }
}
.die { width: 68px; height: 68px; background: #fdfdf8; border-radius: 12px; box-shadow: inset -3px -4px 0 #d3dcd6, 0 4px 6px rgb(0 0 0 / .28); rotate: -5deg; &.t2 { rotate: 7deg; } svg { width: 100%; height: 100%; fill: #17302b; }
  &.tumble { animation: tumble .32s linear infinite; } &.t2.tumble { animation-direction: reverse; } }
@keyframes tumble { from { transform: rotate(0) translateY(0); } 50% { transform: rotate(180deg) translateY(-12px); } to { transform: rotate(360deg) translateY(0); } }
</style>

<template>
  <section>
    <p class="lead">{{ open.length ? t('work.lead') : t('work.none') }}</p>
    <div class="orders">
      <article v-for="o in open" :key="o.id" class="order sheet" :class="{ 'is-done': game.orders[o.id] }">
        <h2>{{ x(o.who) }}</h2>
        <p class="order__ask">{{ x(o.ask) }}</p>
        <p v-if="game.orders[o.id]" class="good"><Ico name="check" /> <strong>{{ t('work.done') }}.</strong> {{ x(o.ok) }}</p>
        <button v-else type="button" class="board inline" :aria-expanded="active === o.id" @click="start(o)"><span>{{ t('work.herb') }}</span></button>

        <div v-if="active === o.id && !game.orders[o.id]" class="brew">
          <p class="brew__h">{{ t('work.herb') }}</p>
          <p v-if="!mine.length" class="muted">{{ t('work.noHerbs') }}</p>
          <div class="brew__herbs">
            <button v-for="h in mine" :key="h.id" type="button" :aria-pressed="herb === h.id" @click="herb = herb === h.id ? null : h.id"><HerbPlate :id="h.id" /><span>{{ x(h.name) }}</span></button>
          </div>
          <p class="brew__h">{{ t('work.method') }}</p>
          <div class="brew__methods">
            <button v-for="m in METHODS" :key="m.id" type="button" class="plain" :aria-pressed="method === m.id" @click="method = m.id"><Ico :name="m.icon" /> {{ x(m.name) }}</button>
          </div>
          <div class="row-btns">
            <button type="button" class="board inline" :disabled="!method || (!herb && method !== 'doctor')" @click="give(o)"><span>{{ t('work.give') }}</span></button>
            <button type="button" class="plain" @click="hint = true">{{ t('work.hint') }}</button>
          </div>
          <div aria-live="polite">
            <p v-if="wrong" class="bad"><strong>{{ t(wrong === 'herb' ? 'work.wrongHerb' : 'work.wrongMethod') }}</strong></p>
            <p v-if="hint" class="muted">{{ x(o.hint) }} <template v-if="o.herbs && !o.herbs.some((id) => game.herbs[id])">{{ t('work.missing') }}</template></p>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useQuasar } from 'quasar'
import { useGame } from '../stores/game'
import { useText } from '../composables/useText'
import { ORDERS, METHODS } from '../data/lessons'
import { REAL_HERBS } from '../data/herbs'
import HerbPlate from './HerbPlate.vue'
import Ico from './Ico.vue'

const $q = useQuasar()
const game = useGame()
const { t, x } = useText()
const open = computed(() => ORDERS.filter((o) => game.isOrderOpen(o)).sort((a, b) => !!game.orders[a.id] - !!game.orders[b.id]))
const mine = computed(() => REAL_HERBS.filter((h) => game.herbs[h.id]))
const active = ref(null)
const herb = ref(null)
const method = ref(null)
const wrong = ref(null)
const hint = ref(false)
function start (o) { active.value = active.value === o.id ? null : o.id; herb.value = method.value = wrong.value = null; hint.value = false }
function give (o) {
  const r = game.tryOrder(o.id, herb.value, method.value)
  wrong.value = r === 'ok' ? null : r
  if (r === 'ok') { active.value = null; $q.notify({ message: t('work.reward'), timeout: 2600 }) }
}
</script>

<style lang="scss">
.orders { display: grid; gap: 18px; margin-top: 20px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); align-items: start; }
.order { h2 { font-size: 1.2rem; line-height: 1.25; } padding: 20px; display: grid; gap: 12px; justify-items: start; p { margin: 0; }
  &__ask { font-family: var(--read); font-size: 1.1rem; line-height: 1.5; }
  &.is-done .order__ask { color: var(--muted); }
}
.brew { display: grid; gap: 12px; width: 100%; border-top: 2px solid var(--line); padding-top: 14px;
  &__h { font-weight: 650; }
  &__herbs { display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); gap: 8px; max-height: 290px; overflow: auto; padding: 4px;
    button { border: 2px solid transparent; background: var(--card2); padding: 6px; cursor: pointer; font-size: .85rem; line-height: 1.2; border-radius: 3px; .plate { height: 84px; } &:hover { border-color: var(--line); } } }
  &__methods { display: grid; gap: 8px; .plain { justify-content: flex-start; text-align: left; } }
  [aria-pressed=true] { border-color: var(--ink) !important; box-shadow: inset 0 0 0 1px var(--ink); }
}
</style>

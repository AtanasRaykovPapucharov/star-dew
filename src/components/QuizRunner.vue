<template>
  <section class="quiz" :aria-label="t('quiz.check', { a: i + 1, b: qs.length })">
    <div class="quiz__bar" aria-hidden="true">
      <i v-for="(q, k) in qs" :key="k" :class="marks[k]" />
    </div>
    <p class="muted quiz__n">{{ t('quiz.check', { a: i + 1, b: qs.length }) }}</p>
    <h2 ref="head" tabindex="-1" class="quiz__q">{{ x(q.q) }}</h2>
    <div v-if="q.pic" class="quiz__pic sheet"><HerbPlate :id="q.pic" /><span class="sr">{{ x(herbById[q.pic].look) }}</span></div>

    <div class="quiz__opts" :class="{ pics: hasPics }">
      <button v-for="o in opts" :key="o.i" type="button" class="opt sheet" :class="[{ pic: o.v.herb }, picked !== null && (o.i === q.a ? 'is-right' : o.i === picked ? 'is-wrong' : 'is-off')]" :disabled="picked !== null" @click="pick(o.i)">
        <template v-if="o.v.herb">
          <HerbPlate :id="o.v.herb" />
          <span :class="{ sr: picked === null }">{{ picked === null ? x(herbById[o.v.herb].look) : x(herbById[o.v.herb].name) }}</span>
        </template>
        <span v-else>{{ x(o.v) }}</span>
        <Ico v-if="picked !== null && o.i === q.a" name="check" class="opt__mark" />
        <Ico v-else-if="picked === o.i" name="close" class="opt__mark" />
      </button>
    </div>
    <p v-if="hinted && picked === null" class="muted">{{ t('quiz.hinted') }}</p>

    <div aria-live="polite">
      <p v-if="picked !== null" class="quiz__why"><strong :class="picked === q.a ? 'good' : 'bad'">{{ t(picked === q.a ? 'quiz.right' : 'quiz.wrong') }}</strong> {{ x(q.why) }}</p>
    </div>
    <button v-if="picked !== null" type="button" class="board inline" @click="next"><span>{{ t(i + 1 < qs.length ? 'quiz.next' : 'quiz.finish') }}</span></button>
  </section>
</template>

<script setup>
import { computed, nextTick, ref } from 'vue'
import { useText } from '../composables/useText'
import { herbById } from '../data/herbs'
import HerbPlate from './HerbPlate.vue'
import Ico from './Ico.vue'

const props = defineProps({ qs: { type: Array, required: true }, lens: Boolean })
const emit = defineEmits(['answer', 'done'])
const { t, x } = useText()

const i = ref(0)
const picked = ref(null)
const marks = ref([])
const head = ref(null)
const q = computed(() => props.qs[i.value])
const hasPics = computed(() => q.value.o.filter((o) => o.herb).length > 1)

const shuffle = (a) => { for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]] } return a }
const deal = () => {
  const all = shuffle(q.value.o.map((v, k) => ({ v, i: k })))
  if (!props.lens || all.length < 3 || !hasPics.value) return all
  const wrong = all.find((o) => o.i !== q.value.a)
  return all.filter((o) => o !== wrong)
}
const opts = ref(deal())
const hinted = computed(() => opts.value.length < q.value.o.length)

function pick (k) { picked.value = k; marks.value[i.value] = k === q.value.a ? 'ok' : 'no'; emit('answer', i.value, k === q.value.a) }
function next () {
  if (i.value + 1 >= props.qs.length) return emit('done', marks.value.filter((m) => m === 'ok').length)
  i.value++
  picked.value = null
  opts.value = deal()
  nextTick(() => head.value?.focus({ preventScroll: true }))
}
</script>

<style lang="scss">
.quiz { display: grid; gap: 14px; justify-items: start; > * { max-width: 100%; }
  &__bar { display: flex; gap: 6px; width: 100%; i { flex: 1; height: 6px; background: var(--card2); &.ok { background: var(--moss); } &.no { background: var(--bad); } } }
  &__n { margin: 0; font-size: .92rem; }
  &__q { font-size: 1.3rem; line-height: 1.25; outline: none; }
  &__pic { width: min(230px, 44vw); padding: 10px; }
  &__why { margin: 0; }
}
</style>

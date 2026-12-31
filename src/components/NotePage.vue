<template>
  <figure class="note" :class="[chapter.pov === 'neda' ? 'note--letter' : 'note--label', 'pov-' + chapter.pov]" :aria-label="t(chapter.pov === 'neda' ? 'journal.letter' : 'journal.label', { n })">
    <p class="note__title">{{ x(note.title) }}</p>
    <p v-for="(p, i) in x(note.p)" :key="i">{{ p }}</p>
    <p v-if="chapter.pov === 'neda'" class="note__sign">{{ t('journal.sign') }}</p>
  </figure>
</template>

<script setup>
import { computed } from 'vue'
import { useText } from '../composables/useText'
import { chapterByN } from '../data/story'
import { noteOf } from '../data/story/notes'

const props = defineProps({ n: { type: Number, required: true } })
const { t, x } = useText()
const note = computed(() => noteOf[props.n])
const chapter = computed(() => chapterByN[props.n])
</script>

<style lang="scss">
.note { margin: 0; font-family: var(--read); color: var(--ink); background-color: var(--card); box-shadow: var(--shadow); max-width: 520px;
  p { margin: 0; } p + p { margin-top: .55em; }
  // A leaf from the green notebook: ruled, with a margin line
  &--letter { font-style: italic; font-size: 1.1rem; line-height: 30px; padding: 21px 22px 24px 52px; border-radius: 2px;
    background-image: linear-gradient(90deg, transparent 38px, color-mix(in srgb, var(--neda) 55%, transparent) 38px 39.500px, transparent 39.500px), repeating-linear-gradient(transparent 0 29px, var(--line) 29px 30px); background-position: 0 0, 0 14px;
    p + p { margin-top: 0; text-indent: 1.4em; } .note__title, .note__sign { text-indent: 0; } .note__sign { text-align: right; } }
  // A jar label: double frame, set like a herbarium tag
  &--label { text-align: center; text-wrap: balance; line-height: 1.45; padding: 22px 26px; border-radius: 10px; outline: 1.5px solid var(--laura); outline-offset: -9px;
    .note__title { font-weight: 800; font-size: 1.25rem; color: var(--laura); } } }
</style>

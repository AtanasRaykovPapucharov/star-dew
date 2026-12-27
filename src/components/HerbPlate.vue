<template>
  <div class="plate" :class="{ shade }" v-html="svg" />
</template>

<script setup>
import { computed } from 'vue'
import { herbSvg } from '../art/herbArt'

const props = defineProps({ id: { type: String, required: true }, shade: Boolean })
const svg = computed(() => herbSvg(props.id))
</script>

<style>
.plate.shade svg { filter: brightness(0) opacity(.13); }
.body--dark .plate.shade svg { filter: brightness(0) invert(1) opacity(.12); }
</style>

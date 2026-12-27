<template>
  <div class="scene" :data-season="season" v-html="svg" />
</template>

<script setup>
import { computed } from 'vue'
import { sceneSvg } from '../art/sceneArt'

const props = defineProps({ art: { type: String, required: true }, season: { type: String, default: 'summer' } })
const svg = computed(() => sceneSvg(props.art))
</script>

<template>
  <svg class="bstar" :class="{ on }" viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><path v-for="n in 8" :key="n" d="M32 32C40 23 40 12 32 3C24 12 24 23 32 32Z" :transform="`rotate(${n * 45} 32 32)`" /><circle cx="32" cy="32" r="7" /></svg>
</template>

<script setup>
defineProps({ on: Boolean })
</script>

<style lang="scss">
.bstar { path { fill: none; stroke: var(--line); stroke-width: 1.5; } circle { fill: var(--line); }
  &.on { path { fill: var(--laura); stroke: var(--card); } path:nth-child(odd) { fill: var(--neda); } circle { fill: var(--sign); } } }
</style>

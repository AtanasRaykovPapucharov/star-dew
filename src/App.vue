<template>
  <router-view />
</template>

<script setup>
import { onMounted } from 'vue'

// Once the first page is up, quietly fetch the others, so every tab opens at once.
onMounted(() => {
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1500))
  idle(() => ['Story', 'Map', 'Herbs', 'Learn', 'Lesson', 'Journal'].forEach((p) => import(`./pages/${p}Page.vue`).catch(() => {})))
})
</script>

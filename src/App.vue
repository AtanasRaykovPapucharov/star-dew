<template>
  <router-view />
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

// After a new release (or an expired hub session) an open tab asks for files that are gone. Load the page afresh, once a minute at most.
useRouter().onError((err, to) => {
  if (!navigator.onLine || !/import|module|preload/i.test(err?.message || '')) return
  try {
    if (Date.now() - Number(sessionStorage.getItem('star-dew.fresh') || 0) < 60_000) return
    sessionStorage.setItem('star-dew.fresh', String(Date.now()))
  } catch { return }
  location.hash = '#' + to.fullPath
  location.reload()
})

// Once the first page is up, quietly fetch the others, so every tab opens at once.
onMounted(() => {
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1500))
  idle(() => ['Story', 'Map', 'Herbs', 'Learn', 'Lesson', 'Journal'].forEach((p) => import(`./pages/${p}Page.vue`).catch(() => {})))
})
</script>

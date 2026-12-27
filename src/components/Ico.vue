<template>
  <svg class="ico" viewBox="0 0 24 24" :width="size" :height="size" aria-hidden="true" focusable="false" v-html="ICONS[name]" />
</template>

<script setup>
defineProps({ name: { type: String, required: true }, size: { type: [Number, String], default: 22 } })
</script>

<script>
const ICONS = {
  story: '<path d="M12 6.500C9.500 4.700 6.500 4.300 3 4.500v13.500c3.500-.2 6.500.2 9 2 2.500-1.800 5.500-2.200 9-2V4.500c-3.500-.2-6.500.2-9 2zM12 6.500V20"/>',
  map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',
  herbs: '<path d="M12 21V9M12 13C7 13 4.500 10 4.500 5.500 9.500 5.500 12 8.500 12 13zM12 17c5 0 7.500-3 7.500-7.500C14.500 9.500 12 12.500 12 17z"/>',
  learn: '<path d="M12 4L2.500 9 12 14l9.500-5zM6.500 11.300V16c3 2.500 8 2.500 11 0v-4.700M21.500 9v6"/>',
  journal: '<path d="M6 3h12v18H6zM9.500 3v18M13 8h2.500M13 12h2.500"/>',
  moon: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>',
  sun: '<circle cx="12" cy="12" r="4.200"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100"/>',
  bolt: '<path d="M3 19l6-10 3.500 5L15 10l6 9z"/>',
  heart: '<path d="M12 20C5 14.500 3 11.500 3 8.500 3 6 5 4.500 7 4.500c2.200 0 4 1.300 5 3.500 1-2.200 2.800-3.500 5-3.500 2 0 4 1.500 4 4 0 3-2 6-9 11.500z"/>',
  seed: '<path d="M12 21c-4 0-6.500-3-6.500-7C5.500 9 9 5 12 3c3 2 6.500 6 6.500 11 0 4-2.500 7-6.500 7zM12 21v-9"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01" stroke-width="2.600"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M4.500 12.500l5 5 10-11"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  lock: '<rect x="5" y="11" width="14" height="9.500" rx="1.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  warn: '<path d="M12 3.500L22 20.500H2zM12 10v5M12 17.800h.01"/>',
  cup: '<path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6zM17 10.500h1.500a2.500 2.500 0 0 1 0 5H17M3 6.500h15"/>',
  pot: '<path d="M5 10h14v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM2.500 12H5M19 12h2.500M9 7c0-1.500 1.500-1.500 1.500-3M13.500 7c0-1.500 1.500-1.500 1.500-3"/>',
  jar: '<path d="M7 3.500h10v3H7zM8 6.500c-2 1-2.500 2.500-2.500 4.500v7c0 1.500 1 2.500 2.500 2.500h8c1.500 0 2.500-1 2.500-2.500v-7c0-2-.5-3.500-2.500-4.500M5.500 13h13"/>',
  cloth: '<path d="M4 6h16v9l-5 5H4zM15 20v-5h5M8 10h8M8 14h4"/>',
  phone: '<path d="M6.500 3.500l3 .5 1 4-2 1.700a12 12 0 0 0 5.800 5.800l1.700-2 4 1 .5 3c0 1.500-1 3-3 3C10 20.500 3.500 14 3.500 6.500c0-2 1.500-3 3-3z"/>',
  small: '<path d="M3 18L8 6l5 12M4.800 14h6.400M16 12h5"/>',
  big: '<path d="M3 18L8 6l5 12M4.800 14h6.400M16 12h5M18.500 9.500v5"/>'
}
</script>

<style>
.ico { flex: none; fill: none; stroke: currentColor; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; vertical-align: middle; }
</style>

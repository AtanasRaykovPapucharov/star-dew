<template>
  <svg class="mapd" viewBox="0 0 1000 700" aria-hidden="true" focusable="false">
    <rect width="1000" height="700" class="p0" />
    <g class="lift"><path class="p1" d="M0 150Q160 60 330 120T640 40T1000 20V700H0Z" /></g>
    <g class="lift"><path class="p2" d="M0 330Q120 260 220 240T470 210T640 130T800 60T1000 0V560Q880 520 780 560T560 640T300 700H0Z" /></g>
    <g class="lift"><path class="p3" d="M330 480Q360 350 450 320T600 200T760 130T900 20T1000 40V400Q900 380 820 440T640 480T500 460T380 520Z" /></g>
    <g class="lift"><path class="p4" d="M690 280Q740 180 800 150T880 10T1000 0V250Q930 250 880 280T760 300Z" /></g>
    <!-- three peaks round Stillkar, with the lake between them -->
    <g class="lift">
      <path class="rock" d="M770 176L806 104L818 112L846 30L872 84L884 78L908 12L936 80L948 74L972 38L1000 104V196Q900 214 770 176Z" />
      <path class="dim" d="M846 30L872 84L884 78L872 130L892 176L850 180L858 110ZM908 12L936 80L948 74L940 130L958 184L916 190L922 90ZM806 104L818 112L812 150L826 184L796 180Z" />
      <path class="snow" d="M846 30L860 60L850 54L840 68L833 58ZM908 12L926 52L914 46L904 60L896 44ZM972 38L990 76L978 70L968 80L962 58Z" />
      <ellipse class="lake" cx="880" cy="150" rx="44" ry="13" />
    </g>
    <path class="river" d="M132 128Q172 220 152 326T96 430Q66 476 -10 524M96 430Q132 540 88 720" />
    <path class="bridge" d="M84 512L128 500M86 522L130 510" />
    <g v-for="([x, y, h], i) in trees" :key="i" :transform="`translate(${x} ${y}) scale(${h})`" class="tree"><path class="trunk" d="M-3 12V0H3V12Z" /><path d="M0-32L11-14H6L15 2H-15L-6-14H-11Z" /><path class="dim" d="M0-32L11-14H6L15 2H0Z" /></g>
    <path class="contour" d="M380 420Q440 340 520 330T660 260M700 300Q760 240 830 220M60 620Q180 560 330 590M560 560Q700 500 860 520M620 620Q760 560 960 600M240 190Q360 150 470 170" />
    <g class="town lift" transform="translate(118 566)">
      <g v-for="([x, y, w, h], i) in houses" :key="i" :transform="`translate(${x} ${y})`"><path class="wall" :d="`M0 0V${-h}H${w}V0Z`" /><path class="dim" :d="`M${w * 0.6} 0V${-h}H${w}V0Z`" /><path class="roof" :d="`M-4 ${-h + 1}L${w / 2} ${-h - w * 0.55}L${w + 4} ${-h + 1}Z`" /><path class="lit" :d="`M${w / 2 - 4} ${-h * 0.35}V${-h * 0.75}H${w / 2 + 4}V${-h * 0.35}Z`" /></g>
      <path class="plaster" d="M128 4V-40H144V4Z" /><path class="roof" d="M124-39L136-76L148-39Z" /><path class="dim" d="M136 4V-76L148-39H144V4Z" />
    </g>
    <g transform="translate(508 372)" class="hut lift"><path class="wall" d="M-19 14V-5L0-18L19-5V14Z" /><path class="dim" d="M7 14V-14L19-5V14Z" /><path class="roof" d="M-27-3L0-23L27-3L22 3L0-13L-22 3Z" /><path class="door" d="M-4 14V2H4V14Z" /><path class="roof" d="M10-15V-28H16V-11Z" /></g>
    <g class="lift"><path class="talus" d="M676 372L722 352L770 376L812 430L826 478Q760 494 700 470Q672 430 676 372Z" /><path class="dim" d="M722 352L770 376L812 430L826 478Q790 486 760 484Q770 420 722 352Z" /><path class="pebble" d="M694 440l10-7 11 6-3 10-14 1zM726 420l9-7 10 6-3 9-13 1zM748 456l11-8 13 7-4 11-16 1zM706 398l8-6 9 5-3 8-11 1zM776 440l9-6 10 6-3 9-13 0zM720 462l8-6 9 5-3 8-11 1z" /></g>
    <g class="lift"><path class="rock" d="M762 226Q764 184 796 180Q830 184 832 226Z" /><path class="mouth" d="M780 226Q782 200 797 199Q812 200 815 226Z" /><path class="ice" d="M784 208l3 9 3-14 4 17 4-18 4 14 4-11 3 8 1-8Q797 190 784 208Z" /></g>
    <template v-for="([a, b], i) in PATHS" :key="'p' + i"><path v-if="open.includes(a) && open.includes(b)" class="way" :d="way(a, b)" /></template>
    <g class="fog"><template v-for="p in PLACES" :key="p.id"><path v-if="!open.includes(p.id)" :transform="`translate(${p.x} ${p.y})`" d="M-92 26C-124 22-120-14-86-14C-84-46-40-56-20-34C0-62 46-52 46-22C84-30 108 8 80 26Z" /></template></g>
  </svg>
</template>

<script setup>
import { PLACES, PATHS, placeById } from '../data/places'

defineProps({ open: { type: Array, required: true } })
const trees = [[190, 330, 1.5], [225, 270, 1.3], [300, 350, 1.4], [330, 290, 1.7], [215, 380, 1.2], [350, 340, 1.2], [300, 240, 1.2], [250, 340, 1], [180, 280, 1.1], [370, 250, 1], [60, 360, 1.2], [40, 420, 1], [560, 600, 1.3], [600, 640, 1.1], [520, 640, 1.2], [860, 600, 1.4], [900, 640, 1.2], [820, 650, 1.1], [330, 640, 1], [60, 640, 1.3], [40, 590, 1]]
const houses = [[0, 4, 26, 22], [32, 0, 22, 30], [160, 4, 28, 24], [64, -2, 24, 20], [192, 0, 20, 30]]
const way = (a, b) => { const p = placeById[a]; const q = placeById[b]; const mx = (p.x + q.x) / 2; const my = (p.y + q.y) / 2; const k = 0.18; return `M${p.x} ${p.y}Q${mx + (q.y - p.y) * k} ${my - (q.x - p.x) * k} ${q.x} ${q.y}` }
</script>

<style lang="scss">
.mapd { display: block; width: 100%; height: 100%; contain: strict;
  .p0 { fill: #bcd79e; } .p1 { fill: #a6cc90; } .p2 { fill: #84b285; } .p3 { fill: #bad0b5; } .p4 { fill: #e3ecee; } .rock { fill: #8ba3b4; } .snow { fill: #fff; } .dim { fill: rgb(10 40 45 / .14); }
  .lift { filter: drop-shadow(0 3px 3px rgb(12 32 38 / .28)); } .river { fill: none; stroke: #5fa6c8; stroke-width: 10; stroke-linecap: round; } .lake { fill: #1f3f7d; stroke: #fff; stroke-width: 3; } .bridge { fill: none; stroke: #744426; stroke-width: 5; stroke-linecap: round; }
  .tree path { fill: #2f6b55; } .tree .trunk { fill: #6f452b; } .tree .dim { fill: rgb(0 20 20 / .2); }
  .contour { fill: none; stroke: #17302b; stroke-width: 1.3; opacity: .22; } .wall { fill: #a8683d; } .plaster { fill: #f2efe4; } .roof { fill: #8e3a3d; } .hut .roof { fill: #56636f; } .door { fill: #4c2c1c; } .lit { fill: #f6d35a; }
  .talus { fill: #b9c2bc; } .pebble { fill: #8c9a94; } .mouth { fill: #1c4a63; } .ice { fill: #cdebf3; }
  .way { fill: none; stroke: #b02653; stroke-width: 5; stroke-dasharray: 2 13; stroke-linecap: round; } .fog path { fill: #f4f9f9; opacity: .92; }
}
.body--dark .mapd { .p0 { fill: #1d4038; } .p1 { fill: #1b4a45; } .p2 { fill: #1b3f4a; } .p3 { fill: #2a4c66; } .p4 { fill: #4a6b8c; } .rock { fill: #2c4468; } .snow { fill: #cfdcec; } .dim { fill: rgb(0 8 20 / .28); } .river { stroke: #3a78a8; } .lake { stroke: #8ea6c4; fill: #0e1f47; } .tree path { fill: #123a36; } .tree .trunk { fill: #3a261a; }
  .contour { stroke: #fff; opacity: .16; } .wall { fill: #7a4a2f; } .plaster { fill: #8b96a3; } .roof { fill: #6d2c38; } .hut .roof { fill: #46546a; } .talus { fill: #4b6274; } .pebble { fill: #6b8294; } .mouth { fill: #0a1c2c; } .ice { fill: #6fa4c0; } .way { stroke: #ff9db2; } .fog path { fill: #22384a; opacity: .95; } }
</style>

<template>
  <q-layout view="hHh Lpr fFf" :class="'pov-' + game.pov">
    <a class="skip" href="#main" @click.prevent="toMain">{{ t('ui.skip') }}</a>
    <q-header class="top">
      <div class="top__in">
        <gbh-hub-link :lang="settings.locale" />
        <router-link class="brand" :to="{ name: 'home' }" :aria-label="t('app.title') + '. ' + t('nav.home')">
          <img src="favicon.svg" alt="" width="34" height="34"><span>{{ t('app.title') }}</span>
        </router-link>
        <nav v-if="$q.screen.gt.sm" class="nav" :aria-label="t('nav.main')">
          <router-link v-for="n in NAV" :key="n" :to="{ name: n }" :class="{ on: here === n }" :aria-current="here === n ? 'page' : undefined">{{ t('nav.' + n) }}</router-link>
        </nav>
        <div class="top__right">
          <div v-if="game.started" class="hud">
            <span :title="t('ui.strength')"><Ico name="bolt" size="20" /><span class="sr">{{ t('ui.strength') }}</span> {{ game.str }}</span>
            <span :title="t('ui.love')"><Ico name="heart" size="20" /><span class="sr">{{ t('ui.love') }}</span> {{ Math.max(0, game.bond) }}</span>
            <span :title="t('ui.seeds')"><Ico name="seed" size="20" /><span class="sr">{{ t('ui.seeds') }}</span> {{ game.seeds }}</span>
          </div>
          <button type="button" class="tool" :title="t('ui.lang')" :aria-label="t('ui.lang')" @click="settings.toggleLocale()">{{ settings.locale === 'bg' ? 'EN' : 'БГ' }}</button>
          <button type="button" class="tool" :title="t(settings.dark ? 'ui.light' : 'ui.dark')" :aria-label="t(settings.dark ? 'ui.light' : 'ui.dark')" @click="settings.toggleDark()"><Ico :name="settings.dark ? 'sun' : 'moon'" /></button>
        </div>
      </div>
    </q-header>

    <q-page-container id="main" ref="main" tabindex="-1">
      <router-view />
    </q-page-container>

    <q-footer v-if="$q.screen.lt.md" class="bottom">
      <nav :aria-label="t('nav.main')">
        <router-link v-for="n in NAV" :key="n" :to="{ name: n }" :class="{ on: here === n }" :aria-current="here === n ? 'page' : undefined"><Ico :name="n" size="24" /><span>{{ t('nav.' + n) }}</span></router-link>
      </nav>
    </q-footer>
  </q-layout>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useQuasar } from 'quasar'
import { useSettings } from '@/stores/settings'
import { useGame } from '@/stores/game'
import { useText } from '@/composables/useText'
import Ico from '@/components/Ico.vue'

const NAV = ['story', 'map', 'herbs', 'learn', 'journal']
const $q = useQuasar()
const route = useRoute()
const settings = useSettings()
const game = useGame()
const { t } = useText()
const here = computed(() => (route.name === 'lesson' ? 'learn' : route.name))
const toMain = () => document.getElementById('main')?.focus()
</script>

<style lang="scss">
.q-layout { background: var(--paper); }
#main { outline: none; }
.skip { position: fixed; left: 12px; top: -60px; z-index: 9999; background: var(--sign); color: var(--on-sign); padding: 10px 16px; font-weight: 650; &:focus { top: 8px; } }
.top { background: var(--card) !important; color: var(--ink) !important; border-bottom: 2px solid var(--line);
  &__in { display: flex; align-items: center; gap: 20px; height: 60px; padding: 0 20px; }
  &__right { margin-left: auto; display: flex; align-items: center; gap: 8px; }
}
gbh-hub-link { flex: none; &:not(:defined) { width: 34px; height: 34px; } }
.brand { display: flex; align-items: center; gap: 10px; text-decoration: none; font-family: var(--read); font-weight: 800; font-size: 1.22rem; white-space: nowrap; img { border-radius: 8px; } }
.nav { display: flex; gap: 4px; margin-left: 12px; align-self: stretch;
  a { display: flex; align-items: center; padding: 4px 14px 0; text-decoration: none; font-weight: 600; border-bottom: 4px solid transparent; color: var(--muted); &:hover { color: var(--ink); } &.on { color: var(--ink); border-color: var(--sign); } } }
.hud { display: flex; gap: 14px; font-weight: 700; margin-right: 8px; > span { display: inline-flex; align-items: center; gap: 4px; font-variant-numeric: tabular-nums; } .ico { color: var(--pov); } }
.bottom { background: var(--card) !important; color: var(--muted) !important; border-top: 2px solid var(--line); padding-bottom: env(safe-area-inset-bottom);
  nav { display: grid; grid-template-columns: repeat(5, 1fr); }
  a { display: grid; justify-items: center; gap: 2px; padding: 7px 2px 6px; text-decoration: none; font-size: .78rem; font-weight: 600; border-top: 3px solid transparent; &.on { color: var(--ink); border-color: var(--sign); } } }
@media (max-width: 599px) { .top__in { padding: 0 10px; gap: 8px; } .brand span { display: none; } .hud { gap: 10px; margin-right: 0; } .tool { min-width: 42px; } }
</style>

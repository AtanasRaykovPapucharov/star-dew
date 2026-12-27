<template>
  <q-page class="home">
    <SceneView art="cover" season="summer" class="home__scene" />
    <div class="home__panel sheet pov-maura">
      <div class="ribbon home__ribbon" aria-hidden="true" />
      <div class="home__body">
        <h1>{{ t('app.title') }}</h1>
        <p class="home__tag">{{ t('app.tagline') }}</p>
        <p class="home__intro">{{ t('home.intro') }}</p>
        <div class="boards">
          <button type="button" class="board" @click="main"><span>{{ t(game.started ? 'home.resume' : 'home.start') }}</span></button>
        </div>
        <button v-if="game.started" type="button" class="plain" @click="ask = true">{{ t('home.restart') }}</button>
        <p class="muted">{{ t('home.how') }}</p>
        <p class="home__care"><Ico name="warn" /><span>{{ t('home.care') }}</span></p>
      </div>
    </div>
    <q-dialog v-model="ask" :aria-label="t('home.restartQ')">
      <div class="dialog"><h2>{{ t('home.restartQ') }}</h2><p>{{ t('home.restartText') }}</p>
        <div class="row-btns"><button type="button" class="board inline" @click="begin"><span>{{ t('home.restartYes') }}</span></button><button v-close-popup type="button" class="plain">{{ t('ui.cancel') }}</button></div></div>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useGame } from '@/stores/game'
import { useText } from '@/composables/useText'
import SceneView from '@/components/SceneView.vue'
import Ico from '@/components/Ico.vue'

const router = useRouter()
const game = useGame()
const { t } = useText()
const ask = ref(false)
const begin = () => { game.newGame(); router.push({ name: 'story' }) }
const main = () => (game.started ? router.push({ name: 'story' }) : begin())
</script>

<style lang="scss">
.home { display: grid; align-items: center; justify-items: end; padding: 40px clamp(16px, 6vw, 96px);
  &__scene { position: absolute !important; inset: 0; }
  &__panel { position: relative; width: min(500px, 100%); display: grid; grid-template-columns: 28px 1fr; }
  &__body { padding: 32px; display: grid; gap: 16px; justify-items: start; p { margin: 0; } .boards { width: 100%; } h1 { font-size: clamp(2.6rem, 2rem + 3vw, 4.2rem); font-weight: 900; } }
  &__tag { font-family: var(--read); font-size: 1.2rem; font-weight: 600; }
  &__intro { font-family: var(--read); font-size: 1.08rem; line-height: 1.55; }
  &__care { display: flex; gap: 10px; font-size: .95rem; border-top: 1px solid var(--line); padding-top: 14px; .ico { color: var(--bad); margin-top: 2px; } }
  @media (max-width: 1023px) { padding: 0; align-items: end;
    &__scene { position: relative !important; inset: auto; width: 100%; height: 46vh; } &__panel { width: 100%; box-shadow: none; grid-template-columns: 1fr; } &__ribbon { height: 28px; } &__body { padding: 24px 20px 32px; } }
}
</style>

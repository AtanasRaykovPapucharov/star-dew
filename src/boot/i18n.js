import { defineBoot } from '#q-app'
import { createI18n } from 'vue-i18n'
import { watch } from 'vue'
import { Dark } from 'quasar'
import messages from '@/i18n'
import { useSettings } from '@/stores/settings'
import { useGame } from '@/stores/game'

export default defineBoot(({ app, store }) => {
  const settings = useSettings(store)
  const game = useGame(store)
  const i18n = createI18n({ legacy: false, locale: settings.locale, fallbackLocale: 'bg', globalInjection: true, messages })
  app.use(i18n)

  // Language and theme are applied in one place and remembered.
  watch(() => settings.$state, (s) => {
    i18n.global.locale.value = s.locale
    document.documentElement.lang = s.locale
    document.title = i18n.global.t('app.title')
    Dark.set(!!s.dark)
    // The page scrollbar hangs on <html>, so the theme and the narrator are marked there too.
    document.documentElement.dataset.theme = s.dark ? 'dark' : 'light'
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', s.dark ? '#182d3a' : '#fafcfa')
    document.documentElement.style.setProperty('--read-scale', [0.9, 1, 1.12, 1.26][s.textSize] || 1)
    settings.save()
  }, { deep: true, immediate: true })

  watch(() => game.pov, (pov) => { document.documentElement.dataset.pov = pov }, { immediate: true })

  // The game saves itself after every change.
  game.$subscribe(() => game.save())
})

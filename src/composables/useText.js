import { useI18n } from 'vue-i18n'

/** `t` reads interface strings, `x` reads story data shaped as { bg, en }. */
export function useText () {
  const { t, tm, rt, locale } = useI18n()
  const x = (v) => (v ? v[locale.value] : '')
  return { t, tm, rt, x, locale }
}

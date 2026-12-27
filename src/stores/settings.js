import { defineStore } from 'pinia'

const KEY = 'zvezdna-rosa.settings'
/** Accepts only known values, so a damaged record can never break the page. */
const read = () => {
  let s = {}
  try { s = JSON.parse(localStorage.getItem(KEY)) || {} } catch { /* unreadable: use the defaults */ }
  return { locale: s.locale === 'en' ? 'en' : 'bg', dark: s.dark === true, textSize: [0, 1, 2, 3].includes(s.textSize) ? s.textSize : 1 }
}

export const useSettings = defineStore('settings', {
  state: read,
  actions: {
    toggleDark () { this.dark = !this.dark },
    toggleLocale () { this.locale = this.locale === 'bg' ? 'en' : 'bg' },
    save () { try { localStorage.setItem(KEY, JSON.stringify(this.$state)) } catch { /* private mode: play without saving */ } }
  }
})

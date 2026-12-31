// Връзка с Game Book Hub (gamebookhub.com/stardew/): прогресът в облака, докъде си стигнал и финалите.
// Първо в boot списъка – сваля прогреса от облака, преди store-овете да го прочетат от localStorage.
// Без мрежа или отворена направо (не от хъба) – книгата работи само локално, както досега.
import { defineBoot } from '#q-app'
import { gbh } from '../gbh.js'
import { followGame, reportSavedEndings } from '../hub.js'
import { useGame, SAVE_KEY } from '../stores/game.js'

const GBH_API = 'https://cnuswftyjhnbghkxkqup.supabase.co/functions/v1/gbh-api'
// Толкова чакаме облака, преди да покажем играта с прогреса от това устройство.
const PATIENCE = 2000
// След толкова време извън екрана проверяваме дали не си играл на друго устройство.
const AWAY = 60_000

// всичко с „zvezdna-rosa.“ отпред е прогресът; zvezdna-rosa.settings (език, тема…) е за устройството
const sync = () => gbh.syncStorage({ prefix: 'zvezdna-rosa.', exclude: ['zvezdna-rosa.settings'] })

export default defineBoot(async ({ router, store }) => {
  // токените от хъба не трябва да остават в адреса
  router?.isReady().then(() => {
    const q = { ...router.currentRoute.value.query }
    if ('gbh_api' in q || 'gbh_token' in q) {
      delete q.gbh_api
      delete q.gbh_token
      router.replace({ query: q })
    }
  })

  const linked = gbh.init({ book: 'star-dew', apiUrl: GBH_API }).then(sync).catch((e) => console.warn('[gbh]', e)).then(() => {
    const game = useGame(store)
    game.reload() // облакът може да е закъснял и играта вече да е на екрана
    reportSavedEndings()
    followGame(game)

    let left = 0
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') { left = Date.now(); return }
      if (gbh.cloud && Date.now() - left > AWAY) sync().then(() => game.reload()).catch(() => {})
    })
    // същата игра, отворена в друг раздел
    window.addEventListener('storage', (e) => { if (e.key === SAVE_KEY) game.reload() })
  })

  await Promise.race([linked, new Promise((resolve) => setTimeout(resolve, PATIENCE))])
})

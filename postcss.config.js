import { fileURLToPath } from 'node:url'
import autoprefixer from 'autoprefixer'
import purge from '@fullhuman/postcss-purgecss'

const here = (p) => fileURLToPath(new URL(p, import.meta.url)).replace(/\\/g, '/')

/**
 * Quasar ships the styles of all its components (230 KB). The production build keeps only the classes
 * found in our files and in the Quasar parts we use.
 * If you start using another Quasar component, add its folder here.
 */
const QUASAR = ['components/layout', 'components/header', 'components/footer', 'components/page', 'components/dialog', 'plugins/notify', 'plugins/dark', 'plugins/screen', 'plugins/platform', 'utils/scroll', 'composables/private.use-prevent-scroll']
const purgeCSSPlugin = purge.purgeCSSPlugin || purge.default || purge
const production = process.env.NODE_ENV === 'production'

export default {
  plugins: [
    autoprefixer({ overrideBrowserslist: ['baseline widely available'] }),
    ...(production
      ? [purgeCSSPlugin({
          content: [here('./index.html'), here('./src/**/*.{vue,js}'), ...QUASAR.map((p) => here(`./node_modules/quasar/src/${p}/**/*.js`))],
          safelist: { standard: [/^body--/, /^pov-/, /^t[12]$/, /^q-(body|layout|header|footer|page|dialog|notification|notifications|transition|no-|focus)/, 'desktop', 'mobile', 'touch', 'no-touch'], deep: [], greedy: [/data-(season|theme|pov)/] },
          dynamicAttributes: ['aria-selected', 'aria-pressed', 'aria-expanded', 'data-season', 'data-theme', 'data-pov', 'disabled'],
          defaultExtractor: (s) => s.match(/[\w-/:]+(?<!:)/g) || []
        })]
      : [])
  ]
}

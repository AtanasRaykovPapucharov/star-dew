// https://v2.quasar.dev/quasar-cli-vite/quasar-config-file
import { defineConfig } from '#q-app'

/** Names every file of the first page in index.html, which spares the browser two rounds of discovery. */
const preload = {
  name: 'preload-first-page',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler (html, { bundle = {} }) {
      const need = new Set()
      const add = (f) => { if (f?.type === 'chunk' && !need.has(f.fileName)) { need.add(f.fileName); f.imports.forEach((n) => add(bundle[n])); f.viteMetadata?.importedCss.forEach((n) => need.add(n)) } }
      Object.values(bundle).filter((f) => ['gbh', 'i18n', 'MainLayout', 'HomePage'].includes(f.name)).forEach(add)
      return [...need].filter((n) => !html.includes(n)).map((n) => ({ tag: 'link', attrs: { ...(n.endsWith('.css') ? { rel: 'preload', as: 'style' } : { rel: 'modulepreload' }), crossorigin: true, href: './' + n }, injectTo: 'head' }))
    }
  }
}

export default defineConfig((ctx) => ({
  boot: ['gbh', 'i18n'],
  css: ['app.scss'],
  extras: [],
  build: {
    // <gbh-hub-link> е custom element от gamebookhub.com/embed/hub-link.js
    viteVuePluginOptions: {
      template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith('gbh-') } }
    },
    vueRouterMode: 'hash',
    // Relative paths, so the built game can be hosted in any sub-folder.
    publicPath: ctx.prod ? './' : '/',
    vitePlugins: [
      preload,
      ['@intlify/unplugin-vue-i18n/vite', {
        ssr: ctx.mode.ssr || ctx.mode.ssg,
        fullInstall: false,
        compositionOnly: true,
        include: [ctx.appPaths.resolve.app('src/i18n')]
      }]
    ]
  },
  devServer: { open: true },
  framework: {
    config: { dark: false },
    plugins: ['Notify']
  },
  animations: []
}))

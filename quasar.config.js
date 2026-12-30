// https://v2.quasar.dev/quasar-cli-vite/quasar-config-file
import { defineConfig } from '#q-app'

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
    plugins: ['Dialog', 'Notify']
  },
  animations: []
}))

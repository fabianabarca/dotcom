// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxt/content',
    '@comark/vue',
    '@nuxtjs/i18n',
    'nuxt-studio',
    '@vueuse/nuxt',
    'nuxt-og-image',
    'motion-v/nuxt'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  compatibilityDate: '2024-11-01',

  nitro: {
    prerender: {
      routes: [
        '/'
      ],
      crawlLinks: true
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  i18n: {
    defaultLocale: 'es',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    locales: [
      { code: 'es', language: 'es-CR', name: 'Español', file: 'es.json' },
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'pt', language: 'pt-BR', name: 'Português', file: 'pt.json' }
    ],
    customRoutes: 'config',
    pages: {
      projects: { es: '/investigacion', en: '/research', pt: '/pesquisa' },
      publications: { es: '/publicaciones', en: '/publications', pt: '/publicacoes' },
      teaching: { es: '/docencia', en: '/teaching', pt: '/docencia' },
      speaking: { es: '/charlas', en: '/talks', pt: '/palestras' },
      about: { es: '/acerca-de', en: '/about', pt: '/sobre' }
    }
  },

  studio: {
    route: '/_studio',
    repository: {
      provider: 'github',
      owner: 'fabianabarca',
      repo: 'dotcom',
      branch: 'main'
    }
  }
})

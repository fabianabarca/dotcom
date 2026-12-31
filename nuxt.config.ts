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
    'nuxt-og-image'
  ],

  devtools: {
    enabled: true
  },

  app: {
    head: {
      // Runs before first paint. Without JavaScript, or with reduced motion, the page stays static.
      script: [{
        key: 'motion',
        innerHTML: 'matchMedia("(prefers-reduced-motion: reduce)").matches||(document.documentElement.dataset.motion="pending")',
        tagPosition: 'head'
      }]
    },
    pageTransition: { name: 'page', mode: 'out-in' }
  },

  css: ['~/assets/css/main.css'],

  site: {
    url: 'https://fabianabarca.com',
    name: 'Fabián Abarca'
  },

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

  fonts: {
    families: [
      { name: 'Schibsted Grotesk', provider: 'google', weights: ['400 900'], styles: ['normal', 'italic'] },
      { name: 'Instrument Serif', provider: 'google', weights: [400], styles: ['normal', 'italic'] },
      { name: 'Inconsolata', provider: 'google', weights: [400, 500], styles: ['normal'] }
    ]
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
      research: { es: '/investigacion', en: '/research', pt: '/pesquisa' },
      projects: { es: '/proyectos', en: '/projects', pt: '/projetos' },
      publications: { es: '/publicaciones', en: '/publications', pt: '/publicacoes' },
      teaching: { es: '/docencia', en: '/teaching', pt: '/docencia' },
      speaking: { es: '/charlas', en: '/talks', pt: '/palestras' },
      about: { es: '/acerca-de', en: '/about', pt: '/sobre' },
      contact: { es: '/contacto', en: '/contact', pt: '/contato' }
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

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxtjs/i18n', '@nuxt/fonts'],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#12141F' }
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'icon', href: '/favicon-192.png', type: 'image/png', sizes: '192x192' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' }
      ]
    }
  },

  runtimeConfig: {
    public: {
      // Override with NUXT_PUBLIC_SITE_URL once the domain is registered.
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://papatoure.dev'
    }
  },

  // FR is the default locale and stays at "/", English lives under "/en".
  i18n: {
    // Absolute URLs are required for canonical and hreflang to be valid.
    baseUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://papatoure.dev',
    defaultLocale: 'fr',
    strategy: 'prefix_except_default',
    // No message files: copy lives in typed objects under app/content so that
    // highlighted runs inside sentences survive without v-html.
    locales: [
      { code: 'fr', language: 'fr-FR', name: 'Français' },
      { code: 'en', language: 'en-GB', name: 'English' }
    ],
    detectBrowserLanguage: false
  },

  // Self-hosted at build time: no request ever leaves for Google Fonts.
  fonts: {
    families: [
      { name: 'Ojuju', provider: 'google', weights: [700] },
      { name: 'Space Grotesk', provider: 'google', weights: [400, 500] },
      { name: 'Instrument Sans', provider: 'google', weights: [400, 500] },
      { name: 'IBM Plex Mono', provider: 'google', weights: [400, 500] }
    ]
  },

  nitro: {
    prerender: { routes: ['/', '/en'] }
  }
})

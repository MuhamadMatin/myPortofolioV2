// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/image',
    '@nuxt/icon',
    '@nuxtjs/sitemap',
    '@nuxtjs/seo'
  ],

  tailwindcss: {
    cssPath: '~/assets/css/app.css'
  },

  site: {
    url: 'https://muhamadmatin.my.id',
    name: 'muhamadmatin.my.id',
    description:
      'Portfolio of Muhamad Matin — Full-Stack Web Developer based in Surabaya, ID. Building fast, resilient, and human-centric web applications.',
    defaultLocale: 'en'
  },

  icon: {
    mode: 'svg'
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
        class: 'scroll-smooth'
      },
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Sans:wght@300;400;500;600&display=swap'
        }
      ]
    }
  }
})

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  modules: [
    "@nuxtjs/tailwindcss",
    "@nuxt/image",
    "@nuxt/icon",
    "@nuxtjs/sitemap",
    "@nuxtjs/seo",
  ],

  tailwindcss: {
    cssPath: "~/assets/css/app.css",
  },

  site: {
    url: "https://muhamadmatin.my.id",
    name: "muhamadmatin.my.id",
    description:
      "Laravel & Full-Stack Web Developer working with Vue.js, Nuxt, and MySQL. Past roles, 14 web projects, and certificates.",
    defaultLocale: "en",
  },

  image: {
    domains: ["assets.muhamadmatin.my.id"],
  },

  icon: {
    mode: "svg",
  },

  app: {
    head: {
      htmlAttrs: {
        lang: "en",
        class: "scroll-smooth",
      },
      link: [
        {
          key: "favicon-ico",
          rel: "icon",
          type: "image/x-icon",
          sizes: "16x16 32x32 48x48",
          href: "/favicon.ico",
        },
        {
          key: "favicon-svg",
          rel: "icon",
          type: "image/svg+xml",
          href: "/favicon_screen_adactive.svg",
        },
        { rel: "preconnect", href: "https://assets.muhamadmatin.my.id" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Sans:wght@300;400;500;600&display=swap",
        },
      ],
    },
  },
});

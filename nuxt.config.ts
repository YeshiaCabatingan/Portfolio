export default defineNuxtConfig({
  ssr: true,

  app: {
    head: {
      title: "Developer Portfolio",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "description", content: "Software Engineer Portfolio" }
      ]
    }
  },

  css: ["~/assets/css/main.css"],

  compatibilityDate: "2025-01-01"
})
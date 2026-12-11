// @ts-check
import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"

export default defineConfig({
  site: "https://www.matos-de-boxe.fr",
  // URL sans slash final partout : liens internes, canonicals et sitemap identiques.
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [
    react(),
    sitemap({
      filter: (page) => !/\/(panier|404)\/?$/.test(page),
    }),
  ],
  devToolbar: { enabled: false },
})

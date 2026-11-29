// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://mmdd.doie.cc",
  trailingSlash: "never",
  integrations: [sitemap()],
});

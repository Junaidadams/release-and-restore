// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://releaseandrestore.co.za",
  image: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});

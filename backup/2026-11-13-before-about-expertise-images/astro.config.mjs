// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

// Where the site is hosted. When it moves to its own domain, change these two
// (e.g. site: "https://www.hlplgroup.com", base: "/") and rebuild.
const SITE_URL = "https://sunsysweb.co.in";
const BASE_PATH = "/hlpl";

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: "always",
  // Sericulture has no page here; send old or typed-in links to the SERICARE website
  redirects: {
    "/expertise/sericulture": "https://www.sericare.com/",
    // Agriculture and Horticulture are now one division
    "/expertise/agriculture": `${BASE_PATH}/expertise/agriculture-horticulture/`,
    "/expertise/horticulture": `${BASE_PATH}/expertise/agriculture-horticulture/`,
  },
  integrations: [
    react(),
    sitemap({ filter: (page) => !page.includes("/login/") }),
  ],
});

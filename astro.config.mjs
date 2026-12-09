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
  // "always" keeps built links/sitemap consistent; in `astro dev` accept both /hlpl and /hlpl/
  trailingSlash: process.argv.includes("dev") ? "ignore" : "always",
  // Sericulture has no page here; send old or typed-in links to the SERICARE website
  redirects: {
    "/expertise/sericulture": "https://www.sericare.com/",
    // Agriculture and Horticulture are now one division
    "/expertise/agriculture": `${BASE_PATH}/expertise/agriculture-horticulture/`,
    "/expertise/horticulture": `${BASE_PATH}/expertise/agriculture-horticulture/`,
    // product pages renamed or removed in the new portfolio (powder and liquid now listed separately)
    "/products/super-g": `${BASE_PATH}/products/super-g-powder/`,
    "/products/vitaliv": `${BASE_PATH}/products/vitaliv-powder/`,
    "/products/sanitech-super-activator": `${BASE_PATH}/products/sanitech-super/`,
    "/products/poultry-range": `${BASE_PATH}/products/`,
    "/products/cattle-range": `${BASE_PATH}/products/`,
    "/products/triquinol": `${BASE_PATH}/products/`,
    // division pages now named after the verticals
    "/products/animal-health": `${BASE_PATH}/products/poultry/`,
    "/products/animal-welfare": `${BASE_PATH}/products/large-animals/`,
    "/expertise/animal-health": `${BASE_PATH}/expertise/poultry/`,
    "/expertise/animal-welfare": `${BASE_PATH}/expertise/large-animals/`,
  },
  integrations: [
    react(),
    sitemap({ filter: (page) => !page.includes("/login/") }),
  ],
});

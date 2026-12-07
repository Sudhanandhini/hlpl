import type { APIRoute } from "astro";

// Built from `site` + `base` in astro.config.mjs, so it stays correct when the site moves
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
  const sitemap = new URL(`${base}sitemap-index.xml`, site);
  const body = ["User-agent: *", "Allow: /", `Disallow: ${base}login/`, "", `Sitemap: ${sitemap.href}`, ""].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};

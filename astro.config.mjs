// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { spawn } from "node:child_process";
import http from "node:http";
import { fileURLToPath } from "node:url";

// Where the site is hosted. When it moves to its own domain, change these two
// (e.g. site: "https://www.hlplgroup.com", base: "/") and rebuild.
const SITE_URL = "https://hlplgroup.com";
const BASE_PATH = "/";
// BASE_PATH without its trailing slash, for joining paths: "/" -> "", "/hlpl/" -> "/hlpl"
const BASE = BASE_PATH.replace(/\/$/, "");

// `astro dev` can't run PHP, so in dev we start PHP's built-in server for public/ and forward
// /hlpl/api/* to it: the forms (public/api/send-mail.php) then really send email on localhost too.
// Uses `php` from PATH; set PHP_BIN (e.g. C:\xampp\php\php.exe) if it lives elsewhere.
const PHP_PORT = 8099;
/** @type {{ __hlplPhp?: import("node:child_process").ChildProcess }} */
const g = /** @type {any} */ (globalThis);
function phpDevServer() {
  const stop = () => {
    g.__hlplPhp?.kill();
    g.__hlplPhp = undefined;
  };
  return {
    name: "php-dev-server",
    hooks: {
      "astro:server:setup": ({ server, logger }) => {
        // forward /hlpl/api/* to PHP (registered before Vite serves public/ as plain files)
        server.middlewares.use((req, res, next) => {
          // Astro has already stripped the /hlpl base here, but accept both forms
          const path = req.url?.startsWith(`${BASE}/api/`) ? req.url.slice(BASE.length) : req.url;
          if (!path?.startsWith("/api/")) return next();
          // same rule as public/api/.htaccess on the server: only the PHP script is reachable
          if (!/^\/api\/[\w-]+\.php(\?|$)/.test(path)) {
            res.writeHead(404);
            return res.end();
          }
          const upstream = http.request(
            { host: "127.0.0.1", port: PHP_PORT, method: req.method, path, headers: req.headers },
            (r) => {
              res.writeHead(r.statusCode || 502, r.headers);
              r.pipe(res);
            },
          );
          upstream.on("error", () => {
            res.writeHead(502, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ ok: false, error: "PHP is not running in dev (set PHP_BIN to php.exe)." }));
          });
          req.pipe(upstream);
        });
        if (g.__hlplPhp && g.__hlplPhp.exitCode === null && !g.__hlplPhp.killed) return; // already running
        const docRoot = fileURLToPath(new URL("./public", import.meta.url));
        const proc = (g.__hlplPhp = spawn(process.env.PHP_BIN || "php", ["-S", `127.0.0.1:${PHP_PORT}`, "-t", docRoot], { stdio: "ignore" }));
        proc.on("exit", () => {
          if (g.__hlplPhp === proc) g.__hlplPhp = undefined;
        });
        proc.on("error", (e) => logger.warn(`PHP not started (${e.message}): forms can't send in dev. Set PHP_BIN to php.exe.`));
        process.once("exit", stop);
      },
      "astro:server:done": stop,
    },
  };
}

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  // "always" keeps built links/sitemap consistent; in `astro dev` accept both /hlpl and /hlpl/
  trailingSlash: process.argv.includes("dev") ? "ignore" : "always",
  // Sericulture has no page here; send old or typed-in links to the SERICARE website
  redirects: {
    "/expertise/sericulture": "https://www.sericare.com/",
    // Agriculture and Horticulture are now one division
    "/expertise/agriculture": `${BASE}/expertise/agriculture-horticulture/`,
    "/expertise/horticulture": `${BASE}/expertise/agriculture-horticulture/`,
    // product pages renamed or removed in the new portfolio (powder and liquid now listed separately)
    "/products/super-g": `${BASE}/products/super-g-powder/`,
    "/products/vitaliv": `${BASE}/products/vitaliv-powder/`,
    "/products/sanitech-super-activator": `${BASE}/products/sanitech-super/`,
    "/products/poultry-range": `${BASE}/products/`,
    "/products/cattle-range": `${BASE}/products/`,
    "/products/triquinol": `${BASE}/products/`,
    "/products/superquinol-60": `${BASE}/products/superquinol-os/`,
    // division pages now named after the verticals
    "/products/animal-health": `${BASE}/products/poultry/`,
    "/products/animal-welfare": `${BASE}/products/large-animals/`,
    "/expertise/animal-health": `${BASE}/expertise/poultry/`,
    "/expertise/animal-welfare": `${BASE}/expertise/large-animals/`,
  },
  // hide Astro's floating developer toolbar in `astro dev` (it never appears on the live site)
  devToolbar: { enabled: false },
  // builds use their own Vite cache, so building while `astro dev` runs can't break the dev server's cache
  vite: process.argv.includes("build") ? { cacheDir: "node_modules/.vite-build" } : {},
  integrations: [
    phpDevServer(),
    react(),
    sitemap({ filter: (page) => !page.includes("/login/") }),
  ],
});

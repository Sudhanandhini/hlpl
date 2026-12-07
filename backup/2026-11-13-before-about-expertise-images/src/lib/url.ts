// The site can live in a sub-folder (e.g. https://sunsysweb.co.in/hlpl/), set by `base` in astro.config.mjs.
// Pass every internal link and image path through url() so it gets that prefix.
const BASE = import.meta.env.BASE_URL.replace(/\/?$/, "/");

export function url(path: string) {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  if (BASE !== "/" && path.startsWith(BASE)) return path; // already prefixed
  return BASE + path.replace(/^\//, "");
}

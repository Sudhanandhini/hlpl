import { useEffect, useMemo, useRef, useState } from "react";
import { AREAS, ARTICLES, BUSINESSES, EXPERTISE, PRODUCTS } from "../data/catalog";
import { SERICARE_URL } from "../data/site";
import { url } from "../lib/url";

type Hit = { title: string; subtitle: string; href: string; external?: boolean };

const INDEX: Hit[] = [
  ...PRODUCTS.map((p) => ({
    title: p.name,
    subtitle: `${p.category}, ${BUSINESSES[p.biz]}`,
    href: `/products/${p.id}/`,
  })),
  ...AREAS.flatMap((area) =>
    area.needs.map((need, i) => ({
      title: need.solution,
      subtitle: `Solution, ${area.name}`,
      href: `/solutions/?area=${area.id}&need=${i}`,
    })),
  ),
  ...EXPERTISE.map((e) => ({
    title: e.name,
    subtitle: e.external ? "Visit the SERICARE website" : "Area of expertise",
    href: e.external ? SERICARE_URL : `/expertise/${e.slug}/`,
    external: e.external,
  })),
  { title: "Sericulture products (uzi fly, disinfectants, mulberry nutrition)", subtitle: "Visit the SERICARE website", href: SERICARE_URL, external: true },
  ...ARTICLES.map((a) => ({ title: a.title, subtitle: `${a.type}, ${a.topic}`, href: "/knowledge-centre/" })),
];

export default function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest?.("[data-open-search]")) setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      // "/" opens search, unless the user is typing in a field
      const typing = /input|textarea|select/i.test(document.activeElement?.tagName || "");
      if (e.key === "/" && !typing) {
        e.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener("click", onClick);
    addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      setQuery("");
      setTimeout(() => input.current?.focus(), 50);
    }
  }, [open]);

  const q = query.trim().toLowerCase();
  const hits = useMemo(
    () => (q ? INDEX.filter((h) => (h.title + " " + h.subtitle).toLowerCase().includes(q)).slice(0, 10) : []),
    [q],
  );

  return (
    <div className={`search${open ? " open" : ""}`} id="search" role="dialog" aria-modal="true" aria-label="Search" inert={!open}>
      <div className="wrap">
        <div className="search-top">
          <svg width="28" height="28"><use href="#i-search" /></svg>
          <input
            ref={input}
            type="search"
            placeholder="Search products, solutions, topics"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="icon-btn" aria-label="Close search" onClick={() => setOpen(false)}>
            <svg><use href="#i-x" /></svg>
          </button>
        </div>
        <div className="s-results">
          {hits.map((hit) => (
            <a
              key={hit.title + hit.href}
              href={url(hit.href)}
              {...(hit.external ? { target: "_blank", rel: "noopener" } : {})}
              onClick={() => setOpen(false)}
            >
              <span>{hit.title}</span>
              <small>{hit.subtitle}</small>
            </a>
          ))}
          {q && !hits.length && (
            <p className="s-hint">
              Nothing found for "{query}". Try a crop, animal or problem, or{" "}
              <a className="link" href={url("/contact/#enquiry")}>ask our team</a>.
            </p>
          )}
        </div>
        {!q && <p className="s-hint">Try "biosecurity", "micronutrient", "dairy" or "aqua".</p>}
      </div>
    </div>
  );
}

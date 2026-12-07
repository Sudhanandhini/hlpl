import { useEffect, useMemo, useRef, useState } from "react";
import { ARTICLES, EXPERTISE, PRODUCTS, RESOURCE_FORMATS, VERTICALS, findVertical, verticalOf } from "../data/catalog";
import { SERICARE_URL } from "../data/site";
import { url } from "../lib/url";

type Hit = { title: string; subtitle: string; href: string; external?: boolean };

// website-wide index: products, solutions, knowledge topics, resources and pages
const INDEX: Hit[] = [
  ...PRODUCTS.map((p) => ({
    title: p.name,
    subtitle: `Product · ${p.category}, ${verticalOf(p).name}${p.status === "upcoming" ? " · Launching soon" : ""}`,
    href: `/products/${p.id}/`,
  })),
  ...VERTICALS.map((v) => ({ title: `${v.name} solutions`, subtitle: v.solution.title, href: `/solutions/#${v.id}` })),
  ...VERTICALS.flatMap((v) =>
    v.solution.challenges.map((c, i) => ({
      title: c.name,
      subtitle: `Solution · ${v.name}`,
      href: `/solutions/?vertical=${v.id}&challenge=${i}#finder`,
    })),
  ),
  ...VERTICALS.flatMap((v) => v.products.categories.map((c) => ({ title: c, subtitle: `Product category · ${v.name}`, href: `/products/#${v.id}` }))),
  ...VERTICALS.flatMap((v) =>
    v.knowledge.topics.map((t) => ({ title: t, subtitle: `Knowledge topic · ${v.name}`, href: `/knowledge-centre/#k-${v.id}` })),
  ),
  ...ARTICLES.map((a) => ({
    title: a.title,
    subtitle: `Resource · ${a.format}, ${findVertical(a.vertical)!.name}`,
    href: a.href || `/knowledge-centre/?vertical=${a.vertical}#library`,
  })),
  ...RESOURCE_FORMATS.map((f) => ({ title: f, subtitle: "Knowledge Centre resources", href: `/knowledge-centre/?format=${encodeURIComponent(f)}#library` })),
  ...EXPERTISE.map((e) => ({
    title: e.name,
    subtitle: e.external ? "Visit the SERICARE website" : "Area of expertise",
    href: e.external ? SERICARE_URL : `/expertise/${e.slug}/`,
    external: e.external,
  })),
  { title: "Sericulture products (SERICARE)", subtitle: "Visit the SERICARE website", href: SERICARE_URL, external: true },
  { title: "Solution Finder", subtitle: "Find a solution in five steps", href: "/solutions/#finder" },
  { title: "Ask Our Experts", subtitle: "Submit a technical question", href: "/knowledge-centre/#ask" },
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
    () => (q ? INDEX.filter((h) => q.split(/\s+/).every((w) => (h.title + " " + h.subtitle).toLowerCase().includes(w))).slice(0, 12) : []),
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
            placeholder="Search products, solutions, articles and resources"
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
        {!q && <p className="s-hint">Try "gut health", "micronutrient", "rumen", "mulberry" or "data sheet".</p>}
      </div>
    </div>
  );
}

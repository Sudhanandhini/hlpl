import { useEffect, useMemo, useState, type CSSProperties } from "react";
import {
  PRODUCTS,
  VERTICALS,
  productApplications,
  productImage,
  productSpecies,
  verticalOf,
  type Product,
  type VerticalKey,
} from "../data/catalog";
import { contactHref } from "../data/site";
import { url } from "../lib/url";

// Advanced product search: business vertical, species or crop, category, application, formulation and name.
type V = VerticalKey | "all";
const LEGACY: Record<string, VerticalKey> = { ahp: "poultry", agri: "agri", aqua: "aqua" };
// unique values, A–Z, for the filter dropdowns
const uniq = (xs: string[]) => [...new Set(xs)].sort((a, b) => a.localeCompare(b));

// pageSize: show this many products at first, and this many more on each "View more" click (no limit if omitted)
export default function ProductBrowser({ pageSize }: { pageSize?: number }) {
  const [vertical, setVertical] = useState<V>("all");
  const [species, setSpecies] = useState("");
  const [category, setCategory] = useState("");
  const [application, setApplication] = useState("");
  const [form, setForm] = useState("");
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(pageSize ?? Infinity);
  // any filter change starts again from the first page
  useEffect(() => setShown(pageSize ?? Infinity), [vertical, species, category, application, form, query]);

  function pickVertical(key: V) {
    setVertical(key);
    setSpecies("");
    setCategory("");
    setApplication("");
  }

  // ?vertical=poultry from other pages (also the old ?filter=ahp), and in-page buttons with data-browse-vertical
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const key = params.get("vertical") || LEGACY[params.get("filter") || ""];
    if (VERTICALS.some((v) => v.id === key)) pickVertical(key as VerticalKey);
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.("[data-browse-vertical]");
      const k = el?.getAttribute("data-browse-vertical");
      if (k && VERTICALS.some((v) => v.id === k)) pickVertical(k as VerticalKey);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const pool = vertical === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.vertical === vertical || p.alsoIn?.includes(vertical));
  const options = useMemo(
    () => ({
      species: uniq(pool.flatMap(productSpecies)),
      category: uniq(pool.map((p) => p.category)),
      application: uniq(pool.flatMap(productApplications)),
    }),
    [vertical],
  );

  const q = query.trim().toLowerCase();
  const list = pool.filter((p) => {
    if (species && !productSpecies(p).includes(species)) return false;
    if (category && p.category !== category) return false;
    if (application && !productApplications(p).includes(application)) return false;
    if (form && p.form !== form) return false;
    if (!q) return true;
    return [p.name, p.category, verticalOf(p).name, ...productApplications(p)].join(" ").toLowerCase().includes(q);
  });

  const active = species || category || application || form || q;
  const reset = () => {
    setSpecies("");
    setCategory("");
    setApplication("");
    setForm("");
    setQuery("");
  };

  const select = (label: string, value: string, set: (v: string) => void, opts: string[], all: string) => (
    <label className="pf-sel">
      <span>{label}</span>
      <select value={value} onChange={(e) => set(e.target.value)}>
        <option value="">{all}</option>
        {opts.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );

  return (
    <>
      <div className="prod-bar">
        <div className="filters" role="tablist" aria-label="Business vertical">
          <button className={`filter${vertical === "all" ? " on" : ""}`} role="tab" aria-selected={vertical === "all"} onClick={() => pickVertical("all")}>
            All
          </button>
          {VERTICALS.map((v) => (
            <button key={v.id} className={`filter${v.id === vertical ? " on" : ""}`} role="tab" aria-selected={v.id === vertical} onClick={() => pickVertical(v.id)}>
              {v.short}
            </button>
          ))}
        </div>
        <div className="prod-tools">
          <label className="prod-search">
            <svg><use href="#i-search" /></svg>
            <span className="sr">Search by product name</span>
            <input type="search" placeholder="Search product name" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
        </div>
      </div>

      <div className="pf-bar">
        {select("Species or crop", species, setSpecies, options.species, "All species and crops")}
        {select("Product category", category, setCategory, options.category, "All categories")}
        {select("Application", application, setApplication, options.application, "All applications")}
        {select("Formulation", form, setForm, ["Powder", "Liquid", "Gel"], "All formulations")}
        {active && (
          <button className="pf-reset link" onClick={reset}>
            Clear filters
          </button>
        )}
      </div>

      {list.length ? (
        <div className="p-grid anim-grid" key={[vertical, species, category, application, form, q].join("|")}>
          {list.slice(0, shown).map((p, i) => (
            <Card key={p.id} p={p} i={i % (pageSize ?? list.length)} />
          ))}
        </div>
      ) : (
        <div className="empty">
          No products match these filters. <button className="link" onClick={reset}>Clear filters</button> or{" "}
          <a className="link" href={url("/contact/?type=Technical%20support#enquiry")}>ask our technical team</a>.
        </div>
      )}
      {list.length > shown && (
        <div className="prod-more">
          <button className="btn btn-solid" onClick={() => setShown((n) => n + (pageSize ?? list.length))}>
            View more products
          </button>
        </div>
      )}
      <p className="prod-count" aria-live="polite">
        {list.length > shown && <>Showing <b>{String(shown).padStart(2, "0")}</b> of </>}
        <b>{String(list.length).padStart(2, "0")}</b> / {String(PRODUCTS.length).padStart(2, "0")} products
      </p>
    </>
  );
}

function Card({ p, i }: { p: Product; i: number }) {
  const v = verticalOf(p);
  return (
    <article className={`p-card${p.status === "upcoming" ? " is-soon" : ""}`} style={{ "--i": i } as CSSProperties}>
      <div className="p-img">
        {p.status === "upcoming" && <span className="tag-soon p-soon">Launching soon</span>}
        <img src={url(productImage(p))} alt={p.img ? p.name : ""} loading="lazy" />
      </div>
      <div className="p-body">
        <span className="p-biz">
          {v.name}
          {p.form ? ` · ${p.form}` : ""}
        </span>
        <h3>
          <a href={url(`/products/${p.id}/`)} className="p-link">
            {p.name}
          </a>
        </h3>
        <p>{p.category}</p>
        <div className="p-foot">
          <a href={contactHref({ product: p.name, area: v.name, type: "Product enquiry" })} className="link">
            {p.status === "upcoming" ? "Register interest" : "Enquire now"}
          </a>
          <span className="p-go" aria-hidden="true">
            <svg className="chev"><use href="#i-chev" /></svg>
          </span>
        </div>
      </div>
    </article>
  );
}

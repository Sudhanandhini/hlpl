import { useEffect, useState } from "react";
import { BUSINESSES, PRODUCTS, bizLabel, type BizKey } from "../data/catalog";
import { SERICARE_URL, contactHref } from "../data/site";
import { url } from "../lib/url";

const FILTERS: [BizKey | "all", string][] = [
  ["all", "All"],
  ["agri", "Agri & Horti"],
  ["ahp", "Animal Health"],
  ["aqua", "Aquaculture"],
];

export default function ProductBrowser() {
  const [filter, setFilter] = useState<BizKey | "all">("all");
  const [query, setQuery] = useState("");

  // ?filter=agri from links on other pages
  useEffect(() => {
    const key = new URLSearchParams(location.search).get("filter");
    if (FILTERS.some(([k]) => k === key)) setFilter(key as BizKey);
  }, []);

  const q = query.trim().toLowerCase();
  const list = PRODUCTS.filter((p) => {
    if (filter !== "all" && p.biz !== filter) return false;
    if (!q) return true;
    return [p.name, p.category, p.segment || "", BUSINESSES[p.biz]].join(" ").toLowerCase().includes(q);
  });

  return (
    <>
      <div className="prod-bar">
        <div className="filters" role="tablist">
          {FILTERS.map(([key, label]) => (
            <button key={key} className={`filter${key === filter ? " on" : ""}`} role="tab" aria-selected={key === filter} onClick={() => setFilter(key)}>
              {label}
            </button>
          ))}
          <a className="filter" href={SERICARE_URL} target="_blank" rel="noopener">
            Sericulture ↗
          </a>
        </div>
        <div className="prod-tools">
          <label className="prod-search">
            <svg><use href="#i-search" /></svg>
            <span className="sr">Search products</span>
            <input type="search" placeholder="Search products" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
        </div>
      </div>

      {list.length ? (
        <div className="p-grid">
          {list.map((p, i) => (
            <article className="p-card" key={p.id}>
              <div className="p-img">
                <span className="p-num">{String(i + 1).padStart(2, "0")}</span>
                <img src={url(p.img)} alt={p.name} loading="lazy" />
              </div>
              <div className="p-body">
                <span className="p-biz">{bizLabel(p)}</span>
                <h3>
                  <a href={url(`/products/${p.id}/`)} className="p-link">
                    {p.name}
                  </a>
                </h3>
                <p>{p.category}</p>
                <div className="p-foot">
                  <a href={contactHref({ product: p.name, area: bizLabel(p), type: "Product enquiry" })} className="link">
                    Enquire now
                  </a>
                  <span className="p-go" aria-hidden="true">
                    <svg className="chev"><use href="#i-chev" /></svg>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty">
          No products match "{query}". Try another word or <a className="link" href={url("/contact/#enquiry")}>ask our team</a>.
        </div>
      )}
      <p className="prod-count" aria-live="polite">
        <b>{String(list.length).padStart(2, "0")}</b> / {String(PRODUCTS.length).padStart(2, "0")} products
      </p>
    </>
  );
}

import { useEffect, useState, type CSSProperties } from "react";
import { ARTICLES, RESOURCE_FORMATS, VERTICALS, findProduct, findVertical, type Article, type VerticalKey } from "../data/catalog";
import { contactHref } from "../data/site";
import { url } from "../lib/url";

// Knowledge library: filter by business vertical and resource format.
const fmtDate = (iso?: string) => (iso ? new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "");

function requestLabel(f: string) {
  if (/video|webinar/i.test(f)) return "Request video";
  if (/brochure/i.test(f)) return "Request brochure";
  if (/data sheet/i.test(f)) return "Request data sheet";
  if (/FAQ/.test(f)) return "Ask about this";
  return "Request this resource";
}

function shortFormat(f: string) {
  return f.replace(/ \(.*\)$/, "");
}

// short badge label for each format, so the badge on the image stays on one line
const BADGE: Record<string, string> = {
  "Technical articles": "Article",
  "Scientific research publications": "Research",
  "Product brochures": "Brochure",
  "Technical data sheets": "Data sheet",
  "Educational infographics": "Infographic",
  "Training and educational videos": "Video",
  "Frequently asked questions (FAQs)": "FAQ",
  "Field observations and validated case studies": "Case study",
  "Webinars and expert presentations": "Webinar",
  "Industry news and developments": "News",
  "Government schemes and official notifications": "Govt. scheme",
  "Downloadable technical guides": "Guide",
};

export default function KnowledgeGrid() {
  const [vertical, setVertical] = useState<VerticalKey | "all">("all");
  const [format, setFormat] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const v = params.get("vertical");
    const f = params.get("format");
    if (VERTICALS.some((x) => x.id === v)) setVertical(v as VerticalKey);
    if (f && (RESOURCE_FORMATS as readonly string[]).includes(f)) setFormat(f);
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element;
      const k = target.closest?.("[data-library-vertical]")?.getAttribute("data-library-vertical");
      if (k && VERTICALS.some((x) => x.id === k)) {
        setVertical(k as VerticalKey);
        setFormat("");
      }
      const fmt = target.closest?.("[data-library-format]")?.getAttribute("data-library-format");
      if (fmt) {
        setVertical("all");
        setFormat(fmt);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const list = ARTICLES.filter((a) => (vertical === "all" || a.vertical === vertical) && (!format || a.format === format));

  return (
    <>
      <div className="prod-bar">
        <div className="filters k-filters" role="tablist" aria-label="Business vertical">
          <button className={`filter${vertical === "all" ? " on" : ""}`} role="tab" aria-selected={vertical === "all"} onClick={() => setVertical("all")}>
            All verticals
          </button>
          {VERTICALS.map((v) => (
            <button key={v.id} className={`filter${v.id === vertical ? " on" : ""}`} role="tab" aria-selected={v.id === vertical} onClick={() => setVertical(v.id)}>
              {v.short}
              <em>{ARTICLES.filter((a) => a.vertical === v.id).length}</em>
            </button>
          ))}
        </div>
        <label className="pf-sel">
          <span className="sr">Resource format</span>
          <select value={format} onChange={(e) => setFormat(e.target.value)}>
            <option value="">All formats</option>
            {RESOURCE_FORMATS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </label>
      </div>

      {list.length ? (
        <div className="k-grid anim-grid" key={vertical + "|" + format}>
          {list.map((a, i) => (
            <Card key={a.title} a={a} i={i} />
          ))}
        </div>
      ) : (
        <div className="empty">
          New {format ? shortFormat(format).toLowerCase() : "resources"} for this vertical are being prepared and reviewed by our technical team.{" "}
          <a className="link" href="#ask">Ask our experts</a> in the meantime.
        </div>
      )}
    </>
  );
}

function Card({ a, i }: { a: Article; i: number }) {
  const v = findVertical(a.vertical)!;
  const kind = BADGE[a.format] || shortFormat(a.format);
  const isVideo = /video|webinar/i.test(a.format);
  const related = (a.products || []).map(findProduct).filter((p): p is NonNullable<typeof p> => !!p);
  const href = a.href ? url(a.href) : contactHref({ product: a.title, area: v.name, type: "Technical support" });
  const action = a.href ? (/pdf$/i.test(a.href) ? "Download" : "Read article") : requestLabel(a.format);
  return (
    <article className="kc" data-type={kind} style={{ "--i": i } as CSSProperties}>
      <a href={href} className="kc-media" tabIndex={-1} aria-hidden="true">
        <img src={url(`/images/${a.img || v.knowledge.image.img}.webp`)} alt="" loading="lazy" />
        <span className="kc-type" title={a.format}>
          {kind}
        </span>
        <span className="kc-vert">{v.name}</span>
        {isVideo && (
          <span className="kc-play">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5l11 7-11 7z" />
            </svg>
          </span>
        )}
      </a>

      <div className="kc-body">
        {a.published && (
          <p className="kc-date">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M3 10h18M8 3v4M16 3v4" />
            </svg>
            <time dateTime={a.published}>{fmtDate(a.published)}</time>
            {a.updated && <span>· Updated {fmtDate(a.updated)}</span>}
          </p>
        )}
        <h3 title={a.title}>
          <a href={href}>{a.title}</a>
        </h3>
        <p className="kc-text" title={a.text}>
          {a.text}
        </p>


        {related.length > 0 && (
          <div className="kc-rel">
            <span className="kc-rel-h">Related products</span>
            <ul>
              {related.map((p) => (
                <li key={p.id}>
                  <a href={url(`/products/${p.id}/`)}>{p.name}</a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <a href={href} className="kc-go">
        <span>{action}</span>
        <span className="kc-arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
        <span className="sr"> : {a.title}</span>
      </a>
    </article>
  );
}

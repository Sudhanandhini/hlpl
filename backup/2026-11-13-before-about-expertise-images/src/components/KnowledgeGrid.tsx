import { useState, type CSSProperties } from "react";
import { ARTICLES, TOPIC_IMAGES, type Article } from "../data/catalog";
import { contactHref } from "../data/site";
import { url } from "../lib/url";

const TYPES = ["All", ...new Set(ARTICLES.map((a) => a.type))];

function linkText(article: Article) {
  if (article.type === "Video") return "Request video";
  if (article.type === "Brochure") return "Request brochure";
  return "Request article";
}

export default function KnowledgeGrid() {
  const [type, setType] = useState("All");
  const list = ARTICLES.filter((a) => type === "All" || a.type === type);

  return (
    <>
      <div className="prod-bar">
        <div className="filters k-filters">
          {TYPES.map((t) => {
            const count = t === "All" ? ARTICLES.length : ARTICLES.filter((a) => a.type === t).length;
            return (
              <button key={t} className={`filter${t === type ? " on" : ""}`} aria-pressed={t === type} onClick={() => setType(t)}>
                {t === "All" ? "All content" : t + "s"}
                <em>{count}</em>
              </button>
            );
          })}
        </div>
      </div>
      <div className="k-grid">
        {list.map((article, i) => (
          <article className="k-card" data-type={article.type} style={{ "--i": i } as CSSProperties} key={article.title}>
            <div className="k-media">
              <img src={url(`/images/${article.img || TOPIC_IMAGES[article.topic] || "hero_group"}.webp`)} alt="" loading="lazy" />
              <span className="k-type">{article.type}</span>
              {article.type === "Video" && (
                <span className="k-play" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 4l13 8-13 8z" />
                  </svg>
                </span>
              )}
            </div>
            <div className="k-body">
              <div className="k-meta">{article.topic}</div>
              <h3>{article.title}</h3>
              <p>{article.text}</p>
              <div className="k-foot">
                <a href={contactHref({ product: article.title, area: article.topic, type: "Technical support" })} className="link">
                  {linkText(article)}
                </a>
                <span className="p-go" aria-hidden="true">
                  <svg className="chev"><use href="#i-chev" /></svg>
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

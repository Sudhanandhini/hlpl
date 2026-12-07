import { useEffect, useState } from "react";
import { AREAS, BUSINESSES, findProduct } from "../data/catalog";
import { SERICARE_URL, contactHref } from "../data/site";
import { url } from "../lib/url";

type Props = { initialArea?: string };

export default function SolutionFinder({ initialArea = "agri" }: Props) {
  const [areaId, setAreaId] = useState(initialArea);
  const [needIndex, setNeedIndex] = useState(0);
  const [bg, setBg] = useState(AREAS.find((a) => a.id === initialArea)?.bg || "hero_agri");
  const [bgOn, setBgOn] = useState(true);
  const [swapKey, setSwapKey] = useState(0);

  const area = AREAS.find((a) => a.id === areaId) || AREAS[1];

  // deep links from search and other pages: ?area=poultry&need=2
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const fromUrl = AREAS.find((a) => a.id === params.get("area"));
    if (fromUrl) select(fromUrl.id, Number(params.get("need")) || 0);
  }, []);

  // cross-fade the background photo
  useEffect(() => {
    if (area.bg === bg) return;
    setBgOn(false);
    const timer = setTimeout(() => setBg(area.bg), 250);
    return () => clearTimeout(timer);
  }, [area.bg]);

  function select(id: string, need = 0) {
    setAreaId(id);
    setNeedIndex(need);
    setSwapKey((k) => k + 1);
  }

  const need = area.needs[needIndex] || area.needs[0];
  const product = need && findProduct(need.product);

  return (
    <div className="finder">
      <div className="finder-col">
        <img className={`finder-bg${bgOn ? " on" : ""}`} src={url(`/images/${bg}.webp`)} alt="" loading="lazy" onLoad={() => setBgOn(true)} />
        <p className="step-title">
          <b>Step 01</b>Your area
        </p>
        <div className="list" role="tablist">
          {AREAS.map((a, i) => (
            <button key={a.id} className={`opt${a.id === area.id ? " on" : ""}`} role="tab" aria-selected={a.id === area.id} onClick={() => select(a.id)}>
              <span className="n">0{i + 1}</span>
              <span>{a.name}</span>
              <svg className="chev"><use href="#i-chev" /></svg>
            </button>
          ))}
        </div>
      </div>

      <div className="finder-main">
        {area.biz === "seri" ? (
          <>
            <p className="step-title">
              <b>Step 02</b>Visit SERICARE
            </p>
            <div className="result swap" key={swapKey} aria-live="polite">
              <div className="result-img">
                <img src={url("/images/p_mulberry.webp")} alt="" />
              </div>
              <div>
                <span className="res-tag">Dedicated website</span>
                <div className="path">
                  <span>Sericulture</span>
                  <span>SERICARE</span>
                </div>
                <h3>Sericulture solutions live on SERICARE.</h3>
                <p>
                  Mulberry nutrition, rearing room and bed disinfectants, uzi fly management and silkworm growth support are
                  covered on our dedicated SERICARE website.
                </p>
                <div className="acts">
                  <a href={SERICARE_URL} className="btn btn-solid" target="_blank" rel="noopener">
                    Visit SERICARE
                  </a>
                  <a href={contactHref({ product: "SERICARE", area: "Sericulture", type: "Product enquiry" })} className="btn btn-ghost">
                    Make an enquiry
                  </a>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <p className="step-title">
              <b>Step 02</b>What do you need to solve?
            </p>
            <div className="needs">
              {area.needs.map((n, i) => (
                <button
                  key={n.problem}
                  className={`need${i === needIndex ? " on" : ""}`}
                  aria-pressed={i === needIndex}
                  onClick={() => {
                    setNeedIndex(i);
                    setSwapKey((k) => k + 1);
                  }}
                >
                  {n.problem}
                </button>
              ))}
            </div>
            {product && (
              <div className="result swap" key={swapKey} aria-live="polite">
                <div className="result-img">
                  <img src={url(product.img)} alt={product.name} />
                </div>
                <div>
                  <span className="res-tag">Recommended solution</span>
                  <div className="path">
                    <span>{BUSINESSES[area.biz as keyof typeof BUSINESSES]}</span>
                    {area.biz === "ahp" && <span>{area.name}</span>}
                    <span>{need.problem}</span>
                  </div>
                  <h3>{need.solution}</h3>
                  <p>
                    Recommended product: <a href={url(`/products/${product.id}/`)}><strong>{product.name}</strong></a> (
                    {product.category.toLowerCase()}). See the product details, or ask our technical team.
                  </p>
                  <div className="acts">
                    <a href={contactHref({ product: product.name, area: area.name, type: "Product enquiry" })} className="btn btn-solid">
                      Enquire about {product.name}
                    </a>
                    <a href={contactHref({ product: product.name, area: area.name, type: "Technical support" })} className="btn btn-ghost">
                      Get technical support
                    </a>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

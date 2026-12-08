import { useEffect, useState, type CSSProperties } from "react";
import { VERTICALS, productImage, productsFor, verticalPage, type VerticalKey } from "../data/catalog";
import { SERICARE_URL } from "../data/site";
import { url } from "../lib/url";
import FinderSelect from "./FinderSelect";

// Five-step solution finder:
// 01 business vertical -> 02 species or crop -> 03 challenge -> 04 products and resources -> 05 connect.
// Products shown come only from the challenge -> product mapping in catalog.ts (approved applications).

const externalFor: Partial<Record<VerticalKey, { href: string; label: string }>> = {
  seri: { href: SERICARE_URL, label: "SERICARE sericulture solutions" },
};

export default function SolutionFinder() {
  const [vId, setVId] = useState<VerticalKey>("seri");
  const [species, setSpecies] = useState(VERTICALS[0].species[0]);
  const [cIdx, setCIdx] = useState(0);
  const [bg, setBg] = useState(VERTICALS[0].image.img);
  const [bgOn, setBgOn] = useState(true);
  const [swapKey, setSwapKey] = useState(0);

  const v = VERTICALS.find((x) => x.id === vId) || VERTICALS[0];
  const challenge = v.solution.challenges[cIdx] || v.solution.challenges[0];
  const products = productsFor(challenge);
  const ext = externalFor[v.id];

  function selectVertical(id: string, challengeIndex = 0) {
    const next = VERTICALS.find((x) => x.id === id);
    if (!next) return;
    setVId(next.id);
    setSpecies(next.species[0]);
    setCIdx(Math.min(challengeIndex, next.solution.challenges.length - 1));
    setSwapKey((k) => k + 1);
  }

  // deep links (?vertical=poultry&challenge=2) and in-page buttons with data-finder-vertical
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const fromUrl = params.get("vertical") || params.get("area");
    if (fromUrl) selectVertical(fromUrl === "large-animals" ? "large" : fromUrl, Number(params.get("challenge")) || 0);
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.("[data-finder-vertical]");
      if (el) selectVertical(el.getAttribute("data-finder-vertical") || "");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // cross-fade the background photo
  useEffect(() => {
    if (v.image.img === bg) return;
    setBgOn(false);
    const timer = setTimeout(() => setBg(v.image.img), 250);
    return () => clearTimeout(timer);
  }, [v.image.img]);


  return (
    <div className="finder finder5">
      <div className="finder-col">
        <img className={`finder-bg${bgOn ? " on" : ""}`} src={url(`/images/${bg}.webp`)} alt="" loading="lazy" onLoad={() => setBgOn(true)} />
        <p className="step-title">
          <b>Step 01</b>Select business vertical
        </p>
        {/* phones: dropdown instead of the list */}
        <div className="f-select f-select-dark">
          <FinderSelect
            dark
            label="Business vertical"
            value={v.id}
            onChange={(id) => selectVertical(id)}
            options={VERTICALS.map((x) => ({ value: x.id, label: `${x.num}. ${x.name}` }))}
          />
        </div>
        <div className="list" role="tablist" aria-label="Business vertical">
          {VERTICALS.map((x) => (
            <button key={x.id} className={`opt${x.id === v.id ? " on" : ""}`} role="tab" aria-selected={x.id === v.id} onClick={() => selectVertical(x.id)}>
              <span className="n">{x.num}</span>
              <span>{x.name}</span>
              <svg className="chev"><use href="#i-chev" /></svg>
            </button>
          ))}
        </div>
      </div>

      <div className="finder-main">
        <p className="step-title">
          <b>Step 02</b>Select {v.speciesLabel.toLowerCase()}
        </p>
        <div className="f-select">
          <FinderSelect label={v.speciesLabel} value={species} onChange={setSpecies} options={v.species.map((s) => ({ value: s, label: s }))} />
        </div>
        <div className="needs anim-chips" role="group" aria-label={v.speciesLabel} key={"s" + v.id}>
          {v.species.map((s) => (
            <button key={s} style={{ "--i": v.species.indexOf(s) } as CSSProperties} className={`need${s === species ? " on" : ""}`} aria-pressed={s === species} onClick={() => setSpecies(s)}>
              {s}
            </button>
          ))}
        </div>

        <p className="step-title">
          <b>Step 03</b>Select challenge or requirement
        </p>
        <div className="f-select">
          <FinderSelect
            label="Challenge or requirement"
            value={String(cIdx)}
            onChange={(i) => {
              setCIdx(Number(i));
              setSwapKey((k) => k + 1);
            }}
            options={v.solution.challenges.map((c, i) => ({ value: String(i), label: c.name }))}
          />
        </div>
        <div className="needs anim-chips" role="group" aria-label="Challenge or requirement" key={"c" + v.id}>
          {v.solution.challenges.map((c, i) => (
            <button
              key={c.name}
              style={{ "--i": i } as CSSProperties}
              className={`need${i === cIdx ? " on" : ""}`}
              aria-pressed={i === cIdx}
              onClick={() => {
                setCIdx(i);
                setSwapKey((k) => k + 1);
              }}
            >
              {c.name}
            </button>
          ))}
        </div>

        <p className="step-title">
          <b>Step 04</b>Relevant HLPL products and technical resources
        </p>
        <div className="result f-result swap" key={swapKey} aria-live="polite">
          <div>
            <div className="path">
              <span>{v.name}</span>
              <span>{species}</span>
              <span>{challenge.name}</span>
            </div>
            {products.length > 0 ? (
              <ul className="f-products">
                {products.map((p, i) => (
                  <li key={p.id} style={{ "--i": i } as CSSProperties}>
                    <a href={url(`/products/${p.id}/`)}>
                      <img src={url(productImage(p))} alt="" loading="lazy" />
                      <span>
                        <strong>{p.name}</strong>
                        <small>
                          {p.category}
                          {p.form ? ` · ${p.form}` : ""}
                        </small>
                        {p.status === "upcoming" && <em className="tag-soon">Launching soon</em>}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="f-none">
                Our technical team will recommend a suitable programme for this requirement, based on your {v.speciesLabel.toLowerCase()} and
                farm conditions.
              </p>
            )}
            <ul className="f-resources">
              {ext && (
                <li>
                  <a href={ext.href} target="_blank" rel="noopener" className="link">
                    Visit {ext.label} ↗
                  </a>
                </li>
              )}
              <li>
                <a href={url(`/knowledge-centre/?vertical=${v.id}#k-${v.id}`)} className="link">
                  {v.name} knowledge topics
                </a>
              </li>
              <li>
                <a href={url(verticalPage(v.id))} className="link">
                  All {v.name.toLowerCase()} products
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="step-title f-step5">
          <b>Step 05</b>Connect with our technical team
        </p>
        <div className="acts">
          {/* opens the "Ask Our Experts" popup with this vertical pre-selected */}
          <a href={url("/knowledge-centre/#ask")} data-ask-experts={v.id} className="btn btn-solid">
            Speak to our experts
          </a>
        </div>
      </div>
    </div>
  );
}

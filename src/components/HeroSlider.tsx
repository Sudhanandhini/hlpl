import { useEffect, useRef, useState } from "react";
import { SERICARE_URL, contactHref } from "../data/site";
import { url } from "../lib/url";

const SLIDE_DURATION = 6500;

type Link = { label: string; href: string; external?: boolean };
type Slide = {
  label: string;
  kicker: string;
  title: string;
  sub?: string;
  text: string;
  img: string;
  alt: string;
  ranges?: Link[];
  primary: Link;
  secondary: Link;
};

const SLIDES: Slide[] = [
  {
    label: "Welcome",
    kicker: "01 / Since 1984 · Bengaluru",
    title: "Four Decades of Trust. A Future of Possibilities.",
    sub: "Rooted in Experience. Driven by Innovation.",
    text: "Delivering quality-focused solutions across sericulture, agriculture and horticulture, animal welfare, animal health, and aquaculture since 1984.",
    img: "/images/hero_group.webp",
    alt: "Sunrise over farmland in rural India",
    primary: { label: "Who we are", href: "#about" },
    secondary: { label: "Explore our expertise", href: "/expertise/" },
  },
  {
    label: "Sericulture",
    kicker: "02 / SERICARE – Sericulture",
    title: "Healthy silkworm rearing. Better cocoon production.",
    text: "SERICARE represents HLPL’s dedicated sericulture business, serving silkworm rearers and the wider silk production ecosystem.",
    img: "/images/hero_seri.webp",
    alt: "Silkworms feeding on fresh mulberry leaves",
    ranges: [
      { label: "Rearing support", href: SERICARE_URL, external: true },
      { label: "Mulberry nutrition", href: SERICARE_URL, external: true },
      { label: "Uzi fly management", href: SERICARE_URL, external: true },
    ],
    primary: { label: "Explore SERICARE", href: SERICARE_URL, external: true },
    secondary: { label: "Make an enquiry", href: contactHref({ product: "SERICARE", area: "Sericulture", type: "Product enquiry" }) },
  },
  {
    label: "Agriculture & Horticulture",
    kicker: "03 / Agriculture & Horticulture",
    title: "Nurturing crops. Supporting farmers.",
    text: "Crop nutrition and practical solutions for field crops, vegetables, fruits, orchards and plantation crops.",
    img: "/images/hero_agri.webp",
    alt: "Green farmland at sunrise below the hills",
    ranges: [
      { label: "Micronutrients", href: "/products/vegboost/" },
      { label: "Liquid fertilisers", href: "/products/vegboost-npk/" },
      { label: "Biostimulants", href: "/products/hume/" },
    ],
    primary: { label: "Explore Agriculture & Horticulture", href: "/expertise/agriculture-horticulture/" },
    secondary: { label: "Make an enquiry", href: contactHref({ product: "Crop nutrition", area: "Agriculture & Horticulture", type: "Product enquiry" }) },
  },
  {
    label: "Animal Welfare",
    kicker: "04 / AWD – Animal Welfare Division",
    title: "Promoting animal well-being through responsible solutions.",
    text: "Practical, responsible and welfare-oriented approaches that encourage better care and appropriate management practices.",
    img: "/images/cattle.webp",
    alt: "A cow nuzzling her calf in an open pasture",
    ranges: [
      { label: "Animal well-being", href: "/expertise/animal-welfare/" },
      { label: "Responsible care", href: "/expertise/animal-welfare/" },
      { label: "Knowledge & awareness", href: "/expertise/animal-welfare/" },
    ],
    primary: { label: "Explore Animal Welfare", href: "/expertise/animal-welfare/" },
    secondary: { label: "Make an enquiry", href: contactHref({ product: "Animal Welfare Division", area: "Animal Welfare", type: "Product enquiry" }) },
  },
  {
    label: "Animal Health",
    kicker: "05 / AHP – Animal Health Products",
    title: "Better Nutrition. Better Health. Better Performance.",
    text: "Specialised nutritional and health-support products for the Poultry and Large Animals sectors.",
    img: "/images/hero_poultry.webp",
    alt: "Healthy broiler chickens on a commercial poultry farm",
    ranges: [
      { label: "Poultry", href: "/solutions/?area=poultry" },
      { label: "Large Animals", href: "/solutions/?area=large" },
      { label: "Gut health", href: "/products/super-g/" },
    ],
    primary: { label: "Explore Animal Health Products", href: "/expertise/animal-health/" },
    secondary: { label: "Make an enquiry", href: contactHref({ product: "Animal health products", area: "AHP, Poultry", type: "Product enquiry" }) },
  },
  {
    label: "Aquaculture",
    kicker: "06 / Aquaculture",
    title: "Supporting aquatic health and productive farming.",
    text: "Nutritional and management solutions for fish and shrimp farming, with application guidance.",
    img: "/images/hero_aqua.webp",
    alt: "Aerial view of aerated aquaculture ponds",
    ranges: [
      { label: "Fish nutrition", href: "/expertise/aquaculture/" },
      { label: "Shrimp nutrition", href: "/expertise/aquaculture/" },
      { label: "Mineral supplementation", href: "/products/serimin-aqua/" },
    ],
    primary: { label: "Explore Aquaculture", href: "/expertise/aquaculture/" },
    secondary: { label: "Make an enquiry", href: contactHref({ product: "Aquaculture products", area: "Aquaculture", type: "Product enquiry" }) },
  },
];

const ext = (l: Link) => (l.external ? { target: "_blank", rel: "noopener" } : {});

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const state = useRef({ current: 0, start: 0, paused: false, reduce: false });

  const goTo = (index: number) => {
    const s = state.current;
    const bar = bars.current[s.current];
    if (bar) bar.style.width = "0";
    s.current = (index + SLIDES.length) % SLIDES.length;
    s.start = performance.now();
    if (s.reduce) {
      const next = bars.current[s.current];
      if (next) next.style.width = "100%";
    }
    setCurrent(s.current);
  };

  useEffect(() => {
    const s = state.current;
    s.reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    s.start = performance.now();
    if (s.reduce && bars.current[0]) bars.current[0].style.width = "100%";

    let frame = 0;
    const loop = (now: number) => {
      const bar = bars.current[s.current];
      if (!s.paused && !s.reduce) {
        const progress = Math.min((now - s.start) / SLIDE_DURATION, 1);
        if (bar) bar.style.width = progress * 100 + "%";
        if (progress >= 1) goTo(s.current + 1);
      } else {
        // while paused, push the start time forward so the bar resumes where it stopped
        const done = (parseFloat(bar?.style.width || "0") || 0) / 100;
        s.start = now - done * SLIDE_DURATION;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const onVisibility = () => (s.paused = document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const pause = (paused: boolean) => () => (state.current.paused = paused);
  const touchX = useRef(0);

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="HLPL areas of expertise"
      onMouseEnter={pause(true)}
      onMouseLeave={pause(false)}
      onFocus={pause(true)}
      onBlur={pause(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) goTo(current + (dx < 0 ? 1 : -1));
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") goTo(current + 1);
        if (e.key === "ArrowLeft") goTo(current - 1);
      }}
    >
      {SLIDES.map((slide, i) => (
        <div
          key={slide.label}
          className={`slide${i === current ? " on" : ""}`}
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${SLIDES.length}: ${slide.label}`}
          aria-hidden={i !== current}
          inert={i !== current}
        >
          <div className="slide-bg">
            <img
              src={url(slide.img)}
              alt={slide.alt}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              decoding="async"
            />
          </div>
          <div className="wrap slide-in">
            <div className="slide-txt">
              <span className="slide-kicker">{slide.kicker}</span>
              <h2>{slide.title}</h2>
              {slide.sub && <p className="slide-sub">{slide.sub}</p>}
              <p>{slide.text}</p>
              {slide.ranges && (
                <div className="ranges">
                  {slide.ranges.map((r) => (
                    <a key={r.label} href={url(r.href)} {...ext(r)}>
                      {r.label}
                    </a>
                  ))}
                </div>
              )}
              <div className="slide-act">
                <a href={url(slide.primary.href)} className="btn btn-light" {...ext(slide.primary)}>
                  {slide.primary.label}
                </a>
                <a href={url(slide.secondary.href)} className="btn btn-solid">
                  {slide.secondary.label}
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="hero-nav">
        <div className="wrap">
          <div className="tabs" role="tablist">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.label}
                className={`tab${i === current ? " on" : ""}`}
                role="tab"
                aria-selected={i === current}
                aria-label={`Slide ${i + 1}: ${slide.label}`}
                onClick={() => goTo(i)}
              >
                <i ref={(el) => void (bars.current[i] = el)}></i>
                <b>0{i + 1}</b>
                <span>{slide.label}</span>
              </button>
            ))}
          </div>
          <div className="arrows">
            <button className="arrow" aria-label="Previous slide" onClick={() => goTo(current - 1)}>
              <svg><use href="#i-left" /></svg>
            </button>
            <button className="arrow" aria-label="Next slide" onClick={() => goTo(current + 1)}>
              <svg><use href="#i-chev" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

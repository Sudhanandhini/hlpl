// Shared by ProductStack and ExpertiseStack: full-height cards that pin under the header and stack on scroll.
// 1) reveal each card's content when it scrolls in
// 2) while the next card slides over, ease the current one back (--p: 0 -> 1)
// 3) a card taller than the screen pins by its bottom edge so none of it is hidden
const cards = [...document.querySelectorAll<HTMLElement>("[data-pv]")];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const stacked = matchMedia("(min-width: 901px)");

const seen = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      seen.unobserve(e.target);
    }),
  { threshold: 0.25 },
);
cards.forEach((c) => (reduce ? c.classList.add("in") : seen.observe(c)));

const header = () => (document.querySelector(".hdr") as HTMLElement | null)?.offsetHeight ?? 76;

function layout() {
  cards.forEach((c, n) => {
    if (!stacked.matches) return c.style.removeProperty("top");
    const want = header() + 16 + n * 14; // each card peeks 14px below the previous one
    const fit = innerHeight - c.offsetHeight - 16;
    c.style.top = `${Math.min(want, fit)}px`;
  });
  update();
}

let ticking = false;
function update() {
  ticking = false;
  if (reduce || !stacked.matches) return cards.forEach((c) => c.style.setProperty("--p", "0"));
  cards.forEach((c, n) => {
    const next = cards[n + 1];
    if (!next) return c.style.setProperty("--p", "0");
    const a = c.getBoundingClientRect();
    const b = next.getBoundingClientRect();
    const p = Math.min(Math.max((a.bottom - b.top) / a.height, 0), 1);
    c.style.setProperty("--p", p.toFixed(3));
  });
}
const onScroll = () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(update);
  }
};

addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", layout);
stacked.addEventListener("change", layout);
addEventListener("load", layout);
layout();

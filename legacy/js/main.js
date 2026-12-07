// HLPL Group - main site script
(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const chevronIcon = '<svg class="chev"><use href="#i-chev"/></svg>';

  function escapeHtml(value) {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
    return String(value).replace(/[&<>"]/g, (ch) => entities[ch]);
  }

  const pad2 = (n) => String(n).padStart(2, "0");

  // ------------------------------------------------------------------
  // Content
  // TODO: replace with HLPL-approved content (or load from an API)
  // ------------------------------------------------------------------

  const BUSINESSES = {
    seri: "Sericulture",
    agri: "Agriculture & Horticulture",
    ahp: "Animal Health & Performance",
    aqua: "Aquaculture",
  };

  const PRODUCTS = [
    {
      id: "seriboost",
      biz: "seri",
      name: "SeriBoost Plus",
      category: "Nutrients for mulberry",
      img: "images/p_mulberry.webp",
    },
    {
      id: "room",
      biz: "seri",
      name: "Sanitech & Seri Kleen",
      category: "Rearing room and equipment disinfectants",
      img: "images/p_room.webp",
    },
    {
      id: "bed",
      biz: "seri",
      name: "Rearing bed disinfectants",
      category: "Rearing bed disinfection",
      img: "images/p_bed.webp",
    },
    {
      id: "uzinaash",
      biz: "seri",
      name: "Sericare Uzinaash",
      category: "Silkworm uzi fly management",
      img: "images/p_uzi.webp",
    },
    {
      id: "serimore",
      biz: "seri",
      name: "SeriMORE",
      category: "Silkworm growth and development",
      img: "images/p_growth.webp",
    },

    {
      id: "vegboost",
      biz: "agri",
      name: "VegBoost",
      category: "Multi micronutrient powder fertilizer",
      img: "images/p_multi.webp",
    },
    {
      id: "single",
      biz: "agri",
      name: "Single micronutrients",
      category: "Single micronutrient fertilizer",
      img: "images/p_single.webp",
    },
    {
      id: "liquid",
      biz: "agri",
      name: "VegBoost liquid range",
      category: "Liquid fertilizer",
      img: "images/p_liquid.webp",
    },
    { id: "hume", biz: "agri", name: "Hume", category: "Biostimulant", img: "images/p_bio.webp" },

    {
      id: "sanitech",
      biz: "ahp",
      segment: "AHP · Poultry",
      name: "SANITECH SUPER",
      category: "Biosecurity",
      img: "images/p_poultry.webp",
    },
    {
      id: "sanitech-act",
      biz: "ahp",
      segment: "AHP · Poultry",
      name: "SANITECH SUPER with Activator",
      category: "Biosecurity",
      img: "images/p_poultry.webp",
    },
    {
      id: "superg",
      biz: "ahp",
      segment: "AHP · Poultry",
      name: "SUPER G",
      category: "Gut / performance support",
      img: "images/p_poultry.webp",
    },
    {
      id: "vitaliv",
      biz: "ahp",
      segment: "AHP · Poultry & Large Animal",
      name: "VITALIV",
      category: "Liver support",
      img: "images/p_cattle.webp",
    },
    {
      id: "vitalacid-dry",
      biz: "ahp",
      segment: "AHP · Poultry",
      name: "VITALACID DRY",
      category: "Acidifier",
      img: "images/p_poultry.webp",
    },
    {
      id: "vitalacid-liq",
      biz: "ahp",
      segment: "AHP · Poultry",
      name: "VITALACID LIQUID",
      category: "Acidifier",
      img: "images/p_poultry.webp",
    },
    {
      id: "vitalytes",
      biz: "ahp",
      segment: "AHP · Poultry",
      name: "VITALYTES",
      category: "Nutritional support",
      img: "images/p_poultry.webp",
    },
    {
      id: "vetmin",
      biz: "ahp",
      segment: "AHP · Large Animal",
      name: "VETMIN POWDER-MY™",
      category: "Large animal support, dairy",
      img: "images/p_cattle.webp",
    },
    {
      id: "poultry",
      biz: "ahp",
      name: "Poultry range",
      category: "Poultry feeds and supplements",
      img: "images/p_poultry.webp",
    },
    {
      id: "cattle",
      biz: "ahp",
      name: "Cattle range",
      category: "Cattle feeds and supplements",
      img: "images/p_cattle.webp",
    },
    {
      id: "triquinol",
      biz: "ahp",
      name: "Triquinol 12.5%",
      category: "Animal healthcare",
      img: "images/p_triq.webp",
    },

    {
      id: "serimin",
      biz: "aqua",
      name: "Serimin Aqua",
      category: "Aqua feeds and supplements",
      img: "images/p_aqua.webp",
    },
  ];

  // Solution finder: each area lists farmer problems -> our solution -> product id
  const AREAS = [
    {
      id: "seri",
      name: "Sericulture",
      biz: "seri",
      bg: "hero_seri",
      needs: [
        {
          problem: "Mulberry leaf nutrition",
          solution: "Mulberry nutrition programme",
          product: "seriboost",
        },
        { problem: "Rearing room hygiene", solution: "Room and equipment disinfection", product: "room" },
        { problem: "Rearing bed disinfection", solution: "Bed disinfection during rearing", product: "bed" },
        { problem: "Uzi fly", solution: "Uzi fly management", product: "uzinaash" },
        { problem: "Silkworm growth", solution: "Silkworm growth support", product: "serimore" },
      ],
    },
    {
      id: "agri",
      name: "Agriculture & Horticulture",
      biz: "agri",
      bg: "hero_agri",
      needs: [
        {
          problem: "Micronutrient deficiency",
          solution: "Multi micronutrient correction",
          product: "vegboost",
        },
        {
          problem: "Specific nutrient deficiency",
          solution: "Single micronutrient correction",
          product: "single",
        },
        { problem: "Balanced crop feeding", solution: "Liquid nutrition programme", product: "liquid" },
        { problem: "Plant vigour", solution: "Biostimulant programme", product: "hume" },
      ],
    },
    {
      id: "poultry",
      name: "Poultry",
      biz: "ahp",
      bg: "hero_poultry",
      needs: [
        { problem: "Gut health", solution: "Gut and performance support", product: "superg" },
        { problem: "Biosecurity", solution: "Farm biosecurity", product: "sanitech" },
        { problem: "Liver support", solution: "Liver support", product: "vitaliv" },
        { problem: "Acidifier", solution: "Acidifier programme", product: "vitalacid-liq" },
        { problem: "Nutritional support", solution: "Poultry nutritional support", product: "vitalytes" },
        { problem: "Nutrition and performance", solution: "Poultry nutrition", product: "poultry" },
      ],
    },
    {
      id: "large",
      name: "Large Animal",
      biz: "ahp",
      bg: "campus",
      needs: [
        { problem: "Dairy support", solution: "Large animal and dairy support", product: "vetmin" },
        { problem: "Liver support", solution: "Liver support", product: "vitaliv" },
        { problem: "Nutrition and productivity", solution: "Cattle and dairy nutrition", product: "cattle" },
        { problem: "Animal health", solution: "Animal healthcare", product: "triquinol" },
      ],
    },
    {
      id: "aqua",
      name: "Aquaculture",
      biz: "aqua",
      bg: "hero_aqua",
      needs: [
        {
          problem: "Feed and mineral supplementation",
          solution: "Pond nutrition programme",
          product: "serimin",
        },
      ],
    },
  ];

  const ARTICLES = [
    {
      type: "Technical article",
      topic: "Sericulture",
      title: "Managing uzi fly during silkworm rearing",
      text: "When infestation happens and how to protect each stage of rearing.",
    },
    {
      type: "Technical article",
      topic: "Sericulture",
      title: "A disinfection schedule for rearing rooms",
      text: "What to clean, when, and how to prepare the room before each crop.",
      img: "k_rearing",
    },
    {
      type: "Brochure",
      topic: "Agriculture & Horticulture",
      title: "VegBoost crop nutrition range",
      text: "Composition, crops and pack sizes for the full range.",
    },
    {
      type: "Video",
      topic: "Poultry",
      title: "Biosecurity basics on a poultry farm",
      text: "Simple daily practices that keep disease out of the shed.",
    },
    {
      type: "FAQ",
      topic: "Large Animal",
      title: "Feeding supplements to dairy cattle",
      text: "Common questions on dosage, timing and storage.",
    },
    {
      type: "Field insight",
      topic: "Aquaculture",
      title: "Mineral balance in pond culture",
      text: "Notes from our field team on water and feed management.",
    },
  ];

  const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
  const findArea = (id) => AREAS.find((a) => a.id === id);

  // ------------------------------------------------------------------
  // Header + full-screen menu
  // ------------------------------------------------------------------

  const header = $("#hdr");
  const menu = $("#drawer");
  const menuButton = $("#burger");
  const menuLinks = $$(".menu-list a");

  function updateHeader() {
    header.classList.toggle("solid", scrollY > innerHeight * 0.7);
  }
  addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // highlight the menu link for the section currently on screen
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const hash = "#" + entry.target.id;
        menuLinks.forEach((link) => link.classList.toggle("on", link.getAttribute("href") === hash));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  $$("main section[id]").forEach((section) => sectionObserver.observe(section));

  // the menu grows out of the burger button, so keep its position in sync
  function updateMenuOrigin() {
    const box = $(".burger-box", menuButton).getBoundingClientRect();
    menu.style.setProperty("--mx", box.left + box.width / 2 + "px");
    menu.style.setProperty("--my", box.top + box.height / 2 + "px");
  }

  function setMenuOpen(open) {
    if (open === menu.classList.contains("open")) return;
    updateMenuOrigin();

    // keep keyboard focus inside the menu while it's open
    $$("body > *:not(#hdr):not(#drawer):not(script)").forEach((el) => (el.inert = open));
    menu.inert = !open;

    menu.classList.toggle("open", open);
    header.classList.toggle("menu-open", open);
    menu.setAttribute("aria-hidden", !open);
    menuButton.setAttribute("aria-expanded", open);
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";

    if (open) {
      setTimeout(() => menuLinks[0].focus({ preventScroll: true }), 350);
    }
  }

  menu.inert = true;
  updateMenuOrigin();
  addEventListener("resize", updateMenuOrigin, { passive: true });

  menuButton.addEventListener("click", () => setMenuOpen(!menu.classList.contains("open")));
  $$("a, [data-open-search]", menu).forEach((link) =>
    link.addEventListener("click", () => setMenuOpen(false)),
  );

  // ------------------------------------------------------------------
  // Hero slider
  // ------------------------------------------------------------------

  const SLIDE_DURATION = 6500;
  const hero = $(".hero");
  const slides = $$(".slide");
  const tabList = $("#tabs");

  let currentSlide = 0;
  let slideStart = 0;
  let sliderPaused = false;

  slides.forEach((slide, i) => {
    const tab = document.createElement("button");
    tab.className = i === 0 ? "tab on" : "tab";
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-label", `Slide ${i + 1}: ${slide.dataset.label}`);
    tab.innerHTML = `<i></i><b>0${i + 1}</b><span>${escapeHtml(slide.dataset.label)}</span>`;
    tab.addEventListener("click", () => goToSlide(i, true));
    tabList.appendChild(tab);
  });
  const tabs = $$(".tab", tabList);

  // the <i> inside each tab is the progress bar
  const progressBar = (i) => tabs[i].firstChild;

  function goToSlide(index, byUser) {
    slides[currentSlide].classList.remove("on");
    tabs[currentSlide].classList.remove("on");
    progressBar(currentSlide).style.width = "0";

    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add("on");
    tabs[currentSlide].classList.add("on");
    slideStart = performance.now();

    if (byUser && reduceMotion) progressBar(currentSlide).style.width = "100%";
  }

  function sliderLoop(now) {
    if (!sliderPaused && !reduceMotion) {
      const progress = Math.min((now - slideStart) / SLIDE_DURATION, 1);
      progressBar(currentSlide).style.width = progress * 100 + "%";
      if (progress >= 1) goToSlide(currentSlide + 1);
    } else {
      // while paused, push the start time forward so the bar resumes where it stopped
      const done = (parseFloat(progressBar(currentSlide).style.width) || 0) / 100;
      slideStart = now - done * SLIDE_DURATION;
    }
    requestAnimationFrame(sliderLoop);
  }

  slideStart = performance.now();
  requestAnimationFrame(sliderLoop);
  if (reduceMotion) progressBar(0).style.width = "100%";

  $("#prev").addEventListener("click", () => goToSlide(currentSlide - 1, true));
  $("#next").addEventListener("click", () => goToSlide(currentSlide + 1, true));

  hero.addEventListener("mouseenter", () => (sliderPaused = true));
  hero.addEventListener("mouseleave", () => (sliderPaused = false));
  hero.addEventListener("focusin", () => (sliderPaused = true));
  hero.addEventListener("focusout", () => (sliderPaused = false));
  document.addEventListener("visibilitychange", () => (sliderPaused = document.hidden));

  let touchStartX = 0;
  hero.addEventListener("touchstart", (e) => (touchStartX = e.touches[0].clientX), { passive: true });
  hero.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) goToSlide(currentSlide + (dx < 0 ? 1 : -1), true);
  });

  hero.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") goToSlide(currentSlide + 1, true);
    if (e.key === "ArrowLeft") goToSlide(currentSlide - 1, true);
  });

  // ------------------------------------------------------------------
  // Number counters + fade-in on scroll
  // ------------------------------------------------------------------

  function animateCounter(el) {
    const target = Number(el.dataset.count);
    if (reduceMotion) {
      el.textContent = target.toLocaleString("en-IN");
      return;
    }
    const duration = 1800;
    const start = performance.now();
    function frame(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      el.textContent = Math.round(target * eased).toLocaleString("en-IN");
      if (t < 1) requestAnimationFrame(frame);
    }
    frame(start);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        counterObserver.unobserve(entry.target);
        animateCounter(entry.target);
      });
    },
    { threshold: 0.6 },
  );
  $$("[data-count]").forEach((el) => counterObserver.observe(el));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
  );
  $$("[data-rv]").forEach((el) => {
    if (reduceMotion) el.classList.add("in");
    else revealObserver.observe(el);
  });

  // login section stays hidden until a Login link is clicked (or the page opens at #login)
  const loginSection = $("#login");
  const showLogin = () => { loginSection.style.display = ""; };
  $$('a[href="#login"]').forEach((link) => link.addEventListener("click", showLogin));
  if (location.hash === "#login") {
    showLogin();
    loginSection.scrollIntoView();
  }

  // login cards: spotlight follows the cursor
  $$(".gate a").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - rect.left + "px");
      card.style.setProperty("--my", e.clientY - rect.top + "px");
    });
  });

  // ------------------------------------------------------------------
  // Solution finder
  // ------------------------------------------------------------------

  const areaList = $("#areaList");
  const needList = $("#needList");
  const resultBox = $("#result");
  const finderBg = $("#finderBg");

  let selectedArea = AREAS[0];
  let selectedNeed = 0;

  function selectSolution(areaId, needIndex = 0) {
    selectedArea = findArea(areaId);
    selectedNeed = needIndex;
    renderAreas();
    renderNeeds();
  }

  function renderAreas() {
    areaList.innerHTML = AREAS.map((area, i) => {
      const active = area === selectedArea;
      return `
        <button class="opt${active ? " on" : ""}" role="tab" aria-selected="${active}" data-area="${area.id}">
          <span class="n">0${i + 1}</span><span>${escapeHtml(area.name)}</span>${chevronIcon}
        </button>`;
    }).join("");

    // cross-fade the background photo
    const src = `images/${selectedArea.bg}.webp`;
    if (finderBg && !finderBg.src.endsWith(src)) {
      finderBg.classList.remove("on");
      setTimeout(
        () => {
          finderBg.onload = () => finderBg.classList.add("on");
          finderBg.src = src;
        },
        reduceMotion ? 0 : 250,
      );
    }
  }

  function renderNeeds() {
    needList.innerHTML = selectedArea.needs
      .map((need, i) => {
        const active = i === selectedNeed;
        return `<button class="need${active ? " on" : ""}" aria-pressed="${active}" data-need="${i}">${escapeHtml(need.problem)}</button>`;
      })
      .join("");
    renderResult();
  }

  function renderResult() {
    const area = selectedArea;
    const need = area.needs[selectedNeed];
    const product = findProduct(need.product);
    const name = escapeHtml(product.name);
    const areaName = escapeHtml(area.name);

    // animal health has sub-areas (poultry / large animal), show them in the breadcrumb
    const subArea = area.biz === "ahp" ? `<span>${areaName}</span>` : "";

    resultBox.innerHTML = `
      <div class="result-img"><img src="${product.img}" alt="${name}"></div>
      <div>
        <span class="res-tag">Recommended solution</span>
        <div class="path"><span>${escapeHtml(BUSINESSES[area.biz])}</span>${subArea}<span>${escapeHtml(need.problem)}</span></div>
        <h3>${escapeHtml(need.solution)}</h3>
        <p>
          Recommended product: <strong>${name}</strong> (${escapeHtml(product.category.toLowerCase())}).
          See composition, dosage and pack sizes, or ask our technical team.
        </p>
        <div class="acts">
          <a href="#contact" class="btn btn-solid" data-prefill="${name}|${areaName}|Product enquiry">Enquire about ${name}</a>
          <a href="#contact" class="btn btn-ghost" data-prefill="${name}|${areaName}|Technical support">Get technical support</a>
        </div>
      </div>`;

    // restart the swap animation
    resultBox.classList.remove("swap");
    void resultBox.offsetWidth;
    resultBox.classList.add("swap");
  }

  areaList.addEventListener("click", (e) => {
    const button = e.target.closest("[data-area]");
    if (button) selectSolution(button.dataset.area);
  });

  needList.addEventListener("click", (e) => {
    const button = e.target.closest("[data-need]");
    if (!button) return;
    selectedNeed = Number(button.dataset.need);
    renderNeeds();
  });

  // "Find a solution" links on the business cards
  $$("[data-biz-go]").forEach((link) =>
    link.addEventListener("click", () => selectSolution(link.dataset.bizGo)),
  );

  renderAreas();
  renderNeeds();

  // ------------------------------------------------------------------
  // Products carousel
  // ------------------------------------------------------------------

  const PRODUCT_FILTERS = [
    ["all", "All"],
    ["seri", "Sericulture"],
    ["agri", "Agri & Horti"],
    ["ahp", "Animal Health"],
    ["aqua", "Aquaculture"],
  ];
  const AUTOPLAY_DELAY = 3500;

  const productsSection = $("#products");
  const track = $("#track");
  const filterBar = $("#filters");
  const playButton = $("#cPlay");

  let productFilter = "all";
  let productQuery = "";

  filterBar.innerHTML = PRODUCT_FILTERS.map(
    ([key, label]) =>
      `<button class="filter${key === "all" ? " on" : ""}" role="tab" data-filter="${key}">${label}</button>`,
  ).join("");

  function productCard(product, i) {
    const name = escapeHtml(product.name);
    const label = escapeHtml(product.segment || BUSINESSES[product.biz]);
    return `
      <article class="p-card" id="p-${product.id}">
        <div class="p-img">
          <span class="p-num">${pad2(i + 1)}</span>
          <img src="${product.img}" alt="${name}" loading="lazy">
        </div>
        <div class="p-body">
          <span class="p-biz">${label}</span>
          <h3>${name}</h3>
          <p>${escapeHtml(product.category)}</p>
          <div class="p-foot">
            <a href="#contact" class="link" data-prefill="${name}|${label}|Product enquiry">Enquire now</a>
            <span class="p-go" aria-hidden="true">${chevronIcon}</span>
          </div>
        </div>
      </article>`;
  }

  function renderProducts() {
    const query = productQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (productFilter !== "all" && p.biz !== productFilter) return false;
      if (!query) return true;
      const haystack = [p.name, p.category, p.segment || "", BUSINESSES[p.biz]].join(" ").toLowerCase();
      return haystack.includes(query);
    });

    if (list.length) {
      track.innerHTML = list.map(productCard).join("");
    } else {
      track.innerHTML = `<div class="empty">No products match "${escapeHtml(productQuery)}". Try another word or <a class="link" href="#contact">ask our team</a>.</div>`;
    }

    track.scrollLeft = 0;
    updateCarouselProgress();
    restartAutoplay();
  }

  function setProductFilter(key) {
    productFilter = key;
    $$(".filter", filterBar).forEach((b) => b.classList.toggle("on", b.dataset.filter === key));
    renderProducts();
  }

  filterBar.addEventListener("click", (e) => {
    const button = e.target.closest("[data-filter]");
    if (button) setProductFilter(button.dataset.filter);
  });

  $("#prodSearch").addEventListener("input", (e) => {
    productQuery = e.target.value;
    renderProducts();
  });

  // width of one card + the gap between cards
  function cardStep() {
    const card = track.querySelector(".p-card");
    if (!card) return 300;
    return card.offsetWidth + parseFloat(getComputedStyle(track).columnGap || 24);
  }

  // move one card left/right, wrapping round at either end
  function scrollCarousel(direction) {
    const atStart = track.scrollLeft <= 4;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;

    if (direction > 0 && atEnd) track.scrollTo({ left: 0 });
    else if (direction < 0 && atStart) track.scrollTo({ left: track.scrollWidth });
    else track.scrollBy({ left: direction * cardStep() });

    setTimeout(updateCarouselProgress, 700);
  }

  $("#cPrev").addEventListener("click", () => {
    scrollCarousel(-1);
    restartAutoplay();
  });
  $("#cNext").addEventListener("click", () => {
    scrollCarousel(1);
    restartAutoplay();
  });

  function updateCarouselProgress() {
    const bar = $("#prodBar");
    const counter = $("#prodCount");
    const total = track.querySelectorAll(".p-card").length;

    if (!total) {
      bar.style.width = "0";
      counter.textContent = "";
      return;
    }

    const step = cardStep();
    const visible = Math.max(1, Math.round(track.clientWidth / step));
    const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
    const scrolled = Math.min(1, track.scrollLeft / maxScroll);
    const barWidth = Math.min(100, (visible / total) * 100);

    bar.style.width = barWidth + "%";
    bar.style.transform = `translateX(${scrolled * (10000 / barWidth - 100)}%)`;

    const first = Math.min(total, Math.round(track.scrollLeft / step) + 1);
    counter.innerHTML = `<b>${pad2(first)}</b> / ${pad2(total)}`;
  }

  track.addEventListener("scroll", updateCarouselProgress, { passive: true });
  addEventListener("resize", updateCarouselProgress);

  // autoplay - pauses on hover/focus/touch, when off screen or while searching
  let autoplayOn = !reduceMotion;
  let autoplayTimer = null;
  let userHolding = false;
  let carouselInView = false;

  productsSection.style.setProperty("--auto", AUTOPLAY_DELAY + "ms");

  function canAutoplay() {
    return (
      autoplayOn &&
      !userHolding &&
      carouselInView &&
      !document.hidden &&
      !productQuery &&
      track.querySelectorAll(".p-card").length > 1 &&
      track.scrollWidth > track.clientWidth + 4
    );
  }

  function restartAutoplay() {
    clearTimeout(autoplayTimer);
    productsSection.classList.remove("playing");
    if (!canAutoplay()) return;

    void productsSection.offsetWidth; // restart the CSS progress animation
    productsSection.classList.add("playing");
    autoplayTimer = setTimeout(() => {
      scrollCarousel(1);
      restartAutoplay();
    }, AUTOPLAY_DELAY);
  }

  function setHolding(holding) {
    userHolding = holding;
    restartAutoplay();
  }

  playButton.addEventListener("click", () => {
    autoplayOn = !autoplayOn;
    playButton.setAttribute("aria-label", autoplayOn ? "Pause auto-scroll" : "Play auto-scroll");
    restartAutoplay();
  });
  if (!autoplayOn) playButton.setAttribute("aria-label", "Play auto-scroll");

  track.addEventListener("mouseenter", () => setHolding(true));
  track.addEventListener("mouseleave", () => setHolding(false));
  track.addEventListener("focusin", () => setHolding(true));
  track.addEventListener("focusout", () => setHolding(false));
  track.addEventListener("touchstart", () => setHolding(true), { passive: true });
  track.addEventListener("touchend", () => setTimeout(() => setHolding(false), 2500), { passive: true });

  new IntersectionObserver(
    (entries) => {
      carouselInView = entries[entries.length - 1].isIntersecting;
      restartAutoplay();
    },
    { threshold: 0.15 },
  ).observe(productsSection);

  document.addEventListener("visibilitychange", restartAutoplay);

  $$("[data-filter-go]").forEach((link) =>
    link.addEventListener("click", () => setProductFilter(link.dataset.filterGo)),
  );

  renderProducts();

  // ------------------------------------------------------------------
  // Knowledge centre
  // ------------------------------------------------------------------

  const ARTICLE_TYPES = ["All", "Technical article", "Brochure", "Video", "FAQ", "Field insight"];
  const TOPIC_IMAGES = {
    Sericulture: "hero_seri",
    "Agriculture & Horticulture": "hero_agri",
    Poultry: "hero_poultry",
    "Large Animal": "campus",
    Aquaculture: "hero_aqua",
  };

  const articleFilterBar = $("#kFilters");
  const articleGrid = $("#kGrid");
  let articleFilter = "All";

  articleFilterBar.innerHTML = ARTICLE_TYPES.map((type) => {
    const isAll = type === "All";
    const label = isAll ? "All content" : type + "s";
    const count = isAll ? ARTICLES.length : ARTICLES.filter((a) => a.type === type).length;
    return `<button class="filter${isAll ? " on" : ""}" data-article-type="${type}">${label}<em>${count}</em></button>`;
  }).join("");

  function articleCard(article, i) {
    const image = article.img || TOPIC_IMAGES[article.topic] || "hero_group";
    const isVideo = article.type === "Video";
    const linkText = isVideo
      ? "Watch video"
      : article.type === "Brochure"
        ? "Download brochure"
        : "Read more";
    const playIcon = isVideo
      ? `<span class="k-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg></span>`
      : "";

    return `
      <article class="k-card" data-type="${article.type}" style="--i:${i}">
        <div class="k-media">
          <img src="images/${image}.webp" alt="" loading="lazy">
          <span class="k-type">${escapeHtml(article.type)}</span>
          ${playIcon}
        </div>
        <div class="k-body">
          <div class="k-meta">${escapeHtml(article.topic)}</div>
          <h3>${escapeHtml(article.title)}</h3>
          <p>${escapeHtml(article.text)}</p>
          <div class="k-foot">
            <a href="#knowledge" class="link">${linkText}</a>
            <span class="p-go" aria-hidden="true">${chevronIcon}</span>
          </div>
        </div>
      </article>`;
  }

  function renderArticles() {
    articleGrid.innerHTML = ARTICLES.filter((a) => articleFilter === "All" || a.type === articleFilter)
      .map(articleCard)
      .join("");
  }

  articleFilterBar.addEventListener("click", (e) => {
    const button = e.target.closest("[data-article-type]");
    if (!button) return;
    articleFilter = button.dataset.articleType;
    $$(".filter", articleFilterBar).forEach((b) => b.classList.toggle("on", b === button));
    renderArticles();
  });

  renderArticles();

  // ------------------------------------------------------------------
  // Enquiry form
  // ------------------------------------------------------------------

  const ENQUIRY_EMAIL = "cmo@hlplgroup.com";
  const form = $("#enqForm");

  // map a product/area label onto one of the form's "business" options
  function businessOption(label) {
    if (/seri/i.test(label)) return "Sericulture";
    if (/horti/i.test(label) && !/agri/i.test(label)) return "Horticulture";
    if (/agri|crop/i.test(label)) return "Agriculture";
    if (/poultry/i.test(label)) return "AHP, Poultry";
    if (/large|cattle|dairy|AHP|animal/i.test(label)) return "AHP, Large Animal";
    if (/aqua/i.test(label)) return "Aquaculture";
    return "";
  }

  // any link with data-prefill="product|area|enquiry type" fills in the form
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-prefill], [data-req]");
    if (!link) return;

    if (link.dataset.req) {
      form.requirement.value = link.dataset.req;
    } else {
      const [product, area, requirement] = link.dataset.prefill.split("|");
      form.business.value = businessOption(area);
      form.requirement.value = requirement;
      form.message.value = `I'd like to know more about ${product}.`;
    }
    setTimeout(() => form.name.focus({ preventScroll: true }), 600);
  });

  // each rule returns true, or an error message
  const validators = {
    name: (v) => v.trim().length > 1 || "Enter your name",
    mobile: (v) => /^[6-9]\d{9}$/.test(v) || "Enter a 10-digit mobile number",
    email: (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Enter a valid email or leave it blank",
    location: (v) => v.trim().length > 1 || "Enter your city or district",
    business: (v) => !!v || "Choose a business area",
    requirement: (v) => !!v || "Choose what you need",
  };

  function validateField(input) {
    const validate = validators[input.name];
    if (!validate) return true;

    const result = validate(input.value);
    const field = input.closest(".fld");
    field.classList.toggle("bad", result !== true);
    $(".err", field).textContent = result === true ? "" : result;
    return result === true;
  }

  form.mobile.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
  });

  const formFields = $$("input, select", form);
  formFields.forEach((input) => input.addEventListener("blur", () => validateField(input)));

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const allValid = formFields.map(validateField).every(Boolean);
    if (!allValid) {
      formFields.find((input) => input.closest(".fld").classList.contains("bad")).focus();
      return;
    }

    // no backend yet - open the visitor's email app with the enquiry filled in
    const data = Object.fromEntries(new FormData(form));
    const subject = `Website enquiry: ${data.requirement}, ${data.business} (${data.name})`;
    const body = [
      `Name: ${data.name}`,
      `Organisation: ${data.organisation || "-"}`,
      `Mobile: +91 ${data.mobile}`,
      `Email: ${data.email || "-"}`,
      `Location: ${data.location}`,
      `Business area: ${data.business}`,
      `Enquiry type: ${data.requirement}`,
      "",
      "Requirement:",
      data.message || "-",
    ].join("\n");

    location.href = `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const notice = $("#formOk");
    notice.innerHTML = `Your email app should now open with your enquiry filled in. Press <strong>Send</strong> there to reach our ${escapeHtml(data.business)} team. If nothing opened, email <a href="mailto:${ENQUIRY_EMAIL}">${ENQUIRY_EMAIL}</a> or call <a href="tel:+919448543333">+91 94485 43333</a>.`;
    notice.classList.add("show");
  });

  // ------------------------------------------------------------------
  // Site search
  // ------------------------------------------------------------------

  const searchPanel = $("#search");
  const searchInput = $("#sInput");
  const searchResults = $("#sResults");
  const searchHint = $("#sHint");

  const searchIndex = [
    ...PRODUCTS.map((p) => ({
      title: p.name,
      subtitle: `${p.category}, ${BUSINESSES[p.biz]}`,
      href: "#products",
      productId: p.id,
      biz: p.biz,
    })),
    ...AREAS.flatMap((area) =>
      area.needs.map((need, i) => ({
        title: need.solution,
        subtitle: `Solution, ${area.name}`,
        href: "#solutions",
        areaId: area.id,
        needIndex: i,
      })),
    ),
    ...ARTICLES.map((a) => ({
      title: a.title,
      subtitle: `${a.type}, ${a.topic}`,
      href: "#knowledge",
    })),
  ];

  function openSearch() {
    searchPanel.classList.add("open");
    document.body.style.overflow = "hidden";
    searchInput.value = "";
    searchResults.innerHTML = "";
    searchHint.hidden = false;
    setTimeout(() => searchInput.focus(), 50);
  }

  function closeSearch() {
    searchPanel.classList.remove("open");
    document.body.style.overflow = "";
  }

  // jump to the matching product or solution after picking a result
  function showSearchResult(hit) {
    closeSearch();
    if (hit.productId) {
      setProductFilter(hit.biz);
      setTimeout(() => {
        const card = $("#p-" + hit.productId);
        if (card) track.scrollTo({ left: card.offsetLeft - track.offsetLeft });
      }, 300);
    }
    if (hit.areaId) {
      selectSolution(hit.areaId, hit.needIndex);
    }
  }

  $$("[data-open-search]").forEach((button) => button.addEventListener("click", openSearch));
  $("#sClose").addEventListener("click", closeSearch);

  addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSearch();
      setMenuOpen(false);
    }
    // "/" opens search, unless the user is typing in a field
    const typing = /input|textarea|select/i.test(document.activeElement.tagName);
    if (e.key === "/" && !typing) {
      e.preventDefault();
      openSearch();
    }
  });

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    searchHint.hidden = !!query;

    if (!query) {
      searchResults.innerHTML = "";
      return;
    }

    const hits = searchIndex
      .filter((item) => (item.title + " " + item.subtitle).toLowerCase().includes(query))
      .slice(0, 10);

    if (!hits.length) {
      searchResults.innerHTML = `<p class="s-hint">Nothing found for "${escapeHtml(query)}". Try a crop, animal or problem, or <a class="link" href="#contact" data-close>ask our team</a>.</p>`;
      return;
    }

    searchResults.innerHTML = hits
      .map(
        (hit, i) =>
          `<a href="${hit.href}" data-hit="${i}"><span>${escapeHtml(hit.title)}</span><small>${escapeHtml(hit.subtitle)}</small></a>`,
      )
      .join("");

    $$("a[data-hit]", searchResults).forEach((link) =>
      link.addEventListener("click", () => showSearchResult(hits[Number(link.dataset.hit)])),
    );
  });

  searchResults.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) closeSearch();
  });

  // ------------------------------------------------------------------

  $("#yr").textContent = new Date().getFullYear();
})();

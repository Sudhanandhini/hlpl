// Products, solutions, expertise areas and knowledge content
// TODO: replace with HLPL-approved content (or load from an API / CMS)

export type BizKey = "agri" | "ahp" | "aqua";

export const BUSINESSES: Record<BizKey, string> = {
  agri: "Agriculture & Horticulture",
  ahp: "AHP – Animal Health Products",
  aqua: "Aquaculture",
};

export type Product = {
  id: string; // also the URL slug: /products/<id>/
  biz: BizKey;
  segment?: string;
  name: string;
  category: string;
  img: string;
};

export const PRODUCTS: Product[] = [
  { id: "vegboost", biz: "agri", name: "VegBoost", category: "Multi micronutrient powder fertilizer", img: "/images/p_multi.webp" },
  { id: "single-micronutrients", biz: "agri", name: "Single micronutrients", category: "Single micronutrient fertilizer", img: "/images/p_single.webp" },
  { id: "vegboost-liquid", biz: "agri", name: "VegBoost liquid range", category: "Liquid fertilizer", img: "/images/p_liquid.webp" },
  { id: "hume", biz: "agri", name: "Hume", category: "Biostimulant", img: "/images/p_bio.webp" },

  { id: "sanitech-super", biz: "ahp", segment: "AHP · Poultry", name: "SANITECH SUPER", category: "Biosecurity", img: "/images/p_poultry.webp" },
  { id: "sanitech-super-activator", biz: "ahp", segment: "AHP · Poultry", name: "SANITECH SUPER with Activator", category: "Biosecurity", img: "/images/p_poultry.webp" },
  { id: "super-g", biz: "ahp", segment: "AHP · Poultry", name: "SUPER G", category: "Gut / performance support", img: "/images/p_poultry.webp" },
  { id: "vitaliv", biz: "ahp", segment: "AHP · Poultry & Large Animal", name: "VITALIV", category: "Liver support", img: "/images/p_cattle.webp" },
  { id: "vitalacid-dry", biz: "ahp", segment: "AHP · Poultry", name: "VITALACID DRY", category: "Acidifier", img: "/images/p_poultry.webp" },
  { id: "vitalacid-liquid", biz: "ahp", segment: "AHP · Poultry", name: "VITALACID LIQUID", category: "Acidifier", img: "/images/p_poultry.webp" },
  { id: "vitalytes", biz: "ahp", segment: "AHP · Poultry", name: "VITALYTES", category: "Nutritional support", img: "/images/p_poultry.webp" },
  { id: "vetmin-powder-my", biz: "ahp", segment: "AHP · Large Animal", name: "VETMIN POWDER-MY™", category: "Large animal support, dairy", img: "/images/p_cattle.webp" },
  { id: "poultry-range", biz: "ahp", segment: "AHP · Poultry", name: "Poultry range", category: "Poultry feeds and supplements", img: "/images/p_poultry.webp" },
  { id: "cattle-range", biz: "ahp", segment: "AHP · Large Animal", name: "Cattle range", category: "Cattle feeds and supplements", img: "/images/p_cattle.webp" },
  { id: "triquinol", biz: "ahp", segment: "AHP · Large Animal", name: "Triquinol 12.5%", category: "Animal healthcare", img: "/images/p_triq.webp" },

  { id: "serimin-aqua", biz: "aqua", name: "Serimin Aqua", category: "Aqua feeds and supplements", img: "/images/p_aqua.webp" },
];

export type Need = { problem: string; solution: string; product: string };
export type Area = { id: string; name: string; biz: BizKey | "seri"; bg: string; needs: Need[] };

// Solution finder: each area lists farmer problems -> our solution -> product id.
// Sericulture has no needs here: it sends visitors to the SERICARE website instead.
export const AREAS: Area[] = [
  { id: "seri", name: "Sericulture", biz: "seri", bg: "seri_worm", needs: [] },
  {
    id: "agri",
    name: "Agriculture & Horticulture",
    biz: "agri",
    bg: "hero_agri",
    needs: [
      { problem: "Micronutrient deficiency", solution: "Multi micronutrient correction", product: "vegboost" },
      { problem: "Specific nutrient deficiency", solution: "Single micronutrient correction", product: "single-micronutrients" },
      { problem: "Balanced crop feeding", solution: "Liquid nutrition programme", product: "vegboost-liquid" },
      { problem: "Plant vigour", solution: "Biostimulant programme", product: "hume" },
    ],
  },
  {
    id: "poultry",
    name: "Poultry",
    biz: "ahp",
    bg: "hero_poultry",
    needs: [
      { problem: "Gut health", solution: "Gut and performance support", product: "super-g" },
      { problem: "Biosecurity", solution: "Farm biosecurity", product: "sanitech-super" },
      { problem: "Liver support", solution: "Liver support", product: "vitaliv" },
      { problem: "Acidifier", solution: "Acidifier programme", product: "vitalacid-liquid" },
      { problem: "Nutritional support", solution: "Poultry nutritional support", product: "vitalytes" },
      { problem: "Nutrition and performance", solution: "Poultry nutrition", product: "poultry-range" },
    ],
  },
  {
    id: "large",
    name: "Large Animal",
    biz: "ahp",
    bg: "cattle",
    needs: [
      { problem: "Dairy support", solution: "Large animal and dairy support", product: "vetmin-powder-my" },
      { problem: "Liver support", solution: "Liver support", product: "vitaliv" },
      { problem: "Nutrition and productivity", solution: "Cattle and dairy nutrition", product: "cattle-range" },
      { problem: "Animal health", solution: "Animal healthcare", product: "triquinol" },
    ],
  },
  {
    id: "aqua",
    name: "Aquaculture",
    biz: "aqua",
    bg: "hero_aqua",
    needs: [{ problem: "Feed and mineral supplementation", solution: "Pond nutrition programme", product: "serimin-aqua" }],
  },
];

export type Article = { type: string; topic: string; title: string; text: string; img?: string };

export const ARTICLES: Article[] = [
  { type: "Brochure", topic: "Agriculture & Horticulture", title: "VegBoost crop nutrition range", text: "Composition, crops and pack sizes for the full range.", img: "agri_rows" },
  { type: "Video", topic: "Poultry", title: "Biosecurity basics on a poultry farm", text: "Simple daily practices that keep disease out of the shed.", img: "poultry_feeders" },
  { type: "FAQ", topic: "Large Animal", title: "Feeding supplements to dairy cattle", text: "Common questions on dosage, timing and storage." },
  { type: "Field insight", topic: "Aquaculture", title: "Mineral balance in pond culture", text: "Notes from our field team on water and feed management." },
];

export const TOPIC_IMAGES: Record<string, string> = {
  "Agriculture & Horticulture": "hero_agri",
  Poultry: "hero_poultry",
  "Large Animal": "cattle",
  Aquaculture: "hero_aqua",
};

// HLPL's five official business divisions, in display order. Sericulture links out to the SERICARE website.
// Poultry and Large Animal sit under AHP; Agriculture & Horticulture is one division.
export type FocusList = { label?: string; items: string[] };
export type Expertise = {
  slug: string;
  num: string;
  code?: string; // division short name, e.g. "AWD"
  name: string; // short name for cards, menus and links
  title: string; // full division title
  tagline: string;
  short: string;
  body: string[];
  focus: FocusList[];
  cta: string;
  hero: string;
  alt: string; // describes the hero image
  photo: { img: string; w: number; alt: string }; // supplied division photo on the Our Expertise page (has an -800 copy)
  icon: string;
  gallery?: { img: string; alt: string }[]; // field photos shown on the division page
  tags: string[];
  biz?: BizKey;
  areaIds?: string[];
  external?: boolean;
};

export const EXPERTISE: Expertise[] = [
  {
    slug: "sericulture",
    num: "01",
    code: "SERICARE",
    name: "Sericulture",
    title: "SERICARE – Sericulture",
    tagline: "Supporting Healthy Silkworm Rearing and Better Cocoon Production.",
    short: "HLPL’s dedicated sericulture business, serving silkworm rearers and the wider silk production ecosystem.",
    body: [
      "SERICARE represents HLPL’s dedicated sericulture business, serving silkworm rearers and the wider silk production ecosystem.",
      "Our solutions focus on supporting silkworm rearing hygiene, mulberry nutrition, pest management, and responsible rearing practices.",
      "With decades of experience in the sector, SERICARE remains committed to helping customers improve rearing practices and achieve more consistent production outcomes.",
    ],
    focus: [{ items: ["Silkworm Rearing Support", "Disinfectants", "Mulberry Nutrition", "Uzi Fly Management", "Technical Guidance"] }],
    cta: "Explore SERICARE",
    hero: "seri_tray",
    alt: "Silkworms feeding on mulberry leaves in a rearing tray",
    photo: { img: "div_sericare", w: 1290, alt: "Healthy silkworms feeding on a fresh mulberry leaf" },
    icon: "p_mulberry",
    tags: ["Silkworm rearing", "Mulberry nutrition", "Uzi fly management"],
    external: true,
  },
  {
    slug: "animal-welfare",
    num: "02",
    code: "AWD",
    name: "Animal Welfare",
    title: "AWD – Animal Welfare Division",
    tagline: "Promoting Animal Well-Being Through Responsible Solutions.",
    short: "Supporting animal well-being through practical, responsible, and welfare-oriented approaches.",
    body: [
      "HLPL’s Animal Welfare Division focuses on supporting animal well-being through practical, responsible, and welfare-oriented approaches.",
      "The division aims to address emerging animal welfare requirements by encouraging better care, appropriate management practices and solutions aligned with animal health and welfare priorities.",
    ],
    focus: [{ items: ["Animal Well-Being", "Responsible Animal Care", "Welfare-Oriented Solutions", "Knowledge & Awareness"] }],
    cta: "Explore Animal Welfare",
    hero: "cattle",
    alt: "A cow nuzzling her calf in an open pasture",
    photo: { img: "div_welfare", w: 1000, alt: "A healthy cow and her calf in a clean, open farm environment" },
    icon: "p_cattle",
    gallery: [
      { img: "farm_sheds", alt: "Open, tree-lined livestock sheds on a farm" },
      { img: "poultry_house", alt: "Broiler chickens with room to move in a spacious, well-lit poultry house" },
      { img: "poultry_check", alt: "A farmer noting flock condition in a poultry shed" },
    ],
    tags: ["Animal well-being", "Responsible care", "Awareness"],
  },
  {
    slug: "animal-health",
    num: "03",
    code: "AHP",
    name: "Animal Health Products",
    title: "AHP – Animal Health Products Division",
    tagline: "Better Nutrition. Better Health. Better Performance.",
    short: "Specialised nutritional and health-support products for the Poultry and Large Animal sectors.",
    body: [
      "HLPL’s Animal Health Products Division serves the Poultry and Large Animal sectors through specialised nutritional and health-support products.",
      "Our portfolio addresses important requirements including nutritional supplementation, gut health, feed efficiency, stress management, and overall animal performance.",
      "By combining product knowledge with practical field understanding, we aim to help poultry farmers, dairy farmers, veterinarians, and industry partners make informed decisions.",
    ],
    focus: [
      { label: "Poultry", items: ["Nutritional Supplementation", "Gut Health", "Organic Acidifiers", "Stress Management", "Feed Support"] },
      { label: "Large Animal", items: ["Nutritional Supplementation", "Ruminant Nutrition", "Dairy Support", "Feed Efficiency"] },
    ],
    cta: "Explore Animal Health Products",
    hero: "hero_poultry",
    alt: "Healthy broiler chickens on a commercial poultry farm",
    photo: { img: "div_health", w: 1147, alt: "Healthy broiler chickens in a well-ventilated commercial poultry house" },
    icon: "p_poultry",
    gallery: [
      { img: "poultry_flock", alt: "Healthy broiler chickens beside automatic feeders" },
      { img: "poultry_feeders", alt: "Feeder lines in a well-ventilated commercial poultry house" },
      { img: "eggs", alt: "Fresh eggs being sorted into trays" },
    ],
    tags: ["Poultry", "Large Animal", "Dairy support"],
    biz: "ahp",
    areaIds: ["poultry", "large"],
  },
  {
    slug: "agriculture-horticulture",
    num: "04",
    name: "Agriculture & Horticulture",
    title: "Agriculture & Horticulture Division",
    tagline: "Nurturing Crops. Supporting Farmers. Strengthening Agriculture.",
    short: "Crop nutrition and practical solutions for field crops, vegetables, fruits, orchards and plantation crops.",
    body: [
      "HLPL’s Agriculture & Horticulture Division focuses on crop nutrition and practical agricultural solutions for field crops, vegetables, fruits, orchards, and plantation crops.",
      "Our objective is to support healthier crop development, improved nutrient management and responsible agricultural practices through suitable products and technical guidance.",
    ],
    focus: [{ items: ["Crop Nutrition", "Micronutrients", "Liquid Fertilisers", "Biostimulants", "Horticultural Applications", "Technical Support"] }],
    cta: "Explore Agriculture & Horticulture",
    hero: "hero_agri",
    alt: "Green farmland at sunrise below the hills",
    photo: { img: "div_agri", w: 720, alt: "Rows of healthy vegetable crops in a cultivated field at sunrise" },
    icon: "p_multi",
    gallery: [
      { img: "agri_rows", alt: "Rows of healthy vegetable crops in an open field at sunset" },
      { img: "field_advice", alt: "A field advisor talking with a farming couple in a wheat field" },
    ],
    tags: ["Crop nutrition", "Micronutrients", "Biostimulants"],
    biz: "agri",
    areaIds: ["agri"],
  },
  {
    slug: "aquaculture",
    num: "05",
    name: "Aquaculture",
    title: "Aquaculture Division",
    tagline: "Supporting Aquatic Health and Productive Farming.",
    short: "Nutritional and management solutions for fish and shrimp farming.",
    body: [
      "HLPL’s Aquaculture Division focuses on the evolving nutritional and management requirements of fish and shrimp farming.",
      "Our approach is centred on supporting aquatic health, responsible pond management and productive aquaculture operations through appropriate solutions and application guidance.",
    ],
    focus: [{ items: ["Fish Nutrition", "Shrimp Nutrition", "Mineral Supplementation", "Feed Support", "Pond Management Guidance"] }],
    cta: "Explore Aquaculture",
    hero: "hero_aqua",
    alt: "Aerial view of aerated aquaculture ponds",
    photo: { img: "div_aqua", w: 1147, alt: "Aerial view of managed aquaculture ponds with aerators running" },
    icon: "p_aqua",
    tags: ["Fish", "Shrimp", "Pond management"],
    biz: "aqua",
    areaIds: ["aqua"],
  },
];

export const findProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
export const findArea = (id: string) => AREAS.find((a) => a.id === id);
export const bizLabel = (p: Product) => p.segment || BUSINESSES[p.biz];

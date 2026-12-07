// Products, solutions, expertise areas and knowledge content
// TODO: replace with HLPL-approved content (or load from an API / CMS)

export type BizKey = "agri" | "ahp" | "aqua";

export const BUSINESSES: Record<BizKey, string> = {
  agri: "Agriculture & Horticulture",
  ahp: "Animal Health & Performance",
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
  { id: "seri", name: "Sericulture", biz: "seri", bg: "hero_seri", needs: [] },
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
    bg: "campus",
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
  { type: "Brochure", topic: "Agriculture & Horticulture", title: "VegBoost crop nutrition range", text: "Composition, crops and pack sizes for the full range." },
  { type: "Video", topic: "Poultry", title: "Biosecurity basics on a poultry farm", text: "Simple daily practices that keep disease out of the shed." },
  { type: "FAQ", topic: "Large Animal", title: "Feeding supplements to dairy cattle", text: "Common questions on dosage, timing and storage." },
  { type: "Field insight", topic: "Aquaculture", title: "Mineral balance in pond culture", text: "Notes from our field team on water and feed management." },
];

export const TOPIC_IMAGES: Record<string, string> = {
  "Agriculture & Horticulture": "hero_agri",
  Poultry: "hero_poultry",
  "Large Animal": "campus",
  Aquaculture: "hero_aqua",
};

// Expertise areas, in display order. Sericulture links out to the SERICARE website.
export type Expertise = {
  slug: string;
  num: string;
  name: string;
  short: string;
  intro: string;
  hero: string;
  icon: string;
  tags: string[];
  biz?: BizKey;
  areaIds?: string[];
  external?: boolean;
};

export const EXPERTISE: Expertise[] = [
  {
    slug: "sericulture",
    num: "01",
    name: "Sericulture",
    short: "Dedicated sericulture solutions and customer support, represented through the SERICARE platform.",
    intro: "Our sericulture business has its own dedicated website, SERICARE.",
    hero: "hero_seri",
    icon: "p_mulberry",
    tags: ["Mulberry", "Silkworm", "SERICARE"],
    external: true,
  },
  {
    slug: "agriculture",
    num: "02",
    name: "Agriculture",
    short: "Solutions focused on practical agricultural requirements.",
    intro:
      "Micronutrients, liquid fertilizers and biostimulants for field crops, backed by HLPL technical support from soil to harvest.",
    hero: "hero_agri",
    icon: "p_multi",
    tags: ["Field crops", "Crop nutrition", "Micronutrients", "Biostimulants"],
    biz: "agri",
    areaIds: ["agri"],
  },
  {
    slug: "horticulture",
    num: "03",
    name: "Horticulture",
    short: "Products and support for horticulture applications.",
    intro: "Crop nutrition and application guidance for orchards, vegetables and plantation crops.",
    hero: "hero_group",
    icon: "p_bio",
    tags: ["Orchards", "Vegetables", "Plantation crops"],
    biz: "agri",
    areaIds: ["agri"],
  },
  {
    slug: "animal-health",
    num: "04",
    name: "Animal Health & Performance",
    short: "Poultry and Large Animal product solutions.",
    intro:
      "Poultry and Large Animal product solutions, from biosecurity and gut support to acidifiers, liver support and dairy nutrition.",
    hero: "hero_poultry",
    icon: "p_cattle",
    tags: ["Poultry", "Large Animal", "Biosecurity", "Dairy"],
    biz: "ahp",
    areaIds: ["poultry", "large"],
  },
  {
    slug: "aquaculture",
    num: "05",
    name: "Aquaculture",
    short: "A dedicated route for aquaculture enquiries.",
    intro: "Feed supplements and minerals for fish and shrimp farmers, with a dedicated route for aquaculture enquiries.",
    hero: "hero_aqua",
    icon: "p_aqua",
    tags: ["Fish", "Shrimp", "Feed supplements"],
    biz: "aqua",
    areaIds: ["aqua"],
  },
];

export const findProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
export const findArea = (id: string) => AREAS.find((a) => a.id === id);
export const bizLabel = (p: Product) => p.segment || BUSINESSES[p.biz];

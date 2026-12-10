// Business verticals, solutions, products and knowledge content.
// Single source for the Solutions, Products and Knowledge Centre pages, the solution finder,
// the product filters and the site search. Swap this file for a CMS / API feed later:
// the pages only read these exports.
//
// IMPORTANT (HLPL brief): publish only approved product information. Fields left empty below
// are simply not shown on the site. Fill them only from approved HLPL product documentation.

import { SERICARE_URL } from "./site";
import { DETAILS, type ProductDetail } from "./productDetails";

// TODO: replace with the exact SERICARE.COM agriculture & horticulture section URL when confirmed
export const SERICARE_AGRI_URL = SERICARE_URL;

// ---------------------------------------------------------------------------------------------
// Verticals (approved order and names: Sericulture, Agriculture & Horticulture, Poultry, Large Animals, Aquaculture)
// ---------------------------------------------------------------------------------------------

export type VerticalKey = "seri" | "agri" | "poultry" | "large" | "aqua";

// A challenge is one "Key Solution Area". products: ids of products whose APPROVED applications
// cover it. TODO: HLPL technical team to confirm every mapping before going live.
export type Challenge = { name: string; products?: string[] };

export type Vertical = {
  id: VerticalKey;
  num: string;
  name: string;
  short: string; // short label for filters and chips
  speciesLabel: string; // "Species" or "Crop"
  species: string[];
  image: { img: string; w: number; alt: string }; // supplied photo (div_* photos have an -800 copy)
  icon: string; // generic product visual used when a product has no packaging image yet
  solution: {
    title: string;
    body: string[];
    challenges: Challenge[];
    cta: string;
    href?: string; // external link (SERICARE)
  };
  products: {
    title: string;
    categories: string[];
    portfolioLabel?: string;
    note?: string;
    cta: string;
    href?: string;
    image: { img: string; alt: string };
  };
  knowledge: {
    topics: string[];
    cta: string;
    href?: string;
    note?: string;
    image: { img: string; alt: string };
  };
};

export const VERTICALS: Vertical[] = [
  {
    id: "seri",
    num: "01",
    name: "Sericulture",
    short: "Sericulture",
    speciesLabel: "Crop / species",
    species: ["Mulberry", "Silkworm"],
    image: { img: "div_sericare", w: 1290, alt: "Healthy silkworms feeding on a fresh mulberry leaf" },
    icon: "p_room",
    solution: {
      title: "Strengthening the Foundation of Sustainable Silk Production",
      body: [
        "Through our flagship SERICARE brand, HLPL brings together decades of experience and specialised expertise in mulberry cultivation, silkworm nutrition, rearing management, hygiene and cocoon productivity.",
        "Our solutions are designed to support sericulture farmers throughout the production lifecycle.",
      ],
      challenges: [
        { name: "Mulberry nutrition and plant health", products: ["poshan-seriboost-plus"] },
        { name: "Mulberry growth and leaf quality", products: ["poshan-seriboost-plus"] },
        { name: "Silkworm nutrition and development", products: ["serimore", "seri-sampoorna"] },
        { name: "Rearing house hygiene and disinfection", products: ["sanitech-super", "sanitech", "seriswachh-instant", "serikleen"] },
        { name: "Silkworm bed hygiene management", products: ["vetcare-vijetha", "ankush-vijetha-green", "vetcare-vijetha-supplement", "vetcare-vijetha-forte", "vetcare-vijetha-supplement-plus", "sericare-green-plus"] },
        { name: "Disease prevention through scientific rearing practices", products: ["vetcare-vijetha-forte", "sericare-uzinaash", "sericare-green-plus"] },
        { name: "Cocoon quality and productivity", products: ["serimore", "seri-sampoorna", "sericare-uzinaash"] },
        { name: "Sustainable sericulture management" },
      ],
      cta: "Explore SERICARE Solutions",
      href: SERICARE_URL,
    },
    products: {
      title: "Specialised Products for the Complete Sericulture Lifecycle",
      categories: [
        "Mulberry nutrition products",
        "Silkworm nutritional supplements",
        "Rearing house disinfectants",
        "Bed disinfectants",
        "Hygiene and sanitation products",
        "Rearing management products",
        "Cocoon productivity support products",
        "Specialised sericulture formulations",
      ],
      portfolioLabel: "Featured product",
      note: "The complete SERICARE product portfolio is available on our dedicated SERICARE website.",
      cta: "Explore Complete SERICARE Product Portfolio",
      href: SERICARE_URL,
      image: { img: "seri_tray", alt: "Silkworms feeding on mulberry leaves in a rearing tray" },
    },
    knowledge: {
      topics: [
        "Fundamentals of sericulture",
        "Scientific mulberry cultivation",
        "Mulberry nutrition and fertilizer management",
        "Silkworm lifecycle and development",
        "Scientific silkworm rearing practices",
        "Rearing house hygiene and disinfection",
        "Silkworm diseases and preventive management",
        "Seasonal sericulture management",
        "Cocoon quality and productivity",
        "Modern sericulture technologies",
        "Government schemes and industry developments",
        "Sustainable sericulture practices",
      ],
      cta: "Explore Sericulture Knowledge",
      href: SERICARE_URL,
      note: "Further sericulture resources are available on our SERICARE website.",
      image: { img: "seri_worm", alt: "Silkworm on a mulberry leaf" },
    },
  },
  {
    id: "agri",
    num: "02",
    name: "Agriculture & Horticulture",
    short: "Agriculture & Horticulture",
    speciesLabel: "Crop",
    species: ["Field crops", "Vegetables", "Fruits and orchards", "Plantation crops"],
    image: { img: "div_agri", w: 720, alt: "Rows of healthy vegetable crops in a cultivated field at sunrise" },
    icon: "p_multi",
    solution: {
      title: "Healthier Crops. Better Yields. Sustainable Farming.",
      body: [
        "Our agriculture and horticulture solutions focus on balanced plant nutrition, soil health, crop vigour and efficient nutrient utilisation to support sustainable agricultural productivity.",
      ],
      challenges: [
        { name: "Soil health and fertility management", products: ["vegboost-hume", "vegboost-nutrisoil"] },
        { name: "Macro and micronutrient supplementation", products: ["vegboost", "vegboost-nutrisoil", "vegboost-chelated-mix", "vegboost-npk"] },
        { name: "Nutrient deficiency management", products: ["vegboost-chelated-mix", "vegboost-b-20", "vegboost-calcium-nitrate-mg"] },
        { name: "Root development and plant vigour", products: ["vegboost-hume", "vegboost-b-20"] },
        { name: "Vegetative growth", products: ["vegboost-npk", "vegboost-calcium-nitrate-mg"] },
        { name: "Flowering and fruit development", products: ["vegboost", "vegboost-b-20", "vegboost-calcium-nitrate-mg"] },
        { name: "Crop stress management", products: ["vegboost-hume"] },
        { name: "Crop yield and quality enhancement", products: ["vegboost", "vegboost-nutrisoil", "vegboost-npk"] },
        { name: "Sustainable nutrient management", products: ["vegboost-hume", "vegboost-chelated-mix"] },
      ],
      cta: "Explore Agriculture & Horticulture Solutions",
    },
    products: {
      title: "Advanced Plant Nutrition and Crop Productivity Solutions",
      categories: [
        "Multi-micronutrient fertilizers",
        "Single-micronutrient fertilizers",
        "Liquid fertilizers",
        "Plant biostimulants",
        "Soil health improvement products",
        "Specialised crop nutrition formulations",
      ],
      cta: "Explore Agriculture & Horticulture Products",
      image: { img: "agri_rows", alt: "Rows of healthy vegetable crops in an open field at sunset" },
    },
    knowledge: {
      topics: [
        "Fundamentals of plant nutrition",
        "Importance of macro and micronutrients",
        "Identification of nutrient deficiencies",
        "Soil health and fertility management",
        "Role of plant biostimulants",
        "Root development and crop vigour",
        "Foliar nutrition and application practices",
        "Integrated nutrient management",
        "Crop stress management",
        "Flowering and fruit development",
        "Improving crop productivity and quality",
        "Sustainable agricultural practices",
      ],
      cta: "Explore Agriculture & Horticulture Knowledge",
      image: { img: "field_advice", alt: "A field advisor talking with farmers in a wheat field" },
    },
  },
  {
    id: "poultry",
    num: "03",
    name: "Poultry",
    short: "Poultry",
    speciesLabel: "Species",
    species: ["Broilers", "Layers", "Breeders"],
    image: { img: "div_health", w: 1147, alt: "Healthy broiler chickens in a well-ventilated commercial poultry house" },
    icon: "p_poultry",
    solution: {
      title: "Healthier Birds. Improved Performance. Greater Productivity.",
      body: [
        "HLPL offers specialised nutritional and animal health solutions for broilers, commercial layers, breeders, hatcheries, feed mills and integrated poultry operations.",
        "Our approach focuses on supporting bird health, nutritional efficiency, productivity and responsible poultry management.",
      ],
      challenges: [
        { name: "Gut health and intestinal integrity", products: ["super-g-powder", "super-g-liquid", "synlac-prime", "vitalacid-liquid", "superquinol-os"] },
        { name: "Immunity and stress management", products: ["hl-stress-guard", "vitalytes", "super-g-powder"] },
        { name: "Liver health and metabolic support", products: ["vitaliv-powder", "vitaliv-liquid"] },
        { name: "Feed efficiency and FCR improvement", products: ["super-g-powder", "super-g-liquid", "vital-g", "serizyme-polypro", "serizyme-phytase-10000-ftu"] },
        { name: "Vitamin, mineral and amino acid supplementation", products: ["hl-stress-guard", "hl-aminoforte", "e-care-se", "e-sel-forte", "vital-g"] },
        { name: "Growth and performance support", products: ["super-g-powder", "super-g-liquid", "hl-aminoforte", "triquinol-12-5"] },
        { name: "Egg production and shell quality", products: ["vitalacid-dry", "serizyme-polypro", "hl-stress-guard"] },
        { name: "Breeder health and reproductive performance", products: ["e-care-se", "e-sel-forte", "vital-g"] },
        { name: "Farm hygiene and biosecurity", products: ["sanitech-super"] },
        { name: "Responsible disease management", products: ["superquinol-os", "superquinol-12-5", "triquinol-12-5"] },
        { name: "Drinking water quality and acidification", products: ["vitalacid-liquid", "sanitech-super"] },
      ],
      cta: "Explore Poultry Solutions",
    },
    products: {
      title: "Specialised Poultry Health, Nutrition and Performance Products",
      categories: [
        "Gut health and performance supplements",
        "Probiotics, prebiotics and postbiotics",
        "Liver health supplements",
        "Acidifiers",
        "Vitamins and minerals",
        "Amino acid supplements",
        "Electrolytes and stress management products",
        "Antibacterial products",
        "Farm hygiene and biosecurity products",
        "Specialised feed supplements",
      ],
      note: "Additional products will be added following internal technical and commercial approval.",
      cta: "Explore Poultry Products",
      image: { img: "poultry_flock", alt: "Healthy broiler chickens beside automatic feeders" },
    },
    knowledge: {
      topics: [
        "Modern poultry farming practices",
        "Broiler, layer and breeder nutrition",
        "Gut health and intestinal integrity",
        "Understanding feed conversion ratio (FCR)",
        "Probiotics, prebiotics and postbiotics",
        "Liver health and metabolism",
        "Amino acids and balanced nutrition",
        "Immunity and heat stress management",
        "Egg production and shell quality",
        "Poultry biosecurity and farm hygiene",
        "Responsible antibiotic usage",
        "Feed formulation and feed additives",
        "Emerging poultry industry technologies",
      ],
      cta: "Explore Poultry Knowledge",
      image: { img: "poultry_check", alt: "A farmer noting flock condition in a poultry shed" },
    },
  },
  {
    id: "large",
    num: "04",
    name: "Large Animals",
    short: "Large Animals",
    speciesLabel: "Species",
    species: ["Dairy cattle", "Buffaloes", "Calves"],
    image: { img: "div_welfare", w: 1000, alt: "A healthy cow and her calf in a clean, open farm environment" },
    icon: "p_cattle",
    solution: {
      title: "Better Nutrition. Healthier Herds. Sustainable Dairy Productivity.",
      body: [
        "Our large animal solutions are designed to support dairy farmers, livestock producers, feed manufacturers, dairy cooperatives and institutional customers through specialised nutritional and health-support products.",
      ],
      challenges: [
        { name: "Rumen health and digestive efficiency", products: ["serizyme-rumin", "nspp"] },
        { name: "Milk production and milk quality", products: ["vetmin-power-my", "serimin-diamond", "seri-calci-gel", "serizyme-rumin", "nspp"] },
        { name: "Mineral and vitamin supplementation", products: ["serimin-diamond", "seri-calci-gel", "vetmin-power-my"] },
        { name: "Protein nutrition and nitrogen utilisation", products: ["rumipro-npn"] },
        { name: "Feed efficiency and nutrient absorption", products: ["serizyme-rumin", "nspp", "rumipro-npn"] },
        { name: "Body condition management" },
        { name: "Liver and metabolic health" },
        { name: "Reproductive health and fertility support", products: ["serimin-diamond", "seri-calci-gel", "vetmin-power-my"] },
        { name: "Udder health and mastitis management support", products: ["vetmin-power-my"] },
        { name: "Calf nutrition and development" },
        { name: "Heat stress management" },
      ],
      cta: "Explore Large Animals Solutions",
    },
    products: {
      title: "Advanced Nutrition and Health Support for Livestock",
      categories: [
        "Mineral mixtures and nutritional supplements",
        "Rumen health supplements",
        "Dairy productivity support products",
        "Protein and nitrogen supplementation",
        "Liver and metabolic health supplements",
        "Feed efficiency supplements",
        "Specialised livestock nutrition products",
      ],
      note: "Additional products will be added following internal technical and commercial approval.",
      cta: "Explore Large Animals Products",
      image: { img: "cattle", alt: "A cow nuzzling her calf in an open pasture" },
    },
    knowledge: {
      topics: [
        "Scientific dairy cattle nutrition",
        "Understanding rumen function",
        "Importance of mineral supplementation",
        "Milk production and milk quality",
        "Feed efficiency and nutrient utilisation",
        "Protein nutrition and slow-release nitrogen technology",
        "Udder health and mastitis management",
        "Reproductive health and fertility",
        "Calf nutrition and development",
        "Body condition management",
        "Heat stress and metabolic health",
        "Sustainable dairy farming practices",
      ],
      cta: "Explore Large Animals Knowledge",
      image: { img: "farm_sheds", alt: "Open, tree-lined livestock sheds on a farm" },
    },
  },
  {
    id: "aqua",
    num: "05",
    name: "Aquaculture",
    short: "Aquaculture",
    speciesLabel: "Species",
    species: ["Fish", "Shrimp"],
    image: { img: "div_aqua", w: 1147, alt: "Aerial view of managed aquaculture ponds with aerators running" },
    icon: "p_aqua",
    solution: {
      title: "Healthy Aquatic Life. Sustainable Aquaculture Productivity.",
      body: [
        "HLPL’s aquaculture solutions focus on specialised nutritional supplementation and responsible farm management practices to support healthy growth and sustainable aquatic production.",
      ],
      challenges: [
        { name: "Mineral and nutritional supplementation", products: ["serimin-aqua"] },
        { name: "Feed utilisation and growth", products: ["serimin-aqua"] },
        { name: "Aquatic health support" },
        { name: "Environmental stress management" },
        { name: "Water quality management practices" },
        { name: "Fish and shrimp nutrition", products: ["serimin-aqua"] },
        { name: "Sustainable pond management" },
      ],
      cta: "Explore Aquaculture Solutions",
    },
    products: {
      title: "Specialised Aquaculture Nutrition",
      categories: ["Mineral and nutritional supplementation"],
      portfolioLabel: "Featured product",
      cta: "Explore Aquaculture Products",
      image: { img: "hero_aqua", alt: "Aerial view of aerated aquaculture ponds" },
    },
    knowledge: {
      topics: [
        "Fundamentals of fish and shrimp farming",
        "Aquaculture nutrition",
        "Importance of mineral supplementation",
        "Pond preparation and management",
        "Water quality parameters",
        "Feed efficiency and growth",
        "Environmental stress management",
        "Sustainable aquaculture practices",
        "Emerging aquaculture technologies",
      ],
      cta: "Explore Aquaculture Knowledge",
      image: { img: "hero_aqua", alt: "Aerial view of aerated aquaculture ponds" },
    },
  },
];

// ---------------------------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------------------------

// "available" = existing product; "upcoming" = shown with a "Launching soon" label.
// TODO: HLPL to confirm each status. Per the brief, upcoming products go live only after management approval.
export type ProductStatus = "available" | "upcoming";
export type Form = "Powder" | "Liquid" | "Gel";

export type Product = ProductDetail & {
  id: string; // also the URL slug: /products/<id>/
  vertical: VerticalKey;
  alsoIn?: VerticalKey[]; // also listed under these verticals
  name: string;
  category: string; // one of the vertical's product categories
  form?: Form;
  status: ProductStatus;
  img?: string; // original packaging image; falls back to the vertical's generic visual
  pair?: string; // the same product in its other formulation (powder <-> liquid)
  external?: string; // more information on another site (SERICARE)
};

// Existing product: packaging image + detail content from productDetails.ts
const P = (id: string, vertical: VerticalKey, name: string, category: string, form: Form | undefined, extra: Partial<Product> = {}): Product => ({
  id,
  vertical,
  name,
  category,
  form,
  status: "available",
  img: `/images/products/${id}.webp`,
  ...DETAILS[id],
  ...extra,
});
// Upcoming product: name and category only, until approved documentation is available
const SOON = (id: string, vertical: VerticalKey, name: string, category: string, form?: Form, extra: Partial<Product> = {}): Product => ({
  id,
  vertical,
  name,
  category,
  form,
  status: "upcoming",
  ...extra,
});

// Existing products: content and packaging images from sericare.com (see productDetails.ts).
// Upcoming products: names from the approved HLPL brief; published only after management approval.
export const PRODUCTS: Product[] = [
  // 01 Sericulture (SERICARE)
  P("poshan-seriboost-plus", "seri", "Poshan SeriBoost Plus", "Mulberry nutrition products", "Liquid"),
  P("sanitech-super", "seri", "SANITECH SUPER", "Rearing house disinfectants", "Liquid", { alsoIn: ["poultry"] }),
  P("sanitech", "seri", "SANITECH", "Rearing house disinfectants", "Liquid"),
  P("seriswachh-instant", "seri", "SeriSwachh Instant", "Rearing house disinfectants", "Powder"),
  P("serikleen", "seri", "Seri Kleen", "Hygiene and sanitation products", "Liquid"),
  P("vetcare-vijetha", "seri", "Vetcare Vijetha", "Bed disinfectants", "Powder"),
  P("ankush-vijetha-green", "seri", "Ankush Vijetha Green", "Bed disinfectants", "Powder"),
  P("vetcare-vijetha-supplement", "seri", "Vetcare Vijetha Supplement", "Bed disinfectants", "Powder"),
  P("vetcare-vijetha-forte", "seri", "Vetcare Vijetha Forte", "Bed disinfectants", "Powder"),
  P("vetcare-vijetha-supplement-plus", "seri", "Vetcare Vijetha Supplement Plus", "Bed disinfectants", "Powder"),
  P("sericare-green-plus", "seri", "Sericare Green Plus", "Bed disinfectants", "Powder"),
  P("sericare-uzinaash", "seri", "Sericare Uzinaash", "Rearing management products", "Powder"),
  P("serimore", "seri", "SeriMore", "Cocoon productivity support products", "Liquid"),
  P("seri-sampoorna", "seri", "Seri Sampoorna", "Cocoon productivity support products", "Liquid"),

  // 02 Agriculture & Horticulture
  P("vegboost-nutrisoil", "agri", "VegBoost Nutrisoil", "Multi-micronutrient fertilizers", "Powder"),
  P("vegboost", "agri", "VegBoost", "Multi-micronutrient fertilizers", "Liquid"),
  P("vegboost-chelated-mix", "agri", "VegBoost Chelated Mix", "Multi-micronutrient fertilizers", "Powder"),
  P("vegboost-b-20", "agri", "VegBoost B-20", "Single-micronutrient fertilizers", "Powder"),
  P("vegboost-npk", "agri", "VegBoost NPK", "Liquid fertilizers", "Liquid"),
  P("vegboost-calcium-nitrate-mg", "agri", "VegBoost Calcium Nitrate-Mg", "Liquid fertilizers", "Liquid"),
  P("vegboost-hume", "agri", "VegBoost Hume", "Plant biostimulants", "Liquid"),

  // 03 Poultry
  P("superquinol-os", "poultry", "SUPERQUINOL OS", "Antibacterial products", "Powder", { img: "/images/products/superquinol-60.webp" }),
  // no pack photo yet: shows the Poultry placeholder image until one is supplied
  P("superquinol-12-5", "poultry", "SUPERQUINOL 12.5% (Feed Grade)", "Antibacterial products", "Powder", { img: "", alsoIn: ["large"] }),
  P("triquinol-12-5", "poultry", "TRIQUINOL 12.5%", "Antibacterial products", "Powder"),
  P("super-g-powder", "poultry", "SUPER-G – Powder", "Gut health and performance supplements", "Powder", { pair: "super-g-liquid" }),
  SOON("super-g-liquid", "poultry", "SUPER-G – Liquid", "Gut health and performance supplements", "Liquid", { pair: "super-g-powder" }),
  P("vital-g", "poultry", "VITAL-G", "Specialised feed supplements", "Liquid"),
  P("vitaliv-powder", "poultry", "VITALIV – Powder", "Liver health supplements", "Powder", { pair: "vitaliv-liquid" }),
  P("vitaliv-liquid", "poultry", "VITALIV – Liquid", "Liver health supplements", "Liquid", { pair: "vitaliv-powder" }),
  P("vitalacid-dry", "poultry", "VITALACID DRY", "Acidifiers", "Powder", { pair: "vitalacid-liquid" }),
  P("vitalacid-liquid", "poultry", "VITALACID – Liquid", "Acidifiers", "Liquid", { pair: "vitalacid-dry" }),
  P("vitalytes", "poultry", "VITALYTES", "Electrolytes and stress management products", "Powder"),
  P("hl-stress-guard", "poultry", "HL-STRESS GUARD (AD3EC)", "Vitamins and minerals", "Liquid"),
  P("serizyme-polypro", "poultry", "SERIZYME POLYPRO", "Specialised feed supplements", "Powder"),
  P("serizyme-phytase-10000-ftu", "poultry", "SERIZYME PHYTASE 10000 FTU", "Specialised feed supplements", "Powder"),
  SOON("hl-aminoforte", "poultry", "HL-AMINOFORTE", "Amino acid supplements"),
  SOON("e-care-se", "poultry", "E CARE SE", "Vitamins and minerals"),
  SOON("e-sel-forte", "poultry", "E SEL FORTE", "Vitamins and minerals"),
  SOON("synlac-prime", "poultry", "SYNLAC PRIME", "Probiotics, prebiotics and postbiotics"),

  // 04 Large Animals
  P("vetmin-power-my", "large", "VETMIN POWER-MY", "Dairy productivity support products", "Powder"),
  P("serimin-diamond", "large", "SERIMIN DIAMOND", "Mineral mixtures and nutritional supplements", "Powder"),
  P("serizyme-rumin", "large", "SERIZYME RUMIN", "Feed efficiency supplements", "Powder"),
  P("seri-calci-gel", "large", "SERI-CALCI GEL", "Dairy productivity support products", "Gel"),
  SOON("nspp", "large", "NSPP – Nutri Sac Power Pack", "Rumen health supplements"),
  SOON("rumipro-npn", "large", "RUMIPRO NPN – Slow-Release Urea", "Protein and nitrogen supplementation"),

  // 05 Aquaculture
  P("serimin-aqua", "aqua", "SERIMIN AQUA", "Mineral and nutritional supplementation", "Powder"),
];

// ---------------------------------------------------------------------------------------------
// Knowledge Centre
// ---------------------------------------------------------------------------------------------

export const RESOURCE_FORMATS = [
  "Technical articles",
  "Scientific research publications",
  "Product brochures",
  "Technical data sheets",
  "Educational infographics",
  "Training and educational videos",
  "Frequently asked questions (FAQs)",
  "Field observations and validated case studies",
  "Webinars and expert presentations",
  "Industry news and developments",
  "Government schemes and official notifications",
  "Downloadable technical guides",
] as const;
export type ResourceFormat = (typeof RESOURCE_FORMATS)[number];

// Every published technical article carries these, wherever applicable (HLPL content standard).
export type Article = {
  format: ResourceFormat;
  vertical: VerticalKey;
  title: string;
  text: string;
  img?: string;
  author?: string; // author or technical reviewer
  published?: string; // ISO date
  updated?: string; // ISO date
  href?: string; // article page or downloadable file; without it the card offers "Request"
  references?: { title: string; href?: string }[];
  products?: string[]; // related product ids
  reviewer?: string; // technical reviewer, when different from the author
  solutions?: { label: string; href: string }[]; // related solution areas
  sample?: boolean; // layout preview: flagged on the page until replaced with reviewed content
};

// TODO: replace with technically reviewed content from the CMS
export const ARTICLES: Article[] = [
  {
    // SAMPLE: shows every field of the HLPL article standard; replace with technically reviewed content before launch
    sample: true,
    format: "Technical articles",
    vertical: "seri",
    title: "Rearing House Hygiene and Disinfection: A Practical Guide for Silkworm Rearers",
    text: "Why a clean, disinfected rearing house matters, and the routine to follow before, during and after every crop.",
    img: "seri_tray",
    author: "HLPL Sericulture Technical Team",
    reviewer: "Technical Reviewer, SERICARE Division",
    published: "2026-11-18",
    updated: "2026-12-01",
    href: "/knowledge-centre/rearing-house-hygiene/",
    products: ["sanitech-super"],
    solutions: [
      { label: "Rearing house hygiene and disinfection", href: "/solutions/#seri" },
      { label: "Disease prevention through scientific rearing practices", href: "/solutions/#seri" },
    ],
    references: [
      { title: "Central Silk Board, Ministry of Textiles, Government of India", href: "https://csb.gov.in/" },
      { title: "Central Sericultural Research & Training Institute (CSRTI), Mysuru", href: "https://csrtimys.res.in/" },
      { title: "SERICARE: HLPL sericulture solutions", href: "https://www.sericare.com/" },
    ],
  },
  { format: "Product brochures", vertical: "agri", title: "VegBoost crop nutrition range", text: "Composition, crops and pack sizes for the full range.", published: "2026-10-22", img: "agri_rows", products: ["vegboost", "vegboost-npk"] },
  { format: "Training and educational videos", vertical: "poultry", title: "Biosecurity basics on a poultry farm", text: "Simple daily practices that keep disease out of the shed.", published: "2026-09-30", updated: "2026-11-05", img: "poultry_feeders" },
  { format: "Field observations and validated case studies", vertical: "aqua", title: "Mineral balance in pond culture", text: "Notes from our field team on water and feed management.", published: "2026-08-14", products: ["serimin-aqua"] },
];

// ---------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------

export const findVertical = (id: string) => VERTICALS.find((v) => v.id === id);
export const findProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
export const verticalOf = (p: Product) => findVertical(p.vertical)!;
export const productImage = (p: Product) => p.img || `/images/${verticalOf(p).icon}.webp`;
export const productSpecies = (p: Product) => p.species || verticalOf(p).species;
// a product's applications are the challenges it is mapped to
export const productApplications = (p: Product) =>
  verticalOf(p).solution.challenges.filter((c) => c.products?.includes(p.id)).map((c) => c.name);
export const productsFor = (c: Challenge) => (c.products || []).map(findProduct).filter((p): p is Product => !!p);
export const verticalProducts = (id: VerticalKey) => PRODUCTS.filter((p) => p.vertical === id || p.alsoIn?.includes(id));

// HLPL's five official business divisions, in display order (matches the vertical order: Sericulture,
// Agriculture & Horticulture, then the animal divisions, Aquaculture). Sericulture links out to the SERICARE website.
// Same order and names as the verticals: Sericulture, Agriculture & Horticulture, Poultry, Large Animals, Aquaculture.
export type FocusList = { label?: string; items: string[] };
export type Expertise = {
  slug: string;
  num: string;
  code?: string; // optional division short name shown before the title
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
    slug: "agriculture-horticulture",
    num: "02",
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
    areaIds: ["agri"],
  },
  {
    slug: "poultry",
    num: "03",
    name: "Poultry",
    title: "Poultry Division",
    tagline: "Better Nutrition. Better Health. Better Performance.",
    short: "Specialised nutritional and health-support products for poultry.",
    body: [
      "HLPL’s Poultry Division serves the poultry sector through specialised nutritional and health-support products.",
      "Our portfolio addresses important requirements including nutritional supplementation, gut health, feed efficiency, stress management, and overall animal performance.",
      "By combining product knowledge with practical field understanding, we aim to help poultry farmers, hatcheries, feed mills, veterinarians, and industry partners make informed decisions.",
    ],
    focus: [{ items: ["Nutritional Supplementation", "Gut Health", "Organic Acidifiers", "Stress Management", "Feed Support"] }],
    cta: "Explore Poultry",
    hero: "hero_poultry",
    alt: "Healthy broiler chickens on a commercial poultry farm",
    photo: { img: "div_health", w: 1147, alt: "Healthy broiler chickens in a well-ventilated commercial poultry house" },
    icon: "p_poultry",
    gallery: [
      { img: "poultry_flock", alt: "Healthy broiler chickens beside automatic feeders" },
      { img: "poultry_feeders", alt: "Feeder lines in a well-ventilated commercial poultry house" },
      { img: "eggs", alt: "Fresh eggs being sorted into trays" },
    ],
    tags: ["Broilers", "Layers", "Gut health"],
    areaIds: ["poultry"],
  },
  {
    slug: "large-animals",
    num: "04",
    name: "Large Animals",
    title: "Large Animals Division",
    tagline: "Better Nutrition. Healthier Herds. Sustainable Dairy Productivity.",
    short: "Supporting the well-being, nutrition and productivity of large animals through responsible solutions.",
    body: [
      "HLPL’s Large Animals Division supports the health, well-being and productivity of dairy cattle, buffaloes and other livestock through practical, responsible approaches.",
      "The division also addresses emerging animal welfare requirements by encouraging better care, appropriate management practices and solutions aligned with animal health and welfare priorities.",
      "Its specialised nutritional products support rumen health, milk production, mineral balance and feed efficiency.",
    ],
    focus: [
      { label: "Animal welfare", items: ["Animal Well-Being", "Responsible Animal Care", "Welfare-Oriented Solutions", "Knowledge & Awareness"] },
      { label: "Large animal nutrition", items: ["Ruminant Nutrition", "Dairy Support", "Mineral Supplementation", "Feed Efficiency"] },
    ],
    cta: "Explore Large Animals",
    hero: "cattle",
    alt: "A cow nuzzling her calf in an open pasture",
    photo: { img: "div_welfare", w: 1000, alt: "A healthy cow and her calf in a clean, open farm environment" },
    icon: "p_cattle",
    gallery: [
      { img: "farm_sheds", alt: "Open, tree-lined livestock sheds on a farm" },
      { img: "cattle", alt: "A cow nuzzling her calf in an open pasture" },
    ],
    tags: ["Animal well-being", "Dairy cattle", "Responsible care"],
    areaIds: ["large"],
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
    areaIds: ["aqua"],
  },
];


// Vertical product range pages: /products/<slug>/ (slugs never clash with product ids)
export const VERTICAL_SLUG: Record<VerticalKey, string> = {
  seri: "sericulture",
  agri: "agriculture-horticulture",
  poultry: "poultry",
  large: "large-animals",
  aqua: "aquaculture",
};
export const verticalPage = (id: VerticalKey) => `/products/${VERTICAL_SLUG[id]}/`;

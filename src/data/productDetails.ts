// Product detail content, keyed by product id (see PRODUCTS in catalog.ts).
// Source: the published product pages on sericare.com (HLPL's SERICARE division), December 2026.
// Only information shown there is used; nothing has been added. Field-trial tables are not reproduced
// (the brief does not allow publishing trial results). Items marked VERIFY need HLPL to confirm
// against the approved product documentation before launch.

export type Table = { caption?: string; head?: string[]; rows: string[][]; notes?: string[] };
export type Composition = { basis?: string; rows?: [string, string][]; items?: string[]; note?: string };

export type ProductDetail = {
  tagline?: string; // one-line descriptor shown under the name
  intro?: string; // product introduction
  highlights?: string[]; // short facts shown as chips in the header
  composition?: Composition;
  mode?: string[]; // scientific concept and mode of action
  features?: string[];
  benefits?: string[];
  indications?: string[];
  uses?: string[]; // recommended applications
  species?: string[]; // recommended species / crops (overrides the vertical's list)
  compare?: Table;
  preparation?: string[]; // method of preparation, in order
  dosage?: string[];
  dosageTables?: Table[];
  packs?: string[];
  storage?: string;
  shelfLife?: string;
  properties?: [string, string][];
  precautions?: string[];
  withdrawal?: string;
  brochure?: string;
  tds?: string;
  references?: { title: string; href?: string }[];
};

const BED_NOTES = [
  "* Dust when the worms are out of moult and before resumption of feed.",
  "** Dust after complete consumption of leaves, after bed cleaning, or after removing all eatable leaves left over in the bed.",
];

export const DETAILS: Record<string, ProductDetail> = {
  // ------------------------------------------------------------------ 01 Sericulture
  "poshan-seriboost-plus": {
    tagline: "A multi-nutrient foliar spray for improving quality and yield of the mulberry garden",
    intro: "Designed to support stronger mulberry growth, better leaf quality and improved cocoon yield through balanced foliar nutrition.",
    highlights: ["15–20% more leaf yield", "7 ml / litre dilution", "1 acre spray coverage"],
    species: ["Mulberry"],
    benefits: [
      "Provides macro and micro nutrients to the mulberry plant.",
      "Ensures faster absorption of nutrients by mulberry leaves.",
      "Improves overall mulberry plant growth and development.",
      "Helps with quality leaves and more yield in the mulberry garden.",
      "Improves the physiological condition of the mulberry plant and helps in photosynthesis and energy conversion.",
      "Enhances protein and carbohydrate content in mulberry leaves.",
      "An average of 15–20% more leaf yield can be harvested, producing good quality and quantity of cocoons.",
    ],
    preparation: ["Mix 7 ml of Poshan SeriBoost Plus in 1 litre of water, or 1 litre of Poshan SeriBoost Plus in 140 litres of water, and spray for 1 acre of mulberry garden."],
    dosage: [
      "Spray 25–30 days after pruning or leaf picking.",
      "For better results, spray during early morning or late evening hours.",
      "During the rainy season, if it rains within 6 hours of spraying, spray again.",
    ],
  },

  "sanitech-super": {
    tagline: "A powerful, versatile, safe and user-friendly disinfectant for poultry farms – one disinfectant all around the farm",
    highlights: ["Stabilised chlorine dioxide 40,000 ppm", "Kills pathogens in 10–30 min"],
    species: ["Poultry farms", "Silkworm rearing houses"],
    composition: { items: ["Stabilised chlorine dioxide (40,000 ppm) with activator crystals"] },
    features: [
      "A highly concentrated, robust, novel disinfectant.",
      "Extremely versatile; used in every step of modern biosecurity programmes.",
      "Replaces traditional, more dangerous chemicals while preserving full broad-spectrum efficacy.",
    ],
    uses: [
      "Drinking water sanitation",
      "Live spray – spray into the shed while the birds are still present",
      "Washing poultry meat in the processing terminal (wash not requiring flush water)",
      "Foot and wheel dips",
      "Fogging and aerial disinfection",
    ],
    benefits: [
      "Effective against all pathogens of poultry.",
      "All pathogens are killed within 10–30 minutes of spray.",
      "Non-corrosive in solution and safe for metallic equipment.",
      "Developed to be effective under soiled conditions and on porous surfaces.",
      "No irritating pungent odour.",
      "100% assured disinfection.",
      "Less solution is required per square metre of floor area, hence cost-effective.",
    ],
    // Preparation, dosage and packs: HLPL printed product brochure (SANITECH SUPER page), December 2026.
    preparation: [
      "Mix the activator crystals with 500 ml SANITECH SUPER.",
      "Allow to activate for 5 minutes. The activated solution is the stock solution used in the dosage table.",
    ],
    dosageTables: [
      {
        caption: "Dosage (activated solution per litre of water)",
        head: ["Application", "Activated solution per litre of water"],
        rows: [
          ["Drinking water", "0.5 ml"],
          ["During viral and bacterial outbreaks", "1 ml"],
          ["Fogging / presence of birds", "0.5 ml"],
          ["Hatchery and equipment spraying", "12.5 ml"],
          ["Foot dipping", "12.5 ml"],
        ],
      },
    ],
    packs: ["500 ml", "5 L can", "200 L drum"],
    precautions: ["Always dilute before use.", "Prepare fresh stock solution daily."],
  },

  sanitech: {
    tagline: "Stabilised chlorine dioxide (20,000 ppm) with activator crystals",
    highlights: ["Chlorine dioxide 20,000 ppm", "99.9% assured disinfection"],
    species: ["Silkworm rearing houses", "Rearing equipment"],
    composition: { items: ["Stabilised chlorine dioxide (20,000 ppm) with activator crystals"] },
    features: ["Versatile, powerful and user-friendly.", "Non-corrosive on metallic equipment.", "No irritating pungent odour."],
    benefits: [
      "Effective against all pathogens of silkworm.",
      "All pathogens are killed within 10–30 minutes of spray.",
      "Less solution is required per m² of floor area, hence cost-effective.",
      "99.9% assured disinfection and lower residual effect after use.",
    ],
    preparation: [
      "Cut open the 100 g activator packet and pour it into the bucket or drum.",
      "Add 500 ml Sanitech (liquid) to the same bucket or drum and leave it for 5 minutes.",
      "Mix the prepared solution with 19.5 litres of water.",
      "The prepared 500 ppm solution is now ready for spraying.",
    ],
    uses: [
      "Clean the rearing house and spray Sanitech before the commencement of every crop.",
      "Disinfection of rearing equipment.",
      "Use 10% of the usable solution to disinfect the outside of the rearing house.",
    ],
    dosage: ["Spray the Sanitech solution to clean the rearing house and floor at 140 ml / sq. ft or 1.5 L / m² of floor area."],
  },

  "seriswachh-instant": {
    tagline: "Better than bleaching powder – instant chlorine disinfectant for rearing houses and equipment",
    highlights: ["Available chlorine > 90%", "100 g in 100 L water"],
    species: ["Silkworm rearing houses", "Rearing equipment"],
    compare: {
      head: ["Bleaching powder", "SeriSwachh Instant"],
      rows: [
        ["Available chlorine 30–32%", "Available chlorine > 90%"],
        ["Lower shelf life due to unstable nature", "Better shelf life"],
        ["High corrosion value", "Slow chlorine release, low corrosion value"],
      ],
    },
    features: [
      "Least corrosive at its usable concentration.",
      "Easily soluble in water.",
      "No nozzle clogging of sprayers; economical to use.",
      "Non-hygroscopic and stable, as it is packed in sealed containers.",
    ],
    benefits: [
      "Versatile, powerful, user-friendly disinfectant for all types of rearing rooms and equipment.",
      "100% assured disinfection against all disease-causing pathogens.",
      "Maintains hygiene during rearing.",
    ],
    mode: ["Within 5–10 minutes of mixing with water, the solution releases its chlorine completely."],
    preparation: [
      "Add the entire contents (100 g) to 100 litres of water.",
      "Mix well until fully dissolved.",
      "Within 5–10 minutes, the solution releases chlorine completely.",
      "Use the prepared solution for washing or spraying rearing houses and equipment.",
    ],
    dosage: [
      "Soon after the harvest of cocoons, spray SeriSwachh Instant inside the cleaned rearing room.",
      "Two days before brushing or bringing chawki larvae, conduct a drenching spray inside the rearing house and on equipment at 1½ L / m² or 140 ml / sq. ft of floor area, plus 10% of the usable solution outside the rearing room.",
    ],
    packs: ["100 g"],
  },

  serikleen: {
    tagline: "Germicidal spray disinfectant, active against silkworm pathogens",
    species: ["Silkworm rearing houses", "Rearing equipment"],
    features: ["Simple and easy to apply as a spray.", "Cost-effective solution for routine disinfection."],
    benefits: [
      "Powerful germicidal spray disinfectant with high efficacy.",
      "Highly effective for daily maintenance of rearing hygiene.",
      "Helps reduce disease-causing pathogens and improves overall rearing hygiene.",
    ],
    uses: [
      "Disinfection of all types of rearing houses.",
      "Rearing equipment including trays, shoot rearing racks and tools.",
      "Buildings, floors, walls and surroundings.",
      "Hand and foot wash areas, to prevent contamination.",
    ],
    preparation: ["Dilute 6.7 ml of Seri Kleen in 1 litre of water, or 500 ml of Seri Kleen in 75 litres of water."],
    dosage: ["Spray Seri Kleen solution to clean the rearing room at 200 ml / m² of floor area."],
  },

  "vetcare-vijetha": {
    tagline: "Silkworm bed disinfectant powder for prevention of all silkworm diseases",
    species: ["Silkworm"],
    features: ["Can be used in all seasons."],
    indications: ["Prevention of grasserie, flacherie, muscardine, aspergillosis and pebrine diseases of silkworm."],
    benefits: ["Reduces larval mortality due to diseases.", "Fewer melted cocoons.", "More good cocoons.", "Improves cocoon yield.", "Fetches a higher price for cocoons."],
  },

  "ankush-vijetha-green": {
    tagline: "Effective and safe silkworm bed disinfectant powder",
    species: ["Silkworm"],
    features: ["Contains herbal ingredients.", "Eco- and user-friendly.", "No pungent odour."],
    indications: ["Prevention of grasserie, flacherie, muscardine, aspergillosis and pebrine diseases of silkworm."],
    benefits: ["Controls larval mortality due to diseases.", "Improves cocoon yield.", "More good cocoons."],
  },

  "vetcare-vijetha-supplement": {
    tagline: "Powder for prevention of fungal diseases (muscardine and aspergillosis)",
    species: ["Silkworm"],
    features: ["For use during the rainy and winter seasons.", "Eco- and user-friendly.", "No pungent odour."],
    indications: ["Assured and effective prevention of muscardine and aspergillosis."],
    benefits: ["Controls larval mortality due to diseases.", "Improves cocoon yield.", "More good cocoons."],
  },

  "vetcare-vijetha-forte": {
    tagline: "Silkworm body and rearing atmosphere disinfectant for preventing the spread of common rearing diseases",
    intro: "Vetcare Vijetha Forte is a silkworm body and rearing atmospheric disinfectant used to prevent the spread of all common diseases during rearing.",
    species: ["Silkworm"],
    features: ["Acts as both a bed disinfectant and a rearing atmospheric disinfectant.", "Can be used in all seasons and under all environmental conditions."],
    indications: ["Protects silkworms against flacherie, grasserie, thatte roga, muscardine and pebrine during young and late age instars."],
    benefits: ["Helps prevent the spread of diseases during silkworm rearing.", "Helps in spinning of silkworms, preventing loss and ultimately increasing cocoon yield."],
    preparation: ["Mix 100 g of Vetcare Vijetha Forte powder with 900 g of lime powder."],
    dosage: [
      "Dust the prepared powder on the silkworm body in between moults.",
      "Feed the silkworms 30 minutes after dusting.",
      "Use the prepared powder every alternate day.",
    ],
    packs: ["100 g"],
  },

  "vetcare-vijetha-supplement-plus": {
    tagline: "Concentrated powder for prevention of fungal diseases in silkworms",
    species: ["Silkworm"],
    features: [
      "Concentrated form, for better efficacy at a lower dosage.",
      "Mixed with lime powder before dusting for improved disease control.",
      "Convenient, economical 100 g pack, easy to store and use.",
    ],
    indications: [
      "Prevention of fungal diseases such as muscardine and aspergillosis in silkworms.",
      "Especially useful during the rainy and winter seasons, when fungal infections are common.",
    ],
    benefits: [
      "Helps maintain dry and hygienic rearing beds.",
      "Reduces larval mortality caused by fungal infections.",
      "Supports healthy larval growth and uniform development.",
      "Contributes to better cocoon quality and higher yield.",
    ],
    preparation: ["Mix 100 g of Vetcare Vijetha Supplement Plus powder with 1 kg of lime powder."],
    dosage: [
      "Dust the prepared powder on the silkworm body in between moults.",
      "Feed the silkworms 30 minutes after dusting.",
      "Use the prepared powder every alternate day.",
    ],
    dosageTables: [
      {
        caption: "Schedule of application (for 100 DFLs)",
        head: ["Silkworm growth stage", "Quantity per 100 DFLs"],
        rows: [
          ["After 1st moult*", "25 g + 250 g lime"],
          ["After 2nd moult*", "50 g + 500 g lime"],
          ["After 3rd moult*", "100 g + 1 kg lime"],
          ["After 4th moult*", "150 g + 1.5 kg lime"],
          ["After 4th day of 5th instar*", "250 g + 2.5 kg lime"],
          ["Total", "575 g + 5.75 kg lime"],
        ],
        notes: BED_NOTES,
      },
    ],
    packs: ["100 g"],
  },

  "sericare-green-plus": {
    tagline: "An effective herbal bed disinfectant for silkworms",
    species: ["Silkworm"],
    features: [
      "Herbal bed disinfectant – safe for silkworms and eco-friendly.",
      "Concentrated formulation for better efficacy with a lower quantity.",
      "No pungent smell, comfortable and safe for users.",
      "User-friendly application – easy dusting with lime using a thin cloth.",
      "Suitable for regular use during all rearing stages.",
    ],
    indications: ["Prevention of major silkworm diseases such as flacherie, grasserie, muscardine and pebrine."],
    benefits: [
      "Helps maintain clean, dry and hygienic rearing beds.",
      "Reduces disease incidence and improves larval health and survival rate.",
      "Supports better cocoon quality and higher yield.",
    ],
    dosage: [
      "Take the required quantity of Sericare Green Plus and lime (see table) in a thin cloth and dust uniformly over the silkworm body and rearing bed.",
      "Feed the silkworms 30 minutes after dusting.",
    ],
    dosageTables: [
      {
        caption: "Schedule of application (for 100 DFLs)",
        head: ["Growth stage", "Sericare Green Plus", "Lime"],
        rows: [
          ["After 1st moult*", "20 g", "60 g"],
          ["After 2nd moult*", "40 g", "120 g"],
          ["After 3rd moult*", "140 g", "420 g"],
          ["After 4th moult*", "360 g", "1100 g"],
          ["After 4th moult, 3rd day**", "400 g", "1200 g"],
          ["After 4th moult, 5th day**", "600 g", "1800 g"],
          ["Total", "1.56 kg", "4.7 kg"],
        ],
        notes: BED_NOTES,
      },
    ],
    packs: ["250 g"],
  },

  "sericare-uzinaash": {
    tagline: "An effective dust formulation to kill the eggs and young maggots of the uzi fly",
    species: ["Silkworm"],
    benefits: [
      "Kills the eggs laid by the uzi fly and young maggots in the rearing bed.",
      "Saves the crop from the proliferation and contamination of uzi fly.",
      "Healthy crop and increased cocoon yield.",
      "Good crop and better returns.",
    ],
    dosage: ["Dust as per the schedule below.", "Resume feeding 30 minutes after dusting."],
    dosageTables: [
      {
        caption: "Schedule of application (for 100 DFLs)",
        head: ["Moult", "Day of dusting", "Quantity per 100 DFLs"],
        rows: [
          ["2nd moult", "2nd day", "270 g"],
          ["3rd moult", "2nd and 4th day", "1080 g"],
          ["4th moult", "2nd, 3rd and 6th day", "3240 g"],
          ["Total", "", "4.59 kg"],
        ],
      },
    ],
    precautions: [
      "First dust Sericare Uzinaash on 15–20 silkworms on a trial basis. If there is no adverse effect, the powder can be used on the remaining silkworms.",
    ],
  },

  serimore: {
    tagline: "Silkworm growth promoter for the 5th instar",
    species: ["Silkworm"],
    benefits: [
      "Extends the larval feeding period by 12–16 hours compared with control batches.",
      "Increases cocoon yield by 10–20%.",
      "Increases profit for sericulture farmers by Rs. 2,000–2,500 per 100 DFLs.",
      "Increases cocoon filament length by 13–15%.",
    ],
    preparation: ["Dissolve the contents of one ampoule in 2.5 litres of drinkable water."],
    dosage: [
      "Spray topically on the silkworms 48 hours into the 5th instar.",
      "Ensure no leaf is left over while spraying.",
      "Give normal feeding 30 minutes after spraying.",
      "For better results, give less than the normal feed before spraying to ensure uniform application.",
    ],
    precautions: ["The worms should be even in size and free from diseases."],
  },

  "seri-sampoorna": {
    tagline: "For uniform maturation of silkworms",
    species: ["Silkworm"],
    features: ["Economical and user-friendly.", "Saves time and labour."],
    benefits: [
      "Helps uniform ripening of silkworms.",
      "Reduces the number of melted or defective cocoons.",
      "Helps get a uniform cocoon harvest and a better price.",
      "All worms mature within 18–24 hours of spraying and are ready for spinning.",
    ],
    preparation: ["For 50 DFLs, mix the entire contents of the ampoule with 2 litres of clean water."],
    dosage: [
      "When 3–5% of the worms have ripened, give a thin layer of feed uniformly.",
      "Spray the prepared solution on the feed or leaves.",
      "After 24 hours give normal feed and provide mountages.",
    ],
  },

  // ------------------------------------------------------------------ 02 Agriculture & Horticulture
  "vegboost-nutrisoil": {
    tagline: "Micronutrient mixture fertilizer (powder) for soil application",
    intro:
      "VegBoost Nutrisoil is scientifically blended with a mixture of micronutrients and other essential plant nutrients, and is mainly suitable for soil application. It supplies micronutrients that help improve the uptake of other nutrients, alleviates nutrient deficiencies, and improves the growth, yield and quality of all kinds of crops.",
    highlights: ["Grade IV – Karnataka State notified", "10 kg per acre"],
    species: ["Vegetables", "Flowers", "Fruit plants", "Tree plants"],
    composition: {
      basis: "Grade IV, black soils with alkaline reaction (soil application) – Karnataka State notified grade. Nutrient composition, % by weight",
      rows: [["Zinc", "10.00"], ["Iron", "5.00"], ["Manganese", "2.00"], ["Boron", "0.30"]],
    },
    benefits: [
      "Enhances absorption of sunlight and promotes photosynthesis.",
      "Ensures sustained release of minerals throughout the crop cycle.",
      "Higher and synergistic uptake of NPK with micronutrients.",
      "Helps in fruit setting.",
      "Improves quality of produce and yield.",
    ],
    dosage: [
      "Apply at the time of sowing, during planting or immediately after sowing.",
      "Vegetable and flower plants: 10 kg per acre for each crop, with NPK in instalments.",
      "Fruit plants: 80–100 g per plant, once or in instalments.",
      "Tree plants: 150–250 g per plant.",
      "Soil application: 10 kg per acre.",
      "Drip irrigation: 1–2 kg per acre.",
      "Foliar application: 3–4 g per litre of water.",
    ],
  },

  vegboost: {
    tagline: "Micronutrient mixture fertilizer (liquid) for foliar application",
    intro:
      "Macro and micro nutrients are essential for all crops for better growth and development. A micronutrient deficiency during the growth phase reduces the yield and quality of the produce. VegBoost meets the micronutrient requirement of plants, helps absorb other nutrients from the soil, and can be used on all kinds of crops to increase yield and quality.",
    highlights: ["Grade I – Karnataka State notified", "5 ml / litre"],
    species: ["All crops"],
    composition: {
      basis: "Foliar spray Grade I, black soil with alkaline reaction – Karnataka State notified grade. Nutrient composition, % by weight",
      rows: [["Zinc", "3.00"], ["Iron", "2.00"], ["Manganese", "1.00"], ["Boron", "0.50"]],
    },
    features: ["Compatible with commonly used pesticides and fungicides."],
    benefits: ["Improves nutrient uptake by plants from the soil.", "Reduces flower dropping.", "Improves fruit setting and quality of produce."],
    dosage: [
      "Add 5 ml VegBoost per litre of water, or 1 litre VegBoost in 200 litres of water per acre.",
      "Spray uniformly on both sides of the leaves.",
      "First spray: 25–30 days after sowing or transplanting.",
      "Repeat every 10–15 days up to harvest.",
      "Spray during morning or evening hours.",
    ],
  },

  "vegboost-chelated-mix": {
    tagline: "Chelated micronutrient mixture of iron, manganese, zinc and boron",
    intro: "A mixture of essential elements – iron, manganese, zinc and boron – containing the minerals necessary for overall growth in all kinds of crops.",
    highlights: ["EDTA-chelated", "Grade I – Karnataka State notified"],
    species: ["Paddy", "Cotton", "Chillies", "Sugarcane", "Vegetables", "Maize", "Groundnut", "Horticulture crops"],
    composition: {
      basis: "Grade I, black soil with alkaline reaction (foliar spray) – Karnataka State notified grade. Micronutrients, % basis",
      rows: [["Fe EDTA", "2.0%"], ["Mn EDTA", "1.0%"], ["Zn EDTA", "3.0%"], ["B", "0.5%"]],
    },
    mode: [
      "The micronutrients are chelated by special chelating agents, so their uptake is higher than with conventional micronutrients.",
      "Because of the chelating agent, the elements stay available to the plant over a longer period.",
    ],
    benefits: [
      "Provides balanced nutrients that take care of the crop’s nutritional requirements.",
      "Increases the resistance power of crops.",
      "Prevents damage due to pests and insects.",
      "Supplies essential micronutrients and prevents and corrects micronutrient deficiencies.",
    ],
    dosage: [
      "Foliar spray, 1st spray: 1–1.5 g per litre of water, 3–4 weeks after germination.",
      "Foliar spray, 2nd spray: 1–1.5 g per litre of water, 15–20 days after the first spray.",
      "Drip irrigation: 500 g to 1 kg per acre.",
    ],
    packs: ["100 g"],
  },

  "vegboost-b-20": {
    tagline: "Borate micronutrient fertilizer for soil and foliar application to correct boron deficiency",
    intro:
      "Boron deficiency is seen across India and affects the finishing and appearance of produce, particularly vegetables and fruits. Boron is an essential micronutrient that must remain available for uptake throughout the growth period. VegBoost B-20 is a water-soluble powder of boron (20%) for agriculture and horticulture crops, for foliar spray and drip application, and can be applied to all crops.",
    highlights: ["Boron 20%", "Water-soluble"],
    species: ["Vegetables", "Fruits", "Tea gardens", "Coffee", "Pulses", "Cash crops"],
    composition: { rows: [["Boron (B)", "20%"]] },
    benefits: [
      "Supports new cell formation and root development.",
      "Supports the formation of protein and amino acids.",
      "Enhances flower and fruit set.",
      "Increases growth and yield of all crops.",
      "Helps the plant stay green and healthy.",
    ],
    dosage: ["Foliar: 200–300 g per acre, or 1–1.5 g per litre of water (as per crop requirement).", "Drip application: 2–3 kg per acre."],
  },

  "vegboost-hume": {
    tagline: "Biostimulant – humates and fulvates 22%",
    intro: "Humic and fulvic acids extracted from a highly bio-active organic substrate, which inherently contain traces of several important plant growth promoting substances.",
    highlights: ["Humic and fulvic acids 22%"],
    composition: { rows: [["Humates and fulvates", "22%"]] },
    benefits: [
      "Improves the physical, chemical and biological properties of soil.",
      "Acts as a buffer to neutralise alkaline or acidic soils.",
      "Increases root growth and crop yield, and enhances natural defence.",
      "Helps in fast nutrient absorption.",
      "Protects plants from chlorosis.",
    ],
    dosage: ["Two soil applications at 1.25 L per hectare.", "Mode of application: drenching or foliar spray.", "Spraying schedule: once every 25–30 days."],
    packs: ["250 ml", "500 ml", "1 L", "5 L"],
  },

  "vegboost-npk": {
    tagline: "A suspension of NPK fortified with zinc and boron",
    highlights: ["N 11 · P 11 · K 8", "5–6 ml / litre"],
    species: ["All crops"],
    composition: {
      basis: "Composition, % by weight",
      rows: [
        ["Total nitrogen, min.", "11.0"],
        ["Urea nitrogen, min.", "7.2"],
        ["Ammoniacal nitrogen, max.", "3.0"],
        ["Water-soluble phosphorus (as P₂O₅), min.", "11.0"],
        ["Water-soluble potassium (as K₂O), min.", "8.0"],
        ["Zinc as Zn (Zn-EDTA), min.", "0.7"],
        ["Boron as B", "0.5–0.7"],
        ["pH (1% solution) at 20 °C", "7.0–8.0"],
      ],
    },
    features: ["Liquid form.", "Quick availability of nutrients."],
    benefits: ["Boron is essential for seed and fruit development.", "Increases crop growth and development.", "Corrects zinc and boron deficiency."],
    dosage: ["5–6 ml in 1 litre of water.", "Recommended for all crops."],
    packs: ["250 ml", "500 ml", "1 L", "5 L"],
  },

  "vegboost-calcium-nitrate-mg": {
    tagline: "A suspension of calcium nitrate fortified with magnesium",
    highlights: ["CaO 15% · MgO 2%", "4–7 ml / litre"],
    species: ["All crops"],
    composition: {
      basis: "Composition, % by weight",
      rows: [
        ["Total nitrogen, min.", "10.0"],
        ["Nitrate nitrogen, min.", "8.5"],
        ["Water-soluble calcium as CaO, min.", "15.0"],
        ["Water-soluble magnesium as MgO, min.", "2.0"],
        ["Total chloride as Cl, max.", "2.5"],
        ["pH (1% solution) at 20 °C", "8.0–9.0"],
      ],
    },
    mode: ["The synergistic combination of calcium and magnesium with nitrates promotes healthy vegetative growth, strong fruit setting and quality fruit growth."],
    benefits: ["Helps build healthy cell walls and high chlorophyll production.", "Prevents and cures magnesium deficiencies."],
    dosage: ["4–7 ml in 1 litre of water.", "Recommended for all crops, from early flowering until the end of the fruit growth stage."],
    packs: ["250 ml", "500 ml", "1 L", "5 L"],
  },

  // ------------------------------------------------------------------ 03 Poultry
  "vitalacid-liquid": {
    tagline: "A synergistic combination of broad-spectrum organic acids and essential oils",
    species: ["Broilers", "Breeders", "Layers"],
    composition: {
      items: ["Phosphoric acid", "Lactic acid", "Citric acid", "Formic acid", "Tartaric acid", "Copper", "Emulsifiers", "Essential oils", "DM water"],
    },
    mode: ["Lowers the pH of the feed, gut and microbial cytoplasm."],
    features: ["Water-soluble and easy to administer through drinking water.", "Does not interfere with any medication or coccidiostats."],
    indications: [
      "To reduce Salmonella, Campylobacter and E. coli contamination.",
      "Inhibited growth caused by pathogenic intestinal microflora.",
      "Decreased growth, performance and resistance of the chicken.",
    ],
    benefits: ["Improves gut health with better performance.", "Improves feed conversion ratio, for better growth, body weight and egg production."],
    dosage: [
      "Broilers, breeders and layers: 0.25 ml per litre of drinking water for 3–5 days.",
      "During stress: 0.5 ml per litre of drinking water for 3–5 days.",
      "Or as directed by a veterinarian or animal nutritionist.",
    ],
    packs: ["5 L jar"],
  },

  "vitalacid-dry": {
    tagline: "An acidifier feed supplement for improved performance",
    highlights: ["3X triple-action formula", "1 kg / ton of feed"],
    composition: {
      basis: "3X triple-action formula of organic acids, essential oils and prebiotics",
      items: ["Propionic acid", "Lactic acid", "Citric acid", "Tartaric acid", "Formic acid", "Essential oils"],
    },
    benefits: [
      "Conservation of water and feed.",
      "Reduction in digestive problems.",
      "Control of bumble foot disease (pododermatitis).",
      "Reduction of mortality.",
      "Improved FCR and daily weight gain (DWG).",
      "Improved shell quality.",
    ],
    dosage: ["1 kg per ton of feed, or as directed by a veterinarian or animal nutritionist."],
    packs: ["25 kg bag"],
  },

  "vital-g": {
    tagline: "A liquid nutritional feed supplement for poultry",
    species: ["Broilers", "Breeders", "Layers", "Chicks"],
    composition: {
      basis: "Each ml contains",
      // VERIFY: the sericare.com table is misaligned for copper, zinc and cobalt; only unambiguous values are shown.
      rows: [
        ["Liquid methionine", "255.2 mg"],
        ["Lysine", "126.25 mg"],
        ["Magnesium", "1.19 mg"],
        ["Sodium", "0.92 mg"],
        ["Manganese", "0.77 mg"],
        ["Phosphorus", "0.31 mg"],
      ],
      note: "Also contains copper, zinc and cobalt.",
    },
    indications: [
      "Production failure related to nutritional deficiencies.",
      "Growth and stress problems.",
      "Low feed intake.",
      "Poor weight gain and productivity.",
      "Digestion problems.",
    ],
    benefits: [
      "Minimises losses during summer stress.",
      "Improves fertility and hatchability in breeders, and semen quality in males.",
      "Improves production, egg quality and shell quality.",
      "Helps overcome uneven chicks and leg weakness.",
      "Maintains nutritional continuity throughout the cycle.",
    ],
    dosage: [
      "Broilers, breeders and layers: 1–2 ml per litre of water.",
      "Chicks: 2–4 ml per litre of water.",
      "Or as directed by a veterinarian or animal nutritionist.",
    ],
    packs: ["5 L HDPE jar"],
  },

  "vitaliv-liquid": {
    tagline: "A safe liver booster tonic to optimise production in poultry",
    species: ["Broilers", "Breeders", "Layers"],
    composition: {
      basis: "Each 10 ml contains",
      rows: [
        ["Choline", "2000 mg"],
        ["Liver extract", "125 mg"],
        ["Yeast extract", "40 mg"],
        ["Inositol", "25 mg"],
        ["Niacin", "24 mg"],
        ["Copper", "10 mg"],
        ["Cobalt", "5 mg"],
        ["Vitamin B5 analog", "2.5 mg"],
        ["Thiamine", "2.5 mg"],
        ["Cyanocobalamin", "0.75 mg"],
      ],
    },
    indications: [
      "Liver damage due to aflatoxicosis and mycotoxicosis.",
      "Liver damage due to pathogen attack.",
      "Poor liver function and immune response.",
    ],
    benefits: [
      "Facilitates faster recovery from stress and diseases.",
      "Prevents production fluctuation and improves growth, FCR, fertility and hatchability.",
      "Improves liver function and enhances immunity.",
      "Provides additional nutrients in the form of choline, vitamins and key minerals.",
    ],
    dosage: [
      "Breeders and layers: 20–25 ml per 100 birds for 10 days.",
      "Broilers: 5–10 ml per 100 birds from the 2nd to the 6th week.",
      "Or as directed by a veterinarian or animal nutritionist.",
    ],
    packs: ["5 L jar"],
  },

  "vitaliv-powder": {
    tagline: "A safe liver booster to optimise production in poultry",
    species: ["Broilers", "Layers", "Breeders"],
    composition: {
      basis: "Each kg contains",
      rows: [
        ["Tricholine citrate", "1500 mg"],
        ["Protein hydrolysate", "100 mg"],
        ["Methyl donors", "66 mg"],
        ["Vitamin E", "20 mg"],
        ["Silymarin", "10 mg"],
        ["Inositol", "10 mg"],
        ["Zinc sulphate", "10 mg"],
        ["Betaine", "5 mg"],
        ["MSM", "5 mg"],
        ["Selenium", "7 mcg"],
        ["Biotin", "6 mcg"],
        ["Vitamin B12", "4 mcg"],
        ["Base enriched with liver stimulants", "Q.S."],
      ],
    },
    benefits: [
      "Facilitates faster recovery from stress and diseases.",
      "Maintains a healthy liver for better productivity, body weight gain and egg production.",
      "Improves overall performance through better digestion.",
      "Enhances liver function and boosts immunity.",
    ],
    dosage: ["Broilers and layers: 500 g to 1 kg per ton of feed.", "Breeders: 750 g to 1 kg per ton of feed.", "Or as recommended by a veterinarian."],
    packs: ["1 kg"],
  },

  vitalytes: {
    tagline: "Concentrated electrolyte replenisher with energy base for poultry and livestock, enhanced with chromium and mulberry isoprenoids",
    species: ["Broilers", "Layers", "Swine", "Horses", "Cattle"],
    composition: {
      basis: "Each kg contains",
      rows: [
        ["Sodium bicarbonate", "220 g"],
        ["Sodium chloride", "210 g"],
        ["Potassium chloride", "130 g"],
        ["Magnesium sulphate", "18.5 g"],
        ["Vitamin C", "12 g"],
        ["Sodium citrate", "10 g"],
        ["Sodium acid phosphate", "8 g"],
        ["Calcium lactate", "6 g"],
        ["Probiotics (Lactic acid sp. 3300 million)", "1 g"],
        ["Chromium", "0.4 g"],
        ["Phenolic mint compound", "Q.S."],
        ["Prostaglandin inhibitors", "Q.S."],
        ["Mulberry extract bioflavonoid", "Q.S."],
        ["Energy base", "Q.S."],
      ],
    },
    indications: [
      "To combat heat stress and improve performance in poultry and livestock.",
      "Any type of stress across all seasons, and dehydration.",
    ],
    benefits: [
      "Enhances immunity and intestinal microflora function.",
      "Maintains production performance and reduces mortality.",
      "Provides immediate energy and maintains DEB.",
    ],
    dosageTables: [
      {
        head: ["Animal / category", "Recommended usage and dosage"],
        rows: [
          ["Broiler / layer", "1 g per litre of water during high temperature for 3–5 days, or 1 kg per ton of feed"],
          ["Swine", "2 kg per ton of sow feed"],
          ["Fattening pigs", "1.5 kg per ton of feed"],
          ["Horse", "100 g per day"],
          ["Cattle", "75 g per day"],
        ],
        notes: ["During severe dehydration, the dose can be increased as per the nutritionist’s advice."],
      },
    ],
    packs: ["1 kg"],
  },

  "super-g-powder": {
    tagline: "Natural immune booster and growth promoter",
    intro: "Super G contains high-altitude mushrooms known for enhancing immunity.",
    highlights: ["250 g / ton of feed"],
    species: ["Broilers", "Layers", "Breeders"],
    composition: { items: ["Blend of high-altitude Himalayan mushroom extract and essential oils found in garlic"] },
    mode: [
      "Its immune-boosting capacity comes from β-D-glucan polysaccharides, along with branched-chain amino acids such as leucine, isoleucine and valine, which undergo extra-hepatic metabolism.",
      "Combined with nucleotides, these components provide a high level of immune support.",
    ],
    benefits: [
      "Improves the immunity of birds.",
      "Reduces stress, especially during the peak production period in breeders.",
      "Improves weight gain and FCR.",
      "Reduces mortality and morbidity.",
      "No residues in meat.",
    ],
    dosage: ["250 g per ton of feed."],
    packs: ["1 kg"],
  },

  "hl-stress-guard": {
    tagline: "AD3EC – vitamin, selenium and amino acid supplement for stress",
    species: ["Broilers", "Layers", "Breeders", "Cattle and buffalo", "Goat, sheep and pig"],
    composition: {
      basis: "Each kg contains",
      rows: [
        ["Vitamin A palmitate", "250,000 IU"],
        ["Vitamin D3", "25,000 IU"],
        ["Vitamin E acetate", "500 mg"],
        ["Vitamin C", "450 mg"],
        ["Vitamin B12", "100 mcg"],
        ["Selenium", "50 mcg"],
        ["L-Lysine", "25 mg"],
        ["DL-Methionine", "10 mg"],
      ],
    },
    benefits: [
      "Reduces stress due to vaccination, deworming, transportation and debeaking.",
      "Improves growth, production, fertility and hatchability.",
      "Improves laying performance reduced by intense heat, illness, cold or cage fatigue.",
      "Improves bone and eggshell quality.",
    ],
    dosageTables: [
      {
        caption: "Poultry – in drinking water, per 100 birds",
        head: ["Category", "Dose"],
        rows: [
          ["Broilers, layers and breeders", "20 ml"],
          ["Starters", "5–10 ml"],
          ["Chicks and growers", "10–15 ml"],
          ["Finishers", "10–15 ml"],
        ],
      },
      {
        caption: "Large animals – per animal",
        head: ["Species", "Dose"],
        rows: [
          ["Cow and buffalo", "20–40 ml"],
          ["Goat, sheep and pig", "10–20 ml"],
        ],
        notes: ["Or as recommended by a veterinarian."],
      },
    ],
    packs: ["1 L"],
  },

  // Source: HLPL printed product brochure (SuperQuinol OS page), December 2026.
  "superquinol-os": {
    tagline: "Four-way growth promoter with Salmonella and Clostridium countering factors – antibiotic free gut ecology modifier",
    intro:
      "SuperQuinol OS is a blend of potentiated chlorohydroxyquinoline, organic acid salts and mannan oligosaccharides. The product is designed specifically to eliminate Clostridia and Salmonella species, apart from other pathogens. A unique product that promotes growth through its four-way action.",
    highlights: ["Antibiotic free", "55% pCHQ", "Gut ecology modifier", "3-day withdrawal"],
    species: ["Broilers", "Layers"],
    composition: {
      rows: [
        ["Potentiated chlorohydroxyquinoline (pCHQ)", "55%"],
        ["Acidifiers", "2.5%"],
        ["MOS (mannan oligosaccharides)", "2.5%"],
      ],
    },
    mode: [
      "Better chelating action by potentiated chlorohydroxyquinoline (pCHQ).",
      "Higher lipophilicity ensures better access to the active metallic prosthetic sites of respiratory enzymes in pathogenic microbes.",
      "The increased bioavailability ensures effective arrest of respiration of pathogenic microbes.",
      "Organic acid salts disrupt amino acid metabolism in pathogenic species.",
      "The large surface area and anchor points in MOS provide attachment sites for gram-negative bacteria, minimising enteric infections.",
    ],
    features: [
      "Broader spectrum of antibacterial activity of pCHQ compared with normal chlorohydroxyquinoline (CHQ).",
      "pCHQ has shown very high activity against Salmonella.",
      "A lower dose controls higher E. coli contamination than the higher CHQ dose required under similar conditions.",
    ],
    benefits: [
      "Improves weight gain and FCR.",
      "Regulates intestinal pH.",
      "Reduces mortality.",
      "Minimises wet droppings.",
      "Maintains gut integrity.",
      "Controls diarrhoea by slowing intestinal motility.",
    ],
    dosage: ["Broilers and layers: 100 g per ton of feed for growth promotion."],
    packs: ["1 kg bag", "25 kg bag"],
    precautions: ["Even at double dose, SuperQuinol does not leave traces in blood plasma or muscle tissue, and is safe for dressed birds."],
    withdrawal: "Suggested withdrawal period for CHQ: 3 days prior to slaughter.",
  },

  "serizyme-polypro": {
    tagline: "Cocktail enzyme for non-starch polysaccharide digestion",
    intro:
      "Serizyme Polypro is a unique enzyme blend of amylase, cellulase, xylanase, beta-glucanase, phytase, pectinase and protease, designed to hydrolyse the non-starch polysaccharides (NSPs) present in feed.",
    highlights: ["7-enzyme blend", "200–400 g / ton of feed"],
    species: ["Broilers", "Layers"],
    composition: {
      basis: "Enzyme activity",
      rows: [
        ["Amylase", "Not less than 2700 AAU/g"],
        ["Protease", "Not less than 1200 AAPU/g"],
        ["Xylanase", "Not less than 750 AXU/g"],
        ["Cellulase", "Not less than 525 ACU/g"],
        ["Beta-glucanase", "Not less than 375 ABU/g"],
        ["Pectinase", "Not less than 200 APU/g"],
        ["Phytase", "Not less than 75 APPU/g"],
      ],
    },
    mode: [
      "Hydrolyses the non-starch polysaccharides (NSPs) in feed, improving digestion and energy availability.",
      "Supports better utilisation of nutrients such as protein, calcium and phosphorus in the feed.",
      "Helps digest high-molecular-weight beta-glucans in grain and cereal-based feeds.",
    ],
    benefits: [
      "Improves body weight and feed utilisation.",
      "Improves nutrient availability and mineral absorption.",
      "Promotes better growth and overall performance.",
      "Enhances digestive efficiency in birds.",
      "Increases egg production and reduces eggshell breakage.",
      "Improves FCR in broilers.",
      "Improves the total energy content of the feed.",
    ],
    dosage: [
      "200–400 g per ton of feed, or as directed by a veterinarian or animal nutritionist.",
      "The dose varies depending on whether the enzyme is used alone or in combination with other enzymes in the feed formulation.",
    ],
    storage: "Store under cool and dry conditions below 20 °C. Protect from direct heat and sunlight.",
  },

  "serizyme-phytase-10000-ftu": {
    tagline: "Thermostable phytase feed enzyme for poultry and swine",
    intro: "Serizyme Phytase 10000 FTU is a high-quality feed enzyme with an activity of 10,000 phytase units per gram.",
    highlights: ["10,000 FTU / g", "Thermostable"],
    species: ["Poultry", "Laying birds", "Swine"],
    composition: { basis: "Each gram contains", rows: [["Phytase", "10,000 FTU"]] },
    mode: [
      "Breaks down phytate, a form of phosphorus in cereals and oilseed meals that animals cannot easily digest.",
      "Breaking down phytate releases usable phosphorus, improving nutrient absorption and feed efficiency.",
    ],
    benefits: [
      "Improves phosphorus utilisation from feed by 40–60%.",
      "Enhances absorption of minerals such as calcium, zinc, copper and magnesium.",
      "Improves utilisation of proteins, amino acids, starch and fats.",
      "Reduces the need for inorganic phosphorus (6–8 kg per ton of feed) and allows a reduction in dicalcium phosphate (DCP).",
      "Lowers phosphorus excretion, reducing environmental pollution.",
      "Helps reduce overall feed cost by improving nutrient efficiency.",
    ],
    dosage: ["Poultry: 50–75 g per ton of feed.", "Laying birds: 30–45 g per ton of feed.", "Or as directed by a veterinarian or animal nutritionist."],
    storage: "Store in a dry, cool place away from heat and direct sunlight.",
  },

  // Source: HLPL printed product brochure (SUPERQUINOL 12.5% Feed Grade page), December 2026.
  "superquinol-12-5": {
    tagline: "Chlorohydroxyquinoline 12.5% (feed grade)",
    intro:
      "SUPERQUINOL reduces the load of pathogenic bacteria in the feed and intestine. It slows down the motility of the gastrointestinal tract, so the transit time of the ingested feed gets longer, which leads to better digestion and absorption of nutrients.",
    highlights: ["Chlorohydroxyquinoline 12.5%", "Feed grade", "2-year shelf life"],
    species: ["Poultry", "Layers", "Swine", "Calves"],
    composition: { rows: [["Chlorohydroxyquinoline", "12.5%"], ["Excipients", "Q.S."]] },
    mode: [
      "Combines with the metallic prosthetic group of respiratory enzymes in the cytoplasmic membrane of organisms, depriving the cell of respiration and consequently destroying it.",
    ],
    benefits: [
      "Improves growth rate and feed conversion efficiency.",
      "Improves egg production in layers, with better egg grading.",
      "Helps overcome wet droppings and scour crop.",
      "Ensures better absorption of nutrients.",
    ],
    dosage: [
      "Mix uniformly throughout the feed.",
      "Poultry / swine, for growth promotion: 250–500 g per ton of feed.",
      "Calves: 10–15 g up to 50 kg body weight, or as recommended by a nutritionist or consultant.",
    ],
    properties: [
      ["Description", "Yellowish white to yellowish grey granular powder with a characteristic odour of cresol"],
      ["Moisture", "Not more than 2%"],
    ],
    packs: ["1 kg metallised poly pack", "25 kg metallised poly pack"],
    storage: "Store in a cool, dry place.",
    shelfLife: "2 years from the date of manufacture.",
    precautions: ["Keep the container tightly closed and away from light."],
  },

  "triquinol-12-5": {
    tagline: "Chlorohydroxyquinoline 12.5% (feed grade)",
    intro:
      "TRIQUINOL reduces the load of pathogenic bacteria in the feed and intestine. It slows down the motility of the gastrointestinal tract, so the transit time of the ingested feed is longer, leading to better digestion and absorption of nutrients.",
    highlights: ["Chlorohydroxyquinoline 12.5%", "2-year shelf life"],
    species: ["Poultry", "Swine", "Calves"],
    composition: { rows: [["Chlorohydroxyquinoline", "12.5%"], ["Excipients", "Q.S."]] },
    mode: [
      "Combines with the metallic prosthetic group of respiratory enzymes in the cytoplasmic membrane of organisms, depriving the cell of respiration and consequently destroying it.",
    ],
    benefits: [
      "Improves growth rate and feed conversion efficiency.",
      "Improves egg production in layers, with better egg grading.",
      "Helps overcome wet droppings and scour crop.",
      "Ensures better absorption of nutrients.",
    ],
    dosage: [
      "Mix uniformly throughout the feed.",
      "Poultry / swine, for growth promotion: 250–500 g per ton of feed.",
      "Calves: 10–15 g up to 50 kg body weight, or as recommended by a nutritionist or consultant.",
    ],
    properties: [
      ["Description", "Yellowish white to yellowish grey granular powder with a characteristic odour of cresol"],
      ["Moisture", "Not more than 2%"],
    ],
    packs: ["1 kg", "25 kg"],
    storage: "Store in a cool, dry place.",
    shelfLife: "2 years from the date of manufacture.",
    precautions: ["Keep the container tightly closed and away from light."],
    brochure: "/docs/triquinol-12-5-brochure.pdf",
  },

  // ------------------------------------------------------------------ 04 Large Animals
  "serimin-diamond": {
    tagline: "Organic chelated mineral complex for high-yielding animals",
    intro:
      "Bio-trace minerals designed for appropriate release in the rumen and intestine, fortified with bypass fat, bypass protein, macro minerals, vitamins and mulberry extract for high-yielding animals.",
    species: ["Cows", "Buffaloes", "Sheep", "Goats"],
    composition: {
      basis: "Each kg contains",
      rows: [
        ["Calcium", "150 g"],
        ["Bypass fat", "100 g"],
        ["Phosphorus", "75 g"],
        ["Bypass protein", "48 g"],
        ["Zinc", "12 g"],
        ["Magnesium", "5.3 g"],
        ["Copper", "1.8 g"],
        ["Manganese", "1.5 g"],
        ["Iron", "1.5 g"],
        ["Iodine", "0.37 g"],
        ["Cobalt", "0.13 g"],
        ["Chromium", "0.040 g"],
        ["Selenium", "0.022 g"],
        ["Niacin", "500 mg"],
        ["Vitamin A", "1,600,000 IU"],
        ["Vitamin D3", "320,000 IU"],
        ["Vitamin E", "230,000 IU"],
      ],
      note: "Bypass methionine and mulberry extract optimised to the requirement of the animal.",
    },
    benefits: [
      "Enhances milk production.",
      "Improves lactometer reading and fat percentage.",
      "Provides essential trace minerals in both rumen and intestine.",
      "Improves hoof health and bone strength.",
      "Provides relief from stress.",
      "Stimulates growth and development.",
      "Improves fertility and reproductive performance.",
      "Builds resistance against infections.",
    ],
    dosage: ["Cow and buffalo: 15 g twice a day.", "Sheep and goat: 5 g per day."],
    packs: ["1 kg"],
  },

  "serizyme-rumin": {
    tagline: "Enzymatic feed supplement with probiotics, minerals and yeast for cattle",
    intro:
      "Serizyme Rumin is an enzymatic feed supplement enriched with probiotics, minerals, yeast and beneficial microbial strains, formulated to enhance the nutritional value of animal feed.",
    highlights: ["800–1000 g / ton of feed"],
    species: ["Dairy cattle"],
    composition: {
      rows: [
        ["Amylase", "20,000–22,000 u/g"],
        ["Lipase", "500–700 u/g"],
        ["Cellulase", "500–600 u/g"],
        ["Phytase", "100–150 u/g"],
        ["Xylanase", "80–100 u/g"],
        ["Protease", "45–60 u/mg"],
        ["Calcium", "400 mg/kg"],
        ["Zinc sulphate", "350 mg/kg"],
        ["Saccharomyces cerevisiae", "25 million CFU/g"],
        ["Lactobacillus sporogenes", "10 million CFU/g"],
      ],
    },
    mode: [
      "The enzymes break down feed components such as fibres, starch, xylans, beta-glucans and proteins.",
      "The probiotics support healthy gut flora and improve overall digestion and metabolism.",
      "Bacillus strains assist digestion and metabolic activity.",
    ],
    benefits: [
      "Helps break down the endosperm cell walls in feed grains and vegetable protein sources, improving nutrient availability.",
      "Supports protein breakdown, releasing more essential, easily digestible amino acids.",
      "Reduces the effect of anti-nutritional factors in feed and enhances overall nutritive value.",
      "Compensates for enzyme deficiencies that may occur in animals.",
      "Contributes to better feed conversion efficiency.",
      "Helps increase milk production and supports improvement in milk fat percentage.",
      "Probiotics help maintain a healthy, balanced gut microflora.",
      "Provides better mineral availability and overall nutritional benefits.",
    ],
    dosage: [
      "800–1000 g per ton of feed.",
      "Mix uniformly with the feed to ensure proper distribution and effectiveness.",
      "For better results, the enzyme solution can be sprayed on the feed and allowed to react for 4–8 hours. It may also be given in bolus form when required.",
    ],
    storage: "Store in a tightly closed container below 20 °C.",
  },

  "seri-calci-gel": {
    tagline: "Concentrated gel supplement for the post-calving period",
    intro: "Seri-Calci Gel is a concentrated gel supplement that provides essential nutrients to dairy animals, particularly beneficial during the post-calving period.",
    species: ["Dairy cows", "Buffaloes"],
    composition: {
      basis: "Each 100 g contains",
      rows: [
        ["Calcium", "6600 mg"],
        ["Phosphorus", "3400 mg"],
        ["Magnesium", "200 mg"],
        ["Shatavari extract", "200 mg"],
        ["Chromium", "5 mg"],
        ["Vitamin B12", "400 mcg"],
        ["Vitamin D3", "32,000 IU"],
      ],
      note: "Appropriate energy enhancers are added.",
    },
    indications: [
      "As an aid to normal contraction of the uterus and normal calving.",
      "As an aid to timely expulsion of the placenta.",
      "As an aid to prevent milk fever, hypocalcaemia and associated complications.",
      "To replenish calcium and phosphorus levels in the body.",
      "As an aid to increase milk yield.",
    ],
    dosage: [
      "Regular use (higher milk yield): one bottle per animal daily for 5–10 days, or as advised by the veterinarian.",
      "Prevention of milk fever: one bottle at the first sign or 6–12 hours before calving, and another 6–12 hours after calving. Repeat every 12 hours if required, or as directed by the veterinarian.",
    ],
    preparation: [
      "Remove the bottle seal before use.",
      "Hold the animal’s head in a normal to slightly elevated position.",
      "Gently insert the nozzle into the back of the mouth.",
      "Slowly squeeze the bottle to give the entire contents.",
    ],
    precautions: ["Do not give to animals that are unable to swallow."],
  },

  "vetmin-power-my": {
    tagline: "Milk yield booster for high-yielding cows and buffaloes",
    highlights: ["50–100 g per day"],
    species: ["Cows (10 L/day or more)", "Buffaloes (8 L/day or more)"],
    composition: {
      basis: "Each kg contains",
      rows: [
        ["Bypass protein", "220 g"],
        ["Bypass fat", "180 g"],
        ["Calcium", "120 g"],
        ["Phosphorus", "50 g"],
        ["Bypass NPN", "40 g"],
        ["Sulphur", "16 g"],
        ["Beta glucan", "10,000 mg"],
        ["Fructo-oligosaccharide", "10,000 mg"],
        ["Mannan oligosaccharide", "9200 mg"],
        ["Niacin", "6670 mg"],
        ["Grape polyphenol extract", "334 mg"],
        ["Biotin", "200 mg"],
        ["Vitamin A (coated)", "400,000 IU"],
        ["Vitamin D3 (coated)", "80,000 IU"],
        ["Vitamin E (coated)", "3334 IU"],
        ["Saccharomyces cerevisiae", "2.7 × 10¹¹ CFU"],
        ["Bacillus subtilis", "6.7 × 10¹⁰ CFU"],
        ["Bacillus licheniformis", "6.7 × 10¹⁰ CFU"],
        ["Aspergillus oryzae", "1.4 × 10⁸ CFU"],
        ["Lactobacillus sporogenes", "1.4 × 10⁸ CFU"],
      ],
      note: "The pack contains a spoon marked at approximately 50 g.",
    },
    benefits: [
      "Premium milk yield booster for dairy animals.",
      "Enriched with nutrients that help support mastitis prevention.",
      "Specially formulated for high-yielding cows and buffaloes.",
    ],
    dosage: ["Cattle / buffalo: 50–100 g per day (recommended for cows yielding 10 L/day and buffaloes yielding 8 L/day or more)."],
  },

  // ------------------------------------------------------------------ 05 Aquaculture
  "serimin-aqua": {
    tagline: "Mineral and vitamin feed supplement with methochelated trace elements",
    highlights: ["Methochelated trace minerals", "5 kg / ton of feed"],
    species: ["Fish", "Shrimp"],
    composition: {
      basis: "Each kg contains",
      rows: [
        ["Calcium", "12.5%"],
        ["Phosphorus", "9.5%"],
        ["Methochelated zinc", "6%"],
        ["Methochelated iron", "0.95%"],
        ["Methochelated manganese", "0.95%"],
        ["Methochelated copper", "0.76%"],
        ["Vitamin A", "150,000 IU"],
        ["Vitamin E", "10 IU"],
      ],
    },
    mode: ["Chelated trace elements enhance bioavailability, supporting immune defence and antioxidant protection."],
    benefits: [
      "Promotes better growth, improved body weight, and enhanced health and immunity.",
      "Improves stress tolerance and disease resistance.",
      "Environmentally friendly and promotes healthy planktonic growth.",
    ],
    dosage: ["5 kg per 1000 kg of feed (500 g per 100 kg of feed).", "Or as advised by an aquaculturist or veterinarian."],
    storage: "Store in a cool, dry place away from direct sunlight.",
  },
};

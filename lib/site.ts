/* ------------------------------------------------------------------
   Central site data — edit contact details HERE once and the whole
   site (nav, footer, WhatsApp buttons, quote form) updates.
   ------------------------------------------------------------------ */

export const CONTACT = {
  // TODO: replace with the real WhatsApp number in international format, digits only
  whatsapp: "919999999999",
  email: "amtreolenterprise@gmail.com",
  phoneDisplay: "+91 99999 99999",
  location: "Gujarat, India"
};

export function whatsappLink(message: string) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export type Product = {
  id:
    | "liner-bags"
    | "gusset-liner-bags"
    | "stretch-film"
    | "shrink-film"
    | "liner-tube"
    | "custom-industrial-films";
  name: string;
  tagline: string;
  description: string;
  varieties: string[];
  applications: string[];
  industries: string[];
  customization: string[];
};

export const PRODUCTS: Product[] = [
  {
    id: "liner-bags",
    name: "Liner Bags",
    tagline: "The inner layer your material trusts.",
    description:
      "Custom flat liner bags engineered to protect powders, granules, chemicals and food ingredients inside drums, bins, boxes and bulk containers — from filling to final dispatch.",
    varieties: ["Flat liners", "Drum liners", "Bin liners", "Box liners", "Heavy-duty liners"],
    applications: ["Drum lining", "Bin & box lining", "Moisture barrier", "Contamination control"],
    industries: ["Chemical", "Pharma", "Food Ingredients", "Agriculture"],
    customization: ["Size", "Micron", "Color", "Sealing style", "Packing style"]
  },
  {
    id: "gusset-liner-bags",
    name: "Gusset Liner Bags",
    tagline: "Side expansion. Better fitting. Bigger volume.",
    description:
      "Side-gusseted liners that expand to match container geometry — better fitting in drums, cartons and bulk bags, with more usable volume and cleaner corners.",
    varieties: ["Side gusset liners", "Bottom gusset liners", "Carton liners", "FIBC-fit liners"],
    applications: ["Carton lining", "Bulk bag lining", "Volume filling", "Shape-fit packing"],
    industries: ["Food Ingredients", "Chemical", "Agriculture", "Export Packaging"],
    customization: ["Gusset width", "Size", "Micron", "Color"]
  },
  {
    id: "stretch-film",
    name: "Stretch Film",
    tagline: "Lock the load. Ship with confidence.",
    description:
      "High-cling stretch films for pallet wrapping and dispatch stability — engineered stretch and puncture resistance so loads arrive the way they left.",
    varieties: ["Hand rolls", "Machine rolls", "Mini rolls"],
    applications: ["Pallet wrapping", "Load unitizing", "Dust & moisture cover", "Transit protection"],
    industries: ["Warehouse & Logistics", "FMCG", "Export Packaging", "Engineering"],
    customization: ["Width", "Micron", "Roll weight", "Core size"]
  },
  {
    id: "shrink-film",
    name: "Shrink Film",
    tagline: "Heat it once. Hold it tight.",
    description:
      "Shrink films for bottles, cartons and bundles — uniform shrink, strong seal and a tight professional finish for retail and industrial bundling.",
    varieties: ["Bottle bundle film", "Carton shrink film", "Printed-ready film"],
    applications: ["Water bottle bundling", "Carton collation", "Multi-pack bundling"],
    industries: ["Water Bottle / Beverage", "FMCG", "Food Ingredients"],
    customization: ["Width", "Micron", "Shrink ratio", "Color / clarity"]
  },
  {
    id: "liner-tube",
    name: "Liner Tube",
    tagline: "Continuous protection, on a roll.",
    description:
      "Blown-film liner tube supplied in roll form — cut and seal at your line for flexible liner lengths, converting and custom liner applications.",
    varieties: ["Lay-flat tube rolls", "Custom width tubes", "Colored tubes"],
    applications: ["On-line bag making", "Converting", "Custom-length liners"],
    industries: ["Converting", "Chemical", "Agriculture", "Textile"],
    customization: ["Lay-flat width", "Micron", "Color", "Roll length"]
  },
  {
    id: "custom-industrial-films",
    name: "Custom Industrial Films",
    tagline: "Your application. Your film. Engineered.",
    description:
      "Application-based films built to your specification — micron, width, color and additive options matched to your material, process and climate.",
    varieties: ["Barrier films", "Colored films", "UV-stabilized films", "Anti-static options"],
    applications: ["Surface protection", "Interleaving", "Wrapping", "Special applications"],
    industries: ["Engineering / Industrial Goods", "Textile", "Export Packaging"],
    customization: ["Micron", "Width", "Color", "Additive", "Application"]
  }
];

export const INDUSTRIES = [
  ["Chemical", "Liners and films with contamination control for powders, resins and intermediates."],
  ["Pharma", "Clean, consistent liner solutions supporting hygienic material handling."],
  ["Food Ingredients", "Food-contact-conscious liners for powders, spices, additives and blends."],
  ["Agriculture", "Weather-tolerant liners and films for seeds, feeds and produce."],
  ["Textile", "Protective films and liners for yarn, fabric rolls and garments."],
  ["Warehouse & Logistics", "Stretch films and covers for stable, protected dispatch."],
  ["Water Bottle / Beverage", "Shrink films for tight, professional bottle bundling."],
  ["FMCG", "Bundling and unitizing films for fast-moving consumer lines."],
  ["Export Packaging", "Dispatch-grade liners and films built for long transit."],
  ["Engineering / Industrial Goods", "Protective films for machined parts and components."]
] as const;

export const PROTECTION_SYSTEM = [
  ["Material Selection", "Grade selected around your product's chemistry, weight and handling."],
  ["Micron Control", "Thickness verified so every liner performs the same as the last."],
  ["Size Accuracy", "Cut-to-fit dimensions for your drum, box, carton or container."],
  ["Seal Strength", "Seals tested for load, drop and transit conditions."],
  ["Quality Check", "Layer-by-layer inspection before anything leaves the floor."],
  ["Dispatch COA", "Original Certificate of Analysis provided with every dispatch."]
] as const;

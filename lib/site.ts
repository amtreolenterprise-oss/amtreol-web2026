/* ------------------------------------------------------------------
   Central site data — edit contact details HERE once and the whole
   site (nav, footer, WhatsApp buttons, quote form) updates.
   ------------------------------------------------------------------ */

/* ══════════════════════════════════════════════════════════════════
   ⚠️  BUSINESS DETAILS — sab real info YAHI daalo (ek jagah, sab jagah).
   Placeholder values replace karne hain:
   - whatsapp: country code ke saath bina '+' (e.g. "919876543210")
   - phoneDisplay: dikhane layak phone number
   - address / addressLines: poora business address
   - hours: working hours
   ══════════════════════════════════════════════════════════════════ */

export const CONTACT = {
  whatsapp: "919999999999", // ← PLACEHOLDER: real WhatsApp number yahan daalo
  whatsappDisplay: "+91 99999 99999", // ← PLACEHOLDER
  email: "amtreolenterprise@gmail.com",
  phone: "+919999999999", // ← PLACEHOLDER: tel: ke liye
  phoneDisplay: "+91 99999 99999", // ← PLACEHOLDER
  location: "Gujarat, India",
  address: "Gujarat, India", // ← PLACEHOLDER: poora address
  addressLines: ["Amtreol Enterprise", "Gujarat, India"], // ← PLACEHOLDER
  hours: "Mon – Sat: 9:00 AM – 7:00 PM",
  responseTime: "Usually responds within 24 hours"
};

export function whatsappLink(message: string) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function telLink() {
  return `tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`;
}

export function mailLink(subject: string, body: string) {
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

/* ========================= COMPANY ========================= */

export const COMPANY = {
  name: "Amtreol Enterprise",
  legalName: "Amtreol Enterprise",
  tagline: "Beyond Bags. Engineered Industrial Protection.",
  description:
    "Gujarat, India based manufacturer of custom industrial packaging films — liner bags, gusset liner bags, stretch film, shrink film, liner tube and custom industrial films. ISO 9001:2015 certified, application-focused, custom production from 50 kg per size.",
  founded: "2020", // ← confirm karo (approx year)
  type: "Manufacturer",
  country: "India",
  region: "Gujarat",
  iso: {
    standard: "ISO 9001:2015",
    scope: "Quality Management System — Design & Manufacture of Flexible Packaging Films",
    certificateNumber: "CONFIRM-CERTIFICATE-NO", // ← PLACEHOLDER
    note: "Certificate available on request for verification."
  }
};

/* ========================= CERTIFICATIONS / COMPLIANCE ========================= */

export const CERTIFICATIONS = [
  {
    id: "iso-9001-2015",
    title: "ISO 9001:2015",
    type: "Quality Management System",
    description:
      "Certified quality management system covering design and manufacture of flexible packaging films — controlled processes, verified output, documented traceability."
  },
  {
    id: "coa",
    title: "Certificate of Analysis (COA)",
    type: "Dispatch-wise",
    description:
      "Original Certificate of Analysis provided with every dispatch — micron verification, quality test results and batch traceability."
  },
  {
    id: "custom-compliance",
    title: "Material Compliance Support",
    type: "Industry Documentation",
    description:
      "Industry Capability and Material Assurance documentation available on request for qualified inquiries, supporting your quality assurance requirements."
  }
];

/* ========================= SEO KEYWORDS ========================= */

export const KEYWORDS = [
  "liner bag manufacturer India",
  "gusset liner bag manufacturer Gujarat",
  "stretch film manufacturer India",
  "shrink film manufacturer Gujarat",
  "industrial packaging film manufacturer",
  "poly liner bag manufacturers India",
  "drum liner bags supplier",
  "FIBC liner bags manufacturer",
  "custom packaging films India",
  "ISO 9001 2015 certified packaging company",
  "plastic film manufacturing Gujarat",
  "industrial packaging supplier India",
  "liner tube manufacturer",
  "50 kg custom liner bags"
];

/* ========================= FAQS ========================= */

export type Faq = { question: string; answer: string };

export const FAQS: Faq[] = [
  {
    question: "What is the minimum order quantity at Amtreol Enterprise?",
    answer:
      "Our minimum custom production is 50 kg per size. This allows small and growing businesses to get custom-sized liner bags, gusset liners and films without being forced into large batch quantities."
  },
  {
    question: "Can you manufacture liner bags and films in custom sizes and micron?",
    answer:
      "Yes. Size, micron, color, sealing style and packing style are all customizable. Share your drum, box, carton or container dimensions and we will cut-to-fit your requirement."
  },
  {
    question: "Do you provide a Certificate of Analysis (COA)?",
    answer:
      "Yes. An original Certificate of Analysis is provided dispatch-wise with every order. It includes micron verification, quality test results and batch traceability."
  },
  {
    question: "Which industries do you supply packaging solutions to?",
    answer:
      "We serve chemical, pharma raw material, food ingredients, agriculture, textile & dye, warehouse & logistics, water bottle & beverage, FMCG, export packaging and engineering / industrial goods industries."
  },
  {
    question: "What products does Amtreol Enterprise manufacture?",
    answer:
      "We manufacture liner bags, gusset liner bags, stretch film, shrink film, liner tube and custom industrial films — all built around your material, process and industry requirements."
  },
  {
    question: "Can I send a sample photo of my current packaging?",
    answer:
      "Yes. Sample photos are accepted — send a photo of your current packaging after submitting an inquiry and we will use it to understand your exact requirement and recommend the right solution."
  },
  {
    question: "How can I request a quote?",
    answer:
      "Use the inquiry form on the website, WhatsApp us directly, or email us. Share your material type, size, micron and quantity and our team will respond with the right packaging solution and a clear quote."
  }
];

/* ========================= STATS (verifiable — no over-claiming) ========================= */

export const STATS = [
  { value: "6", label: "Product lines" },
  { value: "10+", label: "Industries served" },
  { value: "50 kg", label: "Custom minimum per size" },
  { value: "100%", label: "Dispatch-wise COA" },
  { value: "ISO 9001:2015", label: "Certified QMS" }
];

/* ========================= TESTIMONIALS (placeholder) =========================
   Real client reviews yahan daalo. Jab tak array khali hai, section
   website pe NAHI dikhega — isliye koi over-claim nahi hota. */

export type Testimonial = {
  name: string;
  company: string;
  quote: string;
};

export const TESTIMONIALS: Testimonial[] = [];

/* ========================= PRODUCTS ========================= */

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
  whatItIs: string;
  usedFor: string[];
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
      "Custom flat liner bags engineered to protect powders, granules, chemicals and food ingredients inside drums, bins, boxes and bulk containers.",
    whatItIs:
      "Flat polymer liner bags designed as the inner protective layer inside drums, bins, boxes and bulk containers. They create a direct barrier between your material and the outer packaging.",
    usedFor: [
      "Drum lining for powders and chemicals",
      "Bin and box lining for ingredients",
      "Moisture barrier during storage",
      "Contamination control in transit"
    ],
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
      "Side-gusseted liners that expand to match container geometry — better fitting in drums, cartons and bulk bags with more usable volume.",
    whatItIs:
      "Liner bags with folded side or bottom panels (gussets) that expand when filled, allowing the liner to conform to the container shape for a cleaner fit and more usable volume.",
    usedFor: [
      "Carton lining with full corner coverage",
      "Bulk bag lining with expanded volume",
      "Shape-fit packing for irregular containers",
      "Volume filling for large containers"
    ],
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
    whatItIs:
      "Cast or blown stretch film designed for pallet wrapping and load unitizing. Provides cling, puncture resistance and load stability during transit and warehouse storage.",
    usedFor: [
      "Pallet wrapping for dispatch stability",
      "Load unitizing for warehouse storage",
      "Dust and moisture cover during transit",
      "Transit protection for multi-layer stacking"
    ],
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
    whatItIs:
      "Polymer film that shrinks uniformly when heat is applied, creating a tight, tamper-evident bundle around bottles, cartons or multi-pack products.",
    usedFor: [
      "Water bottle and beverage bundling",
      "Carton collation for retail",
      "Multi-pack bundling for FMCG lines",
      "Shelf-ready packaging finish"
    ],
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
      "Blown-film liner tube supplied in roll form — cut and seal at your line for flexible liner lengths and custom applications.",
    whatItIs:
      "Continuous blown-film tube supplied in roll form. The production line cuts and seals the tube at custom lengths, enabling on-demand bag making and liner conversion.",
    usedFor: [
      "On-line bag making at your facility",
      "Converting into custom-length liners",
      "Continuous protection for conveyor systems",
      "Custom packaging applications"
    ],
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
    whatItIs:
      "Purpose-built films engineered to your exact specification. Micron, width, color and additive options are selected based on your material type, process conditions and climate requirements.",
    usedFor: [
      "Surface protection for machined parts",
      "Interleaving for layered storage",
      "Wrapping for industrial goods",
      "Special applications with custom additives"
    ],
    varieties: ["Barrier films", "Colored films", "UV-stabilized films", "Anti-static options"],
    applications: ["Surface protection", "Interleaving", "Wrapping", "Special applications"],
    industries: ["Engineering / Industrial Goods", "Textile", "Export Packaging"],
    customization: ["Micron", "Width", "Color", "Additive", "Application"]
  }
];

/* ========================= INDUSTRIES ========================= */

export type Industry = {
  name: string;
  tagline: string;
  need: string;
  description: string;
  recommendedProducts: string[];
  applications: string[];
  useCase: string;
};

export const INDUSTRIES: Industry[] = [
  {
    name: "Chemical",
    tagline: "Contamination control for powders, resins and intermediates.",
    need: "Chemical powders, resins and intermediates need contamination-free handling with reliable moisture barriers during storage and transit.",
    description:
      "Liner bags and films with contamination control for powders, resins and intermediates. Custom micron and size for chemical drum and container requirements.",
    recommendedProducts: ["Liner Bags", "Gusset Liner Bags", "Custom Industrial Films"],
    applications: ["Drum lining for resins", "Bin lining for powders", "Moisture barrier for intermediates", "Transit protection for chemicals"],
    useCase: "drum-liner"
  },
  {
    name: "Pharma Raw Material",
    tagline: "Clean, consistent liner solutions for hygienic material handling.",
    need: "Pharma raw materials require clean, consistent packaging that supports hygienic handling and documented quality traceability.",
    description:
      "Clean, consistent liner solutions supporting hygienic material handling. Custom sizing with COA support for documentation and traceability requirements.",
    recommendedProducts: ["Liner Bags", "Gusset Liner Bags"],
    applications: ["Clean drum lining", "Powder containment", "Hygienic bin lining", "Documented dispatch"],
    useCase: "bin-liner"
  },
  {
    name: "Food Ingredients",
    tagline: "Careful packaging for powders, spices, additives and blends.",
    need: "Food ingredients like powders, spices, additives and blends need careful handling with appropriate barrier protection during storage and transport.",
    description:
      "Conscious liners for powders, spices, additives and blends. Custom size, micron and color options for food ingredient packaging requirements.",
    recommendedProducts: ["Liner Bags", "Gusset Liner Bags", "Shrink Film"],
    applications: ["Spice drum lining", "Powder bin lining", "Ingredient carton lining", "Multi-pack bundling"],
    useCase: "box-liner"
  },
  {
    name: "Agriculture / Agro",
    tagline: "Liners and films for seeds, feeds and produce.",
    need: "Seeds, feeds and agricultural produce need durable packaging that handles variable storage conditions and bulk handling requirements.",
    description:
      "Durable liners and films for seeds, feeds and produce. Built for bulk handling, variable storage conditions and agricultural supply chains.",
    recommendedProducts: ["Liner Bags", "Gusset Liner Bags", "Liner Tube"],
    applications: ["Seed bag lining", "Feed bin lining", "Produce bag lining", "Bulk container protection"],
    useCase: "bin-liner"
  },
  {
    name: "Textile / Dye",
    tagline: "Protective films for yarn, fabric rolls and dye materials.",
    need: "Yarn, fabric rolls and dye materials need protective films that prevent moisture damage and contamination during storage and transit.",
    description:
      "Protective films and liners for yarn, fabric rolls and garments. Custom solutions for textile industry storage and dispatch needs.",
    recommendedProducts: ["Custom Industrial Films", "Stretch Film", "Liner Tube"],
    applications: ["Fabric roll wrapping", "Yarn bin lining", "Dye container lining", "Garment packaging"],
    useCase: "pallet-wrap"
  },
  {
    name: "Warehouse & Logistics",
    tagline: "Stretch films and covers for stable, protected dispatch.",
    need: "Warehouse operations need stable, protected dispatch with reliable pallet wrapping and load unitizing for safe storage and transit.",
    description:
      "Stretch films and covers for stable, protected dispatch. Load unitizing, pallet wrapping and transit protection for logistics operations.",
    recommendedProducts: ["Stretch Film", "Shrink Film", "Custom Industrial Films"],
    applications: ["Pallet wrapping", "Load unitizing", "Dust covers", "Transit protection"],
    useCase: "pallet-wrap"
  },
  {
    name: "Water Bottle / Beverage",
    tagline: "Shrink films for tight, professional bottle bundling.",
    need: "Water bottles and beverages need tight, professional bundling that holds through transport and looks shelf-ready.",
    description:
      "Shrink films for tight, professional bottle bundling. Uniform shrink, strong seal and clean finish for beverage industry packaging.",
    recommendedProducts: ["Shrink Film", "Stretch Film"],
    applications: ["Bottle bundle wrapping", "Multi-pack collation", "Shelf-ready bundling", "Transit wrapping"],
    useCase: "bottle-shrink"
  },
  {
    name: "FMCG",
    tagline: "Bundling and unitizing films for fast-moving consumer lines.",
    need: "Fast-moving consumer goods need efficient bundling and unitizing that keeps up with high-volume production and distribution.",
    description:
      "Bundling and unitizing films for fast-moving consumer lines. Stretch and shrink solutions for high-volume FMCG packaging operations.",
    recommendedProducts: ["Stretch Film", "Shrink Film"],
    applications: ["Product bundling", "Carton collation", "Pallet unitizing", "Retail display wrapping"],
    useCase: "pallet-wrap"
  },
  {
    name: "Export Packaging",
    tagline: "Dispatch-grade liners and films built for long transit.",
    need: "Export shipments face longer transit times, multiple handling points and variable climate conditions requiring robust packaging protection.",
    description:
      "Dispatch-grade liners and films built for long transit. Heavy-duty protection for export packaging with multi-layer defense.",
    recommendedProducts: ["Liner Bags", "Stretch Film", "Gusset Liner Bags", "Custom Industrial Films"],
    applications: ["Container lining", "Export carton protection", "Pallet wrapping for shipping", "Long-transit moisture barrier"],
    useCase: "pallet-wrap"
  },
  {
    name: "Engineering / Industrial Goods",
    tagline: "Protective films for machined parts and components.",
    need: "Machined parts and industrial components need surface protection that prevents scratches, corrosion and contamination during storage.",
    description:
      "Protective films for machined parts and components. Custom solutions for surface protection, interleaving and industrial goods packaging.",
    recommendedProducts: ["Custom Industrial Films", "Stretch Film", "Liner Bags"],
    applications: ["Surface protection for parts", "Interleaving for metal sheets", "Component wrapping", "Machine part lining"],
    useCase: "pallet-wrap"
  }
];

/* ========================= PROTECTION SYSTEM ========================= */

export const PROTECTION_SYSTEM = [
  ["Material Selection", "Grade selected around your product's chemistry, weight and handling."],
  ["Micron Control", "Thickness verified so every liner performs the same as the last."],
  ["Size Accuracy", "Cut-to-fit dimensions for your drum, box, carton or container."],
  ["Seal Strength", "Seals tested for load, drop and transit conditions."],
  ["Quality Check", "Layer-by-layer inspection before anything leaves the floor."],
  ["Dispatch COA", "Original Certificate of Analysis provided with every dispatch."]
] as const;

/* ========================= QUALITY CHECKS ========================= */

export const QUALITY_CHECKS = [
  { label: "Micron", status: "Verified", detail: "Thickness tested per batch" },
  { label: "Width", status: "Checked", detail: "Cut accuracy confirmed" },
  { label: "Size", status: "Accurate", detail: "Dimension match verified" },
  { label: "Seal", status: "Tested", detail: "Load and drop tested" },
  { label: "Roll Weight", status: "Verified", detail: "Weight per specification" },
  { label: "Packing", status: "Standard", detail: "Packing method confirmed" },
  { label: "COA Support", status: "Available", detail: "Dispatch-wise documentation" }
] as const;

/* ========================= MANUFACTURING STEPS ========================= */

export const MANUFACTURING_STEPS = [
  {
    num: "01",
    title: "Material Selection",
    description: "Virgin polymer grade selected based on your product's chemistry, weight and handling requirements."
  },
  {
    num: "02",
    title: "Film Formation",
    description: "Selected granules are processed into engineered film with controlled micron across the full width."
  },
  {
    num: "03",
    title: "Roll Winding",
    description: "Film is wound into production rolls with consistent tension and edge alignment for conversion."
  },
  {
    num: "04",
    title: "Conversion",
    description: "Rolls are converted into liners, gusset bags, tubes and custom formats with tested seals."
  },
  {
    num: "05",
    title: "Quality Checks",
    description: "Micron, size and seal checks at every layer. Nothing ships unverified."
  },
  {
    num: "06",
    title: "Dispatch Documentation",
    description: "Packed, documented and dispatched with original COA — protection you can prove."
  }
] as const;

/* ========================= COMPANY STRENGTHS ========================= */

export const COMPANY_STRENGTHS = [
  {
    icon: "⚡",
    title: "Custom Size & Micron",
    description: "Exact dimensions and thickness tailored to your container and material requirements."
  },
  {
    icon: "🎨",
    title: "Color Options",
    description: "Custom colors available on request to match your material identification system."
  },
  {
    icon: "📦",
    title: "50 kg Each Size",
    description: "Minimum production from just 50 kg per size — no giant batch requirements."
  },
  {
    icon: "📸",
    title: "Sample Photo Accepted",
    description: "Send a photo of your current packaging to help us understand your exact need."
  },
  {
    icon: "✓",
    title: "COA Support",
    description: "Original Certificate of Analysis provided dispatch-wise for quality traceability."
  },
  {
    icon: "💬",
    title: "Technical Discussion",
    description: "Direct conversation about material grade, specifications and protection requirements."
  }
];

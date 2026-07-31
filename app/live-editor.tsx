"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import type { ProductSceneKey } from '@/components/3d/ProductScenes';

// Dynamic imports for 3D components
const Hero3D = dynamic(() => import("@/components/3d/Scenes").then(m => m.Hero3D), { ssr: false });
const ProductScene = dynamic(() => import("@/components/3d/Scenes").then(m => m.Product3D), { ssr: false });

type StringKeys<T> = { [K in keyof T]: T[K] extends string ? K : never }[keyof T];

type BrandEditable = {
  name: string;
  tagline: string;
  description: string;
  location: string;
};

type HeroEditable = {
  eyebrow: string;
  title: string;
  description: string;
  ctaPrimary: string;
  ctaSecondary: string;
};

type ProductEditable = {
  name: string;
  tagline: string;
  description: string;
  applications: string[];
  customization: string[];
};

type BrandConfig = BrandEditable & {
  contact: { whatsapp: string; email: string };
};

type HeroConfig = HeroEditable & {
  microProof: string[];
};

type ProductConfig = ProductEditable & {
  id: ProductSceneKey;
};

type MaterialTypeConfig = {
  id: string;
  label: string;
  icon: string;
  description: string;
  question: string;
  answer: string;
  products: string[];
};

type ProtectionPanel = [string, string];

type DocumentConfig = {
  id: string;
  title: string;
  description: string;
  type: string;
  availability: string;
  watermark?: string;
};

type InquiryFieldConfig = {
  id: string;
  label: string;
  type: string;
  required?: boolean;
  options?: string[];
  placeholder?: string;
};

type InquiryFormConfig = {
  title: string;
  description: string;
  fields: {
    required: InquiryFieldConfig[];
    optional: InquiryFieldConfig[];
  };
  cta: string;
  note: string;
};

type Config = {
  brand: BrandConfig;
  hero: HeroConfig;
  products: ProductConfig[];
  materialTypes: MaterialTypeConfig[];
  protectionSystem: ProtectionPanel[];
  documents: DocumentConfig[];
  inquiryForm: InquiryFormConfig;
};

// Default website configuration
const DEFAULT_CONFIG: Config = {
  brand: {
    name: "Amtreol Enterprise",
    tagline: "Engineered Industrial Protection",
    description: "Premium industrial packaging solutions designed for your specific material requirements.",
    location: "Gujarat, India",
    contact: {
      whatsapp: "919999999999",
      email: "amtreolenterprise@gmail.com"
    }
  },
  hero: {
    eyebrow: "INDUSTRIAL PROTECTION SYSTEMS",
    title: "Beyond Bags.\\nEngineered Industrial Protection.",
    description: "Application-based packaging solutions built around your material, process and industry requirements.",
    ctaPrimary: "Explore Products",
    ctaSecondary: "Tell Us Your Material",
    microProof: ["Custom Size", "Custom Micron", "Color Options", "50 kg Minimum"]
  },
  products: [
    {
      id: "liner-bags",
      name: "Liner Bags",
      tagline: "The inner layer your material trusts.",
      description: "Custom flat liner bags engineered to protect powders, granules, chemicals and food ingredients inside drums, bins, boxes and bulk containers.",
      applications: ["Drum lining for powders", "Bin lining for chemicals", "Moisture barrier", "Contamination control"],
      customization: ["Size", "Micron", "Color", "Sealing style"]
    },
    {
      id: "gusset-liner-bags",
      name: "Gusset Liner Bags",
      tagline: "Side expansion. Better fitting. Bigger volume.",
      description: "Side-gusseted liners that expand to match container geometry — better fitting in drums, cartons and bulk bags with more usable volume.",
      applications: ["Carton lining with full corner coverage", "Bulk bag lining", "Shape-fit packing", "Volume filling"],
      customization: ["Gusset width", "Size", "Micron", "Color"]
    },
    {
      id: "stretch-film",
      name: "Stretch Film",
      tagline: "Lock the load. Ship with confidence.",
      description: "High-cling stretch films for pallet wrapping and dispatch stability — engineered stretch and puncture resistance so loads arrive the way they left.",
      applications: ["Pallet wrapping for dispatch stability", "Load unitizing", "Dust and moisture cover", "Transit protection"],
      customization: ["Width", "Micron", "Roll weight", "Core size"]
    },
    {
      id: "shrink-film",
      name: "Shrink Film",
      tagline: "Heat it once. Hold it tight.",
      description: "Shrink films for bottles, cartons and bundles — uniform shrink, strong seal and a tight professional finish for retail and industrial bundling.",
      applications: ["Water bottle bundling", "Carton collation", "Multi-pack bundling", "Shelf-ready packaging"],
      customization: ["Width", "Micron", "Shrink ratio", "Color/clarity"]
    },
    {
      id: "liner-tube",
      name: "Liner Tube",
      tagline: "Continuous protection, on a roll.",
      description: "Blown-film liner tube supplied in roll form — cut and seal at your line for flexible liner lengths and custom applications.",
      applications: ["On-line bag making", "Converting into custom-length liners", "Continuous protection", "Custom packaging"],
      customization: ["Lay-flat width", "Micron", "Color", "Roll length"]
    },
    {
      id: "custom-industrial-films",
      name: "Custom Industrial Films",
      tagline: "Your application. Your film. Engineered.",
      description: "Application-based films built to your specification — micron, width, color and additive options matched to your material, process and climate.",
      applications: ["Surface protection", "Interleaving", "Wrapping", "Special applications"],
      customization: ["Micron", "Width", "Color", "Additive"]
    }
  ],
  materialTypes: [
    {
      id: "powder",
      label: "Powders & Granules",
      icon: "⚗️",
      description: "Chemical powders, pharmaceutical granules, food ingredients",
      question: "What protection does your powder or granule material require?",
      answer: "Powders and granules demand precise contamination control and moisture barriers. Our engineered liner solutions provide application-specific protection tailored to your material's unique characteristics.",
      products: ["Liner Bags", "Gusset Liner Bags", "Liner Tube"]
    },
    {
      id: "bottles",
      label: "Bottles & Consumer Products",
      icon: "💧",
      description: "Beverage bottles, retail packaging, consumer goods",
      question: "How should your bottles or consumer products be protected?",
      answer: "Bottles and consumer products require professional bundling that maintains integrity during transport while presenting a premium appearance.",
      products: ["Shrink Film", "Stretch Film"]
    },
    {
      id: "pallets",
      label: "Pallets & Bulk Shipments",
      icon: "📦",
      description: "Warehouse pallets, export shipments, industrial goods",
      question: "What load stability and protection does your pallet require?",
      answer: "Pallets and bulk shipments demand engineered load stability and transit protection. Our premium stretch films deliver superior cling, puncture resistance, and load containment.",
      products: ["Stretch Film", "Shrink Film"]
    },
    {
      id: "drums",
      label: "Drums & Industrial Containers",
      icon: "🛢️",
      description: "Chemical drums, food-grade bins, industrial containers",
      question: "What barrier protection does your drum or container need?",
      answer: "Industrial drums and containers require precision inner protection to prevent contamination and maintain material integrity.",
      products: ["Liner Bags", "Gusset Liner Bags"]
    },
    {
      id: "custom",
      label: "Specialized Applications",
      icon: "🔧",
      description: "Unique materials, climate-specific needs, specialized processes",
      question: "What specialized packaging solution do you require?",
      answer: "Specialized applications demand engineered solutions. Our custom industrial films can be precisely built to your exact specifications.",
      products: ["Custom Industrial Films"]
    }
  ],
  protectionSystem: [
    ["Material Selection", "Grade selected around your product's chemistry, weight and handling."],
    ["Micron Control", "Thickness verified so every liner performs the same as the last."],
    ["Size Accuracy", "Cut-to-fit dimensions for your drum, box, carton or container."],
    ["Seal Strength", "Seals tested for load, drop and transit conditions."],
    ["Quality Check", "Layer-by-layer inspection before anything leaves the floor."],
    ["Dispatch COA", "Original Certificate of Analysis provided with every dispatch."]
  ],
  documents: [
    {
      id: "icd",
      title: "Industry Capability Document",
      description: "Complete overview of Amtreol's manufacturing capability, product lines, and quality standards.",
      type: "Premium Documentation",
      availability: "Available on Request"
    },
    {
      id: "mad",
      title: "Material Assurance Document",
      description: "Technical specifications of raw materials, processing standards, and quality controls.",
      type: "Technical Documentation",
      availability: "Available on Request"
    },
    {
      id: "coa",
      title: "Certificate of Analysis",
      description: "Original COA provided dispatch-wise with every order. Includes micron verification and quality test results.",
      type: "Dispatch-wise Documentation",
      availability: "Original Document",
      watermark: "SAMPLE FORMAT — NOT ORIGINAL DOCUMENT"
    }
  ],
  inquiryForm: {
    title: "Tell us your material.\\nWe'll suggest the right protection.",
    description: "Share your basic requirements and we'll guide you through the right packaging solution.",
    fields: {
      required: [
        { id: "name", label: "Your Name", type: "text", required: true },
        { id: "mobile", label: "Mobile Number", type: "tel", required: true },
        { id: "product", label: "Product Required", type: "select", required: true, options: ["Liner Bags", "Gusset Liner Bags", "Stretch Film", "Shrink Film", "Liner Tube", "Custom Industrial Films"] }
      ],
      optional: [
        { id: "size", label: "Size (optional)", type: "text", placeholder: "e.g. 24 x 36 inch" },
        { id: "micron", label: "Micron (optional)", type: "text", placeholder: "e.g. 100 micron" },
        { id: "quantity", label: "Quantity (optional)", type: "text", placeholder: "e.g. 200 kg" },
        { id: "industry", label: "Industry (optional)", type: "text", placeholder: "e.g. Chemical" },
        { id: "message", label: "Message (optional)", type: "textarea", placeholder: "Any specific requirements or questions" },
        { id: "samplePhoto", label: "I have a sample photo to share (optional)", type: "checkbox" }
      ]
    },
    cta: "Send Inquiry",
    note: "Minimum custom production: 50 kg each size. Sample photos accepted — share after sending."
  }
};

// Live Editor Component
export default function LiveWebsiteEditor() {
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [activeProduct, setActiveProduct] = useState(0);
  const [, setFormData] = useState({
    name: "",
    mobile: "",
    product: config.products[0].name,
    size: "",
    micron: "",
    quantity: "",
    industry: "",
    message: "",
    samplePhoto: false
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editSection, setEditSection] = useState('');
  const [editValue, setEditValue] = useState('');

  // Update form when config changes
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      product: config.products[0].name
    }));
  }, [config]);

  // Save to localStorage for persistence
  useEffect(() => {
    const savedConfig = localStorage.getItem('amtreolConfig');
    if (savedConfig) {
      try {
        setConfig(JSON.parse(savedConfig) as Config);
      } catch {
        console.error("Error loading saved config");
      }
    }
  }, []);

  // Save config to localStorage
  const saveConfig = (newConfig: Config) => {
    setConfig(newConfig);
    localStorage.setItem('amtreolConfig', JSON.stringify(newConfig));
  };

  // Edit a specific section
  const startEditing = (section: string, value: string) => {
    setEditSection(section);
    setEditValue(value);
    setIsEditing(true);
  };

  // Apply changes
  const applyChanges = () => {
    try {
      if (editSection) {
        const newConfig = JSON.parse(JSON.stringify(config)) as Config;

        // Update the specific section
        if (editSection.startsWith('hero.')) {
          const key = editSection.split('.')[1] as keyof HeroEditable;
          if (key) {
            newConfig.hero[key] = editValue;
          }
        } else if (editSection.startsWith('brand.')) {
          const key = editSection.split('.')[1] as keyof BrandEditable;
          if (key) {
            newConfig.brand[key] = editValue;
          }
        } else if (editSection.startsWith('products[')) {
          const match = editSection.match(/\d+/);
          const index = match ? Number(match[0]) : NaN;
          const key = editSection.split('.')[1] as StringKeys<ProductEditable>;
          if (Number.isInteger(index) && key && newConfig.products[index]) {
            newConfig.products[index][key] = editValue;
          }
        }

        saveConfig(newConfig);
      }
      setIsEditing(false);
    } catch {
      alert("Error applying changes. Please check your input.");
    }
  };

  return (
    <div className="live-website">
      {/* Edit Mode Overlay */}
      {isEditing && (
        <div className="edit-overlay">
          <div className="edit-modal">
            <h3>Edit {editSection}</h3>
            <textarea
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              rows={10}
            />
            <div className="edit-actions">
              <button onClick={() => setIsEditing(false)}>Cancel</button>
              <button onClick={applyChanges} className="primary">Apply Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* 1. Cinematic 3D Hero Universe */}
      <section className="hero">
        <Hero3D />
        <div className="hero-content">
          <div className="eyebrow" onClick={() => startEditing('hero.eyebrow', config.hero.eyebrow)}>
            {config.hero.eyebrow} ✏️
          </div>
          <h1 onClick={() => startEditing('hero.title', config.hero.title)}>
            {config.hero.title.split('\\n').map((line, i) => (
              <span key={i}>{line}<br /></span>
            ))} ✏️
          </h1>
          <p className="lead" onClick={() => startEditing('hero.description', config.hero.description)}>
            {config.hero.description} ✏️
          </p>
          <div className="cta-group">
            <Link href="/products" className="button primary">
              {config.hero.ctaPrimary}
            </Link>
            <Link href="/contact" className="button">
              {config.hero.ctaSecondary}
            </Link>
          </div>
          <div className="micro-proof">
            {config.hero.microProof.join(' • ')}
          </div>
        </div>
      </section>

      {/* 2. Interactive Product Stage */}
      <section className="product-stage">
        <div className="section-header">
          <div className="eyebrow">What We Manufacture</div>
          <h2>Six engineered product lines.</h2>
          <p>Select any product to explore its 3D application.</p>
        </div>

        <div className="product-display">
          <div className="product-scene">
            <ProductScene id={config.products[activeProduct].id} />
          </div>

          <div className="product-info">
            <div className="product-header">
              <span className="product-num">0{activeProduct + 1}</span>
              <h3 onClick={() => startEditing(`products[${activeProduct}].name`, config.products[activeProduct].name)}>
                {config.products[activeProduct].name} ✏️
              </h3>
              <p className="product-tagline" onClick={() => startEditing(`products[${activeProduct}].tagline`, config.products[activeProduct].tagline)}>
                {config.products[activeProduct].tagline} ✏️
              </p>
            </div>

            <div className="product-application">
              <h4>Key Application</h4>
              <p onClick={() => startEditing(`products[${activeProduct}].applications[0]`, config.products[activeProduct].applications[0])}>
                {config.products[activeProduct].applications[0]} ✏️
              </p>
            </div>

            <div className="product-customization">
              <h4>Customization</h4>
              <div className="customization-tags">
                {config.products[activeProduct].customization.slice(0, 3).map((item, i) => (
                  <span key={i} className="custom-tag">{item}</span>
                ))}
              </div>
            </div>

            <Link href={`/products#${config.products[activeProduct].id}`} className="button primary">
              Explore {config.products[activeProduct].name} →
            </Link>
          </div>
        </div>

        <div className="product-navigation">
          {config.products.map((product, i) => (
            <button
              key={product.id}
              className={`nav-item ${i === activeProduct ? 'active' : ''}`}
              onClick={() => setActiveProduct(i)}
            >
              <span className="nav-num">0{i + 1}</span>
              <span className="nav-name">{product.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Edit Button */}
      <button className="edit-button" onClick={() => startEditing('hero.title', config.hero.title)}>
        ✏️ Quick Edit
      </button>

      {/* Permanent Link Indicator */}
      <div className="permanent-link">
        🔗 Permanent Link: https://amtreol-web2026.vercel.app
      </div>
    </div>
  );
}

// CSS Styles
const styles = `
/* ===== LIVE WEBSITE EDITOR ===== */
.live-website {
  font-family: 'Inter', sans-serif;
  color: #2d3748;
  background: #f5f7fa;
  line-height: 1.6;
  position: relative;
}

/* Visual System */
:root {
  --bg-1: #f5f7fa;
  --bg-2: #e7ecef;
  --bg-3: #d7e2e8;
  --text: #2d3748;
  --text-muted: #4a5568;
  --line: #cbd5e0;
  --panel: #ffffff;
  --accent: #7253a8;
  --accent-light: #8a6bb8;
}

/* Typography */
h1 { font-size: clamp(2.5rem, 6vw, 4.2rem); font-weight: 600; line-height: 1.1; }
h2 { font-size: clamp(1.8rem, 4.5vw, 2.8rem); font-weight: 600; line-height: 1.2; }
h3 { font-size: 1.4rem; font-weight: 500; line-height: 1.3; }
h4 { font-size: 1.1rem; font-weight: 500; line-height: 1.4; }
body { font-size: 1rem; line-height: 1.6; }
.eyebrow { font-size: 0.8rem; color: var(--accent); font-weight: 500; text-transform: uppercase; letter-spacing: 1px; }

/* Spacing System */
.section { padding: 120px 0; }
@media (max-width: 768px) { .section { padding: 72px 0; } }

/* Buttons */
.button {
  display: inline-block;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.2s ease;
  border: none;
  cursor: pointer;
}
.button.primary {
  background: var(--accent);
  color: white;
}
.button.primary:hover {
  background: var(--accent-light);
  transform: translateY(-2px);
}
.button {
  background: var(--panel);
  color: var(--text);
  border: 1px solid var(--line);
}
.button:hover {
  background: var(--bg-2);
  transform: translateY(-2px);
}

/* Hero Section */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
}
.hero-content {
  max-width: 600px;
  padding: 0 24px;
}
.hero h1 {
  font-size: clamp(2.5rem, 6vw, 4.2rem);
  font-weight: 600;
  margin: 24px 0;
}
.hero .lead {
  font-size: 1.1rem;
  color: var(--text-muted);
  margin-bottom: 32px;
}
.cta-group {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}
.micro-proof {
  font-size: 0.9rem;
  color: var(--text-muted);
}

/* Product Stage */
.product-stage {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}
.product-display {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  margin: 64px 0;
}
@media (max-width: 768px) {
  .product-display {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
.product-scene {
  height: 400px;
  background: var(--bg-2);
  border-radius: 16px;
  overflow: hidden;
}
.product-info {
  padding: 32px;
  background: var(--panel);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.05);
}
.product-header .product-num {
  display: block;
  font-size: 0.8rem;
  color: var(--accent);
  font-weight: 500;
  margin-bottom: 8px;
}
.product-header h3 {
  font-size: 1.8rem;
  font-weight: 600;
  margin-bottom: 8px;
  cursor: pointer;
}
.product-header h3:hover {
  text-decoration: underline;
}
.product-tagline {
  font-size: 1.1rem;
  color: var(--text-muted);
  margin-bottom: 24px;
  cursor: pointer;
}
.product-tagline:hover {
  text-decoration: underline;
}
.product-application,
.product-customization {
  margin-bottom: 24px;
}
.customization-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.custom-tag {
  background: var(--bg-2);
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 0.85rem;
  border: 1px solid var(--line);
}
.product-navigation {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 8px;
}
.product-navigation .nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 8px;
  cursor: pointer;
  white-space: nowrap;
}
.product-navigation .nav-item.active {
  background: var(--accent);
  color: white;
  border-color: var(--accent);
}
.nav-num {
  font-size: 0.8rem;
  font-weight: 500;
}

/* Edit Button */
.edit-button {
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 12px 24px;
  background: var(--accent);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  transition: all 0.2s ease;
}

.edit-button:hover {
  background: var(--accent-light);
  transform: translateY(-2px);
}

/* Edit Overlay */
.edit-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.edit-modal {
  background: white;
  padding: 24px;
  border-radius: 12px;
  width: 90%;
  max-width: 600px;
  max-height: 80vh;
  overflow: auto;
}

.edit-modal h3 {
  margin-top: 0;
  margin-bottom: 16px;
}

.edit-modal textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  font-size: 1rem;
  margin-bottom: 16px;
  min-height: 200px;
}

.edit-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.edit-actions button {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.edit-actions button.primary {
  background: var(--accent);
  color: white;
}

/* Permanent Link Indicator */
.permanent-link {
  position: fixed;
  bottom: 20px;
  left: 20px;
  padding: 8px 16px;
  background: var(--accent);
  color: white;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1000;
}
`;

// Add styles to document
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.innerHTML = styles;
  document.head.appendChild(styleElement);
}
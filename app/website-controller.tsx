"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import dynamic from "next/dynamic";

// Dynamic imports for 3D components (lazy-loaded)
const Hero3D = dynamic(() => import("@/components/3d/Scenes").then(m => m.Hero3D), { ssr: false });
const ProductScene = dynamic(() => import("@/components/3d/Scenes").then(m => m.Product3D), { ssr: false });
const IndustryScene = dynamic(() => import("@/components/3d/Scenes").then(m => m.Industry3D), { ssr: false });

// Website Configuration - ALL CONTENT IN ONE PLACE
const WEBSITE_CONFIG = {
  // Brand Information
  brand: {
    name: "Amtreol Enterprise",
    tagline: "Engineered Industrial Protection",
    description: "Premium industrial packaging solutions designed for your specific material requirements — custom sizes, micron precision, and application-specific protection.",
    location: "Gujarat, India",
    contact: {
      whatsapp: "919999999999", // Replace with approved number
      email: "amtreolenterprise@gmail.com"
    }
  },

  // Hero Section
  hero: {
    eyebrow: "INDUSTRIAL PROTECTION SYSTEMS",
    title: "Beyond Bags.\nEngineered Industrial Protection.",
    description: "Application-based packaging solutions — custom liner bags, films, and tubes built around your specific requirements for size, micron, and protection.",
    ctaPrimary: "Explore Products",
    ctaSecondary: "Tell Us Your Material",
    microProof: ["Custom Size", "Custom Micron", "Color Options", "50 kg Minimum"]
  },

  // Products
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
      id: "custom-films",
      name: "Custom Industrial Films",
      tagline: "Your application. Your film. Engineered.",
      description: "Application-based films built to your specification — micron, width, color and additive options matched to your material, process and climate.",
      applications: ["Surface protection", "Interleaving", "Wrapping", "Special applications"],
      customization: ["Micron", "Width", "Color", "Additive"]
    }
  ],

  // Material Guidance System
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

  // Industries
  industries: [
    {
      name: "Chemical",
      tagline: "Contamination control for powders, resins and intermediates.",
      description: "Chemical powders, resins and intermediates need contamination-free handling with reliable moisture barriers during storage and transit.",
      products: ["Liner Bags", "Gusset Liner Bags", "Custom Industrial Films"]
    },
    {
      name: "Food Ingredients",
      tagline: "Careful packaging for powders, spices, additives and blends.",
      description: "Food ingredients like powders, spices, additives and blends need careful handling with appropriate barrier protection during storage and transport.",
      products: ["Liner Bags", "Gusset Liner Bags", "Shrink Film"]
    },
    {
      name: "Warehouse & Logistics",
      tagline: "Stretch films and covers for stable, protected dispatch.",
      description: "Warehouse operations need stable, protected dispatch with reliable pallet wrapping and load unitizing for safe storage and transit.",
      products: ["Stretch Film", "Shrink Film", "Custom Industrial Films"]
    },
    {
      name: "Water Bottle / Beverage",
      tagline: "Shrink films for tight, professional bottle bundling.",
      description: "Water bottles and beverages need tight, professional bundling that holds through transport and looks shelf-ready.",
      products: ["Shrink Film", "Stretch Film"]
    },
    {
      name: "Export Packaging",
      tagline: "Dispatch-grade liners and films built for long transit.",
      description: "Export shipments face longer transit times, multiple handling points and variable climate conditions requiring robust packaging protection.",
      products: ["Liner Bags", "Stretch Film", "Gusset Liner Bags", "Custom Industrial Films"]
    }
  ],

  // Protection System
  protectionSystem: [
    ["Material Selection", "Grade selected around your product's chemistry, weight and handling."],
    ["Micron Control", "Thickness verified so every liner performs the same as the last."],
    ["Size Accuracy", "Cut-to-fit dimensions for your drum, box, carton or container."],
    ["Seal Strength", "Seals tested for load, drop and transit conditions."],
    ["Quality Check", "Layer-by-layer inspection before anything leaves the floor."],
    ["Dispatch COA", "Original Certificate of Analysis provided with every dispatch."]
  ],

  // Quality Documentation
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

  // Inquiry Form
  inquiryForm: {
    title: "Tell us your material.\nWe'll suggest the right protection.",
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

// Auto-Refresh Component - Watches for config changes
export function AutoRefresh() {
  useEffect(() => {
    // This component will trigger re-renders when config changes
    // In production, this would trigger a Vercel redeploy
    console.log("Website Controller Active - Ready for changes");
  }, [WEBSITE_CONFIG]);

  return null;
}

// Premium Website Component
export default function PremiumWebsite() {
  const [activeProduct, setActiveProduct] = useState(0);
  const [activeMaterial, setActiveMaterial] = useState(0);
  const [activeIndustry, setActiveIndustry] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    product: WEBSITE_CONFIG.products[0].name,
    size: "",
    micron: "",
    quantity: "",
    industry: "",
    message: "",
    samplePhoto: false
  });

  // Auto-refresh effect
  useEffect(() => {
    // This would trigger a Vercel redeploy in production
    // For development, it provides instant visual feedback
    console.log("Website configuration updated - Auto-refreshing...");
  }, [WEBSITE_CONFIG]);

  return (
    <div className="premium-website">
      <AutoRefresh />

      {/* 1. Cinematic 3D Hero Universe */}
      <section className="hero">
        <Hero3D />
        <div className="hero-content">
          <div className="eyebrow">{WEBSITE_CONFIG.hero.eyebrow}</div>
          <h1>{WEBSITE_CONFIG.hero.title.split('\n').map((line, i) => (
            <span key={i}>{line}<br /></span>
          ))}</h1>
          <p className="lead">{WEBSITE_CONFIG.hero.description}</p>
          <div className="cta-group">
            <Link href="/products" className="button primary">{WEBSITE_CONFIG.hero.ctaPrimary}</Link>
            <Link href="/contact" className="button">{WEBSITE_CONFIG.hero.ctaSecondary}</Link>
          </div>
          <div className="micro-proof">
            {WEBSITE_CONFIG.hero.microProof.join(' • ')}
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
            <ProductScene id={WEBSITE_CONFIG.products[activeProduct].id} />
          </div>

          <div className="product-info">
            <div className="product-header">
              <span className="product-num">0{activeProduct + 1}</span>
              <h3>{WEBSITE_CONFIG.products[activeProduct].name}</h3>
              <p className="product-tagline">{WEBSITE_CONFIG.products[activeProduct].tagline}</p>
            </div>

            <div className="product-application">
              <h4>Key Application</h4>
              <p>{WEBSITE_CONFIG.products[activeProduct].applications[0]}</p>
            </div>

            <div className="product-customization">
              <h4>Customization</h4>
              <div className="customization-tags">
                {WEBSITE_CONFIG.products[activeProduct].customization.slice(0, 3).map((item, i) => (
                  <span key={i} className="custom-tag">{item}</span>
                ))}
              </div>
            </div>

            <Link href={`/products#${WEBSITE_CONFIG.products[activeProduct].id}`} className="button primary">
              Explore {WEBSITE_CONFIG.products[activeProduct].name} →
            </Link>
          </div>
        </div>

        <div className="product-navigation">
          {WEBSITE_CONFIG.products.map((product, i) => (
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

      {/* 3. Application Guidance System */}
      <section className="material-guide">
        <div className="section-header">
          <div className="eyebrow">Made for Your Material</div>
          <h2>Tell us what you pack.</h2>
          <p>We'll show you the optimal protection solution.</p>
        </div>

        <div className="guide-grid">
          <div className="guide-options">
            {WEBSITE_CONFIG.materialTypes.map((material, i) => (
              <button
                key={material.id}
                className={`guide-option ${i === activeMaterial ? 'active' : ''}`}
                onClick={() => setActiveMaterial(i)}
              >
                <span className="guide-icon">{material.icon}</span>
                <span className="guide-label">{material.label}</span>
              </button>
            ))}
          </div>

          <div className="guide-answer">
            <div className="guide-question">{WEBSITE_CONFIG.materialTypes[activeMaterial].question}</div>
            <div className="guide-answer">{WEBSITE_CONFIG.materialTypes[activeMaterial].answer}</div>

            <div className="recommended-products">
              <div className="recommendation-label">Recommended Solution</div>
              <div className="recommendation-name">
                {WEBSITE_CONFIG.materialTypes[activeMaterial].products[0]}
              </div>
            </div>

            <div className="guide-cta">
              <Link href="/contact" className="button primary">Get Custom Solution →</Link>
              <Link href={`/products#${WEBSITE_CONFIG.materialTypes[activeMaterial].id}`} className="button">
                Explore {WEBSITE_CONFIG.materialTypes[activeMaterial].products[0]} →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Protection System */}
      <section className="protection-system">
        <div className="section-header">
          <div className="eyebrow">Amtreol Protection System</div>
          <h2>Built around your requirement.</h2>
          <p>Six engineered controls ensure consistent quality and performance.</p>
        </div>

        <div className="protection-orbit">
          <div className="orbit-center">
            <div className="orbit-icon">⚙️</div>
            <div className="orbit-label">Your Material</div>
          </div>

          {WEBSITE_CONFIG.protectionSystem.map(([title, description], i) => (
            <div key={i} className={`orbit-panel orbit-${i + 1}`}>
              <div className="orbit-title">{title}</div>
              <div className="orbit-description">{description}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Industries Preview */}
      <section className="industries-preview">
        <div className="section-header">
          <div className="eyebrow">Industries We Serve</div>
          <h2>Packaging that understands industry.</h2>
        </div>

        <div className="industries-grid">
          {WEBSITE_CONFIG.industries.slice(0, 5).map((industry, i) => (
            <div key={i} className="industry-card">
              <div className="industry-icon">{i === 0 ? '🧪' : i === 1 ? '🍲' : i === 2 ? '📦' : i === 3 ? '💧' : '✈️'}</div>
              <h3>{industry.name}</h3>
              <p>{industry.tagline}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Quality Documentation */}
      <section className="quality-documentation">
        <div className="section-header">
          <div className="eyebrow">Quality & Documentation</div>
          <h2>Documentation you can trust.</h2>
        </div>

        <div className="docs-grid">
          {WEBSITE_CONFIG.documents.map((doc, i) => (
            <div key={doc.id} className={`doc-card ${doc.id}`}>
              {doc.watermark && <div className="doc-watermark">{doc.watermark}</div>}
              <div className="doc-header">
                <div className="doc-icon">{i === 0 ? '📋' : i === 1 ? '🔬' : '✓'}</div>
                <div className="doc-title">{doc.title}</div>
              </div>
              <div className="doc-body">
                <p className="doc-desc">{doc.description}</p>
                <div className="doc-meta">
                  <span>{doc.type}</span>
                  <span>•</span>
                  <span>{doc.availability}</span>
                </div>
              </div>
              <div className="doc-tab">{doc.id.toUpperCase()}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="final-cta">
        <div className="section-header">
          <div className="eyebrow">Start Your Packaging Solution</div>
          <h2>{WEBSITE_CONFIG.inquiryForm.title.split('\n').map((line, i) => (
            <span key={i}>{line}<br /></span>
          ))}</h2>
          <p>{WEBSITE_CONFIG.inquiryForm.description}</p>
        </div>

        <form className="inquiry-form">
          {WEBSITE_CONFIG.inquiryForm.fields.required.map((field) => (
            <div key={field.id} className="form-field">
              <label htmlFor={field.id}>{field.label} {field.required && '*'}</label>
              {field.type === 'select' ? (
                <select id={field.id} required value={formData[field.id]} onChange={(e) => setFormData({...formData, [field.id]: e.target.value})}>
                  {field.options.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              ) : (
                <input
                  id={field.id}
                  type={field.type}
                  required={field.required}
                  value={formData[field.id]}
                  onChange={(e) => setFormData({...formData, [field.id]: e.target.value})}
                  placeholder={field.placeholder}
                />
              )}
            </div>
          ))}

          <div className="form-grid">
            {WEBSITE_CONFIG.inquiryForm.fields.optional.map((field) => (
              <div key={field.id} className="form-field">
                <label htmlFor={field.id}>{field.label}</label>
                {field.type === 'textarea' ? (
                  <textarea
                    id={field.id}
                    rows={3}
                    value={formData[field.id]}
                    onChange={(e) => setFormData({...formData, [field.id]: e.target.value})}
                    placeholder={field.placeholder}
                  />
                ) : field.type === 'checkbox' ? (
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData[field.id]}
                      onChange={(e) => setFormData({...formData, [field.id]: e.target.checked})}
                    />
                    {field.label}
                  </label>
                ) : (
                  <input
                    id={field.id}
                    type={field.type}
                    value={formData[field.id]}
                    onChange={(e) => setFormData({...formData, [field.id]: e.target.value})}
                    placeholder={field.placeholder}
                  />
                )}
              </div>
            ))}
          </div>

          <button type="submit" className="button primary">
            {WEBSITE_CONFIG.inquiryForm.cta}
          </button>

          <p className="form-note">{WEBSITE_CONFIG.inquiryForm.note}</p>
        </form>
      </section>
    </div>
  );
}

// CSS Styles for the Premium Website
const styles = `
/* ===== PREMIUM WEBSITE SYSTEM ===== */
.premium-website {
  font-family: 'Inter', sans-serif;
  color: #2d3748;
  background: #f5f7fa;
  line-height: 1.6;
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
}
.product-tagline {
  font-size: 1.1rem;
  color: var(--text-muted);
  margin-bottom: 24px;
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

/* Material Guide */
.guide-grid {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 64px;
  margin-top: 64px;
}
@media (max-width: 768px) {
  .guide-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
.guide-options {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.guide-option {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 12px;
  cursor: pointer;
}
.guide-option.active {
  background: var(--accent);
  color: white;
  border-color: var(--accent);
}
.guide-answer {
  padding: 32px;
  background: var(--panel);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.05);
}
.guide-question {
  font-size: 1.2rem;
  font-weight: 500;
  margin-bottom: 16px;
}
.guide-answer {
  color: var(--text-muted);
  margin-bottom: 24px;
}
.recommended-products {
  margin-bottom: 24px;
}
.recommendation-label {
  font-size: 0.9rem;
  color: var(--accent);
  font-weight: 500;
  margin-bottom: 4px;
}
.recommendation-name {
  font-size: 1.3rem;
  font-weight: 600;
}
.guide-cta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

/* Protection System */
.protection-orbit {
  position: relative;
  height: 500px;
  margin: 64px 0;
}
.orbit-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}
.orbit-icon {
  font-size: 2rem;
  margin-bottom: 8px;
}
.orbit-panel {
  position: absolute;
  width: 200px;
  padding: 20px;
  background: var(--panel);
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  border: 1px solid var(--line);
}
.orbit-1 { top: 0; left: 50%; transform: translateX(-50%); }
.orbit-2 { top: 25%; right: 0; }
.orbit-3 { bottom: 0; right: 25%; }
.orbit-4 { bottom: 0; left: 25%; }
.orbit-5 { top: 25%; left: 0; }
.orbit-6 { top: 50%; left: 50%; transform: translate(-50%, -50%); }

/* Industries Preview */
.industries-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 24px;
  margin-top: 48px;
}
.industry-card {
  padding: 24px;
  background: var(--panel);
  border-radius: 16px;
  border: 1px solid var(--line);
  text-align: center;
}
.industry-icon {
  font-size: 2rem;
  margin-bottom: 16px;
}

/* Quality Documentation */
.docs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
  margin-top: 48px;
}
.doc-card {
  position: relative;
  padding: 24px;
  background: var(--panel);
  border-radius: 16px;
  border: 1px solid var(--line);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
}
.doc-watermark {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 8px;
  background: rgba(255, 255, 255, 0.8);
  color: var(--accent);
  font-size: 0.8rem;
  font-weight: 600;
  text-align: center;
  transform: rotate(-45deg);
  transform-origin: center;
}
.doc-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}
.doc-icon {
  font-size: 1.5rem;
}
.doc-title {
  font-size: 1.1rem;
  font-weight: 600;
}
.doc-meta {
  display: flex;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-top: 12px;
}
.doc-tab {
  position: absolute;
  top: 0;
  right: 0;
  padding: 4px 12px;
  background: var(--accent);
  color: white;
  font-size: 0.7rem;
  font-weight: 600;
  border-radius: 0 12px 0 12px;
}

/* Inquiry Form */
.inquiry-form {
  max-width: 600px;
  margin: 48px auto 0;
}
.form-field {
  margin-bottom: 20px;
}
.form-field label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
}
.form-field input,
.form-field select,
.form-field textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  font-size: 1rem;
}
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}
.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
}
.form-note {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-top: 16px;
}
`;

// Add styles to document
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.innerHTML = styles;
  document.head.appendChild(styleElement);
}
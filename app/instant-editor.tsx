"use client";

import { useState, useEffect } from 'react';

type StringKeys<T> = { [K in keyof T]: T[K] extends string ? K : never }[keyof T];

type HeroConfig = {
  eyebrow: string;
  title: string;
  description: string;
  ctaPrimary: string;
  ctaSecondary: string;
  microProof: string[];
};

type ProductConfig = {
  id: string;
  name: string;
  tagline: string;
  application: string;
};

type Config = {
  hero: HeroConfig;
  products: ProductConfig[];
};

// Default configuration that matches the existing Vercel deployment
const DEFAULT_CONFIG: Config = {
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
      application: "Drum lining for powders and chemicals"
    },
    {
      id: "gusset-liner-bags",
      name: "Gusset Liner Bags",
      tagline: "Side expansion. Better fitting. Bigger volume.",
      application: "Carton lining with full corner coverage"
    },
    {
      id: "stretch-film",
      name: "Stretch Film",
      tagline: "Lock the load. Ship with confidence.",
      application: "Pallet wrapping for dispatch stability"
    },
    {
      id: "shrink-film",
      name: "Shrink Film",
      tagline: "Heat it once. Hold it tight.",
      application: "Water bottle bundling and collation"
    },
    {
      id: "liner-tube",
      name: "Liner Tube",
      tagline: "Continuous protection, on a roll.",
      application: "On-line bag making and converting"
    },
    {
      id: "custom-industrial-films",
      name: "Custom Industrial Films",
      tagline: "Your application. Your film. Engineered.",
      application: "Specialized applications and unique requirements"
    }
  ]
};

// Main Editor Component
export default function WebsiteEditor() {
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [isEditing, setIsEditing] = useState(false);
  const [editSection, setEditSection] = useState('');
  const [editValue, setEditValue] = useState('');
  const [activeProduct, setActiveProduct] = useState(0);

  // Load saved configuration
  useEffect(() => {
    const savedConfig = localStorage.getItem('amtreolConfig');
    if (savedConfig) {
      try {
        setConfig(JSON.parse(savedConfig) as Config);
      } catch {
        console.error("Error loading config");
      }
    }
  }, []);

  // Save configuration
  const saveConfig = (newConfig: Config) => {
    setConfig(newConfig);
    localStorage.setItem('amtreolConfig', JSON.stringify(newConfig));
  };

  // Start editing a section
  const startEditing = (section: string, value: string) => {
    setEditSection(section);
    setEditValue(value);
    setIsEditing(true);
  };

  // Apply changes
  const applyChanges = () => {
    try {
      const newConfig = JSON.parse(JSON.stringify(config)) as Config;

      if (editSection.startsWith('hero.')) {
        const key = editSection.split('.')[1] as StringKeys<HeroConfig>;
        if (key) {
          newConfig.hero[key] = editValue;
        }
      } else if (editSection.startsWith('products[')) {
        const match = editSection.match(/\d+/);
        const index = match ? Number(match[0]) : NaN;
        const key = editSection.split('.')[1] as StringKeys<ProductConfig>;
        if (Number.isInteger(index) && key && newConfig.products[index]) {
          newConfig.products[index][key] = editValue;
        }
      }

      saveConfig(newConfig);
      setIsEditing(false);
    } catch {
      alert("Error applying changes. Please check your input.");
    }
  };

  return (
    <div className="website-container">
      {/* Edit Modal */}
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

      {/* Hero Section */}
      <section className="hero">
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
            <a href="/products" className="button primary">{config.hero.ctaPrimary}</a>
            <a href="/contact" className="button">{config.hero.ctaSecondary}</a>
          </div>
          <div className="micro-proof">
            {config.hero.microProof.join(' • ')}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section">
        <div className="section-header">
          <div className="eyebrow">What We Manufacture</div>
          <h2>Six engineered product lines.</h2>
          <p>Select any product to explore its application.</p>
        </div>

        <div className="product-display">
          <div className="product-visualization">
            {/* Simplified 3D visualization */}
            <div className="product-scene">
              <div className="product-model">📦</div>
            </div>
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
              <p onClick={() => startEditing(`products[${activeProduct}].application`, config.products[activeProduct].application)}>
                {config.products[activeProduct].application} ✏️
              </p>
            </div>

            <a href={`/products#${config.products[activeProduct].id}`} className="button primary">
              Explore {config.products[activeProduct].name} →
            </a>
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
        🔗 Permanent Link: https://amtreol-web2026-a9xlg9ncf-amtreol-website.vercel.app
      </div>
    </div>
  );
}

// CSS Styles
const styles = `
.website-container {
  font-family: 'Inter', sans-serif;
  color: #2d3748;
  background: #f5f7fa;
  line-height: 1.6;
}

:root {
  --bg-1: #f5f7fa;
  --bg-2: #e7ecef;
  --text: #2d3748;
  --text-muted: #4a5568;
  --line: #cbd5e0;
  --panel: #ffffff;
  --accent: #7253a8;
}

.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: var(--bg-1);
}

.hero-content {
  max-width: 600px;
  padding: 0 24px;
  z-index: 10;
}

.eyebrow {
  font-size: 0.8rem;
  color: var(--accent);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
}

.hero h1 {
  font-size: clamp(2.5rem, 6vw, 4.2rem);
  font-weight: 600;
  margin: 24px 0;
  cursor: pointer;
}

.lead {
  font-size: 1.1rem;
  color: var(--text-muted);
  margin-bottom: 32px;
  cursor: pointer;
}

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

.button:hover {
  background: var(--bg-2);
  transform: translateY(-2px);
}

.micro-proof {
  font-size: 0.9rem;
  color: var(--text-muted);
  margin-top: 24px;
}

.products-section {
  padding: 120px 0;
  max-width: 1200px;
  margin: 0 auto;
}

.product-display {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  margin: 64px 0;
}

.product-visualization {
  height: 400px;
  background: var(--bg-2);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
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

.product-tagline {
  font-size: 1.1rem;
  color: var(--text-muted);
  margin-bottom: 24px;
  cursor: pointer;
}

.product-application h4 {
  font-size: 1rem;
  font-weight: 500;
  margin-bottom: 8px;
}

.product-application p {
  font-size: 0.95rem;
  color: var(--text-muted);
  line-height: 1.6;
  cursor: pointer;
}

.product-navigation {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 8px;
}

.nav-item {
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

.nav-item.active {
  background: var(--accent);
  color: white;
  border-color: var(--accent);
}

.nav-num {
  font-size: 0.8rem;
  font-weight: 500;
}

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
}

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
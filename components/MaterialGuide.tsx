"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./Reveal";

const MATERIAL_TYPES = [
  {
    id: "powder",
    label: "Powder / Granules",
    icon: "⚗️",
    description: "Chemical powders, food ingredients, pharmaceutical granules, agricultural products",
    question: "Packing powders or granules in containers, drums or bins?",
    answer: "Powders and granules need contamination control and moisture barriers. Our liner solutions provide the right protection for your specific material characteristics.",
    products: ["Liner Bags", "Gusset Liner Bags", "Liner Tube"],
    recommended: "Liner Bags",
    href: "/products#liner-bags"
  },
  {
    id: "bottles",
    label: "Bottles / Bundles",
    icon: "💧",
    description: "Water bottles, beverage containers, retail multi-packs, consumer goods",
    question: "Bundling bottles, cartons or consumer products?",
    answer: "Bottles and consumer products need tight, professional bundling that maintains integrity during transport and looks shelf-ready.",
    products: ["Shrink Film", "Stretch Film"],
    recommended: "Shrink Film",
    href: "/products#shrink-film"
  },
  {
    id: "pallets",
    label: "Pallets / Cartons",
    icon: "📦",
    description: "Warehouse pallets, export cartons, bulk shipments, industrial goods",
    question: "Wrapping pallets or securing bulk shipments?",
    answer: "Pallets and bulk shipments need load stability and protection during transit. Our stretch films provide engineered cling and puncture resistance.",
    products: ["Stretch Film", "Shrink Film"],
    recommended: "Stretch Film",
    href: "/products#stretch-film"
  },
  {
    id: "drums",
    label: "Drum / Bin / Box",
    icon: "🛢️",
    description: "Chemical drums, food bins, industrial containers, bulk boxes",
    question: "Lining drums, bins or boxes for storage and transport?",
    answer: "Drums and containers need inner protection that prevents contamination and maintains material integrity. Our custom liners provide the right barrier for your specific container.",
    products: ["Liner Bags", "Gusset Liner Bags"],
    recommended: "Liner Bags",
    href: "/products#liner-bags"
  },
  {
    id: "custom",
    label: "Custom Requirement",
    icon: "🔧",
    description: "Special materials, unique processes, climate-specific needs",
    question: "Have a unique packaging challenge?",
    answer: "Special applications need engineered solutions. Our custom films can be built to your exact specifications for micron, width, color and additives.",
    products: ["Custom Industrial Films"],
    recommended: "Custom Industrial Films",
    href: "/products#custom-industrial-films"
  }
] as const;

export function MaterialGuide() {
  const [active, setActive] = useState(0);
  const current = MATERIAL_TYPES[active];

  return (
    <section className="section material-guide">
      <Reveal>
        <div className="section-header-center">
          <div className="eyebrow">Made for Your Material</div>
          <h2>Find the right protection for your material.</h2>
          <p style={{ marginTop: 16, maxWidth: 560, margin: "16px auto 0" }}>
            Select your material type below — we'll recommend the best packaging solution
            for your specific protection needs.
          </p>
        </div>
      </Reveal>

      <div className="material-guide-grid">
        {/* Material type selector */}
        <div className="material-options">
          {MATERIAL_TYPES.map((material, i) => (
            <button
              key={material.id}
              className={`material-option${i === active ? " active" : ""}`}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
            >
              <span className="material-icon">{material.icon}</span>
              <span className="material-label">{material.label}</span>
              <i className="material-beam" />
            </button>
          ))}
        </div>

        {/* Answer panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="material-answer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="material-answer-header">
              <span className="material-icon-large">{current.icon}</span>
              <h3>{current.label}</h3>
              <p className="material-description">{current.description}</p>
            </div>
            <div className="material-answer-content">
              <div className="material-question">{current.question}</div>
              <div className="material-answer">{current.answer}</div>
              <div className="material-products">
                <div className="material-products-label">Recommended Products</div>
                <div className="material-products-list">
                  {current.products.map((product) => (
                    <span key={product} className="material-product">{product}</span>
                  ))}
                </div>
              </div>
              <div className="material-cta">
                <Link className="button primary" href="/about-contact#quote">
                  Discuss {current.label} Packaging
                </Link>
                <Link className="button" href={current.href}>
                  View {current.recommended}
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

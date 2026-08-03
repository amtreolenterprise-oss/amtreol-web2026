"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SectionIntro } from "@/lib/motion/choreography";
import { MotionRevealGroup } from "@/lib/motion/MotionReveal";
import { DURATIONS, EASINGS, STAGGERS } from "@/lib/motion/tokens";

const MATERIAL_TYPES = [
  {
    id: "powder",
    label: "Powders & Granules",
    icon: "⚗️",
    description: "Chemical powders, pharmaceutical granules, food ingredients, agricultural products",
    question: "What protection does your powder or granule material require?",
    answer: "Powders and granules demand precise contamination control and moisture barriers. Our engineered liner solutions provide application-specific protection tailored to your material's unique characteristics — from micron precision to static dissipation and oxygen barriers.",
    products: ["Liner Bags", "Gusset Liner Bags", "Liner Tube"],
    recommended: "Liner Bags",
    href: "/products#liner-bags"
  },
  {
    id: "bottles",
    label: "Bottles & Consumer Products",
    icon: "💧",
    description: "Beverage bottles, retail packaging, consumer goods, multi-packs",
    question: "How should your bottles or consumer products be protected?",
    answer: "Bottles and consumer products require professional bundling that maintains integrity during transport while presenting a premium appearance. Our shrink and stretch film systems provide engineered solutions for retail-ready packaging, tamper evidence, and product protection across various industries.",
    products: ["Shrink Film", "Stretch Film"],
    recommended: "Shrink Film",
    href: "/products#shrink-film"
  },
  {
    id: "pallets",
    label: "Pallets & Bulk Shipments",
    icon: "📦",
    description: "Warehouse pallets, export shipments, industrial goods, bulk materials",
    question: "What load stability and protection does your pallet require?",
    answer: "Pallets and bulk shipments demand engineered load stability and transit protection. Our premium stretch films deliver superior cling, puncture resistance, and load containment — designed for your specific weight requirements, environmental conditions, and distribution challenges.",
    products: ["Stretch Film", "Shrink Film"],
    recommended: "Stretch Film",
    href: "/products#stretch-film"
  },
  {
    id: "drums",
    label: "Drums & Industrial Containers",
    icon: "🛢️",
    description: "Chemical drums, food-grade bins, industrial containers, bulk storage",
    question: "What barrier protection does your drum or container need?",
    answer: "Industrial drums and containers require precision inner protection to prevent contamination and maintain material integrity. Our custom-engineered liners provide application-specific barriers — from chemical resistance to food-grade compliance — tailored to your container specifications and material requirements.",
    products: ["Liner Bags", "Gusset Liner Bags"],
    recommended: "Liner Bags",
    href: "/products#liner-bags"
  },
  {
    id: "custom",
    label: "Specialized Applications",
    icon: "🔧",
    description: "Unique materials, climate-specific needs, specialized processes",
    question: "What specialized packaging solution do you require?",
    answer: "Specialized applications demand engineered solutions. Our custom industrial films can be precisely built to your exact specifications — including micron thickness, width, color, UV protection, anti-static properties, and specialized additives for unique environmental or material compatibility requirements.",
    products: ["Custom Industrial Films"],
    recommended: "Custom Industrial Films",
    href: "/products#custom-industrial-films"
  }
] as const;

/** Application Guidance System - Premium material selection interface */
export function MaterialGuide() {
  const [active, setActive] = useState(0);
  const current = MATERIAL_TYPES[active];

  return (
    <section className="section">
      <SectionIntro
        eyebrow="Application Guidance System"
        title="Engineered Protection for Your Application"
        copy="Select your material type to discover the optimal packaging solution — engineered for your specific protection requirements, environmental conditions, and industry standards."
        maxWidth={640}
      />

      <div className="guide-grid">
        {/* Premium material type selector */}
        <MotionRevealGroup className="guide-options" stagger={STAGGERS.tight} variant="fade-right" duration={DURATIONS.slow}>
          {MATERIAL_TYPES.map((material, i) => (
            <button
              key={material.id}
              className={`guide-option${i === active ? " active" : ""}`}
              onClick={() => setActive(i)}
            >
              <span className="guide-icon">{material.icon}</span>
              <span className="guide-label">{material.label}</span>
              <span className="guide-beam" />
            </button>
          ))}
        </MotionRevealGroup>

        {/* Premium answer panel with application context */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="guide-answer"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: DURATIONS.normal, ease: EASINGS.standard }}
          >
            <div className="guide-answer-question">
              {current.question}
            </div>
            <div className="guide-answer-text">
              {current.answer}
            </div>
            <div className="guide-answer-product">
              <div>
                <div className="guide-answer-label">Recommended Solution</div>
                <div className="guide-answer-name">{current.recommended}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
              <Link className="button primary" href="/about-contact#quote">
                Get Custom Solution →
              </Link>
              <Link className="button" href={current.href}>
                Explore {current.recommended} →
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

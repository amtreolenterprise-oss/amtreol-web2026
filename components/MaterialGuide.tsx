"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SectionIntro } from "@/lib/motion/choreography";
import { MotionReveal, MotionRevealGroup } from "@/lib/motion/MotionReveal";
import { DURATIONS, EASINGS, STAGGERS } from "@/lib/motion/tokens";
import { useHydrated } from "@/lib/motion/hooks";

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
  const hydrated = useHydrated();

  return (
    <section className="section">
      <SectionIntro
        eyebrow="Application Guidance System"
        title="Engineered Protection for Your Application"
        copy="Select your material type to discover the optimal packaging solution — engineered for your specific protection requirements, environmental conditions, and industry standards."
        maxWidth={640}
      />

      <div className="guide-grid">
        {/* Precision measurement rail — decorative engineering rule that
            signals calibrated selection. Purely visual, aria-hidden. */}
        <div className="guide-column">
          <MotionReveal
            variant="mask"
            duration={DURATIONS.slow}
            className="guide-measure"
          >
            <svg
              className="guide-measure-svg"
              viewBox="0 0 320 30"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              focusable="false"
            >
              <line x1="4" y1="22" x2="316" y2="22" stroke="currentColor" strokeWidth="1" strokeOpacity="0.35" />
              <line x1="4" y1="18" x2="4" y2="26" stroke="currentColor" strokeWidth="1" />
              <line x1="316" y1="18" x2="316" y2="26" stroke="currentColor" strokeWidth="1" />
              <line x1="60" y1="19" x2="60" y2="25" stroke="currentColor" strokeWidth="1" />
              <line x1="116" y1="19" x2="116" y2="25" stroke="currentColor" strokeWidth="1" />
              <line x1="172" y1="19" x2="172" y2="25" stroke="currentColor" strokeWidth="1" />
              <line x1="228" y1="19" x2="228" y2="25" stroke="currentColor" strokeWidth="1" />
              <line x1="284" y1="19" x2="284" y2="25" stroke="currentColor" strokeWidth="1" />
              <text x="160" y="10" textAnchor="middle" fill="currentColor" fontSize="9" letterSpacing="2">
                SPECIFICATION RULE · µm
              </text>
            </svg>
          </MotionReveal>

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
        </div>

        {/* Premium answer panel with application context */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="guide-answer"
            initial={hydrated ? { opacity: 0, y: 12 } : false}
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

            <div className="guide-note" style={{ marginTop: 20, maxWidth: 480 }}>
              Size, micron, color and product form can be discussed around your material,
              handling and dispatch requirements. Custom production support from 50 kg per
              size, subject to product type and technical feasibility.
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

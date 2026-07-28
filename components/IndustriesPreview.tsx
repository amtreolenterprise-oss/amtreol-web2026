"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./Reveal";
import { Industries3D } from "./3d/Scenes";
import { INDUSTRIES } from "@/lib/site";

/** Industries Application Scenes - Premium industry visualization */
export function IndustriesPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndustry = INDUSTRIES[activeIndex];

  return (
    <section className="section">
      <Reveal>
        <div className="section-header-center">
          <div className="eyebrow">Industries Application Scenes</div>
          <h2>Engineered for Your Industry</h2>
          <p style={{ maxWidth: 720, margin: "16px auto 0" }}>
            Discover how our engineered packaging solutions address the specific protection requirements of your industry — from material compatibility to regulatory compliance and application-specific challenges.
          </p>
        </div>
      </Reveal>

      <div className="industry-layout">
        {/* 3D Industry Scene - Premium visualization */}
        <div className="industry-scene">
          <Industries3D />
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndustry.name}
              className="industry-scene-info"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="industry-scene-header">
                <div className="industry-scene-num">0{activeIndex + 1}</div>
                <h3>{activeIndustry.name}</h3>
              </div>
              <p className="industry-scene-tagline">{activeIndustry.tagline}</p>
              <Link href={`/industries#${activeIndustry.name.toLowerCase().replace(/\s+/g, '-')}`}>
                Explore Applications →
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Industry Navigation - Premium selector */}
        <div className="industry-list">
          {INDUSTRIES.map((industry, i) => (
            <button
              key={industry.name}
              className={`industry-list-item${i === activeIndex ? " active" : ""}`}
              onClick={() => setActiveIndex(i)}
            >
              <span className="industry-list-num">0{i + 1}</span>
              <div className="industry-list-info">
                <span className="industry-list-name">{industry.name}</span>
              </div>
              <span className="industry-list-beam" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
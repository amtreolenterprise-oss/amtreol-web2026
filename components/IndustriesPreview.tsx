"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SectionIntro } from "@/lib/motion/choreography";
import { MotionRevealGroup } from "@/lib/motion/MotionReveal";
import { DURATIONS, EASINGS, STAGGERS } from "@/lib/motion/tokens";
import { useHydrated } from "@/lib/motion/hooks";
import { Industries3D } from "./3d/Scenes";
import { INDUSTRIES } from "@/lib/site";

/** Industries Application Scenes - Premium industry visualization */
export function IndustriesPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndustry = INDUSTRIES[activeIndex];
  const hydrated = useHydrated();

  return (
    <section className="section">
      <SectionIntro
        eyebrow="Industries Application Scenes"
        title="Engineered for Your Industry"
        copy="Discover how our engineered packaging solutions address the specific protection requirements of your industry — from material compatibility to regulatory compliance and application-specific challenges."
      />

      <div className="industry-layout">
        {/* 3D Industry Scene - Premium visualization */}
        <div className="industry-scene">
          <Industries3D />
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndustry.name}
              className="industry-scene-info"
              initial={hydrated ? { opacity: 0, y: 12 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: DURATIONS.normal, ease: EASINGS.standard }}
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
        <MotionRevealGroup
          className="industry-list"
          stagger={STAGGERS.tight}
          variant="fade-up"
          duration={DURATIONS.slow}
        >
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
        </MotionRevealGroup>
      </div>
    </section>
  );
}
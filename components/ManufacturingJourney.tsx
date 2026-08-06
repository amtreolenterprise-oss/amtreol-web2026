"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionIntro } from "@/lib/motion/choreography";
import { MotionReveal } from "@/lib/motion/MotionReveal";

/** Cinematic Process Journey - Premium manufacturing visualization */
export function ManufacturingJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={containerRef} className="section dark-band">
      <SectionIntro
        className="journey-header"
        eyebrow="Cinematic Process Journey"
        title="From Raw Material to Final Protection"
        copy="Raw polymer becomes film, conversion, product and finally the protection your material needs — each stage controlled for consistency and application-specific performance."
        maxWidth={680}
      />

      <div className="journey-timeline">
        {/* Stage 1: Raw Materials */}
        <motion.div
          className="journey-stage"
          style={{
            opacity: useTransform(scrollYProgress, [0, 0.1, 0.25], [0.4, 1, 0.7]),
            scale: useTransform(scrollYProgress, [0, 0.15], [0.9, 1]),
          }}
        >
          <div className="stage-visual granules-zone">
            <div className="granule granule-1" />
            <div className="granule granule-2" />
            <div className="granule granule-3" />
            <div className="granule granule-4" />
            <div className="granule granule-5" />
          </div>
          <div className="stage-label">
            <div className="stage-num">01</div>
            <div className="stage-name">Precision Raw Materials</div>
            <div className="stage-desc">Polymer pellets and additives selected for your specific application requirements</div>
          </div>
        </motion.div>

        {/* Arrow with premium design */}
        <motion.div
          className="journey-arrow"
          style={{
            opacity: useTransform(scrollYProgress, [0.1, 0.25], [0.3, 1]),
          }}
        >
          ↓
        </motion.div>

        {/* Stage 2: Film Extrusion */}
        <motion.div
          className="journey-stage"
          style={{
            opacity: useTransform(scrollYProgress, [0.2, 0.35, 0.5], [0.4, 1, 0.7]),
            scale: useTransform(scrollYProgress, [0.25, 0.4], [0.9, 1]),
          }}
        >
          <div className="stage-visual film-zone">
            <div className="film-layer film-layer-1" />
            <div className="film-layer film-layer-2" />
          </div>
          <div className="stage-label">
            <div className="stage-num">02</div>
            <div className="stage-name">Precision Film Extrusion</div>
            <div className="stage-desc">Micron-precise film formation with controlled thickness and properties</div>
          </div>
        </motion.div>

        {/* Arrow */}
        <motion.div
          className="journey-arrow"
          style={{
            opacity: useTransform(scrollYProgress, [0.35, 0.5], [0.3, 1]),
          }}
        >
          ↓
        </motion.div>

        {/* Stage 3: Quality Conversion */}
        <motion.div
          className="journey-stage"
          style={{
            opacity: useTransform(scrollYProgress, [0.45, 0.6, 0.75], [0.4, 1, 0.7]),
            scale: useTransform(scrollYProgress, [0.5, 0.65], [0.9, 1]),
          }}
        >
          <div className="stage-visual roll-zone">
            <div className="roll-ring ring-outer" />
            <div className="roll-ring ring-middle" />
            <div className="roll-ring ring-inner" />
          </div>
          <div className="stage-label">
            <div className="stage-num">03</div>
            <div className="stage-name">Precision Conversion</div>
            <div className="stage-desc">Controlled slitting, bag making, and product-specific formatting</div>
          </div>
        </motion.div>

        {/* Arrow */}
        <motion.div
          className="journey-arrow"
          style={{
            opacity: useTransform(scrollYProgress, [0.6, 0.75], [0.3, 1]),
          }}
        >
          ↓
        </motion.div>

        {/* Stage 4: Final Quality Assurance */}
        <motion.div
          className="journey-stage"
          style={{
            opacity: useTransform(scrollYProgress, [0.7, 0.85, 1], [0.4, 1, 1]),
            scale: useTransform(scrollYProgress, [0.75, 0.9], [0.9, 1]),
          }}
        >
          <div className="stage-visual product-zone">
            <div className="product-bag" />
            <div className="product-label">✓</div>
          </div>
          <div className="stage-label">
            <div className="stage-num">04</div>
            <div className="stage-name">Final Quality Verification</div>
            <div className="stage-desc">Comprehensive testing, documentation, and certification for your application</div>
          </div>
        </motion.div>
      </div>

      <MotionReveal delay={0.15} variant="fade">
        <div className="journey-footer">
          Every stage is precision-controlled. Every micron is verified. Every dispatch
          carries an original COA with documented quality checks. Equipped to support
          regular and custom requirements — production suitability and capacity vary by
          product type, micron, width, size and application.
        </div>
      </MotionReveal>
    </section>
  );
}
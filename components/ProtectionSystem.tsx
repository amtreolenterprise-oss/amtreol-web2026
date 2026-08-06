"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, type MotionValue } from "framer-motion";
import { SectionIntro } from "@/lib/motion/choreography";
import { MotionReveal } from "@/lib/motion/MotionReveal";
import { useMotionProfile } from "@/lib/motion/hooks";
import { PROTECTION_SYSTEM } from "@/lib/site";

/** Single orbit panel - own scroll-driven opacity transform */
function OrbitPanel({
  title,
  text,
  index,
  orbitRotation,
  panelScale,
  scrollYProgress,
}: {
  title: string;
  text: string;
  index: number;
  orbitRotation: MotionValue<number>;
  panelScale: MotionValue<number>;
  scrollYProgress: MotionValue<number>;
}) {
  const angle = (index / PROTECTION_SYSTEM.length) * 360;
  const radius = 280;
  const opacity = useTransform(scrollYProgress, [0, 0.2 + index * 0.1, 1], [0.3, 1, 0.8]);
  const { reduced } = useMotionProfile();

  return (
    <motion.div
      className="orbit-panel"
      style={{
        transform: `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`,
        rotate: reduced ? 0 : orbitRotation,
        scale: reduced ? 1 : panelScale,
        opacity: reduced ? 1 : opacity,
      }}
    >
      <div className="orbit-panel-content">
        <div className="orbit-panel-num">0{index + 1}</div>
        <div className="orbit-panel-title">{title}</div>
        <div className="orbit-panel-text">{text}</div>
      </div>
    </motion.div>
  );
}

/** Protection System Orbit - Premium documentation orbit visualization */
export function ProtectionSystem() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { reduced } = useMotionProfile();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Spring physics for smooth orbit motion
  const orbitRotation = useSpring(0, { stiffness: 40, damping: 20 });
  const panelScale = useSpring(1, { stiffness: 100, damping: 30 });

  // Update orbit rotation based on scroll. Skipped entirely under reduced
  // motion — the orbit renders static at its neutral rotation/scale.
  useEffect(() => {
    if (reduced) return;
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      orbitRotation.set(latest * 360); // Full rotation as user scrolls
      panelScale.set(1 + latest * 0.1); // Subtle scale effect
    });
    return () => unsubscribe();
  }, [scrollYProgress, orbitRotation, panelScale, reduced]);

  return (
    <section ref={containerRef} className="section">
      <SectionIntro
        eyebrow="Protection System Orbit"
        title="Six Layers of Protection Around Your Material"
        copy="Material selection, micron control, size accuracy, seal strength, quality checks and dispatch COA — each layer verified before anything leaves the floor."
      />

      <div className="protection-orbit-container">
        {/* Central material core */}
        <div className="orbit-center">
          <div className="orbit-core">
            <div className="orbit-core-icon">📋</div>
            <div className="orbit-core-label">Your Material</div>
            <div className="orbit-core-subtitle">Protection Layers</div>
          </div>
        </div>

        {/* Orbit panels - positioned in circular orbit */}
        {PROTECTION_SYSTEM.map(([title, text], i) => (
          <OrbitPanel
            key={title}
            title={title}
            text={text}
            index={i}
            orbitRotation={orbitRotation}
            panelScale={panelScale}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>

      <MotionReveal delay={0.15} variant="fade">
        <div className="orbit-footer">
          Every layer is verified and documented. Every dispatch carries an original COA —
          protection you can prove.
        </div>
      </MotionReveal>
    </section>
  );
}
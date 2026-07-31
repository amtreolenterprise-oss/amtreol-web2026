"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, type MotionValue } from "framer-motion";
import { Reveal } from "./Reveal";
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

  return (
    <motion.div
      className="orbit-panel"
      style={{
        transform: `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`,
        rotate: orbitRotation,
        scale: panelScale,
        opacity,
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
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Spring physics for smooth orbit motion
  const orbitRotation = useSpring(0, { stiffness: 40, damping: 20 });
  const panelScale = useSpring(1, { stiffness: 100, damping: 30 });

  // Update orbit rotation based on scroll
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      orbitRotation.set(latest * 360); // Full rotation as user scrolls
      panelScale.set(1 + latest * 0.1); // Subtle scale effect
    });
    return () => unsubscribe();
  }, [scrollYProgress, orbitRotation, panelScale]);

  return (
    <section ref={containerRef} className="section">
      <Reveal>
        <div className="section-header-center">
          <div className="eyebrow">Protection System Orbit</div>
          <h2>Engineered Quality Documentation System</h2>
          <p style={{ maxWidth: 720, margin: "16px auto 0" }}>
            Six precision-engineered quality controls orbit your material — each verified, documented, and certified to ensure consistent protection from production to dispatch.
          </p>
        </div>
      </Reveal>

      <div className="protection-orbit-container">
        {/* Central material core */}
        <div className="orbit-center">
          <div className="orbit-core">
            <div className="orbit-core-icon">📋</div>
            <div className="orbit-core-label">Your Material</div>
            <div className="orbit-core-subtitle">Documentation System</div>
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

      <Reveal delay={0.2}>
        <div className="orbit-footer">
          Every control is precision-verified. Every measurement is documented. Every dispatch includes comprehensive certification for your quality assurance requirements.
        </div>
      </Reveal>
    </section>
  );
}
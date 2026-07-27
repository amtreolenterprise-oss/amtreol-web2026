"use client";

import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

/** Particle system: granules float and form into logo shape */
function ParticleSystem() {
  const particlesRef = useRef<THREE.Points>(null);
  const positionAttribute = useRef<Float32Array | null>(null);
  const targetPositions = useRef<Float32Array | null>(null);
  const timeRef = useRef(0);

  useEffect(() => {
    if (!particlesRef.current) return;

    const particleCount = 240;
    const geometry = new THREE.BufferGeometry();

    // Initial random positions across screen
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 8;
      positions[i + 1] = (Math.random() - 0.5) * 8;
      positions[i + 2] = (Math.random() - 0.5) * 2;
    }

    // Target positions: form "AMTREOL" text shape
    const targets = new Float32Array(particleCount * 3);
    createTextShape(targets, particleCount);

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: new THREE.Color("#5a3d8e"),
      size: 0.08,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.9,
    });

    particlesRef.current.geometry = geometry;
    particlesRef.current.material = material;
    positionAttribute.current = geometry.attributes.position.array as Float32Array;
    targetPositions.current = targets;
  }, []);

  useFrame(() => {
    if (!particlesRef.current || !positionAttribute.current || !targetPositions.current)
      return;

    timeRef.current += 0.016;
    const progress = Math.min(timeRef.current / 1.2, 1); // 1.2s formation time

    const positions = positionAttribute.current;
    const targets = targetPositions.current;

    for (let i = 0; i < positions.length; i += 3) {
      // Smooth easing towards target
      const easeProgress = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      positions[i] += (targets[i] - positions[i]) * easeProgress * 0.02;
      positions[i + 1] += (targets[i + 1] - positions[i + 1]) * easeProgress * 0.02;
      positions[i + 2] += (targets[i + 2] - positions[i + 2]) * easeProgress * 0.02;
    }

    (particlesRef.current.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  });

  return (
    <points ref={particlesRef} position={[0, 0, 0]}>
      <bufferGeometry />
      <pointsMaterial color="#5a3d8e" size={0.08} transparent opacity={0.92} />
    </points>
  );
}

function createTextShape(targetPositions: Float32Array, count: number) {
  // Simplified text particle distribution for "AMTREOL"
  // Create a loose arrangement that forms letter shapes
  let index = 0;

  // A
  for (let i = 0; i < 20; i++) {
    if (index < count * 3) {
      targetPositions[index++] = -1.8 + i * 0.15;
      targetPositions[index++] = Math.sin(i * 0.3) * 0.8;
      targetPositions[index++] = 0;
    }
  }

  // M
  for (let i = 0; i < 25; i++) {
    if (index < count * 3) {
      targetPositions[index++] = -0.8 + i * 0.12;
      targetPositions[index++] = Math.abs(Math.sin(i * 0.25)) * 0.9;
      targetPositions[index++] = 0;
    }
  }

  // T, R, E, O, L (simplified dots)
  const letterX = [0.8, 1.5, 2.1, 2.7, 3.3];
  for (let l = 0; l < letterX.length; l++) {
    for (let i = 0; i < (count - (index / 3)) / 5; i++) {
      if (index < count * 3) {
        targetPositions[index++] = letterX[l] + (Math.random() - 0.5) * 0.4;
        targetPositions[index++] = (Math.random() - 0.5) * 1;
        targetPositions[index++] = 0;
      }
    }
  }

  // Fill remaining with random points near center
  while (index < count * 3) {
    targetPositions[index++] = (Math.random() - 0.5) * 0.5;
    targetPositions[index++] = (Math.random() - 0.5) * 0.5;
    targetPositions[index++] = 0;
  }
}

function LoaderCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 3.5], fov: 75 }}
      gl={{ alpha: true, antialias: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <ParticleSystem />
      <Environment preset="sunset" />
      <fog attach="fog" args={["#f5f7f8", 2, 8]} />
    </Canvas>
  );
}

/** Premium cinematic loader — 1.8-2.8s duration with particle-to-logo animation */
export function Loader() {
  const [show, setShow] = useState(false);
  const [phase, setPhase] = useState<"particles" | "reveal" | "exit">("particles");

  useEffect(() => {
    if (sessionStorage.getItem("amtreol-intro-done")) return;
    setShow(true);

    // Phase 1: Particle formation (0.8s)
    const phase1Timer = setTimeout(() => {
      setPhase("reveal");
    }, 800);

    // Phase 2: Text reveal and glow (1.0s)
    // Phase 3: Exit transition (0.6s)
    const exitTimer = setTimeout(() => {
      setPhase("exit");
      sessionStorage.setItem("amtreol-intro-done", "1");
      setTimeout(() => setShow(false), 600);
    }, 2400); // Total: 800 + 1000 + 600 = 2.4s

    // Failsafe: always dismiss
    const failsafe = setTimeout(() => {
      sessionStorage.setItem("amtreol-intro-done", "1");
      setShow(false);
    }, 2800);

    return () => {
      clearTimeout(phase1Timer);
      clearTimeout(exitTimer);
      clearTimeout(failsafe);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02, filter: "blur(6px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* 3D particle canvas */}
          <div className="loader-canvas">
            <LoaderCanvas />
          </div>

          {/* Text reveal: appears during phase 1, stays through phase 2 */}
          <motion.div
            className="loader-text"
            initial={{ opacity: 0, y: 12 }}
            animate={phase === "exit" ? { opacity: 0, y: -20 } : { opacity: 1, y: 0 }}
            transition={{ duration: phase === "exit" ? 0.5 : 0.7, delay: 0.6 }}
          >
            <div className="loader-brand">AMTREOL<span className="dot">.</span></div>
            <div className="loader-tagline">
              Industrial Packaging Solutions
            </div>
            <div className="loader-subtitle">
              Beyond Bags. Engineered Industrial Protection.
            </div>
          </motion.div>

          {/* Glow effect: appears during reveal phase */}
          <motion.div
            className="loader-glow"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={phase === "reveal" ? { opacity: 0.6, scale: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8 }}
          />

          {/* Silver reflection pass */}
          <motion.div
            className="loader-reflection"
            initial={{ x: "-100%", opacity: 0 }}
            animate={phase === "reveal" ? { x: "100%", opacity: 0.4 } : { x: "100%", opacity: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

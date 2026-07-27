 "use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, ContactShadows, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";
import { SceneCanvas } from "./SceneCanvas";
import { FilmRoll, LinerBag, Granules, Floaty } from "./primitives";

/** Technical depth lines - industrial grid */
function TechnicalLines() {
  const lines = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const positions: number[] = [];

    // Horizontal lines
    for (let i = -5; i <= 5; i += 1) {
      positions.push(-8, i, -4, 8, i, -4);
    }

    // Vertical lines
    for (let i = -8; i <= 8; i += 1) {
      positions.push(i, -5, -4, i, 5, -4);
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return geometry;
  }, []);

  return (
    <lineSegments geometry={lines}>
      <lineBasicMaterial color="#bec7ce" transparent opacity={0.12} />
    </lineSegments>
  );
}

/** Gusset liner form - transparent layered structure */
function GussetForm({ position }: { position: [number, number, number] }) {
  return (
    <Floaty position={position} amp={0.25} speed={0.6}>
      <mesh>
        <boxGeometry args={[1.2, 1.8, 0.3]} />
        <MeshTransmissionMaterial
          color="#90afc3"
          thickness={0.4}
          roughness={0.1}
          transmission={0.96}
          ior={1.5}
          chromaticAberration={0.02}
          backside
        />
      </mesh>
    </Floaty>
  );
}

/** Film layers - floating transparent sheets */
function FilmLayers() {
  return (
    <group>
      <Floaty position={[-1.5, 1.8, -1.5]} amp={0.15} speed={0.45}>
        <mesh rotation={[0.3, 0.2, 0]}>
          <planeGeometry args={[1.8, 1.2]} />
          <meshStandardMaterial
            color="#8fd4ec"
            transparent
            opacity={0.25}
            side={THREE.DoubleSide}
            metalness={0.3}
            roughness={0.2}
          />
        </mesh>
      </Floaty>

      <Floaty position={[1.8, -1.2, -1.8]} amp={0.18} speed={0.5}>
        <mesh rotation={[-0.2, 0.5, 0.3]}>
          <planeGeometry args={[1.5, 1.0]} />
          <meshStandardMaterial
            color="#b8e7f2"
            transparent
            opacity={0.3}
            side={THREE.DoubleSide}
            metalness={0.4}
            roughness={0.15}
          />
        </mesh>
      </Floaty>
    </group>
  );
}

/** Soft factory silhouette in background */
function FactorySilhouette() {
  return (
    <group position={[0, -1, -8]}>
      {/* Abstract building shapes */}
      <mesh position={[-3, 1, 0]}>
        <boxGeometry args={[1.5, 3, 1]} />
        <meshStandardMaterial color="#d7e2e8" transparent opacity={0.15} />
      </mesh>
      <mesh position={[3, 0.8, 0]}>
        <boxGeometry args={[2, 2.5, 1]} />
        <meshStandardMaterial color="#d7e2e8" transparent opacity={0.12} />
      </mesh>
      <mesh position={[0, 1.5, -1]}>
        <boxGeometry args={[2.5, 4, 1.2]} />
        <meshStandardMaterial color="#e7ecef" transparent opacity={0.18} />
      </mesh>
    </group>
  );
}

/** Floating product universe: liner bag, gusset, rolls, tube, granules, film layers */
function Universe() {
  const group = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  useFrame(({ pointer, clock }) => {
    mouse.current.x += (pointer.x - mouse.current.x) * 0.03;
    mouse.current.y += (pointer.y - mouse.current.y) * 0.03;

    if (group.current) {
      // Slow, premium rotation with subtle mouse interaction
      const baseRotation = clock.getElapsedTime() * 0.015; // Slower rotation
      group.current.rotation.y = baseRotation + mouse.current.x * 0.15; // Reduced mouse influence
      group.current.rotation.x = -mouse.current.y * 0.08; // Reduced mouse influence
    }
  });

  return (
    <group ref={group}>
      {/* Technical grid lines in background */}
      <TechnicalLines />

      {/* Soft factory silhouette */}
      <FactorySilhouette />

      {/* Floating film layers */}
      <FilmLayers />

      {/* Central liner bag — the hero product */}
      <Floaty position={[0, 0.1, 0]} amp={0.22} speed={0.5}>
        <LinerBag w={1.5} h={2.1} d={0.55} />
      </Floaty>

      {/* Gusset liner form - transparent layered structure */}
      <GussetForm position={[-2.2, 0.3, -0.5]} />

      {/* Stretch film roll */}
      <Floaty position={[-2.9, 0.9, -1.2]} amp={0.3} speed={0.7}>
        <FilmRoll color="#8fd4ec" length={1.7} radius={0.42} rotation={[0.3, 0.4, 0.2]} />
      </Floaty>

      {/* Shrink film roll */}
      <Floaty position={[2.8, -0.7, -0.8]} amp={0.26} speed={0.55}>
        <FilmRoll color="#67c3d8" length={1.5} radius={0.5} rotation={[-0.2, -0.5, 0.35]} />
      </Floaty>

      {/* Liner tube roll (lay-flat) */}
      <Floaty position={[2.4, 1.5, -2]} amp={0.34} speed={0.8}>
        <FilmRoll color="#b8e7f2" length={1.2} radius={0.34} rotation={[0.5, 0.2, -0.4]} />
      </Floaty>

      {/* Extra roll deep in scene */}
      <Floaty position={[-2.3, -1.3, -2.4]} amp={0.28} speed={0.65}>
        <FilmRoll color="#a5dcE9" length={1.0} radius={0.3} rotation={[0.2, 0.9, 0.5]} />
      </Floaty>

      {/* Granules particles drifting */}
      <Granules count={320} spread={11} />

      {/* Soft shadows */}
      <ContactShadows position={[0, -2.2, 0]} opacity={0.4} blur={3.2} scale={14} far={4.5} />
    </group>
  );
}

export function HeroScene() {
  return (
    <div className="hero-canvas" aria-hidden>
      <SceneCanvas camera={[0, 0.4, 7.5]} fov={45}>
        <Universe />
        <Environment preset="city" />
        <fog attach="fog" args={["#f5f7f8", 10, 20]} />

        {/* Controlled purple glow accent light */}
        <pointLight position={[0, 2, 2]} intensity={0.4} color="#7253a8" distance={8} />
        <ambientLight intensity={0.6} />
      </SceneCanvas>
    </div>
  );
}

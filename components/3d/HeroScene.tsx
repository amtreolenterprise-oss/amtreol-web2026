 "use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, ContactShadows, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";
import { SceneCanvas } from "./SceneCanvas";
import { FilmRoll, LinerBag, Granules, Floaty } from "./primitives";

/** Industrial foundation grid - subtle technical depth */
function IndustrialGrid() {
  const gridRef = useRef<THREE.LineSegments>(null);
  const lines = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const positions: number[] = [];
    const gridSize = 12;
    const step = 1.5;

    // Horizontal lines - subtle industrial grid
    for (let i = -gridSize/2; i <= gridSize/2; i += step) {
      positions.push(-gridSize, 0, i, gridSize, 0, i);
    }

    // Vertical lines
    for (let i = -gridSize/2; i <= gridSize/2; i += step) {
      positions.push(i, 0, -gridSize, i, 0, gridSize);
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return geometry;
  }, []);

  return (
    <lineSegments ref={gridRef} geometry={lines}>
      <lineBasicMaterial color="#bec7ce" transparent opacity={0.08} linewidth={1} />
    </lineSegments>
  );
}

/** Gusset liner form - premium translucent structure */
function PremiumGussetForm({ position }: { position: [number, number, number] }) {
  return (
    <Floaty position={position} amp={0.18} speed={0.4}>
      <mesh>
        <boxGeometry args={[1.4, 2.0, 0.4]} />
        <MeshTransmissionMaterial
          color="#90afc3"
          thickness={0.3}
          roughness={0.05}
          transmission={0.97}
          ior={1.5}
          chromaticAberration={0.018}
          backside
          anisotropy={0.2}
        />
      </mesh>
      </Floaty>
    );
}

/** Translucent film layers - premium depth effect */
function PremiumFilmLayers() {
  return (
    <group>
      {/* Primary film layer - subtle royal violet tint */}
      <Floaty position={[-1.2, 1.4, -1.8]} amp={0.12} speed={0.35}>
        <mesh rotation={[0.2, 0.15, 0]}>
          <planeGeometry args={[2.2, 1.6]} />
          <MeshTransmissionMaterial
            color="#90afc3"
            thickness={0.2}
            roughness={0.08}
            transmission={0.98}
            ior={1.45}
            chromaticAberration={0.015}
            backside
            opacity={0.7}
          />
        </mesh>
      </Floaty>

      {/* Secondary film layer - graphite tint */}
      <Floaty position={[1.6, -0.9, -2.2]} amp={0.15} speed={0.42}>
        <mesh rotation={[-0.15, 0.4, 0.25]}>
          <planeGeometry args={[1.8, 1.2]} />
          <MeshTransmissionMaterial
            color="#7a8ba4"
            thickness={0.15}
            roughness={0.1}
            transmission={0.96}
            ior={1.4}
            chromaticAberration={0.01}
            backside
            opacity={0.6}
          />
        </mesh>
      </Floaty>

      {/* Distant film layer - subtle depth */}
      <Floaty position={[0, -1.8, -3.5]} amp={0.1} speed={0.28}>
        <mesh rotation={[0.1, -0.2, 0]}>
          <planeGeometry args={[2.0, 1.4]} />
          <meshStandardMaterial
            color="#a5b8c8"
            transparent
            opacity={0.3}
            side={THREE.DoubleSide}
            metalness={0.1}
            roughness={0.3}
          />
        </mesh>
      </Floaty>
    </group>
  );
}

/** Industrial production elements - coordinated product universe */
function IndustrialProductionElements() {
  return (
    <group>
      {/* Central premium liner bag - hero product */}
      <Floaty position={[0, 0.2, 0]} amp={0.15} speed={0.35}>
        <LinerBag w={1.6} h={2.2} d={0.6} premium />
      </Floaty>

      {/* Premium gusset form - coordinated companion */}
      <PremiumGussetForm position={[-2.4, 0.4, -0.8]} />

      {/* Stretch film roll - silver-blue */}
      <Floaty position={[-3.2, 1.1, -1.5]} amp={0.2} speed={0.5}>
        <FilmRoll color="#90afc3" length={1.8} radius={0.45} rotation={[0.25, 0.35, 0.15]} premium />
      </Floaty>

      {/* Shrink film roll - graphite */
      <Floaty position={[3.0, -0.8, -1.2]} amp={0.18} speed={0.45}>
        <FilmRoll color="#7a8ba4" length={1.6} radius={0.52} rotation={[-0.18, -0.45, 0.3]} premium />
      </Floaty>

      {/* Liner tube roll - royal violet accent */}}
      <Floaty position={[2.6, 1.6, -2.4]} amp={0.22} speed={0.6}>
        <FilmRoll color="#5a3d8e" length={1.4} radius={0.36} rotation={[0.4, 0.15, -0.35]} premium />
      </Floaty>

      {/* Background roll - subtle depth */}
      <Floaty position={[-2.5, -1.4, -3.0]} amp={0.16} speed={0.4}>
        <FilmRoll color="#a5b8c8" length={1.2} radius={0.32} rotation={[0.15, 0.8, 0.45]} premium />
      </Floaty>
    </group>
  );
}

/** Industrial production universe with coordinated elements */
function PremiumUniverse() {
  const group = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);

  useFrame(({ pointer, clock }) => {
    mouse.current.x += (pointer.x - mouse.current.x) * 0.02;
    mouse.current.y += (pointer.y - mouse.current.y) * 0.02;

    if (group.current) {
      // Slow, premium camera movement - coordinated universe rotation
      const baseRotation = clock.getElapsedTime() * 0.01; // Very slow rotation
      group.current.rotation.y = baseRotation + mouse.current.x * 0.08; // Subtle mouse influence
      group.current.rotation.x = -mouse.current.y * 0.05; // Minimal vertical movement
    }

    // Premium camera push - subtle zoom effect
    if (cameraRef.current) {
      const zoomFactor = 1 + Math.sin(clock.getElapsedTime() * 0.0015) * 0.02;
      cameraRef.current.position.z = 7.5 * zoomFactor;
    }
  });

  return (
    <group ref={group}>
      {/* Industrial foundation grid */}
      <IndustrialGrid />

      {/* Premium film layers for depth */}
      <PremiumFilmLayers />

      {/* Coordinated industrial production elements */}
      <IndustrialProductionElements />

      {/* Granules particles - subtle industrial atmosphere */}
      <Granules count={280} spread={12} size={0.06} />

      {/* Soft industrial shadows */}
      <ContactShadows
        position={[0, -2.4, 0]}
        opacity={0.35}
        blur={3.8}
        scale={16}
        far={5}
        color="#5a3d8e"
        resolution={1024}
      />
    </group>
  );
}

export function HeroScene() {
  return (
    <div className="hero-canvas" aria-hidden>
      <SceneCanvas camera={[0, 0.4, 7.5]} fov={45}>
        <PremiumUniverse />
        <Environment preset="city" background={false} environmentIntensity={0.6} />
        <fog attach="fog" args={["#f5f7f8", 12, 22]} />

        {/* Premium lighting system - silver-blue industrial feel */}
        <ambientLight intensity={0.5} color="#e7ecef" />
        <directionalLight
          position={[5, 8, 4]}
          intensity={0.8}
          color="#ffffff"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[0, 3, 2]} intensity={0.3} color="#7253a8" distance={10} decay={2} />
      </SceneCanvas>
    </div>
  );
}



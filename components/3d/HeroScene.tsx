"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";
import { SceneCanvas } from "./SceneCanvas";
import { FilmRoll, LinerBag, Granules, Floaty } from "./primitives";
import { useRenderMode, type RenderMode } from "./render-mode";
import { LocalEnvironment } from "./LocalEnvironment";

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

/** Film surface material — full transmission on capable devices, a cheap
    translucent physical material on weak devices (avoids the expensive
    transmission render passes while keeping the premium tint). */
function TransmissiveSurface({
  weak,
  color,
  thickness,
  roughness,
  transmission,
  ior,
  chromaticAberration,
  backside = false,
  anisotropy = 0,
  opacity = 1
}: {
  weak: boolean;
  color: string;
  thickness: number;
  roughness: number;
  transmission: number;
  ior: number;
  chromaticAberration: number;
  backside?: boolean;
  anisotropy?: number;
  opacity?: number;
}) {
  if (weak) {
    return (
      <meshPhysicalMaterial
        color={color}
        transparent
        opacity={Math.min(0.6, opacity)}
        roughness={0.15}
        metalness={0.05}
        side={THREE.DoubleSide}
        envMapIntensity={0.5}
      />
    );
  }
  return (
    <MeshTransmissionMaterial
      color={color}
      thickness={thickness}
      roughness={roughness}
      transmission={transmission}
      ior={ior}
      chromaticAberration={chromaticAberration}
      backside={backside}
      anisotropy={anisotropy}
      opacity={opacity}
    />
  );
}

/** Gusset liner form - premium translucent structure */
function PremiumGussetForm({
  position,
  enabled,
  weak
}: {
  position: [number, number, number];
  enabled: boolean;
  weak: boolean;
}) {
  return (
    <Floaty position={position} amp={0.18} speed={0.4} enabled={enabled}>
      <mesh>
        <boxGeometry args={[1.4, 2.0, 0.4]} />
        <TransmissiveSurface
          weak={weak}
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
function PremiumFilmLayers({ enabled, weak }: { enabled: boolean; weak: boolean }) {
  return (
    <group>
      {/* Primary film layer - subtle royal violet tint */}
      <Floaty position={[-1.2, 1.4, -1.8]} amp={0.12} speed={0.35} enabled={enabled}>
        <mesh rotation={[0.2, 0.15, 0]}>
          <planeGeometry args={[2.2, 1.6]} />
          <TransmissiveSurface
            weak={weak}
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
      <Floaty position={[1.6, -0.9, -2.2]} amp={0.15} speed={0.42} enabled={enabled}>
        <mesh rotation={[-0.15, 0.4, 0.25]}>
          <planeGeometry args={[1.8, 1.2]} />
          <TransmissiveSurface
            weak={weak}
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
      <Floaty position={[0, -1.8, -3.5]} amp={0.1} speed={0.28} enabled={enabled}>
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
function IndustrialProductionElements({ enabled, weak }: { enabled: boolean; weak: boolean }) {
  return (
    <group>
      {/* Central premium liner bag - hero product */}
      <Floaty position={[0, 0.2, 0]} amp={0.15} speed={0.35} enabled={enabled}>
        <LinerBag w={1.6} h={2.2} d={0.6} premium />
      </Floaty>

      {/* Premium gusset form - coordinated companion */}
      <PremiumGussetForm position={[-2.4, 0.4, -0.8]} enabled={enabled} weak={weak} />

      {/* Stretch film roll - silver-blue */}
      <Floaty position={[-3.2, 1.1, -1.5]} amp={0.2} speed={0.5} enabled={enabled}>
        <FilmRoll color="#90afc3" length={1.8} radius={0.45} rotation={[0.25, 0.35, 0.15]} premium />
      </Floaty>

      {/* Shrink film roll - graphite */}
      <Floaty position={[3.0, -0.8, -1.2]} amp={0.18} speed={0.45} enabled={enabled}>
        <FilmRoll color="#7a8ba4" length={1.6} radius={0.52} rotation={[-0.18, -0.45, 0.3]} premium />
      </Floaty>

      {/* Liner tube roll - royal violet accent */}
      <Floaty position={[2.6, 1.6, -2.4]} amp={0.22} speed={0.6} enabled={enabled}>
        <FilmRoll color="#5a3d8e" length={1.4} radius={0.36} rotation={[0.4, 0.15, -0.35]} premium />
      </Floaty>

      {/* Background roll - subtle depth */}
      <Floaty position={[-2.5, -1.4, -3.0]} amp={0.16} speed={0.4} enabled={enabled}>
        <FilmRoll color="#a5b8c8" length={1.2} radius={0.32} rotation={[0.15, 0.8, 0.45]} premium />
      </Floaty>
    </group>
  );
}

/** Industrial production universe with coordinated elements */
function PremiumUniverse({ mode }: { mode: RenderMode }) {
  const group = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const { weak, reduced, mobile } = mode;
  // Weak devices and reduced motion get a fully static composition.
  const motion = !weak && !reduced;

  useFrame(({ pointer, clock }) => {
    if (!group.current || !motion) return;
    const t = clock.getElapsedTime();
    mouse.current.x += (pointer.x - mouse.current.x) * 0.02;
    mouse.current.y += (pointer.y - mouse.current.y) * 0.02;

    // Slow, premium camera movement - coordinated universe rotation
    group.current.rotation.y = t * 0.01 + mouse.current.x * 0.08; // Subtle mouse influence
    group.current.rotation.x = -mouse.current.y * 0.05; // Minimal vertical movement
  });

  const granuleCount = reduced ? 40 : weak ? 110 : mobile ? 150 : 280;

  return (
    <group ref={group}>
      {/* Industrial foundation grid */}
      <IndustrialGrid />

      {/* Premium film layers for depth */}
      <PremiumFilmLayers enabled={motion} weak={weak} />

      {/* Coordinated industrial production elements */}
      <IndustrialProductionElements enabled={motion} weak={weak} />

      {/* Granules particles - subtle industrial atmosphere */}
      <Granules count={granuleCount} spread={12} size={0.06} animate={!reduced} />

      {/* Soft industrial shadows - static (frames=1) when the composition
          is static, lower resolution on weak devices */}
      <ContactShadows
        position={[0, -2.4, 0]}
        opacity={weak || reduced ? 0.25 : 0.35}
        blur={3.8}
        scale={16}
        far={5}
        color="#5a3d8e"
        resolution={weak ? 512 : 1024}
        frames={weak || reduced ? 1 : undefined}
      />
    </group>
  );
}

/** Industrial Protection hero scene — a fully self-contained composition
    (no externally fetched HDR/textures). The `frameloop` prop lets the
    render loop pause when the scene is off-screen, hidden, or after the
    Stage 4 transition completes. */
export function HeroScene({ frameloop = "always" }: { frameloop?: "always" | "never" }) {
  const mode = useRenderMode();

  return (
    <div
      className="hero-canvas"
      role="img"
      aria-label="A premium 3D visual of industrial film and liner packaging — film rolls, a liner bag and floating polymer granules."
    >
      <SceneCanvas camera={[0, 0.4, 7.5]} fov={45} frameloop={frameloop}>
        <PremiumUniverse mode={mode} />

        {/* Self-contained studio environment (Lightformers render a local
            cube map — no external HDR download, works offline). */}
        <LocalEnvironment />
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

"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows, Float } from "@react-three/drei";
import * as THREE from "three";
import { SceneCanvas } from "./SceneCanvas";
import { FilmRoll, LinerBag, Granules } from "./primitives";
import { LocalEnvironment } from "./LocalEnvironment";

const filmMat = (color: string, opacity = 0.9) => (
  <meshPhysicalMaterial
    color={color}
    roughness={0.15}
    transmission={0.5}
    thickness={0.35}
    transparent
    opacity={opacity}
    clearcoat={1}
    side={THREE.DoubleSide}
  />
);

/* ------------------------------------------------------------------ */
/* Liner Bags — film forms a bag that dimensionally unfolds from a flat
   lay-flat sheet into place, then settles into a calm idle sway. No
   continuous plastic "breathing". */
/* ------------------------------------------------------------------ */
function LinerBagsAnim() {
  const bag = useRef<THREE.Group>(null);
  const roll = useRef<THREE.Group>(null);
  const start = useRef<number | null>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (start.current === null) start.current = t;
    const elapsed = t - start.current;
    const intro = Math.min(elapsed / 1.8, 1);
    const ease = 1 - Math.pow(1 - intro, 3);
    if (bag.current) {
      bag.current.scale.set(1, 0.08 + 0.92 * ease, 1);
      bag.current.position.y = 0.1 + (1 - ease) * -0.5;
      bag.current.rotation.y = Math.sin(elapsed * 0.22) * 0.12;
    }
    if (roll.current) roll.current.rotation.x = t * 0.5;
  });

  return (
    <group position={[0, -0.3, 0]}>
      {/* source film roll feeding the bag */}
      <group ref={roll} position={[-2.2, 1.6, -1]}>
        <FilmRoll color="#9fd8e8" length={1.4} radius={0.36} />
      </group>
      {/* the liner bag — rests fully open at rest (static frame for
          frameloop="never" shows the complete bag, not a flat sheet) */}
      <group ref={bag} scale={[1, 1, 1]} position={[0, 0.1, 0]}>
        <LinerBag w={1.4} h={2} d={0.5} />
      </group>
      {/* industrial drum the bag fits into */}
      <mesh position={[0, -1.55, 0]}>
        <cylinderGeometry args={[1.05, 1.05, 1.1, 40]} />
        <meshStandardMaterial color="#22506b" roughness={0.5} metalness={0.6} />
      </mesh>
      <mesh position={[0, -1.0, 0]}>
        <torusGeometry args={[1.05, 0.045, 12, 40]} />
        <meshStandardMaterial color="#3a7893" metalness={0.8} roughness={0.3} />
      </mesh>
      <ContactShadows position={[0, -2.15, 0]} opacity={0.55} blur={2.4} scale={9} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Gusset Liner Bags — side gussets expand and contract                */
/* ------------------------------------------------------------------ */
function GussetAnim() {
  const left = useRef<THREE.Mesh>(null);
  const right = useRef<THREE.Mesh>(null);
  const body = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const expand = (Math.sin(t * 0.8) + 1) / 2;
    const angle = 0.15 + expand * 1.15; // gusset folds opening
    if (left.current) left.current.rotation.y = angle;
    if (right.current) right.current.rotation.y = -angle;
    if (body.current) {
      body.current.rotation.y = Math.sin(t * 0.3) * 0.5;
      body.current.position.y = Math.sin(t * 0.6) * 0.12;
    }
  });

  return (
    <group ref={body}>
      {/* flat front + back panels */}
      <mesh position={[0, 0, 0.35]}>
        <planeGeometry args={[1.5, 2.2, 4, 6]} />
        {filmMat("#bfeaf5")}
      </mesh>
      <mesh position={[0, 0, -0.35]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.5, 2.2, 4, 6]} />
        {filmMat("#bfeaf5")}
      </mesh>
      {/* expanding side gussets */}
      <mesh ref={left} position={[-0.75, 0, 0]}>
        <planeGeometry args={[0.7, 2.2, 2, 6]} />
        {filmMat("#8fd4ec", 0.8)}
      </mesh>
      <mesh ref={right} position={[0.75, 0, 0]}>
        <planeGeometry args={[0.7, 2.2, 2, 6]} />
        {filmMat("#8fd4ec", 0.8)}
      </mesh>
      <ContactShadows position={[0, -1.6, 0]} opacity={0.5} blur={2.4} scale={8} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Stretch Film — roll rotates, film sheet pulls out and wraps pallet  */
/* ------------------------------------------------------------------ */
function StretchAnim() {
  const roll = useRef<THREE.Group>(null);
  const wrap = useRef<THREE.Mesh>(null);
  const sheet = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (roll.current) {
      roll.current.rotation.x = t * 2.4;
      roll.current.position.y = 0.2 + Math.sin(t * 1.4) * 0.9; // roll travels up/down while wrapping
    }
    if (wrap.current) {
      // wrap layer grows around pallet load
      const grow = (Math.sin(t * 0.7) + 1) / 2;
      wrap.current.scale.setScalar(1 + grow * 0.04);
      (wrap.current.material as THREE.MeshPhysicalMaterial).opacity = 0.25 + grow * 0.45;
    }
    if (sheet.current) sheet.current.rotation.y = t * 0.6;
  });

  return (
    <group position={[0, -0.4, 0]} rotation={[0, 0.4, 0]}>
      {/* pallet */}
      <mesh position={[0, -1.35, 0]}>
        <boxGeometry args={[2.4, 0.22, 2.4]} />
        <meshStandardMaterial color="#6b4f2f" roughness={0.9} />
      </mesh>
      {/* stacked boxes */}
      {[
        [-0.6, -0.78, -0.6], [0.6, -0.78, -0.6], [-0.6, -0.78, 0.6], [0.6, -0.78, 0.6],
        [-0.6, -0.1, 0], [0.6, -0.1, 0], [0, 0.58, 0]
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <boxGeometry args={[1.08, 0.62, 1.08]} />
          <meshStandardMaterial color="#b98d54" roughness={0.85} />
        </mesh>
      ))}
      {/* transparent stretch wrap growing around the load */}
      <mesh ref={wrap} position={[0, -0.35, 0]}>
        <cylinderGeometry args={[1.75, 1.75, 2.3, 36, 1, true]} />
        <meshPhysicalMaterial
          color="#bfeaf5"
          roughness={0.05}
          transmission={0.7}
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* the rotating film roll orbiting the pallet */}
      <group ref={roll} position={[2.3, 0.2, 0]}>
        <FilmRoll color="#8fd4ec" length={1.5} radius={0.3} rotation={[0, 0, Math.PI / 2]} />
      </group>
      <ContactShadows position={[0, -1.55, 0]} opacity={0.55} blur={2.2} scale={10} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Shrink Film — film tightens over bottle bundle with heat-wave rings */
/* ------------------------------------------------------------------ */
function ShrinkAnim() {
  const film = useRef<THREE.Mesh>(null);
  const rings = useRef<THREE.Group>(null);
  const bundle = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const shrink = (Math.sin(t * 0.7) + 1) / 2; // 0 loose → 1 tight
    if (film.current) {
      const s = 1.35 - shrink * 0.32;
      film.current.scale.set(s, 1 - shrink * 0.06, s);
      (film.current.material as THREE.MeshPhysicalMaterial).opacity = 0.35 + shrink * 0.4;
    }
    if (rings.current) {
      rings.current.children.forEach((ring, i) => {
        const phase = (t * 0.9 + i * 0.33) % 1;
        ring.position.y = -1 + phase * 2.4;
        ring.scale.setScalar(1 + phase * 0.25);
        ((ring as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.35 * (1 - phase);
      });
    }
    if (bundle.current) bundle.current.rotation.y = t * 0.3;
  });

  return (
    <group ref={bundle} position={[0, -0.2, 0]}>
      {/* 3x2 bottle bundle */}
      {[-0.55, 0, 0.55].map((x) =>
        [-0.3, 0.3].map((z) => (
          <group key={`${x}${z}`} position={[x, 0, z]}>
            <mesh position={[0, -0.2, 0]}>
              <cylinderGeometry args={[0.26, 0.26, 1.5, 20]} />
              <meshPhysicalMaterial color="#7ec8dd" roughness={0.1} transmission={0.6} transparent opacity={0.9} />
            </mesh>
            <mesh position={[0, 0.72, 0]}>
              <cylinderGeometry args={[0.09, 0.2, 0.36, 16]} />
              <meshPhysicalMaterial color="#7ec8dd" roughness={0.1} transparent opacity={0.9} />
            </mesh>
            <mesh position={[0, 0.95, 0]}>
              <cylinderGeometry args={[0.1, 0.1, 0.12, 16]} />
              <meshStandardMaterial color="#2dd4bf" />
            </mesh>
          </group>
        ))
      )}
      {/* shrink film sleeve */}
      <mesh ref={film} position={[0, 0, 0]}>
        <cylinderGeometry args={[0.95, 0.95, 2.1, 32, 1, true]} />
        <meshPhysicalMaterial
          color="#bfeaf5"
          roughness={0.08}
          transmission={0.65}
          transparent
          opacity={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* heat-wave rings rising */}
      <group ref={rings}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.15, 0.02, 8, 40]} />
            <meshBasicMaterial color="#ff9a5a" transparent opacity={0.3} />
          </mesh>
        ))}
      </group>
      <ContactShadows position={[0, -1.15, 0]} opacity={0.5} blur={2.2} scale={8} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Liner Tube — blown film bubble rises, lay-flat, winds onto roll     */
/* ------------------------------------------------------------------ */
function LinerTubeAnim() {
  const bubble = useRef<THREE.Mesh>(null);
  const winder = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (bubble.current) {
      const breathe = 1 + Math.sin(t * 1.1) * 0.06;
      bubble.current.scale.set(breathe, 1, breathe);
    }
    if (winder.current) winder.current.rotation.x = t * 1.6;
  });

  return (
    <group position={[0, -0.2, 0]}>
      {/* die head */}
      <mesh position={[0, -1.7, 0]}>
        <cylinderGeometry args={[0.75, 0.95, 0.5, 32]} />
        <meshStandardMaterial color="#2c4a5e" metalness={0.7} roughness={0.35} />
      </mesh>
      {/* rising blown-film bubble */}
      <mesh ref={bubble} position={[0, 0, 0]}>
        <cylinderGeometry args={[0.62, 0.5, 2.8, 32, 8, true]} />
        <meshPhysicalMaterial
          color="#bfeaf5"
          roughness={0.05}
          transmission={0.7}
          transparent
          opacity={0.6}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* collapsing frame (lay-flat) */}
      <mesh position={[0, 1.55, 0]} rotation={[0, 0, 0.02]}>
        <boxGeometry args={[1.5, 0.08, 0.3]} />
        <meshStandardMaterial color="#3a7893" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* flat tube travelling to winder */}
      <mesh position={[1.15, 1.72, 0]} rotation={[0, 0, -0.25]}>
        <planeGeometry args={[1.6, 0.5]} />
        {filmMat("#bfeaf5", 0.75)}
      </mesh>
      {/* winding roll */}
      <group ref={winder} position={[2.15, 1.45, 0]}>
        <FilmRoll color="#8fd4ec" length={0.7} radius={0.34} />
      </group>
      <ContactShadows position={[0, -2, 0]} opacity={0.5} blur={2.4} scale={9} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Custom Industrial Films — roll with orbiting option nodes           */
/* ------------------------------------------------------------------ */
function CustomFilmsAnim() {
  const orbit = useRef<THREE.Group>(null);
  const roll = useRef<THREE.Group>(null);
  const options = useMemo(
    () => ["#5a3d8e", "#90afc3", "#7253a8", "#6f8597", "#bec7ce"],
    []
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (orbit.current) {
      orbit.current.rotation.y = t * 0.5;
      orbit.current.children.forEach((node, i) => {
        node.position.y = Math.sin(t * 1.2 + i * 1.3) * 0.3;
      });
    }
    if (roll.current) roll.current.rotation.x = t * 0.7;
  });

  return (
    <group>
      <group ref={roll}>
        <FilmRoll color="#9fd8e8" length={2.4} radius={0.6} />
      </group>
      {/* orbiting option nodes: micron / width / color / additive / application */}
      <group ref={orbit}>
        {options.map((c, i) => {
          const a = (i / options.length) * Math.PI * 2;
          return (
            <group key={c} position={[Math.cos(a) * 2.1, 0, Math.sin(a) * 2.1]}>
              <mesh>
                <icosahedronGeometry args={[0.2, 1]} />
                <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.5} roughness={0.3} />
              </mesh>
              <mesh>
                <torusGeometry args={[0.32, 0.012, 8, 32]} />
                <meshBasicMaterial color={c} transparent opacity={0.4} />
              </mesh>
            </group>
          );
        })}
      </group>
      <Granules count={90} spread={6} />
      <ContactShadows position={[0, -1.6, 0]} opacity={0.5} blur={2.4} scale={9} />
    </group>
  );
}

/* ------------------------------------------------------------------ */

export const PRODUCT_ANIMS = {
  "liner-bags": LinerBagsAnim,
  "gusset-liner-bags": GussetAnim,
  "stretch-film": StretchAnim,
  "shrink-film": ShrinkAnim,
  "liner-tube": LinerTubeAnim,
  "custom-industrial-films": CustomFilmsAnim
} as const;

const scenes = PRODUCT_ANIMS;

export type ProductSceneKey = keyof typeof scenes;

export function ProductScene({
  id,
  frameloop = "always"
}: {
  id: ProductSceneKey;
  frameloop?: "always" | "never";
}) {
  const Anim = scenes[id];
  return (
    <SceneCanvas camera={[0, 0.5, 6.5]} fov={44} frameloop={frameloop}>
      <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.25}>
        <Anim />
      </Float>
      <LocalEnvironment />
      <fog attach="fog" args={["#e9eef1", 8, 17]} />
    </SceneCanvas>
  );
}

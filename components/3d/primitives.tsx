"use client";

import { useRef, useMemo } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import * as THREE from "three";

/** Industrial film roll: outer film wrap + inner core tube. */
export function FilmRoll({
  color = "#9fd8e8",
  length = 2.2,
  radius = 0.55,
  ...props
}: {
  color?: string;
  length?: number;
  radius?: number;
} & ThreeElements["group"]) {
  return (
    <group {...props}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[radius, radius, length, 48]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.25}
          metalness={0.1}
          clearcoat={0.8}
          clearcoatRoughness={0.2}
        />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[radius * 0.32, radius * 0.32, length + 0.3, 32]} />
        <meshStandardMaterial color="#3b2f23" roughness={0.9} />
      </mesh>
    </group>
  );
}

/** Soft plastic liner bag built from a rounded box with film-like material. */
export function LinerBag({
  color = "#bfeaf5",
  w = 1.3,
  h = 1.9,
  d = 0.5,
  ...props
}: {
  color?: string;
  w?: number;
  h?: number;
  d?: number;
} & ThreeElements["group"]) {
  return (
    <group {...props}>
      <mesh>
        <boxGeometry args={[w, h, d, 6, 8, 3]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.15}
          transmission={0.55}
          thickness={0.4}
          transparent
          opacity={0.92}
          clearcoat={1}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* top seal fold */}
      <mesh position={[0, h / 2 + 0.06, 0]}>
        <boxGeometry args={[w * 1.02, 0.12, d * 0.5]} />
        <meshPhysicalMaterial color={color} roughness={0.3} transparent opacity={0.85} />
      </mesh>
    </group>
  );
}

/** Floating polymer granules particle field. */
export function Granules({ count = 220, spread = 9 }: { count?: number; spread?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        pos: new THREE.Vector3(
          (Math.random() - 0.5) * spread,
          (Math.random() - 0.5) * spread * 0.7,
          (Math.random() - 0.5) * spread * 0.6 - 1
        ),
        speed: 0.15 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
        scale: 0.02 + Math.random() * 0.05
      })),
    [count, spread]
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (!ref.current) return;
    seeds.forEach((s, i) => {
      dummy.position.set(
        s.pos.x + Math.sin(t * s.speed + s.phase) * 0.35,
        s.pos.y + Math.sin(t * s.speed * 1.3 + s.phase) * 0.5,
        s.pos.z + Math.cos(t * s.speed + s.phase) * 0.25
      );
      dummy.scale.setScalar(s.scale);
      dummy.updateMatrix();
      ref.current!.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial color="#7fe7da" emissive="#2dd4bf" emissiveIntensity={0.55} roughness={0.4} />
    </instancedMesh>
  );
}

/** Slow group rotation + gentle float, used to give scenes life. */
export function Floaty({
  children,
  amp = 0.18,
  speed = 0.6,
  rot = 0.12,
  ...props
}: {
  children: React.ReactNode;
  amp?: number;
  speed?: number;
  rot?: number;
} & ThreeElements["group"]) {
  const ref = useRef<THREE.Group>(null);
  const base = useRef<number>(Math.random() * Math.PI * 2);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (!ref.current) return;
    ref.current.position.y = Math.sin(t * speed + base.current) * amp;
    ref.current.rotation.y = Math.sin(t * rot + base.current) * 0.4;
  });
  return (
    <group {...props}>
      <group ref={ref}>{children}</group>
    </group>
  );
}

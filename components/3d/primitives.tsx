"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Text } from "@react-three/drei";

/** Premium floating animation with controlled, elegant motion */
export function Floaty({
  children,
  position = [0, 0, 0],
  amp = 0.15,
  speed = 0.5,
  enabled = true
}: {
  children: React.ReactNode;
  position?: [number, number, number];
  amp?: number;
  speed?: number;
  enabled?: boolean;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (ref.current && enabled) {
      // Premium, controlled floating motion with industrial precision
      const t = clock.getElapsedTime() * speed;
      ref.current.position.y = position[1] + Math.sin(t) * amp * 0.6;
      ref.current.position.x = position[0] + Math.sin(t * 0.6) * amp * 0.2;
      ref.current.position.z = position[2] + Math.cos(t * 0.4) * amp * 0.15;

      // Very subtle, elegant rotation
      ref.current.rotation.y = Math.sin(t * 0.3) * 0.01;
      ref.current.rotation.x = Math.cos(t * 0.2) * 0.005;
    }
  });

  return (
    <group ref={ref} position={position}>
      {children}
    </group>
  );
}

/** Liner bag form — clean and technical */
export function LinerBag({ w = 1, h = 1.8, d = 0.4, premium = false }: { w?: number; h?: number; d?: number; premium?: boolean }) {
  return (
    <group>
      {/* Main bag body */}
      <mesh castShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial
          color={premium ? "#eef4f8" : "#f0f4f7"}
          metalness={premium ? 0.2 : 0.1}
          roughness={premium ? 0.2 : 0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Top seal */}
      <mesh position={[0, h / 2 - 0.05, 0]}>
        <boxGeometry args={[w * 1.05, 0.1, d * 1.1]} />
        <meshStandardMaterial color="#d7e2e8" metalness={0.2} roughness={0.2} />
      </mesh>

      {/* Side folds */}
      <mesh position={[w / 2 + 0.02, 0, 0]}>
        <boxGeometry args={[0.04, h * 0.9, d * 0.9]} />
        <meshStandardMaterial color="#e7ecef" metalness={0.1} roughness={0.4} />
      </mesh>
      <mesh position={[-w / 2 - 0.02, 0, 0]}>
        <boxGeometry args={[0.04, h * 0.9, d * 0.9]} />
        <meshStandardMaterial color="#e7ecef" metalness={0.1} roughness={0.4} />
      </mesh>
    </group>
  );
}

/** Film roll — clean and technical */
export function FilmRoll({
  color = "#8fd4ec",
  length = 1.5,
  radius = 0.4,
  rotation = [0, 0, 0],
  premium = false
}: {
  color?: string;
  length?: number;
  radius?: number;
  rotation?: [number, number, number];
  premium?: boolean;
}) {
  return (
    <group rotation={rotation}>
      {/* Core */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[radius * 0.3, radius * 0.3, length * 1.1, 16]} />
        <meshStandardMaterial color="#d7e2e8" metalness={0.3} roughness={0.2} />
      </mesh>

      {/* Film layers */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[radius, radius, length, 32, 1, true]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={premium ? 0.9 : 0.85}
          metalness={premium ? 0.3 : 0.2}
          roughness={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Film edges */}
      <mesh position={[0, 0, length / 2]}>
        <cylinderGeometry args={[radius, radius, 0.02, 32]} />
        <meshStandardMaterial color={color} metalness={0.1} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, -length / 2]}>
        <cylinderGeometry args={[radius, radius, 0.02, 32]} />
        <meshStandardMaterial color={color} metalness={0.1} roughness={0.3} />
      </mesh>
    </group>
  );
}

/** Granules — subtle particle system */
export function Granules({ count = 200, spread = 8, size = 0.05 }: { count?: number; spread?: number; size?: number }) {
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * spread;
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread * 0.8;

      sizes[i] = 0.04 + Math.random() * 0.04;

      const color = new THREE.Color(
        new THREE.Color("#f0f4f7").lerp(new THREE.Color("#d7e2e8"), Math.random() * 0.5)
      );
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    return { positions, sizes, colors };
  }, [count, spread]);

  const ref = useRef<THREE.Points>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      const positions = ref.current.geometry.attributes.position.array;
      const time = clock.getElapsedTime();

      for (let i = 0; i < count; i++) {
        // Very subtle, slow movement
        positions[i * 3 + 1] += Math.sin(time * 0.3 + i) * 0.0005;
        positions[i * 3] += Math.cos(time * 0.2 + i) * 0.0003;
        positions[i * 3 + 2] += Math.sin(time * 0.4 + i) * 0.0002;

        // Reset if particles drift too far
        if (positions[i * 3 + 1] < -spread * 0.4) {
          positions[i * 3 + 1] = spread * 0.3;
        }
      }

      ref.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={particles.positions}
          count={count}
          itemSize={3}
          args={[particles.positions, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          array={particles.sizes}
          count={count}
          itemSize={1}
          args={[particles.sizes, 1]}
        />
        <bufferAttribute
          attach="attributes-color"
          array={particles.colors}
          count={count}
          itemSize={3}
          args={[particles.colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/** Technical text label */
export function TechLabel({
  text,
  position = [0, 0, 0],
  size = 0.2,
  color = "#4a5568"
}: {
  text: string;
  position?: [number, number, number];
  size?: number;
  color?: string;
}) {
  return (
    <Text
      position={position}
      fontSize={size}
      color={color}
      anchorX="center"
      anchorY="middle"
      font="/fonts/Inter-Regular.woff"
    >
      {text}
    </Text>
  );
}

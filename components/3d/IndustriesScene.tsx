"use client";

import { useRef } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { ContactShadows, Float } from "@react-three/drei";
import * as THREE from "three";
import { SceneCanvas } from "./SceneCanvas";
import { Granules } from "./primitives";
import { LocalEnvironment } from "./LocalEnvironment";

/* Floating objects that belong to Amtreol's industries:
   chemical drum, pharma capsule, water bottle, grain sack (agriculture),
   fabric roll (textile), carton box (logistics/FMCG/export). */

function ChemicalDrum(props: ThreeElements["group"]) {
  return (
    <group {...props}>
      <mesh>
        <cylinderGeometry args={[0.55, 0.55, 1.5, 36]} />
        <meshStandardMaterial color="#1d5f8a" metalness={0.55} roughness={0.35} />
      </mesh>
      {[-0.45, 0, 0.45].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <torusGeometry args={[0.56, 0.028, 10, 36]} />
          <meshStandardMaterial color="#3a89b8" metalness={0.8} roughness={0.25} />
        </mesh>
      ))}
      <mesh position={[0, 0.78, 0]}>
        <cylinderGeometry args={[0.5, 0.55, 0.06, 36]} />
        <meshStandardMaterial color="#2a719f" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

function PharmaCapsule(props: ThreeElements["group"]) {
  return (
    <group {...props}>
      <mesh position={[0, 0.22, 0]}>
        <capsuleGeometry args={[0.28, 0.42, 8, 24]} />
        <meshPhysicalMaterial color="#2dd4bf" roughness={0.2} clearcoat={1} />
      </mesh>
      <mesh position={[0, -0.16, 0]}>
        <capsuleGeometry args={[0.285, 0.4, 8, 24]} />
        <meshPhysicalMaterial color="#eaf4f8" roughness={0.15} clearcoat={1} />
      </mesh>
    </group>
  );
}

function WaterBottle(props: ThreeElements["group"]) {
  return (
    <group {...props}>
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 1.3, 24]} />
        <meshPhysicalMaterial color="#7ec8dd" roughness={0.05} transmission={0.7} transparent opacity={0.9} thickness={0.4} />
      </mesh>
      <mesh position={[0, 0.66, 0]}>
        <cylinderGeometry args={[0.1, 0.24, 0.34, 20]} />
        <meshPhysicalMaterial color="#7ec8dd" roughness={0.05} transparent opacity={0.9} />
      </mesh>
      <mesh position={[0, 0.88, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.14, 20]} />
        <meshStandardMaterial color="#38bdf8" roughness={0.3} />
      </mesh>
    </group>
  );
}

function GrainSack(props: ThreeElements["group"]) {
  return (
    <group {...props}>
      <mesh>
        <boxGeometry args={[0.95, 1.25, 0.55, 4, 5, 3]} />
        <meshStandardMaterial color="#c9a15f" roughness={0.9} />
      </mesh>
      {/* cinched top */}
      <mesh position={[0, 0.72, 0]} rotation={[0, 0.4, 0]}>
        <coneGeometry args={[0.3, 0.32, 10]} />
        <meshStandardMaterial color="#b8904e" roughness={0.95} />
      </mesh>
      {/* transparent Amtreol liner peeking above the sack */}
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.4, 0.46, 0.35, 20, 1, true]} />
        <meshPhysicalMaterial color="#bfeaf5" roughness={0.1} transmission={0.6} transparent opacity={0.55} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function FabricRoll(props: ThreeElements["group"]) {
  return (
    <group {...props}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.42, 0.42, 1.5, 32]} />
        <meshStandardMaterial color="#d9b26a" roughness={0.75} />
      </mesh>
      {/* unrolled fabric flap */}
      <mesh position={[0.15, -0.5, 0.28]} rotation={[-0.5, 0, 0]}>
        <planeGeometry args={[1.35, 0.75, 6, 4]} />
        <meshStandardMaterial color="#e3c184" roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.1, 0.1, 1.75, 16]} />
        <meshStandardMaterial color="#5e4326" roughness={0.9} />
      </mesh>
    </group>
  );
}

function CartonBox(props: ThreeElements["group"]) {
  return (
    <group {...props}>
      <mesh>
        <boxGeometry args={[0.95, 0.75, 0.95]} />
        <meshStandardMaterial color="#b98d54" roughness={0.85} />
      </mesh>
      {/* stretch-film band around the carton */}
      <mesh>
        <boxGeometry args={[0.99, 0.3, 0.99]} />
        <meshPhysicalMaterial color="#bfeaf5" roughness={0.05} transmission={0.65} transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

/** Slow orbital carousel: all six industry objects circle a glowing core. */
function IndustryUniverse() {
  const ring = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime;
    mouse.current.x += (pointer.x - mouse.current.x) * 0.04;
    mouse.current.y += (pointer.y - mouse.current.y) * 0.04;
    if (ring.current) {
      ring.current.rotation.y = t * 0.16 + mouse.current.x * 0.3;
      ring.current.rotation.x = Math.sin(t * 0.1) * 0.06 - mouse.current.y * 0.1;
      // gentle individual bobbing, phase-shifted so the ring feels alive
      ring.current.children.forEach((child, i) => {
        child.position.y = Math.sin(t * 0.7 + i * 1.05) * 0.28;
        child.rotation.y = t * 0.3 + i;
      });
    }
  });

  const R = 2.75;
  const items = [ChemicalDrum, PharmaCapsule, WaterBottle, GrainSack, FabricRoll, CartonBox];

  return (
    <group>
      {/* glowing protection core */}
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.5}>
        <mesh>
          <icosahedronGeometry args={[0.55, 1]} />
          <meshStandardMaterial
            color="#5a3d8e"
            emissive="#7253a8"
            emissiveIntensity={0.7}
            wireframe
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.38, 2]} />
          <meshStandardMaterial color="#e7ecef" emissive="#90afc3" emissiveIntensity={0.3} roughness={0.2} metalness={0.4} />
        </mesh>
      </Float>

      {/* orbit ring guide */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[R, 0.008, 8, 90]} />
        <meshBasicMaterial color="#5a3d8e" transparent opacity={0.3} />
      </mesh>

      {/* the six industry objects on the ring */}
      <group ref={ring}>
        {items.map((Item, i) => {
          const a = (i / items.length) * Math.PI * 2;
          return (
            <group key={i} position={[Math.cos(a) * R, 0, Math.sin(a) * R]} scale={0.9}>
              <Item />
            </group>
          );
        })}
      </group>

      <Granules count={160} spread={9} />
      <ContactShadows position={[0, -2.3, 0]} opacity={0.45} blur={2.6} scale={13} />
    </group>
  );
}

export function IndustriesScene({ frameloop = "always" }: { frameloop?: "always" | "never" }) {
  return (
    <SceneCanvas camera={[0, 1.4, 7.8]} fov={46} frameloop={frameloop}>
      <IndustryUniverse />
      <LocalEnvironment />
      <fog attach="fog" args={["#f5f7f8", 10, 20]} />
    </SceneCanvas>
  );
}

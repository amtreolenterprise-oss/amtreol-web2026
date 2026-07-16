"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { SceneCanvas } from "./SceneCanvas";
import { FilmRoll, LinerBag, Granules, Floaty } from "./primitives";

/** Floating product universe: liner bag, stretch/shrink rolls, liner tube, granules. */
function Universe() {
  const group = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useFrame(({ pointer }) => {
    mouse.current.x += (pointer.x - mouse.current.x) * 0.04;
    mouse.current.y += (pointer.y - mouse.current.y) * 0.04;
    if (group.current) {
      group.current.rotation.y = mouse.current.x * 0.25;
      group.current.rotation.x = -mouse.current.y * 0.12;
    }
  });

  return (
    <group ref={group}>
      {/* central liner bag — the hero product */}
      <Floaty position={[0, 0.1, 0]} amp={0.22} speed={0.5}>
        <LinerBag w={1.5} h={2.1} d={0.55} />
      </Floaty>

      {/* stretch film roll */}
      <Floaty position={[-2.9, 0.9, -1.2]} amp={0.3} speed={0.7}>
        <FilmRoll color="#8fd4ec" length={1.7} radius={0.42} rotation={[0.3, 0.4, 0.2]} />
      </Floaty>

      {/* shrink film roll */}
      <Floaty position={[2.8, -0.7, -0.8]} amp={0.26} speed={0.55}>
        <FilmRoll color="#67c3d8" length={1.5} radius={0.5} rotation={[-0.2, -0.5, 0.35]} />
      </Floaty>

      {/* liner tube roll (lay-flat) */}
      <Floaty position={[2.4, 1.5, -2]} amp={0.34} speed={0.8}>
        <FilmRoll color="#b8e7f2" length={1.2} radius={0.34} rotation={[0.5, 0.2, -0.4]} />
      </Floaty>

      {/* extra roll deep in scene */}
      <Floaty position={[-2.3, -1.3, -2.4]} amp={0.28} speed={0.65}>
        <FilmRoll color="#a5dcE9" length={1.0} radius={0.3} rotation={[0.2, 0.9, 0.5]} />
      </Floaty>

      <Granules count={260} spread={10} />

      <ContactShadows position={[0, -2.2, 0]} opacity={0.5} blur={2.6} scale={12} far={4} />
    </group>
  );
}

export function HeroScene() {
  return (
    <div className="hero-canvas" aria-hidden>
      <SceneCanvas camera={[0, 0.4, 7.5]} fov={45}>
        <Universe />
        <Environment preset="city" />
        <fog attach="fog" args={["#060d14", 9, 18]} />
      </SceneCanvas>
    </div>
  );
}

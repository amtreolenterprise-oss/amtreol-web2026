"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SceneCanvas } from "./SceneCanvas";
import { PRODUCT_ANIMS, type ProductSceneKey } from "./ProductScenes";
import { LocalEnvironment } from "./LocalEnvironment";
import { useSceneFrameloop } from "./render-mode";

const KEYS = Object.keys(PRODUCT_ANIMS) as ProductSceneKey[];

/** All six product animations live in ONE canvas; the active one scales in
    with a spin while the others collapse away — smooth morph, no WebGL
    context recreation when switching products. */
function MorphRig({ active }: { active: ProductSceneKey }) {
  const refs = useRef<Partial<Record<ProductSceneKey, THREE.Group | null>>>({});

  useFrame((_, delta) => {
    KEYS.forEach((k) => {
      const g = refs.current[k];
      if (!g) return;
      const target = k === active ? 1 : 0;
      const s = THREE.MathUtils.damp(g.scale.x, target, 5.5, delta);
      g.scale.setScalar(Math.max(s, 0.0001));
      g.visible = s > 0.02; // skip rendering collapsed scenes
      g.rotation.y = THREE.MathUtils.damp(
        g.rotation.y,
        k === active ? 0 : Math.PI * 0.7,
        4.5,
        delta
      );
    });
  });

  return (
    <group>
      {KEYS.map((k) => {
        const Anim = PRODUCT_ANIMS[k];
        return (
          <group
            key={k}
            ref={(el) => {
              refs.current[k] = el;
            }}
            scale={k === active ? 1 : 0.0001}
          >
            <Anim />
          </group>
        );
      })}
    </group>
  );
}

export function ProductSelectorScene({ active }: { active: ProductSceneKey }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const frameloop = useSceneFrameloop();

  return (
    <div ref={wrapRef} style={{ position: "absolute", inset: 0 }}>
      <SceneCanvas camera={[0, 0.5, 6.8]} fov={44} frameloop={frameloop}>
        <MorphRig active={active} />
        <LocalEnvironment />
        <fog attach="fog" args={["#e9eef1", 8, 17]} />
      </SceneCanvas>
    </div>
  );
}

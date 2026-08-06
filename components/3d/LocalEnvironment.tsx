"use client";

import { Environment, Lightformer } from "@react-three/drei";

/** Self-contained studio environment — Lightformers render a local cube map
    so the scenes never fetch an external HDR/texture (works offline, no
    hotlinked assets). Matches the brand palette: white key, silver/ice fill
    and a subtle royal-violet accent. */
export function LocalEnvironment() {
  return (
    <Environment resolution={512}>
      <group rotation={[-Math.PI / 3, 0, 0]}>
        <Lightformer
          intensity={1.1}
          rotation-x={Math.PI / 2}
          position={[0, 5, -9]}
          scale={[12, 12, 1]}
          color="#ffffff"
        />
        <Lightformer
          intensity={0.7}
          rotation-y={Math.PI / 2}
          position={[-5, 1, -1]}
          scale={[18, 0.5, 1]}
          color="#e7ecef"
        />
        <Lightformer
          intensity={0.55}
          rotation-y={-Math.PI / 2}
          position={[5, -1, -1]}
          scale={[18, 0.5, 1]}
          color="#90afc3"
        />
        <Lightformer
          intensity={0.45}
          rotation-y={Math.PI}
          position={[0, 2, 5]}
          scale={[18, 0.5, 1]}
          color="#7253a8"
        />
      </group>
    </Environment>
  );
}

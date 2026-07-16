"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, type ReactNode } from "react";

export function SceneCanvas({
  children,
  camera = [0, 0.6, 7] as [number, number, number],
  fov = 42
}: {
  children: ReactNode;
  camera?: [number, number, number];
  fov?: number;
}) {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: camera, fov }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[6, 8, 5]} intensity={1.4} color="#dff6ff" />
        <directionalLight position={[-6, -2, -4]} intensity={0.5} color="#2dd4bf" />
        <pointLight position={[0, 3, 2]} intensity={0.7} color="#38bdf8" />
        {children}
      </Suspense>
    </Canvas>
  );
}

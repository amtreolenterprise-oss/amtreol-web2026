"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useMemo, type ReactNode } from "react";
import { useRenderMode } from "@/components/3d/render-mode";

const DESKTOP_DPR: [number, number] = [1, 1.8];
const MOBILE_DPR: [number, number] = [1, 1.3];
const WEAK_DPR: [number, number] = [1, 1.15];

export function SceneCanvas({
  children,
  camera = [0, 0.6, 7] as [number, number, number],
  fov = 42,
  frameloop = "always"
}: {
  children: ReactNode;
  camera?: [number, number, number];
  fov?: number;
  frameloop?: "always" | "never";
}) {
  // Capped DPR with a lower ceiling on small screens and weak devices —
  // GPU fill-rate is the biggest mobile cost and this is decided once.
  const { weak, mobile } = useRenderMode();

  const dpr = useMemo(
    () => (weak ? WEAK_DPR : mobile ? MOBILE_DPR : DESKTOP_DPR),
    [weak, mobile]
  );

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: camera, fov }}
      gl={{ antialias: true, alpha: true }}
      frameloop={frameloop}
      style={{ width: "100%", height: "100%" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[6, 8, 5]} intensity={1.3} color="#ffffff" />
        <directionalLight position={[-6, -2, -4]} intensity={0.4} color="#90afc3" />
        <pointLight position={[0, 3, 2]} intensity={0.5} color="#7253a8" />
        {children}
      </Suspense>
    </Canvas>
  );
}

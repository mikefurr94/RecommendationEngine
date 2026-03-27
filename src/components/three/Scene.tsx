"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import ParticleField from "./ParticleField";
import PosterGallery from "./PosterGallery";
import type { Recommendation } from "@/lib/types";

interface SceneProps {
  recommendations?: Recommendation[];
  onSelectRecommendation?: (index: number) => void;
  mode?: "hero" | "gallery";
}

export default function Scene({
  recommendations = [],
  onSelectRecommendation,
  mode = "hero",
}: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      style={{ background: "transparent" }}
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 2]}
      onCreated={({ gl, scene }) => {
        gl.setClearColor(0x000000, 0);
        scene.background = null;
      }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.6} />
      <pointLight position={[-5, 3, -5]} color="#8b5cf6" intensity={0.4} />
      <pointLight position={[5, -3, 5]} color="#6366f1" intensity={0.3} />

      <ParticleField count={mode === "hero" ? 600 : 300} />

      {mode === "gallery" && recommendations.length > 0 && (
        <PosterGallery
          recommendations={recommendations}
          onSelect={onSelectRecommendation ?? (() => {})}
        />
      )}

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={mode === "hero"}
        autoRotateSpeed={0.3}
        maxPolarAngle={Math.PI / 1.8}
        minPolarAngle={Math.PI / 2.5}
      />
      <Environment preset="night" background={false} />
    </Canvas>
  );
}

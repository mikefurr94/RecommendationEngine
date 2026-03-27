"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import FloatingPoster from "./FloatingPoster";
import type { Recommendation } from "@/lib/types";

interface PosterGalleryProps {
  recommendations: Recommendation[];
  onSelect: (index: number) => void;
}

const COLORS = [
  "#8b5cf6",
  "#6366f1",
  "#ec4899",
  "#f59e0b",
  "#10b981",
  "#06b6d4",
];

export default function PosterGallery({
  recommendations,
  onSelect,
}: PosterGalleryProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
  });

  // Arrange posters in a curved arc
  const radius = 4;
  const arcSpan = Math.PI * 0.8; // 144 degrees
  const count = recommendations.length;

  return (
    <group ref={groupRef}>
      {recommendations.map((rec, i) => {
        const angle =
          -arcSpan / 2 + (count > 1 ? (i / (count - 1)) * arcSpan : 0);
        const x = Math.sin(angle) * radius;
        const z = -Math.cos(angle) * radius + radius;
        const y = Math.sin(i * 0.7) * 0.3;

        return (
          <FloatingPoster
            key={rec.title}
            position={[x, y, z]}
            title={rec.title}
            posterUrl={rec.posterUrl}
            color={COLORS[i % COLORS.length]}
            onClick={() => onSelect(i)}
            index={i}
          />
        );
      })}
    </group>
  );
}

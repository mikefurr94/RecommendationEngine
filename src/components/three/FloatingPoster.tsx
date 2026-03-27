"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

interface FloatingPosterProps {
  position: [number, number, number];
  title: string;
  posterUrl?: string | null;
  color?: string;
  onClick?: () => void;
  index: number;
}

export default function FloatingPoster({
  position,
  title,
  color = "#8b5cf6",
  onClick,
  index,
}: FloatingPosterProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const targetScale = useRef(1);

  useFrame((state) => {
    if (!meshRef.current) return;

    // Gentle floating animation
    const time = state.clock.elapsedTime;
    meshRef.current.position.y =
      position[1] + Math.sin(time * 0.5 + index * 1.5) * 0.15;
    meshRef.current.rotation.y =
      Math.sin(time * 0.3 + index * 2) * 0.08;
    meshRef.current.rotation.x =
      Math.sin(time * 0.2 + index * 1.2) * 0.04;

    // Smooth scale transition on hover
    targetScale.current = hovered ? 1.15 : 1;
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale.current, targetScale.current, targetScale.current),
      0.1
    );
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={() => {
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "default";
        }}
        onClick={onClick}
      >
        <boxGeometry args={[1.2, 1.8, 0.05]} />
        <meshStandardMaterial
          color={color}
          emissive={hovered ? color : "#000000"}
          emissiveIntensity={hovered ? 0.3 : 0}
          roughness={0.3}
          metalness={0.1}
        />
      </mesh>

      {/* Title text */}
      <Text
        position={[0, -1.15, 0.04]}
        fontSize={0.12}
        maxWidth={1.1}
        textAlign="center"
        color={hovered ? "#ffffff" : "#ffffff99"}
        anchorY="top"
      >
        {title}
      </Text>

      {/* Glow effect on hover */}
      {hovered && (
        <pointLight
          position={[0, 0, 0.5]}
          color={color}
          intensity={0.5}
          distance={3}
        />
      )}
    </group>
  );
}

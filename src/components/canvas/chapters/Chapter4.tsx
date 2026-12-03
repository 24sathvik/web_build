"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";

function HolographicCard({
  position,
  title,
  rotation = [0, 0, 0],
  scale = 1,
  isCoarse = false,
}: {
  position: [number, number, number];
  title: string;
  rotation?: [number, number, number];
  scale?: number;
  isCoarse?: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() + position[0]) * 0.2;
    }
  });

  return (
    <Float floatIntensity={2} speed={2}>
      <group position={position} rotation={rotation as [number, number, number]} scale={scale}>
        <mesh ref={meshRef}>
          <boxGeometry args={[2, 3, 0.1]} />
          <meshPhysicalMaterial
            color={isCoarse ? "#071022" : "#050505"}
            metalness={0.9}
            roughness={0.1}
            transmission={isCoarse ? 0 : 0.9}
            thickness={isCoarse ? 0 : 0.5}
            envMapIntensity={2}
            clearcoat={1}
            clearcoatRoughness={0.1}
            emissive="#00D9FF"
            emissiveIntensity={isCoarse ? 0.24 : 0.1}
            transparent
            opacity={isCoarse ? 0.86 : 0.8}
          />
        </mesh>
        <Text
          position={[0, 0, 0.06]}
          fontSize={0.2}
          color="#FFFFFF"
          maxWidth={1.8}
          textAlign="center"
        >
          {title}
        </Text>
      </group>
    </Float>
  );
}

export default function Chapter4() {
  const { viewport } = useThree();
  const isNarrow = viewport.width < 7;
  const isCoarse =
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches;

  if (isNarrow) {
    return (
      <group>
        <HolographicCard position={[-1.15, 0.25, -1]} rotation={[0, 0.2, 0]} title="AI Development" scale={0.72} isCoarse={isCoarse} />
        <HolographicCard position={[0, -0.15, 0.4]} title="Cloud Engineering" scale={0.78} isCoarse={isCoarse} />
        <HolographicCard position={[1.15, 0.25, -1]} rotation={[0, -0.2, 0]} title="Automation Systems" scale={0.72} isCoarse={isCoarse} />
      </group>
    );
  }

  return (
    <group>
      <HolographicCard position={[-3, 0, -2]} rotation={[0, 0.2, 0]} title="AI Development" isCoarse={isCoarse} />
      <HolographicCard position={[0, 0, 0]} title="Cloud Engineering" isCoarse={isCoarse} />
      <HolographicCard position={[3, 0, -2]} rotation={[0, -0.2, 0]} title="Automation Systems" isCoarse={isCoarse} />
    </group>
  );
}

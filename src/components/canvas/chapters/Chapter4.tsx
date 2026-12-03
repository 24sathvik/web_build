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
  isAndroid = false,
}: {
  position: [number, number, number];
  title: string;
  rotation?: [number, number, number];
  scale?: number;
  isAndroid?: boolean;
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
            color={isAndroid ? "#071022" : "#050505"}
            metalness={0.9}
            roughness={0.1}
            transmission={isAndroid ? 0 : 0.9}
            thickness={isAndroid ? 0 : 0.5}
            envMapIntensity={2}
            clearcoat={1}
            clearcoatRoughness={0.1}
            emissive="#00D9FF"
            emissiveIntensity={isAndroid ? 0.24 : 0.1}
            transparent
            opacity={isAndroid ? 0.86 : 0.8}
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
  const isAndroid =
    typeof navigator !== "undefined" && /Android/i.test(navigator.userAgent);

  if (isNarrow) {
    return (
      <group>
        <HolographicCard position={[-1.15, 0.25, -1]} rotation={[0, 0.2, 0]} title="AI Development" scale={0.72} isAndroid={isAndroid} />
        <HolographicCard position={[0, -0.15, 0.4]} title="Cloud Engineering" scale={0.78} isAndroid={isAndroid} />
        <HolographicCard position={[1.15, 0.25, -1]} rotation={[0, -0.2, 0]} title="Automation Systems" scale={0.72} isAndroid={isAndroid} />
      </group>
    );
  }

  return (
    <group>
      <HolographicCard position={[-3, 0, -2]} rotation={[0, 0.2, 0]} title="AI Development" isAndroid={isAndroid} />
      <HolographicCard position={[0, 0, 0]} title="Cloud Engineering" isAndroid={isAndroid} />
      <HolographicCard position={[3, 0, -2]} rotation={[0, -0.2, 0]} title="Automation Systems" isAndroid={isAndroid} />
    </group>
  );
}

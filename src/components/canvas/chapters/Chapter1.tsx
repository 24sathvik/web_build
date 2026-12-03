"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Sparkles, MeshDistortMaterial, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

export default function Chapter1({ isAndroid = false }: { isAndroid?: boolean }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const dustRef = useRef<THREE.Points>(null);

  const androidDust = useMemo(() => {
    const count = 220;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic distribution across the Hero volume matching Sparkles scale=10
      pos[i * 3] = (((i * 73) % 100) / 100 - 0.5) * 10;
      pos[i * 3 + 1] = (((i * 41) % 100) / 100 - 0.5) * 10;
      pos[i * 3 + 2] = (((i * 29) % 100) / 100 - 0.5) * 8;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.2;
      coreRef.current.rotation.z = Math.sin(t * 0.5) * 0.2;
      if (isAndroid) {
        const pulse = 1 + Math.sin(t * 2) * 0.035;
        coreRef.current.scale.setScalar(pulse);
      }
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.3) * 0.1;
      ringRef.current.rotation.y = t * 0.1;
    }
    if (isAndroid && dustRef.current) {
      dustRef.current.rotation.y = t * 0.025;
    }
  });

  return (
    <group>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        {/* Futuristic ZYXEN Symbol Proxy */}
        <mesh ref={coreRef} position={[0, 0, 0]}>
          <octahedronGeometry args={[1.5, 0]} />
          {isAndroid ? (
            <meshStandardMaterial
              color="#00D9FF"
              emissive="#00D9FF"
              emissiveIntensity={1.85}
              metalness={0.85}
              roughness={0.15}
              wireframe
            />
          ) : (
            <MeshDistortMaterial
              color="#00D9FF"
              emissive="#00D9FF"
              emissiveIntensity={2}
              distort={0.2}
              speed={2}
              metalness={0.9}
              roughness={0.1}
              wireframe
            />
          )}
        </mesh>

        {/* Outer Ring */}
        <mesh ref={ringRef}>
          <torusGeometry args={[2.5, 0.05, 16, 100]} />
          <meshStandardMaterial
            color="#6E5BFF"
            emissive="#6E5BFF"
            emissiveIntensity={1.5}
            metalness={1}
            roughness={0}
          />
        </mesh>
      </Float>

      {/* Particle System: use lightweight Points/PointMaterial on Android (proven zero-blink on About) */}
      {isAndroid ? (
        <Points ref={dustRef} positions={androidDust} stride={3} frustumCulled={false}>
          <PointMaterial
            transparent
            color="#BFC7D5"
            size={0.075}
            sizeAttenuation
            depthWrite={false}
            opacity={0.55}
          />
        </Points>
      ) : (
        <Sparkles count={500} scale={10} size={2} speed={0.4} opacity={0.5} color="#BFC7D5" />
      )}
    </group>
  );
}

"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

/**
 * Serene Ambient Obsidian Wave & Starlight Canopy (y = -140) behind FAQs.
 * Quiet, expansive, low-clutter geometry that removes dark blank gaps while
 * keeping accordion typography effortless to read.
 */
export default function AmbientLoom() {
  const arcARef = useRef<THREE.Mesh>(null);
  const arcBRef = useRef<THREE.Mesh>(null);
  const fieldRef = useRef<THREE.Points>(null);
  const { viewport } = useThree();
  const scale = viewport.width < 7 ? 0.7 : 1;

  const dustPositions = useMemo(() => {
    const count = 150;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const x = (((i * 73) % 100) / 100 - 0.5) * 11.5;
      const y = (((i * 41) % 100) / 100 - 0.5) * 5.8;
      const z = -1.5 - ((i * 29) % 100) / 100 * 3.5;
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (arcARef.current) {
      arcARef.current.rotation.z = t * 0.03;
      arcARef.current.rotation.y = Math.sin(t * 0.16) * 0.18;
    }
    if (arcBRef.current) {
      arcBRef.current.rotation.z = -t * 0.025;
      arcBRef.current.rotation.x = Math.PI / 2.6 + Math.cos(t * 0.15) * 0.12;
    }
    if (fieldRef.current) {
      fieldRef.current.rotation.y = t * 0.012;
    }
  });

  return (
    <group scale={scale}>
      <Float speed={0.9} rotationIntensity={0.08} floatIntensity={0.3}>
        <group position={[0, 0, -2.6]}>
          {/* Broad Champagne-Obsidian Halo Framing FAQ Sides */}
          <mesh ref={arcARef} rotation={[Math.PI / 2.8, 0.25, 0]}>
            <torusGeometry args={[4.1, 0.028, 16, 144]} />
            <meshPhysicalMaterial
              color="#060a14"
              metalness={0.94}
              roughness={0.1}
              clearcoat={1}
              envMapIntensity={2.1}
              emissive="#00D9FF"
              emissiveIntensity={0.22}
            />
          </mesh>

          <mesh ref={arcBRef} rotation={[Math.PI / 2.6, -0.3, 0]}>
            <torusGeometry args={[3.35, 0.014, 12, 128]} />
            <meshStandardMaterial
              color="#6E5BFF"
              emissive="#6E5BFF"
              emissiveIntensity={0.75}
              transparent
              opacity={0.7}
            />
          </mesh>
        </group>
      </Float>

      <Points ref={fieldRef} positions={dustPositions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#9ADFFF"
          size={0.04}
          sizeAttenuation
          depthWrite={false}
          opacity={0.42}
        />
      </Points>
    </group>
  );
}

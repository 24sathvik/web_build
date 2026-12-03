"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

/**
 * Isolated 3D architectural bridge for the "More Than A Vendor" partnership section (y = -70).
 * Visual grammar: interlocking orbital rings symbolizing ZYXEN working alongside a client's team,
 * framed in the existing cyan (#00D9FF) and violet (#6E5BFF) palette without heavy shader passes.
 */
export default function PartnershipBridge() {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const fieldRef = useRef<THREE.Points>(null);
  const { viewport } = useThree();
  const isNarrow = viewport.width < 7;
  const scale = isNarrow ? 0.72 : 1;

  const nodePositions = useMemo(() => {
    const count = 90;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 6;
      const r = 2.4 + ((i * 37) % 100) / 100 * 2.2;
      const y = (((i * 53) % 100) / 100 - 0.5) * 3.2;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(a) * r * 0.65 - 1.2;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.08;
      outerRingRef.current.rotation.y = Math.sin(t * 0.25) * 0.25;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.11;
      innerRingRef.current.rotation.x = Math.PI / 3 + Math.cos(t * 0.22) * 0.2;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.18;
      coreRef.current.rotation.x = Math.sin(t * 0.3) * 0.15;
    }
    if (fieldRef.current) {
      fieldRef.current.rotation.y = -t * 0.03;
    }
  });

  return (
    <group scale={scale}>
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
        {/* Primary Cyan Architectural Ring */}
        <mesh ref={outerRingRef} rotation={[Math.PI / 5, 0, 0]} position={[0, 0, -2.0]}>
          <torusGeometry args={[2.65, 0.032, 14, 96]} />
          <meshStandardMaterial
            color="#00D9FF"
            emissive="#00D9FF"
            emissiveIntensity={0.75}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>

        {/* Secondary Violet Interlocking Ring */}
        <mesh ref={innerRingRef} rotation={[Math.PI / 3, Math.PI / 6, 0]} position={[0, 0, -2.0]}>
          <torusGeometry args={[2.0, 0.028, 14, 84]} />
          <meshStandardMaterial
            color="#6E5BFF"
            emissive="#6E5BFF"
            emissiveIntensity={0.85}
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>

        {/* Restrained Inner Faceted Nexus */}
        <mesh ref={coreRef} position={[0, 0, -2.0]}>
          <octahedronGeometry args={[0.85, 0]} />
          <meshStandardMaterial
            color="#0b1224"
            emissive="#00D9FF"
            emissiveIntensity={0.4}
            metalness={0.9}
            roughness={0.18}
            wireframe
          />
        </mesh>
      </Float>

      {/* Ambient Satellite Nodes */}
      <Points ref={fieldRef} positions={nodePositions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#9ADFFF"
          size={0.07}
          sizeAttenuation
          depthWrite={false}
          opacity={0.45}
        />
      </Points>
    </group>
  );
}

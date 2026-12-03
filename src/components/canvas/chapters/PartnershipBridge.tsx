"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

/**
 * Luxury Smoked-Glass & Chrome Gyroscope Sculpture (y = -80) paired with "MORE THAN A VENDOR".
 * Matches Chapter1–Chapter5's obsidian (#050505), specular city.hdr reflections,
 * razor-thin #00D9FF / #6E5BFF bloom filaments, and calm weighted motion.
 */
export default function PartnershipBridge() {
  const outerShellRef = useRef<THREE.Group>(null);
  const innerShellRef = useRef<THREE.Group>(null);
  const coreGroupRef = useRef<THREE.Group>(null);
  const fieldRef = useRef<THREE.Points>(null);
  const { viewport } = useThree();
  const scale = viewport.width < 7 ? 0.72 : 1;

  const dustPositions = useMemo(() => {
    const count = 120;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = (i / count) * Math.PI * 8;
      const radius = 2.1 + ((i * 37) % 100) / 100 * 2.8;
      const height = (((i * 53) % 100) / 100 - 0.5) * 4.2;
      pos[i * 3] = Math.cos(theta) * radius;
      pos[i * 3 + 1] = height;
      pos[i * 3 + 2] = Math.sin(theta) * radius * 0.7 - 1.5;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (outerShellRef.current) {
      outerShellRef.current.rotation.z = t * 0.06;
      outerShellRef.current.rotation.y = Math.sin(t * 0.18) * 0.28;
    }
    if (innerShellRef.current) {
      innerShellRef.current.rotation.z = -t * 0.085;
      innerShellRef.current.rotation.x = Math.PI / 3 + Math.cos(t * 0.2) * 0.22;
    }
    if (coreGroupRef.current) {
      coreGroupRef.current.rotation.y = t * 0.14;
      coreGroupRef.current.rotation.x = Math.sin(t * 0.22) * 0.12;
    }
    if (fieldRef.current) {
      fieldRef.current.rotation.y = -t * 0.02;
    }
  });

  return (
    <group scale={scale}>
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.55}>
        {/* Outer Obsidian Chrome Bevelled Ring + Laser-Thin Cyan Inner Rim */}
        <group ref={outerShellRef} rotation={[Math.PI / 5, 0, 0]} position={[0, 0, -2.0]}>
          <mesh>
            <torusGeometry args={[2.85, 0.075, 24, 128]} />
            <meshPhysicalMaterial
              color="#060b16"
              metalness={0.95}
              roughness={0.09}
              clearcoat={1}
              clearcoatRoughness={0.08}
              envMapIntensity={2.3}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[2.76, 0.012, 12, 128]} />
            <meshStandardMaterial
              color="#00D9FF"
              emissive="#00D9FF"
              emissiveIntensity={1.2}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        </group>

        {/* Inner Tilted Violet Chrome Gimbal + Fine Halo Filament */}
        <group ref={innerShellRef} rotation={[Math.PI / 3, Math.PI / 6, 0]} position={[0, 0, -2.0]}>
          <mesh>
            <torusGeometry args={[2.18, 0.06, 24, 112]} />
            <meshPhysicalMaterial
              color="#090717"
              metalness={0.95}
              roughness={0.1}
              clearcoat={1}
              clearcoatRoughness={0.08}
              envMapIntensity={2.2}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[2.11, 0.011, 12, 112]} />
            <meshStandardMaterial
              color="#6E5BFF"
              emissive="#6E5BFF"
              emissiveIntensity={1.25}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        </group>

        {/* Central Faceted Smoked-Glass Crystal + Crystalline Wireframe Cage */}
        <group ref={coreGroupRef} position={[0, 0, -2.0]}>
          <mesh>
            <octahedronGeometry args={[0.92, 0]} />
            <meshPhysicalMaterial
              color="#050505"
              metalness={0.92}
              roughness={0.08}
              clearcoat={1}
              clearcoatRoughness={0.08}
              envMapIntensity={2.5}
              emissive="#00D9FF"
              emissiveIntensity={0.08}
              transparent
              opacity={0.92}
            />
          </mesh>
          <mesh>
            <octahedronGeometry args={[1.18, 0]} />
            <meshStandardMaterial
              color="#00D9FF"
              emissive="#00D9FF"
              emissiveIntensity={0.65}
              wireframe
              transparent
              opacity={0.45}
            />
          </mesh>
        </group>
      </Float>

      {/* Delicate Ambient Starlight Micro-Dust */}
      <Points ref={fieldRef} positions={dustPositions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#BFC7D5"
          size={0.038}
          sizeAttenuation
          depthWrite={false}
          opacity={0.42}
        />
      </Points>
    </group>
  );
}

"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

/**
 * Luxury Precision Chronometer Horizon (y = -120) paired with "How ZYXEN Delivers".
 * Three serene brushed-obsidian architectural rings + delicate crystalline core & micro-dust
 * that flow gracefully down through FAQs toward Chapter5's skyline at y = -140.
 */
export default function PrecisionChronometer() {
  const outerRef = useRef<THREE.Group>(null);
  const midRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);
  const crystalRef = useRef<THREE.Mesh>(null);
  const starsRef = useRef<THREE.Points>(null);
  const { viewport } = useThree();
  const scale = viewport.width < 7 ? 0.72 : 1;

  const dustPositions = useMemo(() => {
    const count = 140;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 10;
      const r = 1.8 + ((i * 29) % 100) / 100 * 3.6;
      const y = (((i * 47) % 100) / 100 - 0.5) * 5.0;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(a) * r * 0.7 - 2.0;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (outerRef.current) outerRef.current.rotation.z = t * 0.04;
    if (midRef.current) midRef.current.rotation.z = -t * 0.065;
    if (innerRef.current) innerRef.current.rotation.z = t * 0.095;
    if (crystalRef.current) {
      crystalRef.current.rotation.y = t * 0.16;
      crystalRef.current.rotation.x = Math.sin(t * 0.25) * 0.18;
    }
    if (starsRef.current) starsRef.current.rotation.y = -t * 0.015;
  });

  return (
    <group scale={scale}>
      <Float speed={1.1} rotationIntensity={0.14} floatIntensity={0.4}>
        <group position={[0, 0, -2.2]} rotation={[0.42, -0.14, 0]}>
          {/* Outer Brushed Obsidian Chronometer Band */}
          <group ref={outerRef}>
            <mesh>
              <torusGeometry args={[3.35, 0.055, 20, 128]} />
              <meshPhysicalMaterial
                color="#050810"
                metalness={0.95}
                roughness={0.08}
                clearcoat={1}
                envMapIntensity={2.3}
              />
            </mesh>
            <mesh position={[3.35, 0, 0]}>
              <sphereGeometry args={[0.06, 16, 16]} />
              <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={1.6} />
            </mesh>
          </group>

          {/* Mid Violet Accent Track */}
          <group ref={midRef} rotation={[0.18, 0.22, 0]}>
            <mesh>
              <torusGeometry args={[2.45, 0.036, 18, 112]} />
              <meshPhysicalMaterial
                color="#0a081a"
                metalness={0.94}
                roughness={0.1}
                clearcoat={1}
                envMapIntensity={2.1}
              />
            </mesh>
            <mesh>
              <torusGeometry args={[2.45, 0.009, 10, 112]} />
              <meshStandardMaterial color="#6E5BFF" emissive="#6E5BFF" emissiveIntensity={1.1} />
            </mesh>
            <mesh position={[-2.45, 0, 0]}>
              <sphereGeometry args={[0.055, 16, 16]} />
              <meshStandardMaterial color="#6E5BFF" emissive="#6E5BFF" emissiveIntensity={1.6} />
            </mesh>
          </group>

          {/* Inner Fine Filament Ring */}
          <group ref={innerRef} rotation={[-0.2, 0.1, 0]}>
            <mesh>
              <torusGeometry args={[1.6, 0.012, 12, 96]} />
              <meshStandardMaterial
                color="#00D9FF"
                emissive="#00D9FF"
                emissiveIntensity={0.95}
              />
            </mesh>
          </group>

          {/* Central Icosahedron Jewel */}
          <mesh ref={crystalRef}>
            <icosahedronGeometry args={[0.62, 0]} />
            <meshPhysicalMaterial
              color="#050505"
              metalness={0.92}
              roughness={0.08}
              clearcoat={1}
              envMapIntensity={2.5}
              emissive="#6E5BFF"
              emissiveIntensity={0.12}
            />
          </mesh>
        </group>
      </Float>

      <Points ref={starsRef} positions={dustPositions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#BFC7D5"
          size={0.035}
          sizeAttenuation
          depthWrite={false}
          opacity={0.38}
        />
      </Points>
    </group>
  );
}

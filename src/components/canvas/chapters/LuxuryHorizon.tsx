"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

interface MonolithSpec {
  angle: number;
  radius: number;
  height: number;
  phase: number;
  accent: string;
}

/**
 * Luxury Architectural Smoked-Glass Monolith Gallery (y = -100) for "Industries & Systems We Engineer".
 * Wide tilted sculptural obsidian prisms + dual chromatic orbit halos framed around the layout edges
 * so the 3D craft remains unmistakably visible beside the dark glass cards.
 */
export default function LuxuryHorizon() {
  const galleryRef = useRef<THREE.Group>(null);
  const pillarRefs = useRef<(THREE.Group | null)[]>([]);
  const ringRef = useRef<THREE.Mesh>(null);
  const outerHaloRef = useRef<THREE.Mesh>(null);
  const dustRef = useRef<THREE.Points>(null);
  const { viewport } = useThree();
  const scale = viewport.width < 7 ? 0.66 : 1;

  const monoliths = useMemo<MonolithSpec[]>(
    () => [
      { angle: 0.0, radius: 4.1, height: 2.7, phase: 0.0, accent: "#00D9FF" },
      { angle: 0.8, radius: 4.35, height: 2.15, phase: 1.0, accent: "#6E5BFF" },
      { angle: 1.65, radius: 3.9, height: 2.9, phase: 2.1, accent: "#00D9FF" },
      { angle: 2.5, radius: 4.4, height: 2.25, phase: 3.0, accent: "#A78BFA" },
      { angle: 3.3, radius: 4.05, height: 2.75, phase: 3.9, accent: "#00D9FF" },
      { angle: 4.15, radius: 4.3, height: 2.2, phase: 4.8, accent: "#6E5BFF" },
      { angle: 5.0, radius: 3.95, height: 2.55, phase: 5.6, accent: "#00FFB2" },
      { angle: 5.75, radius: 4.25, height: 2.1, phase: 6.2, accent: "#00D9FF" },
    ],
    []
  );

  const dustPositions = useMemo(() => {
    const count = 150;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 10;
      const r = 2.0 + ((i * 41) % 100) / 100 * 4.2;
      const y = (((i * 61) % 100) / 100 - 0.5) * 5.2;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(a) * r * 0.7 - 2.4;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (galleryRef.current) {
      galleryRef.current.rotation.y = t * 0.04;
    }
    pillarRefs.current.forEach((el, idx) => {
      if (!el) return;
      const spec = monoliths[idx];
      el.position.y = Math.sin(t * 0.45 + spec.phase) * 0.28;
    });
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.035;
    }
    if (outerHaloRef.current) {
      outerHaloRef.current.rotation.z = t * 0.025;
    }
    if (dustRef.current) {
      dustRef.current.rotation.y = t * 0.018;
    }
  });

  return (
    <group scale={scale}>
      <Float speed={1.0} rotationIntensity={0.08} floatIntensity={0.35}>
        <group position={[0, -0.05, -2.5]} rotation={[0.38, 0.14, -0.1]}>
          {/* Inner Equilibrium Cyan Orbit Ring */}
          <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[3.95, 0.016, 12, 144]} />
            <meshStandardMaterial
              color="#00D9FF"
              emissive="#00D9FF"
              emissiveIntensity={1.0}
              transparent
              opacity={0.7}
            />
          </mesh>

          {/* Outer Tilted Violet Obsidian Halo */}
          <mesh ref={outerHaloRef} rotation={[Math.PI / 2.25, 0.25, 0]}>
            <torusGeometry args={[4.55, 0.028, 16, 144]} />
            <meshPhysicalMaterial
              color="#070816"
              metalness={0.94}
              roughness={0.09}
              clearcoat={1}
              envMapIntensity={2.2}
              emissive="#6E5BFF"
              emissiveIntensity={0.35}
            />
          </mesh>

          {/* Architectural Monolith Carousel */}
          <group ref={galleryRef}>
            {monoliths.map((m, idx) => {
              const x = Math.cos(m.angle) * m.radius;
              const z = Math.sin(m.angle) * m.radius * 0.76;
              return (
                <group
                  key={idx}
                  ref={(el) => {
                    pillarRefs.current[idx] = el;
                  }}
                  position={[x, 0, z]}
                  rotation={[0, -m.angle + Math.PI / 2, 0]}
                >
                  <mesh>
                    <boxGeometry args={[0.52, m.height, 0.18]} />
                    <meshPhysicalMaterial
                      color="#050810"
                      metalness={0.94}
                      roughness={0.08}
                      clearcoat={1}
                      clearcoatRoughness={0.08}
                      envMapIntensity={2.4}
                      transparent
                      opacity={0.9}
                    />
                  </mesh>
                  <mesh position={[0, m.height * 0.5 + 0.028, 0]}>
                    <boxGeometry args={[0.54, 0.026, 0.19]} />
                    <meshStandardMaterial
                      color={m.accent}
                      emissive={m.accent}
                      emissiveIntensity={1.25}
                    />
                  </mesh>
                  <mesh position={[0, -m.height * 0.5 - 0.028, 0]}>
                    <boxGeometry args={[0.54, 0.02, 0.19]} />
                    <meshStandardMaterial
                      color={m.accent}
                      emissive={m.accent}
                      emissiveIntensity={0.85}
                    />
                  </mesh>
                </group>
              );
            })}
          </group>
        </group>
      </Float>

      <Points ref={dustRef} positions={dustPositions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#9ADFFF"
          size={0.04}
          sizeAttenuation
          depthWrite={false}
          opacity={0.45}
        />
      </Points>
    </group>
  );
}

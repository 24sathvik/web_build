"use client";

import { Float, Box, Sphere, Torus, Cone } from "@react-three/drei";
import { EffectComposer, Bloom, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SceneShell, { useQualityTierContext, useHasFirstFrame } from "../SceneShell";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function Carousel() {
  const groupRef = useRef<THREE.Group>(null);
  const tier = useQualityTierContext();
  const isLite = tier === "lite";

  useGSAP(() => {
    if (!groupRef.current) return;

    const anim = gsap.to(groupRef.current.rotation, {
      y: Math.PI * 2,
      ease: "none",
      scrollTrigger: {
        trigger: "#overlay-container-services",
        scroller: "#scroll-container-services",
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      anim.kill();
    };
  }, []);

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#0b1124",
        metalness: 0.75,
        roughness: 0.2,
        emissive: "#6E5BFF",
        emissiveIntensity: 0.35,
        wireframe: true,
      }),
    []
  );

  useEffect(() => {
    return () => material.dispose();
  }, [material]);

  const seg = isLite ? 18 : 32;

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <Float speed={2} floatIntensity={2} position={[0, 0, 5]}>
        <Box args={[1.5, 1.5, 1.5]} material={material} />
      </Float>
      <Float speed={1.5} floatIntensity={1.5} position={[5, 0, 0]}>
        <Sphere args={[1, seg, seg]} material={material} />
      </Float>
      <Float speed={2.5} floatIntensity={1} position={[0, 0, -5]}>
        <Torus args={[1, 0.4, isLite ? 12 : 16, isLite ? 48 : 80]} material={material} />
      </Float>
      <Float speed={1.8} floatIntensity={2} position={[-5, 0, 0]}>
        <Cone args={[1, 2, seg]} material={material} />
      </Float>
    </group>
  );
}

function ServicesEffects() {
  const tier = useQualityTierContext();
  const hasFirstFrame = useHasFirstFrame();
  if (tier !== "full" || !hasFirstFrame) return null;

  return (
    <EffectComposer multisampling={0}>
      <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={1.5} mipmapBlur />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={new THREE.Vector2(0.004, 0.004)}
        radialModulation={false}
        modulationOffset={0}
      />
    </EffectComposer>
  );
}

export default function ServicesScene({ triggerTime }: { triggerTime?: number | null } = {}) {
  return (
    <SceneShell
      triggerTime={triggerTime}
      camera={{ position: [0, 2, 10], fov: 45 }}
      gl={{ powerPreference: "high-performance", antialias: false, stencil: false, depth: true }}
    >
      <color attach="background" args={["#050505"]} />

      <ambientLight intensity={0.6} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} color="#00D9FF" intensity={2} />

      <Carousel />

      <ServicesEffects />
    </SceneShell>
  );
}

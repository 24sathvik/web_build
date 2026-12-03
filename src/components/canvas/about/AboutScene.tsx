"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { EffectComposer, Bloom, Noise } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import { useRef, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SceneShell, { useQualityTierContext, useHasFirstFrame } from "../SceneShell";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function Helix() {
  const pointsRef = useRef<THREE.Points>(null);
  const tier = useQualityTierContext();
  const particleCount = tier === "lite" ? 900 : 1800;

  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const t = i / particleCount;
      const angle = t * Math.PI * 40;
      const radius = 2;
      const y = (t - 0.5) * 100;

      if (i % 2 === 0) {
        pos[i * 3] = Math.cos(angle) * radius;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = Math.sin(angle) * radius;
      } else {
        pos[i * 3] = Math.cos(angle + Math.PI) * radius;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = Math.sin(angle + Math.PI) * radius;
      }

      pos[i * 3] += (Math.random() - 0.5) * 0.5;
      pos[i * 3 + 1] += (Math.random() - 0.5) * 0.5;
      pos[i * 3 + 2] += (Math.random() - 0.5) * 0.5;
    }
    return pos;
  }, [particleCount]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#00D9FF" size={0.1} sizeAttenuation={true} depthWrite={false} />
    </Points>
  );
}

function CameraRig() {
  const { camera } = useThree();

  useGSAP(() => {
    camera.position.set(0, 40, 0);
    camera.rotation.set(-Math.PI / 2, 0, 0);

    const anim = gsap.to(camera.position, {
      y: -40,
      ease: "none",
      scrollTrigger: {
        trigger: "#overlay-container-about",
        scroller: "#scroll-container-about",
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
  }, [camera]);

  return null;
}

function AboutEffects() {
  const tier = useQualityTierContext();
  const hasFirstFrame = useHasFirstFrame();
  if (tier !== "full" || !hasFirstFrame) return null;

  return (
    <EffectComposer multisampling={0}>
      <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={2} mipmapBlur />
      <Noise opacity={0.03} blendFunction={BlendFunction.OVERLAY} />
    </EffectComposer>
  );
}

export default function AboutScene({ triggerTime }: { triggerTime?: number | null } = {}) {
  return (
    <SceneShell
      triggerTime={triggerTime}
      camera={{ position: [0, 40, 0], fov: 60, near: 0.1, far: 200 }}
      gl={{ powerPreference: "high-performance", antialias: false, stencil: false, depth: true }}
    >
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 5, 40]} />

      <CameraRig />
      <Helix />

      <AboutEffects />
    </SceneShell>
  );
}

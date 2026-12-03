"use client";

import { Environment } from "@react-three/drei";
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import { Suspense } from "react";
import SceneShell, { useQualityTierContext, useHasFirstFrame } from "./SceneShell";

import Chapter1 from "./chapters/Chapter1";
import Chapter2 from "./chapters/Chapter2";
import Chapter3 from "./chapters/Chapter3";
import Chapter4 from "./chapters/Chapter4";
import Chapter5 from "./chapters/Chapter5";
import PartnershipBridge from "./chapters/PartnershipBridge";
import CameraRig from "./CameraRig";

function HomeDeferredContent() {
  const tier = useQualityTierContext();
  const hasFirstFrame = useHasFirstFrame();
  if (!hasFirstFrame) return null;

  return (
    <>
      <group position={[0, -20, 0]}>
        <Chapter2 />
      </group>
      <group position={[0, -40, 0]}>
        <Chapter3 />
      </group>
      <group position={[0, -60, 0]}>
        <Chapter4 />
      </group>
      <group position={[0, -70, 0]}>
        <PartnershipBridge />
      </group>
      <group position={[0, -80, 0]}>
        <Chapter5 />
      </group>

      {tier === "full" && (
        <>
          <Suspense fallback={null}>
            <Environment files="/environments/city.hdr" />
          </Suspense>
          <EffectComposer multisampling={0}>
            <Bloom
              luminanceThreshold={0.2}
              luminanceSmoothing={0.9}
              intensity={1.5}
              mipmapBlur
            />
            <ChromaticAberration
              blendFunction={BlendFunction.NORMAL}
              offset={new THREE.Vector2(0.002, 0.002)}
              radialModulation={false}
              modulationOffset={0}
            />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
          </EffectComposer>
        </>
      )}
    </>
  );
}

export default function Scene({ triggerTime }: { triggerTime?: number | null } = {}) {
  return (
    <SceneShell
      triggerTime={triggerTime}
      camera={{ position: [0, 0, 5], fov: 45, near: 0.1, far: 1000 }}
      gl={{
        powerPreference: "high-performance",
        antialias: false,
        stencil: false,
        depth: true,
      }}
    >
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 5, 30]} />

      {/* Lighting */}
      <ambientLight intensity={0.65} />
      <hemisphereLight args={["#00D9FF", "#080814", 0.5]} />
      <directionalLight position={[10, 10, 5]} intensity={1.1} color="#ffffff" />
      <spotLight position={[-10, 10, -5]} intensity={2} color="#00D9FF" angle={0.5} penumbra={1} />

      {/* GSAP Controlled Camera Rig */}
      <CameraRig />

      {/* Hero Chapter renders immediately on Frame 1; off-screen Chapters 2..5 & Effects defer until Frame 2 */}
      <group position={[0, 0, 0]}>
        <Chapter1 />
      </group>

      <HomeDeferredContent />
    </SceneShell>
  );
}

"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, Bloom, Noise, ChromaticAberration, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import { Component, Suspense, type ReactNode, useEffect, useRef, useState } from "react";
import { debugStore } from "@/lib/debugState";

import Chapter1 from "./chapters/Chapter1";
import Chapter2 from "./chapters/Chapter2";
import Chapter3 from "./chapters/Chapter3";
import Chapter4 from "./chapters/Chapter4";
import Chapter5 from "./chapters/Chapter5";
import PartnershipBridge from "./chapters/PartnershipBridge";
import LuxuryHorizon from "./chapters/LuxuryHorizon";
import PrecisionChronometer from "./chapters/PrecisionChronometer";
import AmbientLoom from "./chapters/AmbientLoom";
import CameraRig from "./CameraRig";

class SceneAssetErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function FirstFrameNotifier({
  triggerTime,
  onFirstFrame,
}: {
  triggerTime?: number | null;
  onFirstFrame: () => void;
}) {
  const notifiedRef = useRef(false);

  useEffect(() => {
    debugStore.set({
      tier: "full",
      canvasMounted: true,
      mountedChapters: 9,
    });
    if (triggerTime !== undefined && triggerTime !== null) {
      debugStore.setTimeline("mountTrigger", triggerTime);
    }
    debugStore.setTimeline("chunkLoaded", performance.now());
  }, [triggerTime]);

  useFrame(() => {
    if (!notifiedRef.current && typeof window !== "undefined") {
      notifiedRef.current = true;
      debugStore.setTimeline("firstFrame", performance.now());
      onFirstFrame();
    }
  });
  return null;
}

/**
 * Offscreen scroll chapters mounted right after Frame 1 paints.
 * Every async subtree (like Chapter4's Troika <Text>) is strictly isolated in its own
 * <Suspense fallback={null}> inside <Canvas> so it never suspends up to client.tsx and
 * tears down / blinks the active WebGL canvas.
 */
function DeferredScrollChapters({ mounted }: { mounted: boolean }) {
  if (!mounted) return null;

  return (
    <>
      <group position={[0, -20, 0]}>
        <Chapter2 />
      </group>
      <group position={[0, -40, 0]}>
        <Chapter3 />
      </group>
      <SceneAssetErrorBoundary>
        <Suspense fallback={null}>
          <group position={[0, -60, 0]}>
            <Chapter4 />
          </group>
        </Suspense>
      </SceneAssetErrorBoundary>
      <group position={[0, -80, 0]}>
        <PartnershipBridge />
      </group>
      <group position={[0, -100, 0]}>
        <LuxuryHorizon />
      </group>
      <group position={[0, -120, 0]}>
        <PrecisionChronometer />
      </group>
      <group position={[0, -140, 0]}>
        <AmbientLoom />
      </group>
      <group position={[0, -160, 0]}>
        <Chapter5 />
      </group>
    </>
  );
}

export default function Scene({ triggerTime }: { triggerTime?: number | null } = {}) {
  const [deferredReady, setDeferredReady] = useState(false);
  const isAndroid =
    typeof navigator !== "undefined" && /Android/i.test(navigator.userAgent);

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45, near: 0.1, far: 1000 }}
      gl={{
        powerPreference: isAndroid ? "default" : "high-performance",
        antialias: false,
        stencil: false,
        depth: true,
        failIfMajorPerformanceCaveat: false,
      }}
      dpr={isAndroid ? [1, 1.5] : [1, 2]}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => e.preventDefault(), false);
      }}
    >
      <FirstFrameNotifier
        triggerTime={triggerTime}
        onFirstFrame={() => {
          requestAnimationFrame(() => setDeferredReady(true));
        }}
      />
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 5, 30]} />

      {/* Exact First-Version Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
      <spotLight position={[-10, 10, -5]} intensity={2} color="#00D9FF" angle={0.5} penumbra={1} />

      {/* Isolated HDR Environment — never suspends parent Canvas */}
      <SceneAssetErrorBoundary>
        <Suspense fallback={null}>
          <Environment files="/environments/city.hdr" />
        </Suspense>
      </SceneAssetErrorBoundary>

      <CameraRig />

      {/* Hero Chapter renders immediately on Frame 1 */}
      <group position={[0, 0, 0]}>
        <Chapter1 />
      </group>

      {/* Remaining Chapters mount cleanly after Frame 1 without toggling EffectComposer */}
      <DeferredScrollChapters mounted={deferredReady} />

      {/* EffectComposer active from Frame 1 so Hero framebuffer never swaps or blinks */}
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
        <Noise opacity={0.02} blendFunction={BlendFunction.OVERLAY} />
        <Vignette eskil={false} offset={0.1} darkness={1.1} />
      </EffectComposer>
    </Canvas>
  );
}

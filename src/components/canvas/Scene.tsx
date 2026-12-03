"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { EffectComposer, Bloom, Noise, ChromaticAberration, Vignette } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import { Component, Suspense, memo, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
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

// Static constants outside React render to prevent EffectComposer from rebuilding passes
const CHROMATIC_OFFSET = new THREE.Vector2(0.002, 0.002);
const BG_ARGS: [string] = ["#050505"];
const FOG_ARGS: [string, number, number] = ["#050505", 5, 30];
const CAMERA_CONFIG = { position: [0, 0, 5] as [number, number, number], fov: 45, near: 0.1, far: 1000 };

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

/**
 * Keeps only nearby scroll chapters visible in Three.js so Hero (y=0) does not execute
 * GPU work for 8 offscreen scenes simultaneously on mobile chipsets.
 */
function DistanceVisibilityGroup({
  sceneY,
  children,
}: {
  sceneY: number;
  children: ReactNode;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.visible = Math.abs(camera.position.y - sceneY) <= 28;
    }
  });

  return (
    <group ref={groupRef} position={[0, sceneY, 0]}>
      {children}
    </group>
  );
}

/**
 * Self-contained loader for offscreen scroll chapters so its state update NEVER re-renders
 * the parent <Canvas> or <EffectComposer>.
 */
function DeferredScrollChapters({ isAndroid }: { isAndroid: boolean }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const activate = () => {
      if (!cancelled) setMounted(true);
    };

    if (isAndroid) {
      // On Android, wait until scroll starts or brief idle so Hero settles smoothly first
      const scroller = document.getElementById("scroll-container");
      const onScroll = () => activate();
      scroller?.addEventListener("scroll", onScroll, { passive: true, once: true });
      const timer = setTimeout(activate, 1400);
      return () => {
        cancelled = true;
        scroller?.removeEventListener("scroll", onScroll);
        clearTimeout(timer);
      };
    }

    const rafId = requestAnimationFrame(activate);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [isAndroid]);

  if (!mounted) return null;

  return (
    <>
      <DistanceVisibilityGroup sceneY={-20}>
        <Chapter2 />
      </DistanceVisibilityGroup>
      <DistanceVisibilityGroup sceneY={-40}>
        <Chapter3 />
      </DistanceVisibilityGroup>
      <SceneAssetErrorBoundary>
        <Suspense fallback={null}>
          <DistanceVisibilityGroup sceneY={-60}>
            <Chapter4 />
          </DistanceVisibilityGroup>
        </Suspense>
      </SceneAssetErrorBoundary>
      <DistanceVisibilityGroup sceneY={-80}>
        <PartnershipBridge />
      </DistanceVisibilityGroup>
      <DistanceVisibilityGroup sceneY={-100}>
        <LuxuryHorizon />
      </DistanceVisibilityGroup>
      <DistanceVisibilityGroup sceneY={-120}>
        <PrecisionChronometer />
      </DistanceVisibilityGroup>
      <DistanceVisibilityGroup sceneY={-140}>
        <AmbientLoom />
      </DistanceVisibilityGroup>
      <DistanceVisibilityGroup sceneY={-160}>
        <Chapter5 />
      </DistanceVisibilityGroup>
    </>
  );
}

function FirstFrameNotifier({ triggerTime }: { triggerTime?: number | null }) {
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
    }
  });
  return null;
}

const SceneEffects = memo(function SceneEffects({ isAndroid }: { isAndroid: boolean }) {
  return (
    <EffectComposer multisampling={0} resolutionScale={isAndroid ? 0.6 : 1}>
      <Bloom
        luminanceThreshold={0.2}
        luminanceSmoothing={0.9}
        intensity={1.5}
        mipmapBlur
      />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={CHROMATIC_OFFSET}
        radialModulation={false}
        modulationOffset={0}
      />
      <Noise opacity={0.02} blendFunction={BlendFunction.OVERLAY} />
      <Vignette eskil={false} offset={0.1} darkness={1.1} />
    </EffectComposer>
  );
});

function SceneComponent({ triggerTime }: { triggerTime?: number | null }) {
  const isAndroid = useMemo(
    () => typeof navigator !== "undefined" && /Android/i.test(navigator.userAgent),
    []
  );

  const glConfig = useMemo(
    () => ({
      powerPreference: (isAndroid ? "default" : "high-performance") as "default" | "high-performance",
      antialias: false,
      preserveDrawingBuffer: isAndroid,
      failIfMajorPerformanceCaveat: false,
    }),
    [isAndroid]
  );

  return (
    <Canvas
      camera={CAMERA_CONFIG}
      gl={glConfig}
      dpr={isAndroid ? [1, 1.25] : [1, 2]}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => e.preventDefault(), false);
      }}
    >
      <FirstFrameNotifier triggerTime={triggerTime} />
      <color attach="background" args={BG_ARGS} />
      <fog attach="fog" args={FOG_ARGS} />

      {/* Exact First-Version Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
      <spotLight position={[-10, 10, -5]} intensity={2} color="#00D9FF" angle={0.5} penumbra={1} />

      {/* On Android: zero-download local Lightformer environment so 1.54MB HDR never stalls or pops */}
      {/* On Desktop & iOS: exact first-version /environments/city.hdr untouched */}
      {isAndroid ? (
        <Environment resolution={32} frames={1}>
          <Lightformer form="rect" intensity={2} position={[0, 10, 2]} scale={[20, 10, 1]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={2.5} color="#ffffff" position={[12, 6, 2]} scale={[12, 6, 1]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={3} color="#00D9FF" position={[-12, 6, -2]} scale={[12, 6, 1]} target={[0, 0, 0]} />
          <Lightformer form="ring" color="#6E5BFF" intensity={2} position={[0, -6, 4]} scale={14} />
        </Environment>
      ) : (
        <SceneAssetErrorBoundary>
          <Suspense fallback={null}>
            <Environment files="/environments/city.hdr" />
          </Suspense>
        </SceneAssetErrorBoundary>
      )}

      <CameraRig />

      {/* Hero Chapter renders immediately on Frame 1 */}
      <DistanceVisibilityGroup sceneY={0}>
        <Chapter1 isAndroid={isAndroid} />
      </DistanceVisibilityGroup>

      {/* Self-contained deferred chapters never cause EffectComposer or Canvas to re-render */}
      <DeferredScrollChapters isAndroid={isAndroid} />

      <SceneEffects isAndroid={isAndroid} />
    </Canvas>
  );
}

// Prevent parent re-renders (e.g. triggerTime prop update after mount) from re-running Scene
const Scene = memo(SceneComponent, () => true);
export default Scene;

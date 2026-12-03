"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { EffectComposer, Bloom, Noise } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { debugStore } from "@/lib/debugState";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function Helix() {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate DNA-like double helix points
  const particleCount = 2000;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const t = i / particleCount;
      const angle = t * Math.PI * 40; // 20 full turns
      const radius = 2;
      const y = (t - 0.5) * 100; // Tunnel length 100

      // Two strands
      if (i % 2 === 0) {
        pos[i * 3] = Math.cos(angle) * radius;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = Math.sin(angle) * radius;
      } else {
        pos[i * 3] = Math.cos(angle + Math.PI) * radius;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = Math.sin(angle + Math.PI) * radius;
      }

      // Add slight randomness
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
    // Start camera at the top of the tunnel
    camera.position.set(0, 40, 0);
    camera.rotation.set(-Math.PI / 2, 0, 0);

    // Animate camera flying through the tunnel on scroll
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

    // Defer ScrollTrigger.refresh to rAF so first frame paint is not blocked by synchronous DOM layout reflow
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

function FirstFrameNotifier({ triggerTime }: { triggerTime?: number | null }) {
  const notifiedRef = useRef(false);

  useEffect(() => {
    debugStore.set({
      tier: "full",
      canvasMounted: true,
      mountedChapters: 1,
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

export default function AboutScene({ triggerTime }: { triggerTime?: number | null } = {}) {
  const isCoarse =
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches;

  return (
    <Canvas
      camera={{ position: [0, 40, 0], fov: 60, near: 0.1, far: 200 }}
      dpr={isCoarse ? [1, 1.5] : [1, 2]}
      gl={{
        powerPreference: isCoarse ? "default" : "high-performance",
        antialias: false,
        failIfMajorPerformanceCaveat: false,
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => e.preventDefault(), false);
      }}
    >
      <FirstFrameNotifier triggerTime={triggerTime} />
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 5, 40]} />

      <CameraRig />
      <Helix />

      <EffectComposer multisampling={0}>
        <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} intensity={2} mipmapBlur />
        <Noise opacity={0.03} blendFunction={BlendFunction.OVERLAY} />
      </EffectComposer>
    </Canvas>
  );
}

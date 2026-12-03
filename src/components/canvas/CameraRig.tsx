"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface SceneWaypoint {
  enterY: number;
  centerY: number;
  exitY: number;
  sceneY: number;
}

/**
 * Measure exact center and plateau bounds for each DOM section marked with `data-scene-y`.
 * Each section gets a centered dwell range so the paired 3D sculpture stays centered
 * behind the card across its full reading span instead of stalling inside blank vertical gaps.
 */
function measureWaypoints(): SceneWaypoint[] {
  const scroller = document.getElementById("scroll-container");
  const overlay = document.getElementById("overlay-container");
  if (!scroller || !overlay) {
    return [{ enterY: 0, centerY: 0, exitY: 0, sceneY: 0 }];
  }

  const sections = overlay.querySelectorAll<HTMLElement>("[data-scene-y]");
  if (sections.length === 0) {
    return [{ enterY: 0, centerY: 0, exitY: 0, sceneY: 0 }];
  }

  const scrollerRect = scroller.getBoundingClientRect();
  const baseScroll = scroller.scrollTop;
  const viewH = Math.max(1, scroller.clientHeight);
  const halfViewport = viewH * 0.5;
  const maxScroll = Math.max(1, scroller.scrollHeight - viewH);
  const points: SceneWaypoint[] = [];

  sections.forEach((section, idx) => {
    const rawY = section.getAttribute("data-scene-y");
    const sceneY = rawY !== null ? parseFloat(rawY) : 0;
    if (!Number.isFinite(sceneY)) return;

    const rect = section.getBoundingClientRect();
    const docTop = rect.top - scrollerRect.top + baseScroll;
    const docCenter = docTop + rect.height * 0.5;

    if (idx === 0) {
      points.push({
        enterY: 0,
        centerY: 0,
        exitY: Math.min(maxScroll, Math.max(0, rect.height * 0.22)),
        sceneY,
      });
      return;
    }

    const centeredScrollY = Math.min(maxScroll, Math.max(1, docCenter - halfViewport));
    const prev = points[points.length - 1];
    const centerY = Math.max((prev?.centerY ?? 0) + 4, centeredScrollY);
    const maxSafeDwell = prev
      ? Math.max(0, (centerY - prev.exitY - 2) * 0.48)
      : viewH * 0.22;
    const dwellHalf = Math.min(viewH * 0.22, rect.height * 0.22, maxSafeDwell);

    const enterY = Math.max(prev ? prev.exitY + 2 : 1, centerY - dwellHalf);
    const exitY = Math.min(maxScroll, Math.max(enterY + 1, centerY + dwellHalf));

    points.push({ enterY, centerY, exitY, sceneY });
  });

  return points.length > 0 ? points : [{ enterY: 0, centerY: 0, exitY: 0, sceneY: 0 }];
}

function interpolateSceneY(scrollTop: number, waypoints: SceneWaypoint[]): number {
  if (waypoints.length === 0) return 0;
  if (scrollTop <= waypoints[0].exitY) return waypoints[0].sceneY;

  const last = waypoints[waypoints.length - 1];
  if (scrollTop >= last.enterY) {
    // Gentle micro-parallax settle as user reads the final CTA
    const tail = Math.min(1, Math.max(0, (scrollTop - last.enterY) / Math.max(1, last.exitY - last.enterY + 120)));
    return last.sceneY - tail * 0.35;
  }

  for (let i = 0; i < waypoints.length; i++) {
    const wp = waypoints[i];
    // Dwell Zone: camera lingers directly on the section's 3D chapter with gentle vertical breath
    if (scrollTop >= wp.enterY && scrollTop <= wp.exitY) {
      const span = Math.max(1, wp.exitY - wp.enterY);
      const localT = (scrollTop - wp.enterY) / span - 0.5;
      return wp.sceneY - localT * 0.55;
    }

    // Transition Corridor between sections i and i+1
    const next = waypoints[i + 1];
    if (next && scrollTop > wp.exitY && scrollTop < next.enterY) {
      const span = Math.max(1, next.enterY - wp.exitY);
      const t = Math.min(1, Math.max(0, (scrollTop - wp.exitY) / span));
      // C2-continuous quintic ease across empty space so transitions feel silky and weighted
      const quintic = t * t * t * (t * (t * 6 - 15) + 10);
      const fromY = wp.sceneY - 0.275;
      const toY = next.sceneY + 0.275;
      return fromY + (toY - fromY) * quintic;
    }
  }

  return last.sceneY;
}

export default function CameraRig() {
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const scrollerRef = useRef<HTMLElement | null>(null);
  const waypointsRef = useRef<SceneWaypoint[]>([{ enterY: 0, centerY: 0, exitY: 0, sceneY: 0 }]);

  useEffect(() => {
    camera.position.set(0, 0, 5);
    const scroller = document.getElementById("scroll-container");
    scrollerRef.current = scroller;

    const refreshWaypoints = () => {
      waypointsRef.current = measureWaypoints();
    };

    const rafId = requestAnimationFrame(refreshWaypoints);
    const lateTimer = setTimeout(refreshWaypoints, 350);

    const overlay = document.getElementById("overlay-container");
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(refreshWaypoints) : null;

    if (resizeObserver) {
      if (overlay) resizeObserver.observe(overlay);
      if (scroller) resizeObserver.observe(scroller);
    }
    window.addEventListener("resize", refreshWaypoints, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(lateTimer);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", refreshWaypoints);
      scrollerRef.current = null;
    };
  }, [camera]);

  useFrame((_, rawDelta) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const targetY = interpolateSceneY(scroller.scrollTop, waypointsRef.current);
    const delta = Math.min(rawDelta, 0.08);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 8.5, delta);
  });

  return <group ref={groupRef} />;
}

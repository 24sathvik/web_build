"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface SceneWaypoint {
  scrollY: number;
  sceneY: number;
}

function measureWaypoints(): SceneWaypoint[] {
  const scroller = document.getElementById("scroll-container");
  const overlay = document.getElementById("overlay-container");
  if (!scroller || !overlay) return [{ scrollY: 0, sceneY: 0 }];

  const sections = overlay.querySelectorAll<HTMLElement>("[data-scene-y]");
  if (sections.length === 0) return [{ scrollY: 0, sceneY: 0 }];

  const scrollerRect = scroller.getBoundingClientRect();
  const baseScroll = scroller.scrollTop;
  const halfViewport = scroller.clientHeight * 0.5;
  const maxScroll = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
  const points: SceneWaypoint[] = [];

  sections.forEach((section, idx) => {
    const rawY = section.getAttribute("data-scene-y");
    const sceneY = rawY !== null ? parseFloat(rawY) : 0;
    if (!Number.isFinite(sceneY)) return;

    if (idx === 0) {
      points.push({ scrollY: 0, sceneY });
      return;
    }

    const rect = section.getBoundingClientRect();
    const docTop = rect.top - scrollerRect.top + baseScroll;
    const centeredScrollY = Math.min(
      maxScroll,
      Math.max(1, docTop + rect.height * 0.5 - halfViewport)
    );
    const prevScroll = points[points.length - 1]?.scrollY ?? 0;
    points.push({
      scrollY: Math.max(prevScroll + 1, centeredScrollY),
      sceneY,
    });
  });

  return points.length > 0 ? points : [{ scrollY: 0, sceneY: 0 }];
}

function interpolateSceneY(scrollTop: number, waypoints: SceneWaypoint[]): number {
  if (waypoints.length === 0) return 0;
  if (scrollTop <= waypoints[0].scrollY) return waypoints[0].sceneY;

  const last = waypoints[waypoints.length - 1];
  if (scrollTop >= last.scrollY) return last.sceneY;

  for (let i = 0; i < waypoints.length - 1; i++) {
    const a = waypoints[i];
    const b = waypoints[i + 1];
    if (scrollTop >= a.scrollY && scrollTop <= b.scrollY) {
      const span = Math.max(1, b.scrollY - a.scrollY);
      const t = Math.min(1, Math.max(0, (scrollTop - a.scrollY) / span));
      // Smooth cubic ease between section centers so each chapter settles cleanly behind its section
      const smoothT = t * t * (3 - 2 * t);
      return a.sceneY + (b.sceneY - a.sceneY) * smoothT;
    }
  }

  return last.sceneY;
}

export default function CameraRig() {
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const scrollerRef = useRef<HTMLElement | null>(null);
  const waypointsRef = useRef<SceneWaypoint[]>([{ scrollY: 0, sceneY: 0 }]);

  useEffect(() => {
    camera.position.set(0, 0, 5);
    const scroller = document.getElementById("scroll-container");
    scrollerRef.current = scroller;

    const refreshWaypoints = () => {
      waypointsRef.current = measureWaypoints();
    };

    const rafId = requestAnimationFrame(refreshWaypoints);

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
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 9, delta);
  });

  return <group ref={groupRef} />;
}

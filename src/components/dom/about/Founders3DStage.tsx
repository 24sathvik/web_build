"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useQualityTier } from "@/hooks/useQualityTier";
import { emitFounderCommand, founderPointer, type FounderId } from "./foundersEvents";

const emptySubscribe = () => () => {};
const useIsHydrated = () => useSyncExternalStore(emptySubscribe, () => true, () => false);

const DynamicFounders3DCanvas = dynamic(
  () => import("./Founders3DCanvas").then((mod) => mod.Founders3DCanvas),
  { ssr: false }
);

function StaticArchitecturalBridge({ coordinatesLabel }: { coordinatesLabel: string }) {
  return (
    <div className="flex flex-col items-center justify-center relative py-4 px-2 select-none">
      <div className="relative w-[220px] h-[96px] flex items-center justify-center">
        <svg
          viewBox="0 0 220 96"
          fill="none"
          aria-hidden="true"
          className="w-full h-full overflow-visible"
        >
          <defs>
            <linearGradient id="founderArcGradFallback" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#00D9FF" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
          </defs>
          <path
            d="M 4 74 Q 110 -12 216 74"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <path
            d="M 4 74 Q 110 -12 216 74"
            stroke="url(#founderArcGradFallback)"
            strokeWidth="2"
            strokeLinecap="round"
            pathLength={100}
            className="founder-arc-path"
          />
        </svg>
        <span className="founder-arc-dot" aria-hidden="true" />
        <div className="absolute top-1/2 -translate-y-1/2 px-3.5 py-1.5 rounded-full border border-[#00D9FF]/50 bg-[#05060b] shadow-[0_0_24px_rgba(0,217,255,0.28)]">
          <span className="text-[11px] font-mono font-bold tracking-[0.25em] text-white">
            ZYXEN
          </span>
        </div>
      </div>
      <p className="mt-1 text-[9.5px] font-mono tracking-[0.06em] text-[#BFC7D5] text-center whitespace-nowrap">
        {coordinatesLabel}
      </p>
    </div>
  );
}

export function Founders3DStage({
  coordinatesLabel,
}: {
  coordinatesLabel: string;
}) {
  const tier = useQualityTier();
  const hydrated = useIsHydrated();
  const stageRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [inView, setInView] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [handshaking, setHandshaking] = useState(false);
  const [hoveredFounder, setHoveredFounder] = useState<FounderId | null>(null);

  const handleReady = useCallback(() => setIsReady(true), []);

  // Pre-warm chunk + models during post-hydration idle time, and also trigger immediately when scrolling near
  useEffect(() => {
    if (!hydrated || tier === "static") return;
    const target = stageRef.current;
    if (!target) return;

    const scroller = document.getElementById("scroll-container-about");

    const prefetch = () => {
      void import("./Founders3DCanvas");
    };

    let cancelPrefetch: () => void;
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(prefetch, { timeout: 1200 });
      cancelPrefetch = () => window.cancelIdleCallback(id);
    } else {
      const id = globalThis.setTimeout(prefetch, 800);
      cancelPrefetch = () => globalThis.clearTimeout(id);
    }

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true);
          loadObserver.disconnect();
        }
      },
      { root: scroller ?? null, rootMargin: "900px 0px", threshold: 0.01 }
    );
    loadObserver.observe(target);

    const viewObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { root: scroller ?? null, threshold: 0.05 }
    );
    viewObserver.observe(target);

    return () => {
      cancelPrefetch();
      loadObserver.disconnect();
      viewObserver.disconnect();
    };
  }, [hydrated, tier]);

  // Connect founder plates hover + global #the-founders pointer tracking for live gaze/turn follow
  useEffect(() => {
    if (!hydrated || tier === "static") return;
    const section = document.getElementById("the-founders");
    if (!section) return;

    const onSectionPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      founderPointer.x = Math.max(-1, Math.min(1, nx));
      founderPointer.y = Math.max(-1, Math.min(1, ny));
    };

    const onSectionPointerLeave = () => {
      founderPointer.x = 0;
      founderPointer.y = 0;
    };

    section.addEventListener("pointermove", onSectionPointerMove, { passive: true });
    section.addEventListener("pointerleave", onSectionPointerLeave);

    const plates = section.querySelectorAll<HTMLElement>("[data-founder-plate]");
    const cleanups: Array<() => void> = [];

    plates.forEach((plate) => {
      const founder = plate.dataset.founderPlate as FounderId | undefined;
      if (!founder) return;

      let hoverActive = false;

      const onPointerEnter = (e: PointerEvent) => {
        if (e.pointerType === "touch") return;
        if (hoverActive) return;
        hoverActive = true;
        emitFounderCommand({ type: "wave", founder });
      };

      const onPointerLeave = () => {
        hoverActive = false;
      };

      const onTouchClick = (e: MouseEvent) => {
        if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
          if ((e.target as HTMLElement)?.closest("a,button")) return;
          emitFounderCommand({ type: "wave", founder });
        }
      };

      plate.addEventListener("pointerenter", onPointerEnter);
      plate.addEventListener("pointerleave", onPointerLeave);
      plate.addEventListener("click", onTouchClick);

      cleanups.push(() => {
        plate.removeEventListener("pointerenter", onPointerEnter);
        plate.removeEventListener("pointerleave", onPointerLeave);
        plate.removeEventListener("click", onTouchClick);
      });
    });

    return () => {
      section.removeEventListener("pointermove", onSectionPointerMove);
      section.removeEventListener("pointerleave", onSectionPointerLeave);
      for (const fn of cleanups) fn();
    };
  }, [hydrated, tier]);

  const triggerHandshake = useCallback(() => {
    if (!isReady || handshaking) return;
    emitFounderCommand({ type: "handshake" });
  }, [isReady, handshaking]);

  const fallbackNode = <StaticArchitecturalBridge coordinatesLabel={coordinatesLabel} />;

  if (!hydrated || tier === "static") {
    return fallbackNode;
  }

  return (
    <div
      ref={stageRef}
      className="relative flex flex-col items-center justify-center w-full select-none"
      data-testid="founders-3d-stage"
    >
      {/* Top Flight-Path Header Pill */}
      <div className="relative flex items-center justify-center mb-1">
        <div className="px-3.5 py-1 rounded-full border border-[#00D9FF]/45 bg-[#05060b]/90 shadow-[0_0_20px_rgba(0,217,255,0.22)] flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00D9FF] shadow-[0_0_8px_#00D9FF]" />
          <span className="text-[10.5px] font-mono font-bold tracking-[0.24em] text-white">
            ZYXEN
          </span>
        </div>
      </div>

      {/* Interactive Miniature Founders Stage — click anywhere in or around figures to interact */}
      <div
        role="button"
        tabIndex={0}
        data-cursor="pointer"
        onClick={triggerHandshake}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            triggerHandshake();
          }
        }}
        className="pointer-events-auto relative w-full max-w-[440px] lg:max-w-none h-[290px] sm:h-[330px] lg:h-[360px] xl:h-[385px] cursor-pointer focus:outline-none"
        aria-label="Interactive founders showcase. Click anywhere around Nishanth Pallay and Sathvik Devanapalli to trigger handshake."
      >
        {/* Subtle studio radial ambient glow behind figures */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 bottom-8 top-4 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,217,255,0.12)_0%,rgba(167,139,250,0.08)_45%,transparent_72%)] blur-xl transition-opacity duration-500"
        />

        {/* Quiet architectural shimmer before models finish loading */}
        {!isReady && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="w-9 h-9 rounded-full border border-[#00D9FF]/35 border-t-[#00D9FF] animate-spin" />
              <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#BFC7D5]/80">
                Loading founders
              </span>
            </div>
          </div>
        )}

        {shouldLoad && (
          <div
            className={`w-full h-full transition-opacity duration-300 ${
              isReady ? "opacity-100" : "opacity-0"
            }`}
          >
            <DynamicFounders3DCanvas
              tier={tier}
              inView={inView}
              onReady={handleReady}
              onHandshakeState={setHandshaking}
              onHoveredFounder={setHoveredFounder}
              fallback={fallbackNode}
            />
          </div>
        )}
      </div>

      {/* Subtle Interaction Hint + Studio Coordinates */}
      <div className="mt-1 flex flex-col items-center gap-1.5">
        <p className="inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.2em] text-[#D8DFEC]/85">
          <span
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              handshaking
                ? "bg-[#D4AF37] shadow-[0_0_8px_#D4AF37]"
                : "bg-[#00D9FF] shadow-[0_0_8px_#00D9FF]"
            }`}
            aria-hidden="true"
          />
          <span>
            {handshaking
              ? "Handshaking..."
              : hoveredFounder === "nishanth"
              ? "Nishanth Pallay · Click to interact"
              : hoveredFounder === "sathvik"
              ? "Sathvik Devanapalli · Click to interact"
              : "Click to interact"}
          </span>
        </p>

        <p className="text-[9.5px] font-mono tracking-[0.06em] text-[#BFC7D5]/85 text-center">
          {coordinatesLabel}
        </p>
      </div>
    </div>
  );
}

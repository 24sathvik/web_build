"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useQualityTier } from "@/hooks/useQualityTier";
import { emitFounderCommand, type FounderId } from "./foundersEvents";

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

  // Lazy load + offscreen pause bound cleanly to #scroll-container-about
  useEffect(() => {
    if (!hydrated || tier === "static") return;
    const target = stageRef.current;
    if (!target) return;

    const scroller = document.getElementById("scroll-container-about");

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true);
          loadObserver.disconnect();
        }
      },
      { root: scroller ?? null, rootMargin: "360px 0px", threshold: 0.01 }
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
      loadObserver.disconnect();
      viewObserver.disconnect();
    };
  }, [hydrated, tier]);

  // Connect founder plates hover/tap cues cleanly without altering card DOM structure
  useEffect(() => {
    if (!hydrated || tier === "static" || !shouldLoad) return;
    const section = document.getElementById("the-founders");
    if (!section) return;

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
          // Do not interfere if clicking inside text selection or future links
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
      for (const fn of cleanups) fn();
    };
  }, [hydrated, tier, shouldLoad]);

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

      {/* Interactive Miniature Founders Stage */}
      <div
        className="relative w-full max-w-[440px] lg:max-w-none h-[290px] sm:h-[330px] lg:h-[360px] xl:h-[385px]"
        aria-label="Interactive miniature showcase of ZYXEN founders Nishanth Pallay and Sathvik Devanapalli"
      >
        {/* Subtle studio radial ambient glow behind figures */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 bottom-8 top-4 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,217,255,0.12)_0%,rgba(167,139,250,0.08)_45%,transparent_72%)] blur-xl transition-opacity duration-500"
        />

        {/* Quiet architectural shimmer before models stream in */}
        {!isReady && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="w-10 h-10 rounded-full border border-[#00D9FF]/35 border-t-[#00D9FF] animate-spin" />
              <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#BFC7D5]/80">
                Preparing studio view
              </span>
            </div>
          </div>
        )}

        {shouldLoad && (
          <div
            className={`w-full h-full transition-opacity duration-500 ${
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

      {/* Synchronized Handshake Action Bar + Studio Coordinates */}
      <div className="mt-1 flex flex-col items-center gap-2">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            data-cursor="pointer"
            disabled={!isReady || handshaking}
            onClick={() => emitFounderCommand({ type: "handshake" })}
            aria-label="Play coordinated handshake between Nishanth Pallay and Sathvik Devanapalli"
            className="pointer-events-auto group relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-[#070913]/90 hover:border-[#00D9FF]/70 hover:bg-[#0b1020] disabled:opacity-50 disabled:pointer-events-none transition-all duration-300 shadow-[0_0_20px_rgba(0,0,0,0.5)]"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                handshaking
                  ? "bg-[#D4AF37] shadow-[0_0_10px_#D4AF37]"
                  : "bg-[#00D9FF] group-hover:bg-[#68E3FF]"
              }`}
              aria-hidden="true"
            />
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#E5EBF5] group-hover:text-white">
              {handshaking ? "Shaking Hands" : "Shake Hands"}
            </span>
          </button>
        </div>

        <p className="text-[9.5px] font-mono tracking-[0.06em] text-[#BFC7D5]/90 text-center">
          {hoveredFounder === "nishanth"
            ? "Nishanth Pallay · Greeting"
            : hoveredFounder === "sathvik"
            ? "Sathvik Devanapalli · Greeting"
            : coordinatesLabel}
        </p>
      </div>
    </div>
  );
}

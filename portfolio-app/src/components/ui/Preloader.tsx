"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";
import { siteProfile } from "@/data/site";

// Tracks completion within the current browser page lifecycle.
// Full browser load / refresh resets this module variable; internal <Link> navigation keeps it true.
let hasCompletedForPageLoad = false;

export function Preloader() {
  const [visible, setVisible] = useState(() => !hasCompletedForPageLoad);
  const [exiting, setExiting] = useState(false);

  const barRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);

  // Lock page scroll only while active; release immediately once exit transition starts so homepage scrolls without delay
  useEffect(() => {
    if (!visible || exiting) {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      return;
    }
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [visible, exiting]);

  useEffect(() => {
    if (hasCompletedForPageLoad || !visible) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      if (barRef.current) barRef.current.style.transform = "scaleX(1)";
      if (percentRef.current) percentRef.current.textContent = "100%";
      const timerId = window.setTimeout(() => {
        hasCompletedForPageLoad = true;
        setExiting(true);
      }, 90);
      return () => window.clearTimeout(timerId);
    }

    let ready = document.readyState === "complete";
    let fontsLoaded = false;
    let disposed = false;
    let lastShownPct = -1;

    const markWindowReady = () => {
      ready = true;
    };

    if (!ready) {
      window.addEventListener("load", markWindowReady, { once: true });
    }

    if (document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          fontsLoaded = true;
        })
        .catch(() => {
          fontsLoaded = true;
        });
    } else {
      fontsLoaded = true;
    }

    let rafId = 0;
    const start = performance.now();
    // Crisp initial splash that avoids gating FCP/LCP behind WebGL bundle compilation
    const minDuration = 360;
    const hardTimeout = 850;

    const beginExit = () => {
      if (disposed) return;
      hasCompletedForPageLoad = true;
      if (barRef.current) {
        barRef.current.style.transform = "scaleX(1)";
      }
      if (percentRef.current && lastShownPct !== 100) {
        lastShownPct = 100;
        percentRef.current.textContent = "100%";
      }
      setExiting(true);
    };

    const step = (now: number) => {
      if (disposed) return;

      const elapsed = now - start;
      const timeFraction = Math.min(1, elapsed / minDuration);
      const isDocumentReady = (ready && fontsLoaded) || elapsed >= hardTimeout;

      const cap = isDocumentReady ? 1 : 0.88;
      const eased = 1 - Math.pow(1 - timeFraction, 3);
      const normalizedProgress = Math.min(cap, eased * cap);

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${normalizedProgress})`;
      }

      const intPct = Math.round(normalizedProgress * 100);
      if (intPct !== lastShownPct && percentRef.current) {
        lastShownPct = intPct;
        percentRef.current.textContent = `${String(intPct).padStart(3, "0")}%`;
      }

      if (normalizedProgress >= 1 && isDocumentReady) {
        beginExit();
        return;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    const failsafe = window.setTimeout(() => {
      beginExit();
    }, hardTimeout + 220);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(failsafe);
      window.removeEventListener("load", markWindowReady);
    };
  }, [visible]);

  // Complete unmount immediately after the GPU exit transition settles
  useEffect(() => {
    if (!exiting) return;
    const unmountId = window.setTimeout(() => {
      setVisible(false);
    }, 240);
    return () => window.clearTimeout(unmountId);
  }, [exiting]);

  if (!visible) return null;

  return (
    <div
      data-preloader-root
      onTransitionEnd={(e) => {
        if (exiting && e.target === e.currentTarget && e.propertyName === "opacity") {
          setVisible(false);
        }
      }}
      aria-hidden="true"
      style={{
        transition: "opacity 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: "opacity, transform",
      }}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F0EDF7] px-6 overflow-hidden select-none ${
        exiting
          ? "pointer-events-none opacity-0 scale-[1.015]"
          : "pointer-events-auto touch-none opacity-100 scale-100"
      }`}
    >
      {/* Scoped GPU-only CSS keyframes for zero main-thread / blur overhead */}
      <style>{`
        @keyframes gsPreMonogramIn {
          from { opacity: 0; transform: perspective(700px) rotateY(-20deg) scale(0.9); }
          to { opacity: 1; transform: perspective(700px) rotateY(6deg) scale(1); }
        }
        @keyframes gsPreShimmer {
          from { transform: translateX(-140%) skewX(-20deg); }
          to { transform: translateX(220%) skewX(-20deg); }
        }
        @keyframes gsPreTextUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .gs-pre-monogram { animation: gsPreMonogramIn 560ms cubic-bezier(0.22, 1, 0.36, 1) forwards; will-change: transform, opacity; }
        .gs-pre-shimmer { animation: gsPreShimmer 850ms ease-in-out forwards; will-change: transform; }
        .gs-pre-text { animation: gsPreTextUp 400ms cubic-bezier(0.22, 1, 0.36, 1) 80ms both; will-change: transform, opacity; }
        @media (prefers-reduced-motion: reduce) {
          .gs-pre-monogram, .gs-pre-shimmer, .gs-pre-text { animation: none !important; opacity: 1 !important; transform: none !important; }
        }
      `}</style>

      {/* Subtle Soft Lavender & Pearl radial wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 44%, rgba(250, 249, 252, 0.9) 0%, rgba(228, 221, 241, 0.65) 34%, rgba(216, 205, 233, 0.45) 56%, transparent 74%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-5">
        <div className="relative flex items-center justify-center w-56 h-32 sm:w-64 sm:h-36">
          {/* Lightweight GPU CSS 3D Metallic GS Monogram */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="gs-pre-monogram relative px-7 py-3.5 rounded-xl bg-gradient-to-br from-[#FAF9FC] via-[#E4DDF1] to-[#D8CDE9] border border-[#2563EB]/30 shadow-[0_12px_28px_-12px_rgba(124,58,237,0.3)] overflow-hidden">
              <div className="gs-pre-shimmer pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/75 to-transparent" />
              <span className="relative font-headline text-4xl tracking-tight bg-gradient-to-r from-[#1D4ED8] via-[#141126] to-[#7C3AED] bg-clip-text text-transparent">
                {siteProfile.monogram}
              </span>
            </div>
          </div>
        </div>

        <div className="gs-pre-text flex flex-col items-center gap-1.5 text-center">
          <span className="font-headline text-sm sm:text-base tracking-[0.28em] uppercase text-on-surface">
            {siteProfile.fullName}
          </span>
          <span className="font-mono text-[10px] tracking-[0.12em] sm:tracking-[0.18em] uppercase text-on-surface-muted">
            SOFTWARE ENGINEER | FULL-STACK DEVELOPER
          </span>

          {/* Thin Cyan-to-Violet Progress Bar driven via GPU scaleX */}
          <div className="w-44 sm:w-56 h-[2px] rounded-full bg-outline-variant/60 overflow-hidden mt-1.5">
            <div
              ref={barRef}
              className="w-full h-full origin-left bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#7C3AED]"
              style={{
                transform: "scaleX(0)",
                willChange: "transform",
              }}
            />
          </div>

          <span
            ref={percentRef}
            className="font-mono text-[10px] tracking-[0.2em] uppercase text-primary-light/85 tabular-nums"
          >
            000%
          </span>
        </div>
      </div>
    </div>
  );
}

"use client";

import dynamic from "next/dynamic";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { siteProfile } from "@/data/site";
import { canRenderInteractive3D } from "@/lib/webgl";

const Preloader3DCanvas = dynamic(
  () => import("@/components/ui/Preloader3DCanvas"),
  { ssr: false, loading: () => null },
);

// Tracks completion within the current browser page lifecycle.
// Full browser load / refresh resets this module variable; internal <Link> navigation keeps it true.
let hasCompletedForPageLoad = false;

class Preloader3DBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { onError: () => void; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function Preloader() {
  const [visible, setVisible] = useState(() => !hasCompletedForPageLoad);
  const [exiting, setExiting] = useState(false);
  const [use3D, setUse3D] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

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

    const webglOk = canRenderInteractive3D(640);
    let ready = document.readyState === "complete";
    let fontsLoaded = false;
    let disposed = false;
    let didInit3DState = false;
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
    // Smooth settle duration without arbitrary post-100% stall
    const minDuration = 780;
    const hardTimeout = 1950;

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

      if (!didInit3DState) {
        didInit3DState = true;
        if (webglOk) {
          setUse3D(true);
        }
      }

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
    }, 320);
    return () => window.clearTimeout(unmountId);
  }, [exiting]);

  const handle3DReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handle3DError = useCallback(() => {
    setWebglFailed(true);
  }, []);

  if (!visible) return null;

  const showLive3D = use3D && !webglFailed;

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
      className={`pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#040714] px-6 overflow-hidden select-none ${
        exiting ? "opacity-0 scale-[1.015]" : "opacity-100 scale-100"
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

      {/* Lightweight radial atmospheric lighting (avoids expensive blur-3xl compositing passes) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 44%, rgba(56, 189, 248, 0.16) 0%, rgba(37, 99, 235, 0.11) 24%, rgba(124, 58, 237, 0.08) 44%, transparent 66%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-5">
        <div className="relative flex items-center justify-center w-56 h-36 sm:w-64 sm:h-44">
          {/* Metallic CSS GS Monogram stays visible cleanly until/unless 3D canvas paints frame 1 */}
          <div
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-150 ${
              showLive3D && sceneReady ? "opacity-0" : "opacity-100"
            }`}
          >
            <div className="gs-pre-monogram relative px-7 py-3.5 rounded-xl bg-gradient-to-br from-[#162254] via-[#080E26] to-[#0F183D] border border-[#38BDF8]/45 shadow-[0_0_24px_-8px_rgba(56,189,248,0.4)] overflow-hidden">
              <div className="gs-pre-shimmer pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-[#38BDF8]/35 to-transparent" />
              <span className="relative font-headline text-4xl tracking-tight bg-gradient-to-r from-[#38BDF8] via-[#F8FAFC] to-[#7C3AED] bg-clip-text text-transparent">
                {siteProfile.monogram}
              </span>
            </div>
          </div>

          {showLive3D ? (
            <Preloader3DBoundary onError={handle3DError}>
              <div
                className={`absolute inset-0 flex items-center justify-center transition-opacity duration-150 ${
                  sceneReady ? "opacity-100" : "opacity-0"
                }`}
              >
                <Preloader3DCanvas
                  active={!exiting}
                  onReady={handle3DReady}
                  onWebGLError={handle3DError}
                />
              </div>
            </Preloader3DBoundary>
          ) : null}
        </div>

        <div className="gs-pre-text flex flex-col items-center gap-1.5 text-center">
          <span className="font-headline text-sm sm:text-base tracking-[0.28em] uppercase text-on-surface">
            {siteProfile.fullName}
          </span>
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-on-surface-muted">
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

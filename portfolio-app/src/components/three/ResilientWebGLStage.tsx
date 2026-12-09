"use client";

import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { canRenderInteractive3D } from "@/lib/webgl";

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; onError?: () => void; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: {
    fallback: ReactNode;
    onError?: () => void;
    children: ReactNode;
  }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface ResilientWebGLStageProps {
  minWidth?: number;
  className?: string;
  svgFallback: ReactNode;
  render3D: (controls: {
    inView: boolean;
    onReady: () => void;
    onWebGLError: () => void;
  }) => ReactNode;
  loadingLabel?: string;
  showLoadingPill?: boolean;
  onPrewarm?: () => void;
}

/**
 * Shared production-safe WebGL stage for all architecture/3D diagrams:
 * - Renders interactive SVG immediately at 0ms (no blank white screen)
 * - Keeps WebGL mounted once initialized across repeated scroll-away / return cycles
 * - Pauses Canvas frameloop cleanly when offscreen (`inView`)
 * - Recovers automatically into SVG fallback on WebGL failure or slow/blocked GPUs
 */
export function ResilientWebGLStage({
  minWidth = 768,
  className,
  svgFallback,
  render3D,
  loadingLabel = "Loading 3D...",
  showLoadingPill = true,
  onPrewarm,
}: ResilientWebGLStageProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [useWebGL, setUseWebGL] = useState(false);
  const [hasApproached, setHasApproached] = useState(false);
  const [inView, setInView] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [fadeSettled, setFadeSettled] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const sync = () => {
      const next = canRenderInteractive3D(minWidth);
      if (!next) {
        setSceneReady(false);
        setFadeSettled(false);
      }
      setUseWebGL((prev) => {
        if (prev && next) return prev;
        return next;
      });
      if (next && onPrewarm) {
        onPrewarm();
      }
    };
    sync();
    window.addEventListener("resize", sync, { passive: true });
    return () => window.removeEventListener("resize", sync);
  }, [minWidth, onPrewarm]);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const approachObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasApproached(true);
          approachObserver.disconnect();
        }
      },
      { rootMargin: "900px 0px" },
    );

    const viewObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        setInView(visible);
        if (visible) setHasApproached(true);
      },
      { rootMargin: "160px 0px" },
    );

    approachObserver.observe(el);
    viewObserver.observe(el);
    return () => {
      approachObserver.disconnect();
      viewObserver.disconnect();
    };
  }, []);

  // Prevent infinite initialization spinner if a GPU driver blocks WebGL first frame while visible
  useEffect(() => {
    if (!useWebGL || !inView || sceneReady || webglFailed) return;
    const timeoutId = window.setTimeout(() => {
      setWebglFailed(true);
    }, 3500);
    return () => window.clearTimeout(timeoutId);
  }, [useWebGL, inView, sceneReady, webglFailed]);

  // Keep SVG base mounted throughout the 150ms WebGL fade-in so zero intermediate frames look blank
  useEffect(() => {
    if (!sceneReady) return;
    const settleId = window.setTimeout(() => {
      setFadeSettled(true);
    }, 220);
    return () => window.clearTimeout(settleId);
  }, [sceneReady]);

  const handleReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handleWebGLError = useCallback(() => {
    setFadeSettled(false);
    setWebglFailed(true);
  }, []);

  const shouldMountWebGL = useWebGL && hasApproached && !webglFailed;
  // Allow first-frame warmup while approaching viewport so frame 1 is already ready on arrival, then pause when off-screen
  const effectiveInView = inView || !sceneReady;

  return (
    <div
      ref={hostRef}
      className={cn(
        "absolute inset-0 z-0 bg-[#040714] overflow-hidden",
        className,
      )}
    >
      {/* Keep interactive/visible SVG diagram mounted until WebGL finishes fading to 100% */}
      {!fadeSettled || !shouldMountWebGL ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          {svgFallback}
        </div>
      ) : null}

      {shouldMountWebGL ? (
        <WebGLErrorBoundary onError={handleWebGLError} fallback={null}>
          <div
            onTransitionEnd={(e) => {
              if (e.propertyName === "opacity" && sceneReady) {
                setFadeSettled(true);
              }
            }}
            className={cn(
              "absolute inset-0 z-20 bg-[#040714] transition-opacity duration-150",
              sceneReady
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none",
            )}
          >
            {render3D({
              inView: effectiveInView,
              onReady: handleReady,
              onWebGLError: handleWebGLError,
            })}
          </div>
        </WebGLErrorBoundary>
      ) : null}

      {showLoadingPill && shouldMountWebGL && !sceneReady ? (
        <span
          role="status"
          className="pointer-events-none absolute top-3 right-3 z-30 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface/90 border border-primary-light/40 font-mono text-[10px] text-primary-light"
        >
          <span className="w-2 h-2 rounded-full border border-primary-light border-t-transparent animate-spin" />
          <span>{loadingLabel}</span>
        </span>
      ) : null}
    </div>
  );
}

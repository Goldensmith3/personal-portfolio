"use client";

import dynamic from "next/dynamic";
import {
  Component,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { detectWebGLSupport } from "@/lib/webgl";

const loadAmbient3D = () =>
  import("@/components/three/GlobalLavender3DCanvas");

const GlobalLavender3DCanvas = dynamic(loadAmbient3D, {
  ssr: false,
  loading: () => null,
});

class Background3DBoundary extends Component<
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

export function GlobalLavender3DBackground() {
  const [mount3D, setMount3D] = useState(false);
  const [compact, setCompact] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const syncMode = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setMount3D(false);
        return;
      }
      setCompact(window.innerWidth < 768);
      if (detectWebGLSupport()) {
        setMount3D(true);
      } else {
        setMount3D(false);
      }
    };

    const timerId = window.setTimeout(syncMode, 60);

    window.addEventListener("resize", syncMode, { passive: true });
    return () => {
      window.clearTimeout(timerId);
      window.removeEventListener("resize", syncMode);
    };
  }, []);

  const handleWebGLError = useCallback(() => {
    setWebglFailed(true);
  }, []);

  return (
    <div
      data-autonomous-bg-stage
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Static ambient lavender-violet radial depth (renders immediately at 0ms & acts as reduced-motion / no-WebGL fallback) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(640px circle at 82% 16%, rgba(201, 180, 232, 0.34), transparent 62%), radial-gradient(560px circle at 16% 74%, rgba(230, 221, 245, 0.42), transparent 62%)",
        }}
      />

      {/* Continuous mouse-independent layered purple waves (GPU CSS transform, frozen cleanly under prefers-reduced-motion) */}
      <div data-purple-waves className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Upper-mid primary violet wave band */}
        <div className="purple-wave-track-a absolute left-0 top-[14%] sm:top-[16%] w-[200%] h-[30vh] sm:h-[38vh] opacity-85 sm:opacity-95">
          <svg
            viewBox="0 0 2880 320"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <defs>
              <linearGradient id="pwGradA" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.16" />
                <stop offset="48%" stopColor="#C9B4E8" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 152 C 240 86, 480 86, 720 152 C 960 218, 1200 218, 1440 152 C 1680 86, 1920 86, 2160 152 C 2400 218, 2640 218, 2880 152 L 2880 320 L 0 320 Z"
              fill="url(#pwGradA)"
            />
            <path
              d="M0 152 C 240 86, 480 86, 720 152 C 960 218, 1200 218, 1440 152 C 1680 86, 1920 86, 2160 152 C 2400 218, 2640 218, 2880 152"
              fill="none"
              stroke="#7651A8"
              strokeOpacity="0.22"
              strokeWidth="1.8"
            />
          </svg>
        </div>

        {/* Center counter-drifting soft violet wave band */}
        <div className="purple-wave-track-b absolute left-0 top-[40%] sm:top-[38%] w-[200%] h-[34vh] sm:h-[42vh] opacity-80 sm:opacity-90">
          <svg
            viewBox="0 0 2880 320"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <defs>
              <linearGradient id="pwGradB" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#7651A8" stopOpacity="0.14" />
                <stop offset="52%" stopColor="#A855F7" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#E6DDF5" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 168 C 240 226, 480 226, 720 168 C 960 110, 1200 110, 1440 168 C 1680 226, 1920 226, 2160 168 C 2400 110, 2640 110, 2880 168 L 2880 320 L 0 320 Z"
              fill="url(#pwGradB)"
            />
            <path
              d="M0 168 C 240 226, 480 226, 720 168 C 960 110, 1200 110, 1440 168 C 1680 226, 1920 226, 2160 168 C 2400 110, 2640 110, 2880 168"
              fill="none"
              stroke="#7C3AED"
              strokeOpacity="0.18"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Lower deep ambient lavender-violet harmonic wave */}
        <div className="purple-wave-track-c absolute left-0 bottom-[-4%] w-[200%] h-[32vh] sm:h-[38vh] opacity-75 sm:opacity-85">
          <svg
            viewBox="0 0 2880 320"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <defs>
              <linearGradient id="pwGradC" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#9333EA" stopOpacity="0.11" />
                <stop offset="56%" stopColor="#C9B4E8" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#C9B4E8" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 144 C 240 208, 480 80, 720 144 C 960 208, 1200 80, 1440 144 C 1680 208, 1920 80, 2160 144 C 2400 208, 2640 80, 2880 144 L 2880 320 L 0 320 Z"
              fill="url(#pwGradC)"
            />
            <path
              d="M0 144 C 240 208, 480 80, 720 144 C 960 208, 1200 80, 1440 144 C 1680 208, 1920 80, 2160 144 C 2400 208, 2640 80, 2880 144"
              fill="none"
              stroke="#8B5CF6"
              strokeOpacity="0.16"
              strokeWidth="1.4"
            />
          </svg>
        </div>
      </div>

      {mount3D && !webglFailed ? (
        <Background3DBoundary onError={handleWebGLError}>
          <div className="absolute inset-0">
            <GlobalLavender3DCanvas
              compact={compact}
              onWebGLError={handleWebGLError}
            />
          </div>
        </Background3DBoundary>
      ) : null}
    </div>
  );
}

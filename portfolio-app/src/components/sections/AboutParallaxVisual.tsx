"use client";

import dynamic from "next/dynamic";
import { useCallback } from "react";
import { ResilientWebGLStage } from "@/components/three/ResilientWebGLStage";
import { TiltSurface } from "@/components/ui/TiltSurface";
import { prewarmWebGLArchitectureChunks } from "@/lib/webgl";

const AboutWorkspaceCanvas = dynamic(
  () => import("@/components/three/AboutWorkspaceCanvas"),
  { ssr: false, loading: () => null },
);

interface AboutParallaxVisualProps {
  src?: string;
  alt: string;
  fallbackLabel?: string;
}

export function AboutParallaxVisual({ alt }: AboutParallaxVisualProps) {
  const handlePrewarm = useCallback(() => {
    prewarmWebGLArchitectureChunks([
      () => import("@/components/three/AboutWorkspaceCanvas"),
      () => import("@/components/three/ExpertiseOrbitalCanvas"),
      () => import("@/components/three/Architecture3DCanvas"),
    ]);
  }, []);

  const svgFallback = (
    <svg
      viewBox="0 0 420 315"
      className="relative z-10 w-full h-full"
      fill="none"
      role="img"
      aria-label={alt}
    >
      <path
        d="M210 140 L84 95 M210 140 L338 96 M210 160 L325 225"
        stroke="#38BDF8"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        className="flow-packet"
      />
      <rect
        x="118"
        y="72"
        width="184"
        height="116"
        rx="10"
        fill="#0F183D"
        stroke="#38BDF8"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      <rect x="128" y="82" width="164" height="96" rx="5" fill="#080E26" />
      <rect x="142" y="98" width="84" height="7" rx="3" fill="#38BDF8" />
      <rect x="142" y="114" width="122" height="6" rx="3" fill="#2563EB" />
      <rect x="142" y="128" width="96" height="6" rx="3" fill="#7C3AED" />
      <rect x="142" y="142" width="72" height="6" rx="3" fill="#38BDF8" fillOpacity="0.65" />
      <rect x="198" y="188" width="24" height="22" fill="#162254" />
      <rect x="170" y="210" width="80" height="7" rx="3" fill="#2563EB" fillOpacity="0.7" />
      <g transform="translate(36 62)">
        <rect
          width="76"
          height="56"
          rx="7"
          fill="#0B1230"
          stroke="#2563EB"
          strokeWidth="1.4"
        />
        <rect x="10" y="14" width="40" height="4" rx="2" fill="#38BDF8" />
        <rect x="10" y="24" width="54" height="4" rx="2" fill="#94A3B8" fillOpacity="0.6" />
        <rect x="10" y="34" width="32" height="4" rx="2" fill="#7C3AED" />
      </g>
      <g transform="translate(338 96)">
        <circle r="24" fill="#0F183D" stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="1.4" />
        <polygon points="0,-11 10,0 0,11 -10,0" fill="#2563EB" stroke="#38BDF8" strokeWidth="1.2" />
      </g>
      <g transform="translate(325 225)">
        <ellipse cx="0" cy="-12" rx="22" ry="7" fill="#162254" stroke="#7C3AED" strokeWidth="1.3" />
        <path d="M-22 -12 v20 c0 4 10 7 22 7 s22 -3 22 -7 v-20" fill="#0F183D" stroke="#7C3AED" strokeWidth="1.3" />
        <path d="M-22 -2 c0 4 10 7 22 7 s22 -3 22 -7" stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="1" />
      </g>
    </svg>
  );

  return (
    <div aria-label={alt}>
      <TiltSurface
        maxTilt={6}
        className="rounded-lg bg-surface-container border border-outline-variant p-gutter-md hud-glow hover:border-primary-light/80 transition-colors duration-state-change ease-state-change"
      >
        <div className="relative overflow-hidden rounded bg-[#040714] border border-outline-variant/80 aspect-[4/3]">
          <ResilientWebGLStage
            minWidth={768}
            svgFallback={svgFallback}
            onPrewarm={handlePrewarm}
            showLoadingPill={false}
            render3D={({ inView, onReady, onWebGLError }) => (
              <AboutWorkspaceCanvas
                inView={inView}
                onReady={onReady}
                onWebGLError={onWebGLError}
              />
            )}
          />

          <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 z-20 flex items-center justify-between gap-2">
            <span className="px-2 py-0.5 rounded bg-surface/85 border border-outline-variant font-mono text-[10px] uppercase tracking-wider text-primary-light backdrop-blur-sm">
              3D WORKSPACE // SYSTEMS
            </span>
            <span className="px-2 py-0.5 rounded bg-surface/85 border border-outline-variant font-mono text-[10px] uppercase tracking-wider text-on-surface-muted backdrop-blur-sm">
              API · CACHE · SQL
            </span>
          </div>
        </div>
      </TiltSurface>
    </div>
  );
}

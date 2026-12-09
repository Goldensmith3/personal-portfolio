"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ExpertiseOrbitalCanvas = dynamic(
  () => import("@/components/three/ExpertiseOrbitalCanvas"),
  { ssr: false },
);

interface ExpertiseOrbitalStageProps {
  centerLabel: string;
  topLeft: string;
  topRight: string;
  bottomLeft: string;
  bottomRight: string;
}

export function ExpertiseOrbitalStage({
  centerLabel,
  topLeft,
  topRight,
  bottomLeft,
  bottomRight,
}: ExpertiseOrbitalStageProps) {
  const [useWebGL, setUseWebGL] = useState(false);

  useEffect(() => {
    const check = () => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        window.innerWidth < 768
      ) {
        setUseWebGL(false);
        return;
      }
      try {
        const canvas = document.createElement("canvas");
        setUseWebGL(Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl")));
      } catch {
        setUseWebGL(false);
      }
    };
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div className="relative w-full max-w-md aspect-[16/9] rounded bg-surface border border-outline-variant flex items-center justify-center overflow-hidden">
      {useWebGL ? (
        <div className="w-full h-full cursor-grab active:cursor-grabbing">
          <ExpertiseOrbitalCanvas />
        </div>
      ) : (
        <svg
          className="w-full h-full"
          viewBox="0 0 480 270"
          fill="none"
          aria-label="Orbital technology topology diagram"
        >
          <circle cx="240" cy="135" r="110" stroke="#1E293B" strokeWidth="1" />
          <circle
            cx="240"
            cy="135"
            r="78"
            stroke="#2563EB"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            className="flow-dash"
          />
          <circle
            cx="240"
            cy="135"
            r="46"
            stroke="#7C3AED"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            className="flow-dash"
          />
          <g className="orbit-spin">
            <circle cx="350" cy="135" r="5" fill="#38BDF8" />
            <circle cx="130" cy="135" r="5" fill="#7C3AED" />
          </g>
          <g className="orbit-spin-rev">
            <circle cx="240" cy="57" r="4.5" fill="#2563EB" />
            <circle cx="240" cy="213" r="4.5" fill="#38BDF8" />
          </g>
          <circle cx="240" cy="135" r="26" fill="#0F183D" stroke="#38BDF8" strokeWidth="1.5" />
        </svg>
      )}

      <span className="pointer-events-none absolute px-gutter-sm py-gutter-xs rounded-full bg-surface-container/90 font-mono text-label-mono uppercase text-primary-light">
        {centerLabel}
      </span>
      <span className="pointer-events-none hidden sm:inline-flex absolute top-gutter-sm left-gutter-md px-gutter-sm py-gutter-xs rounded-sm bg-surface-container/90 border border-outline-variant font-mono text-label-mono text-primary-light">
        {topLeft}
      </span>
      <span className="pointer-events-none hidden sm:inline-flex absolute top-gutter-sm right-gutter-md px-gutter-sm py-gutter-xs rounded-sm bg-surface-container/90 border border-outline-variant font-mono text-label-mono text-on-surface">
        {topRight}
      </span>
      <span className="pointer-events-none hidden sm:inline-flex absolute bottom-gutter-sm left-gutter-md px-gutter-sm py-gutter-xs rounded-sm bg-surface-container/90 border border-outline-variant font-mono text-label-mono text-on-surface">
        {bottomLeft}
      </span>
      <span className="pointer-events-none hidden sm:inline-flex absolute bottom-gutter-sm right-gutter-md px-gutter-sm py-gutter-xs rounded-sm bg-surface-container/90 border border-outline-variant font-mono text-label-mono text-primary-light">
        {bottomRight}
      </span>
    </div>
  );
}

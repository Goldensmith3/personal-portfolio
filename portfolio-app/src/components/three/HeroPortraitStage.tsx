"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect } from "react";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { TiltSurface } from "@/components/ui/TiltSurface";

interface HeroPortraitStageProps {
  portraitUrl: string;
  portraitAlt: string;
  role: string;
  fullName: string;
  statusLabel: string;
  fallbackLabel?: string;
}

export function HeroPortraitStage({
  portraitUrl,
  portraitAlt,
  role,
  fullName,
  statusLabel,
  fallbackLabel = "PORTRAIT UNAVAILABLE",
}: HeroPortraitStageProps) {
  const ring1X = useMotionValue(0);
  const ring1Y = useMotionValue(0);
  const ring2X = useMotionValue(0);
  const ring2Y = useMotionValue(0);

  const springRing1X = useSpring(ring1X, { stiffness: 140, damping: 24 });
  const springRing1Y = useSpring(ring1Y, { stiffness: 140, damping: 24 });
  const springRing2X = useSpring(ring2X, { stiffness: 120, damping: 24 });
  const springRing2Y = useSpring(ring2Y, { stiffness: 120, damping: 24 });

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    const handleMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      ring1X.set(nx * 18);
      ring1Y.set(ny * 18);
      ring2X.set(nx * 28);
      ring2Y.set(ny * 28);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [ring1X, ring1Y, ring2X, ring2Y]);

  return (
    <div className="lg:col-span-5 max-w-md mx-auto w-full lg:max-w-none perspective-[1100px] relative">
      {/* Floating 3D Geometric Rings (Desktop & Tablet) */}
      <div
        className="hidden sm:block pointer-events-none absolute -inset-6 z-0"
        aria-hidden="true"
      >
        <motion.div
          style={{ x: springRing1X, y: springRing1Y }}
          className="absolute inset-4 rounded-full border border-primary/25 orbit-ring-3d"
        />
        <motion.div
          style={{ x: springRing2X, y: springRing2Y }}
          className="absolute inset-8 rounded-full border border-secondary/25 orbit-ring-reverse"
        />
      </div>

      <TiltSurface
        maxTilt={7}
        className="relative z-10 rounded-lg bg-surface-container border border-outline-variant p-gutter-md hud-glow hover:border-primary-light transition-colors duration-state-change ease-state-change"
      >
        <div className="relative overflow-hidden rounded bg-surface aspect-[4/5]">
          <PortfolioImage
            src={portraitUrl}
            alt={portraitAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 420px"
            fallbackLabel={fallbackLabel}
            className="object-cover object-top"
          />
          <div className="absolute inset-0 portrait-vignette pointer-events-none" />

          <div className="absolute bottom-0 inset-x-0 p-gutter-lg flex items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-label-mono uppercase text-primary-light">
                {role}
              </span>
              <span className="font-headline text-label-lg text-on-surface">
                {fullName}
              </span>
            </div>
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded bg-surface-container border border-outline-variant font-mono text-label-mono text-primary-light">
              <span
                className="w-1.5 h-1.5 rounded-full bg-success animate-pulse motion-reduce:animate-none"
                aria-hidden="true"
              />
              {statusLabel}
            </span>
          </div>
        </div>
      </TiltSurface>
    </div>
  );
}

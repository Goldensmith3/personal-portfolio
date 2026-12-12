"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef } from "react";
import { PortfolioImage } from "@/components/ui/PortfolioImage";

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
  const stageRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  // Outer card 3D tilt
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rotateX = useSpring(rawRx, { stiffness: 210, damping: 22, mass: 0.55 });
  const rotateY = useSpring(rawRy, { stiffness: 210, damping: 22, mass: 0.55 });

  // Independent inner portrait counter-depth parallax
  const rawPhotoX = useMotionValue(0);
  const rawPhotoY = useMotionValue(0);
  const photoScale = useMotionValue(1);
  const photoX = useSpring(rawPhotoX, { stiffness: 180, damping: 24, mass: 0.6 });
  const photoY = useSpring(rawPhotoY, { stiffness: 180, damping: 24, mass: 0.6 });

  // Outer ambient rings
  const ring1X = useMotionValue(0);
  const ring1Y = useMotionValue(0);
  const ring2X = useMotionValue(0);
  const ring2Y = useMotionValue(0);
  const springRing1X = useSpring(ring1X, { stiffness: 140, damping: 24 });
  const springRing1Y = useSpring(ring1Y, { stiffness: 140, damping: 24 });
  const springRing2X = useSpring(ring2X, { stiffness: 120, damping: 24 });
  const springRing2Y = useSpring(ring2Y, { stiffness: 120, damping: 24 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    if (
      window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches
    ) {
      photoScale.set(1.045);
    }

    const handleGlobalMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      ring1X.set(nx * 16);
      ring1Y.set(ny * 16);
      ring2X.set(nx * 24);
      ring2Y.set(ny * 24);
    };

    window.addEventListener("pointermove", handleGlobalMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleGlobalMove);
  }, [ring1X, ring1Y, ring2X, ring2Y, photoScale]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = stageRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    // Restrained 3D tilt (±7 deg) + independent image depth
    rawRx.set(ny * -14);
    rawRy.set(nx * 14);
    rawPhotoX.set(nx * -10);
    rawPhotoY.set(ny * -10);

    if (sheenRef.current) {
      const px = Math.round((nx + 0.5) * 100);
      const py = Math.round((ny + 0.5) * 100);
      sheenRef.current.style.opacity = "1";
      sheenRef.current.style.background = `radial-gradient(280px circle at ${px}% ${py}%, rgba(56, 189, 248, 0.22), rgba(37, 99, 235, 0.08) 45%, transparent 72%)`;
    }
  };

  const handleCardPointerLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
    rawPhotoX.set(0);
    rawPhotoY.set(0);
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0";
    }
  };

  return (
    <div className="lg:col-span-5 max-w-md mx-auto w-full lg:max-w-none relative">
      {/* Layered Atmospheric Blue/Cyan/Violet Halo (radial-gradient zero filter cost) */}
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(closest-side, rgba(124, 58, 237, 0.22), rgba(37, 99, 235, 0.12) 55%, transparent 100%)",
        }}
        className="pointer-events-none absolute -inset-2 sm:-inset-6 rounded-2xl opacity-80"
      />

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

      {/* Interactive 3D Portrait Frame */}
      <motion.div
        ref={stageRef}
        onPointerMove={handleCardPointerMove}
        onPointerLeave={handleCardPointerLeave}
        initial={{ opacity: 0, y: -18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        style={{
          transformPerspective: 950,
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative z-10 rounded-lg bg-surface-container border border-outline-variant p-gutter-md hud-glow hover:border-primary-light/80 transition-colors duration-state-change ease-state-change active:scale-[0.99] hover:will-change-transform motion-reduce:transform-none"
      >
        <div className="relative overflow-hidden rounded bg-surface aspect-[4/5]">
          {/* Independent subtle depth layer for the real portrait photo */}
          <motion.div
            style={{ x: photoX, y: photoY, scale: photoScale }}
            className="absolute inset-0 will-change-transform motion-reduce:transform-none"
          >
            <PortfolioImage
              src={portraitUrl}
              alt={portraitAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 420px"
              fallbackLabel={fallbackLabel}
              className="object-cover object-top"
            />
          </motion.div>

          {/* Pointer-responsive cyan/blue specular lighting overlay */}
          <div
            ref={sheenRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          />

          <div
            style={{ transform: "translateZ(20px)" }}
            className="pointer-events-none absolute bottom-0 inset-x-0 p-2.5 sm:p-gutter-lg flex flex-wrap items-end justify-between gap-1.5 sm:gap-gutter-sm"
          >
            <div className="flex flex-col gap-0.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded bg-surface/96 border border-outline-variant/90 shadow-sm min-w-0">
              <span className="font-mono text-[9px] sm:text-label-mono uppercase tracking-wider text-primary-light leading-tight">
                {role}
              </span>
              <span className="font-headline text-xs sm:text-label-lg text-on-surface leading-tight whitespace-nowrap">
                {fullName}
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2 py-1 sm:px-gutter-md sm:py-gutter-xs rounded bg-surface/96 border border-outline-variant/90 font-mono text-[9px] sm:text-label-mono text-primary-light shadow-sm shrink-0">
              <span
                className="w-1.5 h-1.5 rounded-full bg-primary-light animate-pulse motion-reduce:animate-none"
                aria-hidden="true"
              />
              {statusLabel}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

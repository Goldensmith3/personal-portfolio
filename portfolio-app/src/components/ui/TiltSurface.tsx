"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TiltSurfaceProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltSurface({
  children,
  className,
  maxTilt = 8,
}: TiltSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rotateX = useSpring(rawRx, { stiffness: 220, damping: 22, mass: 0.55 });
  const rotateY = useSpring(rawRy, { stiffness: 220, damping: 22, mass: 0.55 });

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawRx.set(ny * -maxTilt);
    rawRy.set(nx * maxTilt);
  }

  function handlePointerLeave() {
    rawRx.set(0);
    rawRy.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transformPerspective: 950,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={cn(
        "will-change-transform motion-reduce:transform-none",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}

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
  maxTilt = 6,
}: TiltSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rotateX = useSpring(rawRx, { stiffness: 260, damping: 24, mass: 0.6 });
  const rotateY = useSpring(rawRy, { stiffness: 260, damping: 24, mass: 0.6 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    rawRx.set(((e.clientY - rect.top) / rect.height - 0.5) * -maxTilt);
    rawRy.set(((e.clientX - rect.left) / rect.width - 0.5) * maxTilt);
  }

  function handleMouseLeave() {
    rawRx.set(0);
    rawRy.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={cn(
        "will-change-transform motion-reduce:transform-none",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}

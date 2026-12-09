"use client";

import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      id="scroll-progress"
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 h-[3px] z-50 bg-outline-variant/25"
    >
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="h-full w-full bg-gradient-to-r from-primary-light via-primary to-secondary shadow-[0_0_12px_rgba(56,189,248,0.65)]"
      />
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!finePointer || reducedMotion) return;

    const dot = dotRef.current;
    if (!dot) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;
    let isVisible = false;
    let isInteractive = false;

    const tick = () => {
      // Responsive lerp for smooth 60fps follow without lag or long trailing
      currentX += (targetX - currentX) * 0.42;
      currentY += (targetY - currentY) * 0.42;

      const scale = isInteractive ? 1.35 : 1;
      dot.style.transform = `translate3d(${currentX - 3}px, ${currentY - 3}px, 0) scale(${scale})`;

      if (
        Math.abs(targetX - currentX) > 0.1 ||
        Math.abs(targetY - currentY) > 0.1
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        if (isVisible) {
          isVisible = false;
          dot.style.opacity = "0";
        }
        return;
      }

      if (!isVisible) {
        currentX = e.clientX;
        currentY = e.clientY;
        isVisible = true;
        dot.style.opacity = "1";
      }

      targetX = e.clientX;
      targetY = e.clientY;

      const el = e.target instanceof Element ? e.target : null;
      const interactive = Boolean(
        el?.closest("a, button, [role='button'], summary"),
      );
      if (interactive !== isInteractive) {
        isInteractive = interactive;
      }

      scheduleTick();
    };

    const onMouseLeave = () => {
      isVisible = false;
      dot.style.opacity = "0";
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      id="minimal-cyan-cursor"
      aria-hidden="true"
      style={{ opacity: 0 }}
      className="pointer-events-none fixed top-0 left-0 z-[70] hidden md:block w-1.5 h-1.5 rounded-full bg-primary-light shadow-[0_0_8px_rgba(56,189,248,0.6)] transition-opacity duration-150 will-change-transform motion-reduce:hidden"
    />
  );
}

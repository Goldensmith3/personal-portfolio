"use client";

import { useEffect, useState } from "react";

export function CursorSpotlight() {
  const [pos, setPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !fine) return;

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY, visible: true });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      id="cursor-spotlight"
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-10 hidden md:block transition-opacity duration-300 motion-reduce:hidden ${
        pos.visible ? "opacity-100" : "opacity-0"
      }`}
      style={
        pos.visible
          ? {
              background: `radial-gradient(540px circle at ${pos.x}px ${pos.y}px, rgba(56, 189, 248, 0.11), transparent 60%)`,
            }
          : undefined
      }
    />
  );
}

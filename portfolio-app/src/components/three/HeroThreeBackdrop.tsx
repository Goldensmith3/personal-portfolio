"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const HeroAmbientCanvas = dynamic(
  () => import("@/components/three/HeroAmbientCanvas"),
  { ssr: false },
);

function canUseHeavy3D(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (window.innerWidth < 768) return false;

  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") || canvas.getContext("webgl"),
    );
  } catch {
    return false;
  }
}

export function HeroThreeBackdrop() {
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const sync = () => setEnable3D(canUseHeavy3D());
    sync();
    window.addEventListener("resize", sync, { passive: true });
    return () => window.removeEventListener("resize", sync);
  }, []);

  if (!enable3D) {
    return null;
  }

  return <HeroAmbientCanvas />;
}

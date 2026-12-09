"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { canRenderInteractive3D } from "@/lib/webgl";

const HeroAmbientCanvas = dynamic(
  () => import("@/components/three/HeroAmbientCanvas"),
  { ssr: false },
);

export function HeroThreeBackdrop() {
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const sync = () => {
      const cap = canRenderInteractive3D(768);
      const nearHero = window.scrollY <= window.innerHeight * 1.8;
      if (cap && nearHero) {
        setEnable3D(true);
      } else if (!cap) {
        setEnable3D(false);
      }
    };
    sync();
    window.addEventListener("resize", sync, { passive: true });
    window.addEventListener("scroll", sync, { passive: true });
    return () => {
      window.removeEventListener("resize", sync);
      window.removeEventListener("scroll", sync);
    };
  }, []);

  if (!enable3D) {
    return null;
  }

  return <HeroAmbientCanvas />;
}

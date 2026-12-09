"use client";

import type { ReactNode } from "react";

interface HeroScrollStageProps {
  children: ReactNode;
}

export function HeroScrollStage({ children }: HeroScrollStageProps) {
  return (
    <section
      id="hero"
      className="relative z-10 w-full min-h-[calc(100svh-72px)] min-h-[calc(100dvh-72px)] flex flex-col justify-center max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-gutter-xl lg:py-section scroll-mt-24"
    >
      {/* Mobile / Touch Subtle Atmospheric Backdrop Glow */}
      <div
        aria-hidden="true"
        className="md:hidden pointer-events-none absolute -top-10 right-0 w-56 h-56 rounded-full bg-primary/15 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="md:hidden pointer-events-none absolute bottom-10 -left-10 w-48 h-48 rounded-full bg-secondary/15 blur-2xl"
      />

      <div className="w-full">{children}</div>
    </section>
  );
}

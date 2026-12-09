"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

export function CaseStudyStory({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>("[data-story-block]");
      blocks.forEach((block) => {
        if (block.getBoundingClientRect().top < window.innerHeight * 0.96) {
          return;
        }
        gsap.from(block, {
          opacity: 0.92,
          y: -8,
          duration: 0.24,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: block,
            start: "top 97%",
            once: true,
          },
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="grid grid-cols-1 gap-gutter-lg">
      {children}
    </div>
  );
}

"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

interface SectionDividerProps {
  label?: string;
}

export function SectionDivider({ label }: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
      return;
    }

    const ctx = gsap.context(() => {
      const leftLine = el.querySelector("[data-div-left]");
      const rightLine = el.querySelector("[data-div-right]");
      const badge = el.querySelector("[data-div-badge]");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 94%",
          once: true,
        },
      });

      if (leftLine) {
        tl.from(
          leftLine,
          { scaleX: 0, opacity: 0.2, duration: 0.32, ease: "power3.out", transformOrigin: "0% 50%", clearProps: "transform,opacity" },
          0,
        );
      }
      if (rightLine) {
        tl.from(
          rightLine,
          { scaleX: 0, opacity: 0.2, duration: 0.32, ease: "power3.out", transformOrigin: "100% 50%", clearProps: "transform,opacity" },
          0,
        );
      }
      if (badge) {
        tl.from(
          badge,
          { opacity: 0, y: -6, scale: 0.95, duration: 0.26, ease: "power2.out", clearProps: "transform,opacity" },
          0.04,
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin w-full"
      aria-hidden="true"
    >
      <div className="relative flex items-center gap-gutter-md py-2">
        <div
          data-div-left
          className="h-px flex-1 bg-gradient-to-r from-transparent via-primary-light/45 to-outline-variant"
        />
        {label ? (
          <span
            data-div-badge
            className="px-gutter-sm py-0.5 rounded-full bg-surface-container border border-outline-variant font-mono text-[10px] tracking-[0.18em] uppercase text-primary-light/85"
          >
            {label}
          </span>
        ) : null}
        <div
          data-div-right
          className="h-px flex-1 bg-gradient-to-l from-transparent via-secondary/45 to-outline-variant"
        />
      </div>
    </div>
  );
}

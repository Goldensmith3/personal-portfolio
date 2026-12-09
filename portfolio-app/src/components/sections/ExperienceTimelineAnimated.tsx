"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import type { ExperienceItem } from "@/types/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface ExperienceTimelineAnimatedProps {
  experiences: ExperienceItem[];
}

export function ExperienceTimelineAnimated({
  experiences,
}: ExperienceTimelineAnimatedProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-timeline-spine]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 80%",
            end: "bottom 75%",
            scrub: 0.4,
          },
        },
      );

      gsap.from("[data-timeline-card]", {
        opacity: 0,
        y: 20,
        duration: 0.55,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: container,
          start: "top 82%",
          once: true,
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <div
        className="absolute left-0 top-0 bottom-0 w-0.5 bg-outline-variant"
        aria-hidden="true"
      />
      <div
        id="timeline-spine-fill"
        data-timeline-spine
        className="absolute left-0 top-0 bottom-0 w-0.5 origin-top bg-gradient-to-b from-primary-light via-primary to-secondary"
        aria-hidden="true"
      />

      <ul className="pl-gutter-lg flex flex-col gap-gutter-lg">
        {experiences.map((exp) => (
          <li
            key={exp.id}
            data-timeline-card
            className="relative rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md hover:border-primary-light transition-colors duration-state-change ease-state-change"
          >
            <span
              className={cn(
                "absolute -left-[29px] top-gutter-lg w-3 h-3 rounded-full ring-4 ring-background",
                exp.isCurrent
                  ? "bg-primary-light timeline-marker-glow"
                  : "bg-secondary",
              )}
              aria-hidden="true"
            />

            <div className="flex flex-wrap items-start justify-between gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-on-surface">
                  {exp.designation}
                </h3>
                <span className="font-body text-label-lg text-primary-light">
                  {exp.company}
                </span>
              </div>
              <span
                className={cn(
                  "px-gutter-md py-gutter-xs rounded-full border font-mono text-label-mono",
                  exp.isCurrent
                    ? "bg-primary/15 border-primary-light/40 text-primary-light"
                    : "bg-surface border-outline-variant text-on-surface-variant",
                )}
              >
                {exp.period}
              </span>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <p className="font-body text-body-md text-on-surface-variant">
                {exp.summary}
              </p>
              <p className="font-body text-body-sm text-on-surface-muted">
                Technical Contributions: {exp.contributions}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

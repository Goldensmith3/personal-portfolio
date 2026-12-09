"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { TechIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import type { ExperienceItem, TechIconKey } from "@/types/portfolio";

gsap.registerPlugin(ScrollTrigger);

const MILESTONE_TECH_MAP: Record<string, Array<{ label: string; iconKey: TechIconKey }>> = {
  "exp-enterprise-price-engine": [
    { label: "Java", iconKey: "java" },
    { label: "Spring Boot", iconKey: "spring-boot" },
    { label: "SQL Server", iconKey: "sql-server" },
    { label: "Valkey", iconKey: "valkey" },
    { label: "Elasticsearch", iconKey: "elasticsearch" },
  ],
  "exp-kalphoenix": [
    { label: "Next.js", iconKey: "nextjs" },
    { label: "React", iconKey: "react" },
    { label: "TypeScript", iconKey: "typescript" },
    { label: "Tailwind", iconKey: "tailwind" },
  ],
  "exp-feather-softwares": [
    { label: "Core Java", iconKey: "java" },
    { label: "Maven", iconKey: "maven" },
  ],
};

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

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 768px)",
        mobile: "(max-width: 767px)",
      },
      (context) => {
        const isMobile = Boolean(context.conditions?.mobile);

        gsap.fromTo(
          "[data-timeline-spine]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top 80%",
              end: "bottom 70%",
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          },
        );

        const cards = gsap.utils.toArray<HTMLElement>(
          "[data-timeline-card]",
          container,
        );
        cards.forEach((card) => {
          if (card.getBoundingClientRect().top < window.innerHeight * 0.96) return;
          gsap.from(card, {
            opacity: 0,
            y: isMobile ? -12 : -18,
            scale: 0.985,
            duration: isMobile ? 0.28 : 0.36,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: card,
              start: isMobile ? "top 95%" : "top 92%",
              once: true,
            },
          });
        });

        const dots = gsap.utils.toArray<HTMLElement>(
          "[data-timeline-dot]",
          container,
        );
        dots.forEach((dot) => {
          if (dot.getBoundingClientRect().top < window.innerHeight * 0.96) return;
          gsap.fromTo(
            dot,
            { scale: 0.8, opacity: 0.7 },
            {
              scale: 1.12,
              opacity: 1,
              duration: 0.24,
              ease: "power2.out",
              scrollTrigger: {
                trigger: dot,
                start: "top 92%",
                once: true,
              },
            },
          );
        });
      },
    );

    return () => mm.revert();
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
              data-timeline-dot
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

              {MILESTONE_TECH_MAP[exp.id] ? (
                <div className="pt-gutter-xs flex flex-wrap items-center gap-1.5">
                  {MILESTONE_TECH_MAP[exp.id].map((tech) => (
                    <span
                      key={tech.label}
                      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface border border-outline-variant/80 font-mono text-[10px] text-on-surface-variant"
                    >
                      <TechIcon iconKey={tech.iconKey} className="w-3 h-3 shrink-0" />
                      <span>{tech.label}</span>
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

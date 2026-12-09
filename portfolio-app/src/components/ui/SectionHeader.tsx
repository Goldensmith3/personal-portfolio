"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface SectionHeaderProps {
  eyebrow: string;
  headline: string;
  description?: string;
  className?: string;
  as?: "h1" | "h2";
}

export function SectionHeader({
  eyebrow,
  headline,
  description,
  className,
  as = "h1",
}: SectionHeaderProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const HeadingTag = as;

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 768px)",
        mobile: "(max-width: 767px)",
      },
      (context) => {
        const isMobile = Boolean(context.conditions?.mobile);
        const line = el.querySelector("[data-eyebrow-line]");
        const eyebrowText = el.querySelector("[data-eyebrow-text]");
        const titleEl = el.querySelector("[data-header-title]");
        const descEl = el.querySelector("[data-header-desc]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: isMobile ? "top 95%" : "top 92%",
            once: true,
          },
        });

        if (line) {
          tl.from(
            line,
            {
              scaleX: 0,
              duration: 0.28,
              ease: "power3.out",
              transformOrigin: "left center",
              clearProps: "transform",
            },
            0,
          );
        }

        if (eyebrowText) {
          tl.from(
            eyebrowText,
            {
              opacity: 0,
              y: -8,
              duration: 0.26,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.02,
          );
        }

        if (titleEl) {
          tl.from(
            titleEl,
            {
              opacity: 0,
              y: isMobile ? -10 : -16,
              scale: 0.99,
              duration: 0.34,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.04,
          );
        }

        if (descEl) {
          tl.from(
            descEl,
            {
              opacity: 0,
              y: isMobile ? -8 : -12,
              duration: 0.3,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.08,
          );
        }
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      className={cn("flex flex-col gap-gutter-sm mb-gutter-xl max-w-3xl", className)}
    >
      <div className="flex items-center gap-gutter-sm">
        <span
          data-eyebrow-line
          className="h-px w-8 bg-gradient-to-r from-primary-light to-secondary"
          aria-hidden="true"
        />
        <span
          data-eyebrow-text
          className="font-mono text-label-mono uppercase text-primary-light"
        >
          {eyebrow}
        </span>
      </div>

      <HeadingTag
        data-header-title
        className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance"
      >
        {headline}
      </HeadingTag>

      {description ? (
        <p
          data-header-desc
          className="font-body text-body-md text-on-surface-variant max-w-2xl"
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export type ScrollRevealVariant =
  | "drop"
  | "up"
  | "left"
  | "right"
  | "scale"
  | "blur";

interface ScrollRevealProps {
  children: ReactNode;
  variant?: ScrollRevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  bidirectional?: boolean;
  start?: string;
}

export function ScrollReveal({
  children,
  variant = "drop",
  delay = 0,
  duration = 0.36,
  className,
  bidirectional = false,
  start = "top 93%",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    // If element is already inside or above the viewport on mount (e.g. after Back navigation / hash jump), keep it immediately visible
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
        const dist = isMobile ? 14 : 22;

        const fromVars: gsap.TweenVars = {
          opacity: 0.25,
          duration: isMobile ? Math.min(duration, 0.24) : Math.min(duration, 0.32),
          delay: isMobile ? 0 : Math.min(delay, 0.06),
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: isMobile ? "top 95%" : start,
            once: !bidirectional,
            toggleActions: bidirectional
              ? "play none none reverse"
              : "play none none none",
          },
        };

        switch (variant) {
          case "drop":
          case "blur":
            fromVars.y = -dist;
            break;
          case "left":
            fromVars.x = -dist;
            fromVars.y = -10;
            break;
          case "right":
            fromVars.x = dist;
            fromVars.y = -10;
            break;
          case "scale":
            fromVars.y = -12;
            break;
          case "up":
          default:
            fromVars.y = dist;
            break;
        }

        gsap.from(el, fromVars);
      },
    );

    return () => mm.revert();
  }, [variant, delay, duration, bidirectional, start]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}

interface ScrollStaggerProps {
  children: ReactNode;
  className?: string;
  variant?: "drop" | "up" | "left" | "right" | "scale";
  stagger?: number;
  duration?: number;
  selector?: string;
  bidirectional?: boolean;
  start?: string;
  desktopOnlyAnimation?: boolean;
}

export function ScrollStagger({
  children,
  className,
  variant = "drop",
  stagger = 0.04,
  duration = 0.34,
  selector = "[data-stagger]",
  bidirectional = false,
  start = "top 93%",
  desktopOnlyAnimation = false,
}: ScrollStaggerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    if (container.getBoundingClientRect().top < window.innerHeight * 0.96) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add(
      desktopOnlyAnimation
        ? { desktop: "(min-width: 768px)" }
        : {
            desktop: "(min-width: 768px)",
            mobile: "(max-width: 767px)",
          },
      (context) => {
        const isMobile = Boolean(context.conditions?.mobile);
        const items = gsap.utils.toArray<HTMLElement>(selector, container);
        if (items.length === 0) return;

        const dist = isMobile ? 12 : 16;
        const fromVars: gsap.TweenVars = {
          opacity: 0.25,
          duration: isMobile ? Math.min(duration, 0.22) : Math.min(duration, 0.3),
          stagger: isMobile ? Math.min(stagger, 0.02) : Math.min(stagger, 0.04),
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: container,
            start: isMobile ? "top 95%" : start,
            once: !bidirectional,
            toggleActions: bidirectional
              ? "play none none reverse"
              : "play none none none",
          },
        };

        switch (variant) {
          case "drop":
            fromVars.y = -dist;
            break;
          case "left":
            fromVars.x = -dist;
            fromVars.y = -8;
            break;
          case "right":
            fromVars.x = dist;
            fromVars.y = -8;
            break;
          case "scale":
            fromVars.y = -10;
            break;
          case "up":
          default:
            fromVars.y = dist;
            break;
        }

        gsap.from(items, fromVars);
      },
    );

    return () => mm.revert();
  }, [variant, stagger, duration, selector, bidirectional, start, desktopOnlyAnimation]);

  return (
    <div ref={containerRef} className={cn(className)}>
      {children}
    </div>
  );
}

interface ScrollMediaRevealProps {
  children: ReactNode;
  className?: string;
  parallax?: boolean;
}

export function ScrollMediaReveal({
  children,
  className,
  parallax = true,
}: ScrollMediaRevealProps) {
  const outerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const alreadyVisible =
      outer.getBoundingClientRect().top < window.innerHeight * 0.96;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 768px)",
        mobile: "(max-width: 767px)",
      },
      (context) => {
        const isMobile = Boolean(context.conditions?.mobile);
        const inner = outer.querySelector<HTMLElement>("[data-media-inner]");

        if (!alreadyVisible) {
          gsap.fromTo(
            outer,
            {
              opacity: 0.92,
              y: isMobile ? -6 : -10,
              scale: 0.988,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: isMobile ? 0.24 : 0.3,
              ease: "power3.out",
              clearProps: "opacity,transform",
              scrollTrigger: {
                trigger: outer,
                start: isMobile ? "top 98%" : "top 96%",
                once: true,
              },
            },
          );
        }

        if (inner && parallax && !isMobile) {
          gsap.fromTo(
            inner,
            { yPercent: -2.5 },
            {
              yPercent: 2.5,
              ease: "none",
              scrollTrigger: {
                trigger: outer,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.35,
              },
            },
          );
        }
      },
    );

    return () => mm.revert();
  }, [parallax]);

  return (
    <div ref={outerRef} className={cn("overflow-hidden", className)}>
      {children}
    </div>
  );
}

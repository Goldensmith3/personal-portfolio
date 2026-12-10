"use client";

import gsap from "gsap";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ErrorVisualVariant } from "@/components/three/ErrorScene3D";
import { UiIcon, type UiIconName } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

const ErrorScene3D = dynamic(
  () => import("@/components/three/ErrorScene3D"),
  { ssr: false },
);

export interface ErrorActionItem {
  label: string;
  href?: string;
  onClick?: () => void;
  variant: "primary" | "secondary" | "ghost";
  icon?: UiIconName;
  disabled?: boolean;
  externalHardLink?: boolean;
}

export interface ErrorMetadataChip {
  label: string;
  value: string;
}

interface ErrorExperienceStageProps {
  variant: ErrorVisualVariant;
  statusCodeLabel: string;
  heading: string;
  subtitle: string;
  description: string;
  eyebrow: string;
  visualCaption: string;
  actions: ErrorActionItem[];
  metadata?: ErrorMetadataChip[];
  statusFeedback?: string | null;
  disableWebGL?: boolean;
  footerExtra?: ReactNode;
}

function ErrorFallbackSvg({ variant }: { variant: ErrorVisualVariant }) {
  switch (variant) {
    case "404":
      return (
        <svg viewBox="0 0 400 280" className="w-full h-full" fill="none" aria-hidden="true">
          <circle cx="200" cy="140" r="96" stroke="#1E293B" strokeWidth="1.5" strokeDasharray="10 8" />
          <circle cx="200" cy="140" r="64" stroke="#2563EB" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="14 10" />
          <path d="M84 96 L152 124 M254 156 L322 186" stroke="#38BDF8" strokeOpacity="0.65" strokeWidth="1.6" strokeDasharray="4 4" />
          <rect x="54" y="76" width="38" height="38" rx="6" fill="#0F183D" stroke="#38BDF8" strokeWidth="1.5" />
          <polygon points="200,98 238,140 200,182 162,140" fill="#162254" stroke="#2563EB" strokeWidth="1.8" />
          <rect x="312" y="168" width="36" height="36" rx="6" fill="#0F183D" stroke="#7C3AED" strokeWidth="1.5" />
        </svg>
      );
    case "500":
      return (
        <svg viewBox="0 0 400 280" className="w-full h-full" fill="none" aria-hidden="true">
          <circle cx="200" cy="140" r="88" stroke="#7C3AED" strokeOpacity="0.45" strokeWidth="1.5" />
          <polygon points="200,76 254,116 234,182 166,182 146,116" fill="#162254" stroke="#7C3AED" strokeWidth="1.8" />
          <path d="M188 108 L208 134 L194 144 L212 172" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="94,174 114,198 84,202" fill="#0F183D" stroke="#38BDF8" strokeWidth="1.4" />
          <polygon points="304,84 326,104 294,112" fill="#0F183D" stroke="#F59E0B" strokeWidth="1.4" />
        </svg>
      );
    case "503":
      return (
        <svg viewBox="0 0 400 280" className="w-full h-full" fill="none" aria-hidden="true">
          <path d="M132 140 L168 140 M232 140 L268 140" stroke="#F59E0B" strokeOpacity="0.65" strokeWidth="2" strokeDasharray="4 4" />
          <rect x="74" y="88" width="54" height="104" rx="8" fill="#0F183D" stroke="#2563EB" strokeWidth="1.5" />
          <rect x="172" y="76" width="56" height="118" rx="8" fill="#162254" stroke="#F59E0B" strokeWidth="1.8" />
          <rect x="272" y="88" width="54" height="104" rx="8" fill="#0F183D" stroke="#38BDF8" strokeWidth="1.5" />
          <rect x="86" y="106" width="30" height="6" rx="2" fill="#38BDF8" />
          <rect x="184" y="96" width="32" height="6" rx="2" fill="#F59E0B" />
          <rect x="284" y="106" width="30" height="6" rx="2" fill="#38BDF8" />
        </svg>
      );
    case "maintenance":
      return (
        <svg viewBox="0 0 400 280" className="w-full h-full" fill="none" aria-hidden="true">
          <g className="orbit-spin" style={{ transformOrigin: "178px 134px" }}>
            <circle cx="178" cy="134" r="54" stroke="#2563EB" strokeWidth="10" strokeDasharray="16 12" />
            <circle cx="178" cy="134" r="34" fill="#080E26" stroke="#38BDF8" strokeWidth="2" />
          </g>
          <g className="orbit-spin-rev" style={{ transformOrigin: "262px 176px" }}>
            <circle cx="262" cy="176" r="32" stroke="#7C3AED" strokeWidth="8" strokeDasharray="12 9" />
            <circle cx="262" cy="176" r="18" fill="#0F183D" stroke="#38BDF8" strokeWidth="1.5" />
          </g>
        </svg>
      );
    case "offline":
      return (
        <svg viewBox="0 0 400 280" className="w-full h-full" fill="none" aria-hidden="true">
          <circle cx="104" cy="140" r="28" fill="#162254" stroke="#38BDF8" strokeWidth="1.8" />
          <circle cx="296" cy="140" r="28" fill="#162254" stroke="#7C3AED" strokeWidth="1.8" />
          <path d="M138 140 L176 140 M224 140 L262 140" stroke="#38BDF8" strokeOpacity="0.65" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx="200" cy="140" r="18" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M192 132 L208 148 M208 132 L192 148" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

export function ErrorExperienceStage({
  variant,
  statusCodeLabel,
  heading,
  subtitle,
  description,
  eyebrow,
  visualCaption,
  actions,
  metadata,
  statusFeedback,
  disableWebGL = false,
  footerExtra,
}: ErrorExperienceStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [useWebGL, setUseWebGL] = useState(false);

  useEffect(() => {
    if (disableWebGL) return;
    const check = () => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        window.innerWidth < 640
      ) {
        setUseWebGL(false);
        return;
      }
      try {
        const canvas = document.createElement("canvas");
        setUseWebGL(
          Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl")),
        );
      } catch {
        setUseWebGL(false);
      }
    };
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, [disableWebGL]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-err-stagger]", {
        opacity: 0,
        y: 14,
        duration: 0.34,
        stagger: 0.05,
        ease: "power3.out",
        clearProps: "opacity,transform",
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const badgeTone =
    variant === "500" || variant === "503" || variant === "offline"
      ? "border-warning/45 text-warning"
      : "border-primary-light/45 text-primary-light";

  return (
    <section
      ref={stageRef}
      className="relative z-10 max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-12 md:py-20 min-h-[calc(100svh-84px)] flex items-center"
    >
      <div className="w-full rounded-xl animated-gradient-border overflow-hidden">
        <div className="rounded-xl bg-surface-container p-gutter-lg md:p-gutter-xl lg:p-12 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gradient-to-br from-[#2563EB]/20 via-[#38BDF8]/12 to-[#7C3AED]/18 blur-2xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div data-err-stagger className="flex flex-wrap items-center gap-gutter-sm">
                <span
                  className={cn(
                    "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border font-mono text-label-mono uppercase",
                    badgeTone,
                  )}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />
                  <span>{eyebrow}</span>
                </span>
              </div>

              <div data-err-stagger className="flex flex-col gap-gutter-xs">
                <div className="font-headline text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight gradient-kinetic select-none">
                  {statusCodeLabel}
                </div>
                <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
                  {heading}
                </h1>
              </div>

              <p
                data-err-stagger
                className="font-title text-title-lg text-primary-light max-w-xl"
              >
                {subtitle}
              </p>

              <p
                data-err-stagger
                className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty"
              >
                {description}
              </p>

              {metadata && metadata.length > 0 ? (
                <div
                  data-err-stagger
                  className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-1"
                >
                  {metadata.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-lg bg-surface border border-outline-variant p-gutter-md flex flex-col gap-1"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-wider text-primary-light">
                        {item.label}
                      </span>
                      <span className="font-body text-body-sm text-on-surface">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              ) : null}

              {statusFeedback ? (
                <p
                  role="status"
                  className="font-mono text-xs text-primary-light bg-surface border border-primary-light/35 rounded px-3 py-2"
                >
                  {statusFeedback}
                </p>
              ) : null}

              <div
                data-err-stagger
                className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm"
              >
                {actions.map((action) => {
                  const baseClass = cn(
                    "inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded font-body text-label-lg transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light disabled:opacity-60",
                    action.variant === "primary"
                      ? "bg-gradient-to-r from-[#2563EB] to-[#7C3AED] border border-[#38BDF8]/40 text-on-primary electric-glow hover:-translate-y-0.5 hover:border-[#38BDF8]/85"
                      : action.variant === "secondary"
                        ? "bg-surface border border-outline-variant text-on-surface hover:border-primary-light hover:text-primary-light hover:-translate-y-0.5"
                        : "bg-surface-container border border-outline-variant/80 text-on-surface-variant hover:text-on-surface hover:border-primary-light/60",
                  );

                  if (action.href && action.externalHardLink) {
                    return (
                      <a key={action.label} href={action.href} className={baseClass}>
                        {action.icon ? <UiIcon name={action.icon} className="w-4 h-4" /> : null}
                        <span>{action.label}</span>
                      </a>
                    );
                  }

                  if (action.href) {
                    return (
                      <Link key={action.label} href={action.href} className={baseClass}>
                        {action.icon ? <UiIcon name={action.icon} className="w-4 h-4" /> : null}
                        <span>{action.label}</span>
                      </Link>
                    );
                  }

                  return (
                    <button
                      key={action.label}
                      type="button"
                      disabled={action.disabled}
                      onClick={action.onClick}
                      className={baseClass}
                    >
                      {action.icon ? <UiIcon name={action.icon} className="w-4 h-4" /> : null}
                      <span>{action.label}</span>
                    </button>
                  );
                })}
              </div>

              {footerExtra}
            </div>

            {/* Right 3D / SVG Visual Column */}
            <div data-err-stagger className="lg:col-span-5">
              <div className="relative rounded-lg bg-[#040714] border border-outline-variant overflow-hidden aspect-[4/3] flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(37,99,235,0.2),transparent_68%)]"
                />

                {useWebGL ? (
                  <div className="w-full h-full">
                    <ErrorScene3D variant={variant} />
                  </div>
                ) : (
                  <ErrorFallbackSvg variant={variant} />
                )}

                <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded bg-surface/85 border border-outline-variant font-mono text-[10px] uppercase tracking-wider text-primary-light">
                    {visualCaption}
                  </span>
                  <span className="px-2 py-1 rounded bg-surface/85 border border-outline-variant font-mono text-[10px] uppercase text-on-surface-muted">
                    GS PORTFOLIO
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

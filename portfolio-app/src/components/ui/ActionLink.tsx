"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useSmoothScroll } from "@/components/motion/SmoothScrollContext";
import { cn } from "@/lib/utils";

interface ActionLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "cardPrimary" | "cardSecondary";
  external?: boolean;
  className?: string;
}

const variantClasses: Record<NonNullable<ActionLinkProps["variant"]>, string> = {
  primary:
    "group relative overflow-hidden inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md rounded bg-gradient-to-r from-[#2563EB] to-[#7C3AED] border border-[#38BDF8]/35 text-on-primary font-body text-label-lg electric-glow transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#38BDF8]/85 hover:shadow-[0_12px_28px_-8px_rgba(56,189,248,0.52)] focus-visible:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light active:translate-y-0 active:scale-[0.98]",
  secondary:
    "group relative overflow-hidden inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md rounded bg-surface border border-outline-variant text-on-surface font-body text-label-lg transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-surface-elevated hover:border-primary-light hover:text-primary-light hover:shadow-[0_10px_24px_-10px_rgba(56,189,248,0.38)] focus-visible:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light active:translate-y-0 active:scale-[0.98]",
  cardPrimary:
    "group relative overflow-hidden inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-primary border border-primary-light/25 text-on-primary font-body text-label-lg transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-secondary hover:border-primary-light/70 hover:shadow-[0_10px_24px_-8px_rgba(56,189,248,0.42)] focus-visible:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light active:translate-y-0 active:scale-[0.98]",
  cardSecondary:
    "group relative overflow-hidden inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded bg-surface border border-outline-variant font-body text-label-lg text-on-surface transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-surface-elevated hover:border-primary-light hover:text-primary-light focus-visible:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light active:translate-y-0 active:scale-[0.98]",
};

export function ActionLink({
  href,
  children,
  variant = "primary",
  external = false,
  className,
}: ActionLinkProps) {
  const { scrollTo } = useSmoothScroll();
  const classes = cn(variantClasses[variant], className);

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-[-20deg] -translate-x-full transition-transform duration-500 ease-out group-hover:translate-x-[420%] motion-reduce:hidden"
      />
      <span className="relative z-10 inline-flex items-center gap-gutter-sm">
        {children}
      </span>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {innerContent}
      </a>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a
        href={href}
        onClick={(e) => {
          e.preventDefault();
          scrollTo(href, { offset: -72 });
        }}
        className={classes}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {innerContent}
    </Link>
  );
}

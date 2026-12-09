import Link from "next/link";
import type { ReactNode } from "react";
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
    "inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md rounded bg-gradient-to-r from-primary to-secondary text-on-primary font-body text-label-lg electric-glow hover:opacity-95 transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
  secondary:
    "inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md rounded bg-surface border border-outline-variant text-on-surface font-body text-label-lg hover:border-primary-light transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
  cardPrimary:
    "inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-primary text-on-primary font-body text-label-lg hover:bg-secondary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
  cardSecondary:
    "inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded bg-surface border border-outline-variant font-body text-label-lg text-on-surface hover:border-primary-light transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
};

export function ActionLink({
  href,
  children,
  variant = "primary",
  external = false,
  className,
}: ActionLinkProps) {
  const classes = cn(variantClasses[variant], className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

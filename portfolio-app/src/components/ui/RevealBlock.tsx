"use client";

import type { ReactNode } from "react";
import {
  ScrollReveal,
  type ScrollRevealVariant,
} from "@/components/motion/ScrollChoreography";

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: ScrollRevealVariant;
  bidirectional?: boolean;
}

export function RevealBlock({
  children,
  className,
  delay = 0,
  variant = "drop",
  bidirectional = false,
}: RevealBlockProps) {
  return (
    <ScrollReveal
      variant={variant}
      delay={delay}
      bidirectional={bidirectional}
      className={className}
    >
      {children}
    </ScrollReveal>
  );
}

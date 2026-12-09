"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { HeadlineWord } from "@/types/portfolio";

interface KineticHeadlineProps {
  words: HeadlineWord[];
  className?: string;
}

export function KineticHeadline({ words, className }: KineticHeadlineProps) {
  return (
    <h1 className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word.text}-${idx}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.48,
            delay: idx * 0.055,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={cn(
            "inline-block mr-[0.26em] last:mr-0",
            word.accent && "gradient-kinetic",
          )}
        >
          {word.text}
        </motion.span>
      ))}
    </h1>
  );
}

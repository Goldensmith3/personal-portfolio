"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const VERIFIED_FOCUS_TOPICS = [
  "Java & Spring Boot Backend Services",
  "Distributed Caching & Search Systems",
  "Scalable Enterprise Architecture",
  "Modern TypeScript & Next.js Interfaces",
];

export function HeroRoleTicker() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % VERIFIED_FOCUS_TOPICS.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex items-center gap-gutter-sm text-body-sm font-mono text-primary-light min-h-[24px]">
      <span
        className="inline-block w-1.5 h-1.5 rounded-full bg-primary-light shrink-0"
        aria-hidden="true"
      />
      <span className="text-on-surface-muted uppercase text-[11px] tracking-wider shrink-0">
        Focus //
      </span>
      <div className="relative overflow-hidden min-h-[20px] flex-1">
        <AnimatePresence mode="wait">
          <motion.span
            key={VERIFIED_FOCUS_TOPICS[index]}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="block text-[11px] min-[360px]:text-xs sm:truncate text-primary-light leading-5"
          >
            {VERIFIED_FOCUS_TOPICS[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

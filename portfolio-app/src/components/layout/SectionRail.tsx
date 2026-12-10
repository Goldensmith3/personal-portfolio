"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  HOME_SECTIONS,
  useSmoothScroll,
  type SectionId,
} from "@/components/motion/SmoothScrollContext";
import { UiIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

export function SectionRail() {
  const pathname = usePathname();
  const { activeSection, scrollTo } = useSmoothScroll();
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const scrolledPastRef = useRef(false);
  const [mobilePickerOpen, setMobilePickerOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const syncThreshold = () => {
      rafId = 0;
      const past = window.scrollY > 220;
      if (past !== scrolledPastRef.current) {
        scrolledPastRef.current = past;
        setScrolledPastHero(past);
      }
    };
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncThreshold);
      }
    };
    syncThreshold();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (pathname !== "/") return null;

  const currentIndex = Math.max(
    0,
    HOME_SECTIONS.findIndex((s) => s.id === activeSection),
  );
  const currentMeta = HOME_SECTIONS[currentIndex] ?? HOME_SECTIONS[0];

  const handleJump = (id: SectionId) => {
    setMobilePickerOpen(false);
    scrollTo(id === "hero" ? 0 : `#${id}`, { offset: -72 });
  };

  return (
    <>
      {/* Desktop Right-Edge Chapter Rail */}
      <aside
        aria-label="Section progress navigation"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
      >
        <div className="rounded-full bg-surface/80 border border-outline-variant/80 backdrop-blur-md px-2 py-3 flex flex-col items-center gap-2.5 shadow-lg">
          {HOME_SECTIONS.map((section) => {
            const active = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => handleJump(section.id)}
                aria-label={`Jump to ${section.label}`}
                aria-current={active ? "location" : undefined}
                className="group relative flex items-center justify-center w-5 h-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light rounded-full"
              >
                <span
                  className={cn(
                    "pointer-events-none absolute right-8 px-2.5 py-1 rounded bg-surface-container border border-outline-variant font-mono text-[10px] uppercase tracking-widest whitespace-nowrap opacity-0 translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0",
                    active ? "text-primary-light border-primary-light/50" : "text-on-surface-variant",
                  )}
                >
                  {section.index} · {section.label}
                </span>

                <span
                  className={cn(
                    "block rounded-full transition-all duration-200",
                    active
                      ? "w-2.5 h-2.5 bg-primary-light shadow-[0_0_10px_rgba(56,189,248,0.85)]"
                      : "w-1.5 h-1.5 bg-outline hover:bg-primary-light/70",
                  )}
                />
              </button>
            );
          })}
        </div>
      </aside>

      {/* Mobile Floating Chapter Pill + Back to Top (always mounted; toggled with GPU opacity/transform) */}
      <div
        aria-hidden={!scrolledPastHero}
        className={cn(
          "md:hidden fixed bottom-[max(16px,env(safe-area-inset-bottom))] inset-x-4 z-30 flex flex-col items-center gap-2 pointer-events-none transition-[opacity,transform] duration-200 ease-out",
          scrolledPastHero ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
        )}
      >
        <AnimatePresence>
          {scrolledPastHero && mobilePickerOpen ? (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-auto w-full max-w-xs rounded-xl bg-surface/96 border border-outline-variant backdrop-blur-sm p-2 shadow-xl grid grid-cols-2 gap-1.5"
            >
              {HOME_SECTIONS.map((section) => {
                const active = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => handleJump(section.id)}
                    className={cn(
                      "px-3 py-2 rounded-lg text-left font-mono text-[11px] uppercase tracking-wider flex items-center gap-2 transition-colors",
                      active
                        ? "bg-primary/20 text-primary-light border border-primary-light/40"
                        : "bg-surface-container/70 text-on-surface-variant border border-transparent",
                    )}
                  >
                    <span className="text-primary-light/80">{section.index}</span>
                    <span className="truncate">{section.label}</span>
                  </button>
                );
              })}
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full bg-surface/95 border border-outline-variant/90 backdrop-blur-sm px-2 py-1.5 shadow-[0_8px_24px_-8px_rgba(20,17,38,0.22)]",
            scrolledPastHero ? "pointer-events-auto" : "pointer-events-none",
          )}
        >
          <button
            type="button"
            tabIndex={scrolledPastHero ? 0 : -1}
            onClick={() => setMobilePickerOpen((prev) => !prev)}
            aria-expanded={mobilePickerOpen}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container text-on-surface font-mono text-[11px] uppercase tracking-wider"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary-light" />
            <span>
              {currentMeta.index}/0{HOME_SECTIONS.length} · {currentMeta.label}
            </span>
          </button>

          <button
            type="button"
            tabIndex={scrolledPastHero ? 0 : -1}
            onClick={() => scrollTo(0)}
            aria-label="Scroll back to top"
            className="w-8 h-8 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-primary-light active:scale-95 transition-transform"
          >
            <UiIcon name="arrow_upward" className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
}

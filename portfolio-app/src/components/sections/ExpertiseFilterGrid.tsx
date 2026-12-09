"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  ScrollReveal,
  ScrollStagger,
} from "@/components/motion/ScrollChoreography";
import { TechIcon, UiIcon } from "@/components/ui/Icons";
import { TiltSurface } from "@/components/ui/TiltSurface";
import { cn } from "@/lib/utils";
import type {
  TechCategory,
  TechCategoryId,
} from "@/types/portfolio";

gsap.registerPlugin(ScrollTrigger);

type FilterValue = "all" | TechCategoryId;

interface ExpertiseFilterGridProps {
  categories: TechCategory[];
  selectedTechId: string;
  onSelectTech: (techId: string) => void;
}

export function ExpertiseFilterGrid({
  categories,
  selectedTechId,
  onSelectTech,
}: ExpertiseFilterGridProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const gridRef = useRef<HTMLDivElement>(null);

  const visibleCategories =
    activeFilter === "all"
      ? categories
      : categories.filter((category) => category.id === activeFilter);

  const visibleTechCount = visibleCategories.reduce(
    (sum, category) => sum + category.items.length,
    0,
  );

  const statusText = `${visibleCategories.length} ${
    visibleCategories.length === 1 ? "CATEGORY" : "CATEGORIES"
  } · ${visibleTechCount} TECHNOLOGIES`;

  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);
    return () => window.clearTimeout(id);
  }, [activeFilter]);

  return (
    <>
      {/* Interactive Category Filters */}
      <ScrollReveal variant="drop">
        <div className="mb-gutter-lg flex flex-col gap-gutter-md rounded-lg bg-surface-container/80 border border-outline-variant p-gutter-md md:p-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <div
              className="flex items-center gap-gutter-xs overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap"
              role="group"
              aria-label="Filter technologies by category"
            >
              <button
                type="button"
                aria-pressed={activeFilter === "all"}
                onClick={() => setActiveFilter("all")}
                className={cn(
                  "relative shrink-0 px-gutter-md py-gutter-xs rounded-sm font-body text-label-lg border transition-colors duration-state-change ease-state-change active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
                  activeFilter === "all"
                    ? "text-on-primary border-primary-light/60"
                    : "bg-surface border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-primary-light/50",
                )}
              >
                {activeFilter === "all" ? (
                  <motion.span
                    layoutId="expertise-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-sm bg-primary -z-10"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10">All Stacks</span>
              </button>

              {categories.map((category) => {
                const active = activeFilter === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveFilter(category.id)}
                    className={cn(
                      "relative shrink-0 px-gutter-md py-gutter-xs rounded-sm font-body text-label-lg border transition-colors duration-state-change ease-state-change active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
                      active
                        ? "text-on-primary border-primary-light/60"
                        : "bg-surface border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-primary-light/50",
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="expertise-filter-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-sm bg-primary -z-10"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="relative z-10">{category.filterLabel}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-gutter-sm border-t border-outline-variant/60 flex flex-wrap items-center justify-between gap-gutter-sm">
              <span className="font-body text-body-sm text-on-surface-muted">
                Hover or click any technology to inspect it in Live Tech
                Preview, then use Open Project to view its case study.
              </span>
              <span className="font-mono text-label-mono uppercase text-primary-light shrink-0">
                {statusText}
              </span>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Categorized Technology Cards */}
      <motion.div
        ref={gridRef}
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch perspective-[1100px]"
      >
        <AnimatePresence mode="popLayout">
          {visibleCategories.map((category, catIdx) => {
            const isVerticalList =
              category.id === "database" || category.id === "caching-search";

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{
                  duration: 0.2,
                  delay: Math.min(catIdx * 0.025, 0.1),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(activeFilter !== "all" && "md:col-span-2")}
              >
                <ScrollReveal
                  variant="drop"
                  delay={catIdx * 0.02}
                  className="h-full"
                >
                  <TiltSurface
                    maxTilt={5}
                    className="h-full rounded-lg animated-gradient-border"
                  >
                    <article className="h-full rounded-lg bg-surface-container p-gutter-lg flex flex-col gap-gutter-lg">
                      <header className="flex items-start justify-between gap-gutter-md">
                        <div className="flex flex-col gap-gutter-xs">
                          <span className="font-mono text-label-mono uppercase text-primary-light">
                            {category.indexLabel}
                          </span>
                          <h2 className="font-title text-title-lg text-on-surface">
                            {category.title}
                          </h2>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            {category.description}
                          </p>
                        </div>
                        <span className="px-gutter-sm py-gutter-xs rounded-sm bg-surface border border-outline-variant font-mono text-label-mono text-on-surface-muted shrink-0">
                          {category.items.length} TECH
                        </span>
                      </header>

                      <ScrollStagger
                        variant="drop"
                        stagger={0.03}
                        className={
                          isVerticalList
                            ? "flex flex-col gap-gutter-sm"
                            : "grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm"
                        }
                      >
                        {category.items.map((tech) => {
                          const isSelected = selectedTechId === tech.id;
                          const hasProject = Boolean(
                            tech.projectSlug && tech.projectLabel,
                          );
                          return (
                            <button
                              key={tech.id}
                              type="button"
                              data-stagger
                              onMouseEnter={() => onSelectTech(tech.id)}
                              onFocus={() => onSelectTech(tech.id)}
                              onClick={() => onSelectTech(tech.id)}
                              aria-pressed={isSelected}
                              className={cn(
                                "group/tech rounded p-gutter-sm flex flex-col gap-gutter-xs border text-left transition-all duration-state-change ease-state-change hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light active:scale-[0.99]",
                                isSelected
                                  ? "bg-surface-elevated border-primary-light shadow-[0_0_20px_-10px_rgba(56,189,248,0.65)]"
                                  : tech.isCore
                                    ? "bg-primary/10 border-primary-light/45 hover:border-primary-light"
                                    : "bg-surface border-outline-variant hover:border-primary-light/60",
                                tech.fullSpan && "sm:col-span-2",
                              )}
                            >
                              <div className="flex items-center justify-between gap-gutter-xs w-full">
                                <div className="flex items-center gap-gutter-xs min-w-0">
                                  <span className="transition-transform duration-200 group-hover/tech:scale-110">
                                    <TechIcon iconKey={tech.iconKey} />
                                  </span>
                                  <span className="font-headline text-label-lg text-on-surface truncate">
                                    {tech.name}
                                  </span>
                                </div>

                                {tech.isCore ? (
                                  <span className="px-1.5 py-0.5 rounded-sm bg-primary/20 border border-primary-light/60 font-mono text-[10px] tracking-wider uppercase text-primary-light shrink-0">
                                    CORE
                                  </span>
                                ) : null}
                              </div>

                              <p className="font-body text-body-sm text-on-surface-variant">
                                {tech.description}
                              </p>

                              {hasProject ? (
                                <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-primary-light/90 pt-0.5">
                                  <span>{tech.projectLabel}</span>
                                  <UiIcon name="arrow_forward" className="w-3 h-3" />
                                </span>
                              ) : (
                                <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-muted pt-0.5">
                                  Verified Engineering Tool
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </ScrollStagger>
                    </article>
                  </TiltSurface>
                </ScrollReveal>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

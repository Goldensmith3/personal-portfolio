"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { TechIcon } from "@/components/ui/Icons";
import { TiltSurface } from "@/components/ui/TiltSurface";
import { cn } from "@/lib/utils";
import type {
  ProficiencyTier,
  TechCategory,
  TechCategoryId,
} from "@/types/portfolio";

type FilterValue = "all" | TechCategoryId;

const proficiencyBadgeStyles: Record<ProficiencyTier, string> = {
  "[Advanced]": "bg-primary/15 border-primary-light/40 text-primary-light",
  "[Proficient]": "bg-secondary/15 border-secondary/50 text-on-surface",
  "[Intermediate]": "bg-surface-container border-outline-variant text-on-surface-variant",
  "[Familiar]": "bg-surface border-outline-variant/70 text-on-surface-muted",
};

interface ExpertiseFilterGridProps {
  categories: TechCategory[];
}

export function ExpertiseFilterGrid({ categories }: ExpertiseFilterGridProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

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

  return (
    <>
      {/* Interactive Category Filters & Proficiency Legend */}
      <div className="mb-gutter-lg flex flex-col gap-gutter-md rounded-lg bg-surface-container/80 border border-outline-variant p-gutter-md md:p-gutter-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
          <div
            className="flex flex-wrap items-center gap-gutter-xs"
            role="group"
            aria-label="Filter technologies by category"
          >
            <button
              type="button"
              aria-pressed={activeFilter === "all"}
              onClick={() => setActiveFilter("all")}
              className={cn(
                "px-gutter-md py-gutter-xs rounded-sm font-body text-label-lg border transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
                activeFilter === "all"
                  ? "bg-primary text-on-primary border-primary-light/60"
                  : "bg-surface border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-primary-light/50",
              )}
            >
              All Stacks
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
                    "px-gutter-md py-gutter-xs rounded-sm font-body text-label-lg border transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
                    active
                      ? "bg-primary text-on-primary border-primary-light/60"
                      : "bg-surface border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-primary-light/50",
                  )}
                >
                  {category.filterLabel}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-label-mono uppercase text-primary-light shrink-0">
            {statusText}
          </span>
        </div>

        <div className="pt-gutter-sm border-t border-outline-variant/60 flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs font-mono text-label-mono uppercase text-primary-light">
              <span className="w-2 h-2 rounded-full bg-primary-light" aria-hidden="true" />
              CORE FOCUS
            </span>
            <span className="font-body text-body-sm text-on-surface-muted">
              Editable proficiency tiers:
            </span>
            {(Object.keys(proficiencyBadgeStyles) as ProficiencyTier[]).map((tier) => (
              <span
                key={tier}
                className={cn(
                  "px-gutter-sm py-0.5 rounded-sm border font-mono text-label-mono",
                  proficiencyBadgeStyles[tier],
                )}
              >
                {tier}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Categorized Technology Cards */}
      <motion.div
        layout
        className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch perspective-[1100px]"
      >
        <AnimatePresence mode="popLayout">
          {visibleCategories.map((category, catIdx) => {
            const isVerticalList =
              category.id === "database" || category.id === "caching-search";

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{
                  duration: 0.24,
                  delay: catIdx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(activeFilter !== "all" && "lg:col-span-2")}
              >
                <TiltSurface
                  maxTilt={6}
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

                    <div
                      className={
                        isVerticalList
                          ? "flex flex-col gap-gutter-sm"
                          : "grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm"
                      }
                    >
                      {category.items.map((tech) => (
                        <div
                          key={tech.id}
                          className={cn(
                            "rounded p-gutter-sm flex flex-col gap-gutter-xs border transition-all duration-state-change ease-state-change hover:-translate-y-0.5 motion-reduce:hover:translate-y-0",
                            tech.isCore
                              ? "bg-primary/10 border-primary-light/45 hover:border-primary-light"
                              : "bg-surface border-outline-variant hover:border-primary-light/60",
                            tech.fullSpan && "sm:col-span-2",
                          )}
                        >
                          <div className="flex items-center justify-between gap-gutter-xs">
                            <div className="flex items-center gap-gutter-xs min-w-0">
                              <TechIcon iconKey={tech.iconKey} />
                              <span className="font-headline text-label-lg text-on-surface truncate">
                                {tech.name}
                              </span>
                            </div>

                            {tech.fullSpan || isVerticalList ? (
                              <div className="flex items-center gap-gutter-xs shrink-0">
                                {tech.isCore ? (
                                  <span className="px-1.5 py-0.5 rounded-sm bg-primary/20 border border-primary-light/60 font-mono text-[10px] tracking-wider uppercase text-primary-light">
                                    CORE
                                  </span>
                                ) : null}
                                <span
                                  className={cn(
                                    "px-1.5 py-0.5 rounded-sm border font-mono text-[11px]",
                                    proficiencyBadgeStyles[tech.proficiency],
                                  )}
                                >
                                  {tech.proficiency}
                                </span>
                              </div>
                            ) : tech.isCore ? (
                              <span className="px-1.5 py-0.5 rounded-sm bg-primary/20 border border-primary-light/60 font-mono text-[10px] tracking-wider uppercase text-primary-light shrink-0">
                                CORE
                              </span>
                            ) : null}
                          </div>

                          <p className="font-body text-body-sm text-on-surface-variant">
                            {tech.description}
                          </p>

                          {!tech.fullSpan && !isVerticalList ? (
                            <div className="pt-1 flex items-center justify-between">
                              <span
                                className={cn(
                                  "px-1.5 py-0.5 rounded-sm border font-mono text-[11px]",
                                  proficiencyBadgeStyles[tech.proficiency],
                                )}
                              >
                                {tech.proficiency}
                              </span>
                            </div>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </article>
                </TiltSurface>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

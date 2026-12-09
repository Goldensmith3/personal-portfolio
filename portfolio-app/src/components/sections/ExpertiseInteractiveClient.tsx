"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  consumeSelectedTechRestoral,
  saveCaseStudyReturnContext,
  useSmoothScroll,
} from "@/components/motion/SmoothScrollContext";
import { ExpertiseFilterGrid } from "@/components/sections/ExpertiseFilterGrid";
import { ExpertiseOrbitalStage } from "@/components/three/ExpertiseOrbitalStage";
import { TechIcon, UiIcon } from "@/components/ui/Icons";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { RevealBlock } from "@/components/ui/RevealBlock";
import { projectsContent } from "@/data/projects";
import type { ExpertiseContent, ProjectItem, TechItem } from "@/types/portfolio";

export interface SelectedTechContext {
  tech: TechItem;
  categoryTitle: string;
  project: ProjectItem | null;
}

function getOpenProjectLabel(project: ProjectItem): string {
  if (project.slug === "enterprise-price-engine") {
    return "Open Price Engine";
  }
  return `Open ${project.title}`;
}

interface ExpertiseInteractiveClientProps {
  content: ExpertiseContent;
}

export function ExpertiseInteractiveClient({
  content,
}: ExpertiseInteractiveClientProps) {
  const pathname = usePathname();
  const { focusProject } = useSmoothScroll();
  const [selectedTechId, setSelectedTechId] = useState<string>("spring-boot");

  useEffect(() => {
    const restored = consumeSelectedTechRestoral();
    if (restored) {
      const id = window.requestAnimationFrame(() => setSelectedTechId(restored));
      return () => window.cancelAnimationFrame(id);
    }
  }, []);

  const techLookup = useMemo(() => {
    const map = new Map<string, SelectedTechContext>();
    for (const category of content.categories) {
      for (const item of category.items) {
        const matchedProject = item.projectSlug
          ? projectsContent.projects.find((p) => p.slug === item.projectSlug) ??
            null
          : null;
        map.set(item.id, {
          tech: item,
          categoryTitle: category.title,
          project: matchedProject,
        });
      }
    }
    return map;
  }, [content.categories]);

  const activeContext =
    techLookup.get(selectedTechId) ??
    techLookup.values().next().value ??
    null;

  const handleOpenLinkClick = () => {
    saveCaseStudyReturnContext(pathname, window.scrollY, selectedTechId);
  };

  return (
    <>
      {/* Interactive 3D Tech Universe / GS Core Architecture */}
      <RevealBlock
        variant="drop"
        className="mb-gutter-xl rounded-lg animated-gradient-border"
      >
        <div className="rounded-lg bg-surface-container p-gutter-lg md:p-gutter-xl overflow-hidden">
          <ExpertiseOrbitalStage
            centerLabel={content.topologyBadges.center}
            categories={content.categories}
            eyebrow={content.topologyEyebrow}
            title={content.topologyTitle}
            description={content.topologyDescription}
            selectedTechId={selectedTechId}
            onSelectTech={setSelectedTechId}
            onOpenProjectClick={handleOpenLinkClick}
          />
        </div>
      </RevealBlock>

      {/* Synchronized Category Grid + Live Right-Side Project Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-8">
          <ExpertiseFilterGrid
            categories={content.categories}
            selectedTechId={selectedTechId}
            onSelectTech={setSelectedTechId}
          />
        </div>

        {/* Sticky Live Project & Technology Preview Panel (Persistent DOM nodes so clicks never drop) */}
        <aside
          aria-label="Selected technology and project preview"
          className="lg:col-span-4 lg:sticky lg:top-24 order-first lg:order-last"
        >
          {activeContext ? (
            <div className="rounded-xl bg-surface-container border border-primary-light/35 p-gutter-lg shadow-[0_0_24px_-14px_rgba(56,189,248,0.4)]">
              <div className="flex items-center justify-between gap-2 pb-gutter-sm border-b border-outline-variant">
                <span className="font-mono text-[10px] uppercase tracking-widest text-primary-light">
                  LIVE TECH PREVIEW
                </span>
                <span className="font-mono text-[10px] uppercase text-on-surface-muted truncate">
                  {activeContext.categoryTitle}
                </span>
              </div>

              <div className="pt-gutter-md flex flex-col gap-gutter-md transition-opacity duration-150">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface border border-outline-variant flex items-center justify-center shrink-0">
                    <TechIcon
                      iconKey={activeContext.tech.iconKey}
                      className="w-5 h-5"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-headline text-title-lg text-on-surface truncate">
                      {activeContext.tech.name}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {activeContext.tech.description}
                    </p>
                  </div>
                </div>

                {activeContext.project ? (
                  <div className="rounded-lg bg-surface border border-outline-variant overflow-hidden flex flex-col">
                    <Link
                      href={`/projects/${activeContext.project.slug}`}
                      prefetch
                      onClick={handleOpenLinkClick}
                      className="group relative block aspect-video w-full overflow-hidden border-b border-outline-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
                    >
                      <PortfolioImage
                        src={activeContext.project.imageUrl}
                        alt={activeContext.project.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 340px"
                        fallbackLabel={activeContext.project.codeLabel}
                        className="object-cover transition-transform duration-200 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                      <span className="pointer-events-none absolute bottom-2 left-2.5 px-2 py-0.5 rounded bg-surface/90 border border-outline-variant font-mono text-[10px] uppercase text-primary-light">
                        {activeContext.project.badgeLabel ?? "Case Study"}
                      </span>
                    </Link>

                    <div className="p-gutter-md flex flex-col gap-gutter-sm">
                      <h4 className="font-headline text-label-lg text-on-surface">
                        <Link
                          href={`/projects/${activeContext.project.slug}`}
                          prefetch
                          onClick={handleOpenLinkClick}
                          className="hover:text-primary-light transition-colors"
                        >
                          {activeContext.project.title}
                        </Link>
                      </h4>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {activeContext.project.summary}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {activeContext.project.techStack.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-sm bg-surface-container border border-outline-variant font-mono text-[10px] text-on-surface-variant"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-outline-variant/60 flex flex-wrap items-center justify-between gap-2">
                        <Link
                          href={`/projects/${activeContext.project.slug}`}
                          prefetch
                          onClick={handleOpenLinkClick}
                          data-testid="live-preview-open-project"
                          className="relative z-10 inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-primary text-on-primary font-body text-label-lg hover:bg-secondary active:scale-[0.98] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
                        >
                          <span>
                            {getOpenProjectLabel(activeContext.project)}
                          </span>
                          <UiIcon name="arrow_forward" className="w-3.5 h-3.5" />
                        </Link>

                        {pathname === "/" ? (
                          <button
                            type="button"
                            onClick={() =>
                              focusProject(activeContext.project!.slug)
                            }
                            className="font-mono text-[11px] uppercase tracking-wider text-primary-light hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light rounded"
                          >
                            Locate Section
                          </button>
                        ) : null}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-lg bg-surface border border-outline-variant p-gutter-md flex flex-col gap-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-primary-light">
                      Verified Engineering Capability
                    </span>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Core technical tool across workflows in{" "}
                      {activeContext.categoryTitle.toLowerCase()}. No separate
                      case study route is attached; hover or click linked stack
                      nodes (such as Java, Spring Boot, Valkey, Elasticsearch,
                      SQL Server, Azure, or React / Next.js) to open their case
                      studies.
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </aside>
      </div>
    </>
  );
}

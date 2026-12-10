"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ScrollMediaReveal,
  ScrollReveal,
  ScrollStagger,
} from "@/components/motion/ScrollChoreography";
import {
  saveCaseStudyReturnContext,
  useSmoothScroll,
} from "@/components/motion/SmoothScrollContext";
import { ActionLink } from "@/components/ui/ActionLink";
import { TechIcon, UiIcon } from "@/components/ui/Icons";
import { MagneticWrapper } from "@/components/ui/MagneticWrapper";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { TiltSurface } from "@/components/ui/TiltSurface";
import { cn } from "@/lib/utils";
import type {
  AcademicProjectItem,
  ProjectItem,
  TechIconKey,
} from "@/types/portfolio";

const TECH_NAME_TO_ICON: Record<string, TechIconKey> = {
  Java: "java",
  "Spring Boot": "spring-boot",
  "SQL Server": "sql-server",
  Valkey: "valkey",
  Elasticsearch: "elasticsearch",
  "Next.js": "nextjs",
  React: "react",
  TypeScript: "typescript",
  "Tailwind CSS": "tailwind",
  Docker: "docker",
  Azure: "azure",
};

gsap.registerPlugin(ScrollTrigger);

interface FeaturedProjectCardProps {
  project: ProjectItem;
  index: number;
}

function FeaturedProjectPresentation({
  project,
  index,
}: FeaturedProjectCardProps) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);
  const { highlightedProjectSlug } = useSmoothScroll();
  const isHighlighted = highlightedProjectSlug === project.slug;

  const isReversed = index % 2 === 1;
  const accentBorder =
    index === 0
      ? "hover:border-primary-light/80"
      : "hover:border-secondary/80";
  const accentGlowStyle =
    index === 0
      ? {
          background:
            "radial-gradient(closest-side, rgba(37, 99, 235, 0.18), rgba(56, 189, 248, 0.08) 55%, transparent 100%)",
        }
      : {
          background:
            "radial-gradient(closest-side, rgba(124, 58, 237, 0.18), rgba(56, 189, 248, 0.08) 55%, transparent 100%)",
        };

  return (
    <div id={`project-${project.slug}`} className="w-full min-w-0 scroll-mt-24">
      <ScrollReveal
        variant="drop"
        className={cn(
          "relative w-full min-w-0 rounded-xl bg-surface-container/90 border overflow-hidden transition-all duration-300 ease-out",
          isHighlighted
            ? "border-primary-light ring-2 ring-primary-light/60 shadow-[0_0_40px_-8px_rgba(56,189,248,0.65)]"
            : cn("border-outline-variant", accentBorder),
        )}
      >
      {/* Subtle project-specific ambient radial accent */}
      <div
        aria-hidden="true"
        style={accentGlowStyle}
        className="pointer-events-none absolute -top-24 right-0 w-80 h-80 rounded-full opacity-70"
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch min-w-0">
        {/* Dimensional Browser / Interface Preview Column */}
        <div
          className={cn(
            "lg:col-span-6 min-w-0 p-gutter-md md:p-gutter-lg flex items-center",
            isReversed && "lg:order-2",
          )}
        >
          <TiltSurface maxTilt={6} className="w-full">
            <Link
              href={`/projects/${project.slug}`}
              prefetch
              onClick={() =>
                saveCaseStudyReturnContext(pathname, window.scrollY)
              }
              aria-label={`Read ${project.title} case study`}
              className="group relative flex flex-col w-full rounded-lg bg-surface border border-outline-variant overflow-hidden shadow-[0_14px_34px_-16px_rgba(37,99,235,0.45)] hover:border-primary-light/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
            >
              {/* Layered Dimensional Window Chrome Bar */}
              <div className="flex items-center justify-between gap-2 px-3 py-2 bg-surface-container border-b border-outline-variant/80">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-primary/60" />
                  <span className="w-2 h-2 rounded-full bg-primary-light/60" />
                  <span className="w-2 h-2 rounded-full bg-secondary/60" />
                </div>
                <span className="font-mono text-[10px] text-on-surface-muted truncate">
                  /{project.slug}
                </span>
                <span className="font-mono text-[10px] uppercase text-primary-light">
                  0{index + 1}
                </span>
              </div>

              <div className="relative aspect-video w-full overflow-hidden">
                <ScrollMediaReveal parallax className="w-full h-full">
                  <div data-media-inner className="relative w-full h-full">
                    <PortfolioImage
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 540px"
                      fallbackLabel={project.codeLabel}
                      className="object-cover transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:transform-none"
                    />
                  </div>
                </ScrollMediaReveal>

                <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded bg-surface/96 border border-outline-variant font-mono text-[10px] uppercase tracking-wider text-primary-light">
                    0{index + 1} · {project.caseStudy.architectureNodes.length} LAYERS
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-surface/96 border border-outline-variant font-mono text-[10px] uppercase tracking-wider text-on-surface group-hover:border-primary-light/70 transition-colors">
                    Inspect
                    <UiIcon name="arrow_forward" className="w-3 h-3 text-primary-light" />
                  </span>
                </div>
              </div>
            </Link>
          </TiltSurface>
        </div>

        {/* Storytelling & Details Column */}
        <ScrollStagger
          variant="drop"
          stagger={0.08}
          className={cn(
            "lg:col-span-6 min-w-0 p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg border-t lg:border-t-0 border-outline-variant",
            isReversed ? "lg:order-1 lg:border-r" : "lg:border-l",
          )}
        >
          <div className="flex flex-col gap-gutter-md">
            <header data-stagger className="flex flex-col gap-gutter-xs">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="font-mono text-label-mono uppercase text-primary-light">
                  {project.codeLabel}
                </span>
                {project.badgeLabel ? (
                  <span className="px-gutter-sm py-0.5 rounded-full bg-primary/15 border border-primary-light/40 font-mono text-[11px] text-primary-light">
                    {project.badgeLabel}
                  </span>
                ) : null}
              </div>
              <h3 className="font-headline text-headline-md text-on-surface">
                {project.title}
              </h3>
            </header>

            <p data-stagger className="font-body text-body-md text-on-surface-variant">
              {project.summary}
            </p>

            <div data-stagger className="flex flex-wrap gap-gutter-xs">
              {project.techStack.map((tech, techIdx) => {
                const iconKey = TECH_NAME_TO_ICON[tech];
                return (
                  <span
                    key={tech}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-gutter-sm py-gutter-xs rounded-sm bg-surface border border-outline-variant font-mono text-label-mono transition-colors hover:border-primary-light/60",
                      techIdx === 0 ? "text-primary-light" : "text-on-surface",
                    )}
                  >
                    {iconKey ? (
                      <TechIcon iconKey={iconKey} className="w-3.5 h-3.5 shrink-0" />
                    ) : null}
                    <span>{tech}</span>
                  </span>
                );
              })}
            </div>

            <div
              data-stagger
              className="grid grid-cols-1 gap-gutter-sm pt-gutter-sm border-t border-outline-variant"
            >
              <div>
                <span className="font-mono text-label-mono uppercase text-on-surface-muted">
                  Role &amp; Contributions
                </span>
                <p className="font-body text-body-sm text-on-surface-variant mt-gutter-xs">
                  {project.roleAndContributions}
                </p>
              </div>
              <div>
                <span className="font-mono text-label-mono uppercase text-on-surface-muted">
                  Challenges &amp; Architecture
                </span>
                <p className="font-body text-body-sm text-on-surface-variant mt-gutter-xs">
                  {project.challengesAndArchitecture}
                </p>
              </div>
            </div>

            {/* Expandable Inline Architecture Breakdown */}
            <div data-stagger>
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-primary-light hover:text-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light rounded py-1"
              >
                <span>
                  {expanded
                    ? "Hide Architecture Layers"
                    : "Inspect Architecture Layers & Outcomes"}
                </span>
                <UiIcon
                  name="expand_more"
                  className={cn(
                    "w-4 h-4 transition-transform duration-200",
                    expanded && "rotate-180",
                  )}
                />
              </button>

              <AnimatePresence initial={false}>
                {expanded ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    onAnimationComplete={() => ScrollTrigger.refresh()}
                    className="overflow-hidden"
                  >
                    <div className="pt-gutter-sm flex flex-col gap-gutter-sm">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs">
                        {project.caseStudy.architectureNodes.map((node) => (
                          <div
                            key={node.id}
                            className={cn(
                              "rounded bg-surface border p-2.5 flex flex-col gap-0.5",
                              node.highlight
                                ? "border-primary-light/50 bg-primary/5"
                                : "border-outline-variant",
                            )}
                          >
                            <span className="font-mono text-[10px] uppercase text-primary-light">
                              {node.layerLabel}
                            </span>
                            <span className="font-body text-label-lg text-on-surface">
                              {node.title}
                            </span>
                            <span className="font-body text-body-sm text-on-surface-muted">
                              {node.subtitle}
                            </span>
                          </div>
                        ))}
                      </div>
                      <p className="font-body text-body-sm text-on-surface-variant rounded bg-surface/80 border border-outline-variant/80 p-3">
                        <span className="font-mono text-[10px] uppercase text-primary-light block mb-1">
                          Verified Outcome
                        </span>
                        {project.caseStudy.verifiedOutcomes}
                      </p>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>

          <footer
            data-stagger
            className="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-md"
          >
            <MagneticWrapper maxOffset={5}>
              <Link
                href={`/projects/${project.slug}`}
                prefetch
                onClick={() =>
                  saveCaseStudyReturnContext(pathname, window.scrollY)
                }
                className="group relative overflow-hidden inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-surface-container-high border border-outline-variant text-on-surface font-body text-label-lg hover:border-primary-light hover:text-primary-light hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-8px_rgba(56,189,248,0.38)] active:scale-[0.98] transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
              >
                <span>Read Case Study</span>
                <UiIcon name="arrow_forward" className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </MagneticWrapper>

            {project.liveProjectHref.startsWith("http") ? (
              <ActionLink
                href={project.liveProjectHref}
                external
                variant="cardSecondary"
              >
                <span>View Live Project</span>
                <UiIcon name="open_in_new" className="w-4 h-4" />
              </ActionLink>
            ) : (
              <span className="font-mono text-label-mono uppercase text-on-surface-muted">
                12-Part Case Study
              </span>
            )}
          </footer>
        </ScrollStagger>
      </div>
    </ScrollReveal>
    </div>
  );
}

interface HorizontalGalleryProps {
  projects: ProjectItem[];
  academicTitle: string;
  academicProjects: AcademicProjectItem[];
}

function EngineeringGalleryTrack({
  projects,
  academicTitle,
  academicProjects,
}: HorizontalGalleryProps) {
  const pathname = usePathname();
  const desktopGridRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedAcademic, setSelectedAcademic] =
    useState<AcademicProjectItem | null>(null);

  const totalSlides = projects.length + academicProjects.length;

  useEffect(() => {
    if (!selectedAcademic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedAcademic(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedAcademic]);

  // Natural drop-in stagger for desktop grid & mobile swipeable deck (no scroll locking or pinning)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const desktopGrid = desktopGridRef.current;
    const mobileTrack = mobileTrackRef.current;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      if (!desktopGrid) return;
      if (desktopGrid.getBoundingClientRect().top < window.innerHeight * 0.96) {
        return;
      }
      const cards = gsap.utils.toArray<HTMLElement>(
        "[data-gallery-card]",
        desktopGrid,
      );
      if (cards.length > 0) {
        gsap.from(cards, {
          opacity: 0.25,
          y: -14,
          duration: 0.3,
          stagger: 0.035,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: desktopGrid,
            start: "top 93%",
            once: true,
          },
        });
      }
    });

    mm.add("(max-width: 1023px)", () => {
      if (!mobileTrack) return;
      if (mobileTrack.getBoundingClientRect().top < window.innerHeight * 0.96) {
        return;
      }
      const cards = gsap.utils.toArray<HTMLElement>(
        "[data-gallery-card]",
        mobileTrack,
      );
      if (cards.length > 0) {
        gsap.from(cards, {
          opacity: 0.25,
          y: -12,
          duration: 0.24,
          stagger: 0.03,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: mobileTrack,
            start: "top 95%",
            once: true,
          },
        });
      }
    });

    return () => mm.revert();
  }, [totalSlides]);

  const scrollToSlide = (idx: number) => {
    const container = mobileTrackRef.current;
    if (!container) return;
    const clamped = Math.max(0, Math.min(totalSlides - 1, idx));
    const child = container.children.item(clamped) as HTMLElement | null;
    if (child) {
      child.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
      setActiveSlide(clamped);
    }
  };

  const slideRafRef = useRef<number>(0);

  const handleMobileScroll = () => {
    if (slideRafRef.current) return;
    slideRafRef.current = window.requestAnimationFrame(() => {
      slideRafRef.current = 0;
      const container = mobileTrackRef.current;
      if (!container) return;
      const cardWidth = container.firstElementChild?.clientWidth ?? 1;
      const next = Math.max(
        0,
        Math.min(totalSlides - 1, Math.round(container.scrollLeft / (cardWidth + 16))),
      );
      setActiveSlide((prev) => (prev === next ? prev : next));
    });
  };

  const galleryCards = (cardClassName: string) => (
    <>
      {projects.map((project, idx) => (
        <div
          key={`gallery-${project.slug}`}
          data-gallery-card
          className={cn("h-full", cardClassName)}
        >
          <TiltSurface maxTilt={6} className="h-full">
            <article className="h-full rounded-xl bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-primary-light/80 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-16px_rgba(56,189,248,0.45)] transition-all duration-200">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-label-mono uppercase text-primary-light">
                    TOPOLOGY // 0{idx + 1}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-surface border border-outline-variant font-mono text-[10px] uppercase text-on-surface-variant">
                    Case Study
                  </span>
                </div>
                <h4 className="font-title text-title-lg text-on-surface">
                  <Link
                    href={`/projects/${project.slug}`}
                    onClick={() =>
                      saveCaseStudyReturnContext(pathname, window.scrollY)
                    }
                    className="hover:text-primary-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light rounded-sm"
                  >
                    {project.title}
                  </Link>
                </h4>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {project.caseStudy.architectureDescription}
                </p>
                <div className="grid grid-cols-2 gap-2 pt-2">
                  {project.caseStudy.architectureNodes.map((node) => (
                    <div
                      key={node.id}
                      className="rounded bg-surface border border-outline-variant/80 px-2.5 py-2"
                    >
                      <span className="block font-mono text-[9px] uppercase text-primary-light">
                        {node.layerLabel}
                      </span>
                      <span className="block font-body text-body-sm text-on-surface truncate">
                        {node.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-on-surface-muted truncate">
                  {project.techStack.slice(0, 3).join(" · ")}
                </span>
                <Link
                  href={`/projects/${project.slug}`}
                  onClick={() =>
                    saveCaseStudyReturnContext(pathname, window.scrollY)
                  }
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded bg-primary/15 border border-primary-light/40 font-body text-label-lg text-primary-light hover:bg-primary hover:text-on-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
                >
                  <span>Open Case Study</span>
                  <UiIcon name="arrow_forward" className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          </TiltSurface>
        </div>
      ))}

      {academicProjects.map((item) => (
        <div
          key={item.id}
          id={`academic-${item.id}`}
          data-gallery-card
          className={cn("h-full scroll-mt-24", cardClassName)}
        >
          <TiltSurface maxTilt={6} className="h-full">
            <article className="h-full rounded-xl bg-surface-container border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-primary-light/80 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-16px_rgba(56,189,248,0.45)] transition-all duration-200">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-label-mono uppercase text-primary-light">
                    {item.category}
                  </span>
                  <span className="px-gutter-sm py-0.5 rounded-full bg-surface border border-outline-variant font-mono text-label-mono text-on-surface-variant">
                    {item.period}
                  </span>
                </div>
                <h4 className="font-title text-title-lg text-on-surface">
                  {item.title}
                </h4>
                <p className="font-body text-body-md text-on-surface-variant">
                  {item.summary}
                </p>

                <ul className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-outline-variant/60">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="font-body text-body-sm text-on-surface-muted flex items-start gap-gutter-sm"
                    >
                      <span className="text-primary-light mt-0.5" aria-hidden="true">
                        •
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-muted">
                  Exploratory Milestone
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedAcademic(item)}
                  aria-haspopup="dialog"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-primary/15 border border-primary-light/40 font-body text-label-lg text-primary-light hover:bg-primary hover:text-on-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
                >
                  <span>Inspect Details</span>
                  <UiIcon name="arrow_forward" className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          </TiltSurface>
        </div>
      ))}
    </>
  );

  return (
    <div className="w-full min-w-0 pt-gutter-xl border-t border-outline-variant flex flex-col gap-gutter-lg">
      <ScrollReveal variant="drop">
        <div className="flex flex-wrap items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-mono uppercase text-primary-light">
              ARCHITECTURE &amp; EXPLORATORY ARCHIVE
            </span>
            <h3 className="font-headline text-headline-md text-on-surface">
              {academicTitle} &amp; System Maps
            </h3>
          </div>

          {/* Mobile / Tablet Swipe Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-muted mr-1">
              Swipe ({activeSlide + 1}/{totalSlides})
            </span>
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              aria-label="Previous project card"
              className="w-8 h-8 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-on-surface disabled:opacity-40"
            >
              <UiIcon name="chevron_left" className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide + 1)}
              disabled={activeSlide === totalSlides - 1}
              aria-label="Next project card"
              className="w-8 h-8 rounded-full bg-surface-container border border-outline-variant flex items-center justify-center text-on-surface disabled:opacity-40"
            >
              <UiIcon name="chevron_right" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </ScrollReveal>

      {/* Desktop 2-Column Architectural Archive Grid (no scroll locking) */}
      <div
        ref={desktopGridRef}
        className="hidden lg:grid lg:grid-cols-2 gap-gutter-lg"
      >
        {galleryCards("h-full")}
      </div>

      {/* Mobile & Tablet Touch-Swipeable Card Deck */}
      <div className="lg:hidden w-full min-w-0 flex flex-col gap-gutter-md">
        <div
          ref={mobileTrackRef}
          onScroll={handleMobileScroll}
          className="w-full min-w-0 flex gap-gutter-md overflow-x-auto touch-pan-x snap-x snap-mandatory no-scrollbar pb-2"
        >
          {galleryCards("w-[84vw] sm:w-[68vw] shrink-0 snap-center")}
        </div>

        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-200",
                activeSlide === idx
                  ? "w-6 bg-primary-light"
                  : "w-1.5 bg-outline-variant",
              )}
            />
          ))}
        </div>
      </div>

      {/* Exploratory Project Detail Dialog */}
      <AnimatePresence>
        {selectedAcademic ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedAcademic(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="academic-modal-title"
            className="fixed inset-0 z-[90] bg-background/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-xl bg-surface-container border border-primary-light/45 p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-label-mono uppercase text-primary-light">
                    {selectedAcademic.category} · {selectedAcademic.period}
                  </span>
                  <h4
                    id="academic-modal-title"
                    className="font-headline text-headline-md text-on-surface"
                  >
                    {selectedAcademic.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedAcademic(null)}
                  aria-label="Close project details"
                  className="w-9 h-9 rounded-lg bg-surface border border-outline-variant flex items-center justify-center text-on-surface hover:border-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light shrink-0"
                >
                  <UiIcon name="close" className="w-4 h-4 text-primary-light" />
                </button>
              </div>

              <p className="font-body text-body-md text-on-surface-variant">
                {selectedAcademic.summary}
              </p>

              <div className="rounded-lg bg-surface border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-mono text-[10px] uppercase tracking-wider text-primary-light">
                  Key Engineering Highlights
                </span>
                <ul className="flex flex-col gap-1.5">
                  {selectedAcademic.highlights.map((h) => (
                    <li
                      key={h}
                      className="font-body text-body-sm text-on-surface-variant flex items-start gap-2"
                    >
                      <span className="text-primary-light mt-0.5">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-gutter-sm border-t border-outline-variant flex flex-wrap items-center justify-between gap-2">
                <Link
                  href="/projects"
                  onClick={() => setSelectedAcademic(null)}
                  className="inline-flex items-center gap-1.5 font-body text-label-lg text-primary-light hover:underline"
                >
                  <span>Open Projects Page</span>
                  <UiIcon name="arrow_forward" className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => setSelectedAcademic(null)}
                  className="px-4 py-1.5 rounded bg-primary text-on-primary font-body text-label-lg hover:bg-secondary transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

interface ProjectsShowcaseInteractiveProps {
  projects: ProjectItem[];
  academicSectionTitle: string;
  academicProjects: AcademicProjectItem[];
}

export function ProjectsShowcaseInteractive({
  projects,
  academicSectionTitle,
  academicProjects,
}: ProjectsShowcaseInteractiveProps) {
  return (
    <div className="w-full min-w-0 flex flex-col gap-gutter-xl lg:gap-14">
      <div className="w-full min-w-0 flex flex-col gap-gutter-xl lg:gap-12 perspective-[1100px]">
        {projects.map((project, idx) => (
          <FeaturedProjectPresentation
            key={project.slug}
            project={project}
            index={idx}
          />
        ))}
      </div>

      {academicProjects.length > 0 ? (
        <EngineeringGalleryTrack
          projects={projects}
          academicTitle={academicSectionTitle}
          academicProjects={academicProjects}
        />
      ) : null}
    </div>
  );
}

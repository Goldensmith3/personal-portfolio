import Link from "next/link";
import { ArchitectureDiagram } from "@/components/sections/ArchitectureDiagram";
import { CaseStudyStory } from "@/components/sections/CaseStudyStory";
import { UiIcon } from "@/components/ui/Icons";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/portfolio";

interface CaseStudySectionProps {
  project: ProjectItem;
}

export function CaseStudySection({ project }: CaseStudySectionProps) {
  const { caseStudy } = project;

  return (
    <article className="max-w-4xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-gutter-xl lg:py-section flex flex-col gap-gutter-xl">
      <Link
        href="/projects"
        className="inline-flex items-center gap-gutter-xs self-start font-body text-label-lg text-primary-light hover:text-on-surface transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light rounded-sm"
      >
        <UiIcon name="arrow_back" className="w-4 h-4" />
        <span>Back to Featured Projects</span>
      </Link>

      <header className="flex flex-col gap-gutter-md">
        <span className="font-mono text-label-mono uppercase text-primary-light">
          {caseStudy.categoryLabel}
        </span>
        <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
          {caseStudy.title}
        </h1>
        <div className="flex flex-wrap gap-gutter-xs">
          {project.techStack.map((tech, idx) => (
            <span
              key={tech}
              className={cn(
                "px-gutter-sm py-gutter-xs rounded-sm bg-surface-container border border-outline-variant font-mono text-label-mono",
                idx === 0 ? "text-primary-light" : "text-on-surface",
              )}
            >
              {tech}
            </span>
          ))}
        </div>
      </header>

      <div className="relative rounded-lg bg-surface-container border border-outline-variant overflow-hidden aspect-video">
        <PortfolioImage
          src={project.imageUrl}
          alt={project.imageAlt}
          fill
          priority
          sizes="(max-width: 896px) 100vw, 832px"
          fallbackLabel={caseStudy.categoryLabel}
          className="object-cover"
        />
      </div>

      <CaseStudyStory>
        <section
          data-story-block
          className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
        >
          <h2 className="font-title text-title-lg text-on-surface">
            01. Project Overview
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            {caseStudy.overview}
          </p>
        </section>

        <section
          data-story-block
          className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
        >
          <h2 className="font-title text-title-lg text-on-surface">
            02. Problem Statement
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            {caseStudy.problemStatement}
          </p>
        </section>

        <section
          data-story-block
          className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2 className="font-title text-title-lg text-on-surface">
              03. Architecture Diagram
            </h2>
            <span className="font-mono text-label-mono uppercase text-primary-light">
              INTERACTIVE DATA FLOW
            </span>
          </div>
          <p className="font-body text-body-md text-on-surface-variant">
            {caseStudy.architectureDescription}
          </p>
          <ArchitectureDiagram nodes={caseStudy.architectureNodes} />
        </section>

        <section
          data-story-block
          className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
        >
          <h2 className="font-title text-title-lg text-on-surface">
            04. Technical Implementation
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            {caseStudy.technicalImplementation}
          </p>
        </section>

        <div data-story-block className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <section className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-lg text-on-surface">
              05a. Engineering Challenges
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {caseStudy.engineeringChallenges}
            </p>
          </section>

          <section className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-lg text-on-surface">
              05b. Architectural Solutions
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {caseStudy.architecturalSolutions}
            </p>
          </section>
        </div>

        <section
          data-story-block
          className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
        >
          <h2 className="font-title text-title-lg text-on-surface">
            06. Verified Outcomes
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            {caseStudy.verifiedOutcomes}
          </p>
        </section>

        <section
          data-story-block
          className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
        >
          <h2 className="font-title text-title-lg text-on-surface">
            07. Technologies Used
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            {caseStudy.techGroups.map((group) => (
              <div
                key={group.label}
                className="p-gutter-md rounded bg-surface border border-outline-variant flex flex-col gap-gutter-xs"
              >
                <span className="font-mono text-label-mono uppercase text-primary-light">
                  {group.label}
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  {group.itemsText}
                </span>
              </div>
            ))}
          </div>
        </section>
      </CaseStudyStory>
    </article>
  );
}

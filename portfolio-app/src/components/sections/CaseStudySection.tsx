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
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="font-mono text-label-mono uppercase text-primary-light">
            {caseStudy.categoryLabel}
          </span>
          {project.badgeLabel ? (
            <span className="px-gutter-sm py-0.5 rounded-full bg-success/15 border border-success/40 font-mono text-[11px] text-success">
              {project.badgeLabel}
            </span>
          ) : null}
        </div>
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

        <div data-story-block className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <section className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-lg text-on-surface">
              02. Business Context
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {caseStudy.businessContext}
            </p>
          </section>

          <section className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-lg text-on-surface">
              03. Problem Definition
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {caseStudy.problemDefinition}
            </p>
          </section>
        </div>

        <section
          data-story-block
          className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
        >
          <h2 className="font-title text-title-lg text-on-surface">
            04. Engineering Objectives
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
            {caseStudy.engineeringObjectives.map((objective) => (
              <li
                key={objective}
                className="p-gutter-sm rounded bg-surface border border-outline-variant font-body text-body-sm text-on-surface-variant flex items-start gap-gutter-sm"
              >
                <span className="text-primary-light mt-0.5" aria-hidden="true">
                  ▸
                </span>
                <span>{objective}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          data-story-block
          className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2 className="font-title text-title-lg text-on-surface">
              05. System Architecture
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
          className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
        >
          <h2 className="font-title text-title-lg text-on-surface">
            06. Technology Stack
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

        <section
          data-story-block
          className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
        >
          <h2 className="font-title text-title-lg text-on-surface">
            07. Core Engineering Contributions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <div className="p-gutter-md rounded bg-surface border border-primary-light/30 flex flex-col gap-gutter-sm">
              <span className="font-mono text-label-mono uppercase text-primary-light">
                Personal Contributions
              </span>
              <ul className="flex flex-col gap-gutter-xs">
                {caseStudy.personalContributions.map((item) => (
                  <li
                    key={item}
                    className="font-body text-body-sm text-on-surface-variant flex items-start gap-gutter-sm"
                  >
                    <span className="text-primary-light mt-0.5" aria-hidden="true">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-gutter-md rounded bg-surface border border-outline-variant flex flex-col gap-gutter-sm">
              <span className="font-mono text-label-mono uppercase text-on-surface-muted">
                Team &amp; Collaborative Scope
              </span>
              <ul className="flex flex-col gap-gutter-xs">
                {caseStudy.teamContributions.map((item) => (
                  <li
                    key={item}
                    className="font-body text-body-sm text-on-surface-variant flex items-start gap-gutter-sm"
                  >
                    <span className="text-secondary mt-0.5" aria-hidden="true">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div data-story-block className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <section className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-lg text-on-surface">
              08. Technical Challenges
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {caseStudy.technicalChallenges}
            </p>
          </section>

          <section className="rounded-lg bg-surface border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-lg text-on-surface">
              09. Solutions and Design Decisions
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {caseStudy.solutionsAndDesignDecisions}
            </p>
          </section>
        </div>

        <section
          data-story-block
          className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
        >
          <h2 className="font-title text-title-lg text-on-surface">
            10. Performance and Reliability Considerations
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            {caseStudy.performanceAndReliability}
          </p>
        </section>

        <div data-story-block className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <section className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-lg text-on-surface">
              11. Verified Outcomes
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {caseStudy.verifiedOutcomes}
            </p>
          </section>

          <section className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-lg text-on-surface">
              12. Key Engineering Learnings
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {caseStudy.keyLearnings}
            </p>
          </section>
        </div>
      </CaseStudyStory>
    </article>
  );
}

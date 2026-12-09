import { ActionLink } from "@/components/ui/ActionLink";
import { UiIcon } from "@/components/ui/Icons";
import { MagneticWrapper } from "@/components/ui/MagneticWrapper";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { RevealBlock } from "@/components/ui/RevealBlock";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TiltSurface } from "@/components/ui/TiltSurface";
import { projectsContent } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  return (
    <section className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-gutter-xl lg:py-section flex flex-col gap-gutter-xl">
      <div>
        <SectionHeader
          eyebrow={projectsContent.eyebrow}
          headline={projectsContent.headline}
          description={projectsContent.description}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch perspective-[1100px]">
          {projectsContent.projects.map((project, idx) => (
            <RevealBlock key={project.slug} delay={idx * 0.08} className="h-full">
              <TiltSurface maxTilt={6} className="h-full">
                <article className="group h-full rounded-lg bg-surface-container border border-outline-variant overflow-hidden flex flex-col justify-between hover:border-primary-light transition-colors duration-state-change ease-state-change">
                  <div>
                    <div className="relative aspect-video bg-surface border-b border-outline-variant overflow-hidden">
                      <PortfolioImage
                        src={project.imageUrl}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 540px"
                        fallbackLabel={project.codeLabel}
                        className="object-cover transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:transform-none"
                      />
                    </div>

                    <div className="p-gutter-lg flex flex-col gap-gutter-md">
                      <header className="flex items-start justify-between gap-gutter-md">
                        <div className="flex flex-col gap-gutter-xs">
                          <div className="flex flex-wrap items-center gap-gutter-sm">
                            <span className="font-mono text-label-mono uppercase text-primary-light">
                              {project.codeLabel}
                            </span>
                            {project.badgeLabel ? (
                              <span className="px-gutter-sm py-0.5 rounded-full bg-success/15 border border-success/40 font-mono text-[11px] text-success">
                                {project.badgeLabel}
                              </span>
                            ) : null}
                          </div>
                          <h2 className="font-headline text-title-lg text-on-surface">
                            {project.title}
                          </h2>
                        </div>
                      </header>

                      <p className="font-body text-body-md text-on-surface-variant">
                        {project.summary}
                      </p>

                      <div className="flex flex-wrap gap-gutter-xs">
                        {project.techStack.map((tech, techIdx) => (
                          <span
                            key={tech}
                            className={cn(
                              "px-gutter-sm py-gutter-xs rounded-sm bg-surface border border-outline-variant font-mono text-label-mono",
                              techIdx === 0 ? "text-primary-light" : "text-on-surface",
                            )}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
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
                    </div>
                  </div>

                  <footer className="px-gutter-lg py-gutter-md border-t border-outline-variant bg-surface/60 flex flex-wrap items-center justify-between gap-gutter-md">
                    <MagneticWrapper maxOffset={5}>
                      <ActionLink href={`/projects/${project.slug}`} variant="cardPrimary">
                        <span>Read Case Study</span>
                        <UiIcon name="arrow_forward" className="w-4 h-4" />
                      </ActionLink>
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
                </article>
              </TiltSurface>
            </RevealBlock>
          ))}
        </div>
      </div>

      {/* Academic & Exploratory Projects from Resume */}
      {projectsContent.academicProjects.length > 0 ? (
        <RevealBlock delay={0.12} className="pt-gutter-lg border-t border-outline-variant flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-mono uppercase text-primary-light">
              FOUNDATIONS // ACADEMIC ENGINEERING
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              {projectsContent.academicSectionTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {projectsContent.academicProjects.map((item) => (
              <article
                key={item.id}
                className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm hover:border-primary-light transition-colors duration-state-change ease-state-change"
              >
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-label-mono uppercase text-primary-light">
                    {item.category}
                  </span>
                  <span className="px-gutter-sm py-0.5 rounded-full bg-surface border border-outline-variant font-mono text-label-mono text-on-surface-variant">
                    {item.period}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  {item.summary}
                </p>
                <ul className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-outline-variant/60">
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
              </article>
            ))}
          </div>
        </RevealBlock>
      ) : null}
    </section>
  );
}

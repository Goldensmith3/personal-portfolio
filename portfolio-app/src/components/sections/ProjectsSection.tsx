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
    <section className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-gutter-xl lg:py-section">
      <SectionHeader eyebrow={projectsContent.eyebrow} headline={projectsContent.headline} />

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
                        <span className="font-mono text-label-mono uppercase text-primary-light">
                          {project.codeLabel}
                        </span>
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
                      <span>View Case Study</span>
                      <UiIcon name="arrow_forward" className="w-4 h-4" />
                    </ActionLink>
                  </MagneticWrapper>

                  <ActionLink href={project.liveProjectHref} variant="cardSecondary">
                    <span>View Project</span>
                    <UiIcon name="open_in_new" className="w-4 h-4" />
                  </ActionLink>
                </footer>
              </article>
            </TiltSurface>
          </RevealBlock>
        ))}
      </div>
    </section>
  );
}

import {
  ScrollMediaReveal,
  ScrollReveal,
  ScrollStagger,
} from "@/components/motion/ScrollChoreography";
import { AboutParallaxVisual } from "@/components/sections/AboutParallaxVisual";
import { TechIcon, UiIcon } from "@/components/ui/Icons";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { aboutContent } from "@/data/about";
import { siteProfile } from "@/data/site";
import { hasPublicAsset } from "@/lib/assets";
import { cn } from "@/lib/utils";
import type { TechIconKey } from "@/types/portfolio";

const ABOUT_STACK_LOGOS: Array<{ label: string; iconKey: TechIconKey }> = [
  { label: "Java", iconKey: "java" },
  { label: "Spring Boot", iconKey: "spring-boot" },
  { label: "SQL Server", iconKey: "sql-server" },
  { label: "Valkey", iconKey: "valkey" },
  { label: "Elasticsearch", iconKey: "elasticsearch" },
  { label: "Azure", iconKey: "azure" },
  { label: "Next.js", iconKey: "nextjs" },
  { label: "Docker", iconKey: "docker" },
];

interface AboutSectionProps {
  headingAs?: "h1" | "h2";
}

export function AboutSection({ headingAs = "h1" }: AboutSectionProps) {
  const hasProfilePhoto = hasPublicAsset(siteProfile.portraitUrl);
  const portraitSrc = hasProfilePhoto
    ? siteProfile.portraitUrl
    : siteProfile.portraitFallbackUrl;

  return (
    <section
      id="about"
      className="w-full min-w-0 max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-20 md:py-28 lg:py-32 scroll-mt-24"
    >
      <SectionHeader
        eyebrow={aboutContent.eyebrow}
        headline={aboutContent.headline}
        as={headingAs}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Portrait Header, Biography & Engineering Philosophy */}
        <ScrollReveal variant="drop" className="lg:col-span-7 flex flex-col gap-gutter-xl min-w-0">
          <article className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            {/* Editorial Portrait & Identity Strip */}
            <div className="flex items-center gap-gutter-md pb-gutter-md border-b border-outline-variant/70">
              <ScrollMediaReveal
                parallax={false}
                className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-lg border border-primary-light/40 bg-surface hud-glow"
              >
                <div data-media-inner className="relative w-full h-full">
                  <PortfolioImage
                    src={portraitSrc}
                    alt={siteProfile.portraitAlt}
                    fill
                    sizes="80px"
                    fallbackLabel={siteProfile.monogram}
                    className="object-cover object-top"
                  />
                </div>
              </ScrollMediaReveal>

              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-gutter-xs">
                  <UiIcon name="person" className="w-4 h-4 text-primary-light" />
                  <span className="font-mono text-label-mono uppercase text-primary-light">
                    {siteProfile.fullName}
                  </span>
                </div>
                <h2 className="font-title text-title-lg text-on-surface">
                  {aboutContent.journeyTitle}
                </h2>
                <span className="font-mono text-[11px] text-on-surface-muted leading-snug sm:truncate">
                  {siteProfile.role} · {siteProfile.location}
                </span>
              </div>
            </div>

            <ScrollStagger
              variant="drop"
              stagger={0.09}
              className="flex flex-col gap-gutter-md"
            >
              {aboutContent.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  data-stagger
                  className={cn(
                    "font-body max-w-prose text-pretty",
                    idx === 0
                      ? "text-body-lg text-on-surface"
                      : "text-body-md text-on-surface-variant",
                  )}
                >
                  {paragraph}
                </p>
              ))}
            </ScrollStagger>

            <div className="pt-gutter-lg mt-gutter-sm border-t border-outline-variant flex flex-col gap-gutter-md">
              <ScrollReveal variant="blur">
                <h3 className="font-title text-title-lg text-on-surface">
                  {aboutContent.philosophyTitle}
                </h3>
              </ScrollReveal>

              <ScrollStagger
                variant="drop"
                stagger={0.11}
                className="flex flex-col gap-gutter-md"
              >
                {aboutContent.strengths.map((strength) => (
                  <div
                    key={strength.id}
                    data-stagger
                    className="group flex items-start gap-gutter-md rounded-md p-gutter-sm -mx-gutter-sm border border-transparent hover:border-outline-variant/80 hover:bg-surface/60 transition-colors duration-state-change"
                  >
                    <UiIcon
                      name={strength.icon}
                      className="w-5 h-5 text-primary-light mt-gutter-xs transition-transform duration-200 group-hover:scale-110"
                    />
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-body text-label-lg text-on-surface">
                        {strength.title}
                      </span>
                      {strength.subtitle ? (
                        <span className="font-mono text-label-mono uppercase text-primary-light">
                          {strength.subtitle}
                        </span>
                      ) : null}
                      <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                        {strength.description}
                      </p>
                    </div>
                  </div>
                ))}
              </ScrollStagger>
            </div>
          </article>
        </ScrollReveal>

        {/* Right Column: 3D Engineering Workspace, Tech Strip, Verified Highlights & Interests */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-gutter-lg perspective-[1000px]">
          <AboutParallaxVisual
            src={aboutContent.workspaceImageUrl}
            alt={aboutContent.workspaceImageAlt}
            fallbackLabel="ENGINEERING ARCHITECTURE"
          />

          {/* Restrained Animated Core Stack Logos near 3D Workspace */}
          <ScrollStagger
            variant="drop"
            stagger={0.04}
            className="flex flex-wrap items-center gap-2 rounded-lg bg-surface-container/90 border border-outline-variant px-gutter-md py-gutter-sm"
          >
            <span className="font-mono text-[10px] uppercase tracking-wider text-primary-light mr-1">
              Core Stack
            </span>
            {ABOUT_STACK_LOGOS.map((tech) => (
              <span
                key={tech.label}
                data-stagger
                title={tech.label}
                className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-surface border border-outline-variant/80 font-mono text-[11px] text-on-surface-variant hover:border-primary-light/60 hover:text-on-surface transition-colors"
              >
                <TechIcon iconKey={tech.iconKey} className="w-3.5 h-3.5 shrink-0" />
                <span>{tech.label}</span>
              </span>
            ))}
          </ScrollStagger>

          <ScrollStagger
            variant="scale"
            stagger={0.09}
            className="grid grid-cols-2 gap-gutter-md"
          >
            {aboutContent.stats.map((stat) => (
              <div
                key={stat.id}
                data-stagger
                className="h-full rounded-lg bg-surface-container border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs hover:border-primary-light hover:-translate-y-0.5 transition-all duration-state-change ease-state-change"
              >
                <span
                  className={cn(
                    "font-headline text-title-lg",
                    stat.highlight ? "text-primary-light" : "text-on-surface",
                    stat.tabular && "tabular-nums",
                  )}
                >
                  {stat.value}
                </span>
                <span className="font-mono text-label-mono uppercase text-on-surface-muted">
                  {stat.label}
                </span>
              </div>
            ))}
          </ScrollStagger>

          <ScrollReveal variant="drop" delay={0.08}>
            <section className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <h3 className="font-title text-title-lg text-on-surface">
                {aboutContent.areasOfInterestTitle}
              </h3>
              <ScrollStagger
                variant="drop"
                stagger={0.045}
                className="flex flex-wrap gap-gutter-xs"
              >
                {aboutContent.areasOfInterest.map((area) => (
                  <span
                    key={area}
                    data-stagger
                    className="px-gutter-sm py-gutter-xs rounded-sm bg-surface border border-outline-variant font-body text-body-sm text-on-surface-variant hover:text-primary-light hover:border-primary-light/60 transition-colors"
                  >
                    {area}
                  </span>
                ))}
              </ScrollStagger>
            </section>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

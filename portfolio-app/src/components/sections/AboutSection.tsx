import { UiIcon } from "@/components/ui/Icons";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { RevealBlock } from "@/components/ui/RevealBlock";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TiltSurface } from "@/components/ui/TiltSurface";
import { aboutContent } from "@/data/about";
import { cn } from "@/lib/utils";

export function AboutSection() {
  return (
    <section className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-gutter-xl lg:py-section">
      <SectionHeader eyebrow={aboutContent.eyebrow} headline={aboutContent.headline} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: High-Readability Biography & Engineering Philosophy */}
        <RevealBlock className="lg:col-span-7 flex flex-col gap-gutter-xl">
          <article className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <UiIcon name="person" className="w-5 h-5 text-primary-light" />
              <h2 className="font-title text-title-lg text-on-surface">
                {aboutContent.journeyTitle}
              </h2>
            </div>

            {aboutContent.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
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

            <div className="pt-gutter-lg mt-gutter-sm border-t border-outline-variant flex flex-col gap-gutter-md">
              <h3 className="font-title text-title-lg text-on-surface">
                {aboutContent.philosophyTitle}
              </h3>
              <ul className="flex flex-col gap-gutter-md">
                {aboutContent.strengths.map((strength) => (
                  <li key={strength.id} className="flex items-start gap-gutter-md">
                    <UiIcon
                      name={strength.icon}
                      className="w-5 h-5 text-primary-light mt-gutter-xs"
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
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </RevealBlock>

        {/* Right Column: Engineering Visual, Verified Highlights & Areas of Interest */}
        <RevealBlock delay={0.08} className="lg:col-span-5 flex flex-col gap-gutter-lg perspective-[1000px]">
          <TiltSurface
            maxTilt={7}
            className="rounded-lg bg-surface-container border border-outline-variant p-gutter-md hud-glow hover:border-primary-light transition-colors duration-state-change ease-state-change"
          >
            <div className="relative overflow-hidden rounded bg-surface aspect-[4/3]">
              <PortfolioImage
                src={aboutContent.workspaceImageUrl}
                alt={aboutContent.workspaceImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                fallbackLabel="ENGINEERING ARCHITECTURE"
                className="object-cover"
              />
            </div>
          </TiltSurface>

          <div className="grid grid-cols-2 gap-gutter-md">
            {aboutContent.stats.map((stat) => (
              <div
                key={stat.id}
                className="rounded-lg bg-surface-container border border-outline-variant p-gutter-md flex flex-col gap-gutter-xs hover:border-primary-light transition-colors duration-state-change ease-state-change"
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
          </div>

          <section className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-lg text-on-surface">
              {aboutContent.areasOfInterestTitle}
            </h3>
            <ul className="flex flex-wrap gap-gutter-xs">
              {aboutContent.areasOfInterest.map((area) => (
                <li
                  key={area}
                  className="px-gutter-sm py-gutter-xs rounded-sm bg-surface border border-outline-variant font-body text-body-sm text-on-surface-variant"
                >
                  {area}
                </li>
              ))}
            </ul>
          </section>
        </RevealBlock>
      </div>
    </section>
  );
}

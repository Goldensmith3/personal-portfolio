import {
  ScrollReveal,
  ScrollStagger,
} from "@/components/motion/ScrollChoreography";
import { ExperienceTimelineAnimated } from "@/components/sections/ExperienceTimelineAnimated";
import { UiIcon } from "@/components/ui/Icons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { experienceContent } from "@/data/experience";

interface ExperienceSectionProps {
  headingAs?: "h1" | "h2";
}

export function ExperienceSection({
  headingAs = "h1",
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="w-full min-w-0 max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-20 md:py-28 lg:py-32 scroll-mt-24"
    >
      <SectionHeader
        eyebrow={experienceContent.eyebrow}
        headline={experienceContent.headline}
        as={headingAs}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left 7 Cols: Vertical Experience Timeline */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg min-w-0">
          <ScrollReveal variant="drop">
            <div className="flex items-center gap-gutter-sm">
              <UiIcon name="work_history" className="w-6 h-6 text-primary-light" />
              <h2 className="font-headline text-headline-md text-on-surface">
                {experienceContent.workTitle}
              </h2>
            </div>
          </ScrollReveal>

          <ExperienceTimelineAnimated experiences={experienceContent.experiences} />
        </div>

        {/* Right 5 Cols: Education & Achievements (sticky column stays clean without outer transform) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <ScrollReveal variant="drop">
              <div className="flex items-center gap-gutter-sm">
                <UiIcon name="school" className="w-6 h-6 text-primary-light" />
                <h2 className="font-headline text-headline-md text-on-surface">
                  {experienceContent.educationTitle}
                </h2>
              </div>
            </ScrollReveal>

            <ScrollStagger
              variant="drop"
              stagger={0.1}
              className="flex flex-col gap-gutter-md"
            >
              {experienceContent.education.map((edu, idx) => (
                <article
                  key={edu.id}
                  data-stagger
                  className="rounded-lg bg-surface-container border border-outline-variant p-gutter-lg flex flex-col gap-gutter-sm hover:border-primary-light transition-colors duration-state-change ease-state-change"
                >
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-label-mono uppercase text-primary-light">
                      {edu.label}
                    </span>
                    <span className="px-gutter-sm py-gutter-xs rounded-full bg-surface border border-outline-variant font-mono text-label-mono text-primary-light shrink-0 whitespace-nowrap">
                      {edu.year}
                    </span>
                  </div>
                  <h3
                    className={
                      idx === 0
                        ? "font-title text-title-lg text-on-surface"
                        : "font-body text-label-lg text-on-surface"
                    }
                  >
                    {edu.degree}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {edu.institution}
                  </p>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    {edu.details}
                  </p>
                </article>
              ))}
            </ScrollStagger>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <ScrollReveal variant="drop">
              <div className="flex items-center gap-gutter-sm">
                <UiIcon name="verified" className="w-6 h-6 text-primary-light" />
                <h2 className="font-headline text-headline-md text-on-surface">
                  {experienceContent.achievementsTitle}
                </h2>
              </div>
            </ScrollReveal>

            <ScrollStagger
              variant="scale"
              stagger={0.09}
              className="flex flex-col gap-gutter-sm"
            >
              {experienceContent.achievements.map((item) => (
                <div
                  key={item.id}
                  data-stagger
                  className="p-gutter-md rounded-lg bg-surface-container border border-outline-variant flex items-center justify-between gap-gutter-md hover:border-primary-light transition-colors duration-state-change ease-state-change"
                >
                  <div className="flex flex-col">
                    <span className="font-body text-label-lg text-on-surface">
                      {item.title}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-muted">
                      {item.issuer} — {item.year}
                    </span>
                  </div>
                  <UiIcon name="verified" className="w-5 h-5 text-primary-light shrink-0" />
                </div>
              ))}
            </ScrollStagger>
          </div>
        </div>
      </div>
    </section>
  );
}

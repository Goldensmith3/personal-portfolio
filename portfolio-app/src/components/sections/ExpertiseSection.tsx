import { ExpertiseFilterGrid } from "@/components/sections/ExpertiseFilterGrid";
import { ExpertiseOrbitalStage } from "@/components/three/ExpertiseOrbitalStage";
import { RevealBlock } from "@/components/ui/RevealBlock";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { expertiseContent } from "@/data/expertise";

export function ExpertiseSection() {
  return (
    <section className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-gutter-xl lg:py-section">
      <SectionHeader
        eyebrow={expertiseContent.eyebrow}
        headline={expertiseContent.headline}
        description={expertiseContent.description}
      />

      {/* Interactive Orbital Technology Visualization */}
      <RevealBlock className="mb-gutter-xl rounded-lg bg-surface-container border border-outline-variant p-gutter-lg md:p-gutter-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-mono uppercase text-primary-light">
              {expertiseContent.topologyEyebrow}
            </span>
            <h2 className="font-headline text-title-lg text-on-surface">
              {expertiseContent.topologyTitle}
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              {expertiseContent.topologyDescription}
            </p>
          </div>

          <div className="lg:col-span-7 flex items-center justify-center">
            <ExpertiseOrbitalStage
              centerLabel={expertiseContent.topologyBadges.center}
              topLeft={expertiseContent.topologyBadges.topLeft}
              topRight={expertiseContent.topologyBadges.topRight}
              bottomLeft={expertiseContent.topologyBadges.bottomLeft}
              bottomRight={expertiseContent.topologyBadges.bottomRight}
            />
          </div>
        </div>
      </RevealBlock>

      <ExpertiseFilterGrid categories={expertiseContent.categories} />
    </section>
  );
}

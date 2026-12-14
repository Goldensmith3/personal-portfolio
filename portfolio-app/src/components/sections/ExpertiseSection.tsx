import { ExpertiseInteractiveClient } from "@/components/sections/ExpertiseInteractiveClient";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { expertiseContent } from "@/data/expertise";

interface ExpertiseSectionProps {
  headingAs?: "h1" | "h2";
}

export function ExpertiseSection({ headingAs = "h1" }: ExpertiseSectionProps) {
  return (
    <section
      id="expertise"
      className="w-full min-w-0 max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-20 md:py-28 lg:py-32 scroll-mt-24"
    >
      <SectionHeader
        eyebrow={expertiseContent.eyebrow}
        headline={expertiseContent.headline}
        description={expertiseContent.description}
        as={headingAs}
      />

      <ExpertiseInteractiveClient content={expertiseContent} />
    </section>
  );
}

import { AboutSection } from "@/components/sections/AboutSection";
import { ArchitectureLabSection } from "@/components/sections/ArchitectureLabSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SectionDivider } from "@/components/ui/SectionDivider";

export default function HomePage() {
  return (
    <main className="flex-1 flex flex-col">
      <HeroSection inPageAnchors />

      <SectionDivider label="01 → 02 // ABOUT" />
      <AboutSection headingAs="h2" />

      <SectionDivider label="02 → 03 // TECHNICAL ARSENAL" />
      <ExpertiseSection headingAs="h2" />

      <SectionDivider label="03 → 04 // ARCHITECTURE LAB" />
      <ArchitectureLabSection />

      <SectionDivider label="04 → 05 // CASE STUDIES" />
      <ProjectsSection headingAs="h2" />

      <SectionDivider label="05 → 06 // EXPERIENCE & EDUCATION" />
      <ExperienceSection headingAs="h2" />

      <SectionDivider label="06 → 07 // CONNECT" />
      <ContactSection headingAs="h2" />
    </main>
  );
}

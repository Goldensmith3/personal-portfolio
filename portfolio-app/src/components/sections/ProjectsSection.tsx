import { ProjectsShowcaseInteractive } from "@/components/sections/ProjectsShowcaseInteractive";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { projectsContent } from "@/data/projects";

interface ProjectsSectionProps {
  headingAs?: "h1" | "h2";
}

export function ProjectsSection({ headingAs = "h1" }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="w-full max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-20 md:py-28 lg:py-32 flex flex-col gap-gutter-xl scroll-mt-24 overflow-x-clip"
    >
      <SectionHeader
        eyebrow={projectsContent.eyebrow}
        headline={projectsContent.headline}
        description={projectsContent.description}
        as={headingAs}
      />

      <ProjectsShowcaseInteractive
        projects={projectsContent.projects}
        academicSectionTitle={projectsContent.academicSectionTitle}
        academicProjects={projectsContent.academicProjects}
      />
    </section>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudySection } from "@/components/sections/CaseStudySection";
import { getProjectBySlug, projectsContent } from "@/data/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsContent.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  return {
    title: project ? `${project.title} — Case Study` : "Project Case Study",
  };
}

export default async function ProjectCaseStudyPage(
  props: PageProps<"/projects/[slug]">,
) {
  const { slug } = await props.params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  return (
    <main className="flex-1">
      <CaseStudySection project={project} />
    </main>
  );
}

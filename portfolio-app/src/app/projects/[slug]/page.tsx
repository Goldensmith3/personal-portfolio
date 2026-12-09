import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CaseStudySection } from "@/components/sections/CaseStudySection";
import { getProjectBySlug, projectsContent } from "@/data/projects";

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

async function ResolvedCaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  return <CaseStudySection project={project} />;
}

function CaseStudyFallback() {
  return (
    <div className="max-w-4xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-gutter-xl lg:py-section flex flex-col gap-gutter-lg">
      <div className="h-6 w-48 rounded bg-surface-container animate-pulse" />
      <div className="h-10 w-3/4 rounded bg-surface-container animate-pulse" />
      <div className="aspect-video w-full rounded-lg bg-surface-container border border-outline-variant animate-pulse" />
    </div>
  );
}

export default function ProjectCaseStudyPage(
  props: PageProps<"/projects/[slug]">,
) {
  return (
    <main className="flex-1">
      <Suspense fallback={<CaseStudyFallback />}>
        <ResolvedCaseStudy params={props.params} />
      </Suspense>
    </main>
  );
}

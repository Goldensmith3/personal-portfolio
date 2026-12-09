import type { Metadata } from "next";
import { ProjectsSection } from "@/components/sections/ProjectsSection";

export const metadata: Metadata = {
  title: "Featured Projects",
};

export default function ProjectsPage() {
  return (
    <main className="flex-1">
      <ProjectsSection />
    </main>
  );
}

import type { Metadata } from "next";
import { ExperienceSection } from "@/components/sections/ExperienceSection";

export const metadata: Metadata = {
  title: "Experience & Education",
};

export default function ExperiencePage() {
  return (
    <main className="flex-1">
      <ExperienceSection />
    </main>
  );
}

import type { Metadata } from "next";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";

export const metadata: Metadata = {
  title: "Technical Expertise",
};

export default function ExpertisePage() {
  return (
    <main className="flex-1">
      <ExpertiseSection />
    </main>
  );
}

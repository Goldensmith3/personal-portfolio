import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";

export const metadata: Metadata = {
  title: "About Me",
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <AboutSection />
    </main>
  );
}

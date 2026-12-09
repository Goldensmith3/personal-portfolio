import type { AboutContent } from "@/types/portfolio";

export const aboutContent: AboutContent = {
  eyebrow: "02 // ABOUT ME",
  headline: "Engineering with architectural clarity and long-term reliability.",
  journeyTitle: "Professional Background & Journey",
  paragraphs: [
    "[Editable Placeholder: Lead summary introducing your focus as a software engineer building resilient backend services and modern web platforms.]",
    "[Editable Placeholder: Describe your software engineering background, how you started building systems, and the progression of your career across backend, full-stack, or cloud-native environments.]",
    "[Editable Placeholder: Highlight your core technical interests—such as distributed backend services, data-intensive APIs, caching architectures, and modern frontend engineering.]",
  ],
  philosophyTitle: "Professional Strengths & Philosophy",
  strengths: [
    {
      id: "philosophy",
      icon: "architecture",
      title: "Engineering Philosophy",
      description:
        "[Editable Placeholder: Share your principles around clean code, observability, fault tolerance, and maintainable system boundaries.]",
    },
    {
      id: "highlights",
      icon: "military_tech",
      title: "Career Highlights",
      description:
        "[Editable Placeholder: Add 2–3 verified milestones, key system launches, or cross-functional leadership contributions.]",
    },
  ],
  workspaceImageUrl: "/images/about-workspace-placeholder.svg",
  workspaceImageAlt: "Placeholder engineering workspace visual for [YOUR FULL NAME]",
  stats: [
    {
      id: "years",
      value: "[X]+",
      label: "Years Experience",
      highlight: true,
      tabular: true,
    },
    {
      id: "systems",
      value: "[X]+",
      label: "Production Systems",
      tabular: true,
    },
    {
      id: "tech",
      value: "[X]",
      label: "Core Technologies",
      tabular: true,
    },
    {
      id: "city",
      value: "[CITY]",
      label: "Base Location",
      highlight: true,
    },
  ],
};

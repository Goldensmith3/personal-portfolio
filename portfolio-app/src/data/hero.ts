import { siteProfile } from "@/data/site";
import type { HeroContent } from "@/types/portfolio";

export const heroContent: HeroContent = {
  eyebrow: "SOFTWARE ENGINEERING // SYSTEMS & TECHNOLOGY",
  headlineWords: [
    { text: "Engineering" },
    { text: "Scalable" },
    { text: "Systems.", breakAfter: true },
    { text: "Building" },
    { text: "What" },
    { text: "Comes", accent: true },
    { text: "Next.", accent: true },
  ],
  description: siteProfile.tagline,
  primaryCtaLabel: "Explore My Work",
  primaryCtaHref: "/projects",
  secondaryCtaLabel: "Let's Connect",
  secondaryCtaHref: "#lets-build",
  resumeCtaLabel: "Download Resume",
};

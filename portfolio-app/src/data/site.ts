import type { NavItem, SiteProfile } from "@/types/portfolio";

export const siteProfile: SiteProfile = {
  monogram: "SE",
  fullName: "[YOUR FULL NAME]",
  role: "Software Engineer",
  tagline:
    "I specialize in designing and developing modern software applications, scalable backend systems and efficient digital solutions.",
  footerSubtitle: "Software Engineer — Scalable Systems & Modern Web",
  footerTagline: "ENGINEERED WITH PRECISION",
  copyrightYear: 2026,
  email: "[your.email@domain.com]",
  statusLabel: "ONLINE",
  techFocusLabel: "SYS.ARCH // BACKEND & CLOUD",
  resumeHref: "#resume",
  portraitUrl: "/images/hero-portrait-placeholder.svg",
  portraitAlt: "Placeholder portrait visual for [YOUR FULL NAME], Software Engineer",
  socialLinks: [
    { label: "GitHub", href: "https://github.com", kind: "github" },
    { label: "LinkedIn", href: "https://linkedin.com", kind: "linkedin" },
  ],
};

export const primaryNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Expertise", href: "/expertise" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
];

import type { NavItem, SiteProfile } from "@/types/portfolio";

export const siteProfile: SiteProfile = {
  monogram: "GS",
  fullName: "Golden Smith",
  role: "Software Engineer",
  location: "Tirunelveli, India",
  tagline:
    "I design and engineer intelligent software solutions, scalable backend architectures and modern digital experiences. Focused on transforming complex technical challenges into reliable, high-performance products through thoughtful engineering and continuous innovation.",
  footerSubtitle: "Software Engineer — Java, Backend Architecture & Distributed Systems",
  footerTagline: "SOFTWARE ENGINEERING // SYSTEMS & TECHNOLOGY",
  copyrightYear: 2026,
  email: "smithgolden3@gmail.com",
  statusLabel: "AVAILABLE",
  availabilityLabel: "Open to Meaningful Opportunities",
  techFocusLabel: "JAVA ENGINEERING / BACKEND ARCHITECTURE / DISTRIBUTED SYSTEMS",
  resumeAvailable: false,
  resumeHref: "/resume.pdf",
  resumeDownloadFilename: "Golden-Smith-Resume.pdf",
  portraitUrl: "/images/profile-photo.jpg",
  portraitFallbackUrl: "/images/hero-portrait-placeholder.svg",
  portraitAlt: "Portrait of Golden Smith, Software Engineer",
  socialLinks: [
    {
      label: "GitHub",
      href: "https://github.com/Goldensmith3",
      kind: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/golden-smith-40264224a/",
      kind: "linkedin",
    },
  ],
};

export const primaryNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Expertise", href: "/expertise" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
];

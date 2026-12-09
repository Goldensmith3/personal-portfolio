import { siteProfile } from "@/data/site";
import type { AboutContent } from "@/types/portfolio";

export const aboutContent: AboutContent = {
  eyebrow: "02 // ABOUT ME",
  headline: "Beyond Code. Engineering Impact.",
  journeyTitle: "Who I Am & Engineering Focus",
  paragraphs: [
    "I am Golden Smith, a Software Engineer driven by the challenge of turning complex ideas into scalable, reliable and thoughtfully engineered software.",
    "My engineering focus lies at the intersection of backend development, enterprise application architecture, distributed systems and modern web technologies. I work with technologies such as Java, Spring Boot, REST APIs, relational databases, distributed caching and cloud-integrated services to develop software that addresses real-world business challenges.",
    "I approach engineering with a strong emphasis on architecture, performance, maintainability and technical precision. From designing modular backend services to optimizing data-intensive workflows, I enjoy understanding problems at their core and building solutions that remain dependable as systems evolve.",
    "Beyond backend engineering, I explore modern frontend technologies and interactive digital experiences, combining technical functionality with considered design.",
  ],
  philosophyTitle: "Engineering Philosophy & Vision",
  strengths: [
    {
      id: "philosophy",
      icon: "architecture",
      title: "Engineering Philosophy",
      subtitle: "Think Architecturally. Engineer Precisely. Build for Scale.",
      description:
        "I believe exceptional software is created through a balance of thoughtful architecture, clean implementation, performance optimization and continuous improvement. My goal is not simply to build applications that work, but to engineer solutions that are maintainable, resilient and ready for what comes next.",
    },
    {
      id: "looking-ahead",
      icon: "military_tech",
      title: "Looking Ahead",
      description:
        "I am continuously expanding my engineering capabilities, exploring emerging technologies and strengthening my understanding of scalable software architecture. My ambition is to contribute to impactful engineering teams, solve challenging technical problems and build software that creates lasting value.",
    },
  ],
  areasOfInterestTitle: "Areas of Interest",
  areasOfInterest: [
    "Enterprise Software Engineering",
    "Backend Architecture and API Engineering",
    "Distributed Systems and Caching",
    "Database Engineering and Optimization",
    "Cloud-Native Application Development",
    "System Integration and Automation",
    "Modern Web Engineering",
  ],
  workspaceImageUrl: "/images/about-workspace-placeholder.svg",
  workspaceImageAlt: "Engineering architecture and workstation visual for Golden Smith",
  stats: [
    {
      id: "degree",
      value: "B.E. CSE",
      label: "2022 – 2026 · Rohini College",
      highlight: true,
    },
    {
      id: "focus",
      value: "Java / Spring",
      label: "Primary Backend Stack",
    },
    {
      id: "domains",
      value: "6 Domains",
      label: "Full-Stack & Cloud Arsenal",
      tabular: true,
    },
    {
      id: "city",
      value: siteProfile.location,
      label: "Base Location",
      highlight: true,
    },
  ],
};

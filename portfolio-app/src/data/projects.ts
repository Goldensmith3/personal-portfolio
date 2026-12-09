import type { ProjectsContent } from "@/types/portfolio";

export const projectsContent: ProjectsContent = {
  eyebrow: "04 // FEATURED ENGINEERING CASE STUDIES",
  headline: "Architectural case studies and digital engineering.",
  description:
    "Each featured project is documented as an engineering case study covering system architecture, design decisions, personal vs. team scope, and non-proprietary outcomes.",
  projects: [
    {
      slug: "enterprise-price-engine",
      codeLabel: "01 // PROFESSIONAL ENGINEERING PROJECT",
      badgeLabel: "Professional Engineering Project",
      title: "Enterprise Price Engine",
      summary:
        "An enterprise-oriented pricing platform involving dynamic price determination, promotion processing, data integration and distributed caching.",
      imageUrl: "/images/project-price-engine.svg",
      imageAlt: "Enterprise Price Engine architecture visualization",
      techStack: [
        "Java",
        "Spring Boot",
        "SQL Server",
        "Valkey",
        "Elasticsearch",
      ],
      roleAndContributions:
        "Contributed to backend service engineering with Java and Spring Boot across pricing workflows, data integration, and cache/search coordination.",
      challengesAndArchitecture:
        "Balancing relational data consistency in SQL Server with low-latency read paths powered by Valkey caching and Elasticsearch lookup.",
      liveProjectHref: "",
      caseStudy: {
        categoryLabel: "CASE STUDY 01 // PROFESSIONAL ENGINEERING PROJECT",
        title: "Enterprise Price Engine",
        overview:
          "The Enterprise Price Engine is a backend-focused pricing platform designed to evaluate dynamic pricing rules, promotion logic, and catalog-level price resolution while integrating relational persistence with distributed caching and search indexing.",
        businessContext:
          "Enterprise catalog ecosystems rely on accurate, timely price and promotion resolution across multiple downstream consumers. Centralizing pricing computation helps keep pricing behavior consistent across channels while separating transactional storage from read-heavy query paths.",
        problemDefinition:
          "Evaluating multi-layered pricing and promotion rules directly against primary relational tables under frequent read workloads creates contention and slows response times. At the same time, introducing caching and search layers requires careful coordination so updated pricing data propagates reliably.",
        engineeringObjectives: [
          "Separate transactional pricing persistence from low-latency read and search paths.",
          "Structure modular Java and Spring Boot services with clear domain boundaries.",
          "Support dynamic price determination and promotion evaluation through maintainable APIs.",
          "Coordinate relational storage, Valkey caching, and Elasticsearch indexing cleanly.",
        ],
        architectureDescription:
          "Modular backend topology connecting API ingress, Java/Spring Boot pricing services, Valkey distributed caching, Elasticsearch search indexing, and Microsoft SQL Server persistence. Select any node to inspect its architectural responsibility.",
        architectureNodes: [
          {
            id: "gateway",
            layerLabel: "INGRESS",
            title: "REST API Layer",
            subtitle: "Validation & Routing",
            description:
              "REST API Layer — Exposes structured pricing and promotion lookup endpoints with input validation and predictable contracts.",
          },
          {
            id: "compute",
            layerLabel: "CORE SERVICE",
            title: "Pricing Engine",
            subtitle: "Java / Spring Boot",
            description:
              "Pricing Engine — Executes modular pricing determination, promotion processing, and service orchestration.",
            highlight: true,
          },
          {
            id: "cache",
            layerLabel: "CACHE & SEARCH",
            title: "Valkey & Elasticsearch",
            subtitle: "Low-Latency Reads",
            description:
              "Valkey & Elasticsearch — Accelerates hot pricing lookups via distributed in-memory caching and supports indexed search queries.",
          },
          {
            id: "store",
            layerLabel: "PERSISTENCE",
            title: "SQL Server",
            subtitle: "Relational Source",
            description:
              "SQL Server — Acts as the authoritative relational data store for pricing records, promotion definitions, and integration state.",
          },
        ],
        techGroups: [
          {
            label: "Backend & API",
            itemsText: "Java, Spring Boot, REST API Engineering, Maven",
          },
          {
            label: "Data, Cache & Search",
            itemsText: "Microsoft SQL Server, Valkey, Elasticsearch",
          },
          {
            label: "Cloud & Tooling",
            itemsText: "Microsoft Azure, Docker, Git, Postman",
          },
        ],
        personalContributions: [
          "Developed and maintained Java and Spring Boot backend components supporting pricing workflows and API endpoints.",
          "Implemented structured data processing and integration logic connecting relational records with caching and search layers.",
          "Tested and verified API contracts, edge-case payloads, and service behavior using Postman and local containerized workflows.",
        ],
        teamContributions: [
          "Collaborated with the broader engineering team on overall domain architecture, relational schema conventions, and shared service integration.",
          "Participated in code reviews, requirement refinement, and cross-component debugging across backend and infrastructure boundaries.",
        ],
        technicalChallenges:
          "Coordinating updates across SQL Server, Valkey, and Elasticsearch without serving stale pricing or promotion states, while keeping pricing calculation logic modular as business rules evolved.",
        solutionsAndDesignDecisions:
          "Separated domain calculation services from persistence and cache-access adapters, enforced explicit cache-refresh boundaries on data updates, and kept API request/response models cleanly typed and decoupled from internal storage schemas.",
        performanceAndReliability:
          "Offloading frequent lookup paths to Valkey and structured search queries to Elasticsearch reduced unnecessary pressure on SQL Server, while defensive validation and structured exception handling improved predictable failure behavior.",
        verifiedOutcomes:
          "Delivered modular, maintainable backend services capable of supporting dynamic price determination, promotion evaluation, and synchronized data integration across relational, cache, and search layers.",
        keyLearnings:
          "Reinforced the importance of clear service boundaries, thoughtful cache invalidation strategies, and designing backend APIs that remain straightforward to test, debug, and evolve.",
      },
    },
    {
      slug: "kalphoenix-technology-website",
      codeLabel: "02 // WEB ENGINEERING & DIGITAL EXPERIENCE",
      badgeLabel: "Web Case Study",
      title: "Kalphoenix Technology",
      summary:
        "A modern digital experience concept for an IT solutions provider, focused on brand identity, service presentation and interactive user experience.",
      imageUrl: "/images/project-kalphoenix.svg",
      imageAlt: "Kalphoenix Technology digital experience preview",
      techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      roleAndContributions:
        "Designed and engineered the frontend architecture, responsive component system, and interactive user experience using Next.js, React, TypeScript, and Tailwind CSS.",
      challengesAndArchitecture:
        "Balancing expressive modern visual presentation and smooth motion with responsive layouts, accessible semantics, and fast initial page delivery.",
      liveProjectHref: "",
      caseStudy: {
        categoryLabel: "CASE STUDY 02 // WEB ENGINEERING & DIGITAL EXPERIENCE",
        title: "Kalphoenix Technology",
        overview:
          "Kalphoenix Technology is a modern web platform concept crafted for an IT solutions provider, designed to present technical services, brand identity, and engineering credibility through a cohesive, interactive frontend experience.",
        businessContext:
          "Technology consulting and IT solution providers need digital touchpoints that immediately communicate engineering maturity, clarity of services, and modern product standards to prospective clients and partners.",
        problemDefinition:
          "Many corporate IT websites feel cluttered or generic, obscuring service value behind dense copy or inconsistent layouts that degrade across mobile viewports and slow down under heavy client-side assets.",
        engineeringObjectives: [
          "Build a clean, type-safe Next.js App Router and React component architecture.",
          "Establish a consistent Tailwind CSS design-token system for typography, spacing, and contrast.",
          "Deliver smooth, accessible interactive transitions with reduced-motion support.",
          "Keep service presentation structured, scannable, and responsive across screen sizes.",
        ],
        architectureDescription:
          "Component-driven Next.js frontend architecture combining server-rendered routes, modular React UI primitives, and Tailwind CSS design tokens. Select any node to inspect its role.",
        architectureNodes: [
          {
            id: "routing",
            layerLabel: "ROUTING & SSR",
            title: "Next.js App Router",
            subtitle: "Server-First Pages",
            description:
              "Next.js App Router — Handles route structure, metadata generation, and optimized server/client component boundaries.",
            highlight: true,
          },
          {
            id: "components",
            layerLabel: "UI ARCHITECTURE",
            title: "React & TypeScript",
            subtitle: "Typed Primitives",
            description:
              "React & TypeScript — Provides modular, strongly typed section and card components for consistent service presentation.",
          },
          {
            id: "tokens",
            layerLabel: "DESIGN SYSTEM",
            title: "Tailwind CSS Tokens",
            subtitle: "Responsive Grids",
            description:
              "Tailwind CSS Tokens — Enforces visual hierarchy, controlled spacing, accessible contrast, and adaptive mobile-to-desktop layouts.",
          },
          {
            id: "assets",
            layerLabel: "OPTIMIZATION",
            title: "Media & Motion",
            subtitle: "Accessible UX",
            description:
              "Media & Motion — Combines optimized asset loading with restrained transitions that respect prefers-reduced-motion.",
          },
        ],
        techGroups: [
          {
            label: "Frontend Framework",
            itemsText: "Next.js, React, TypeScript",
          },
          {
            label: "Styling & Layout",
            itemsText: "Tailwind CSS, Responsive Grid & Token System",
          },
          {
            label: "Development Tooling",
            itemsText: "Visual Studio Code, Git, ESLint",
          },
        ],
        personalContributions: [
          "Architected the Next.js and TypeScript component structure and centralized content models.",
          "Designed and implemented responsive service presentation sections, navigation patterns, and interactive UI states.",
          "Configured typography hierarchy, dark-mode contrast, and layout spacing with Tailwind CSS.",
        ],
        teamContributions: [
          "Independent digital experience concept focused on end-to-end frontend architecture, brand alignment, and UI engineering.",
        ],
        technicalChallenges:
          "Ensuring rich visual polish and interactive sections remain fast, legible, and uncluttered on mobile devices without shipping excessive client-side JavaScript.",
        solutionsAndDesignDecisions:
          "Kept layout shells and static content server-rendered where possible, isolated interactive elements into focused client components, and used a disciplined spacing and typography scale to maintain visual clarity.",
        performanceAndReliability:
          "Static route generation, strict TypeScript checking, and semantic HTML structure help maintain predictable rendering, clean accessibility, and low layout shift across viewports.",
        verifiedOutcomes:
          "Produced a cohesive, responsive web experience concept demonstrating strong brand presentation, structured service storytelling, and clean Next.js engineering practices.",
        keyLearnings:
          "Strengthened practical judgment around balancing visual craft with restraint—ensuring animations, typography, and component boundaries serve clarity and usability first.",
      },
    },
  ],
  academicSectionTitle: "Academic & Exploratory Engineering Projects",
  academicProjects: [
    {
      id: "retinitis-pigmentosa-dl",
      title: "Retinitis Pigmentosa Detection System Using Deep Learning",
      period: "April 2026",
      category: "ACADEMIC CAPSTONE // DEEP LEARNING",
      summary:
        "Computer Science engineering project focused on automated retinal image analysis to assist in detecting Retinitis Pigmentosa using deep learning workflows.",
      highlights: [
        "Explored deep learning image classification pipelines for medical screening support.",
        "Developed as part of B.E. Computer Science academic engineering curriculum.",
      ],
    },
    {
      id: "heartbeat-sensor",
      title: "Heartbeat Sensor (Mini Project)",
      period: "November 2024",
      category: "ACADEMIC MINI PROJECT // EMBEDDED & SIGNAL BASICS",
      summary:
        "Hardware-software mini project built to capture and monitor pulse readings in real time.",
      highlights: [
        "Practiced sensor signal acquisition, input handling, and basic monitoring logic.",
        "Delivered as an academic mini project during B.E. Computer Science.",
      ],
    },
  ],
};

export function getProjectBySlug(slug: string) {
  return projectsContent.projects.find((project) => project.slug === slug);
}

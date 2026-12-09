import type { ProjectsContent } from "@/types/portfolio";

export const projectsContent: ProjectsContent = {
  eyebrow: "04 // FEATURED PROJECTS",
  headline: "Engineered systems and production web platforms.",
  projects: [
    {
      slug: "enterprise-price-engine",
      codeLabel: "PROJECT 01 // ENTERPRISE BACKEND",
      title: "Enterprise Price Engine",
      summary:
        "[Editable Placeholder: Summarize the Enterprise Price Engine's purpose—real-time pricing calculation, rule evaluation, and high-throughput catalog indexing.]",
      imageUrl: "/images/project-price-engine.svg",
      imageAlt: "Enterprise Price Engine architecture visualization",
      techStack: [
        "Java 21",
        "Spring Boot",
        "SQL Server",
        "Valkey",
        "Elasticsearch",
      ],
      roleAndContributions:
        "[Editable Placeholder: Your role and core backend engineering contributions.]",
      challengesAndArchitecture:
        "[Editable Placeholder: Key caching/search synchronization challenges and architectural highlights.]",
      liveProjectHref: "#live-project-1",
      caseStudy: {
        categoryLabel: "CASE STUDY // [ENTERPRISE BACKEND]",
        title: "Enterprise Price Engine",
        overview:
          "[Editable Placeholder: High-level summary of the project, business context, your role, and delivery timeline.]",
        problemStatement:
          "[Editable Placeholder: Core technical bottlenecks, legacy limitations, or user/system requirements that motivated the build.]",
        architectureDescription:
          "[Editable Placeholder: System topology, service boundaries, and data flow between persistence, caching, and search layers. Select any node to inspect its role.]",
        architectureNodes: [
          {
            id: "gateway",
            layerLabel: "INGRESS",
            title: "API Gateway",
            subtitle: "Auth & Routing",
            description:
              "API Gateway — Handles TLS termination, token verification, and rate-limited request routing.",
          },
          {
            id: "compute",
            layerLabel: "COMPUTE",
            title: "Core Service",
            subtitle: "Java / Spring Boot",
            description:
              "Core Service — Executes domain business logic, concurrency control, and downstream orchestration.",
            highlight: true,
          },
          {
            id: "cache",
            layerLabel: "CACHE & INDEX",
            title: "Valkey & Search",
            subtitle: "Low-Latency Read",
            description:
              "Valkey & Search — Serves hot-path reads and indexed full-text queries with TTL invalidation.",
          },
          {
            id: "store",
            layerLabel: "PERSISTENCE",
            title: "Primary Store",
            subtitle: "SQL Server / ACID",
            description:
              "Primary Store — Enforces ACID transactional writes, relational integrity, and audit history.",
          },
        ],
        technicalImplementation:
          "[Editable Placeholder: Key frameworks, API contracts, concurrency patterns, or frontend state management details.]",
        engineeringChallenges:
          "[Editable Placeholder: Hardest edge cases, consistency constraints, or scaling hurdles encountered.]",
        architecturalSolutions:
          "[Editable Placeholder: Concrete architectural and code-level solutions implemented to resolve each challenge.]",
        verifiedOutcomes:
          "[Editable Placeholder: Verified outcomes, operational improvements, and key engineering takeaways.]",
        techGroups: [
          {
            label: "Backend & API",
            itemsText:
              "[Editable: Java 21, Spring Boot, Spring Security, REST APIs]",
          },
          {
            label: "Data & Caching",
            itemsText: "[Editable: SQL Server, Valkey, Elasticsearch]",
          },
          {
            label: "Infrastructure",
            itemsText: "[Editable: Azure, Docker, CI/CD]",
          },
        ],
      },
    },
    {
      slug: "kalphoenix-technology-website",
      codeLabel: "PROJECT 02 // WEB PLATFORM",
      title: "Kalphoenix Technology Website",
      summary:
        "[Editable Placeholder: Describe the Kalphoenix Technology Website—modern brand presence, responsive component architecture, and performance-focused frontend delivery.]",
      imageUrl: "/images/project-kalphoenix.svg",
      imageAlt: "Kalphoenix Technology Website interface preview",
      techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      roleAndContributions:
        "[Editable Placeholder: Your frontend architecture, UI engineering, and deployment contributions.]",
      challengesAndArchitecture:
        "[Editable Placeholder: Key SSR/SSG optimization challenges and reusable design-system highlights.]",
      liveProjectHref: "#live-project-2",
      caseStudy: {
        categoryLabel: "CASE STUDY // [WEB PLATFORM]",
        title: "Kalphoenix Technology Website",
        overview:
          "[Editable Placeholder: High-level summary of the Kalphoenix Technology Website, business goals, your role, and delivery timeline.]",
        problemStatement:
          "[Editable Placeholder: Core UX, performance, or content-architecture challenges that motivated the platform build.]",
        architectureDescription:
          "[Editable Placeholder: Component hierarchy, rendering strategy, and asset delivery pipeline. Select any node to inspect its role.]",
        architectureNodes: [
          {
            id: "edge",
            layerLabel: "EDGE",
            title: "CDN & Edge Routing",
            subtitle: "Static & Cached",
            description:
              "CDN & Edge Routing — Serves pre-rendered routes and immutable static assets close to users.",
          },
          {
            id: "app",
            layerLabel: "RENDER",
            title: "Next.js App Router",
            subtitle: "React / TypeScript",
            description:
              "Next.js App Router — Coordinates server components, metadata generation, and modular UI composition.",
            highlight: true,
          },
          {
            id: "ui",
            layerLabel: "DESIGN SYSTEM",
            title: "Tailwind UI Kit",
            subtitle: "Responsive Tokens",
            description:
              "Tailwind UI Kit — Enforces consistent typography, spacing, dark-mode contrast, and accessible controls.",
          },
          {
            id: "delivery",
            layerLabel: "DELIVERY",
            title: "CI/CD Pipeline",
            subtitle: "Automated Checks",
            description:
              "CI/CD Pipeline — Runs typechecking, linting, and production builds prior to deployment.",
          },
        ],
        technicalImplementation:
          "[Editable Placeholder: Key React/Next.js patterns, type-safe component primitives, and responsive layout engineering.]",
        engineeringChallenges:
          "[Editable Placeholder: Hardest layout responsiveness, bundle-size, or motion-accessibility hurdles encountered.]",
        architecturalSolutions:
          "[Editable Placeholder: Concrete component abstractions and optimization steps implemented to resolve each challenge.]",
        verifiedOutcomes:
          "[Editable Placeholder: Verified performance, maintainability, and delivery outcomes.]",
        techGroups: [
          {
            label: "Frontend Core",
            itemsText: "[Editable: React, Next.js, TypeScript]",
          },
          {
            label: "Styling & Motion",
            itemsText: "[Editable: Tailwind CSS, Responsive Design Tokens]",
          },
          {
            label: "Tooling & Deploy",
            itemsText: "[Editable: ESLint, Git, CI/CD]",
          },
        ],
      },
    },
  ],
};

export function getProjectBySlug(slug: string) {
  return projectsContent.projects.find((project) => project.slug === slug);
}

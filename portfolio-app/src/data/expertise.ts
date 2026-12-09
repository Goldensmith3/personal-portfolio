import type { ExpertiseContent } from "@/types/portfolio";

export const expertiseContent: ExpertiseContent = {
  eyebrow: "03 // TECHNICAL ARSENAL",
  headline: "Core technologies across backend, web, data, and cloud.",
  description:
    "Technologies and engineering tools I work with to design modular backend services, structured data layers, distributed caching, enterprise integrations, and modern web interfaces.",
  topologyEyebrow: "3D TECH UNIVERSE // INTERACTIVE ECOSYSTEM",
  topologyTitle: "Connected engineering architecture.",
  topologyDescription:
    "Select or inspect any orbiting technology node to view its engineering role and project context across Java/Spring Boot, relational SQL, Valkey/Redis caching, Elasticsearch, Azure, and React/Next.js.",
  topologyBadges: {
    center: "GS CORE",
    topLeft: "Java / Spring Boot",
    topRight: "Next.js / TypeScript",
    bottomLeft: "Valkey / Elasticsearch",
    bottomRight: "Azure / SQL Server",
  },
  categories: [
    {
      id: "backend",
      indexLabel: "01 / BACKEND ENGINEERING",
      filterLabel: "Backend",
      title: "Backend Engineering",
      description:
        "Modular JVM services, Spring ecosystem application design, ORM persistence, and contract-driven RESTful APIs.",
      items: [
        {
          id: "java",
          name: "Java",
          description:
            "Core Java fundamentals, object-oriented design, exception handling, and enterprise backend services.",
          isCore: true,
          iconKey: "java",
          projectSlug: "enterprise-price-engine",
          projectLabel: "Enterprise Price Engine",
        },
        {
          id: "spring-boot",
          name: "Spring Boot",
          description:
            "Production service architecture, dependency injection, configuration management, and modular API layers.",
          isCore: true,
          iconKey: "spring-boot",
          projectSlug: "enterprise-price-engine",
          projectLabel: "Enterprise Price Engine",
        },
        {
          id: "spring-mvc",
          name: "Spring MVC",
          description:
            "Controller routing, request validation, structured HTTP responses, and clean REST endpoint layers.",
          iconKey: "spring-mvc",
          projectSlug: "enterprise-price-engine",
          projectLabel: "Enterprise Price Engine",
        },
        {
          id: "spring-jpa",
          name: "Spring Data JPA",
          description:
            "Repository abstractions, query composition, and clean domain-to-relational persistence boundaries.",
          iconKey: "spring-jpa",
          projectSlug: "enterprise-price-engine",
          projectLabel: "Enterprise Price Engine",
        },
        {
          id: "hibernate",
          name: "Hibernate",
          description:
            "ORM entity mapping, relational associations, and managed transactional persistence workflows.",
          iconKey: "hibernate",
        },
        {
          id: "rest-apis",
          name: "REST APIs",
          description:
            "Clean resource endpoints, structured payload validation, and reliable service-to-service integration.",
          isCore: true,
          iconKey: "rest-apis",
          projectSlug: "enterprise-price-engine",
          projectLabel: "Enterprise Price Engine",
        },
        {
          id: "maven",
          name: "Maven",
          description:
            "Dependency management, project lifecycle automation, and consistent JVM builds.",
          iconKey: "maven",
          fullSpan: true,
          projectSlug: "enterprise-price-engine",
          projectLabel: "Enterprise Price Engine",
        },
      ],
    },
    {
      id: "frontend",
      indexLabel: "02 / FRONTEND DEVELOPMENT",
      filterLabel: "Frontend",
      title: "Frontend Development",
      description:
        "Type-safe web interfaces, reusable component systems, responsive styling, and smooth scroll choreography.",
      items: [
        {
          id: "react",
          name: "React",
          description:
            "Component-based UI architecture, hooks, state management, and clean composition.",
          isCore: true,
          iconKey: "react",
          projectSlug: "kalphoenix-technology-website",
          projectLabel: "Kalphoenix Technology",
        },
        {
          id: "nextjs",
          name: "Next.js",
          description:
            "App Router architecture, server and client rendering, metadata, and performance-focused delivery.",
          isCore: true,
          iconKey: "nextjs",
          projectSlug: "kalphoenix-technology-website",
          projectLabel: "Kalphoenix Technology",
        },
        {
          id: "typescript",
          name: "TypeScript",
          description:
            "Strict type modeling, domain interfaces, and safer frontend-to-API integration.",
          isCore: true,
          iconKey: "typescript",
          projectSlug: "kalphoenix-technology-website",
          projectLabel: "Kalphoenix Technology",
        },
        {
          id: "javascript",
          name: "JavaScript",
          description:
            "Modern ES6+ language patterns, asynchronous flows, and interactive browser behavior.",
          iconKey: "javascript",
        },
        {
          id: "tailwind-css",
          name: "Tailwind CSS",
          description:
            "Token-driven utility styling, responsive layouts, and refined dark-mode visual systems.",
          iconKey: "tailwind",
          projectSlug: "kalphoenix-technology-website",
          projectLabel: "Kalphoenix Technology",
        },
        {
          id: "html5",
          name: "HTML5",
          description:
            "Semantic document structure, accessible landmarks, and standards-compliant markup.",
          iconKey: "html5",
        },
        {
          id: "css3",
          name: "CSS3",
          description:
            "Responsive grids, custom properties, perspective transforms, and hardware-accelerated transitions.",
          iconKey: "css3",
        },
        {
          id: "gsap",
          name: "GSAP",
          description:
            "ScrollTrigger choreography, coordinated timeline sequences, and smooth viewport-driven reveals.",
          iconKey: "gsap",
        },
      ],
    },
    {
      id: "database",
      indexLabel: "03 / DATABASE AND SEARCH",
      filterLabel: "Database & Search",
      title: "Database and Search",
      description:
        "Relational schema design, SQL querying, referential integrity, and distributed full-text search indexing.",
      items: [
        {
          id: "sql-server",
          name: "Microsoft SQL Server",
          description:
            "Enterprise relational data persistence, structured queries, and transactional consistency.",
          isCore: true,
          iconKey: "sql-server",
          projectSlug: "enterprise-price-engine",
          projectLabel: "Enterprise Price Engine",
        },
        {
          id: "sql",
          name: "SQL",
          description:
            "Relational database design, primary/foreign key constraints, data normalization, and structured queries.",
          isCore: true,
          iconKey: "sql",
          projectSlug: "enterprise-price-engine",
          projectLabel: "Enterprise Price Engine",
        },
        {
          id: "elasticsearch",
          name: "Elasticsearch",
          description:
            "Distributed search indexing and fast structured lookup across high-volume catalog data.",
          isCore: true,
          iconKey: "elasticsearch",
          projectSlug: "enterprise-price-engine",
          projectLabel: "Enterprise Price Engine",
        },
      ],
    },
    {
      id: "caching-search",
      indexLabel: "04 / CACHING AND DISTRIBUTED SYSTEMS",
      filterLabel: "Caching & Distributed",
      title: "Caching and Distributed Systems",
      description:
        "In-memory key-value caching, cache invalidation strategies, and high-throughput data synchronization.",
      items: [
        {
          id: "valkey",
          name: "Valkey",
          description:
            "In-memory key-value caching to accelerate read paths and reduce primary database pressure.",
          isCore: true,
          iconKey: "valkey",
          projectSlug: "enterprise-price-engine",
          projectLabel: "Enterprise Price Engine",
        },
        {
          id: "redis",
          name: "Redis",
          description:
            "Fast in-memory data structures, read-through caching patterns, and distributed state coordination.",
          iconKey: "redis",
        },
        {
          id: "distributed-caching",
          name: "Distributed Caching",
          description:
            "Cache-aside strategies, invalidation boundaries, and low-latency data retrieval workflows.",
          isCore: true,
          iconKey: "distributed-cache",
          projectSlug: "enterprise-price-engine",
          projectLabel: "Enterprise Price Engine",
        },
      ],
    },
    {
      id: "cloud-devops",
      indexLabel: "05 / CLOUD AND ENTERPRISE INTEGRATION",
      filterLabel: "Cloud & Integration",
      title: "Cloud and Enterprise Integration",
      description:
        "Cloud-integrated services, object storage, enterprise system connectors, and containerized deployments.",
      items: [
        {
          id: "azure",
          name: "Microsoft Azure",
          description:
            "Cloud application hosting, integrated platform services, and scalable deployment environments.",
          isCore: true,
          iconKey: "azure",
          projectSlug: "enterprise-price-engine",
          projectLabel: "Enterprise Price Engine",
        },
        {
          id: "azure-blob",
          name: "Azure Blob Storage",
          description:
            "Scalable cloud object storage for structured payloads, files, and integration artifacts.",
          iconKey: "azure-blob",
          projectSlug: "enterprise-price-engine",
          projectLabel: "Enterprise Price Engine",
        },
        {
          id: "sap-integration",
          name: "SAP Integration",
          description:
            "Enterprise integration patterns synchronizing catalog and pricing records with external ERP workflows.",
          iconKey: "sap",
          projectSlug: "enterprise-price-engine",
          projectLabel: "Enterprise Price Engine",
        },
        {
          id: "soap",
          name: "SOAP",
          description:
            "Structured XML service contracts and legacy-to-modern enterprise system message exchange.",
          iconKey: "soap",
        },
        {
          id: "docker",
          name: "Docker",
          description:
            "Containerized service packaging and reproducible local-to-production environments.",
          isCore: true,
          iconKey: "docker",
          fullSpan: true,
          projectSlug: "enterprise-price-engine",
          projectLabel: "Enterprise Price Engine",
        },
      ],
    },
    {
      id: "dev-tools",
      indexLabel: "06 / DEVELOPER TOOLS AND PRACTICES",
      filterLabel: "Tools & Practices",
      title: "Developer Tools and Practices",
      description:
        "Daily development environments, source control, collaborative workflows, and API verification.",
      items: [
        {
          id: "git",
          name: "Git",
          description:
            "Source version control, clean branching workflows, and collaborative history management.",
          iconKey: "git",
        },
        {
          id: "github",
          name: "GitHub",
          description:
            "Repository collaboration, pull requests, code reviews, and project source hosting.",
          iconKey: "github",
        },
        {
          id: "intellij",
          name: "IntelliJ IDEA",
          description:
            "Primary Java and Spring Boot IDE for refactoring, debugging, and service diagnostics.",
          iconKey: "intellij",
        },
        {
          id: "vscode",
          name: "VS Code",
          description:
            "Lightweight TypeScript, React, and Next.js authoring with integrated linting and tooling.",
          iconKey: "vscode",
        },
        {
          id: "postman",
          name: "Postman",
          description:
            "REST API collection testing, payload verification, and endpoint debugging.",
          iconKey: "postman",
          fullSpan: true,
        },
      ],
    },
  ],
};

import type { ExpertiseContent } from "@/types/portfolio";

export const expertiseContent: ExpertiseContent = {
  eyebrow: "03 // TECHNICAL ARSENAL",
  headline: "Core technologies across backend, web, data, and cloud.",
  description:
    "Technologies and engineering tools I work with to design modular backend services, structured data layers, distributed caching, and modern web interfaces.",
  topologyEyebrow: "ECOSYSTEM TOPOLOGY // ORBITAL VIEW",
  topologyTitle: "Connected engineering architecture.",
  topologyDescription:
    "Java and Spring Boot backend services integrate with relational SQL stores, Valkey caching, Elasticsearch indexing, cloud storage, and React/Next.js interfaces.",
  topologyBadges: {
    center: "CORE",
    topLeft: "Java / Spring Boot",
    topRight: "Next.js / TypeScript",
    bottomLeft: "Valkey / Elastic",
    bottomRight: "Azure / SQL Server",
  },
  categories: [
    {
      id: "backend",
      indexLabel: "01 / BACKEND ENGINEERING",
      filterLabel: "Backend",
      title: "Backend Engineering",
      description:
        "Modular JVM services, Spring Boot application design, and contract-driven RESTful APIs.",
      items: [
        {
          id: "java",
          name: "Java",
          description:
            "Core Java fundamentals, object-oriented design, exception handling, and enterprise backend services.",
          isCore: true,
          iconKey: "java",
        },
        {
          id: "spring-boot",
          name: "Spring Boot",
          description:
            "Production service architecture, dependency injection, configuration management, and modular API layers.",
          isCore: true,
          iconKey: "spring-boot",
        },
        {
          id: "rest-apis",
          name: "REST API Engineering",
          description:
            "Clean resource endpoints, structured payload validation, and reliable service-to-service integration.",
          isCore: true,
          iconKey: "rest-apis",
        },
        {
          id: "maven",
          name: "Maven",
          description:
            "Dependency management, project lifecycle automation, and consistent JVM builds.",
          iconKey: "maven",
        },
      ],
    },
    {
      id: "frontend",
      indexLabel: "02 / FRONTEND & EXPERIENCE",
      filterLabel: "Frontend",
      title: "Frontend & Experience Engineering",
      description:
        "Type-safe web interfaces, reusable component systems, and responsive user experiences.",
      items: [
        {
          id: "javascript",
          name: "JavaScript",
          description:
            "Modern ES6+ language patterns, asynchronous flows, and interactive browser behavior.",
          iconKey: "javascript",
        },
        {
          id: "typescript",
          name: "TypeScript",
          description:
            "Strict type modeling, domain interfaces, and safer frontend-to-API integration.",
          isCore: true,
          iconKey: "typescript",
        },
        {
          id: "react",
          name: "React",
          description:
            "Component-based UI architecture, hooks, state management, and clean composition.",
          isCore: true,
          iconKey: "react",
        },
        {
          id: "nextjs",
          name: "Next.js",
          description:
            "App Router architecture, server and client rendering, metadata, and performance-focused delivery.",
          isCore: true,
          iconKey: "nextjs",
        },
        {
          id: "tailwind-css",
          name: "Tailwind CSS",
          description:
            "Token-driven utility styling, responsive layouts, and refined dark-mode visual systems.",
          iconKey: "tailwind",
          fullSpan: true,
        },
      ],
    },
    {
      id: "database",
      indexLabel: "03 / DATA & PERSISTENCE",
      filterLabel: "Data & Persistence",
      title: "Data & Persistence",
      description:
        "Relational schema design, referential integrity, normalization, and structured SQL querying.",
      items: [
        {
          id: "sql-server",
          name: "Microsoft SQL Server",
          description:
            "Enterprise relational data persistence, structured queries, and transactional consistency.",
          isCore: true,
          iconKey: "sql-server",
        },
        {
          id: "mysql",
          name: "MySQL",
          description:
            "Relational database design, primary/foreign key constraints, data normalization, and SQL query operations.",
          isCore: true,
          iconKey: "mysql",
        },
      ],
    },
    {
      id: "caching-search",
      indexLabel: "04 / DISTRIBUTED SYSTEMS & PERFORMANCE",
      filterLabel: "Distributed & Perf",
      title: "Distributed Systems & Performance",
      description:
        "In-memory caching, full-text search indexing, and structured data processing workflows.",
      items: [
        {
          id: "valkey",
          name: "Valkey",
          description:
            "In-memory key-value caching to accelerate read paths and reduce primary database pressure.",
          isCore: true,
          iconKey: "valkey",
        },
        {
          id: "elasticsearch",
          name: "Elasticsearch",
          description:
            "Distributed search indexing and fast structured lookup across high-volume catalog data.",
          isCore: true,
          iconKey: "elasticsearch",
        },
        {
          id: "distributed-caching",
          name: "Distributed Caching",
          description:
            "Cache-aside strategies, invalidation patterns, and low-latency data retrieval.",
          iconKey: "distributed-cache",
        },
        {
          id: "data-processing",
          name: "Data Processing",
          description:
            "Structured data ingestion, transformation workflows, and cross-system synchronization.",
          iconKey: "data-processing",
        },
      ],
    },
    {
      id: "cloud-devops",
      indexLabel: "05 / CLOUD & INFRASTRUCTURE",
      filterLabel: "Cloud & Infra",
      title: "Cloud & Infrastructure",
      description:
        "Cloud-integrated services, object storage, and containerized runtime packaging.",
      items: [
        {
          id: "azure",
          name: "Microsoft Azure",
          description:
            "Cloud application hosting, integrated platform services, and scalable deployment environments.",
          isCore: true,
          iconKey: "azure",
        },
        {
          id: "azure-blob",
          name: "Azure Blob Storage",
          description:
            "Scalable cloud object storage for structured payloads, files, and integration artifacts.",
          iconKey: "azure-blob",
        },
        {
          id: "docker",
          name: "Docker",
          description:
            "Containerized service packaging and reproducible local-to-production environments.",
          isCore: true,
          iconKey: "docker",
          fullSpan: true,
        },
      ],
    },
    {
      id: "dev-tools",
      indexLabel: "06 / ENGINEERING TOOLKIT",
      filterLabel: "Toolkit",
      title: "Engineering Toolkit",
      description:
        "Daily development environments, version control, API verification, and build tooling.",
      items: [
        {
          id: "git",
          name: "Git",
          description:
            "Source version control, clean branching workflows, and collaborative history management.",
          iconKey: "git",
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
          name: "Visual Studio Code",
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
        },
      ],
    },
  ],
};

import type { ExpertiseContent } from "@/types/portfolio";

export const expertiseContent: ExpertiseContent = {
  eyebrow: "03 // TECHNICAL EXPERTISE",
  headline: "Production-proven stack across backend, frontend, and cloud.",
  description:
    "Core technologies and engineering tooling used to design, secure, cache, and deploy scalable systems. Highlighted badges indicate primary production focus.",
  topologyEyebrow: "ECOSYSTEM TOPOLOGY // ORBITAL VIEW",
  topologyTitle: "Connected full-stack architecture.",
  topologyDescription:
    "Core backend services orbit resilient data stores, low-latency caching layers, and modern reactive interfaces.",
  topologyBadges: {
    center: "CORE",
    topLeft: "Java / Spring",
    topRight: "React / TS",
    bottomLeft: "Redis / Valkey",
    bottomRight: "Azure / SQL",
  },
  categories: [
    {
      id: "backend",
      indexLabel: "01 / BACKEND",
      filterLabel: "Backend",
      title: "Backend Engineering",
      description:
        "Enterprise service architecture, authentication, and high-throughput RESTful APIs.",
      items: [
        {
          id: "java",
          name: "Java",
          description:
            "JVM services, concurrency, and enterprise backend architecture.",
          isCore: true,
          proficiency: "[Advanced]",
          iconKey: "java",
        },
        {
          id: "spring-boot",
          name: "Spring Boot",
          description:
            "Production microservices, dependency injection, and auto-config.",
          isCore: true,
          proficiency: "[Advanced]",
          iconKey: "spring-boot",
        },
        {
          id: "spring-security",
          name: "Spring Security",
          description: "OAuth2, JWT validation, and role-based access control.",
          proficiency: "[Proficient]",
          iconKey: "spring-security",
        },
        {
          id: "rest-apis",
          name: "REST APIs",
          description:
            "Contract-first endpoints, versioning, and OpenAPI specs.",
          isCore: true,
          proficiency: "[Advanced]",
          iconKey: "rest-apis",
        },
      ],
    },
    {
      id: "frontend",
      indexLabel: "02 / FRONTEND",
      filterLabel: "Frontend",
      title: "Frontend Engineering",
      description:
        "Type-safe web applications, component systems, and responsive UI engineering.",
      items: [
        {
          id: "javascript",
          name: "JavaScript",
          description:
            "ES6+ async patterns, DOM internals, and browser runtime APIs.",
          proficiency: "[Proficient]",
          iconKey: "javascript",
        },
        {
          id: "typescript",
          name: "TypeScript",
          description:
            "Strict type modeling, generics, and end-to-end API safety.",
          isCore: true,
          proficiency: "[Advanced]",
          iconKey: "typescript",
        },
        {
          id: "react",
          name: "React",
          description:
            "Component architecture, hooks, state, and render performance.",
          isCore: true,
          proficiency: "[Advanced]",
          iconKey: "react",
        },
        {
          id: "nextjs",
          name: "Next.js",
          description:
            "Server-side rendering, app routing, and edge optimization.",
          proficiency: "[Proficient]",
          iconKey: "nextjs",
        },
        {
          id: "tailwind-css",
          name: "Tailwind CSS",
          description:
            "Design-token utility systems, dark-mode theming, and responsive layout grids.",
          proficiency: "[Proficient]",
          iconKey: "tailwind",
          fullSpan: true,
        },
      ],
    },
    {
      id: "database",
      indexLabel: "03 / DATABASE",
      filterLabel: "Database",
      title: "Data Persistence",
      description:
        "Relational schema design, query optimization, indexing, and transactional integrity.",
      items: [
        {
          id: "sql-server",
          name: "Microsoft SQL Server",
          description:
            "Enterprise relational modeling, stored procedures, execution plan tuning, and ACID transactions.",
          isCore: true,
          proficiency: "[Advanced]",
          iconKey: "sql-server",
        },
        {
          id: "postgresql",
          name: "PostgreSQL",
          description:
            "Normalized schemas, composite indexing, window functions, and JSONB workloads.",
          isCore: true,
          proficiency: "[Proficient]",
          iconKey: "postgresql",
        },
        {
          id: "mysql",
          name: "MySQL",
          description:
            "Relational schema migrations, InnoDB indexing, and read-replica query optimization.",
          proficiency: "[Intermediate]",
          iconKey: "mysql",
        },
      ],
    },
    {
      id: "caching-search",
      indexLabel: "04 / CACHING AND SEARCH",
      filterLabel: "Caching & Search",
      title: "Caching & Search",
      description:
        "In-memory caching layers and distributed full-text search indexing.",
      items: [
        {
          id: "valkey",
          name: "Valkey",
          description:
            "Open-source in-memory key-value caching, TTL strategies, and distributed session stores.",
          proficiency: "[Intermediate]",
          iconKey: "valkey",
        },
        {
          id: "redis",
          name: "Redis",
          description:
            "Sub-millisecond read-through caching, pub/sub messaging, and API rate limiting.",
          isCore: true,
          proficiency: "[Proficient]",
          iconKey: "redis",
        },
        {
          id: "elasticsearch",
          name: "Elasticsearch",
          description:
            "Distributed full-text search, custom analyzers, fuzzy matching, and real-time aggregations.",
          isCore: true,
          proficiency: "[Proficient]",
          iconKey: "elasticsearch",
        },
      ],
    },
    {
      id: "cloud-devops",
      indexLabel: "05 / CLOUD AND DEVOPS",
      filterLabel: "Cloud & DevOps",
      title: "Cloud & DevOps",
      description:
        "Containerized deployments, cloud infrastructure, and automated delivery pipelines.",
      items: [
        {
          id: "azure",
          name: "Azure",
          description: "Cloud app hosting, managed SQL, and identity services.",
          isCore: true,
          proficiency: "[Proficient]",
          iconKey: "azure",
        },
        {
          id: "docker",
          name: "Docker",
          description:
            "Multi-stage builds, Compose stacks, and portable runtimes.",
          isCore: true,
          proficiency: "[Proficient]",
          iconKey: "docker",
        },
        {
          id: "git",
          name: "Git",
          description:
            "Branching workflows, rebasing, and structured code review.",
          proficiency: "[Advanced]",
          iconKey: "git",
        },
        {
          id: "cicd",
          name: "CI/CD",
          description:
            "Automated test gates, artifact builds, and release pipelines.",
          proficiency: "[Proficient]",
          iconKey: "cicd",
        },
      ],
    },
    {
      id: "dev-tools",
      indexLabel: "06 / DEVELOPMENT TOOLS",
      filterLabel: "Dev Tools",
      title: "Development Tools",
      description:
        "Daily engineering environment, build automation, and API verification tooling.",
      items: [
        {
          id: "intellij",
          name: "IntelliJ IDEA",
          description:
            "JVM refactoring, step debugging, and database inspection.",
          proficiency: "[Advanced]",
          iconKey: "intellij",
        },
        {
          id: "vscode",
          name: "VS Code",
          description:
            "TypeScript/React authoring, linting, and remote containers.",
          proficiency: "[Advanced]",
          iconKey: "vscode",
        },
        {
          id: "postman",
          name: "Postman",
          description:
            "API collection testing, environments, and payload validation.",
          proficiency: "[Proficient]",
          iconKey: "postman",
        },
        {
          id: "maven",
          name: "Maven",
          description:
            "Multi-module dependency resolution and build lifecycles.",
          proficiency: "[Proficient]",
          iconKey: "maven",
        },
      ],
    },
  ],
};

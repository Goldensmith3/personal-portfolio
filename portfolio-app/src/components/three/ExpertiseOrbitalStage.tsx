"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ResilientWebGLStage } from "@/components/three/ResilientWebGLStage";
import { TechIcon, UiIcon } from "@/components/ui/Icons";
import { projectsContent } from "@/data/projects";
import { cn } from "@/lib/utils";
import { prewarmWebGLArchitectureChunks } from "@/lib/webgl";
import type { TechCategory, TechCategoryId, TechItem } from "@/types/portfolio";

const ExpertiseOrbitalCanvas = dynamic(
  () => import("@/components/three/ExpertiseOrbitalCanvas"),
  { ssr: false, loading: () => null },
);

interface LayerItemConfig {
  id: string;
  shortLabel: string;
  leftPct: number;
  topPct: number;
  depthZ: number;
}

interface ArchitectureStratum {
  categoryId: TechCategoryId;
  code: string;
  shortName: string;
  label: string;
  flowHint: string;
  architectureRole: string;
  bandTopPct: number;
  bandHeightPct: number;
  accentHex: string;
  items: LayerItemConfig[];
}

const ARCHITECTURE_STRATA: ArchitectureStratum[] = [
  {
    categoryId: "frontend",
    code: "01",
    shortName: "Frontend",
    label: "Frontend Layer",
    flowHint: "UI & SSR Routes",
    architectureRole:
      "Delivers responsive components, type-safe API models, and App Router interfaces that issue REST requests to backend services.",
    bandTopPct: 2.2,
    bandHeightPct: 14.3,
    accentHex: "#2563EB",
    items: [
      { id: "react", shortLabel: "React", leftPct: 25, topPct: 11.4, depthZ: 18 },
      { id: "nextjs", shortLabel: "Next.js", leftPct: 47, topPct: 11.4, depthZ: 22 },
      { id: "typescript", shortLabel: "TypeScript", leftPct: 70, topPct: 11.4, depthZ: 18 },
      { id: "tailwind-css", shortLabel: "Tailwind", leftPct: 89, topPct: 11.4, depthZ: 16 },
    ],
  },
  {
    categoryId: "backend",
    code: "02",
    shortName: "Backend",
    label: "Backend Layer",
    flowHint: "Services & Rules",
    architectureRole:
      "Processes business rules, pricing determination, validation, and JPA repositories across modular Java and Spring Boot APIs.",
    bandTopPct: 18.6,
    bandHeightPct: 14.3,
    accentHex: "#7C3AED",
    items: [
      { id: "java", shortLabel: "Java", leftPct: 23, topPct: 27.8, depthZ: 18 },
      { id: "spring-boot", shortLabel: "Spring Boot", leftPct: 45, topPct: 27.8, depthZ: 22 },
      { id: "spring-jpa", shortLabel: "Spring JPA", leftPct: 68, topPct: 27.8, depthZ: 18 },
      { id: "rest-apis", shortLabel: "REST APIs", leftPct: 88, topPct: 27.8, depthZ: 18 },
    ],
  },
  {
    categoryId: "caching-search",
    code: "03",
    shortName: "Cache & Search",
    label: "Caching & Search",
    flowHint: "Low-Latency Path",
    architectureRole:
      "Offloads hot read queries into distributed Valkey in-memory caching and Elasticsearch full-text indexes.",
    bandTopPct: 35.0,
    bandHeightPct: 14.3,
    accentHex: "#4F46E5",
    items: [
      { id: "valkey", shortLabel: "Valkey", leftPct: 29, topPct: 44.2, depthZ: 16 },
      { id: "elasticsearch", shortLabel: "Elasticsearch", leftPct: 55, topPct: 44.2, depthZ: 16 },
      { id: "distributed-caching", shortLabel: "Dist. Caching", leftPct: 81, topPct: 44.2, depthZ: 14 },
    ],
  },
  {
    categoryId: "database",
    code: "04",
    shortName: "Data Layer",
    label: "Data Persistence",
    flowHint: "ACID & State",
    architectureRole:
      "Persists authoritative catalog, pricing, and transactional relational schemas via SQL Server alongside Redis coordination.",
    bandTopPct: 51.4,
    bandHeightPct: 14.3,
    accentHex: "#7651A8",
    items: [
      { id: "sql-server", shortLabel: "SQL Server", leftPct: 30, topPct: 60.6, depthZ: 14 },
      { id: "sql", shortLabel: "SQL", leftPct: 55, topPct: 60.6, depthZ: 14 },
      { id: "redis", shortLabel: "Redis", leftPct: 79, topPct: 60.6, depthZ: 14 },
    ],
  },
  {
    categoryId: "cloud-devops",
    code: "05",
    shortName: "Cloud & ERP",
    label: "Cloud & Integration",
    flowHint: "Azure, SAP & Containers",
    architectureRole:
      "Hosts cloud deployments on Azure, stores artifacts in Azure Blob Storage, exchanges SAP/SOAP ERP feeds, and packages Docker images.",
    bandTopPct: 67.8,
    bandHeightPct: 14.3,
    accentHex: "#1D4ED8",
    items: [
      { id: "azure", shortLabel: "Azure", leftPct: 20, topPct: 77.0, depthZ: 12 },
      { id: "azure-blob", shortLabel: "Azure Blob", leftPct: 40, topPct: 77.0, depthZ: 12 },
      { id: "sap-integration", shortLabel: "SAP ERP", leftPct: 60, topPct: 77.0, depthZ: 12 },
      { id: "soap", shortLabel: "SOAP", leftPct: 76, topPct: 77.0, depthZ: 10 },
      { id: "docker", shortLabel: "Docker", leftPct: 90, topPct: 77.0, depthZ: 12 },
    ],
  },
  {
    categoryId: "dev-tools",
    code: "06",
    shortName: "Tooling",
    label: "Engineering & DevOps",
    flowHint: "Build & Verify",
    architectureRole:
      "Manages JVM dependency lifecycles (Maven), Git/GitHub version control, and REST contract verification via Postman.",
    bandTopPct: 84.2,
    bandHeightPct: 14.3,
    accentHex: "#6D28D9",
    items: [
      { id: "maven", shortLabel: "Maven", leftPct: 24, topPct: 93.4, depthZ: 10 },
      { id: "git", shortLabel: "Git", leftPct: 45, topPct: 93.4, depthZ: 10 },
      { id: "github", shortLabel: "GitHub", leftPct: 65, topPct: 93.4, depthZ: 10 },
      { id: "postman", shortLabel: "Postman", leftPct: 85, topPct: 93.4, depthZ: 10 },
    ],
  },
];

// Upstream/downstream architectural connections for every technology
const RELATED_TECH_IDS: Record<string, string[]> = {
  react: ["nextjs", "typescript", "rest-apis"],
  nextjs: ["react", "typescript", "rest-apis"],
  typescript: ["react", "nextjs", "tailwind-css"],
  "tailwind-css": ["react", "nextjs", "css3"],
  javascript: ["react", "html5", "css3"],
  html5: ["react", "css3"],
  css3: ["tailwind-css", "react"],
  gsap: ["react", "nextjs"],
  java: ["spring-boot", "spring-jpa", "maven"],
  "spring-boot": ["java", "spring-mvc", "spring-jpa", "valkey", "sql-server"],
  "spring-mvc": ["spring-boot", "rest-apis"],
  "spring-jpa": ["spring-boot", "hibernate", "sql-server"],
  hibernate: ["spring-jpa", "sql-server"],
  "rest-apis": ["spring-boot", "nextjs", "postman"],
  maven: ["java", "spring-boot", "docker"],
  valkey: ["spring-boot", "distributed-caching", "sql-server"],
  elasticsearch: ["spring-boot", "sql-server"],
  "distributed-caching": ["valkey", "redis", "spring-boot"],
  "sql-server": ["spring-jpa", "sql", "valkey"],
  sql: ["sql-server", "hibernate"],
  redis: ["distributed-caching", "valkey"],
  azure: ["azure-blob", "docker", "spring-boot"],
  "azure-blob": ["azure", "sap-integration"],
  "sap-integration": ["soap", "spring-boot", "azure-blob"],
  soap: ["sap-integration", "rest-apis"],
  docker: ["azure", "maven", "spring-boot"],
  git: ["github", "vscode", "intellij"],
  github: ["git", "docker"],
  intellij: ["java", "spring-boot", "maven"],
  vscode: ["typescript", "nextjs", "tailwind-css"],
  postman: ["rest-apis", "spring-boot"],
};

interface EdgeDef {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  fromLayer: TechCategoryId;
  toLayer: TechCategoryId;
}

const ARCH_EDGES: EdgeDef[] = [
  { id: "fe-be-1", x1: 329, y1: 86, x2: 329, y2: 100, fromLayer: "frontend", toLayer: "backend" },
  { id: "fe-be-2", x1: 616, y1: 86, x2: 616, y2: 100, fromLayer: "frontend", toLayer: "backend" },
  { id: "be-cache", x1: 315, y1: 171, x2: 203, y2: 186, fromLayer: "backend", toLayer: "caching-search" },
  { id: "be-search", x1: 385, y1: 171, x2: 385, y2: 186, fromLayer: "backend", toLayer: "caching-search" },
  { id: "cache-db", x1: 210, y1: 256, x2: 210, y2: 270, fromLayer: "caching-search", toLayer: "database" },
  { id: "be-db", x1: 476, y1: 171, x2: 476, y2: 270, fromLayer: "backend", toLayer: "database" },
  { id: "be-cloud", x1: 616, y1: 171, x2: 420, y2: 356, fromLayer: "backend", toLayer: "cloud-devops" },
  { id: "tools-be", x1: 168, y1: 441, x2: 161, y2: 171, fromLayer: "dev-tools", toLayer: "backend" },
  { id: "tools-cloud", x1: 455, y1: 441, x2: 525, y2: 428, fromLayer: "dev-tools", toLayer: "cloud-devops" },
];

// Handle Maven existing in backend in data/expertise.ts while appearing cleanly in DevOps tier if selected
function getCategoryForTech(
  techId: string,
  allById: Map<string, { item: TechItem; categoryTitle: string; categoryId: TechCategoryId }>,
): TechCategoryId {
  if (techId === "maven") return "dev-tools";
  if (techId === "valkey" || techId === "elasticsearch" || techId === "distributed-caching") {
    return "caching-search";
  }
  return allById.get(techId)?.categoryId ?? "backend";
}

interface ResolvedNode extends TechItem {
  categoryId: TechCategoryId;
  categoryTitle: string;
  shortLabel: string;
  leftPct: number;
  topPct: number;
  depthZ: number;
}

interface ExpertiseOrbitalStageProps {
  centerLabel: string;
  categories: TechCategory[];
  eyebrow: string;
  title: string;
  description: string;
  selectedTechId: string;
  onSelectTech: (techId: string) => void;
  onOpenProjectClick: () => void;
}

export function ExpertiseOrbitalStage({
  centerLabel,
  categories,
  eyebrow,
  title,
  description,
  selectedTechId,
  onSelectTech,
  onOpenProjectClick,
}: ExpertiseOrbitalStageProps) {
  const [isTablet, setIsTablet] = useState(false);
  const [focusedLayer, setFocusedLayer] = useState<TechCategoryId | "all">("all");

  const { allItemsById, layerNodes, categoryFullItems, activeCategoryId } =
    useMemo(() => {
      const byId = new Map<
        string,
        { item: TechItem; categoryTitle: string; categoryId: TechCategoryId }
      >();
      const byCategory = new Map<TechCategoryId, TechItem[]>();

      for (const cat of categories) {
        byCategory.set(cat.id, [...cat.items]);
        for (const item of cat.items) {
          byId.set(item.id, {
            item,
            categoryTitle: cat.title,
            categoryId: cat.id,
          });
        }
      }

      // Cross-link Caching & Search conceptually matching layer semantics without modifying expertise data
      const dbItems = byCategory.get("database") ?? [];
      const cacheSearchItems = byCategory.get("caching-search") ?? [];
      const esItem = dbItems.find((i) => i.id === "elasticsearch");
      const redisItem = cacheSearchItems.find((i) => i.id === "redis");
      const mavenItem = byId.get("maven")?.item;

      const resolvedCategoryFull = new Map<TechCategoryId, TechItem[]>([
        ["frontend", byCategory.get("frontend") ?? []],
        [
          "backend",
          (byCategory.get("backend") ?? []).filter((i) => i.id !== "maven"),
        ],
        [
          "caching-search",
          [
            ...cacheSearchItems.filter((i) => i.id !== "redis"),
            ...(esItem ? [esItem] : []),
          ],
        ],
        [
          "database",
          [
            ...dbItems.filter((i) => i.id !== "elasticsearch"),
            ...(redisItem ? [redisItem] : []),
          ],
        ],
        ["cloud-devops", byCategory.get("cloud-devops") ?? []],
        [
          "dev-tools",
          [...(mavenItem ? [mavenItem] : []), ...(byCategory.get("dev-tools") ?? [])],
        ],
      ]);

      const strataMap = ARCHITECTURE_STRATA.map((stratum) => {
        const nodes = stratum.items
          .map((cfg) => {
            const entry = byId.get(cfg.id);
            if (!entry) return null;
            return {
              ...entry.item,
              categoryId: stratum.categoryId,
              categoryTitle: entry.categoryTitle,
              shortLabel: cfg.shortLabel,
              leftPct: cfg.leftPct,
              topPct: cfg.topPct,
              depthZ: cfg.depthZ,
            };
          })
          .filter((n): n is ResolvedNode => Boolean(n));

        return { stratum, nodes };
      });

      const activeCat = getCategoryForTech(selectedTechId, byId);

      return {
        allItemsById: byId,
        layerNodes: strataMap,
        categoryFullItems: resolvedCategoryFull,
        activeCategoryId: activeCat,
      };
    }, [categories, selectedTechId]);

  const activeEntry =
    allItemsById.get(selectedTechId) ??
    allItemsById.get("spring-boot") ??
    null;

  const activeStratum =
    ARCHITECTURE_STRATA.find((s) => s.categoryId === activeCategoryId) ??
    ARCHITECTURE_STRATA[1];

  const relatedItems = useMemo(() => {
    const ids = RELATED_TECH_IDS[selectedTechId] ?? [];
    return ids
      .map((id) => allItemsById.get(id)?.item)
      .filter((x): x is TechItem => Boolean(x));
  }, [selectedTechId, allItemsById]);

  const activeProject = activeEntry?.item.projectSlug
    ? projectsContent.projects.find(
        (p) => p.slug === activeEntry.item.projectSlug,
      ) ?? null
    : null;

  useEffect(() => {
    const syncTablet = () => {
      const w = window.innerWidth;
      setIsTablet(w >= 768 && w < 1024);
    };
    syncTablet();
    window.addEventListener("resize", syncTablet, { passive: true });
    return () => window.removeEventListener("resize", syncTablet);
  }, []);

  const handlePrewarm = useCallback(() => {
    prewarmWebGLArchitectureChunks([
      () => import("@/components/three/AboutWorkspaceCanvas"),
      () => import("@/components/three/ExpertiseOrbitalCanvas"),
      () => import("@/components/three/Architecture3DCanvas"),
    ]);
  }, []);

  const openButtonLabel = activeProject
    ? activeProject.slug === "enterprise-price-engine"
      ? "Open Price Engine"
      : `Open ${activeProject.title}`
    : "";

  const effectiveHighlightLayer =
    focusedLayer === "all" ? activeCategoryId : focusedLayer;

  const svgBackdropTopology = (
    <div
      className="w-full h-full bg-[#F0EDF7]"
      aria-hidden="true"
    />
  );

  const focusedStratumMeta =
    focusedLayer === "all"
      ? null
      : ARCHITECTURE_STRATA.find((s) => s.categoryId === focusedLayer) ?? null;

  const focusedTechList =
    focusedLayer === "all" ? [] : categoryFullItems.get(focusedLayer) ?? [];

  return (
    <div className="w-full min-w-0 flex flex-col gap-gutter-md">
      {/* Interactive Architectural Layer Explorer Bar */}
      <div
        className="w-full min-w-0 flex flex-wrap items-center gap-1.5"
        role="tablist"
        aria-label="Explore engineering architecture layers"
      >
        <button
          type="button"
          role="tab"
          aria-selected={focusedLayer === "all"}
          onClick={() => setFocusedLayer("all")}
          className={cn(
            "shrink-0 px-3 py-1.5 rounded-sm border font-mono text-[11px] uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
            focusedLayer === "all"
              ? "bg-secondary text-on-secondary border-secondary shadow-sm"
              : "bg-surface border-outline-variant text-on-surface-variant hover:border-primary-light hover:text-on-surface",
          )}
        >
          All 6 Layers
        </button>

        {ARCHITECTURE_STRATA.map((s) => {
          const active = focusedLayer === s.categoryId;
          return (
            <button
              key={s.categoryId}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setFocusedLayer(s.categoryId);
                const firstId = s.items[0]?.id;
                if (firstId) onSelectTech(firstId);
              }}
              className={cn(
                "shrink-0 px-2.5 py-1.5 rounded-sm border font-mono text-[11px] uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
                active
                  ? "bg-primary text-on-primary border-primary shadow-sm"
                  : "bg-surface border-outline-variant text-on-surface-variant hover:border-primary-light hover:text-on-surface",
              )}
            >
              {s.code} · {s.shortName}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
        {/* Left: Layered 6-Tier Soft Lavender Engineering Architecture */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-md min-w-0">
          {/* Desktop & Tablet 3D Layered Architecture Stage */}
          <div className="hidden md:block relative w-full h-[515px] rounded-lg bg-[#F0EDF7] border border-outline-variant overflow-hidden">
            <ResilientWebGLStage
              minWidth={768}
              surfaceClassName="bg-[#F0EDF7]"
              svgFallback={svgBackdropTopology}
              onPrewarm={handlePrewarm}
              showLoadingPill={false}
              render3D={({ inView, onReady, onWebGLError }) => (
                <ExpertiseOrbitalCanvas
                  inView={inView}
                  isTablet={isTablet}
                  activeCategoryId={activeCategoryId}
                  focusedLayer={focusedLayer}
                  onReady={onReady}
                  onWebGLError={onWebGLError}
                />
              )}
            />

            {/* Crisp Tier Labels & Directional Dependency Arrows Layer */}
            <svg
              role="img"
              aria-label="Layered technical arsenal engineering architecture"
              viewBox="0 0 700 520"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full z-20"
            >
              <defs>
                <marker
                  id="arsenal-overlay-idle"
                  markerWidth="6"
                  markerHeight="6"
                  refX="4.5"
                  refY="3"
                  orient="auto"
                >
                  <path d="M 0 0 L 6 3 L 0 6 z" fill="#9A8BB8" />
                </marker>
                <marker
                  id="arsenal-overlay-active"
                  markerWidth="6"
                  markerHeight="6"
                  refX="4.5"
                  refY="3"
                  orient="auto"
                >
                  <path d="M 0 0 L 6 3 L 0 6 z" fill="#7651A8" />
                </marker>
              </defs>

              {ARCHITECTURE_STRATA.map((s) => {
                const y = (s.bandTopPct / 100) * 520;
                const h = (s.bandHeightPct / 100) * 520;
                const isActive = s.categoryId === effectiveHighlightLayer;
                const isDimmed =
                  focusedLayer !== "all" && focusedLayer !== s.categoryId;

                return (
                  <g key={s.categoryId} opacity={isDimmed ? 0.42 : 1}>
                    <rect
                      x="10"
                      y={y}
                      width="680"
                      height={h}
                      rx="10"
                      fill={isActive ? "#FCFAFF" : "#FAF9FC"}
                      fillOpacity={isActive ? 0.58 : 0.34}
                      stroke={isActive ? s.accentHex : "#B7A9D1"}
                      strokeOpacity={isActive ? 0.78 : 0.52}
                      strokeWidth={isActive ? 1.5 : 1}
                    />
                    <text
                      x="22"
                      y={y + 15}
                      fill={isActive ? s.accentHex : "#554D74"}
                      fontSize="9.5"
                      fontWeight="700"
                      fontFamily="monospace"
                      letterSpacing="0.8"
                    >
                      {s.code} · {s.label.toUpperCase()}
                    </text>
                    <text
                      x="678"
                      y={y + 15}
                      textAnchor="end"
                      fill={isActive ? "#3D355C" : "#6B6288"}
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      {s.flowHint}
                    </text>
                  </g>
                );
              })}

              {ARCH_EDGES.map((edge) => {
                const active =
                  edge.fromLayer === effectiveHighlightLayer ||
                  edge.toLayer === effectiveHighlightLayer;
                return (
                  <line
                    key={edge.id}
                    x1={edge.x1}
                    y1={edge.y1}
                    x2={edge.x2}
                    y2={edge.y2}
                    stroke={active ? "#7651A8" : "#9A8BB8"}
                    strokeOpacity={active ? 0.92 : 0.45}
                    strokeWidth={active ? 2 : 1.25}
                    strokeDasharray={active ? "5 4" : undefined}
                    className={active ? "flow-packet" : undefined}
                    markerEnd={
                      active
                        ? "url(#arsenal-overlay-active)"
                        : "url(#arsenal-overlay-idle)"
                    }
                  />
                );
              })}
            </svg>

            {/* Interactive Stratified Technology Nodes (zero overlap, 3D depth) */}
            {focusedLayer === "all" ? (
              <div className="absolute inset-0 z-30 pointer-events-none">
                {layerNodes.flatMap(({ stratum, nodes }) =>
                  nodes.map((node) => {
                    const active = node.id === selectedTechId;
                    const isRelated = (
                      RELATED_TECH_IDS[selectedTechId] ?? []
                    ).includes(node.id);
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onMouseEnter={() => onSelectTech(node.id)}
                        onFocus={() => onSelectTech(node.id)}
                        onClick={() => onSelectTech(node.id)}
                        aria-pressed={active}
                        title={
                          node.projectLabel
                            ? `${node.name} — ${stratum.label} (${node.projectLabel})`
                            : `${node.name} — ${stratum.label}`
                        }
                        style={{
                          left: `${node.leftPct}%`,
                          top: `${node.topPct}%`,
                          transform: `translate(-50%, -50%) scale(${active ? 1.06 : 1})`,
                        }}
                        className={cn(
                          "pointer-events-auto absolute inline-flex items-center gap-1.5 px-2 py-1 rounded-md border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
                          active
                            ? "z-30 bg-[#FCFAFF] border-secondary text-[#141126] shadow-[0_6px_18px_-6px_rgba(124,58,237,0.45)]"
                            : isRelated
                              ? "z-25 bg-[#F4F0FA] border-primary-light/70 text-[#141126]"
                              : "z-20 bg-[#FAF9FC]/95 border-outline-variant text-on-surface-variant hover:border-primary-light hover:bg-[#FCFAFF] hover:text-on-surface",
                        )}
                      >
                        <TechIcon
                          iconKey={node.iconKey}
                          className="w-3.5 h-3.5 shrink-0"
                        />
                        <span className="font-mono text-[10.5px] font-medium whitespace-nowrap">
                          {node.shortLabel}
                        </span>
                      </button>
                    );
                  }),
                )}
              </div>
            ) : focusedStratumMeta ? (
              /* Focused Layer View — cleanly displays every verified technology inside the selected layer */
              <div className="absolute inset-0 z-30 flex items-center justify-center p-6 pointer-events-none">
                <div className="pointer-events-auto w-full max-w-lg rounded-xl bg-[#FAF9FC]/96 border border-secondary/55 p-5 shadow-lg flex flex-col gap-3.5">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-outline-variant">
                    <div>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-secondary">
                        LAYER {focusedStratumMeta.code} {"//"} {focusedStratumMeta.flowHint}
                      </span>
                      <h3 className="font-headline text-title-lg text-on-surface">
                        {focusedStratumMeta.label}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFocusedLayer("all")}
                      className="px-2.5 py-1 rounded border border-outline-variant bg-surface font-mono text-[10px] uppercase tracking-wider text-primary-light hover:border-primary-light"
                    >
                      Show All Layers
                    </button>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {focusedStratumMeta.architectureRole}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {focusedTechList.map((tech) => {
                      const active = tech.id === selectedTechId;
                      return (
                        <button
                          key={tech.id}
                          type="button"
                          onMouseEnter={() => onSelectTech(tech.id)}
                          onClick={() => onSelectTech(tech.id)}
                          aria-pressed={active}
                          className={cn(
                            "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border font-mono text-xs transition-colors",
                            active
                              ? "bg-primary/15 border-secondary text-on-surface font-semibold shadow-sm"
                              : "bg-surface border-outline-variant text-on-surface-variant hover:border-primary-light hover:text-on-surface",
                          )}
                        >
                          <TechIcon
                            iconKey={tech.iconKey}
                            className="w-4 h-4 shrink-0"
                          />
                          <span>{tech.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          {/* Mobile Vertical 6-Layer Architecture Hierarchy (touch-friendly, zero overflow) */}
          <div
            className="flex md:hidden flex-col gap-2"
            role="group"
            aria-label="Mobile layered engineering architecture"
          >
            {layerNodes
              .filter(
                ({ stratum }) =>
                  focusedLayer === "all" || stratum.categoryId === focusedLayer,
              )
              .map(({ stratum }, idx, visibleArr) => {
                const isActiveLayer =
                  stratum.categoryId === effectiveHighlightLayer;
                const fullList =
                  categoryFullItems.get(stratum.categoryId) ?? [];

                return (
                  <div
                    key={stratum.categoryId}
                    className="flex flex-col items-stretch"
                  >
                    <div
                      className={cn(
                        "rounded-lg border p-2.5 transition-colors",
                        isActiveLayer
                          ? "bg-surface border-secondary/60 shadow-sm"
                          : "bg-surface-container-low border-outline-variant",
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 mb-2">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-primary-light">
                          {stratum.code} · {stratum.label}
                        </span>
                        <span className="font-mono text-[10px] text-on-surface-muted">
                          {stratum.flowHint}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {fullList.map((tech) => {
                          const active = tech.id === selectedTechId;
                          return (
                            <button
                              key={tech.id}
                              type="button"
                              onClick={() => onSelectTech(tech.id)}
                              aria-pressed={active}
                              className={cn(
                                "inline-flex items-center gap-1.5 px-2.5 py-2 rounded-md border font-mono text-xs transition-colors active:scale-95",
                                active
                                  ? "bg-primary/15 border-primary-light text-primary-light font-semibold"
                                  : "bg-surface border-outline-variant text-on-surface-variant",
                              )}
                            >
                              <TechIcon
                                iconKey={tech.iconKey}
                                className="w-3.5 h-3.5 shrink-0"
                              />
                              <span>{tech.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    {idx < visibleArr.length - 1 ? (
                      <div
                        className="flex justify-center py-0.5 text-outline"
                        aria-hidden="true"
                      >
                        <span className="font-mono text-[11px] leading-none">
                          ↓
                        </span>
                      </div>
                    ) : null}
                  </div>
                );
              })}
          </div>
        </div>

        {/* Right: Synchronized Architecture Inspector & Persistent Open Project Link */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md min-w-0">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-label-mono uppercase text-primary-light">
                {eyebrow}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-surface border border-outline-variant font-mono text-[10px] tracking-[0.14em] uppercase text-secondary">
                {centerLabel}
              </span>
            </div>
            <h2 className="font-headline text-title-lg text-on-surface">
              {title}
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              {description}
            </p>
          </div>

          {activeEntry ? (
            <div
              role="region"
              aria-live="polite"
              aria-label={`Details for ${activeEntry.item.name}`}
              className="rounded-lg bg-surface border border-primary-light/40 p-gutter-md shadow-[0_10px_24px_-14px_rgba(124,58,237,0.3)]"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded bg-surface-container border border-outline-variant flex items-center justify-center shrink-0">
                      <TechIcon
                        iconKey={activeEntry.item.iconKey}
                        className="w-5 h-5"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-primary-light truncate">
                        {activeStratum.code} · {activeStratum.label}
                      </span>
                      <h3 className="font-headline text-label-lg text-on-surface truncate">
                        {activeEntry.item.name}
                      </h3>
                    </div>
                  </div>

                  {activeEntry.item.isCore ? (
                    <span className="px-2 py-0.5 rounded bg-primary/15 border border-primary-light/50 font-mono text-[10px] uppercase text-primary-light shrink-0">
                      CORE
                    </span>
                  ) : null}
                </div>

                <p className="font-body text-body-sm text-on-surface-variant">
                  {activeEntry.item.description}
                </p>

                <div className="rounded bg-surface-container-low border border-outline-variant/80 px-2.5 py-2 flex flex-col gap-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-secondary">
                    Architecture Responsibility
                  </span>
                  <span className="font-body text-xs text-on-surface-variant">
                    {activeStratum.architectureRole}
                  </span>
                </div>

                {relatedItems.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-muted mr-1">
                      Connected:
                    </span>
                    {relatedItems.map((rel) => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => onSelectTech(rel.id)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-surface-container border border-outline-variant font-mono text-[10px] text-on-surface-variant hover:border-secondary hover:text-on-surface transition-colors"
                      >
                        <TechIcon iconKey={rel.iconKey} className="w-3 h-3" />
                        <span>{rel.name}</span>
                      </button>
                    ))}
                  </div>
                ) : null}

                {activeProject ? (
                  <div className="pt-2 border-t border-outline-variant/60 flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-primary-light">
                        Project · {activeProject.title}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-muted">
                        Case Study
                      </span>
                    </div>
                    <Link
                      href={`/projects/${activeProject.slug}`}
                      prefetch
                      onClick={onOpenProjectClick}
                      data-testid="orbital-open-project"
                      className="relative z-10 self-start inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-primary text-on-primary font-body text-label-lg hover:bg-secondary active:scale-[0.98] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
                    >
                      <span>{openButtonLabel}</span>
                      <UiIcon name="arrow_forward" className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ) : (
                  <span className="pt-2 border-t border-outline-variant/60 font-mono text-[10px] uppercase tracking-wider text-on-surface-muted">
                    Verified engineering capability — select linked stack nodes to open case studies
                  </span>
                )}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useState,
} from "react";
import { ScrollReveal } from "@/components/motion/ScrollChoreography";
import {
  saveCaseStudyReturnContext,
  useSmoothScroll,
} from "@/components/motion/SmoothScrollContext";
import type {
  ArchNodeId,
  ArchWorkflowMode,
} from "@/components/three/Architecture3DCanvas";
import { ResilientWebGLStage } from "@/components/three/ResilientWebGLStage";
import { TechIcon, UiIcon } from "@/components/ui/Icons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";
import { prewarmWebGLArchitectureChunks } from "@/lib/webgl";
import type { TechIconKey } from "@/types/portfolio";

const loadArchitecture3DCanvas = () =>
  import("@/components/three/Architecture3DCanvas");

const prewarmArchCanvas = () => {
  prewarmWebGLArchitectureChunks([loadArchitecture3DCanvas]);
};

const Architecture3DCanvas = dynamic(loadArchitecture3DCanvas, {
  ssr: false,
  loading: () => null,
});

function WorkflowOperationsSequence({
  operations,
  initialCompleted,
}: {
  operations: string[];
  initialCompleted: boolean;
}) {
  const [step, setStep] = useState(() =>
    initialCompleted ? operations.length - 1 : 0,
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timerId = window.setInterval(() => {
      setStep((prev) => {
        if (prev >= operations.length - 1) {
          window.clearInterval(timerId);
          return prev;
        }
        return prev + 1;
      });
    }, 280);

    return () => window.clearInterval(timerId);
  }, [operations.length]);

  return (
    <ol className="flex flex-col gap-1">
      {operations.map((op, opIdx) => (
        <li
          key={op}
          className={cn(
            "font-body text-body-sm transition-colors duration-200",
            opIdx <= step ? "text-on-surface" : "text-on-surface-muted",
          )}
        >
          {op}
        </li>
      ))}
    </ol>
  );
}

interface ArchitectureComponentInfo {
  id: ArchNodeId;
  layer: string;
  title: string;
  subtitle: string;
  purpose: string;
  iconKey: TechIconKey;
  technologies: Array<{ label: string; iconKey: TechIconKey }>;
  projectSlug: string;
  projectTitle: string;
}

const ARCH_COMPONENTS: Record<ArchNodeId, ArchitectureComponentInfo> = {
  api: {
    id: "api",
    layer: "01 // API GATEWAY",
    title: "API Gateway",
    subtitle: "Spring MVC · Request Validation",
    purpose:
      "Validates structured pricing and search REST requests, normalizes lookup keys, and routes incoming traffic with predictable contracts.",
    iconKey: "spring-mvc",
    technologies: [
      { label: "REST APIs", iconKey: "rest-apis" },
      { label: "Spring MVC", iconKey: "spring-mvc" },
    ],
    projectSlug: "enterprise-price-engine",
    projectTitle: "Enterprise Price Engine",
  },
  backend: {
    id: "backend",
    layer: "02 // BACKEND SERVICES",
    title: "Backend Services",
    subtitle: "Price Determination · Spring Boot",
    purpose:
      "Executes dynamic Price Determination and promotion workflows in Java and Spring Boot while orchestrating Valkey, SQL Server, Elasticsearch, and Azure.",
    iconKey: "spring-boot",
    technologies: [
      { label: "Java", iconKey: "java" },
      { label: "Spring Boot", iconKey: "spring-boot" },
      { label: "Spring Data JPA", iconKey: "spring-jpa" },
    ],
    projectSlug: "enterprise-price-engine",
    projectTitle: "Enterprise Price Engine",
  },
  cache: {
    id: "cache",
    layer: "03 // VALKEY DISTRIBUTED CACHE",
    title: "Valkey Distributed Cache",
    subtitle: "Cache Lookup · Hit / Miss",
    purpose:
      "Accelerates frequent Price Determination reads via Cache Lookup. Returns hot pricing state immediately on a Cache Hit, or warms from SQL Server on a Cache Miss.",
    iconKey: "valkey",
    technologies: [
      { label: "Valkey", iconKey: "valkey" },
      { label: "Redis", iconKey: "redis" },
    ],
    projectSlug: "enterprise-price-engine",
    projectTitle: "Enterprise Price Engine",
  },
  database: {
    id: "database",
    layer: "04 // SQL SERVER DATABASE",
    title: "SQL Server Database",
    subtitle: "Relational Source of Truth",
    purpose:
      "Maintains normalized relational pricing definitions, promotion rules, and synchronized integration records during Cache Miss fallbacks and SAP updates.",
    iconKey: "sql-server",
    technologies: [
      { label: "SQL Server", iconKey: "sql-server" },
      { label: "SQL", iconKey: "sql" },
    ],
    projectSlug: "enterprise-price-engine",
    projectTitle: "Enterprise Price Engine",
  },
  search: {
    id: "search",
    layer: "05 // SEARCH & INDEXING",
    title: "Elasticsearch",
    subtitle: "Indexed Catalog Lookup",
    purpose:
      "Serves high-volume multi-attribute catalog queries from inverted indexes so heavy read searches stay isolated from primary transactional SQL Server tables.",
    iconKey: "elasticsearch",
    technologies: [{ label: "Elasticsearch", iconKey: "elasticsearch" }],
    projectSlug: "enterprise-price-engine",
    projectTitle: "Enterprise Price Engine",
  },
  cloud: {
    id: "cloud",
    layer: "06 // CLOUD STORAGE",
    title: "Azure Blob Storage",
    subtitle: "Data Synchronization",
    purpose:
      "Stores serialized snapshot exports and scheduled Data Synchronization payloads in durable Microsoft Azure storage containers.",
    iconKey: "azure-blob",
    technologies: [
      { label: "Microsoft Azure", iconKey: "azure" },
      { label: "Azure Blob", iconKey: "azure-blob" },
      { label: "Docker", iconKey: "docker" },
    ],
    projectSlug: "enterprise-price-engine",
    projectTitle: "Enterprise Price Engine",
  },
  integration: {
    id: "integration",
    layer: "07 // ENTERPRISE BRIDGE",
    title: "SAP ERP Integration",
    subtitle: "Data Synchronization · SOAP",
    purpose:
      "Receives SOAP/XML master catalog and price feed updates from external ERP systems, persists changes cleanly, and refreshes downstream caches.",
    iconKey: "sap",
    technologies: [
      { label: "SAP Integration", iconKey: "sap" },
      { label: "SOAP", iconKey: "soap" },
    ],
    projectSlug: "enterprise-price-engine",
    projectTitle: "Enterprise Price Engine",
  },
};

interface WorkflowDefinition {
  id: ArchWorkflowMode;
  shortLabel: string;
  focusNode: ArchNodeId;
  activeNodes: ArchNodeId[];
  activeEdges: Array<[ArchNodeId, ArchNodeId]>;
  badge: string;
  summary: string;
  operations: string[];
  sampleRequest: string;
  sampleResponse: string;
}

const SYSTEM_WORKFLOWS: WorkflowDefinition[] = [
  {
    id: "cache-hit",
    shortLabel: "Cache Hit",
    focusNode: "cache",
    activeNodes: ["api", "backend", "cache"],
    activeEdges: [
      ["api", "backend"],
      ["backend", "cache"],
    ],
    badge: "CACHE HIT · VALKEY MEMORY READ",
    summary:
      "Cache Hit path: API Gateway routes a Price Determination request into Backend Services, Cache Lookup matches in Valkey Distributed Cache, and SQL Server stays completely bypassed.",
    operations: [
      "1. API Gateway validates pricing request parameters.",
      "2. Backend Services runs Price Determination key check.",
      "3. Valkey Distributed Cache returns Cache Hit immediately.",
      "4. SQL Server Database remains idle for zero contention.",
    ],
    sampleRequest: `GET /api/v1/catalog/price-lookup?item=SKU-104&channel=WEB
Accept: application/json`,
    sampleResponse: `{
  "itemCode": "SKU-104",
  "resolvedPrice": 149.00,
  "cacheLookup": "CACHE_HIT",
  "source": "VALKEY_DISTRIBUTED_CACHE",
  "dbFallbackTriggered": false
}`,
  },
  {
    id: "cache-miss",
    shortLabel: "Cache Miss",
    focusNode: "database",
    activeNodes: ["api", "backend", "cache", "database"],
    activeEdges: [
      ["api", "backend"],
      ["backend", "cache"],
      ["backend", "database"],
      ["cache", "database"],
    ],
    badge: "CACHE MISS -> SQL SERVER -> WARM CACHE",
    summary:
      "Cache Miss fallback: Cache Lookup misses in Valkey, Backend Services queries SQL Server Database for Price Determination, then warms Valkey Distributed Cache for subsequent hits.",
    operations: [
      "1. API Gateway dispatches request to Backend Services.",
      "2. Valkey Cache Lookup misses (key absent or invalidated).",
      "3. Backend Services queries authoritative SQL Server Database.",
      "4. Result populates Valkey cache before returning cleanly.",
    ],
    sampleRequest: `GET /api/v1/catalog/price-lookup?item=SKU-908&promo=SEASONAL
Accept: application/json`,
    sampleResponse: `{
  "itemCode": "SKU-908",
  "resolvedPrice": 189.50,
  "cacheLookup": "CACHE_MISS",
  "source": "SQL_SERVER_DATABASE",
  "cacheWarmed": "VALKEY_DISTRIBUTED_CACHE"
}`,
  },
  {
    id: "search",
    shortLabel: "Search",
    focusNode: "search",
    activeNodes: ["api", "backend", "search"],
    activeEdges: [
      ["api", "backend"],
      ["backend", "search"],
    ],
    badge: "ELASTICSEARCH INDEX QUERY",
    summary:
      "Search workflow: API Gateway passes filter predicates through Backend Services to Elasticsearch to resolve indexed catalog matches without locking relational tables.",
    operations: [
      "1. API Gateway validates filter predicates and page bounds.",
      "2. Backend Services builds structured query DSL.",
      "3. Elasticsearch executes inverted-index document search.",
      "4. Ranked catalog matches return via typed response DTO.",
    ],
    sampleRequest: `POST /api/v1/catalog/search
Content-Type: application/json
{ "query": "modular-service", "limit": 10 }`,
    sampleResponse: `{
  "engine": "ELASTICSEARCH",
  "index": "catalog-items-v2",
  "matchedCount": 4,
  "status": "INDEX_QUERY_COMPLETE"
}`,
  },
  {
    id: "cloud",
    shortLabel: "Cloud Sync",
    focusNode: "cloud",
    activeNodes: ["backend", "database", "cloud"],
    activeEdges: [
      ["backend", "database"],
      ["backend", "cloud"],
      ["database", "cloud"],
    ],
    badge: "AZURE BLOB · DATA SYNCHRONIZATION",
    summary:
      "Cloud Data Synchronization: Backend Services extracts verified pricing slices from SQL Server Database and writes durable snapshots to Azure Blob Storage.",
    operations: [
      "1. Backend Services reads verified slice from SQL Server.",
      "2. Data Synchronization serializes & validates payload.",
      "3. Azure Blob Storage writes durable container snapshot.",
      "4. Synchronization audit marker records completion.",
    ],
    sampleRequest: `POST /api/v1/cloud/sync-snapshot
Content-Type: application/json
{ "container": "catalog-exports", "format": "JSON" }`,
    sampleResponse: `{
  "provider": "MICROSOFT_AZURE",
  "storage": "AZURE_BLOB_STORAGE",
  "workflow": "DATA_SYNCHRONIZATION",
  "blobPath": "snapshots/2026/batch-01.json",
  "status": "ARCHIVED"
}`,
  },
  {
    id: "integration",
    shortLabel: "Integration",
    focusNode: "integration",
    activeNodes: ["integration", "backend", "database", "cache"],
    activeEdges: [
      ["integration", "backend"],
      ["integration", "database"],
      ["backend", "database"],
      ["backend", "cache"],
    ],
    badge: "SAP ERP INTEGRATION · DATA SYNC",
    summary:
      "SAP ERP Integration workflow: inbound SOAP/XML payloads normalize in Backend Services, commit transactionally to SQL Server Database, and invalidate Valkey Distributed Cache.",
    operations: [
      "1. SAP ERP Integration dispatches SOAP/XML price feed.",
      "2. Backend Services maps XML contracts to Java domain models.",
      "3. SQL Server Database commits transactional updates.",
      "4. Valkey Distributed Cache invalidates stale keys cleanly.",
    ],
    sampleRequest: `POST /api/v1/integration/erp-inbound
Content-Type: application/xml
<SyncBatch id="ERP-882"><Status>READY</Status></SyncBatch>`,
    sampleResponse: `{
  "connector": "SAP_ERP_INTEGRATION",
  "persistedStore": "SQL_SERVER_DATABASE",
  "cacheAction": "INVALIDATED_AND_WARMED",
  "status": "SYNCHRONIZED"
}`,
  },
];

const ORDERED_NODES: ArchNodeId[] = [
  "api",
  "backend",
  "cache",
  "database",
  "search",
  "cloud",
  "integration",
];

const SVG_NODES: Array<{
  id: ArchNodeId;
  x: number;
  y: number;
  shortName: string;
  sub: string;
}> = [
  { id: "api", x: 76, y: 120, shortName: "API Gateway", sub: "REST Ingress" },
  {
    id: "backend",
    x: 204,
    y: 120,
    shortName: "Backend Services",
    sub: "Price Determ.",
  },
  {
    id: "cache",
    x: 332,
    y: 52,
    shortName: "Valkey Cache",
    sub: "Cache Lookup",
  },
  {
    id: "database",
    x: 356,
    y: 138,
    shortName: "SQL Server DB",
    sub: "Source Store",
  },
  { id: "search", x: 318, y: 232, shortName: "Elasticsearch", sub: "Search Index" },
  {
    id: "cloud",
    x: 468,
    y: 174,
    shortName: "Azure Blob",
    sub: "Data Sync",
  },
  {
    id: "integration",
    x: 92,
    y: 232,
    shortName: "SAP ERP Sync",
    sub: "SOAP / XML",
  },
];

export function ArchitectureLabSection() {
  const pathname = usePathname();
  const { focusProject } = useSmoothScroll();

  const [sceneReady, setSceneReady] = useState(false);
  const [workflowId, setWorkflowId] = useState<ArchWorkflowMode>("cache-hit");
  const [selectedNodeId, setSelectedNodeId] = useState<ArchNodeId>("cache");
  const [runCounter, setRunCounter] = useState<number>(0);

  const workflow =
    SYSTEM_WORKFLOWS.find((w) => w.id === workflowId) ?? SYSTEM_WORKFLOWS[0];
  const activeComponent = ARCH_COMPONENTS[selectedNodeId];

  const replayFlowSequence = useCallback(() => {
    setRunCounter((c) => c + 1);
  }, []);

  const selectWorkflow = useCallback((nextId: ArchWorkflowMode) => {
    const next =
      SYSTEM_WORKFLOWS.find((w) => w.id === nextId) ?? SYSTEM_WORKFLOWS[0];
    setWorkflowId(nextId);
    setSelectedNodeId(next.focusNode);
    setRunCounter((c) => c + 1);
  }, []);

  const handleSelectNode = useCallback(
    (nodeId: ArchNodeId) => {
      setSelectedNodeId(nodeId);
      if (nodeId === "cache") selectWorkflow("cache-hit");
      else if (nodeId === "database" && workflowId === "cache-hit") {
        selectWorkflow("cache-miss");
      } else if (nodeId === "search") selectWorkflow("search");
      else if (nodeId === "cloud") selectWorkflow("cloud");
      else if (nodeId === "integration") selectWorkflow("integration");
    },
    [workflowId, selectWorkflow],
  );

  const svgTopologyFallback = (
    <svg
      viewBox="0 0 540 285"
      className="w-full h-full max-h-[310px]"
      fill="none"
      role="img"
      aria-label="Interactive labeled system architecture topology"
    >
      {/* Base Topology Paths */}
      <path
        d="M76 120 L204 120 M204 120 L332 52 M204 120 L356 138 M332 52 L356 138 M204 120 L318 232 M204 120 L468 174 M356 138 L468 174 M92 232 L204 120 M92 232 L356 138"
        stroke="#1E293B"
        strokeWidth="2"
      />

      {/* Active Flow Animated Paths */}
      {workflow.activeEdges.map(([fromId, toId]) => {
        const a = SVG_NODES.find((n) => n.id === fromId);
        const b = SVG_NODES.find((n) => n.id === toId);
        if (!a || !b) return null;
        return (
          <line
            key={`${fromId}-${toId}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={workflow.id === "cache-miss" ? "#7C3AED" : "#38BDF8"}
            strokeOpacity="0.82"
            strokeWidth="2.4"
            className="flow-packet"
          />
        );
      })}

      {/* Labeled Tappable Nodes */}
      {SVG_NODES.map((node) => {
        const isSel = node.id === selectedNodeId;
        const isAct = workflow.activeNodes.includes(node.id);
        const dynamicSub =
          node.id === "cache"
            ? workflow.id === "cache-hit"
              ? "Cache Hit"
              : workflow.id === "cache-miss"
                ? "Cache Miss"
                : "Cache Lookup"
            : node.sub;

        return (
          <g
            key={node.id}
            onClick={() => handleSelectNode(node.id)}
            style={{ cursor: "pointer" }}
          >
            <circle
              cx={node.x}
              cy={node.y}
              r={isSel ? 17 : 13}
              fill={isSel ? "#2563EB" : isAct ? "#162254" : "#0F183D"}
              stroke={
                isSel
                  ? "#38BDF8"
                  : isAct
                    ? workflow.id === "cache-miss"
                      ? "#7C3AED"
                      : "#38BDF8"
                    : "#475569"
              }
              strokeWidth={isSel ? 2.2 : 1.4}
            />
            <rect
              x={node.x - 52}
              y={node.y - 38}
              width={104}
              height={24}
              rx={4}
              fill="#080E26"
              fillOpacity="0.94"
              stroke={isSel ? "#38BDF8" : isAct ? "#2563EB" : "#1E293B"}
              strokeWidth={1}
            />
            <text
              x={node.x}
              y={node.y - 26}
              textAnchor="middle"
              fill={isSel || isAct ? "#F8FAFC" : "#94A3B8"}
              fontSize="9.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {node.shortName}
            </text>
            <text
              x={node.x}
              y={node.y - 17}
              textAnchor="middle"
              fill={
                node.id === "cache" && workflow.id === "cache-miss"
                  ? "#F59E0B"
                  : "#38BDF8"
              }
              fontSize="7.5"
              fontFamily="monospace"
            >
              {dynamicSub}
            </text>
          </g>
        );
      })}
    </svg>
  );

  const openProjectTitle =
    activeComponent.projectSlug === "enterprise-price-engine"
      ? "Open Price Engine"
      : `Open ${activeComponent.projectTitle}`;

  return (
    <section
      id="architecture-lab"
      className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-20 md:py-28 lg:py-32 scroll-mt-24 relative z-10"
    >
      <SectionHeader
        eyebrow="04 // ENGINEERING ARCHITECTURE"
        headline="Interactive 3D system workflows & architecture topology."
        description="Inspect labeled system components in 3D or switch between Cache Hit, Cache Miss, Search, Cloud Sync, and Integration workflows to trace live Price Determination, Cache Lookup, and Data Synchronization."
        as="h2"
      />

      <ScrollReveal
        variant="drop"
        className="rounded-xl bg-surface-container border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
      >
        {/* Interactive System Workflow Selector */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md pb-gutter-md border-b border-outline-variant">
          <div
            className="flex items-center gap-gutter-xs overflow-x-auto no-scrollbar pb-1 md:pb-0 md:flex-wrap"
            role="tablist"
            aria-label="Interactive system workflows"
          >
            {SYSTEM_WORKFLOWS.map((item) => {
              const active = item.id === workflow.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectWorkflow(item.id)}
                  className={cn(
                    "shrink-0 px-gutter-md py-gutter-xs rounded-sm border font-body text-label-lg transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
                    active
                      ? item.id === "cache-miss"
                        ? "bg-secondary text-on-secondary border-primary-light/70 shadow-[0_0_18px_-6px_rgba(124,58,237,0.65)]"
                        : "bg-primary text-on-primary border-primary-light/75 shadow-[0_0_18px_-6px_rgba(56,189,248,0.6)]"
                      : "bg-surface border-outline-variant text-on-surface-variant hover:text-primary-light hover:border-primary-light/60",
                  )}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={replayFlowSequence}
            className="self-start md:self-auto inline-flex items-center gap-2 px-gutter-md py-1.5 rounded bg-surface border border-primary-light/50 font-mono text-[11px] uppercase tracking-wider text-primary-light hover:bg-primary/15 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
          >
            <span className="w-2 h-2 rounded-full bg-primary-light animate-pulse motion-reduce:animate-none" />
            <span>Animate Data Flow</span>
          </button>
        </div>

        {/* Interactive 3D System Scene (Desktop/Tablet) + Always-Visible Labeled SVG Fallback */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          <div className="lg:col-span-7 relative rounded-lg bg-[#040714] border border-outline-variant overflow-hidden h-[310px] sm:h-[360px] flex items-center justify-center">
            <ResilientWebGLStage
              minWidth={768}
              loadingLabel="Loading 3D..."
              onPrewarm={prewarmArchCanvas}
              svgFallback={svgTopologyFallback}
              render3D={({ inView, onReady, onWebGLError }) => (
                <div className="w-full h-full cursor-grab active:cursor-grabbing bg-[#040714]">
                  <Architecture3DCanvas
                    inView={inView}
                    workflowId={workflow.id}
                    selectedNodeId={selectedNodeId}
                    activeNodeIds={workflow.activeNodes}
                    activeEdges={workflow.activeEdges}
                    onSelectNode={handleSelectNode}
                    onWebGLError={onWebGLError}
                    onReady={() => {
                      onReady();
                      setSceneReady(true);
                    }}
                  />
                </div>
              )}
            />

            <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 z-30">
              <span
                className={cn(
                  "px-2.5 py-1 rounded bg-surface/90 border font-mono text-[10px] uppercase tracking-wider backdrop-blur-sm",
                  workflow.id === "cache-miss"
                    ? "border-secondary/70 text-warning"
                    : "border-primary-light/50 text-primary-light",
                )}
              >
                {workflow.badge}
              </span>
            </div>

            <div className="pointer-events-none absolute bottom-2.5 right-3 z-30 hidden sm:flex items-center">
              <span className="px-2.5 py-1 rounded bg-surface/85 border border-outline-variant font-mono text-[10px] text-on-surface-muted backdrop-blur-sm">
                Click any labeled node{sceneReady ? " · Drag to orbit" : ""}
              </span>
            </div>
          </div>

          {/* Inspected Component Panel */}
          <div className="lg:col-span-5 rounded-lg bg-surface border border-primary-light/35 p-gutter-md flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-primary-light">
                  {activeComponent.layer}
                </span>
                <TechIcon
                  iconKey={activeComponent.iconKey}
                  className="w-5 h-5 shrink-0"
                />
              </div>

              <h3 className="font-title text-title-lg text-on-surface">
                {activeComponent.title}
              </h3>
              <span className="font-mono text-[11px] text-primary-light">
                {activeComponent.subtitle}
              </span>
              <p className="font-body text-body-sm text-on-surface-variant pt-1">
                {activeComponent.purpose}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {activeComponent.technologies.map((tech) => (
                  <span
                    key={tech.label}
                    className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-surface-container border border-outline-variant font-mono text-[10px] text-on-surface"
                  >
                    <TechIcon iconKey={tech.iconKey} className="w-3.5 h-3.5" />
                    <span>{tech.label}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-gutter-sm border-t border-outline-variant/60 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-col">
                <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-muted">
                  Associated Project
                </span>
                <span className="font-body text-body-sm text-on-surface">
                  {activeComponent.projectTitle}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/projects/${activeComponent.projectSlug}`}
                  onClick={() =>
                    saveCaseStudyReturnContext(pathname, window.scrollY)
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-primary text-on-primary font-body text-body-sm hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
                >
                  <span>{openProjectTitle}</span>
                  <UiIcon name="arrow_forward" className="w-3.5 h-3.5" />
                </Link>
                {pathname === "/" ? (
                  <button
                    type="button"
                    onClick={() => focusProject(activeComponent.projectSlug)}
                    className="font-mono text-[10px] uppercase tracking-wider text-primary-light hover:underline"
                  >
                    Scroll
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        {/* All 7 Interactive System Nodes (Touch, Keyboard & Mouse Accessible) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {ORDERED_NODES.map((id) => {
            const comp = ARCH_COMPONENTS[id];
            const selected = id === selectedNodeId;
            const inActiveFlow = workflow.activeNodes.includes(id);

            return (
              <button
                key={id}
                type="button"
                aria-pressed={selected}
                onClick={() => handleSelectNode(id)}
                className={cn(
                  "rounded-lg border p-2.5 text-left flex flex-col gap-1 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light active:scale-[0.98]",
                  selected
                    ? "bg-surface-elevated border-primary-light shadow-[0_0_20px_-8px_rgba(56,189,248,0.6)]"
                    : inActiveFlow
                      ? "bg-surface border-primary/50 hover:border-primary-light"
                      : "bg-surface/60 border-outline-variant hover:border-primary-light/60",
                )}
              >
                <div className="flex items-center justify-between gap-1">
                  <TechIcon iconKey={comp.iconKey} className="w-4 h-4 shrink-0" />
                  {inActiveFlow ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-light" />
                  ) : null}
                </div>
                <span className="font-headline text-xs text-on-surface truncate">
                  {comp.title}
                </span>
                <span className="font-mono text-[9px] text-on-surface-muted truncate">
                  {comp.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Workflow Summary + Sequence of Operations + Illustrative Payloads */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md pt-gutter-sm border-t border-outline-variant/60">
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <p className="font-body text-body-sm text-on-surface-variant">
              {workflow.summary}
            </p>
            <div className="flex flex-col gap-1 pt-1">
              <span className="font-mono text-[10px] uppercase tracking-wider text-primary-light">
                Sequence of Operations
              </span>
              <WorkflowOperationsSequence
                key={`${workflow.id}-${runCounter}`}
                operations={workflow.operations}
                initialCompleted={runCounter === 0}
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="rounded-lg bg-surface border border-outline-variant p-gutter-md flex flex-col gap-2 overflow-hidden">
              <span className="font-mono text-[10px] uppercase tracking-wider text-primary-light">
                Sample Request
              </span>
              <pre className="font-mono text-[11px] leading-relaxed text-on-surface-variant overflow-x-auto whitespace-pre-wrap break-words">
                {workflow.sampleRequest}
              </pre>
            </div>

            <div className="rounded-lg bg-surface border border-outline-variant p-gutter-md flex flex-col gap-2 overflow-hidden">
              <span className="font-mono text-[10px] uppercase tracking-wider text-primary-light">
                Simulated Response
              </span>
              <pre className="font-mono text-[11px] leading-relaxed text-on-surface overflow-x-auto whitespace-pre-wrap break-words">
                {workflow.sampleResponse}
              </pre>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

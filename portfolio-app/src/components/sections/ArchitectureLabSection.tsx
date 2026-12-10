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
  frontend: {
    id: "frontend",
    layer: "01 // FRONTEND ENGINEERING",
    title: "Frontend UI",
    subtitle: "React · Next.js · TypeScript",
    purpose:
      "Delivers responsive, accessible user interfaces and typed API consumers built with Next.js App Router, React components, TypeScript, and Tailwind CSS.",
    iconKey: "react",
    technologies: [
      { label: "React", iconKey: "react" },
      { label: "Next.js", iconKey: "nextjs" },
      { label: "TypeScript", iconKey: "typescript" },
      { label: "Tailwind CSS", iconKey: "tailwind" },
    ],
    projectSlug: "kalphoenix-technology-website",
    projectTitle: "Kalphoenix Technology",
  },
  api: {
    id: "api",
    layer: "02 // API GATEWAY",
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
    id: "frontend",
    shortLabel: "Frontend UI",
    focusNode: "frontend",
    activeNodes: ["frontend", "api", "backend"],
    activeEdges: [
      ["frontend", "api"],
      ["api", "backend"],
    ],
    badge: "FRONTEND TIER · REACT / NEXT.JS / TS",
    summary:
      "Frontend Engineering path: Next.js App Router, React, and TypeScript interfaces structure client interactions and issue typed requests into the REST API Gateway.",
    operations: [
      "1. React & TypeScript UI captures structured catalog query.",
      "2. Next.js client layer dispatches typed REST API request.",
      "3. API Gateway validates contracts and routes cleanly.",
      "4. Backend Services returns strongly typed response DTO.",
    ],
    sampleRequest: `GET /api/v1/services/overview?locale=en
Accept: application/json`,
    sampleResponse: `{
  "layer": "FRONTEND_ENGINEERING",
  "stack": ["React", "Next.js", "TypeScript"],
  "gatewayContract": "VALIDATED",
  "status": "RENDERED"
}`,
  },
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
  "frontend",
  "api",
  "backend",
  "cache",
  "database",
  "search",
  "cloud",
  "integration",
];

const LAYER_SWIMLANES = [
  { x: 10, w: 96, title: "01 FRONTEND", fill: "#FAF9FC" },
  { x: 112, w: 104, title: "02 GATEWAY & ERP", fill: "#F4F0FA" },
  { x: 222, w: 112, title: "03 BACKEND", fill: "#FAF9FC" },
  { x: 340, w: 146, title: "04 CACHE · DB · SEARCH", fill: "#E6DDF5" },
  { x: 492, w: 118, title: "05 CLOUD", fill: "#FAF9FC" },
];

const SVG_EDGES: Array<[ArchNodeId, ArchNodeId]> = [
  ["frontend", "api"],
  ["api", "backend"],
  ["backend", "cache"],
  ["backend", "database"],
  ["cache", "database"],
  ["backend", "search"],
  ["backend", "cloud"],
  ["database", "cloud"],
  ["integration", "backend"],
  ["integration", "database"],
];

const SVG_NODES: Array<{
  id: ArchNodeId;
  x: number;
  y: number;
  shortName: string;
  sub: string;
}> = [
  { id: "frontend", x: 58, y: 114, shortName: "Frontend UI", sub: "React · Next.js" },
  { id: "api", x: 164, y: 114, shortName: "API Gateway", sub: "REST Ingress" },
  {
    id: "integration",
    x: 164,
    y: 226,
    shortName: "SAP ERP Sync",
    sub: "SOAP / XML",
  },
  {
    id: "backend",
    x: 278,
    y: 136,
    shortName: "Backend Services",
    sub: "Spring Boot",
  },
  {
    id: "cache",
    x: 413,
    y: 62,
    shortName: "Valkey Cache",
    sub: "Cache Lookup",
  },
  {
    id: "database",
    x: 413,
    y: 148,
    shortName: "SQL Server DB",
    sub: "Source Store",
  },
  { id: "search", x: 413, y: 234, shortName: "Elasticsearch", sub: "Search Index" },
  {
    id: "cloud",
    x: 551,
    y: 148,
    shortName: "Azure Blob",
    sub: "Data Sync",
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
      if (nodeId === "frontend") selectWorkflow("frontend");
      else if (nodeId === "cache") selectWorkflow("cache-hit");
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
      viewBox="0 0 620 282"
      className="w-full h-full max-h-[340px]"
      fill="none"
      role="img"
      aria-label="Interactive labeled system architecture topology"
    >
      <defs>
        <marker
          id="arch-arrow-base"
          markerWidth="6"
          markerHeight="6"
          refX="5"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L6,3 L0,6 Z" fill="#B4A2D4" />
        </marker>
        <marker
          id="arch-arrow-active"
          markerWidth="7"
          markerHeight="7"
          refX="5.5"
          refY="3.5"
          orient="auto"
        >
          <path
            d="M0,0 L7,3.5 L0,7 Z"
            fill={workflow.id === "cache-miss" ? "#B45309" : "#7651A8"}
          />
        </marker>
      </defs>

      {/* Layered Swimlanes (Frontend -> Gateway/ERP -> Backend -> Cache/DB/Search -> Cloud) */}
      {LAYER_SWIMLANES.map((lane) => (
        <g key={lane.title}>
          <rect
            x={lane.x}
            y={8}
            width={lane.w}
            height={266}
            rx={8}
            fill={lane.fill}
            fillOpacity="0.82"
            stroke="#CEC3E2"
            strokeWidth="1"
          />
          <text
            x={lane.x + lane.w / 2}
            y={22}
            textAnchor="middle"
            fill="#554D74"
            fontSize="7"
            fontWeight="600"
            fontFamily="monospace"
          >
            {lane.title}
          </text>
        </g>
      ))}

      {/* Base Directional Topology Connectors */}
      {SVG_EDGES.map(([fromId, toId]) => {
        const a = SVG_NODES.find((n) => n.id === fromId);
        const b = SVG_NODES.find((n) => n.id === toId);
        if (!a || !b) return null;
        return (
          <line
            key={`base-${fromId}-${toId}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="#C9B4E8"
            strokeWidth="1.6"
            markerEnd="url(#arch-arrow-base)"
          />
        );
      })}

      {/* Active Flow Directional Paths */}
      {workflow.activeEdges.map(([fromId, toId]) => {
        const a = SVG_NODES.find((n) => n.id === fromId);
        const b = SVG_NODES.find((n) => n.id === toId);
        if (!a || !b) return null;
        return (
          <line
            key={`act-${fromId}-${toId}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={workflow.id === "cache-miss" ? "#B45309" : "#7651A8"}
            strokeOpacity="0.9"
            strokeWidth="2.4"
            markerEnd="url(#arch-arrow-active)"
            className="flow-packet"
          />
        );
      })}

      {/* Labeled Tappable Layer Nodes */}
      {SVG_NODES.map((node) => {
        const isSel = node.id === selectedNodeId;
        const isAct = workflow.activeNodes.includes(node.id);
        const isWarn = node.id === "cache" && workflow.id === "cache-miss";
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
              r={isSel ? 13 : 10}
              fill={
                isWarn
                  ? "#B45309"
                  : isSel
                    ? "#7651A8"
                    : isAct
                      ? "#D8CDE9"
                      : "#FAF9FC"
              }
              stroke={
                isWarn
                  ? "#B45309"
                  : isSel
                    ? "#7651A8"
                    : isAct
                      ? "#7651A8"
                      : "#9A8BB8"
              }
              strokeWidth={isSel ? 2.2 : 1.5}
            />
            <rect
              x={node.x - 46}
              y={node.y - 34}
              width={92}
              height={22}
              rx={5}
              fill={isSel ? "#FAF9FC" : isAct ? "#F4F0FA" : "#FAF9FC"}
              stroke={isSel ? "#7651A8" : isAct ? "#9F83CA" : "#CEC3E2"}
              strokeWidth={isSel ? 1.4 : 1}
            />
            <text
              x={node.x}
              y={node.y - 24}
              textAnchor="middle"
              fill={isSel || isAct ? "#141126" : "#3D355C"}
              fontSize="8.5"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              {node.shortName}
            </text>
            <text
              x={node.x}
              y={node.y - 15}
              textAnchor="middle"
              fill={
                isWarn
                  ? "#B45309"
                  : isSel || isAct
                    ? "#7651A8"
                    : "#554D74"
              }
              fontSize="7"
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
      className="w-full max-w-6xl mx-auto px-gutter-md md:px-gutter-xl lg:px-page-margin py-20 md:py-28 lg:py-32 scroll-mt-24 relative z-10 overflow-x-clip"
    >
      <SectionHeader
        eyebrow="04 // ENGINEERING ARCHITECTURE"
        headline="Layered core technology architecture & interactive system workflows."
        description="Explore how Frontend UI, API Gateway, Java/Spring Boot Backend Services, Valkey Caching, SQL Server, Elasticsearch, Azure Blob Storage, and SAP ERP connectors work together across projects."
        as="h2"
      />

      <ScrollReveal
        variant="drop"
        className="w-full min-w-0 rounded-xl bg-surface border border-outline-variant p-gutter-md sm:p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg shadow-[0_12px_32px_-16px_rgba(118,81,168,0.18)]"
      >
        {/* Interactive System Workflow Selector */}
        <div className="w-full min-w-0 flex flex-col md:flex-row md:items-center justify-between gap-gutter-md pb-gutter-md border-b border-outline-variant">
          <div
            className="w-full min-w-0 flex items-center gap-gutter-xs overflow-x-auto touch-pan-x no-scrollbar pb-1 md:pb-0 md:flex-wrap"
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
                        ? "bg-warning text-on-warning border-warning/80 shadow-[0_6px_16px_-6px_rgba(180,83,9,0.4)]"
                        : "bg-secondary text-on-secondary border-secondary/80 shadow-[0_6px_16px_-6px_rgba(118,81,168,0.4)]"
                      : "bg-surface-container-low border-outline-variant text-on-surface-variant hover:text-primary-light hover:border-outline",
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
            className="hidden md:inline-flex self-start md:self-auto shrink-0 items-center gap-2 px-gutter-md py-1.5 rounded bg-surface-container border border-outline-variant font-mono text-[11px] uppercase tracking-wider text-primary-light hover:bg-surface-elevated active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light"
          >
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse motion-reduce:animate-none" />
            <span>Animate Data Flow</span>
          </button>
        </div>

        {/* Soft Lavender & Pearl Interactive Layered Architecture Diagram + Inspected Node Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch min-w-0">
          {/* Desktop / Tablet 3D + Horizontal Swimlane Topology */}
          <div className="hidden md:flex lg:col-span-7 min-w-0 relative rounded-lg bg-[#F0EDF7] border border-outline-variant overflow-hidden h-[360px] items-center justify-center">
            <ResilientWebGLStage
              minWidth={768}
              surfaceClassName="bg-[#F0EDF7]"
              loadingLabel="Loading 3D..."
              onPrewarm={prewarmArchCanvas}
              svgFallback={svgTopologyFallback}
              render3D={({ inView, onReady, onWebGLError }) => (
                <div className="w-full h-full cursor-grab active:cursor-grabbing bg-[#F0EDF7]">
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
                  "px-2.5 py-1 rounded bg-[#FAF9FC]/96 border font-mono text-[10px] uppercase tracking-wider",
                  workflow.id === "cache-miss"
                    ? "border-warning/60 text-warning"
                    : "border-outline text-primary-light",
                )}
              >
                {workflow.badge}
              </span>
            </div>

            <div className="pointer-events-none absolute bottom-2.5 right-3 z-30 flex items-center">
              <span className="px-2.5 py-1 rounded bg-[#FAF9FC]/96 border border-outline-variant font-mono text-[10px] text-on-surface-muted">
                Click any layer node{sceneReady ? " · Drag to orbit" : ""}
              </span>
            </div>
          </div>

          {/* Mobile Vertical Structured Architecture Flow (readable >=11px labels, zero SVG shrink) */}
          <div
            className="flex md:hidden flex-col gap-2 rounded-lg bg-[#F0EDF7] border border-outline-variant p-3"
            aria-label="Mobile layered architecture flow"
          >
            <div className="flex items-center justify-between gap-2 pb-1">
              <span
                className={cn(
                  "px-2.5 py-1 rounded bg-[#FAF9FC] border font-mono text-[10px] uppercase tracking-wider",
                  workflow.id === "cache-miss"
                    ? "border-warning/60 text-warning"
                    : "border-outline text-primary-light",
                )}
              >
                {workflow.badge}
              </span>
              <span className="font-mono text-[10px] text-on-surface-muted">
                Tap node
              </span>
            </div>

            {(
              [
                { code: "01", title: "Frontend UI", ids: ["frontend"] as ArchNodeId[] },
                {
                  code: "02",
                  title: "Gateway & ERP Integration",
                  ids: ["api", "integration"] as ArchNodeId[],
                },
                { code: "03", title: "Core Backend", ids: ["backend"] as ArchNodeId[] },
                {
                  code: "04",
                  title: "Cache · SQL · Search",
                  ids: ["cache", "database", "search"] as ArchNodeId[],
                },
                { code: "05", title: "Cloud Storage", ids: ["cloud"] as ArchNodeId[] },
              ]
            ).map((tier, idx, arr) => {
              const tierActive = tier.ids.some((id) =>
                workflow.activeNodes.includes(id),
              );
              return (
                <div key={tier.code} className="flex flex-col items-stretch">
                  <div
                    className={cn(
                      "rounded-md border p-2 transition-colors",
                      tierActive
                        ? "bg-[#FCFAFF] border-secondary/55 shadow-sm"
                        : "bg-[#FAF9FC]/80 border-outline-variant",
                    )}
                  >
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-on-surface-muted mb-1.5">
                      {tier.code} · {tier.title}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {tier.ids.map((id) => {
                        const nodeMeta = SVG_NODES.find((n) => n.id === id);
                        if (!nodeMeta) return null;
                        const isSel = id === selectedNodeId;
                        const isAct = workflow.activeNodes.includes(id);
                        const isWarn =
                          id === "cache" && workflow.id === "cache-miss";
                        const subText =
                          id === "cache"
                            ? workflow.id === "cache-hit"
                              ? "Cache Hit"
                              : workflow.id === "cache-miss"
                                ? "Cache Miss"
                                : "Lookup"
                            : nodeMeta.sub;

                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => handleSelectNode(id)}
                            aria-pressed={isSel}
                            className={cn(
                              "flex-1 min-w-[110px] px-2.5 py-2 rounded border text-left transition-colors active:scale-[0.98]",
                              isWarn
                                ? "bg-warning/15 border-warning text-warning"
                                : isSel
                                  ? "bg-secondary/15 border-secondary text-on-surface shadow-sm"
                                  : isAct
                                    ? "bg-[#E6DDF5]/70 border-outline text-on-surface"
                                    : "bg-surface border-outline-variant text-on-surface-variant",
                            )}
                          >
                            <span className="block font-headline text-xs font-semibold leading-tight">
                              {nodeMeta.shortName}
                            </span>
                            <span
                              className={cn(
                                "block font-mono text-[10px] mt-0.5",
                                isWarn ? "text-warning" : "text-primary-light",
                              )}
                            >
                              {subText}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  {idx < arr.length - 1 ? (
                    <div
                      className="flex justify-center py-0.5 text-secondary/75"
                      aria-hidden="true"
                    >
                      <span className="font-mono text-[11px] leading-none">↓</span>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Inspected Component Panel */}
          <div className="lg:col-span-5 min-w-0 rounded-lg bg-surface-container-low border border-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-md">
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

        {/* All 8 Layered System Nodes (Touch, Keyboard & Mouse Accessible) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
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
                  "min-w-0 rounded-lg border p-2.5 text-left flex flex-col gap-1 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light active:scale-[0.98]",
                  selected
                    ? "bg-surface-elevated border-secondary shadow-[0_6px_16px_-8px_rgba(118,81,168,0.45)]"
                    : inActiveFlow
                      ? "bg-surface-container border-outline hover:border-secondary"
                      : "bg-surface-container-low border-outline-variant hover:border-outline",
                )}
              >
                <div className="flex items-center justify-between gap-1">
                  <TechIcon iconKey={comp.iconKey} className="w-4 h-4 shrink-0" />
                  {inActiveFlow ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md pt-gutter-sm border-t border-outline-variant/60 min-w-0">
          <div className="lg:col-span-5 min-w-0 flex flex-col gap-gutter-sm">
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

          <div className="lg:col-span-7 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="min-w-0 rounded-lg bg-surface border border-outline-variant p-gutter-md flex flex-col gap-2 overflow-hidden">
              <span className="font-mono text-[10px] uppercase tracking-wider text-primary-light">
                Sample Request
              </span>
              <pre className="font-mono text-[11px] leading-relaxed text-on-surface-variant overflow-x-auto whitespace-pre-wrap break-all sm:break-words">
                {workflow.sampleRequest}
              </pre>
            </div>

            <div className="min-w-0 rounded-lg bg-surface border border-outline-variant p-gutter-md flex flex-col gap-2 overflow-hidden">
              <span className="font-mono text-[10px] uppercase tracking-wider text-primary-light">
                Simulated Response
              </span>
              <pre className="font-mono text-[11px] leading-relaxed text-on-surface overflow-x-auto whitespace-pre-wrap break-all sm:break-words">
                {workflow.sampleResponse}
              </pre>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

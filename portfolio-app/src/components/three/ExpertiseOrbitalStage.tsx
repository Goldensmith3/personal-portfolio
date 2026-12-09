"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ResilientWebGLStage } from "@/components/three/ResilientWebGLStage";
import { TechIcon, UiIcon } from "@/components/ui/Icons";
import { projectsContent } from "@/data/projects";
import { prewarmWebGLArchitectureChunks } from "@/lib/webgl";
import { cn } from "@/lib/utils";
import type { TechCategory, TechItem } from "@/types/portfolio";

const ExpertiseOrbitalCanvas = dynamic(
  () => import("@/components/three/ExpertiseOrbitalCanvas"),
  { ssr: false, loading: () => null },
);

interface OrbitItem extends TechItem {
  categoryTitle: string;
  leftPct: number;
  topPct: number;
  depthZ: number;
}

const FEATURED_ORBIT_LAYOUT: Array<{
  id: string;
  angleDeg: number;
  rx: number;
  ry: number;
  depthZ: number;
}> = [
  { id: "java", angleDeg: -135, rx: 24, ry: 25, depthZ: 18 },
  { id: "spring-boot", angleDeg: -45, rx: 24, ry: 25, depthZ: 20 },
  { id: "react", angleDeg: 45, rx: 24, ry: 25, depthZ: 18 },
  { id: "valkey", angleDeg: 135, rx: 24, ry: 25, depthZ: 20 },
  { id: "nextjs", angleDeg: -90, rx: 37, ry: 38, depthZ: 10 },
  { id: "typescript", angleDeg: -18, rx: 37, ry: 36, depthZ: 12 },
  { id: "elasticsearch", angleDeg: 28, rx: 37, ry: 36, depthZ: 10 },
  { id: "sql-server", angleDeg: 90, rx: 37, ry: 38, depthZ: 12 },
  { id: "azure", angleDeg: 152, rx: 37, ry: 36, depthZ: 10 },
  { id: "docker", angleDeg: -158, rx: 37, ry: 36, depthZ: 12 },
];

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

  const { orbitItems, allItemsById } = useMemo(() => {
    const byId = new Map<string, { item: TechItem; categoryTitle: string }>();
    for (const cat of categories) {
      for (const item of cat.items) {
        byId.set(item.id, { item, categoryTitle: cat.title });
      }
    }

    const mapped = FEATURED_ORBIT_LAYOUT.map((cfg) => {
      const found = byId.get(cfg.id);
      if (!found) return null;
      const rad = (cfg.angleDeg * Math.PI) / 180;
      return {
        ...found.item,
        categoryTitle: found.categoryTitle,
        leftPct: 50 + Math.cos(rad) * cfg.rx,
        topPct: 50 + Math.sin(rad) * cfg.ry,
        depthZ: cfg.depthZ,
      };
    }).filter((x): x is OrbitItem => Boolean(x));

    return { orbitItems: mapped, allItemsById: byId };
  }, [categories]);

  const activeEntry =
    allItemsById.get(selectedTechId) ??
    allItemsById.get(orbitItems[0]?.id ?? "spring-boot") ??
    null;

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

  const svgOrbitalFallback = (
    <svg
      className="w-full h-full"
      viewBox="0 0 480 280"
      fill="none"
      aria-label="Orbital technology topology diagram"
    >
      <circle cx="240" cy="140" r="115" stroke="#1E293B" strokeWidth="1" />
      <circle
        cx="240"
        cy="140"
        r="82"
        stroke="#2563EB"
        strokeOpacity="0.38"
        strokeWidth="1.2"
        className="flow-dash"
      />
      <circle
        cx="240"
        cy="140"
        r="48"
        stroke="#7C3AED"
        strokeOpacity="0.48"
        strokeWidth="1.2"
        className="flow-dash"
      />
      <g className="orbit-spin">
        <circle cx="355" cy="140" r="4.5" fill="#38BDF8" />
        <circle cx="125" cy="140" r="4.5" fill="#7C3AED" />
      </g>
      <g className="orbit-spin-rev">
        <circle cx="240" cy="58" r="4" fill="#2563EB" />
        <circle cx="240" cy="222" r="4" fill="#38BDF8" />
      </g>
      <circle
        cx="240"
        cy="140"
        r="28"
        fill="#0F183D"
        stroke="#38BDF8"
        strokeWidth="1.5"
      />
    </svg>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
      {/* Left: Interactive 3D Tech Universe / GS Core Architecture */}
      <div className="lg:col-span-7 flex flex-col gap-gutter-md">
        <div className="relative w-full aspect-[16/11] sm:aspect-[16/10] rounded-lg bg-[#040714] border border-outline-variant overflow-hidden flex items-center justify-center">
          <ResilientWebGLStage
            minWidth={768}
            svgFallback={svgOrbitalFallback}
            onPrewarm={handlePrewarm}
            showLoadingPill={false}
            render3D={({ inView, onReady, onWebGLError }) => (
              <ExpertiseOrbitalCanvas
                inView={inView}
                isTablet={isTablet}
                onReady={onReady}
                onWebGLError={onWebGLError}
              />
            )}
          />

          {/* Central GS Core Badge */}
          <span className="pointer-events-none absolute z-20 px-3 py-1 rounded-full bg-surface-container/90 border border-primary-light/45 font-mono text-[10px] tracking-[0.18em] uppercase text-primary-light shadow-[0_0_20px_rgba(56,189,248,0.28)]">
            {centerLabel}
          </span>

          {/* Desktop/Tablet Orbital Technology Nodes — select & preview only */}
          <div className="hidden md:block absolute inset-0 z-20 pointer-events-none perspective-[900px]">
            {orbitItems.map((item) => {
              const active = item.id === selectedTechId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => onSelectTech(item.id)}
                  onFocus={() => onSelectTech(item.id)}
                  onClick={() => onSelectTech(item.id)}
                  aria-pressed={active}
                  title={
                    item.projectLabel
                      ? `Select ${item.name} (${item.projectLabel})`
                      : `Select ${item.name}`
                  }
                  style={{
                    left: `${item.leftPct}%`,
                    top: `${item.topPct}%`,
                    transform: `translate(-50%, -50%) translateZ(${active ? item.depthZ + 18 : item.depthZ}px) scale(${active ? 1.1 : 1})`,
                  }}
                  className={cn(
                    "pointer-events-auto absolute inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border backdrop-blur-sm transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
                    active
                      ? "z-20 bg-surface-elevated/95 border-primary-light text-on-surface shadow-[0_0_24px_-6px_rgba(56,189,248,0.68)]"
                      : "z-10 bg-surface-container/90 border-outline-variant/90 text-on-surface-variant hover:border-primary-light/65 hover:text-on-surface",
                  )}
                >
                  <TechIcon iconKey={item.iconKey} className="w-4 h-4 shrink-0" />
                  <span className="font-mono text-[11px] whitespace-nowrap">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Tap-Selectable Technology Strip */}
        <div
          className="flex md:hidden items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          role="group"
          aria-label="Select a technology node to inspect"
        >
          {orbitItems.map((item) => {
            const active = item.id === selectedTechId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTech(item.id)}
                aria-pressed={active}
                className={cn(
                  "shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-md border font-mono text-xs transition-colors active:scale-95",
                  active
                    ? "bg-primary/20 border-primary-light text-primary-light"
                    : "bg-surface border-outline-variant text-on-surface-variant",
                )}
              >
                <TechIcon iconKey={item.iconKey} className="w-4 h-4 shrink-0" />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Synchronized GS Core Architecture Inspector & Persistent Open Project Link */}
      <div className="lg:col-span-5 flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-mono uppercase text-primary-light">
            {eyebrow}
          </span>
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
            className="rounded-lg bg-surface border border-primary-light/40 p-gutter-md shadow-[0_0_24px_-12px_rgba(56,189,248,0.35)]"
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
                      {activeEntry.categoryTitle}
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
  );
}

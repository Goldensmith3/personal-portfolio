"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { ArchitectureNode } from "@/types/portfolio";

interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[];
}

export function ArchitectureDiagram({ nodes }: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? "");
  const activeNode = nodes.find((node) => node.id === selectedId) ?? nodes[0];

  return (
    <div className="rounded bg-surface border border-outline-variant p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
      <div className="hidden md:block w-full" aria-hidden="true">
        <svg
          className="w-full h-6"
          viewBox="0 0 800 24"
          fill="none"
          preserveAspectRatio="none"
        >
          <line x1="100" y1="12" x2="700" y2="12" stroke="#1E293B" strokeWidth="2" />
          <line
            x1="100"
            y1="12"
            x2="700"
            y2="12"
            stroke="#38BDF8"
            strokeWidth="2"
            className="flow-packet"
          />
          <circle cx="100" cy="12" r="4" fill="#38BDF8" />
          <circle cx="300" cy="12" r="4" fill="#2563EB" />
          <circle cx="500" cy="12" r="4" fill="#7C3AED" />
          <circle cx="700" cy="12" r="4" fill="#38BDF8" />
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-md items-center">
        {nodes.map((node) => {
          const isSelected = node.id === activeNode?.id;
          return (
            <button
              key={node.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(node.id)}
              className={cn(
                "p-gutter-md rounded border flex flex-col gap-gutter-xs text-center transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light",
                node.highlight
                  ? "bg-primary/15 border-primary-light/50"
                  : "bg-surface-container border-outline-variant",
                isSelected
                  ? "-translate-y-0.5 border-primary-light shadow-[0_0_24px_-8px_rgba(56,189,248,0.45)]"
                  : "hover:-translate-y-0.5 hover:border-primary-light",
              )}
            >
              <span className="font-mono text-label-mono uppercase text-primary-light">
                {node.layerLabel}
              </span>
              <span className="font-body text-label-lg text-on-surface">
                {node.title}
              </span>
              <span
                className={cn(
                  "font-body text-body-sm",
                  node.highlight ? "text-on-surface-variant" : "text-on-surface-muted",
                )}
              >
                {node.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {activeNode ? (
        <div className="p-gutter-sm px-gutter-md rounded-sm bg-surface-container border border-outline-variant flex items-center gap-gutter-sm min-h-[42px]">
          <span
            className="w-2 h-2 rounded-full bg-primary-light shrink-0"
            aria-hidden="true"
          />
          <AnimatePresence mode="wait">
            <motion.p
              key={activeNode.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="font-body text-body-sm text-on-surface-variant"
              role="status"
            >
              {activeNode.description}
            </motion.p>
          </AnimatePresence>
        </div>
      ) : null}
    </div>
  );
}

"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { memo, useCallback, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useThreeTimer } from "@/components/three/useThreeTimer";

export type ArchNodeId =
  | "frontend"
  | "api"
  | "backend"
  | "cache"
  | "database"
  | "search"
  | "cloud"
  | "integration";

export type ArchWorkflowMode =
  | "frontend"
  | "cache-hit"
  | "cache-miss"
  | "search"
  | "cloud"
  | "integration";

export interface Arch3DNodeDef {
  id: ArchNodeId;
  label: string;
  baseSubLabel: string;
  pos: [number, number, number];
  fallbackLeftPct: number;
  fallbackTopPct: number;
  shape: "box" | "octahedron" | "cylinder";
  color: string;
}

// Organized left-to-right across the 5 engineering layers
export const ARCH_3D_NODES: Arch3DNodeDef[] = [
  {
    id: "frontend",
    label: "Frontend UI",
    baseSubLabel: "React · Next.js · TS",
    pos: [-3.45, 0.72, 0.2],
    fallbackLeftPct: 12,
    fallbackTopPct: 30,
    shape: "box",
    color: "#7651A8",
  },
  {
    id: "api",
    label: "API Gateway",
    baseSubLabel: "REST Validation",
    pos: [-1.85, 0.72, 0.12],
    fallbackLeftPct: 31,
    fallbackTopPct: 28,
    shape: "box",
    color: "#7651A8",
  },
  {
    id: "integration",
    label: "SAP ERP Integration",
    baseSubLabel: "SOAP / XML Sync",
    pos: [-2.05, -1.08, -0.05],
    fallbackLeftPct: 28,
    fallbackTopPct: 76,
    shape: "box",
    color: "#8D6EC2",
  },
  {
    id: "backend",
    label: "Backend Services",
    baseSubLabel: "Java · Spring Boot",
    pos: [-0.25, 0.08, 0.35],
    fallbackLeftPct: 50,
    fallbackTopPct: 44,
    shape: "octahedron",
    color: "#7651A8",
  },
  {
    id: "cache",
    label: "Valkey Distributed Cache",
    baseSubLabel: "Cache Lookup",
    pos: [1.55, 1.15, 0.15],
    fallbackLeftPct: 69,
    fallbackTopPct: 22,
    shape: "cylinder",
    color: "#7651A8",
  },
  {
    id: "database",
    label: "SQL Server Database",
    baseSubLabel: "Relational Store",
    pos: [1.75, -0.08, -0.22],
    fallbackLeftPct: 72,
    fallbackTopPct: 51,
    shape: "cylinder",
    color: "#8D6EC2",
  },
  {
    id: "search",
    label: "Elasticsearch",
    baseSubLabel: "Indexed Search",
    pos: [1.45, -1.25, 0.22],
    fallbackLeftPct: 68,
    fallbackTopPct: 78,
    shape: "box",
    color: "#7651A8",
  },
  {
    id: "cloud",
    label: "Azure Blob Storage",
    baseSubLabel: "Data Synchronization",
    pos: [3.45, -0.08, 0.0],
    fallbackLeftPct: 89,
    fallbackTopPct: 50,
    shape: "octahedron",
    color: "#7651A8",
  },
];

export const ARCH_CONNECTIONS: Array<[ArchNodeId, ArchNodeId]> = [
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

const NODE_POS_MAP = new Map<ArchNodeId, THREE.Vector3>(
  ARCH_3D_NODES.map((n) => [n.id, new THREE.Vector3(...n.pos)]),
);

const BG_COLOR = new THREE.Color("#F0EDF7");

function getWorkflowNodeSubLabel(
  node: Arch3DNodeDef,
  workflowId: ArchWorkflowMode,
): string {
  if (node.id === "frontend") {
    return workflowId === "frontend" ? "Next.js · React · TS" : "Client Layer";
  }
  if (node.id === "cache") {
    if (workflowId === "cache-hit") return "Cache Lookup · Cache Hit";
    if (workflowId === "cache-miss") return "Cache Lookup · Cache Miss";
    if (workflowId === "integration") return "Cache Invalidation";
    return node.baseSubLabel;
  }
  if (node.id === "backend") {
    if (workflowId === "cache-hit" || workflowId === "cache-miss") {
      return "Price Determination";
    }
    if (workflowId === "cloud" || workflowId === "integration") {
      return "Data Synchronization";
    }
    return "Spring Boot Core";
  }
  if (node.id === "database") {
    if (workflowId === "cache-miss") return "Fallback Read · Warm Cache";
    if (workflowId === "cache-hit") return "Bypassed (Cache Hit)";
    return node.baseSubLabel;
  }
  if (node.id === "cloud" && workflowId === "cloud") {
    return "Data Synchronization";
  }
  if (node.id === "integration" && workflowId === "integration") {
    return "Data Synchronization";
  }
  return node.baseSubLabel;
}

function TimerSync({
  timer,
  onFirstFrame,
}: {
  timer: THREE.Timer;
  onFirstFrame?: () => void;
}) {
  const notifiedRef = useRef(false);

  useFrame(() => {
    timer.update();
    if (!notifiedRef.current) {
      notifiedRef.current = true;
      onFirstFrame?.();
    }
  }, -1);
  return null;
}

function SceneRig({
  dragRotRef,
  sceneGroupRef,
  onFramePositions,
}: {
  dragRotRef: React.RefObject<{ rx: number; ry: number }>;
  sceneGroupRef: React.RefObject<THREE.Group | null>;
  onFramePositions: (
    positions: Array<{ id: ArchNodeId; x: number; y: number; visible: boolean }>,
  ) => void;
}) {
  const scratchVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    const grp = sceneGroupRef.current;
    if (grp) {
      const { rx, ry } = dragRotRef.current;
      grp.rotation.x = THREE.MathUtils.lerp(grp.rotation.x, rx, 0.12);
      grp.rotation.y = THREE.MathUtils.lerp(grp.rotation.y, ry, 0.12);
      grp.updateMatrixWorld();
    }

    const { camera, size } = state;
    if (size.width <= 0 || size.height <= 0) return;

    const next: Array<{
      id: ArchNodeId;
      x: number;
      y: number;
      visible: boolean;
    }> = [];

    for (const node of ARCH_3D_NODES) {
      scratchVec.set(node.pos[0], node.pos[1] + 0.48, node.pos[2]);
      if (grp) {
        scratchVec.applyMatrix4(grp.matrixWorld);
      }
      scratchVec.project(camera);

      next.push({
        id: node.id,
        x: (scratchVec.x * 0.5 + 0.5) * size.width,
        y: (-scratchVec.y * 0.5 + 0.5) * size.height,
        visible: scratchVec.z < 1,
      });
    }

    onFramePositions(next);
  });

  return null;
}

function ConnectionPipe({
  from,
  to,
  active,
  accentColor,
  timer,
  packetPhase,
  packetGeo,
}: {
  from: ArchNodeId;
  to: ArchNodeId;
  active: boolean;
  accentColor: string;
  timer: THREE.Timer;
  packetPhase: number;
  packetGeo: THREE.SphereGeometry;
}) {
  const packetRef = useRef<THREE.Mesh>(null);
  const startVec = NODE_POS_MAP.get(from)!;
  const endVec = NODE_POS_MAP.get(to)!;

  const lineGeo = useMemo(
    () => new THREE.BufferGeometry().setFromPoints([startVec, endVec]),
    [startVec, endVec],
  );

  useEffect(() => {
    return () => {
      lineGeo.dispose();
    };
  }, [lineGeo]);

  useFrame(() => {
    const mesh = packetRef.current;
    if (!mesh || !active) return;
    const t = (timer.getElapsed() * 0.6 + packetPhase) % 1;
    mesh.position.lerpVectors(startVec, endVec, t);
  });

  return (
    <group>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial
          color={active ? accentColor : "#C9B4E8"}
          transparent
          opacity={active ? 0.92 : 0.65}
        />
      </lineSegments>
      {active ? (
        <mesh ref={packetRef} geometry={packetGeo}>
          <meshBasicMaterial color={accentColor} />
        </mesh>
      ) : null}
    </group>
  );
}

function ArchModuleMesh({
  node,
  geometry,
  ringGeo,
  selected,
  highlighted,
  isMissMode,
  onSelect,
  timer,
}: {
  node: Arch3DNodeDef;
  geometry: THREE.BufferGeometry;
  ringGeo: THREE.TorusGeometry;
  selected: boolean;
  highlighted: boolean;
  isMissMode: boolean;
  onSelect: (id: ArchNodeId) => void;
  timer: THREE.Timer;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const scratchScale = useMemo(() => new THREE.Vector3(1, 1, 1), []);

  useFrame((_, delta) => {
    const dt = Math.min(timer.getDelta() || delta, 0.1);
    if (meshRef.current) {
      const s = selected ? 1.2 : highlighted ? 1.06 : 0.94;
      scratchScale.set(s, s, s);
      meshRef.current.scale.lerp(scratchScale, 0.14);
      if (node.shape === "octahedron") {
        meshRef.current.rotation.y += dt * (selected ? 0.7 : 0.3);
      } else {
        meshRef.current.rotation.y = Math.sin(timer.getElapsed() * 0.45) * 0.14;
      }
    }
    if (ringRef.current && selected) {
      ringRef.current.rotation.z += dt * 0.6;
    }
  });

  const isWarningTint = isMissMode && node.id === "cache";

  return (
    <group position={node.pos}>
      <mesh
        ref={meshRef}
        geometry={geometry}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <meshLambertMaterial
          color={
            isWarningTint
              ? "#B45309"
              : selected
                ? "#7651A8"
                : highlighted
                  ? "#9F83CA"
                  : "#D8CDE9"
          }
          emissive={
            isWarningTint
              ? "#B45309"
              : selected
                ? "#7651A8"
                : highlighted
                  ? "#C9B4E8"
                  : "#E4DDF1"
          }
          emissiveIntensity={selected ? 0.25 : highlighted ? 0.14 : 0.06}
        />
      </mesh>

      {selected ? (
        <mesh
          ref={ringRef}
          geometry={ringGeo}
          rotation={[Math.PI / 2.2, 0, 0]}
        >
          <meshBasicMaterial
            color={isWarningTint ? "#B45309" : "#7651A8"}
            transparent
            opacity={0.78}
          />
        </mesh>
      ) : null}
    </group>
  );
}

interface Architecture3DCanvasProps {
  inView: boolean;
  workflowId: ArchWorkflowMode;
  selectedNodeId: ArchNodeId;
  activeNodeIds: ArchNodeId[];
  activeEdges: Array<[ArchNodeId, ArchNodeId]>;
  onSelectNode: (id: ArchNodeId) => void;
  onWebGLError?: () => void;
  onReady?: () => void;
}

const Architecture3DCanvas = memo(function Architecture3DCanvas({
  inView,
  workflowId,
  selectedNodeId,
  activeNodeIds,
  activeEdges,
  onSelectNode,
  onWebGLError,
  onReady,
}: Architecture3DCanvasProps) {
  const timer = useThreeTimer();
  const activeSet = useMemo(() => new Set(activeNodeIds), [activeNodeIds]);
  const activeEdgeSet = useMemo(
    () => new Set(activeEdges.map(([a, b]) => `${a}->${b}`)),
    [activeEdges],
  );
  const labelRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastCoordsRef = useRef<
    Record<string, { x: number; y: number; visible: boolean }>
  >({});
  const sceneGroupRef = useRef<THREE.Group>(null);

  const dragRotRef = useRef({ rx: 0, ry: 0 });
  const dragAnchorRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origRx: number;
    origRy: number;
  }>({ active: false, startX: 0, startY: 0, origRx: 0, origRy: 0 });

  const sharedGeos = useMemo(() => {
    return {
      box: new THREE.BoxGeometry(0.44, 0.34, 0.34),
      octahedron: new THREE.OctahedronGeometry(0.29, 0),
      cylinder: new THREE.CylinderGeometry(0.23, 0.23, 0.4, 18),
      ring: new THREE.TorusGeometry(0.45, 0.014, 10, 36),
      packet: new THREE.SphereGeometry(0.06, 10, 10),
    };
  }, []);

  useEffect(() => {
    return () => {
      sharedGeos.box.dispose();
      sharedGeos.octahedron.dispose();
      sharedGeos.cylinder.dispose();
      sharedGeos.ring.dispose();
      sharedGeos.packet.dispose();
    };
  }, [sharedGeos]);

  // Skip redundant DOM style mutations when projected coordinates are unchanged between frames
  const handleFramePositions = useCallback(
    (
      positions: Array<{
        id: ArchNodeId;
        x: number;
        y: number;
        visible: boolean;
      }>,
    ) => {
      for (const p of positions) {
        const btn = labelRefs.current[p.id];
        if (!btn) continue;
        const prev = lastCoordsRef.current[p.id];
        if (
          prev &&
          prev.visible === p.visible &&
          Math.abs(prev.x - p.x) < 0.15 &&
          Math.abs(prev.y - p.y) < 0.15
        ) {
          continue;
        }
        lastCoordsRef.current[p.id] = {
          x: p.x,
          y: p.y,
          visible: p.visible,
        };
        btn.style.left = "0px";
        btn.style.top = "0px";
        btn.style.opacity = p.visible ? "1" : "0";
        btn.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
    },
    [],
  );

  return (
    <div
      className="relative w-full h-full bg-[#F0EDF7] select-none touch-pan-y"
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("button")) return;
        dragAnchorRef.current = {
          active: true,
          startX: e.clientX,
          startY: e.clientY,
          origRx: dragRotRef.current.rx,
          origRy: dragRotRef.current.ry,
        };
      }}
      onPointerMove={(e) => {
        if (!dragAnchorRef.current.active) return;
        const dx = e.clientX - dragAnchorRef.current.startX;
        const dy = e.clientY - dragAnchorRef.current.startY;
        dragRotRef.current.ry = THREE.MathUtils.clamp(
          dragAnchorRef.current.origRy - dx * 0.004,
          -0.4,
          0.4,
        );
        dragRotRef.current.rx = THREE.MathUtils.clamp(
          dragAnchorRef.current.origRx + dy * 0.004,
          -0.25,
          0.25,
        );
      }}
      onPointerUp={() => {
        dragAnchorRef.current.active = false;
      }}
      onPointerLeave={() => {
        dragAnchorRef.current.active = false;
      }}
    >
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 1.35]}
        camera={{ position: [0, 0.22, 6.7], fov: 42 }}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          background: "#F0EDF7",
        }}
        gl={{ alpha: false, antialias: true, powerPreference: "default" }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor(BG_COLOR, 1);
          scene.background = BG_COLOR;
          gl.domElement.addEventListener(
            "webglcontextlost",
            (event) => {
              event.preventDefault();
              onWebGLError?.();
            },
            { once: true },
          );
        }}
      >
        <color attach="background" args={["#F0EDF7"]} />
        <TimerSync timer={timer} onFirstFrame={onReady} />
        <SceneRig
          dragRotRef={dragRotRef}
          sceneGroupRef={sceneGroupRef}
          onFramePositions={handleFramePositions}
        />
        <ambientLight intensity={1.35} color="#FCFAFF" />
        <hemisphereLight args={["#FAF9FC", "#C9B4E8", 1.15]} />
        <directionalLight position={[3, 4, 4]} intensity={1.15} color="#FCFAFF" />
        <directionalLight position={[-3, -2, 2]} intensity={0.85} color="#7651A8" />

        <group ref={sceneGroupRef}>
          {ARCH_CONNECTIONS.map(([from, to], idx) => {
            const isPathActive =
              activeEdgeSet.has(`${from}->${to}`) ||
              activeEdgeSet.has(`${to}->${from}`);
            const pipeAccent =
              workflowId === "cache-miss" &&
              (from === "database" ||
                to === "database" ||
                from === "cache" ||
                to === "cache")
                ? "#B45309"
                : "#7651A8";

            return (
              <ConnectionPipe
                key={`${from}-${to}`}
                from={from}
                to={to}
                active={isPathActive}
                accentColor={pipeAccent}
                timer={timer}
                packetPhase={idx * 0.14}
                packetGeo={sharedGeos.packet}
              />
            );
          })}

          {ARCH_3D_NODES.map((node) => (
            <ArchModuleMesh
              key={node.id}
              node={node}
              geometry={sharedGeos[node.shape]}
              ringGeo={sharedGeos.ring}
              selected={node.id === selectedNodeId}
              highlighted={activeSet.has(node.id)}
              isMissMode={workflowId === "cache-miss"}
              onSelect={onSelectNode}
              timer={timer}
            />
          ))}
        </group>
      </Canvas>

      {/* Pure React Projected Labels — Soft Lavender & Pearl high-contrast cards */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {ARCH_3D_NODES.map((node) => {
          const selected = node.id === selectedNodeId;
          const highlighted = activeSet.has(node.id);
          const isWarningTint =
            workflowId === "cache-miss" && node.id === "cache";
          const subLabel = getWorkflowNodeSubLabel(node, workflowId);

          return (
            <button
              key={node.id}
              ref={(el) => {
                labelRefs.current[node.id] = el;
              }}
              type="button"
              onClick={() => onSelectNode(node.id)}
              style={{
                left: `${node.fallbackLeftPct}%`,
                top: `${node.fallbackTopPct}%`,
                transform: "translate(-50%, -50%)",
              }}
              className={
                selected
                  ? "pointer-events-auto absolute z-20 px-2 py-1 rounded-md border border-[#7651A8] bg-[#FAF9FC] text-[#141126] shadow-[0_6px_16px_-6px_rgba(118,81,168,0.42)] text-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7651A8]"
                  : highlighted
                    ? "pointer-events-auto absolute z-10 px-2 py-1 rounded-md border border-[#B4A2D4] bg-[#F4F0FA]/95 text-[#141126] hover:border-[#7651A8] transition-colors text-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7651A8]"
                    : "pointer-events-auto absolute z-10 px-2 py-0.5 rounded-md border border-[#CEC3E2] bg-[#E4DDF1]/90 text-[#3D355C] hover:text-[#141126] hover:border-[#7651A8] transition-colors text-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7651A8]"
              }
            >
              <span className="block font-headline text-[10px] leading-tight font-semibold tracking-tight">
                {node.label}
              </span>
              <span
                className={
                  isWarningTint
                    ? "block font-mono text-[8.5px] leading-tight text-[#B45309] font-medium"
                    : selected || highlighted
                      ? "block font-mono text-[8.5px] leading-tight text-[#7651A8] font-medium"
                      : "block font-mono text-[8.5px] leading-tight text-[#554D74]"
                }
              >
                {subLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
});

export default Architecture3DCanvas;

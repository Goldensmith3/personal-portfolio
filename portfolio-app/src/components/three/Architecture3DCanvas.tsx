"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { memo, useCallback, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useThreeTimer } from "@/components/three/useThreeTimer";

export type ArchNodeId =
  | "api"
  | "backend"
  | "cache"
  | "database"
  | "search"
  | "cloud"
  | "integration";

export type ArchWorkflowMode =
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

export const ARCH_3D_NODES: Arch3DNodeDef[] = [
  {
    id: "api",
    label: "API Gateway",
    baseSubLabel: "REST Validation",
    pos: [-3.0, 0.58, 0.1],
    fallbackLeftPct: 16,
    fallbackTopPct: 33,
    shape: "box",
    color: "#38BDF8",
  },
  {
    id: "backend",
    label: "Backend Services",
    baseSubLabel: "Price Determination",
    pos: [-0.85, 0.28, 0.42],
    fallbackLeftPct: 38,
    fallbackTopPct: 38,
    shape: "octahedron",
    color: "#2563EB",
  },
  {
    id: "cache",
    label: "Valkey Distributed Cache",
    baseSubLabel: "Cache Lookup",
    pos: [1.15, 1.12, 0.15],
    fallbackLeftPct: 62,
    fallbackTopPct: 24,
    shape: "cylinder",
    color: "#38BDF8",
  },
  {
    id: "database",
    label: "SQL Server Database",
    baseSubLabel: "Relational Store",
    pos: [1.62, -0.1, -0.3],
    fallbackLeftPct: 68,
    fallbackTopPct: 50,
    shape: "cylinder",
    color: "#7C3AED",
  },
  {
    id: "search",
    label: "Elasticsearch",
    baseSubLabel: "Indexed Search",
    pos: [0.92, -1.28, 0.3],
    fallbackLeftPct: 60,
    fallbackTopPct: 76,
    shape: "box",
    color: "#38BDF8",
  },
  {
    id: "cloud",
    label: "Azure Blob Storage",
    baseSubLabel: "Data Synchronization",
    pos: [3.15, -0.58, -0.05],
    fallbackLeftPct: 83,
    fallbackTopPct: 58,
    shape: "octahedron",
    color: "#2563EB",
  },
  {
    id: "integration",
    label: "SAP ERP Integration",
    baseSubLabel: "SOAP / XML Sync",
    pos: [-2.35, -1.16, -0.1],
    fallbackLeftPct: 22,
    fallbackTopPct: 74,
    shape: "box",
    color: "#7C3AED",
  },
];

export const ARCH_CONNECTIONS: Array<[ArchNodeId, ArchNodeId]> = [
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

const BG_COLOR = new THREE.Color("#040714");

function getWorkflowNodeSubLabel(
  node: Arch3DNodeDef,
  workflowId: ArchWorkflowMode,
): string {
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
    const t = (timer.getElapsed() * 0.65 + packetPhase) % 1;
    mesh.position.lerpVectors(startVec, endVec, t);
  });

  return (
    <group>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial
          color={active ? accentColor : "#1E293B"}
          transparent
          opacity={active ? 0.9 : 0.48}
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
      const s = selected ? 1.24 : highlighted ? 1.08 : 0.96;
      scratchScale.set(s, s, s);
      meshRef.current.scale.lerp(scratchScale, 0.14);
      if (node.shape === "octahedron") {
        meshRef.current.rotation.y += dt * (selected ? 0.8 : 0.35);
      } else {
        meshRef.current.rotation.y = Math.sin(timer.getElapsed() * 0.5) * 0.16;
      }
    }
    if (ringRef.current && selected) {
      ringRef.current.rotation.z += dt * 0.7;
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
        <meshStandardMaterial
          color={
            isWarningTint
              ? "#F59E0B"
              : selected
                ? "#38BDF8"
                : highlighted
                  ? "#2563EB"
                  : "#162254"
          }
          emissive={
            isWarningTint
              ? "#F59E0B"
              : selected
                ? "#2563EB"
                : highlighted
                  ? node.color
                  : "#162254"
          }
          emissiveIntensity={selected ? 0.55 : highlighted ? 0.3 : 0.22}
          metalness={0.35}
          roughness={0.38}
        />
      </mesh>

      {selected ? (
        <mesh
          ref={ringRef}
          geometry={ringGeo}
          rotation={[Math.PI / 2.2, 0, 0]}
        >
          <meshBasicMaterial
            color={isWarningTint ? "#F59E0B" : "#38BDF8"}
            transparent
            opacity={0.9}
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
  const focusPos = NODE_POS_MAP.get(selectedNodeId) ?? new THREE.Vector3(0, 0, 0);
  const labelRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const sceneGroupRef = useRef<THREE.Group>(null);

  // Pointer drag camera orbit state without Three-stdlib OrbitControls dependency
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
      box: new THREE.BoxGeometry(0.46, 0.36, 0.36),
      octahedron: new THREE.OctahedronGeometry(0.3, 0),
      cylinder: new THREE.CylinderGeometry(0.24, 0.24, 0.42, 18),
      ring: new THREE.TorusGeometry(0.46, 0.015, 10, 40),
      packet: new THREE.SphereGeometry(0.065, 10, 10),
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
      className="relative w-full h-full bg-[#040714] select-none touch-pan-y"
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
          -0.45,
          0.45,
        );
        dragRotRef.current.rx = THREE.MathUtils.clamp(
          dragAnchorRef.current.origRx + dy * 0.004,
          -0.3,
          0.3,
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
        dpr={[1, 1.4]}
        camera={{ position: [0.05, 0.28, 6.3], fov: 42 }}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          background: "#040714",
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
        <color attach="background" args={["#040714"]} />
        <TimerSync timer={timer} onFirstFrame={onReady} />
        <SceneRig
          dragRotRef={dragRotRef}
          sceneGroupRef={sceneGroupRef}
          onFramePositions={handleFramePositions}
        />
        <ambientLight intensity={1.1} color="#93C5FD" />
        <hemisphereLight args={["#38BDF8", "#0F183D", 0.9]} />
        <directionalLight position={[3, 4, 4]} intensity={2.0} color="#38BDF8" />
        <directionalLight position={[-3, -2, 2]} intensity={1.35} color="#7C3AED" />
        <pointLight
          position={[focusPos.x, focusPos.y + 0.4, focusPos.z + 1.2]}
          intensity={2.6}
          distance={3.8}
          color={workflowId === "cache-miss" ? "#7C3AED" : "#38BDF8"}
        />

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
                ? "#7C3AED"
                : "#38BDF8";

            return (
              <ConnectionPipe
                key={`${from}-${to}`}
                from={from}
                to={to}
                active={isPathActive}
                accentColor={pipeAccent}
                timer={timer}
                packetPhase={idx * 0.17}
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

      {/* Pure React Projected Labels — immediately legible and synced with 3D nodes */}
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
                  ? "pointer-events-auto absolute z-20 px-2 py-1 rounded border border-[#38BDF8] bg-[#080E26]/95 text-[#F8FAFC] shadow-[0_0_16px_-4px_rgba(56,189,248,0.65)] text-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  : highlighted
                    ? "pointer-events-auto absolute z-10 px-2 py-1 rounded border border-[#2563EB]/80 bg-[#080E26]/92 text-[#F8FAFC] hover:border-[#38BDF8] transition-colors text-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                    : "pointer-events-auto absolute z-10 px-2 py-0.5 rounded border border-[#1E293B] bg-[#040714]/90 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#38BDF8]/70 transition-colors text-center whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              }
            >
              <span className="block font-headline text-[10px] leading-tight font-semibold tracking-tight">
                {node.label}
              </span>
              <span
                className={
                  isWarningTint
                    ? "block font-mono text-[8.5px] leading-tight text-[#F59E0B]"
                    : selected || highlighted
                      ? "block font-mono text-[8.5px] leading-tight text-[#38BDF8]"
                      : "block font-mono text-[8.5px] leading-tight text-[#7B8CA6]"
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

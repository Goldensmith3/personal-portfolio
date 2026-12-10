"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { memo, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useThreeTimer } from "@/components/three/useThreeTimer";
import type { TechCategoryId } from "@/types/portfolio";

const BG_COLOR = new THREE.Color("#F0EDF7");

interface LayerPlateConfig {
  id: TechCategoryId;
  y: number;
  z: number;
  width: number;
  depth: number;
  color: string;
  accent: string;
}

const LAYER_PLATES: LayerPlateConfig[] = [
  { id: "frontend", y: 1.72, z: 0.28, width: 3.45, depth: 0.4, color: "#FCFAFF", accent: "#2563EB" },
  { id: "backend", y: 1.04, z: 0.2, width: 3.55, depth: 0.42, color: "#E6DDF5", accent: "#7C3AED" },
  { id: "caching-search", y: 0.36, z: 0.12, width: 3.25, depth: 0.38, color: "#D8CDE9", accent: "#4F46E5" },
  { id: "database", y: -0.32, z: 0.04, width: 3.25, depth: 0.38, color: "#FAF9FC", accent: "#7651A8" },
  { id: "cloud-devops", y: -1.0, z: -0.04, width: 3.55, depth: 0.42, color: "#E4DDF1", accent: "#1D4ED8" },
  { id: "dev-tools", y: -1.68, z: -0.12, width: 3.35, depth: 0.38, color: "#F4F0FA", accent: "#6D28D9" },
];

interface ConduitConfig {
  from: [number, number, number];
  to: [number, number, number];
  layers: TechCategoryId[];
  color: string;
  phase: number;
}

const CONDUITS: ConduitConfig[] = [
  { from: [-0.8, 1.66, 0.28], to: [-0.8, 1.1, 0.2], layers: ["frontend", "backend"], color: "#2563EB", phase: 0.0 },
  { from: [0.05, 1.66, 0.28], to: [0.05, 1.1, 0.2], layers: ["frontend", "backend"], color: "#7C3AED", phase: 0.65 },
  { from: [-0.45, 0.98, 0.2], to: [-0.45, 0.42, 0.12], layers: ["backend", "caching-search"], color: "#4F46E5", phase: 1.3 },
  { from: [-0.45, 0.3, 0.12], to: [-0.45, -0.26, 0.04], layers: ["caching-search", "database"], color: "#7651A8", phase: 2.0 },
  { from: [0.85, 0.98, 0.2], to: [0.78, -0.26, 0.04], layers: ["backend", "database"], color: "#7C3AED", phase: 2.7 },
  { from: [0.05, 0.98, 0.2], to: [0.05, -0.94, -0.04], layers: ["backend", "cloud-devops"], color: "#1D4ED8", phase: 3.4 },
  { from: [-1.15, -1.62, -0.12], to: [-1.15, 0.98, 0.2], layers: ["dev-tools", "backend"], color: "#6D28D9", phase: 4.1 },
];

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

function LayerPlate({
  config,
  active,
  dimmed,
}: {
  config: LayerPlateConfig;
  active: boolean;
  dimmed: boolean;
}) {
  const { boxGeo, edgesGeo } = useMemo(() => {
    const bGeo = new THREE.BoxGeometry(config.width, 0.09, config.depth);
    const eGeo = new THREE.EdgesGeometry(bGeo);
    return { boxGeo: bGeo, edgesGeo: eGeo };
  }, [config.width, config.depth]);

  useEffect(() => {
    return () => {
      boxGeo.dispose();
      edgesGeo.dispose();
    };
  }, [boxGeo, edgesGeo]);

  return (
    <group position={[0, config.y, config.z]}>
      <mesh geometry={boxGeo}>
        <meshLambertMaterial
          color={config.color}
          emissive={active ? config.accent : "#C9B4E8"}
          emissiveIntensity={active ? 0.28 : 0.08}
          transparent
          opacity={active ? 0.95 : dimmed ? 0.45 : 0.8}
        />
      </mesh>
      <lineSegments geometry={edgesGeo}>
        <lineBasicMaterial
          color={active ? config.accent : "#9A8BB8"}
          transparent
          opacity={active ? 0.88 : dimmed ? 0.24 : 0.44}
        />
      </lineSegments>
    </group>
  );
}

function ConduitBeam({
  config,
  active,
  timer,
  packetGeo,
}: {
  config: ConduitConfig;
  active: boolean;
  timer: THREE.Timer;
  packetGeo: THREE.SphereGeometry;
}) {
  const packetRef = useRef<THREE.Mesh>(null);

  const { lineGeo, lineObj } = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(...config.from),
      new THREE.Vector3(...config.to),
    ]);
    const mat = new THREE.LineBasicMaterial({
      color: config.color,
      transparent: true,
      opacity: active ? 0.72 : 0.24,
    });
    return { lineGeo: geo, lineObj: new THREE.Line(geo, mat) };
  }, [config.from, config.to, config.color, active]);

  useEffect(() => {
    return () => {
      lineGeo.dispose();
      (lineObj.material as THREE.Material).dispose();
    };
  }, [lineGeo, lineObj]);

  useFrame(() => {
    const mesh = packetRef.current;
    if (!mesh) return;
    const progress = (timer.getElapsed() * (active ? 0.55 : 0.26) + config.phase) % 1;
    mesh.position.set(
      THREE.MathUtils.lerp(config.from[0], config.to[0], progress),
      THREE.MathUtils.lerp(config.from[1], config.to[1], progress),
      THREE.MathUtils.lerp(config.from[2], config.to[2], progress) + 0.03,
    );
  });

  return (
    <group>
      <primitive object={lineObj} />
      <mesh ref={packetRef} geometry={packetGeo}>
        <meshLambertMaterial
          color={config.color}
          emissive={config.color}
          emissiveIntensity={active ? 0.68 : 0.25}
        />
      </mesh>
    </group>
  );
}

function LayeredStackScene({
  timer,
  activeCategoryId,
  focusedLayer,
  particleCount,
}: {
  timer: THREE.Timer;
  activeCategoryId: TechCategoryId;
  focusedLayer: TechCategoryId | "all";
  particleCount: number;
}) {
  const stackGroupRef = useRef<THREE.Group>(null);
  const packetGeo = useMemo(() => new THREE.SphereGeometry(0.036, 10, 10), []);

  const { dustGeo, dustMat } = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const col = new Float32Array(particleCount * 3);
    const c1 = new THREE.Color("#C9B4E8");
    const c2 = new THREE.Color("#7651A8");

    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const r = 2.05 + (i % 4) * 0.24;
      pos[i * 3] = Math.cos(angle) * r;
      pos[i * 3 + 1] = (((i * 19) % 11) - 5) * 0.34;
      pos[i * 3 + 2] = Math.sin(angle) * 0.75 - 0.55;
      const c = i % 2 === 0 ? c1 : c2;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const m = new THREE.PointsMaterial({
      size: 0.038,
      vertexColors: true,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
    });
    return { dustGeo: g, dustMat: m };
  }, [particleCount]);

  useEffect(() => {
    return () => {
      packetGeo.dispose();
      dustGeo.dispose();
      dustMat.dispose();
    };
  }, [packetGeo, dustGeo, dustMat]);

  useFrame(() => {
    if (!stackGroupRef.current) return;
    const t = timer.getElapsed();
    stackGroupRef.current.rotation.y = -0.07 + Math.sin(t * 0.34) * 0.045;
    stackGroupRef.current.rotation.x = 0.12 + Math.cos(t * 0.26) * 0.02;
  });

  const highlightTarget = focusedLayer === "all" ? activeCategoryId : focusedLayer;

  return (
    <>
      <ambientLight intensity={1.15} color="#FCFAFF" />
      <hemisphereLight args={["#FCFAFF", "#D8CDE9", 0.95]} />
      <directionalLight position={[3, 3.5, 4]} intensity={1.3} color="#FCFAFF" />
      <directionalLight position={[-3, -2, 2.5]} intensity={0.85} color="#7651A8" />

      <group ref={stackGroupRef}>
        {LAYER_PLATES.map((plate) => (
          <LayerPlate
            key={plate.id}
            config={plate}
            active={plate.id === highlightTarget}
            dimmed={focusedLayer !== "all" && plate.id !== focusedLayer}
          />
        ))}
        {CONDUITS.map((conduit, idx) => (
          <ConduitBeam
            key={idx}
            config={conduit}
            active={conduit.layers.includes(highlightTarget)}
            timer={timer}
            packetGeo={packetGeo}
          />
        ))}
        <points geometry={dustGeo} material={dustMat} />
      </group>
    </>
  );
}

const ExpertiseOrbitalCanvas = memo(function ExpertiseOrbitalCanvas({
  inView = true,
  isTablet = false,
  activeCategoryId = "backend",
  focusedLayer = "all",
  onReady,
  onWebGLError,
}: {
  inView?: boolean;
  isTablet?: boolean;
  activeCategoryId?: TechCategoryId;
  focusedLayer?: TechCategoryId | "all";
  onReady?: () => void;
  onWebGLError?: () => void;
}) {
  const timer = useThreeTimer();

  return (
    <Canvas
      frameloop={inView ? "always" : "never"}
      dpr={[1, 1.35]}
      camera={{ position: [0, 0.05, 5.25], fov: 44 }}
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
      <LayeredStackScene
        timer={timer}
        activeCategoryId={activeCategoryId}
        focusedLayer={focusedLayer}
        particleCount={isTablet ? 12 : 18}
      />
    </Canvas>
  );
});

export default ExpertiseOrbitalCanvas;

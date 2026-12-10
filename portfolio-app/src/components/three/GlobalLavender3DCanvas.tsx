"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { memo, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useThreeTimer } from "@/components/three/useThreeTimer";

interface FloatingOrbConfig {
  id: string;
  basePos: [number, number, number];
  radius: number;
  kind: "sphere" | "icosahedron" | "torus";
  color: string;
  emissive: string;
  opacity: number;
  driftAmp: [number, number, number];
  driftFreq: [number, number, number];
  rotSpeed: [number, number, number];
  phase: number;
  desktopOnly?: boolean;
}

const ORB_CONFIGS: FloatingOrbConfig[] = [
  {
    id: "pearl-large-top-right",
    basePos: [3.2, 1.5, -1.8],
    radius: 0.92,
    kind: "sphere",
    color: "#FCFAFF",
    emissive: "#C9B4E8",
    opacity: 0.48,
    driftAmp: [0.35, 0.28, 0.2],
    driftFreq: [0.16, 0.13, 0.11],
    rotSpeed: [0.06, 0.09, 0.03],
    phase: 0.4,
  },
  {
    id: "violet-orb-left",
    basePos: [-3.4, 0.9, -2.2],
    radius: 0.78,
    kind: "sphere",
    color: "#C9B4E8",
    emissive: "#7651A8",
    opacity: 0.36,
    driftAmp: [0.32, 0.36, 0.22],
    driftFreq: [0.14, 0.17, 0.12],
    rotSpeed: [0.05, 0.07, 0.04],
    phase: 1.9,
  },
  {
    id: "lavender-glass-center-back",
    basePos: [0.3, -0.4, -3.4],
    radius: 1.15,
    kind: "sphere",
    color: "#E6DDF5",
    emissive: "#C9B4E8",
    opacity: 0.4,
    driftAmp: [0.42, 0.25, 0.18],
    driftFreq: [0.11, 0.15, 0.09],
    rotSpeed: [0.04, 0.06, 0.02],
    phase: 3.1,
  },
  {
    id: "violet-facet-bottom-right",
    basePos: [2.7, -1.75, -1.3],
    radius: 0.52,
    kind: "icosahedron",
    color: "#C9B4E8",
    emissive: "#7651A8",
    opacity: 0.34,
    driftAmp: [0.28, 0.32, 0.24],
    driftFreq: [0.19, 0.14, 0.15],
    rotSpeed: [0.12, 0.16, 0.08],
    phase: 4.3,
  },
  {
    id: "pearl-ring-top-left",
    basePos: [-2.1, -1.55, -2.0],
    radius: 0.68,
    kind: "torus",
    color: "#E6DDF5",
    emissive: "#7651A8",
    opacity: 0.3,
    driftAmp: [0.3, 0.24, 0.2],
    driftFreq: [0.13, 0.18, 0.11],
    rotSpeed: [0.1, 0.08, 0.11],
    phase: 2.6,
    desktopOnly: true,
  },
  {
    id: "soft-lavender-accent",
    basePos: [-0.95, 1.85, -2.7],
    radius: 0.56,
    kind: "sphere",
    color: "#F4F0FA",
    emissive: "#C9B4E8",
    opacity: 0.44,
    driftAmp: [0.34, 0.24, 0.18],
    driftFreq: [0.15, 0.12, 0.14],
    rotSpeed: [0.05, 0.07, 0.04],
    phase: 5.2,
    desktopOnly: true,
  },
  {
    id: "violet-deep-accent",
    basePos: [1.55, 0.25, -2.5],
    radius: 0.4,
    kind: "icosahedron",
    color: "#C9B4E8",
    emissive: "#7651A8",
    opacity: 0.32,
    driftAmp: [0.26, 0.3, 0.2],
    driftFreq: [0.18, 0.15, 0.13],
    rotSpeed: [0.11, 0.14, 0.07],
    phase: 0.9,
    desktopOnly: true,
  },
];

function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function AutonomousOrb({
  config,
  sphereGeo,
  icosaGeo,
  torusGeo,
  timer,
}: {
  config: FloatingOrbConfig;
  sphereGeo: THREE.SphereGeometry;
  icosaGeo: THREE.IcosahedronGeometry;
  torusGeo: THREE.TorusGeometry;
  timer: THREE.Timer;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry =
    config.kind === "icosahedron"
      ? icosaGeo
      : config.kind === "torus"
        ? torusGeo
        : sphereGeo;

  // Strictly autonomous sinusoidal drift & continuous slow rotation — zero cursor/scroll inputs
  useFrame(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = timer.getElapsed();
    const p = config.phase;

    mesh.position.set(
      config.basePos[0] + Math.sin(t * config.driftFreq[0] + p) * config.driftAmp[0],
      config.basePos[1] + Math.cos(t * config.driftFreq[1] + p * 1.15) * config.driftAmp[1],
      config.basePos[2] + Math.sin(t * config.driftFreq[2] + p * 0.7) * config.driftAmp[2],
    );
    mesh.rotation.set(
      t * config.rotSpeed[0] + p,
      t * config.rotSpeed[1] + p * 0.5,
      t * config.rotSpeed[2],
    );
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      scale={[config.radius, config.radius, config.radius]}
      position={config.basePos}
    >
      <meshLambertMaterial
        color={config.color}
        emissive={config.emissive}
        emissiveIntensity={0.26}
        transparent
        opacity={config.opacity}
        depthWrite={false}
      />
    </mesh>
  );
}

function AutonomousParticles({
  count,
  timer,
}: {
  count: number;
  timer: THREE.Timer;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, material } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const softViolet = new THREE.Color("#C9B4E8");
    const deepViolet = new THREE.Color("#7651A8");
    const pearl = new THREE.Color("#FCFAFF");

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (seededUnit(i * 3 + 1) - 0.5) * 11.5;
      positions[i * 3 + 1] = (seededUnit(i * 3 + 2) - 0.5) * 7.2;
      positions[i * 3 + 2] = (seededUnit(i * 3 + 3) - 0.5) * 4.5 - 1.5;

      const mod = i % 3;
      const c = mod === 0 ? deepViolet : mod === 1 ? softViolet : pearl;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.48,
      sizeAttenuation: true,
      depthWrite: false,
    });

    return { geometry: geo, material: mat };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame(() => {
    const pts = pointsRef.current;
    if (!pts) return;
    const t = timer.getElapsed();
    pts.rotation.y = t * 0.022;
    pts.rotation.x = Math.sin(t * 0.09) * 0.045;
    pts.position.y = Math.sin(t * 0.14) * 0.18;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

function AmbientSceneContent({
  compact,
  timer,
}: {
  compact: boolean;
  timer: THREE.Timer;
}) {
  const sharedGeos = useMemo(
    () => ({
      sphere: new THREE.SphereGeometry(1, compact ? 20 : 28, compact ? 20 : 28),
      icosa: new THREE.IcosahedronGeometry(1, 0),
      torus: new THREE.TorusGeometry(1, 0.22, 12, compact ? 36 : 48),
    }),
    [compact],
  );

  useEffect(() => {
    return () => {
      sharedGeos.sphere.dispose();
      sharedGeos.icosa.dispose();
      sharedGeos.torus.dispose();
    };
  }, [sharedGeos]);

  useFrame(() => {
    timer.update();
  }, -1);

  const visibleOrbs = compact
    ? ORB_CONFIGS.filter((o) => !o.desktopOnly)
    : ORB_CONFIGS;

  return (
    <>
      <ambientLight intensity={1.15} color="#F4F0FA" />
      <hemisphereLight args={["#FCFAFF", "#C9B4E8", 1.1]} />
      <directionalLight position={[4, 5, 4]} intensity={1.1} color="#FCFAFF" />
      <directionalLight position={[-4, -3, 2]} intensity={0.85} color="#7651A8" />

      <AutonomousParticles count={compact ? 18 : 34} timer={timer} />
      {visibleOrbs.map((orb) => (
        <AutonomousOrb
          key={orb.id}
          config={orb}
          sphereGeo={sharedGeos.sphere}
          icosaGeo={sharedGeos.icosa}
          torusGeo={sharedGeos.torus}
          timer={timer}
        />
      ))}
    </>
  );
}

const GlobalLavender3DCanvas = memo(function GlobalLavender3DCanvas({
  compact,
  onWebGLError,
}: {
  compact: boolean;
  onWebGLError?: () => void;
}) {
  const timer = useThreeTimer();
  const [tabVisible, setTabVisible] = useState(
    () => typeof document === "undefined" || !document.hidden,
  );

  useEffect(() => {
    const syncVisibility = () => {
      setTabVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  return (
    <Canvas
      frameloop={tabVisible ? "always" : "never"}
      dpr={compact ? 0.8 : 1}
      camera={{ position: [0, 0, 6.4], fov: 46 }}
      gl={{ alpha: true, antialias: false, powerPreference: "default" }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          "webglcontextlost",
          (e) => {
            e.preventDefault();
            onWebGLError?.();
          },
          { once: true },
        );
      }}
    >
      <AmbientSceneContent compact={compact} timer={timer} />
    </Canvas>
  );
});

export default GlobalLavender3DCanvas;

"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useThreeTimer } from "@/components/three/useThreeTimer";

export type ErrorVisualVariant =
  | "404"
  | "500"
  | "503"
  | "maintenance"
  | "offline";

function TimerSync({ timer }: { timer: THREE.Timer }) {
  useFrame(() => {
    timer.update();
  }, -1);
  return null;
}

function AmbientParticles({
  colorA,
  colorB,
  count,
  timer,
}: {
  colorA: string;
  colorB: string;
  count: number;
  timer: THREE.Timer;
}) {
  const ref = useRef<THREE.Points>(null);

  const { geo, mat } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color(colorA);
    const c2 = new THREE.Color(colorB);

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 1.65 + (i % 5) * 0.28;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = ((i % 7) - 3) * 0.42;
      pos[i * 3 + 2] = Math.sin(angle) * radius * 0.55 - 0.3;

      const c = i % 3 === 0 ? c2 : c1;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(col, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });

    return { geo: pGeo, mat: pMat };
  }, [colorA, colorB, count]);

  useEffect(() => {
    return () => {
      geo.dispose();
      mat.dispose();
    };
  }, [geo, mat]);

  useFrame((_, delta) => {
    const dt = Math.min(timer.getDelta() || delta, 0.1);
    if (ref.current) {
      ref.current.rotation.y += dt * 0.12;
      ref.current.rotation.z = Math.sin(timer.getElapsed() * 0.3) * 0.06;
    }
  });

  return <points ref={ref} geometry={geo} material={mat} />;
}

function DisconnectedArcLine({
  points,
  color,
  opacity = 0.55,
}: {
  points: [number, number, number][];
  color: string;
  opacity?: number;
}) {
  const { geo, mat, lineObj } = useMemo(() => {
    const g = new THREE.BufferGeometry().setFromPoints(
      points.map((p) => new THREE.Vector3(...p)),
    );
    const m = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity,
    });
    return { geo: g, mat: m, lineObj: new THREE.Line(g, m) };
  }, [points, color, opacity]);

  useEffect(() => {
    return () => {
      geo.dispose();
      mat.dispose();
    };
  }, [geo, mat]);

  return <primitive object={lineObj} />;
}

/** 404: Floating separated geometric blocks & broken orbit rings */
function Scene404({ timer }: { timer: THREE.Timer }) {
  const ringRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const dt = Math.min(timer.getDelta() || delta, 0.1);
    if (ringRef.current) ringRef.current.rotation.z += dt * 0.25;
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.35;
      coreRef.current.rotation.x = Math.sin(timer.getElapsed() * 0.6) * 0.2;
    }
  });

  return (
    <group>
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.45}>
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.62, 0]} />
          <meshPhysicalMaterial
            color="#162254"
            emissive="#2563EB"
            emissiveIntensity={0.28}
            metalness={0.85}
            roughness={0.18}
            clearcoat={0.9}
          />
        </mesh>
      </Float>

      {/* Split orbital ring arc fragments */}
      <mesh ref={ringRef} rotation={[Math.PI / 3.2, 0.3, 0]}>
        <torusGeometry args={[1.28, 0.025, 16, 48, Math.PI * 1.4]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.75} />
      </mesh>
      <mesh rotation={[-Math.PI / 2.8, -0.3, 0.9]}>
        <torusGeometry args={[1.65, 0.016, 12, 48, Math.PI * 1.15]} />
        <meshBasicMaterial color="#7C3AED" transparent opacity={0.6} />
      </mesh>

      {/* Disconnected architectural blocks */}
      <Float speed={1.9} floatIntensity={0.4}>
        <mesh position={[-1.45, 0.55, 0.2]} rotation={[0.4, 0.5, 0]}>
          <boxGeometry args={[0.34, 0.34, 0.34]} />
          <meshPhysicalMaterial color="#0F183D" emissive="#38BDF8" emissiveIntensity={0.25} metalness={0.8} roughness={0.22} />
        </mesh>
      </Float>
      <Float speed={1.5} floatIntensity={0.35}>
        <mesh position={[1.48, -0.48, -0.15]} rotation={[0.2, 0.8, 0.3]}>
          <boxGeometry args={[0.32, 0.32, 0.32]} />
          <meshPhysicalMaterial color="#0F183D" emissive="#7C3AED" emissiveIntensity={0.28} metalness={0.8} roughness={0.22} />
        </mesh>
      </Float>

      <DisconnectedArcLine
        points={[[-1.3, 0.48, 0.15], [-0.72, 0.24, 0.05]]}
        color="#38BDF8"
      />
      <DisconnectedArcLine
        points={[[0.75, -0.22, 0], [1.32, -0.44, -0.12]]}
        color="#7C3AED"
      />
      <AmbientParticles colorA="#38BDF8" colorB="#7C3AED" count={32} timer={timer} />
    </group>
  );
}

/** 500: Fractured octahedron cluster & tilted disrupted system ring */
function Scene500({ timer }: { timer: THREE.Timer }) {
  const clusterRef = useRef<THREE.Group>(null);
  const shardRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const dt = Math.min(timer.getDelta() || delta, 0.1);
    const t = timer.getElapsed();
    if (clusterRef.current) {
      clusterRef.current.rotation.y += dt * 0.28;
      clusterRef.current.rotation.z = Math.sin(t * 0.9) * 0.08;
    }
    if (shardRef.current) {
      shardRef.current.position.y = Math.sin(t * 1.3) * 0.08 + 0.52;
    }
  });

  return (
    <group>
      <group ref={clusterRef}>
        <mesh>
          <icosahedronGeometry args={[0.58, 0]} />
          <meshPhysicalMaterial
            color="#162254"
            emissive="#7C3AED"
            emissiveIntensity={0.32}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.64, 0]} />
          <meshBasicMaterial color="#F59E0B" wireframe transparent opacity={0.38} />
        </mesh>
        <mesh rotation={[Math.PI / 2.5, 0.45, 0]}>
          <torusGeometry args={[1.25, 0.02, 12, 64]} />
          <meshBasicMaterial color="#7C3AED" transparent opacity={0.65} />
        </mesh>
      </group>

      <mesh ref={shardRef} position={[1.18, 0.52, 0.25]} rotation={[0.5, 0.4, 0.2]}>
        <tetrahedronGeometry args={[0.26, 0]} />
        <meshStandardMaterial color="#F59E0B" emissive="#EF4444" emissiveIntensity={0.4} metalness={0.6} roughness={0.25} />
      </mesh>
      <Float speed={1.5} floatIntensity={0.3}>
        <mesh position={[-1.24, -0.45, 0.2]} rotation={[0.3, 0.7, 0.1]}>
          <tetrahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial color="#2563EB" emissive="#38BDF8" emissiveIntensity={0.35} metalness={0.7} roughness={0.25} />
        </mesh>
      </Float>

      <DisconnectedArcLine
        points={[[-1.08, -0.38, 0.16], [-0.62, -0.18, 0.08]]}
        color="#F59E0B"
        opacity={0.7}
      />
      <AmbientParticles colorA="#7C3AED" colorB="#F59E0B" count={28} timer={timer} />
    </group>
  );
}

/** 503: 3D server racks with disconnected bus lines and warning beacon */
function Scene503({ timer }: { timer: THREE.Timer }) {
  const beaconRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const t = timer.getElapsed();
    const dt = Math.min(timer.getDelta() || delta, 0.1);
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.18;
    }
    if (beaconRef.current) {
      const mat = beaconRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.45 + Math.sin(t * 3.2) * 0.35;
    }
    void dt;
  });

  return (
    <group ref={groupRef}>
      {([-1.05, 0, 1.05] as const).map((x, idx) => (
        <Float key={x} speed={1.2 + idx * 0.2} floatIntensity={0.18} rotationIntensity={0.04}>
          <group position={[x, idx === 1 ? 0.15 : -0.1, idx === 1 ? 0.2 : -0.1]}>
            <mesh>
              <boxGeometry args={[0.56, 1.08, 0.42]} />
              <meshPhysicalMaterial
                color="#0F183D"
                emissive={idx === 1 ? "#2563EB" : "#162254"}
                emissiveIntensity={0.25}
                metalness={0.82}
                roughness={0.22}
              />
            </mesh>
            {/* Status strip */}
            <mesh position={[0, 0.3, 0.22]}>
              <boxGeometry args={[0.34, 0.06, 0.02]} />
              <meshBasicMaterial color={idx === 1 ? "#F59E0B" : "#38BDF8"} />
            </mesh>
            <mesh position={[0, 0.08, 0.22]}>
              <boxGeometry args={[0.34, 0.04, 0.02]} />
              <meshBasicMaterial color="#1E293B" />
            </mesh>
          </group>
        </Float>
      ))}

      <mesh ref={beaconRef} position={[0, 0.92, 0.2]} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[0.42, 0.018, 12, 48]} />
        <meshBasicMaterial color="#F59E0B" transparent opacity={0.75} />
      </mesh>

      <DisconnectedArcLine points={[[-0.72, 0, 0.1], [-0.42, 0.05, 0.15]]} color="#F59E0B" opacity={0.75} />
      <DisconnectedArcLine points={[[0.44, 0.08, 0.15], [0.74, -0.02, 0.05]]} color="#38BDF8" opacity={0.45} />
      <AmbientParticles colorA="#38BDF8" colorB="#F59E0B" count={26} timer={timer} />
    </group>
  );
}

/** Maintenance: Rotating dual mechanical/architectural rings + precision gears */
function SceneMaintenance({ timer }: { timer: THREE.Timer }) {
  const outerGearRef = useRef<THREE.Group>(null);
  const innerGearRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const dt = Math.min(timer.getDelta() || delta, 0.1);
    if (outerGearRef.current) outerGearRef.current.rotation.z += dt * 0.45;
    if (innerGearRef.current) innerGearRef.current.rotation.z -= dt * 0.65;
    if (coreRef.current) coreRef.current.rotation.y += dt * 0.5;
  });

  const toothAngles = useMemo(
    () => Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4),
    [],
  );

  return (
    <group>
      {/* Main Precision Gear */}
      <group ref={outerGearRef} position={[-0.3, 0.05, 0.1]} rotation={[0.18, 0.22, 0]}>
        <mesh>
          <torusGeometry args={[0.82, 0.08, 14, 48]} />
          <meshPhysicalMaterial color="#162254" emissive="#2563EB" emissiveIntensity={0.35} metalness={0.88} roughness={0.18} />
        </mesh>
        {toothAngles.map((angle) => (
          <mesh
            key={angle}
            position={[Math.cos(angle) * 0.94, Math.sin(angle) * 0.94, 0]}
            rotation={[0, 0, angle]}
          >
            <boxGeometry args={[0.16, 0.14, 0.12]} />
            <meshPhysicalMaterial color="#2563EB" emissive="#38BDF8" emissiveIntensity={0.3} metalness={0.85} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Secondary Counter-Rotating Gear */}
      <group ref={innerGearRef} position={[1.05, -0.52, -0.1]} rotation={[-0.2, -0.15, 0]}>
        <mesh>
          <torusGeometry args={[0.48, 0.055, 12, 36]} />
          <meshPhysicalMaterial color="#162254" emissive="#7C3AED" emissiveIntensity={0.38} metalness={0.85} roughness={0.2} />
        </mesh>
        {toothAngles.map((angle) => (
          <mesh
            key={angle}
            position={[Math.cos(angle) * 0.56, Math.sin(angle) * 0.56, 0]}
            rotation={[0, 0, angle]}
          >
            <boxGeometry args={[0.11, 0.09, 0.09]} />
            <meshPhysicalMaterial color="#7C3AED" emissive="#38BDF8" emissiveIntensity={0.25} metalness={0.8} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Center Module Core */}
      <mesh ref={coreRef} position={[-0.3, 0.05, 0.1]}>
        <octahedronGeometry args={[0.32, 0]} />
        <meshPhysicalMaterial color="#38BDF8" emissive="#2563EB" emissiveIntensity={0.4} metalness={0.9} roughness={0.12} />
      </mesh>

      <AmbientParticles colorA="#38BDF8" colorB="#2563EB" count={28} timer={timer} />
    </group>
  );
}

/** Connection Error / Offline: Two disconnected link nodes separated by an air gap */
function SceneOffline({ timer }: { timer: THREE.Timer }) {
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    const t = timer.getElapsed();
    if (pulseRef.current) {
      const s = 0.85 + Math.sin(t * 2.5) * 0.15;
      pulseRef.current.scale.set(s, s, s);
    }
  });

  return (
    <group>
      <Float speed={1.5} floatIntensity={0.3}>
        <mesh position={[-1.15, 0.12, 0]}>
          <sphereGeometry args={[0.34, 20, 20]} />
          <meshPhysicalMaterial color="#162254" emissive="#38BDF8" emissiveIntensity={0.35} metalness={0.82} roughness={0.2} />
        </mesh>
      </Float>
      <Float speed={1.4} floatIntensity={0.3}>
        <mesh position={[1.15, -0.12, 0]}>
          <sphereGeometry args={[0.34, 20, 20]} />
          <meshPhysicalMaterial color="#162254" emissive="#7C3AED" emissiveIntensity={0.35} metalness={0.82} roughness={0.2} />
        </mesh>
      </Float>

      <mesh ref={pulseRef}>
        <torusGeometry args={[0.28, 0.015, 12, 36]} />
        <meshBasicMaterial color="#F59E0B" transparent opacity={0.75} />
      </mesh>

      <DisconnectedArcLine points={[[-0.78, 0.08, 0], [-0.34, 0.02, 0]]} color="#38BDF8" opacity={0.7} />
      <DisconnectedArcLine points={[[0.34, -0.02, 0], [0.78, -0.08, 0]]} color="#7C3AED" opacity={0.7} />
      <AmbientParticles colorA="#38BDF8" colorB="#7C3AED" count={24} timer={timer} />
    </group>
  );
}

export default function ErrorScene3D({
  variant,
  inView = true,
}: {
  variant: ErrorVisualVariant;
  inView?: boolean;
}) {
  const timer = useThreeTimer();

  return (
    <Canvas
      frameloop={inView ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.1, 4.35], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
    >
      <TimerSync timer={timer} />
      <ambientLight intensity={0.6} color="#2563EB" />
      <directionalLight position={[3, 4, 4]} intensity={2.2} color="#38BDF8" />
      <directionalLight position={[-3, -2, 2]} intensity={1.5} color="#7C3AED" />

      {variant === "404" ? <Scene404 timer={timer} /> : null}
      {variant === "500" ? <Scene500 timer={timer} /> : null}
      {variant === "503" ? <Scene503 timer={timer} /> : null}
      {variant === "maintenance" ? <SceneMaintenance timer={timer} /> : null}
      {variant === "offline" ? <SceneOffline timer={timer} /> : null}
    </Canvas>
  );
}

"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useThreeTimer } from "@/components/three/useThreeTimer";

function seededNoise(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function TimerSync({ timer }: { timer: THREE.Timer }) {
  useFrame(() => {
    timer.update();
  }, -1);

  return null;
}

function ParticleField({
  pointerRef,
  timer,
}: {
  pointerRef: React.RefObject<{ x: number; y: number }>;
  timer: THREE.Timer;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 140;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cyan = new THREE.Color("#38BDF8");
    const violet = new THREE.Color("#7C3AED");

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (seededNoise(i * 3 + 1) - 0.5) * 14;
      pos[i * 3 + 1] = (seededNoise(i * 3 + 2) - 0.5) * 9;
      pos[i * 3 + 2] = (seededNoise(i * 3 + 3) - 0.5) * 6 - 1;

      const c = seededNoise(i + 99) > 0.45 ? cyan : violet;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, []);

  useFrame((_, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;

    const elapsed = timer.getElapsed();
    const dt = Math.min(timer.getDelta() || delta, 0.1);

    pts.rotation.y += dt * 0.025;
    pts.rotation.x = THREE.MathUtils.lerp(
      pts.rotation.x,
      pointerRef.current.y * 0.08,
      0.04,
    );
    pts.position.x = THREE.MathUtils.lerp(
      pts.position.x,
      pointerRef.current.x * 0.35,
      0.04,
    );
    pts.position.y = THREE.MathUtils.lerp(
      pts.position.y,
      -pointerRef.current.y * 0.25 + Math.sin(elapsed * 0.3) * 0.08,
      0.04,
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function OrbitalWireframes({
  pointerRef,
  timer,
}: {
  pointerRef: React.RefObject<{ x: number; y: number }>;
  timer: THREE.Timer;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const elapsed = timer.getElapsed();
    const dt = Math.min(timer.getDelta() || delta, 0.1);

    group.rotation.z += dt * 0.08;
    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      0.55 + pointerRef.current.y * 0.16,
      0.05,
    );
    group.rotation.y = THREE.MathUtils.lerp(
      group.rotation.y,
      -0.35 + pointerRef.current.x * 0.18 + Math.sin(elapsed * 0.25) * 0.06,
      0.05,
    );
  });

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.35}>
      <group ref={groupRef} position={[2.35, 0.1, -1.6]}>
        <mesh>
          <torusGeometry args={[2.15, 0.012, 16, 96]} />
          <meshBasicMaterial color="#2563EB" transparent opacity={0.35} />
        </mesh>
        <mesh rotation={[Math.PI / 3, Math.PI / 5, 0]}>
          <torusGeometry args={[1.72, 0.01, 16, 96]} />
          <meshBasicMaterial color="#7C3AED" transparent opacity={0.32} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.12} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroAmbientCanvas() {
  const pointerRef = useRef({ x: 0, y: 0 });
  const timer = useThreeTimer();

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 opacity-80"
      aria-hidden="true"
      onPointerMove={(e) => {
        pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
        pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 48 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
      >
        <TimerSync timer={timer} />
        <ParticleField pointerRef={pointerRef} timer={timer} />
        <OrbitalWireframes pointerRef={pointerRef} timer={timer} />
      </Canvas>
    </div>
  );
}

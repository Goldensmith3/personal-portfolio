"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type * as THREE from "three";
import { useThreeTimer } from "@/components/three/useThreeTimer";

const satellites: Array<{
  radius: number;
  speed: number;
  phase: number;
  tilt: [number, number, number];
  color: string;
}> = [
  { radius: 1.55, speed: 0.55, phase: 0, tilt: [0.35, 0.2, 0], color: "#38BDF8" },
  { radius: 1.55, speed: 0.55, phase: Math.PI, tilt: [0.35, 0.2, 0], color: "#7C3AED" },
  { radius: 1.15, speed: -0.75, phase: 1.2, tilt: [-0.45, 0.3, 0.2], color: "#2563EB" },
  { radius: 1.15, speed: -0.75, phase: 1.2 + Math.PI, tilt: [-0.45, 0.3, 0.2], color: "#38BDF8" },
];

function TimerSync({ timer }: { timer: THREE.Timer }) {
  useFrame(() => {
    timer.update();
  }, -1);

  return null;
}

function OrbitingNode({
  radius,
  speed,
  phase,
  tilt,
  color,
  timer,
}: (typeof satellites)[number] & { timer: THREE.Timer }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = timer.getElapsed() * speed + phase;
    mesh.position.set(
      Math.cos(t) * radius,
      Math.sin(t) * radius * 0.48,
      Math.sin(t) * radius * 0.65,
    );
  });

  return (
    <group rotation={tilt}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

function TopologyCore({ timer }: { timer: THREE.Timer }) {
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (coreRef.current) {
      const dt = Math.min(timer.getDelta() || delta, 0.1);
      coreRef.current.rotation.y += dt * 0.35;
      coreRef.current.rotation.x += dt * 0.15;
    }
  });

  return (
    <group>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.75} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.24, 24, 24]} />
        <meshBasicMaterial color="#0F183D" />
      </mesh>

      <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[1.55, 0.012, 12, 80]} />
        <meshBasicMaterial color="#2563EB" transparent opacity={0.45} />
      </mesh>
      <mesh rotation={[-Math.PI / 2.8, 0.35, 0]}>
        <torusGeometry args={[1.15, 0.012, 12, 80]} />
        <meshBasicMaterial color="#7C3AED" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.0, 0.008, 12, 96]} />
        <meshBasicMaterial color="#1E293B" transparent opacity={0.8} />
      </mesh>

      {satellites.map((sat, idx) => (
        <OrbitingNode key={idx} {...sat} timer={timer} />
      ))}
    </group>
  );
}

export default function ExpertiseOrbitalCanvas() {
  const timer = useThreeTimer();

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.6, 4.1], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
    >
      <TimerSync timer={timer} />
      <TopologyCore timer={timer} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.6}
      />
    </Canvas>
  );
}

"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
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
  scrollRef,
  timer,
}: {
  pointerRef: React.RefObject<{ x: number; y: number }>;
  scrollRef: React.RefObject<number>;
  timer: THREE.Timer;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 88;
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
    const scrollProgress = scrollRef.current;

    pts.rotation.y += dt * 0.02;
    pts.rotation.z = THREE.MathUtils.lerp(
      pts.rotation.z,
      scrollProgress * 0.22,
      0.04,
    );
    pts.position.x = THREE.MathUtils.lerp(
      pts.position.x,
      pointerRef.current.x * 0.3,
      0.04,
    );
    pts.position.y = THREE.MathUtils.lerp(
      pts.position.y,
      -pointerRef.current.y * 0.2 +
        Math.sin(elapsed * 0.3) * 0.06 +
        scrollProgress * 0.55,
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
        opacity={0.68}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function OrbitalWireframes({
  pointerRef,
  scrollRef,
  timer,
}: {
  pointerRef: React.RefObject<{ x: number; y: number }>;
  scrollRef: React.RefObject<number>;
  timer: THREE.Timer;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const elapsed = timer.getElapsed();
    const dt = Math.min(timer.getDelta() || delta, 0.1);
    const scrollProgress = scrollRef.current;

    group.rotation.z += dt * 0.06;
    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      0.55 + pointerRef.current.y * 0.14 + scrollProgress * 0.5,
      0.05,
    );
    group.rotation.y = THREE.MathUtils.lerp(
      group.rotation.y,
      -0.35 +
        pointerRef.current.x * 0.16 +
        Math.sin(elapsed * 0.25) * 0.05 +
        scrollProgress * 0.65,
      0.05,
    );
  });

  return (
    <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.28}>
      <group ref={groupRef} position={[2.35, 0.1, -1.6]}>
        <mesh>
          <torusGeometry args={[2.15, 0.012, 14, 72]} />
          <meshBasicMaterial color="#2563EB" transparent opacity={0.34} />
        </mesh>
        <mesh rotation={[Math.PI / 3, Math.PI / 5, 0]}>
          <torusGeometry args={[1.72, 0.01, 14, 72]} />
          <meshBasicMaterial color="#7C3AED" transparent opacity={0.3} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.11} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroAmbientCanvas() {
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const [active, setActive] = useState(true);
  const timer = useThreeTimer();

  // Cache scroll progress in passive listener (zero DOM reads inside useFrame!)
  useEffect(() => {
    let heroRange = Math.max(window.innerHeight * 1.45, 700);
    let maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight,
    );

    const updateMax = () => {
      heroRange = Math.max(window.innerHeight * 1.45, 700);
      maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
    };

    let activeState = true;
    const syncActiveState = () => {
      const next = !document.hidden && window.scrollY <= heroRange;
      if (next !== activeState) {
        activeState = next;
        setActive(next);
      }
    };

    const onScroll = () => {
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      syncActiveState();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onVisibility = () => {
      syncActiveState();
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateMax, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateMax);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
      aria-hidden="true"
    >
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.25]}
        camera={{ position: [0, 0, 6.2], fov: 48 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <TimerSync timer={timer} />
        <ParticleField
          pointerRef={pointerRef}
          scrollRef={scrollRef}
          timer={timer}
        />
        <OrbitalWireframes
          pointerRef={pointerRef}
          scrollRef={scrollRef}
          timer={timer}
        />
      </Canvas>
    </div>
  );
}

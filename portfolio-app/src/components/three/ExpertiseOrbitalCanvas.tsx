"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { memo, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useThreeTimer } from "@/components/three/useThreeTimer";

const BG_COLOR = new THREE.Color("#040714");

const satellites: Array<{
  radius: number;
  speed: number;
  phase: number;
  tilt: [number, number, number];
  color: string;
}> = [
  { radius: 1.72, speed: 0.38, phase: 0, tilt: [0.32, 0.18, 0], color: "#38BDF8" },
  { radius: 1.72, speed: 0.38, phase: Math.PI, tilt: [0.32, 0.18, 0], color: "#7C3AED" },
  { radius: 1.25, speed: -0.52, phase: 1.1, tilt: [-0.4, 0.25, 0.15], color: "#2563EB" },
  { radius: 1.25, speed: -0.52, phase: 1.1 + Math.PI, tilt: [-0.4, 0.25, 0.15], color: "#38BDF8" },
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
      Math.sin(t) * radius * 0.45,
      Math.sin(t) * radius * 0.6,
    );
  });

  return (
    <group rotation={tilt}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.072, 14, 14]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.65}
          roughness={0.28}
          metalness={0.35}
        />
      </mesh>
    </group>
  );
}

function AmbientSpaceDust({
  count,
  timer,
}: {
  count: number;
  timer: THREE.Timer;
}) {
  const ref = useRef<THREE.Points>(null);

  const { geo, mat } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cyan = new THREE.Color("#38BDF8");
    const violet = new THREE.Color("#7C3AED");

    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = 1.2 + ((i * 17) % 10) * 0.15;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = (((i * 23) % 11) - 5) * 0.18;
      pos[i * 3 + 2] = Math.sin(a) * r * 0.6;

      const c = i % 3 === 0 ? violet : cyan;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(col, 3));

    const material = new THREE.PointsMaterial({
      size: 0.034,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    });

    return { geo: geometry, mat: material };
  }, [count]);

  useEffect(() => {
    return () => {
      geo.dispose();
      mat.dispose();
    };
  }, [geo, mat]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const dt = Math.min(timer.getDelta() || delta, 0.1);
    ref.current.rotation.y += dt * 0.06;
  });

  return <points ref={ref} geometry={geo} material={mat} />;
}

function TopologyCore({
  timer,
  particleCount,
}: {
  timer: THREE.Timer;
  particleCount: number;
}) {
  const universeGroupRef = useRef<THREE.Group>(null);
  const coreGroupRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const dt = Math.min(timer.getDelta() || delta, 0.1);
    if (universeGroupRef.current) {
      universeGroupRef.current.rotation.y += dt * 0.075;
    }
    if (coreGroupRef.current) {
      coreGroupRef.current.rotation.y += dt * 0.24;
      coreGroupRef.current.rotation.x = Math.sin(timer.getElapsed() * 0.5) * 0.12;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= dt * 0.32;
    }
  });

  return (
    <group ref={universeGroupRef}>
      <ambientLight intensity={1.0} color="#93C5FD" />
      <hemisphereLight args={["#38BDF8", "#0F183D", 0.8]} />
      <directionalLight position={[2.6, 2.8, 3.2]} intensity={2.1} color="#38BDF8" />
      <directionalLight position={[-2.4, -1.6, 2.2]} intensity={1.4} color="#7C3AED" />
      <pointLight position={[0, 0, 1.8]} intensity={1.8} distance={5} color="#38BDF8" />

      <group ref={coreGroupRef}>
        <mesh>
          <octahedronGeometry args={[0.36, 0]} />
          <meshStandardMaterial
            color="#1E3370"
            emissive="#2563EB"
            emissiveIntensity={0.3}
            metalness={0.4}
            roughness={0.32}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.52, 1]} />
          <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.45} />
        </mesh>
      </group>

      <mesh ref={innerRingRef} rotation={[Math.PI / 3.2, 0.15, 0]}>
        <torusGeometry args={[0.74, 0.018, 14, 60]} />
        <meshStandardMaterial
          color="#38BDF8"
          metalness={0.4}
          roughness={0.3}
          emissive="#2563EB"
          emissiveIntensity={0.4}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2.35, 0.22, 0]}>
        <torusGeometry args={[1.72, 0.012, 10, 72]} />
        <meshBasicMaterial color="#2563EB" transparent opacity={0.48} />
      </mesh>
      <mesh rotation={[-Math.PI / 2.8, 0.35, 0]}>
        <torusGeometry args={[1.25, 0.012, 10, 72]} />
        <meshBasicMaterial color="#7C3AED" transparent opacity={0.52} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.12, 0.008, 10, 80]} />
        <meshBasicMaterial color="#1E293B" transparent opacity={0.85} />
      </mesh>

      <AmbientSpaceDust count={particleCount} timer={timer} />
      {satellites.map((sat, idx) => (
        <OrbitingNode key={idx} {...sat} timer={timer} />
      ))}
    </group>
  );
}

const ExpertiseOrbitalCanvas = memo(function ExpertiseOrbitalCanvas({
  inView = true,
  isTablet = false,
  onReady,
  onWebGLError,
}: {
  inView?: boolean;
  isTablet?: boolean;
  onReady?: () => void;
  onWebGLError?: () => void;
}) {
  const timer = useThreeTimer();

  return (
    <Canvas
      frameloop={inView ? "always" : "never"}
      dpr={[1, 1.4]}
      camera={{ position: [0, 0.55, 4.45], fov: 42 }}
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
      <TopologyCore timer={timer} particleCount={isTablet ? 16 : 28} />
    </Canvas>
  );
});

export default ExpertiseOrbitalCanvas;

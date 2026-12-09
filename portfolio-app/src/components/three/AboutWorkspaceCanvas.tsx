"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { memo, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useThreeTimer } from "@/components/three/useThreeTimer";

const BG_COLOR = new THREE.Color("#040714");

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

function WorkspaceScene({
  pointerRef,
  timer,
  onFirstFrame,
}: {
  pointerRef: React.RefObject<{ x: number; y: number }>;
  timer: THREE.Timer;
  onFirstFrame?: () => void;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const monitorRef = useRef<THREE.Group>(null);
  const leftPanelRef = useRef<THREE.Group>(null);
  const rightNodeRef = useRef<THREE.Group>(null);
  const dbStackRef = useRef<THREE.Group>(null);

  const { particleGeo, particleMat, lineGeo, lineMat } = useMemo(() => {
    const count = 26;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cyan = new THREE.Color("#38BDF8");
    const violet = new THREE.Color("#7C3AED");

    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = 1.65 + (i % 4) * 0.25;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = ((i % 5) - 2) * 0.36;
      pos[i * 3 + 2] = Math.sin(a) * r * 0.45 - 0.3;

      const c = i % 3 === 0 ? violet : cyan;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(col, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });

    const points = [
      new THREE.Vector3(0, 0.1, 0),
      new THREE.Vector3(-1.35, 0.38, 0.32),
      new THREE.Vector3(0, 0.1, 0),
      new THREE.Vector3(1.38, 0.3, 0.26),
      new THREE.Vector3(0, -0.25, 0),
      new THREE.Vector3(1.15, -0.58, 0.25),
    ];
    const lGeo = new THREE.BufferGeometry().setFromPoints(points);
    const lMat = new THREE.LineBasicMaterial({
      color: "#38BDF8",
      transparent: true,
      opacity: 0.48,
    });

    return {
      particleGeo: pGeo,
      particleMat: pMat,
      lineGeo: lGeo,
      lineMat: lMat,
    };
  }, []);

  useEffect(() => {
    return () => {
      particleGeo.dispose();
      particleMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
    };
  }, [particleGeo, particleMat, lineGeo, lineMat]);

  useFrame(() => {
    const elapsed = timer.getElapsed();

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        -0.14 + pointerRef.current.x * 0.22 + Math.sin(elapsed * 0.45) * 0.04,
        0.05,
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        0.08 + pointerRef.current.y * 0.14,
        0.05,
      );
    }

    if (monitorRef.current) {
      monitorRef.current.position.y = 0.1 + Math.sin(elapsed * 0.9) * 0.04;
    }

    if (leftPanelRef.current) {
      leftPanelRef.current.position.y = 0.38 + Math.sin(elapsed * 1.1) * 0.06;
    }

    if (rightNodeRef.current) {
      rightNodeRef.current.rotation.y = elapsed * 0.45;
    }

    if (dbStackRef.current) {
      dbStackRef.current.position.y = -0.58 + Math.cos(elapsed * 1.15) * 0.045;
    }
  });

  return (
    <>
      <color attach="background" args={["#040714"]} />
      <TimerSync timer={timer} onFirstFrame={onFirstFrame} />
      <ambientLight intensity={1.05} color="#93C5FD" />
      <hemisphereLight args={["#38BDF8", "#0F183D", 0.85]} />
      <directionalLight position={[2.8, 3, 3.2]} intensity={2.1} color="#38BDF8" />
      <directionalLight position={[-2.5, -1.5, 2]} intensity={1.4} color="#7C3AED" />

      <group ref={rootRef}>
        {/* Central Dimensional Workstation Monitor */}
        <group ref={monitorRef} position={[0, 0.1, 0]}>
          <mesh>
            <boxGeometry args={[1.76, 1.08, 0.08]} />
            <meshStandardMaterial color="#162254" metalness={0.38} roughness={0.34} />
          </mesh>
          <mesh position={[0, 0, 0.045]}>
            <planeGeometry args={[1.64, 0.96]} />
            <meshBasicMaterial color="#080E26" />
          </mesh>
          <mesh position={[0, 0, 0.048]}>
            <planeGeometry args={[1.68, 1.0]} />
            <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.28} />
          </mesh>
          <mesh position={[-0.36, 0.24, 0.052]}>
            <planeGeometry args={[0.68, 0.055]} />
            <meshBasicMaterial color="#38BDF8" />
          </mesh>
          <mesh position={[-0.22, 0.1, 0.052]}>
            <planeGeometry args={[0.96, 0.045]} />
            <meshBasicMaterial color="#2563EB" />
          </mesh>
          <mesh position={[-0.3, -0.04, 0.052]}>
            <planeGeometry args={[0.8, 0.045]} />
            <meshBasicMaterial color="#7C3AED" />
          </mesh>
          <mesh position={[-0.42, -0.18, 0.052]}>
            <planeGeometry args={[0.56, 0.045]} />
            <meshBasicMaterial color="#38BDF8" transparent opacity={0.75} />
          </mesh>
          <mesh position={[0, -0.66, -0.02]}>
            <boxGeometry args={[0.16, 0.26, 0.06]} />
            <meshStandardMaterial color="#1E3370" metalness={0.4} roughness={0.35} />
          </mesh>
          <mesh position={[0, -0.8, 0.04]}>
            <boxGeometry args={[0.76, 0.05, 0.34]} />
            <meshStandardMaterial color="#162254" metalness={0.4} roughness={0.35} />
          </mesh>
        </group>

        {/* Left Floating API / Code Window Panel */}
        <group ref={leftPanelRef} position={[-1.35, 0.38, 0.32]} rotation={[0, 0.3, 0]}>
          <mesh>
            <boxGeometry args={[0.72, 0.54, 0.04]} />
            <meshStandardMaterial
              color="#162254"
              emissive="#2563EB"
              emissiveIntensity={0.22}
              metalness={0.35}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0, 0, 0.025]}>
            <planeGeometry args={[0.64, 0.46]} />
            <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.42} />
          </mesh>
        </group>

        {/* Right Floating Architecture Core Node */}
        <group ref={rightNodeRef} position={[1.38, 0.3, 0.26]}>
          <mesh>
            <octahedronGeometry args={[0.28, 0]} />
            <meshStandardMaterial
              color="#2563EB"
              emissive="#38BDF8"
              emissiveIntensity={0.32}
              metalness={0.35}
              roughness={0.34}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[0.42, 0.012, 12, 48]} />
            <meshBasicMaterial color="#38BDF8" transparent opacity={0.75} />
          </mesh>
        </group>

        {/* Lower Right Floating Database Stack Node */}
        <group ref={dbStackRef} position={[1.15, -0.58, 0.25]}>
          <mesh position={[0, 0.14, 0]}>
            <cylinderGeometry args={[0.24, 0.24, 0.1, 18]} />
            <meshStandardMaterial color="#2563EB" metalness={0.35} roughness={0.36} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.24, 0.24, 0.1, 18]} />
            <meshBasicMaterial color="#7C3AED" wireframe transparent opacity={0.7} />
          </mesh>
          <mesh position={[0, -0.14, 0]}>
            <cylinderGeometry args={[0.24, 0.24, 0.1, 18]} />
            <meshStandardMaterial color="#162254" metalness={0.35} roughness={0.36} />
          </mesh>
        </group>

        <lineSegments geometry={lineGeo} material={lineMat} />
        <points geometry={particleGeo} material={particleMat} />
      </group>
    </>
  );
}

const AboutWorkspaceCanvas = memo(function AboutWorkspaceCanvas({
  inView = true,
  onReady,
  onWebGLError,
}: {
  inView?: boolean;
  onReady?: () => void;
  onWebGLError?: () => void;
}) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const timer = useThreeTimer();

  return (
    <div
      className="w-full h-full bg-[#040714]"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointerRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }}
      onPointerLeave={() => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }}
    >
      <Canvas
        frameloop={inView ? "always" : "never"}
        dpr={[1, 1.4]}
        camera={{ position: [0, 0.15, 3.65], fov: 42 }}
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
        <WorkspaceScene
          pointerRef={pointerRef}
          timer={timer}
          onFirstFrame={onReady}
        />
      </Canvas>
    </div>
  );
});

export default AboutWorkspaceCanvas;

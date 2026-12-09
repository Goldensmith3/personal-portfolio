"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { memo, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useThreeTimer } from "@/components/three/useThreeTimer";

function createSculptedGShape(): THREE.Shape {
  const s = new THREE.Shape();
  const cx = -0.66;
  const cy = 0;
  const outerR = 0.78;
  const innerR = 0.53;

  const topOpenAngle = 0.48;
  const startX = cx + Math.cos(topOpenAngle) * outerR;
  const startY = cy + Math.sin(topOpenAngle) * outerR;

  s.moveTo(startX, startY);
  s.absarc(cx, cy, outerR, topOpenAngle, Math.PI * 2, false);
  s.lineTo(cx + 0.1, 0.04);
  s.lineTo(cx + 0.1, -0.18);
  s.lineTo(cx + innerR, -0.18);
  s.absarc(cx, cy, innerR, -0.32, topOpenAngle, true);
  s.closePath();
  return s;
}

function createSculptedSShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(1.16, 0.56);
  s.bezierCurveTo(1.06, 0.78, 0.84, 0.84, 0.6, 0.84);
  s.bezierCurveTo(0.28, 0.84, 0.12, 0.64, 0.12, 0.38);
  s.bezierCurveTo(0.12, 0.08, 0.34, -0.02, 0.62, -0.08);
  s.bezierCurveTo(0.84, -0.13, 0.94, -0.2, 0.94, -0.36);
  s.bezierCurveTo(0.94, -0.52, 0.8, -0.58, 0.6, -0.58);
  s.bezierCurveTo(0.42, -0.58, 0.28, -0.5, 0.22, -0.38);
  s.lineTo(0.06, -0.54);
  s.bezierCurveTo(0.18, -0.74, 0.38, -0.82, 0.62, -0.82);
  s.bezierCurveTo(0.98, -0.82, 1.18, -0.62, 1.18, -0.34);
  s.bezierCurveTo(1.18, -0.04, 0.94, 0.06, 0.66, 0.12);
  s.bezierCurveTo(0.44, 0.17, 0.36, 0.24, 0.36, 0.38);
  s.bezierCurveTo(0.36, 0.52, 0.48, 0.6, 0.64, 0.6);
  s.bezierCurveTo(0.8, 0.6, 0.92, 0.52, 0.98, 0.4);
  s.closePath();
  return s;
}

function MonogramMesh({
  timer,
  onFirstFrame,
}: {
  timer: THREE.Timer;
  onFirstFrame?: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const haloRingRef = useRef<THREE.Mesh>(null);
  const sweepLightRef = useRef<THREE.PointLight>(null);
  const startRef = useRef<number | null>(null);
  const notifiedRef = useRef(false);

  const { gsGeo, chromeMat, ringGeo, ringMat, particlesGeo, particlesMat } =
    useMemo(() => {
      // Single merged ExtrudeGeometry([G, S]) renders both letters in one GPU draw call
      const extrudeSettings: THREE.ExtrudeGeometryOptions = {
        depth: 0.3,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.034,
        bevelSegments: 3,
        curveSegments: 14,
      };

      const mergedGeometry = new THREE.ExtrudeGeometry(
        [createSculptedGShape(), createSculptedSShape()],
        extrudeSettings,
      );
      mergedGeometry.translate(0, 0, -0.15);

      // Metallic MeshStandardMaterial compiles significantly faster than MeshPhysicalMaterial(clearcoat)
      const metallicChrome = new THREE.MeshStandardMaterial({
        color: new THREE.Color("#1E3370"),
        emissive: new THREE.Color("#0A1336"),
        emissiveIntensity: 0.45,
        metalness: 0.86,
        roughness: 0.18,
      });

      const rGeo = new THREE.TorusGeometry(1.62, 0.014, 8, 48);
      const rMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color("#38BDF8"),
        emissive: new THREE.Color("#2563EB"),
        emissiveIntensity: 0.48,
        metalness: 0.78,
        roughness: 0.22,
      });

      const count = 18;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const cyan = new THREE.Color("#38BDF8");
      const violet = new THREE.Color("#7C3AED");

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const radius = 1.85 + (i % 4) * 0.24;
        positions[i * 3] = Math.cos(angle) * radius;
        positions[i * 3 + 1] = ((i % 7) - 3) * 0.3;
        positions[i * 3 + 2] = Math.sin(angle) * radius * 0.45 - 0.35;

        const c = i % 3 === 0 ? violet : cyan;
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }

      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      const pMat = new THREE.PointsMaterial({
        size: 0.04,
        vertexColors: true,
        transparent: true,
        opacity: 0.65,
        depthWrite: false,
      });

      return {
        gsGeo: mergedGeometry,
        chromeMat: metallicChrome,
        ringGeo: rGeo,
        ringMat: rMat,
        particlesGeo: pGeo,
        particlesMat: pMat,
      };
    }, []);

  useEffect(() => {
    return () => {
      gsGeo.dispose();
      chromeMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
    };
  }, [gsGeo, chromeMat, ringGeo, ringMat, particlesGeo, particlesMat]);

  useFrame(() => {
    timer.update();
    if (!notifiedRef.current) {
      notifiedRef.current = true;
      onFirstFrame?.();
    }

    const nowElapsed = timer.getElapsed();
    if (startRef.current === null) {
      startRef.current = nowElapsed;
    }
    const elapsed = nowElapsed - startRef.current;

    if (groupRef.current) {
      const settle = Math.min(1, elapsed / 0.68);
      const eased = 1 - Math.pow(1 - settle, 3);
      groupRef.current.rotation.y =
        THREE.MathUtils.lerp(-0.46, 0.06, eased) +
        Math.sin(elapsed * 1.1) * 0.04;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(0.18, 0.03, eased);
      const scale = THREE.MathUtils.lerp(0.84, 1, eased);
      groupRef.current.scale.set(scale, scale, scale);
    }

    if (haloRingRef.current) {
      haloRingRef.current.rotation.z = elapsed * 0.28;
      haloRingRef.current.rotation.x =
        Math.PI / 3.4 + Math.sin(elapsed * 0.6) * 0.06;
    }

    if (sweepLightRef.current) {
      const sweepPhase = ((elapsed * 0.95) % 1.4) - 0.7;
      sweepLightRef.current.position.x = sweepPhase * 4.0;
    }
  });

  return (
    <>
      <hemisphereLight args={["#38BDF8", "#1E1B4B", 1.3]} />
      <directionalLight position={[2.8, 2.8, 3.5]} intensity={2.4} color="#38BDF8" />
      <pointLight
        ref={sweepLightRef}
        position={[-2.6, 0.25, 2.3]}
        intensity={4.2}
        distance={6.2}
        color="#38BDF8"
      />

      <group ref={groupRef}>
        <mesh geometry={gsGeo} material={chromeMat} />
        <mesh ref={haloRingRef} geometry={ringGeo} material={ringMat} />
        <points geometry={particlesGeo} material={particlesMat} />
      </group>
    </>
  );
}

const Preloader3DCanvas = memo(function Preloader3DCanvas({
  active = true,
  onReady,
  onWebGLError,
}: {
  active?: boolean;
  onReady?: () => void;
  onWebGLError?: () => void;
}) {
  const timer = useThreeTimer();

  return (
    <div className="w-56 h-36 sm:w-64 sm:h-44" aria-hidden="true">
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.25]}
        camera={{ position: [0, 0, 4.1], fov: 38 }}
        gl={{ alpha: true, antialias: true, powerPreference: "default" }}
        onCreated={({ gl }) => {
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
        <MonogramMesh timer={timer} onFirstFrame={onReady} />
      </Canvas>
    </div>
  );
});

export default Preloader3DCanvas;

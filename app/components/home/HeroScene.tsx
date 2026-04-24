"use client";

/* ════════════════════════════════════════════════════════════════════
   GEMBA CONNECT — HERO SCENE (R3F)
   Cinematic side-profile semi-truck on a warm sunset horizon.
   Refined silhouette with rounded bevels, aerodynamic cab, aero
   fairings, dual exhausts. Truck is framed in the upper-middle
   so the lower third is free for headline text.
   ════════════════════════════════════════════════════════════════════ */

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

const SIGNAL = "#C8F8A9";

/* ────────── Truck ────────── */
function Truck({ progressRef }: { progressRef: React.MutableRefObject<number>; }) {
  const group = useRef<THREE.Group>(null);
  const wheelRefs = useRef<THREE.Mesh[]>([]);

  useFrame((state) => {
    if (!group.current) return;
    const p = progressRef.current;
    const t = state.clock.getElapsedTime();
    const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    group.current.position.x = -5 + e * 10;
    group.current.position.y = 0.55 + Math.sin(t * 5.4) * 0.008;
    const spin = 0.14 + (1 - Math.abs(e - 0.5)) * 0.2;
    wheelRefs.current.forEach((w) => { if (w) w.rotation.x += spin; });
  });

  const registerWheel = (m: THREE.Mesh | null) => {
    if (m && !wheelRefs.current.includes(m)) wheelRefs.current.push(m);
  };

  /* Materials — silhouette-leaning, picks up warm rim light */
  const bodyPaint = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: "#2a2a2e", roughness: 0.32, metalness: 0.55,
      clearcoat: 0.8, clearcoatRoughness: 0.2,
      sheen: 0.3, sheenColor: new THREE.Color("#ffc79a"),
    }),
    []
  );
  const trailerSkin = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: "#4a4742", roughness: 0.45, metalness: 0.4,
      clearcoat: 0.5,
    }),
    []
  );
  const chrome = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#c7cbd2", roughness: 0.25, metalness: 1 }),
    []
  );
  const darkTrim = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#111317", roughness: 0.6, metalness: 0.3 }),
    []
  );
  const glass = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: "#1a1e26", roughness: 0.05, metalness: 1,
      transmission: 0.05, clearcoat: 1,
      emissive: new THREE.Color("#ff9a4c"), emissiveIntensity: 0.55,
    }),
    []
  );
  const tireMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#0a0c10", roughness: 0.98, metalness: 0.0 }),
    []
  );
  const rimMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#9097a0", roughness: 0.4, metalness: 0.9 }),
    []
  );

  const Wheel = ({ x, z }: { x: number; z: number; }) => (
    <group position={[x, -0.5, z]} rotation={[0, 0, Math.PI / 2]}>
      <mesh ref={registerWheel} material={tireMat} castShadow>
        <cylinderGeometry args={[0.44, 0.44, 0.28, 32]} />
      </mesh>
      {/* rim face */}
      <mesh position={[0, 0.145, 0]} material={rimMat}>
        <cylinderGeometry args={[0.26, 0.26, 0.02, 24]} />
      </mesh>
      {/* lug pattern */}
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.18, 0.156, Math.sin(a) * 0.18]} material={chrome}>
            <cylinderGeometry args={[0.018, 0.018, 0.02, 8]} />
          </mesh>
        );
      })}
    </group>
  );

  return (
    <group ref={group}>
      {/* ═══════════ TRAILER ═══════════ */}
      {/* Main trailer box — rounded */}
      <RoundedBox args={[5.4, 1.95, 1.7]} radius={0.06} smoothness={3} position={[-2.4, 0.95, 0]} castShadow>
        <primitive object={trailerSkin} attach="material" />
      </RoundedBox>
      {/* Top lip chrome rail */}
      <mesh position={[-2.4, 1.97, 0]} material={chrome}>
        <boxGeometry args={[5.4, 0.04, 1.72]} />
      </mesh>
      {/* Trailer side corrugation stripes */}
      {Array.from({ length: 14 }).map((_, i) => (
        <mesh key={i} position={[-4.95 + i * 0.38, 0.95, 0.852]}>
          <boxGeometry args={[0.015, 1.85, 0.002]} />
          <meshBasicMaterial color="#2d2a26" transparent opacity={0.55} />
        </mesh>
      ))}
      {Array.from({ length: 14 }).map((_, i) => (
        <mesh key={`b${i}`} position={[-4.95 + i * 0.38, 0.95, -0.852]}>
          <boxGeometry args={[0.015, 1.85, 0.002]} />
          <meshBasicMaterial color="#2d2a26" transparent opacity={0.55} />
        </mesh>
      ))}
      {/* Rear doors vertical split */}
      <mesh position={[-5.1, 0.95, 0]}>
        <boxGeometry args={[0.002, 1.85, 1.72]} />
        <meshBasicMaterial color="#1a1a1c" />
      </mesh>
      {/* Rear marker lights */}
      <mesh position={[-5.102, 0.3, 0.5]}><boxGeometry args={[0.02, 0.08, 0.12]} /><meshBasicMaterial color="#ff4a35" /></mesh>
      <mesh position={[-5.102, 0.3, -0.5]}><boxGeometry args={[0.02, 0.08, 0.12]} /><meshBasicMaterial color="#ff4a35" /></mesh>
      <mesh position={[-5.102, 1.55, 0]}><boxGeometry args={[0.02, 0.06, 0.4]} /><meshBasicMaterial color="#ff4a35" /></mesh>

      {/* Trailer skirt (aero fairing) */}
      <RoundedBox args={[4.4, 0.55, 0.06]} radius={0.04} smoothness={2} position={[-2.6, -0.28, 0.88]}>
        <meshStandardMaterial color="#1a1a1c" roughness={0.7} metalness={0.2} />
      </RoundedBox>
      <RoundedBox args={[4.4, 0.55, 0.06]} radius={0.04} smoothness={2} position={[-2.6, -0.28, -0.88]}>
        <meshStandardMaterial color="#1a1a1c" roughness={0.7} metalness={0.2} />
      </RoundedBox>

      {/* Kingpin / fifth-wheel area (under trailer front) */}
      <mesh position={[0.1, -0.18, 0]} material={darkTrim}>
        <boxGeometry args={[0.8, 0.2, 1.4]} />
      </mesh>

      {/* ═══════════ CAB (aerodynamic sleeper) ═══════════ */}
      {/* Sleeper box — tall */}
      <RoundedBox args={[1.35, 1.95, 1.55]} radius={0.1} smoothness={4} position={[1.15, 0.95, 0]} castShadow>
        <primitive object={bodyPaint} attach="material" />
      </RoundedBox>
      {/* Roof fairing (aero cap blending to trailer height) */}
      <mesh position={[1.15, 2.05, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[1.35, 0.2, 1.55]} />
        <primitive object={bodyPaint} attach="material" />
      </mesh>
      {/* Sleeper side windows */}
      <mesh position={[1.15, 1.3, 0.776]} material={glass}>
        <boxGeometry args={[0.75, 0.45, 0.002]} />
      </mesh>
      <mesh position={[1.15, 1.3, -0.776]} material={glass}>
        <boxGeometry args={[0.75, 0.45, 0.002]} />
      </mesh>

      {/* Windshield — sloped forward */}
      <mesh position={[2.02, 1.38, 0]} rotation={[0, 0, -0.35]} material={glass}>
        <boxGeometry args={[0.08, 0.95, 1.4]} />
      </mesh>
      {/* A-pillars (black trim around windshield) */}
      <mesh position={[2.02, 1.38, 0.72]} rotation={[0, 0, -0.35]} material={darkTrim}>
        <boxGeometry args={[0.09, 0.97, 0.04]} />
      </mesh>
      <mesh position={[2.02, 1.38, -0.72]} rotation={[0, 0, -0.35]} material={darkTrim}>
        <boxGeometry args={[0.09, 0.97, 0.04]} />
      </mesh>

      {/* Cab door */}
      <mesh position={[1.8, 0.85, 0.776]} material={bodyPaint}>
        <boxGeometry args={[0.6, 1.3, 0.002]} />
      </mesh>
      <mesh position={[1.8, 0.85, -0.776]} material={bodyPaint}>
        <boxGeometry args={[0.6, 1.3, 0.002]} />
      </mesh>
      {/* Door window (lower pane) */}
      <mesh position={[1.85, 1.2, 0.777]} material={glass}>
        <boxGeometry args={[0.48, 0.45, 0.002]} />
      </mesh>
      <mesh position={[1.85, 1.2, -0.777]} material={glass}>
        <boxGeometry args={[0.48, 0.45, 0.002]} />
      </mesh>
      {/* Door handle */}
      <mesh position={[1.95, 0.78, 0.78]} material={chrome}>
        <boxGeometry args={[0.12, 0.04, 0.02]} />
      </mesh>
      <mesh position={[1.95, 0.78, -0.78]} material={chrome}>
        <boxGeometry args={[0.12, 0.04, 0.02]} />
      </mesh>

      {/* Hood — sloped down toward the grille */}
      <RoundedBox args={[1.1, 0.95, 1.55]} radius={0.08} smoothness={3} position={[2.45, 0.55, 0]} castShadow>
        <primitive object={bodyPaint} attach="material" />
      </RoundedBox>
      {/* Hood taper piece */}
      <mesh position={[2.95, 0.28, 0]} rotation={[0, 0, -0.22]} material={bodyPaint}>
        <boxGeometry args={[0.5, 0.5, 1.54]} />
      </mesh>

      {/* Grille with horizontal slats */}
      <mesh position={[3.08, 0.45, 0]} material={darkTrim}>
        <boxGeometry args={[0.08, 0.7, 1.1]} />
      </mesh>
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[3.13, 0.15 + i * 0.12, 0]} material={chrome}>
          <boxGeometry args={[0.02, 0.04, 1.06]} />
        </mesh>
      ))}
      {/* Brand bar */}
      <mesh position={[3.12, 0.78, 0]} material={chrome}>
        <boxGeometry args={[0.03, 0.08, 0.5]} />
      </mesh>

      {/* Bumper */}
      <mesh position={[3.15, -0.05, 0]} material={chrome} castShadow>
        <boxGeometry args={[0.16, 0.3, 1.6]} />
      </mesh>
      {/* Bumper air intake */}
      <mesh position={[3.15, 0.12, 0]} material={darkTrim}>
        <boxGeometry args={[0.04, 0.08, 1.1]} />
      </mesh>

      {/* Headlights — inset with emissive lens */}
      <mesh position={[3.08, 0.45, 0.55]} material={darkTrim}>
        <boxGeometry args={[0.04, 0.22, 0.28]} />
      </mesh>
      <mesh position={[3.1, 0.45, 0.55]}>
        <boxGeometry args={[0.02, 0.18, 0.24]} />
        <meshStandardMaterial color="#fff1c9" emissive="#ffddad" emissiveIntensity={2} toneMapped={false} />
      </mesh>
      <mesh position={[3.08, 0.45, -0.55]} material={darkTrim}>
        <boxGeometry args={[0.04, 0.22, 0.28]} />
      </mesh>
      <mesh position={[3.1, 0.45, -0.55]}>
        <boxGeometry args={[0.02, 0.18, 0.24]} />
        <meshStandardMaterial color="#fff1c9" emissive="#ffddad" emissiveIntensity={2} toneMapped={false} />
      </mesh>
      <pointLight position={[3.8, 0.55, 0]} intensity={1.2} distance={5} color="#ffd9a6" />

      {/* Side mirrors — on aerodynamic arms */}
      <mesh position={[2.32, 1.45, 0.88]} material={darkTrim}>
        <boxGeometry args={[0.05, 0.02, 0.22]} />
      </mesh>
      <mesh position={[2.32, 1.45, -0.88]} material={darkTrim}>
        <boxGeometry args={[0.05, 0.02, 0.22]} />
      </mesh>
      <RoundedBox args={[0.09, 0.4, 0.22]} radius={0.03} smoothness={2} position={[2.32, 1.25, 0.98]}>
        <primitive object={darkTrim} attach="material" />
      </RoundedBox>
      <RoundedBox args={[0.09, 0.4, 0.22]} radius={0.03} smoothness={2} position={[2.32, 1.25, -0.98]}>
        <primitive object={darkTrim} attach="material" />
      </RoundedBox>

      {/* Exhaust stacks */}
      <mesh position={[0.5, 1.7, 0.82]} material={chrome}>
        <cylinderGeometry args={[0.07, 0.07, 1.9, 16]} />
      </mesh>
      <mesh position={[0.5, 1.7, -0.82]} material={chrome}>
        <cylinderGeometry args={[0.07, 0.07, 1.9, 16]} />
      </mesh>
      <mesh position={[0.5, 2.65, 0.82]} material={chrome}>
        <cylinderGeometry args={[0.085, 0.085, 0.08, 16]} />
      </mesh>
      <mesh position={[0.5, 2.65, -0.82]} material={chrome}>
        <cylinderGeometry args={[0.085, 0.085, 0.08, 16]} />
      </mesh>

      {/* Fuel tanks (cylindrical, between axles) */}
      <mesh position={[1.35, -0.05, 0.9]} rotation={[0, 0, Math.PI / 2]} material={chrome}>
        <cylinderGeometry args={[0.28, 0.28, 1.2, 24]} />
      </mesh>
      <mesh position={[1.35, -0.05, -0.9]} rotation={[0, 0, Math.PI / 2]} material={chrome}>
        <cylinderGeometry args={[0.28, 0.28, 1.2, 24]} />
      </mesh>

      {/* ═══════════ WHEELS (3-axle trailer + 2-axle tractor, dual) ═══════════ */}
      {/* Trailer bogies */}
      <Wheel x={-4.4} z={ 0.9} /><Wheel x={-4.4} z={-0.9} />
      <Wheel x={-3.6} z={ 0.9} /><Wheel x={-3.6} z={-0.9} />
      {/* Tractor drive axles */}
      <Wheel x={ 0.7} z={ 0.9} /><Wheel x={ 0.7} z={-0.9} />
      <Wheel x={ 1.6} z={ 0.9} /><Wheel x={ 1.6} z={-0.9} />
      {/* Tractor steer axle */}
      <Wheel x={ 2.7} z={ 0.9} /><Wheel x={ 2.7} z={-0.9} />

      {/* Soft contact shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.5, -0.92, 0]}>
        <planeGeometry args={[12, 3]} />
        <meshBasicMaterial color="#000" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

/* ────────── Ground ────────── */
function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.92, 0]} receiveShadow>
      <planeGeometry args={[160, 90]} />
      <meshStandardMaterial color="#120d09" roughness={1} metalness={0} />
    </mesh>
  );
}

/* ────────── Camera rig ────────── */
function CameraRig({ progressRef }: { progressRef: React.MutableRefObject<number>; }) {
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const p = progressRef.current;
    const cam = state.camera;
    const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    const truckX = -5 + e * 10;
    cam.position.x = truckX * 0.06 + Math.sin(t * 0.08) * 0.1;
    cam.position.y = 1.15 + Math.cos(t * 0.1) * 0.04;
    cam.position.z = 12;
    cam.lookAt(truckX * 0.08, 0.9, 0);
  });
  return null;
}

/* ────────── Scene ────────── */
export default function HeroScene({
  progressRef,
}: {
  progressRef: React.MutableRefObject<number>;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.15, 12], fov: 34 }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <CameraRig progressRef={progressRef} />

        {/* Warm low sun key (rim-lighting the truck) */}
        <directionalLight position={[-14, 3.5, 2]} intensity={3.2} color="#ff9b5c" />
        {/* Back rim from far side */}
        <directionalLight position={[14, 4, -3]} intensity={1.6} color="#ffd29a" />
        {/* Warm ambient */}
        <ambientLight intensity={0.5} color="#f1c79e" />
        {/* Ground bounce (cool to separate from sky) */}
        <hemisphereLight args={["#ffc58a", "#1a100a", 0.65]} />

        <fog attach="fog" args={["#2a1d14", 18, 40]} />

        <Ground />
        <Truck progressRef={progressRef} />
      </Suspense>
    </Canvas>
  );
}

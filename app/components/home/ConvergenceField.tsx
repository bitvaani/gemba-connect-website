"use client";

/* ════════════════════════════════════════════════════════════════════
   CONVERGENCE FIELD — GPU Particle System (FinalCTA variant)

   Like InfiniteField but inverted: particles flow INWARD toward a
   central attractor point, creating a "singularity" / convergence
   feel. Represents "all operations converging into one platform."

   Lighter weight than InfiniteField (fewer particles, simpler math)
   but still custom GLSL shaders on GPU.
   ════════════════════════════════════════════════════════════════════ */

import { Suspense, useRef, useEffect, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import * as THREE from "three";

const NOISE_GLSL = /* glsl */ `
vec3 mod289(vec3 x){ return x - floor(x*(1.0/289.0))*289.0; }
vec4 mod289(vec4 x){ return x - floor(x*(1.0/289.0))*289.0; }
vec4 permute(vec4 x){ return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314*r; }
float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0*floor(p*ns.z*ns.z);
  vec4 x_ = floor(j*ns.z);
  vec4 y_ = floor(j - 7.0*x_);
  vec4 x = x_*ns.x + ns.yyyy;
  vec4 y = y_*ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)), 0.0);
  m = m*m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`;

/* ── Config ── */
const PARTICLE_COUNT = 1200;
const SPREAD = 22;

/* ── Convergence Particles ── */
function ConvergenceParticles({ isLight }: { isLight: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, velocities, randoms } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const vel = new Float32Array(PARTICLE_COUNT * 3);
    const rnd = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Start particles scattered in a sphere
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2 + Math.random() * SPREAD;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      // Initial velocity toward center (with tangential component for spiral)
      vel[i * 3] = 0;
      vel[i * 3 + 1] = 0;
      vel[i * 3 + 2] = 0;
      rnd[i] = Math.random();
    }
    return { positions: pos, velocities: vel, randoms: rnd };
  }, []);

  const particleMat = useMemo(
    () =>
      new THREE.RawShaderMaterial({
        vertexShader: `
          precision highp float;
          uniform mat4 projectionMatrix;
          uniform mat4 modelViewMatrix;
          ${NOISE_GLSL}
          uniform float uTime;
          uniform float uIsLight;
          attribute vec3 position;
          attribute vec3 aVelocity;
          attribute float aRandom;
          varying float vAlpha;
          varying float vColorMix;

          void main() {
            vec3 pos = position;

            // Inward spiral motion
            float dist = length(pos);
            float angle = uTime * (0.3 + aRandom * 0.4) + aRandom * 6.28;

            // Spiral toward center
            float spiralR = dist * (0.5 + 0.5 * sin(uTime * 0.2 + aRandom * 6.28));
            float spiralSpeed = 0.8 + aRandom * 0.5;
            pos.x += cos(angle * spiralSpeed) * dist * 0.02;
            pos.z += sin(angle * spiralSpeed) * dist * 0.02;

            // Gentle noise displacement
            float n = snoise(vec3(pos.x * 0.1, pos.z * 0.1, uTime * 0.15 + aRandom));
            pos.y += n * 1.5;

            // Pull toward center (gravity)
            vec3 toCenter = -normalize(pos + 0.001);
            float pullStrength = 0.3 + 0.2 * sin(uTime * 0.5 + aRandom * 6.28);
            pos += toCenter * pullStrength * (1.0 - smoothstep(0.0, 3.0, dist) * 0.5);

            // Breathing — particles pulse in/out
            float breath = sin(uTime * 0.4 + dist * 0.3) * 0.5;
            pos *= 1.0 + breath * 0.08;

            vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
            gl_Position = projectionMatrix * mvPos;

            // Size: closer to center = bigger + brighter
            float closeness = 1.0 - smoothstep(0.0, 14.0, dist);
            float basePt = 0.8 + closeness * 1.0;
            gl_PointSize = basePt * (80.0 / -mvPos.z);

            vAlpha = 0.1 + closeness * 0.2 + 0.05 * sin(uTime * 2.0 + aRandom * 6.28);
            vColorMix = closeness + n * 0.3;
          }
        `,
        fragmentShader: `
          precision highp float;
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          uniform float uIsLight;
          varying float vAlpha;
          varying float vColorMix;

          void main() {
            vec2 center = gl_PointCoord - 0.5;
            float d = length(center);
            if (d > 0.5) discard;
            float alpha = smoothstep(0.5, 0.1, d) * vAlpha;
            vec3 col = mix(uColorA, uColorB, clamp(vColorMix, 0.0, 1.0));
            // Core glow for particles near center
            col += smoothstep(0.3, 0.0, d) * 0.08;
            alpha *= mix(0.6, 1.2, uIsLight);
            gl_FragColor = vec4(col, alpha);
          }
        `,
        uniforms: {
          uTime: { value: 0 },
          uColorA: { value: new THREE.Color(isLight ? "#085A8C" : "#90D1F1") },
          uColorB: { value: new THREE.Color(isLight ? "#2D7A1E" : "#C8F8A9") },
          uIsLight: { value: isLight ? 1.0 : 0.0 },
        },
        transparent: true,
        blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [isLight],
  );

  useFrame((state) => {
    if (!pointsRef.current) return;
    const mat = pointsRef.current.material as THREE.RawShaderMaterial;
    mat.uniforms.uTime.value = state.clock.getElapsedTime();
  });

  return (
    <points ref={pointsRef} material={particleMat}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aVelocity" args={[velocities, 3]} />
        <bufferAttribute attach="attributes-aRandom" args={[randoms, 1]} />
      </bufferGeometry>
    </points>
  );
}

/* ── Central glow core ── */
function CoreGlow({ isLight }: { isLight: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    const breath = 1 + Math.sin(t * 0.6) * 0.15;
    meshRef.current.scale.setScalar(breath);
  });

  const mat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(isLight ? "#0E7FB8" : "#90D1F1"),
        transparent: true,
        opacity: isLight ? 0.02 : 0.03,
        side: THREE.BackSide,
      }),
    [isLight],
  );

  return (
    <mesh ref={meshRef} material={mat}>
      <sphereGeometry args={[2.5, 32, 32]} />
    </mesh>
  );
}

export default function ConvergenceField({ isLight }: { isLight: boolean }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  if (isMobile) return null;

  return (
    <div className="absolute inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 14], fov: 55, near: 0.1, far: 80 }}
        frameloop="always"
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <ConvergenceParticles isLight={isLight} />
          <CoreGlow isLight={isLight} />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}

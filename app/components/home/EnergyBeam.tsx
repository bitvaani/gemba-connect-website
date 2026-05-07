"use client";

/* ════════════════════════════════════════════════════════════════════
   ENERGY BEAM — Vertical flowing data stream for HowItWorks

   A glowing column of particles that flows downward along the
   timeline. Uses a simple GPU-accelerated point cloud with noise
   displacement. The beam "powers up" as scrollProgress advances.

   Lightweight: only ~2000 particles in a narrow vertical column.
   ════════════════════════════════════════════════════════════════════ */

import { Suspense, useRef, useEffect, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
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

const PARTICLE_COUNT = 600;
const BEAM_HEIGHT = 12;
const BEAM_RADIUS = 0.25;

function BeamParticles({ isLight }: { isLight: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, randoms } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const rnd = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * BEAM_RADIUS;
      pos[i * 3] = Math.cos(angle) * r;
      pos[i * 3 + 1] = (Math.random() - 0.5) * BEAM_HEIGHT;
      pos[i * 3 + 2] = Math.sin(angle) * r;
      rnd[i] = Math.random();
    }
    return { positions: pos, randoms: rnd };
  }, []);

  const mat = useMemo(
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
          attribute float aRandom;
          varying float vAlpha;
          varying float vColorMix;

          void main() {
            vec3 pos = position;

            // Flow downward continuously
            float flow = mod(pos.y - uTime * 2.0 + aRandom * ${BEAM_HEIGHT.toFixed(1)}, ${BEAM_HEIGHT.toFixed(1)}) - ${(BEAM_HEIGHT / 2).toFixed(1)};
            pos.y = flow;

            // Noise displacement — swirl around axis
            float n = snoise(vec3(pos.y * 0.4, uTime * 0.3, aRandom * 10.0));
            float angle = n * 3.14159 + uTime * 0.5 + aRandom * 6.28;
            float r = length(pos.xz) + n * 0.15;
            pos.x = cos(angle) * r;
            pos.z = sin(angle) * r;

            // Expand/contract with breath
            float breath = 1.0 + sin(uTime * 0.8 + pos.y * 0.5) * 0.2;
            pos.xz *= breath;

            vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
            gl_Position = projectionMatrix * mvPos;

            // Fade at edges (top/bottom)
            float edgeFade = 1.0 - smoothstep(${(BEAM_HEIGHT * 0.35).toFixed(1)}, ${(BEAM_HEIGHT * 0.5).toFixed(1)}, abs(pos.y));
            float pulse = 0.6 + 0.4 * sin(uTime * 2.0 + pos.y * 1.5 + aRandom * 6.28);

            gl_PointSize = (0.6 + pulse * 0.6) * (60.0 / -mvPos.z);
            vAlpha = edgeFade * pulse * 0.2;
            vColorMix = (pos.y / ${BEAM_HEIGHT.toFixed(1)}) + 0.5 + n * 0.3;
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
            float alpha = smoothstep(0.5, 0.05, d) * vAlpha;
            vec3 col = mix(uColorA, uColorB, clamp(vColorMix, 0.0, 1.0));
            alpha *= mix(0.5, 1.2, uIsLight);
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
    const m = pointsRef.current.material as THREE.RawShaderMaterial;
    m.uniforms.uTime.value = state.clock.getElapsedTime();
  });

  return (
    <points ref={pointsRef} material={mat}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aRandom" args={[randoms, 1]} />
      </bufferGeometry>
    </points>
  );
}

export default function EnergyBeam({ isLight }: { isLight: boolean }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 1024);
  }, []);

  // Only show on desktop where timeline is centered
  if (isMobile) return null;

  return (
    <div
      className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[120px] z-[1] pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 50, near: 0.1, far: 30 }}
        frameloop="always"
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <BeamParticles isLight={isLight} />
        </Suspense>
      </Canvas>
    </div>
  );
}

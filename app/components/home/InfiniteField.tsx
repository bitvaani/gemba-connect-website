"use client";

/* ════════════════════════════════════════════════════════════════════
   INFINITE FIELD — GPU Particle System with Custom GLSL Shaders

   A vast grid of 10K+ instanced particles undulating like an ocean
   of data. Mouse creates a gravity vortex — particles lift, spiral,
   and settle. A flowing aurora shader paints the base. Scroll morphs
   the perspective.

   All animation runs on the GPU via custom vertex shaders.
   Zero per-particle CPU work at runtime.
   ════════════════════════════════════════════════════════════════════ */

import { Suspense, useRef, useEffect, useMemo, useCallback, useState } from "react";
import { Canvas, useFrame, useThree, extend } from "@react-three/fiber";
import { Preload, shaderMaterial } from "@react-three/drei";
import * as THREE from "three";

/* ══════════════════════════════════════════════════════════════════
   GLSL HELPERS — Simplex 3D noise (Ashima Arts / MIT)
   ══════════════════════════════════════════════════════════════════ */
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

/* ══════════════════════════════════════════════════════════════════
   PARTICLE VERTEX SHADER
   ══════════════════════════════════════════════════════════════════ */
const particleVertex = /* glsl */ `
${NOISE_GLSL}

uniform float uTime;
uniform vec3 uMouse3D;      // cursor position in world space
uniform float uMouseActive; // 0..1 — is cursor over scene?
uniform float uScrollY;     // normalised scroll 0..1

attribute vec3 aOffset;     // grid position per instance
attribute float aRandom;    // per-instance randomness seed

varying float vElevation;
varying float vDist;
varying float vNoise;
varying float vRandom;

void main() {
  vec3 pos = aOffset;

  // ── Wave terrain: layered simplex noise ──
  float n1 = snoise(vec3(pos.x * 0.12, pos.z * 0.12, uTime * 0.15)) * 1.8;
  float n2 = snoise(vec3(pos.x * 0.25 + 10.0, pos.z * 0.25, uTime * 0.25 + 5.0)) * 0.6;
  float n3 = snoise(vec3(pos.x * 0.5, pos.z * 0.5, uTime * 0.4)) * 0.2;
  float terrain = n1 + n2 + n3;

  pos.y += terrain;

  // ── Cursor vortex ──
  float dist = length(pos.xz - uMouse3D.xz);
  float influence = smoothstep(6.0, 0.5, dist) * uMouseActive;

  // Lift particles near cursor
  float lift = influence * 3.5 * (1.0 + sin(uTime * 3.0 + aRandom * 6.28) * 0.3);
  pos.y += lift;

  // Spiral rotation around cursor
  float angle = influence * (2.0 + aRandom) * sin(uTime * 1.5 + aRandom * 6.28);
  vec2 toMouse = pos.xz - uMouse3D.xz;
  float cosA = cos(angle);
  float sinA = sin(angle);
  pos.x = uMouse3D.x + toMouse.x * cosA - toMouse.y * sinA;
  pos.z = uMouse3D.z + toMouse.x * sinA + toMouse.y * cosA;

  // Attraction toward cursor
  vec2 dir = normalize(uMouse3D.xz - pos.xz + 0.001);
  pos.xz += dir * influence * 0.8;

  // ── Scroll morph: tilt + compress ──
  float scrollFactor = uScrollY;
  pos.y *= mix(1.0, 0.15, scrollFactor);
  // Shift particles upward to "stream off" on scroll
  pos.y += scrollFactor * 4.0;

  // ── Point size — distance-based attenuation ──
  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPos;

  float basePt = 2.5 + lift * 1.5;
  gl_PointSize = basePt * (300.0 / -mvPos.z);

  // ── Varyings to fragment ──
  vElevation = terrain + lift;
  vDist = dist;
  vNoise = n1;
  vRandom = aRandom;
}
`;

/* ══════════════════════════════════════════════════════════════════
   PARTICLE FRAGMENT SHADER
   ══════════════════════════════════════════════════════════════════ */
const particleFragment = /* glsl */ `
uniform float uTime;
uniform vec3 uColorA;   // accent-1 blue
uniform vec3 uColorB;   // accent-2 green
uniform float uMouseActive;
uniform float uIsLight; // 0 = dark, 1 = light

varying float vElevation;
varying float vDist;
varying float vNoise;
varying float vRandom;

void main() {
  // Circular point
  vec2 center = gl_PointCoord - 0.5;
  float d = length(center);
  if (d > 0.5) discard;

  // Soft edges
  float alpha = smoothstep(0.5, 0.15, d);

  // Color: blend between accent-1 and accent-2 based on noise + elevation
  float colorMix = smoothstep(-1.5, 2.0, vElevation) + vNoise * 0.2;
  vec3 col = mix(uColorA, uColorB, clamp(colorMix, 0.0, 1.0));

  // Brighten particles near cursor
  float cursorGlow = smoothstep(6.0, 0.5, vDist) * uMouseActive;
  col += cursorGlow * 0.5;
  alpha *= 0.4 + cursorGlow * 0.6;

  // Subtle pulse per particle
  alpha *= 0.7 + 0.3 * sin(uTime * 1.5 + vRandom * 6.28);

  // Light mode: slightly less transparent
  alpha *= mix(1.0, 1.3, uIsLight);

  gl_FragColor = vec4(col, alpha);
}
`;

/* ══════════════════════════════════════════════════════════════════
   AURORA FLOOR SHADER — flowing color wash underneath particles
   ══════════════════════════════════════════════════════════════════ */
const auroraVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const auroraFragment = /* glsl */ `
${NOISE_GLSL}

uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uMouse3D;
uniform float uMouseActive;
uniform float uIsLight;

varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;

  // Layered noise aurora
  float n1 = snoise(vec3(p * 1.5, uTime * 0.08)) * 0.5 + 0.5;
  float n2 = snoise(vec3(p * 2.5 + 10.0, uTime * 0.12 + 5.0)) * 0.5 + 0.5;
  float n3 = snoise(vec3(p * 4.0, uTime * 0.2)) * 0.5 + 0.5;

  float pattern = n1 * 0.5 + n2 * 0.3 + n3 * 0.2;

  vec3 col = mix(uColorA, uColorB, pattern);

  // Cursor ripple distortion
  vec2 mouseUV = (uMouse3D.xz / 40.0) + 0.5;
  float mouseDist = length(vUv - mouseUV);
  float ripple = sin(mouseDist * 30.0 - uTime * 4.0) * exp(-mouseDist * 3.0);
  col += ripple * uMouseActive * 0.15;

  // Radial fade from center
  float radial = 1.0 - smoothstep(0.2, 1.0, length(p));

  float baseAlpha = mix(0.07, 0.04, uIsLight);
  float alpha = pattern * radial * baseAlpha + ripple * uMouseActive * 0.03;

  gl_FragColor = vec4(col, alpha);
}
`;

/* ══════════════════════════════════════════════════════════════════
   CONNECTION LINES — dynamic neural web near cursor
   ══════════════════════════════════════════════════════════════════ */
const CONNECTION_LINE_VERTEX = /* glsl */ `
attribute float aAlpha;
varying float vAlpha;
void main() {
  vAlpha = aAlpha;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const CONNECTION_LINE_FRAGMENT = /* glsl */ `
uniform vec3 uColor;
uniform float uIsLight;
varying float vAlpha;
void main() {
  float a = vAlpha * mix(0.25, 0.18, uIsLight);
  gl_FragColor = vec4(uColor, a);
}
`;

/* ══════════════════════════════════════════════════════════════════
   GRID CONFIG
   ══════════════════════════════════════════════════════════════════ */
const GRID_W = 120;            // particles per row
const GRID_H = 100;            // particles per column
const TOTAL = GRID_W * GRID_H; // 12,000 particles
const SPACING = 0.35;
const MAX_CONNECTIONS = 200;   // max connection line segments
const CONNECT_RADIUS = 3.5;   // distance to form connections

/* ══════════════════════════════════════════════════════════════════
   PARTICLE FIELD COMPONENT
   ══════════════════════════════════════════════════════════════════ */
function ParticleField({ isLight, reduced }: { isLight: boolean; reduced: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const auroraRef = useRef<THREE.Mesh>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const { raycaster, camera, pointer } = useThree();

  // Mouse state
  const mouse3D = useRef(new THREE.Vector3(0, 0, 0));
  const mouseActive = useRef(0);
  const scrollY = useRef(0);

  // Raycast plane at y=0
  const rayPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), []);
  const rayTarget = useMemo(() => new THREE.Vector3(), []);

  // ── Build instanced attributes ──
  const { offsets, randoms } = useMemo(() => {
    const off = new Float32Array(TOTAL * 3);
    const rnd = new Float32Array(TOTAL);
    const halfW = (GRID_W * SPACING) / 2;
    const halfH = (GRID_H * SPACING) / 2;

    for (let i = 0; i < GRID_H; i++) {
      for (let j = 0; j < GRID_W; j++) {
        const idx = i * GRID_W + j;
        off[idx * 3] = j * SPACING - halfW;
        off[idx * 3 + 1] = 0;
        off[idx * 3 + 2] = i * SPACING - halfH;
        rnd[idx] = Math.random();
      }
    }
    return { offsets: off, randoms: rnd };
  }, []);

  // ── Connection line geometry ──
  const lineGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(MAX_CONNECTIONS * 6);
    const alp = new Float32Array(MAX_CONNECTIONS * 2);
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aAlpha", new THREE.BufferAttribute(alp, 1));
    geo.setDrawRange(0, 0);
    return geo;
  }, []);

  const lineMat = useMemo(
    () =>
      new THREE.RawShaderMaterial({
        vertexShader: `
          precision highp float;
          uniform mat4 projectionMatrix;
          uniform mat4 modelViewMatrix;
          attribute vec3 position;
          attribute float aAlpha;
          varying float vAlpha;
          void main() {
            vAlpha = aAlpha;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          precision highp float;
          uniform vec3 uColor;
          uniform float uIsLight;
          varying float vAlpha;
          void main() {
            float a = vAlpha * mix(0.25, 0.45, uIsLight);
            gl_FragColor = vec4(uColor, a);
          }
        `,
        uniforms: {
          uColor: { value: new THREE.Color(isLight ? "#085A8C" : "#90D1F1") },
          uIsLight: { value: isLight ? 1.0 : 0.0 },
        },
        transparent: true,
        blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [isLight],
  );

  // ── Particle material ──
  const particleMat = useMemo(
    () =>
      new THREE.RawShaderMaterial({
        vertexShader: `
          precision highp float;
          uniform mat4 projectionMatrix;
          uniform mat4 modelViewMatrix;
          ${NOISE_GLSL}
          uniform float uTime;
          uniform vec3 uMouse3D;
          uniform float uMouseActive;
          uniform float uScrollY;
          attribute vec3 position;
          attribute vec3 aOffset;
          attribute float aRandom;
          varying float vElevation;
          varying float vDist;
          varying float vNoise;
          varying float vRandom;

          void main() {
            vec3 pos = aOffset;
            float n1 = snoise(vec3(pos.x * 0.12, pos.z * 0.12, uTime * 0.15)) * 1.8;
            float n2 = snoise(vec3(pos.x * 0.25 + 10.0, pos.z * 0.25, uTime * 0.25 + 5.0)) * 0.6;
            float n3 = snoise(vec3(pos.x * 0.5, pos.z * 0.5, uTime * 0.4)) * 0.2;
            float terrain = n1 + n2 + n3;
            pos.y += terrain;

            float dist = length(pos.xz - uMouse3D.xz);
            float influence = smoothstep(6.0, 0.5, dist) * uMouseActive;
            float lift = influence * 3.5 * (1.0 + sin(uTime * 3.0 + aRandom * 6.28) * 0.3);
            pos.y += lift;

            float angle = influence * (2.0 + aRandom) * sin(uTime * 1.5 + aRandom * 6.28);
            vec2 toMouse = pos.xz - uMouse3D.xz;
            float cosA = cos(angle);
            float sinA = sin(angle);
            pos.x = uMouse3D.x + toMouse.x * cosA - toMouse.y * sinA;
            pos.z = uMouse3D.z + toMouse.x * sinA + toMouse.y * cosA;

            vec2 dir = normalize(uMouse3D.xz - pos.xz + 0.001);
            pos.xz += dir * influence * 0.8;

            float scrollFactor = uScrollY;
            pos.y *= mix(1.0, 0.15, scrollFactor);
            pos.y += scrollFactor * 4.0;

            vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
            gl_Position = projectionMatrix * mvPos;
            float basePt = 2.5 + lift * 1.5;
            gl_PointSize = basePt * (300.0 / -mvPos.z);

            vElevation = terrain + lift;
            vDist = dist;
            vNoise = n1;
            vRandom = aRandom;
          }
        `,
        fragmentShader: `
          precision highp float;
          uniform float uTime;
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          uniform float uMouseActive;
          uniform float uIsLight;
          varying float vElevation;
          varying float vDist;
          varying float vNoise;
          varying float vRandom;

          void main() {
            vec2 center = gl_PointCoord - 0.5;
            float d = length(center);
            if (d > 0.5) discard;
            float alpha = smoothstep(0.5, 0.15, d);
            float colorMix = smoothstep(-1.5, 2.0, vElevation) + vNoise * 0.2;
            vec3 col = mix(uColorA, uColorB, clamp(colorMix, 0.0, 1.0));
            float cursorGlow = smoothstep(6.0, 0.5, vDist) * uMouseActive;
            col += cursorGlow * 0.5;
            alpha *= 0.4 + cursorGlow * 0.6;
            alpha *= 0.7 + 0.3 * sin(uTime * 1.5 + vRandom * 6.28);
            alpha *= mix(1.0, 2.8, uIsLight);
            gl_FragColor = vec4(col, alpha);
          }
        `,
        uniforms: {
          uTime: { value: 0 },
          uMouse3D: { value: new THREE.Vector3(0, 0, 0) },
          uMouseActive: { value: 0 },
          uScrollY: { value: 0 },
          uColorA: { value: new THREE.Color(isLight ? "#0E7FB8" : "#90D1F1") },
          uColorB: { value: new THREE.Color(isLight ? "#5CA636" : "#C8F8A9") },
          uIsLight: { value: isLight ? 1.0 : 0.0 },
        },
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [isLight],
  );

  // ── Aurora floor material ──
  const auroraMat = useMemo(
    () =>
      new THREE.RawShaderMaterial({
        vertexShader: `
          precision highp float;
          uniform mat4 projectionMatrix;
          uniform mat4 modelViewMatrix;
          attribute vec3 position;
          attribute vec2 uv;
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          precision highp float;
          ${NOISE_GLSL}
          uniform float uTime;
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          uniform vec3 uMouse3D;
          uniform float uMouseActive;
          uniform float uIsLight;
          varying vec2 vUv;

          void main() {
            vec2 p = (vUv - 0.5) * 2.0;
            float n1 = snoise(vec3(p * 1.5, uTime * 0.08)) * 0.5 + 0.5;
            float n2 = snoise(vec3(p * 2.5 + 10.0, uTime * 0.12 + 5.0)) * 0.5 + 0.5;
            float n3 = snoise(vec3(p * 4.0, uTime * 0.2)) * 0.5 + 0.5;
            float pattern = n1 * 0.5 + n2 * 0.3 + n3 * 0.2;
            vec3 col = mix(uColorA, uColorB, pattern);
            vec2 mouseUV = (uMouse3D.xz / 40.0) + 0.5;
            float mouseDist = length(vUv - mouseUV);
            float ripple = sin(mouseDist * 30.0 - uTime * 4.0) * exp(-mouseDist * 3.0);
            col += ripple * uMouseActive * 0.15;
            float radial = 1.0 - smoothstep(0.2, 1.0, length(p));
            float baseAlpha = mix(0.07, 0.14, uIsLight);
            float alpha = pattern * radial * baseAlpha + ripple * uMouseActive * 0.06;
            gl_FragColor = vec4(col, alpha);
          }
        `,
        uniforms: {
          uTime: { value: 0 },
          uColorA: { value: new THREE.Color(isLight ? "#085A8C" : "#90D1F1") },
          uColorB: { value: new THREE.Color(isLight ? "#2D7A1E" : "#C8F8A9") },
          uMouse3D: { value: new THREE.Vector3(0, 0, 0) },
          uMouseActive: { value: 0 },
          uIsLight: { value: isLight ? 1.0 : 0.0 },
        },
        transparent: true,
        blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    [isLight],
  );

  // ── Scroll listener ──
  useEffect(() => {
    const onScroll = () => {
      const heroH = window.innerHeight;
      scrollY.current = Math.min(window.scrollY / heroH, 1);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Precompute a subset of particle world positions for connection lines ──
  // We only check particles near the cursor (spatial locality) on GPU,
  // but connection lines need CPU readback — so we limit to nearest ~area.
  const tempPositions = useRef(new Float32Array(TOTAL * 3));

  // ── Animation loop ──
  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Raycast mouse onto y=0 plane
    raycaster.setFromCamera(pointer, camera);
    if (raycaster.ray.intersectPlane(rayPlane, rayTarget)) {
      mouse3D.current.lerp(rayTarget, 0.08);
      mouseActive.current += (1 - mouseActive.current) * 0.05;
    } else {
      mouseActive.current *= 0.95;
    }

    // Update particle uniforms
    if (pointsRef.current) {
      const mat = pointsRef.current.material as THREE.RawShaderMaterial;
      mat.uniforms.uTime.value = t;
      mat.uniforms.uMouse3D.value.copy(mouse3D.current);
      mat.uniforms.uMouseActive.value = mouseActive.current;
      mat.uniforms.uScrollY.value = scrollY.current;
    }

    // Update aurora uniforms
    if (auroraRef.current) {
      const mat = auroraRef.current.material as THREE.RawShaderMaterial;
      mat.uniforms.uTime.value = t;
      mat.uniforms.uMouse3D.value.copy(mouse3D.current);
      mat.uniforms.uMouseActive.value = mouseActive.current;
    }

    // ── Connection lines: find particles near cursor ──
    if (linesRef.current && mouseActive.current > 0.1 && !reduced) {
      const posAttr = lineGeo.attributes.position as THREE.BufferAttribute;
      const alpAttr = lineGeo.attributes.aAlpha as THREE.BufferAttribute;
      const mx = mouse3D.current.x;
      const mz = mouse3D.current.z;
      const nearIndices: number[] = [];

      // Quickly find particles near cursor via grid math
      const halfW = (GRID_W * SPACING) / 2;
      const halfH = (GRID_H * SPACING) / 2;
      const colCenter = Math.round((mx + halfW) / SPACING);
      const rowCenter = Math.round((mz + halfH) / SPACING);
      const searchR = Math.ceil(CONNECT_RADIUS / SPACING) + 1;

      for (let dr = -searchR; dr <= searchR; dr++) {
        for (let dc = -searchR; dc <= searchR; dc++) {
          const r = rowCenter + dr;
          const c = colCenter + dc;
          if (r >= 0 && r < GRID_H && c >= 0 && c < GRID_W) {
            nearIndices.push(r * GRID_W + c);
          }
        }
      }

      // Approximate world positions (base grid — doesn't include noise displacement,
      // but good enough for connection aesthetics)
      let lineCount = 0;
      for (let i = 0; i < nearIndices.length && lineCount < MAX_CONNECTIONS; i++) {
        const idxA = nearIndices[i];
        const ax = offsets[idxA * 3];
        const az = offsets[idxA * 3 + 2];
        const dA = Math.sqrt((ax - mx) ** 2 + (az - mz) ** 2);
        if (dA > CONNECT_RADIUS) continue;

        for (let j = i + 1; j < nearIndices.length && lineCount < MAX_CONNECTIONS; j++) {
          const idxB = nearIndices[j];
          const bx = offsets[idxB * 3];
          const bz = offsets[idxB * 3 + 2];
          const dist = Math.sqrt((ax - bx) ** 2 + (az - bz) ** 2);
          if (dist < CONNECT_RADIUS * 0.6) {
            const fade = 1 - dist / (CONNECT_RADIUS * 0.6);
            const cursorFade = 1 - dA / CONNECT_RADIUS;
            const a = fade * cursorFade * mouseActive.current;
            // Use a rough y based on time for visual interest
            const ay = Math.sin(t * 0.15 + ax * 0.12) * 1.5;
            const by = Math.sin(t * 0.15 + bx * 0.12) * 1.5;
            posAttr.setXYZ(lineCount * 2, ax, ay, az);
            posAttr.setXYZ(lineCount * 2 + 1, bx, by, bz);
            alpAttr.setX(lineCount * 2, a);
            alpAttr.setX(lineCount * 2 + 1, a);
            lineCount++;
          }
        }
      }
      lineGeo.setDrawRange(0, lineCount * 2);
      posAttr.needsUpdate = true;
      alpAttr.needsUpdate = true;
    } else if (linesRef.current) {
      lineGeo.setDrawRange(0, 0);
    }
  });

  return (
    <group rotation={[-0.6, 0, 0]} position={[0, 2, -5]}>
      {/* Aurora floor */}
      <mesh ref={auroraRef} material={auroraMat} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]}>
        <planeGeometry args={[60, 60, 1, 1]} />
      </mesh>

      {/* Particle field */}
      <points ref={pointsRef} material={particleMat}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[new Float32Array(TOTAL * 3), 3]} />
          <bufferAttribute attach="attributes-aOffset" args={[offsets, 3]} />
          <bufferAttribute attach="attributes-aRandom" args={[randoms, 1]} />
        </bufferGeometry>
      </points>

      {/* Connection lines */}
      <lineSegments ref={linesRef} geometry={lineGeo} material={lineMat} />
    </group>
  );
}

/* ══════════════════════════════════════════════════════════════════
   CAMERA RIG — subtle mouse parallax on the camera itself
   ══════════════════════════════════════════════════════════════════ */
function CameraRig({ reduced }: { reduced: boolean }) {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const smoothed = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduced]);

  useFrame(() => {
    if (reduced) return;
    smoothed.current.x += (mouse.current.x * 0.4 - smoothed.current.x) * 0.02;
    smoothed.current.y += (mouse.current.y * 0.3 - smoothed.current.y) * 0.02;
    camera.position.x = smoothed.current.x;
    camera.position.y = 5 + smoothed.current.y * 0.5;
    camera.lookAt(0, 0, -5);
  });

  return null;
}

/* ══════════════════════════════════════════════════════════════════
   EXPORTED COMPONENT
   ══════════════════════════════════════════════════════════════════ */
export default function InfiniteField({
  isLight,
  reduced,
}: {
  isLight: boolean;
  reduced: boolean;
}) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  // On mobile, skip the heavy 3D scene
  if (isMobile) return null;

  return (
    <div className="absolute inset-0 z-[1]" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 5, 12], fov: 60, near: 0.1, far: 100 }}
        frameloop={reduced ? "never" : "always"}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <CameraRig reduced={reduced} />
          <ParticleField isLight={isLight} reduced={reduced} />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}

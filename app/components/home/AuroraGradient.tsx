"use client";

/* ════════════════════════════════════════════════════════════════════
   AURORA GRADIENT — Animated flowing gradient background

   Smooth, slowly morphing color blobs using 2D simplex noise to
   drive radial gradient positions and sizes. Think Apple-style
   aurora wash. Works beautifully on both light and dark themes.

   Pure 2D canvas — no Three.js, ultra lightweight.
   ════════════════════════════════════════════════════════════════════ */

import { useRef, useEffect, useCallback, useState } from "react";

/* ── Minimal 2D simplex noise ── */
class SimplexNoise2D {
  private perm: Uint8Array;
  constructor(seed = 0) {
    this.perm = new Uint8Array(512);
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    // Fisher-Yates with seed
    let s = seed;
    for (let i = 255; i > 0; i--) {
      s = (s * 16807 + 0) % 2147483647;
      const j = s % (i + 1);
      [p[i], p[j]] = [p[j], p[i]];
    }
    for (let i = 0; i < 512; i++) this.perm[i] = p[i & 255];
  }

  private static grad2 = [
    [1, 0], [-1, 0], [0, 1], [0, -1],
    [1, 1], [-1, 1], [1, -1], [-1, -1],
  ];

  noise(x: number, y: number): number {
    const F2 = 0.5 * (Math.sqrt(3) - 1);
    const G2 = (3 - Math.sqrt(3)) / 6;
    const s = (x + y) * F2;
    const i = Math.floor(x + s);
    const j = Math.floor(y + s);
    const t = (i + j) * G2;
    const x0 = x - (i - t);
    const y0 = y - (j - t);
    const [i1, j1] = x0 > y0 ? [1, 0] : [0, 1];
    const x1 = x0 - i1 + G2;
    const y1 = y0 - j1 + G2;
    const x2 = x0 - 1 + 2 * G2;
    const y2 = y0 - 1 + 2 * G2;
    const ii = i & 255;
    const jj = j & 255;

    const dot = (gi: number, px: number, py: number) => {
      const g = SimplexNoise2D.grad2[gi % 8];
      return g[0] * px + g[1] * py;
    };

    let n0 = 0, n1 = 0, n2 = 0;
    let t0 = 0.5 - x0 * x0 - y0 * y0;
    if (t0 > 0) { t0 *= t0; n0 = t0 * t0 * dot(this.perm[ii + this.perm[jj]], x0, y0); }
    let t1 = 0.5 - x1 * x1 - y1 * y1;
    if (t1 > 0) { t1 *= t1; n1 = t1 * t1 * dot(this.perm[ii + i1 + this.perm[jj + j1]], x1, y1); }
    let t2 = 0.5 - x2 * x2 - y2 * y2;
    if (t2 > 0) { t2 *= t2; n2 = t2 * t2 * dot(this.perm[ii + 1 + this.perm[jj + 1]], x2, y2); }

    return 70 * (n0 + n1 + n2); // range ~ [-1, 1]
  }
}

interface Blob {
  baseX: number;
  baseY: number;
  radius: number;
  color: string;
  speedX: number;
  speedY: number;
  phaseX: number;
  phaseY: number;
}

export default function AuroraGradient({ isLight }: { isLight: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);
  const noiseRef = useRef(new SimplexNoise2D(42));
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  const getBlobs = useCallback(
    (w: number, h: number): Blob[] => {
      if (isLight) {
        // Green-teal aurora blobs on the green gradient
        return [
          { baseX: 0.2, baseY: 0.3, radius: Math.max(w, h) * 0.45, color: "rgba(255,255,255,0.10)", speedX: 0.08, speedY: 0.06, phaseX: 0, phaseY: 0 },
          { baseX: 0.7, baseY: 0.5, radius: Math.max(w, h) * 0.5, color: "rgba(255,255,255,0.07)", speedX: 0.06, speedY: 0.09, phaseX: 2, phaseY: 1 },
          { baseX: 0.5, baseY: 0.8, radius: Math.max(w, h) * 0.4, color: "rgba(200,255,220,0.08)", speedX: 0.07, speedY: 0.05, phaseX: 4, phaseY: 3 },
          { baseX: 0.85, baseY: 0.2, radius: Math.max(w, h) * 0.35, color: "rgba(255,255,255,0.06)", speedX: 0.05, speedY: 0.07, phaseX: 1, phaseY: 5 },
        ];
      }
      // Dark theme: blue-teal aurora blobs
      return [
        { baseX: 0.2, baseY: 0.3, radius: Math.max(w, h) * 0.5, color: "rgba(144,209,241,0.06)", speedX: 0.08, speedY: 0.06, phaseX: 0, phaseY: 0 },
        { baseX: 0.75, baseY: 0.5, radius: Math.max(w, h) * 0.55, color: "rgba(100,200,170,0.05)", speedX: 0.06, speedY: 0.09, phaseX: 2, phaseY: 1 },
        { baseX: 0.5, baseY: 0.7, radius: Math.max(w, h) * 0.45, color: "rgba(200,248,169,0.04)", speedX: 0.07, speedY: 0.05, phaseX: 4, phaseY: 3 },
        { baseX: 0.9, baseY: 0.2, radius: Math.max(w, h) * 0.4, color: "rgba(14,127,184,0.06)", speedX: 0.05, speedY: 0.07, phaseX: 1, phaseY: 5 },
      ];
    },
    [isLight],
  );

  useEffect(() => {
    if (isMobile) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let blobs: Blob[] = [];

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      const dpr = Math.min(window.devicePixelRatio, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      blobs = getBlobs(w, h);
    };

    resize();
    window.addEventListener("resize", resize);

    const noise = noiseRef.current;

    const animate = () => {
      const t = performance.now() * 0.001; // seconds

      ctx.clearRect(0, 0, w, h);

      for (const blob of blobs) {
        // Drift position using noise
        const nx = noise.noise(t * blob.speedX + blob.phaseX, blob.phaseY) * 0.3;
        const ny = noise.noise(blob.phaseX, t * blob.speedY + blob.phaseY) * 0.3;
        const cx = (blob.baseX + nx) * w;
        const cy = (blob.baseY + ny) * h;

        // Breathing radius
        const breathe = 1 + noise.noise(t * 0.12 + blob.phaseX * 3, blob.phaseY * 3) * 0.15;
        const r = blob.radius * breathe;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        grad.addColorStop(0, blob.color);
        grad.addColorStop(0.6, blob.color.replace(/[\d.]+\)$/, "0)"));
        grad.addColorStop(1, "transparent");

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [isMobile, isLight, getBlobs]);

  if (isMobile) return null;

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-[0] pointer-events-none"
      aria-hidden="true"
    />
  );
}

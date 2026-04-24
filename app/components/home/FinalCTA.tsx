"use client";

/* ════════════════════════════════════════════════════════════════════
   FINAL CTA — Merged AI Future + CTA closing section

   Full-viewport cinematic closer. AI-forward messaging on top,
   dual CTA buttons below, animated particle mesh background,
   and a pulsing "ready" signal badge. This is the last thing
   visitors see — make it count.
   ════════════════════════════════════════════════════════════════════ */

import { useRef, useEffect, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { useTheme } from "@/app/hooks/useTheme";

/* ── Particle mesh background ── */
function ParticleMesh({ isLight }: { isLight: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef(0);

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
      ctx.clearRect(0, 0, w, h);

      // Nodes
      const nodes: [number, number][] = [];
      const cols = 12;
      const rows = 8;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = (c / (cols - 1)) * w;
          const y = (r / (rows - 1)) * h;
          const ox = Math.sin(t * 0.4 + c * 0.8 + r * 0.5) * 12;
          const oy = Math.cos(t * 0.3 + r * 0.9 + c * 0.4) * 10;
          nodes.push([x + ox, y + oy]);
        }
      }

      const lineRgb = isLight ? "14,127,184" : "144,209,241";
      const dotRgb = isLight ? "14,127,184" : "144,209,241";
      const lineAlpha = isLight ? 0.22 : 0.1;
      const dotBase = isLight ? 0.35 : 0.14;
      const dotPulse = isLight ? 0.20 : 0.12;

      // Lines
      ctx.strokeStyle = `rgba(${lineRgb},${lineAlpha})`;
      ctx.lineWidth = isLight ? 0.9 : 0.7;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[j][0] - nodes[i][0];
          const dy = nodes[j][1] - nodes[i][1];
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < w * 0.18) {
            ctx.beginPath();
            ctx.moveTo(nodes[i][0], nodes[i][1]);
            ctx.lineTo(nodes[j][0], nodes[j][1]);
            ctx.stroke();
          }
        }
      }

      // Dots
      for (const [x, y] of nodes) {
        const pulse = Math.sin(t * 0.8 + x * 0.005 + y * 0.005) * 0.5 + 0.5;
        ctx.beginPath();
        ctx.arc(x, y, 1.6 + pulse * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotRgb},${dotBase + pulse * dotPulse})`;
        ctx.fill();
      }
    },
    [isLight]
  );

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const parent = c.parentElement;
      if (!parent) return;
      const w = parent.offsetWidth;
      const h = parent.offsetHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const start = performance.now();
    const loop = () => {
      const t = (performance.now() - start) / 1000;
      const parent = c.parentElement;
      if (parent) draw(ctx, parent.offsetWidth, parent.offsetHeight, t);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-10%" });
  const theme = useTheme();
  const isLight = theme === "light";

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[85vh] flex items-center justify-center bg-bg overflow-hidden py-[clamp(80px,14vw,180px)]"
    >
      {/* Mesh background */}
      <ParticleMesh isLight={isLight} />

      {/* Radial glows */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(144,209,241,0.04) 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[120%] h-[40%]"
          style={{
            background:
              "radial-gradient(ellipse 50% 80% at 50% 100%, rgba(200,248,169,0.02) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Top gradient line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-[10%] right-[10%] h-px origin-center"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(144,209,241,0.15), transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[820px] px-[var(--spacing-gutter)] text-center">
        {/* AI signal badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 rounded-full border backdrop-blur-sm px-5 py-2.5 mb-10"
          style={{
            borderColor: isLight ? "rgba(10,18,32,0.14)" : "rgba(255,255,255,0.06)",
            background: isLight ? "rgba(255,255,255,0.85)" : "rgba(10,14,20,0.6)",
            boxShadow: isLight ? "0 4px 16px rgba(10,18,32,0.06)" : "none",
          }}
        >
          <span className="relative flex h-2 w-2">
            <span
              className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
              style={{ background: isLight ? "#4A8A3A" : "#C8F8A9" }}
            />
            <span
              className="relative inline-flex rounded-full h-2 w-2"
              style={{ background: isLight ? "#4A8A3A" : "#C8F8A9" }}
            />
          </span>
          <span
            className="text-[11px] font-[var(--font-mono)] font-medium uppercase tracking-[0.25em]"
            style={{ color: isLight ? "rgba(74,138,58,0.95)" : "rgba(200,248,169,0.7)" }}
          >
            AI-ready operations platform
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-black leading-[1.05] tracking-[-0.04em] text-[clamp(30px,5.5vw,72px)] text-primary mb-8"
        >
          The Future of Operations Is{" "}
          <span style={{ color: "var(--accent-1)" }}>Autonomous.</span>
          <br />
          <span className="text-secondary">Are You Ready?</span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(15px,1.2vw,19px)] leading-[1.8] text-secondary max-w-[600px] mx-auto mb-12"
        >
          From execution digitization today to insight-driven, increasingly autonomous operations tomorrow. Gemba Connect grows with your ambition.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/contact"
            className="group relative inline-flex items-center justify-center gap-2.5 font-semibold text-[14px] px-9 py-4 rounded-full overflow-hidden transition-all duration-500"
            style={{
              boxShadow: isLight ? "0 6px 20px rgba(14,127,184,0.18)" : "none",
            }}
          >
            {/* Button bg */}
            <div
              className="absolute inset-0 rounded-full border transition-all duration-500"
              style={{
                background: isLight ? "rgba(14,127,184,0.14)" : "rgba(144,209,241,0.10)",
                borderColor: isLight ? "rgba(14,127,184,0.45)" : "rgba(144,209,241,0.20)",
              }}
            />
            <span
              className="relative z-10"
              style={{ color: isLight ? "#0E7FB8" : "#90D1F1" }}
            >
              Book a Strategy Call
            </span>
            <svg
              className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke={isLight ? "#0E7FB8" : "#90D1F1"}
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>

          <Link
            href="/case-studies"
            className="inline-flex items-center justify-center gap-2 text-[14px] font-medium px-9 py-4 rounded-full border text-secondary hover:text-primary transition-all duration-400"
            style={{
              borderColor: isLight ? "rgba(10,18,32,0.18)" : "rgba(255,255,255,0.08)",
              background: isLight ? "#FFFFFF" : "transparent",
            }}
          >
            Explore Case Studies
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

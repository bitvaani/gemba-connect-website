"use client";

/* ════════════════════════════════════════════════════════════════════
   HERO — DIRECTION A  (v3 — type as centerpiece)

   No more decorative circuit field. The final word `operations.` is
   an SVG text that draws itself via stroke-dashoffset on reveal.
   Typography IS the motion — nothing competes with it.
   ════════════════════════════════════════════════════════════════════ */

import Link from "next/link";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";
import { useTheme } from "@/app/hooks/useTheme";
import RevealText from "@/app/components/motion/RevealText";
import HeroLiveCard from "@/app/components/home/HeroLiveCard";

const InfiniteField = dynamic(() => import("./InfiniteField"), { ssr: false });

export default function HeroA() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const opsRef = useRef<HTMLHeadingElement>(null);
  const line1Ref = useRef<HTMLHeadingElement>(null);
  const line2Ref = useRef<HTMLHeadingElement>(null);
  const rafRef = useRef(0);
  const reduced = usePrefersReducedMotion();
  const theme = useTheme();
  const isLight = theme === "light";

  // Theme-aware palette for the inline hero gradients/scanlines.
  const bg = isLight ? "247,249,252" : "5,8,12";           // page bg
  const bgTop = isLight ? "#E8EEF4" : "#0A1220";           // top stop
  const bgMid = isLight ? "#F0F4F8" : "#06090F";           // mid stop
  const bgBot = isLight ? "#F7F9FC" : "#05080C";           // bottom stop
  const accentRgb = isLight ? "14,127,184" : "144,209,241";   // --accent-1
  const accent2Rgb = isLight ? "92,166,54" : "200,248,169";   // --accent-2

  const drawAmbient = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    ctx.clearRect(0, 0, w, h);
    const gap = 36;
    const cols = Math.ceil(w / gap) + 1;
    const rows = Math.ceil(h / gap) + 1;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * gap;
        const y = r * gap;
        const dx = (c / cols - 0.5) * 2;
        const dy = (r / rows - 0.5) * 2;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const wave = Math.sin(t * 0.8 + dist * 4) * 0.5 + 0.5;
        const pulse = Math.sin(t * 1.2 - dist * 6) * 0.5 + 0.5;
        const alpha = 0.12 + wave * 0.15 + pulse * 0.08;
        const radius = 1.5 + wave * 0.8;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${accentRgb}, ${alpha})`;
        ctx.fill();
      }
    }

    const cx = w * 0.5;
    const cy = h * 0.5;
    const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.5);
    rg.addColorStop(0, `rgba(${accentRgb}, 0.04)`);
    rg.addColorStop(0.5, `rgba(${accentRgb}, 0.015)`);
    rg.addColorStop(1, `rgba(${bg}, 0)`);
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);

    const vg = ctx.createRadialGradient(cx, cy, Math.min(w, h) * 0.3, cx, cy, Math.max(w, h) * 0.8);
    vg.addColorStop(0, `rgba(${bg},0)`);
    vg.addColorStop(1, `rgba(${bg},${isLight ? 0.4 : 0.6})`);
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);
  }, [accentRgb, bg, isLight]);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const g = c.getContext("2d");
    if (!g) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.floor(window.innerWidth * dpr);
      c.height = Math.floor(window.innerHeight * dpr);
      c.style.width = `${window.innerWidth}px`;
      c.style.height = `${window.innerHeight}px`;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const start = performance.now();
    const tick = () => {
      const t = (performance.now() - start) / 1000;
      drawAmbient(g, window.innerWidth, window.innerHeight, t);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [drawAmbient]);

  useGSAP(
    () => {
      if (reduced) return;
      const intro = gsap.timeline({ delay: 0.1 });

      if (eyebrowRef.current) {
        intro.fromTo(eyebrowRef.current, {
          opacity: 0, y: 18, filter: "blur(4px)",
        }, {
          opacity: 1, y: 0, filter: "blur(0px)", duration: 1, ease: "power3.out",
        }, 0);
      }
      if (metaRef.current) {
        intro.fromTo(metaRef.current, {
          opacity: 0, y: 18, filter: "blur(4px)",
        }, {
          opacity: 1, y: 0, filter: "blur(0px)", duration: 1, ease: "power3.out",
        }, 0.15);
      }

      if (line1Ref.current && line2Ref.current && opsRef.current) {
        intro.fromTo(line1Ref.current, {
          opacity: 0, x: -40, filter: "blur(6px)",
        }, {
          opacity: 1, x: 0, filter: "blur(0px)", duration: 1.0, ease: "power3.out",
        }, 0.2);

        intro.fromTo(line2Ref.current, {
          opacity: 0, x: -40, filter: "blur(6px)",
        }, {
          opacity: 1, x: 0, filter: "blur(0px)", duration: 1.0, ease: "power3.out",
        }, 0.45);

        intro.fromTo(opsRef.current, {
          opacity: 0, x: -40, filter: "blur(6px)",
        }, {
          opacity: 1, x: 0, filter: "blur(0px)", duration: 1.2, ease: "power3.out",
        }, 0.7);
      }
    },
    { scope: sectionRef, dependencies: [reduced, isLight] },
  );

  return (
    <section
      ref={sectionRef}
      id="hero-a"
      className="relative h-screen w-full overflow-hidden bg-bg"
    >
      {/* Floor backdrop — same layered gradient as HeroB */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 80% 60% at 70% 35%, rgba(${accentRgb},${isLight ? 0.10 : 0.18}) 0%, rgba(${bg},0) 60%),
            radial-gradient(ellipse 60% 80% at 20% 80%, rgba(${accent2Rgb},${isLight ? 0.06 : 0.08}) 0%, rgba(${bg},0) 65%),
            linear-gradient(180deg, ${bgTop} 0%, ${bgMid} 45%, ${bgBot} 100%)
          `,
        }}
      />

      {/* 3D Infinite Field — GPU particle system */}
      <InfiniteField isLight={isLight} reduced={reduced} />

      {/* Ambient canvas fallback for mobile */}
      <canvas ref={canvasRef} className="absolute inset-0 z-[1] md:hidden" aria-hidden="true" />

      {/* Scrim — HeroB-style legibility layer */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        aria-hidden="true"
        style={{
          background: `
            linear-gradient(90deg, rgba(${bg},${isLight ? 0.75 : 0.92}) 0%, rgba(${bg},${isLight ? 0.50 : 0.65}) 40%, rgba(${bg},${isLight ? 0.20 : 0.25}) 70%, rgba(${bg},${isLight ? 0.50 : 0.6}) 100%),
            linear-gradient(180deg, rgba(${bg},${isLight ? 0.45 : 0.55}) 0%, rgba(${bg},0.10) 30%, rgba(${bg},${isLight ? 0.30 : 0.35}) 70%, rgba(${bg},${isLight ? 0.70 : 0.85}) 100%)
          `,
        }}
      />

      {/* Blueprint scanlines — same texture as HeroB */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] opacity-[0.07]"
        aria-hidden="true"
        style={{
          backgroundImage:
            `linear-gradient(180deg, rgba(${accentRgb},0.5) 1px, transparent 1px)`,
          backgroundSize: "100% 6px",
        }}
      />


      <div
        className="pointer-events-none absolute inset-0 z-[3] opacity-[0.04] mix-blend-overlay"
        aria-hidden="true"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='320' height='320'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/></svg>\")",
        }}
      />

      <div
        className="relative z-10 flex h-full flex-col px-[var(--spacing-gutter)] pb-10 pt-28"
      >
        {/* Floating 3D glass anchor — top-right, lg+ only */}
        <FloatingAnchor isLight={isLight} accentRgb={accentRgb} reduced={reduced} />

        <div className="flex items-start justify-between">
          <div ref={eyebrowRef} className="flex items-center gap-3">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ background: "#C8F8A9", boxShadow: "0 0 12px rgba(200,248,169,0.75)" }}
            />
            <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.34em] text-muted">
              Gemba Connect by Gemba Concepts
            </span>
          </div>

          <div
            ref={metaRef}
            className="hidden items-center gap-5 font-[var(--font-mono)] text-[9px] uppercase tracking-[0.26em] text-muted lg:flex"
          >
            <span>Industrial AI Platform</span>
          </div>
        </div>

        <div className="my-auto flex flex-col">
          <h1
            ref={line1Ref}
            className="block font-black leading-[0.86] tracking-[-0.055em] [font-size:clamp(64px,13vw,240px)]"
            aria-label="Where AI"
            style={{ color: isLight ? "#0d0d0d" : "#F5F7FA" }}
          >
            Where AI
          </h1>
          <h1
            ref={line2Ref}
            className="-mt-[0.08em] block font-black leading-[0.86] tracking-[-0.055em] [font-size:clamp(64px,13vw,240px)]"
            aria-label="powers"
            style={{ color: isLight ? "#0d0d0d" : "#F5F7FA" }}
          >
            powers
          </h1>

          {/* operations. — right-aligned, permanent accent blue */}
          <div className="flex justify-end -mt-[0.08em]">
            <h1
              ref={opsRef}
              className="font-black leading-[0.86] tracking-[-0.055em] [font-size:clamp(64px,13vw,240px)]"
              aria-label="operations."
              style={{ color: isLight ? "#0E7FB8" : "#90D1F1" }}
            >
              operations.
            </h1>
          </div>
        </div>

        <div className="mt-auto grid grid-cols-12 items-end gap-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6, ease: "easeOut" }}
            className="col-span-12 max-w-md text-[clamp(13px,1.1vw,15px)] leading-[1.65] text-secondary md:col-span-7"
          >
            Companies lose 20–30% of revenue every year to manual workflows and
            disconnected processes. We unify people, processes and technology, so
            you outperform every operation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.0, ease: "easeOut" }}
            className="col-span-12 flex flex-col gap-3 sm:flex-row md:col-span-5 md:justify-end"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-[13px] font-semibold tracking-[0.015em] transition-all duration-300"
              style={{ background: "var(--text-primary)", color: "var(--bg)" }}
            >
              Talk to an operations expert
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="#platform"
              className="inline-flex items-center justify-center gap-3 rounded-full border px-7 py-4 text-[13px] font-medium tracking-[0.015em] text-secondary hover:text-primary transition-all duration-300"
              style={{ borderColor: "var(--border)" }}
            >
              Explore the platform
            </Link>
          </motion.div>

          {/* Locations */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 2.4, ease: "easeOut" }}
            className="col-span-12 flex items-center gap-2.5 text-[11px] uppercase tracking-[0.12em] text-muted"
          >
            <svg className="w-3.5 h-3.5 text-muted opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            <span>India</span>
            <span className="opacity-30">|</span>
            <span>UAE</span>
            <span className="opacity-30">|</span>
            <span>Africa</span>
          </motion.div>
        </div>

        <div className="mt-10" />
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────────────────────
// Floating 3D glass anchor — a single small card in the top-right that
// tilts on cursor, gently floats, and shows a live pulse. Not a split
// hero, not a stack — one focal prop to give the type something to sit
// in front of.
// ──────────────────────────────────────────────────────────────────────
function FloatingAnchor({
  isLight,
  accentRgb,
  reduced,
}: {
  isLight: boolean;
  accentRgb: string;
  reduced: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Gentle float + intro
  useGSAP(
    () => {
      if (!cardRef.current) return;
      gsap.from(wrapRef.current, {
        opacity: 0,
        y: 20,
        duration: 1.1,
        delay: 1.4,
        ease: "power3.out",
      });
      if (reduced) return;
      gsap.to(cardRef.current, {
        y: "+=6",
        duration: 4.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: wrapRef, dependencies: [reduced] },
  );

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none absolute right-[12%] top-[20%] z-20 hidden w-[280px] lg:block"
      aria-hidden="true"
    >
      <div
        ref={cardRef}
        className="relative rounded-2xl p-5 border"
        style={{
          background: isLight
            ? "linear-gradient(145deg, #FFFFFF 0%, #F4F7FC 100%)"
            : "linear-gradient(145deg, #141B28 0%, #0B111B 100%)",
          borderColor: `rgba(${accentRgb}, ${isLight ? 0.28 : 0.22})`,
          boxShadow: isLight
            ? `0 30px 60px -20px rgba(${accentRgb}, 0.35), 0 1px 0 rgba(255,255,255,0.9) inset`
            : `0 40px 80px -24px rgba(0,0,0,0.9), 0 1px 0 rgba(255,255,255,0.06) inset, 0 0 0 1px rgba(${accentRgb}, 0.1) inset`,
          willChange: "transform",
        }}
      >
        <HeroLiveCard isLight={isLight} accentRgb={accentRgb} reduced={reduced} />
      </div>
    </div>
  );
}

"use client";

/* ════════════════════════════════════════════════════════════════════
   HERO — DIRECTION A  (v3 — type as centerpiece)

   No more decorative circuit field. The final word `operations.` is
   an SVG text that draws itself via stroke-dashoffset on reveal.
   Typography IS the motion — nothing competes with it.
   ════════════════════════════════════════════════════════════════════ */

import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";
import { useTheme } from "@/app/hooks/useTheme";
import RevealText from "@/app/components/motion/RevealText";
import HeroLiveCard from "@/app/components/home/HeroLiveCard";

export default function HeroA() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);
  const takeoverRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const footMetaRef = useRef<HTMLDivElement>(null);
  const outlineTextRef = useRef<SVGTextElement>(null);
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

        // Distance from center for radial pulse
        const dx = (c / cols - 0.5) * 2;
        const dy = (r / rows - 0.5) * 2;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Pulsating wave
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

    // Radial glow at center
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.5);
    rg.addColorStop(0, `rgba(${accentRgb}, 0.04)`);
    rg.addColorStop(0.5, `rgba(${accentRgb}, 0.015)`);
    rg.addColorStop(1, `rgba(${bg}, 0)`);
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);

    // Edge vignette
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
      const intro = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      if (eyebrowRef.current) {
        intro.from(eyebrowRef.current, {
          opacity: 0, y: 18, filter: "blur(4px)", duration: 1, ease: "power3.out",
        }, 0);
      }
      if (metaRef.current) {
        intro.from(metaRef.current, {
          opacity: 0, y: 18, filter: "blur(4px)", duration: 1, ease: "power3.out",
        }, 0.15);
      }

      if (outlineTextRef.current) {
        const textEl = outlineTextRef.current;
        const dash = 4500;
        gsap.set(textEl, { strokeDasharray: dash, strokeDashoffset: dash, opacity: 1 });
        intro.to(textEl, { strokeDashoffset: 0, duration: 3.6, ease: "power2.inOut" }, 0.9);
      }

      if (paraRef.current) {
        intro.from(paraRef.current, {
          opacity: 0, y: 28, filter: "blur(3px)", duration: 1.1, ease: "power3.out",
        }, 1.8);
      }
      if (ctaRef.current) {
        intro.from(ctaRef.current, {
          opacity: 0, y: 24, scale: 0.96, filter: "blur(2px)", duration: 1, ease: "power3.out",
        }, 2.2);
      }
      if (footMetaRef.current) {
        intro.from(footMetaRef.current, {
          opacity: 0, duration: 1.2, ease: "power2.out",
        }, 2.5);
      }

      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=100%",
          scrub: 1.3,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
        .to(overlayRef.current, { yPercent: -14, ease: "none", duration: 1 }, 0)
        .to(canvasRef.current, { scale: 1.04, ease: "none", duration: 1 }, 0);

      if (typeof document !== "undefined" && "fonts" in document) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      }
    },
    { scope: sectionRef, dependencies: [reduced] },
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

      {/* Ambient canvas — kept for slow parallax + vignette lift */}
      <canvas ref={canvasRef} className="absolute inset-0 z-[1]" aria-hidden="true" />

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
        ref={overlayRef}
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
          <RevealText
            as="h1"
            splitBy="chars"
            stagger={0.035}
            duration={1.6}
            delay={0.3}
            from={{ opacity: 0, y: 50, filter: "blur(10px)" }}
            className="hero-gradient-text block font-black leading-[0.86] tracking-[-0.055em] [font-size:clamp(64px,13vw,240px)]"
          >
            Where AI
          </RevealText>
          <RevealText
            as="h1"
            splitBy="chars"
            stagger={0.035}
            duration={1.6}
            delay={0.6}
            from={{ opacity: 0, y: 50, filter: "blur(10px)" }}
            className="hero-gradient-text -mt-[0.08em] block font-black leading-[0.86] tracking-[-0.055em] [font-size:clamp(64px,13vw,240px)]"
          >
            powers
          </RevealText>

          {/* operations. — SVG stroke draws itself */}
          <div className="-mt-[0.04em] flex justify-end">
            <svg
              viewBox="0 0 1800 260"
              preserveAspectRatio="xMaxYMid meet"
              aria-label="operations."
              className="block w-[92%] sm:w-[88%]"
              style={{ height: "clamp(94px,18vw,300px)" }}
            >
              <text
                ref={outlineTextRef}
                x="1780"
                y="215"
                textAnchor="end"
                fontFamily="var(--font-display, 'Inter Tight'), Inter, sans-serif"
                fontWeight={900}
                fontSize={310}
                letterSpacing={-14}
                fill={isLight ? "rgba(14,127,184,0.06)" : "none"}
                stroke="var(--accent-1)"
                strokeWidth={isLight ? 2.4 : 1.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                paintOrder="stroke"
                style={{ opacity: 0 }}
              >
                operations.
              </text>
            </svg>
          </div>
        </div>

        <div className="mt-auto grid grid-cols-12 items-end gap-6">
          <p
            ref={paraRef}
            className="col-span-12 max-w-md text-[clamp(13px,1.1vw,15px)] leading-[1.65] text-secondary md:col-span-7"
          >
            Companies lose 20–30% of revenue every year to manual workflows and
            disconnected processes. We unify people, processes and technology, so
            you outperform every operation.
          </p>

          <div ref={ctaRef} className="col-span-12 flex flex-col gap-3 sm:flex-row md:col-span-5 md:justify-end">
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
          </div>
        </div>

        <div ref={footMetaRef} className="mt-10" />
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

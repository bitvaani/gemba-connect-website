"use client";

/* ════════════════════════════════════════════════════════════════════
   HERO — ORBITAL PRODUCTS

   A first-screen hero that presents the seven Gemba Connect products
   as an orbital system around a powered core.

   Behavior:
     · Big-bang intro: all 7 products burst out from center to their
       orbit positions on first load (staggered, GSAP elastic).
     · A pulse travels from core → each product on a 2s cycle. When
       the pulse lands, that product scales briefly and flashes.
     · Hover on a product: scales up, full product name appears.
     · Background: radial black gradient + ambient random pulsating
       scanlines.
   ════════════════════════════════════════════════════════════════════ */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { Warehouse, Users, Truck, ShieldCheck, Wrench, Tag, Navigation } from "lucide-react";
import { gsap } from "@/app/lib/gsap";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";
import { useTheme } from "@/app/hooks/useTheme";

/* ── Product catalog ─────────────────────────────────── */
type Product = {
  id: string;
  short: string;
  full: string;
  color: string;
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number; color?: string }>;
};

const PRODUCTS: Product[] = [
  { id: "wms", short: "WMS", full: "Warehouse Management System",    color: "#B8D9F0", Icon: Warehouse   },
  { id: "crm", short: "CRM", full: "Client Relationship Management", color: "#90D1F1", Icon: Users       },
  { id: "3pl", short: "3PL", full: "Third-Party Logistics",          color: "#B8D9F0", Icon: Truck       },
  { id: "qcs", short: "QCS", full: "Quality Control System",         color: "#C8F8A9", Icon: ShieldCheck },
  { id: "mts", short: "MTS", full: "Maintenance Tracking System",    color: "#90D1F1", Icon: Wrench      },
  { id: "pts", short: "PTS", full: "Price Tracking System",          color: "#C8F8A9", Icon: Tag         },
  { id: "fts", short: "FTS", full: "Fleet Tracking System",          color: "#B8D9F0", Icon: Navigation  },
];

const PULSE_INTERVAL = 2;   // seconds between pulse cycles
const PUCK_SIZE     = 64;  // px — icon puck diameter
const LINE_CORE_GAP = 56;  // px — lines start this far out from core (keeps logo clean)
const LINE_PUCK_GAP = PUCK_SIZE / 2 + 28; // px — lines end well clear of puck + label below

/** Map pale pastel accents to saturated siblings for light-mode legibility. */
const toLightAccent = (c: string): string =>
  c === "#C8F8A9" ? "#4A8A3A"
  : c === "#90D1F1" ? "#0E7FB8"
  : c === "#B8D9F0" ? "#1E6FA8"
  : c;

export default function HeroOrbital() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const orbitRingRef = useRef<SVGGElement>(null);
  const radarRef = useRef<SVGGElement>(null);
  const productRefs = useRef<Array<HTMLDivElement | null>>([]);
  const iconWrapRefs = useRef<Array<HTMLDivElement | null>>([]);
  const pulseRefs = useRef<Array<SVGCircleElement | null>>([]);
  const lineRefs = useRef<Array<SVGLineElement | null>>([]);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const orbitTheme = useTheme();
  const orbitIsLight = orbitTheme === "light";

  const [hovered, setHovered] = useState<number | null>(null);
  const [stageSize, setStageSize] = useState({ r: 260 });

  // Responsive orbit radius — rounded to integer px so geometry is exact
  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const base = Math.min(w, h);
      const r = Math.round(Math.max(200, Math.min(320, base * 0.30)));
      setStageSize({ r });
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  // Auto-advance to HeroA (#hero-a) after 10s — unless the user scrolls first.
  useEffect(() => {
    if (reduced) return;
    let cancelled = false;
    const cancel = () => {
      cancelled = true;
    };
    window.addEventListener("wheel", cancel, { passive: true, once: true });
    window.addEventListener("touchmove", cancel, { passive: true, once: true });
    window.addEventListener("keydown", cancel, { once: true });

    const timer = window.setTimeout(() => {
      if (cancelled) return;
      const target = document.getElementById("hero-a");
      if (!target) return;
      const lenis = (window as unknown as { __lenis?: { scrollTo: (t: string | HTMLElement, o?: { duration?: number; easing?: (t: number) => number }) => void } }).__lenis;
      if (lenis?.scrollTo) {
        lenis.scrollTo(target, { duration: 1.8 });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 10000);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchmove", cancel);
      window.removeEventListener("keydown", cancel);
    };
  }, [reduced]);

  // Each position rounded to integer px so SVG line endpoints and puck centers
  // land on the SAME pixel as the orbit ring.
  const positions = PRODUCTS.map((_, i) => {
    const a = (i / PRODUCTS.length) * Math.PI * 2 - Math.PI / 2;
    return {
      x: Math.round(Math.cos(a) * stageSize.r),
      y: Math.round(Math.sin(a) * stageSize.r),
      a,
    };
  });

  /* ── Big bang intro + pulse loop ─────────────────────── */
  useGSAP(
    () => {
      // Big bang: all products start at center (scale 0), burst out
      PRODUCTS.forEach((_, i) => {
        const el = productRefs.current[i];
        if (!el) return;
        gsap.set(el, { x: 0, y: 0, scale: 0, opacity: 0 });
      });

      const intro = gsap.timeline({ delay: 0.4 });

      if (eyebrowRef.current) intro.from(eyebrowRef.current, { opacity: 0, y: 12, duration: 0.8, ease: "brand" }, 0);

      // Core ignites first
      if (coreRef.current) {
        gsap.set(coreRef.current, { scale: 0.2, opacity: 0 });
        intro.to(coreRef.current, { scale: 1, opacity: 1, duration: 0.9, ease: "power3.out" }, 0.1);
      }

      // 7 products burst out simultaneously with slight stagger, elastic landing
      intro.to(
        productRefs.current.filter(Boolean),
        {
          x: (i) => positions[i].x,
          y: (i) => positions[i].y,
          scale: 1,
          opacity: 1,
          duration: 1.4,
          ease: "back.out(1.6)",
          stagger: {
            each: 0.04,
            from: "random",
          },
        },
        0.6,
      );

      // Orbit ring fades in
      if (orbitRingRef.current) {
        gsap.set(orbitRingRef.current, { opacity: 0 });
        intro.to(orbitRingRef.current, { opacity: 1, duration: 0.8 }, 1.4);
      }

      // Lines fade in
      intro.to(
        lineRefs.current.filter(Boolean),
        { opacity: 1, duration: 0.6, stagger: 0.04 },
        1.4,
      );

      // Slow ambient rotation on the orbit ring + ticks
      if (orbitRingRef.current && !reduced) {
        gsap.set(orbitRingRef.current, { svgOrigin: "0 0" });
        gsap.to(orbitRingRef.current, {
          rotation: 360,
          duration: 120,
          repeat: -1,
          ease: "none",
        });
      }

      // Radar sweep — rotates around the TRUE SVG origin (0,0) using SVG-aware
      // `rotation` + `svgOrigin`, not CSS `rotate` which would use bbox center.
      if (radarRef.current && !reduced) {
        gsap.set(radarRef.current, { svgOrigin: "0 0" });
        gsap.to(radarRef.current, {
          rotation: 360,
          duration: 12,
          repeat: -1,
          ease: "none",
        });
      }

      // Pulse loop — every PULSE_INTERVAL seconds, pulses travel from
      // core-edge to puck-edge along each line; on arrival, the icon bumps.
      if (!reduced) {
        const loop = gsap.timeline({ repeat: -1, delay: 2.6 });
        PRODUCTS.forEach((_, i) => {
          const pulse = pulseRefs.current[i];
          const iconWrap = iconWrapRefs.current[i];
          if (!pulse || !iconWrap) return;

          const { x, y } = positions[i];
          const len = Math.hypot(x, y) || 1;
          const sx = Math.round((x / len) * LINE_CORE_GAP);
          const sy = Math.round((y / len) * LINE_CORE_GAP);
          const ex = Math.round(x - (x / len) * LINE_PUCK_GAP);
          const ey = Math.round(y - (y / len) * LINE_PUCK_GAP);

          const pTl = gsap.timeline();
          pTl.set(pulse, { attr: { cx: sx, cy: sy }, opacity: 1 });
          pTl.to(pulse, {
            attr: { cx: ex, cy: ey },
            duration: 0.9,
            ease: "power2.inOut",
          });
          pTl.to(pulse, { opacity: 0, duration: 0.2 }, 0.85);

          pTl.to(
            iconWrap,
            {
              scale: 1.18,
              duration: 0.2,
              ease: "power2.out",
              yoyo: true,
              repeat: 1,
            },
            0.85,
          );

          loop.add(pTl, i * 0.05);
        });
        loop.to({}, { duration: PULSE_INTERVAL - 1.0 });
      }
    },
    { scope: sectionRef, dependencies: [reduced, stageSize.r] },
  );

  /* ── Hover interaction ────────────────────────────────── */
  const handleEnter = (i: number) => {
    setHovered(i);
    const wrap = iconWrapRefs.current[i];
    if (wrap) gsap.to(wrap, { scale: 1.35, duration: 0.35, ease: "power3.out", overwrite: "auto" });
  };
  const handleLeave = (i: number) => {
    setHovered(null);
    const wrap = iconWrapRefs.current[i];
    if (wrap) gsap.to(wrap, { scale: 1, duration: 0.35, ease: "power3.out", overwrite: "auto" });
  };

  return (
    <section
      ref={sectionRef}
      id="hero-orbital"
      className="relative h-screen w-full overflow-hidden bg-bg"
    >
      {/* Base radial gradient */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: orbitIsLight
            ? "radial-gradient(ellipse at 50% 45%, #FFFFFF 0%, #F3F6FA 50%, #E9EEF5 100%)"
            : "radial-gradient(ellipse at 50% 45%, #0C1424 0%, #07090F 50%, #05080C 100%)",
        }}
        aria-hidden="true"
      />

      {/* Nebula clouds — soft color volumes */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
        style={{
          background: (orbitIsLight
            ? [
                "radial-gradient(600px 400px at 15% 20%, rgba(14,127,184,0.08), transparent 60%)",
                "radial-gradient(500px 360px at 85% 80%, rgba(92,166,54,0.06), transparent 60%)",
                "radial-gradient(700px 500px at 75% 15%, rgba(14,127,184,0.05), transparent 60%)",
              ]
            : [
                "radial-gradient(600px 400px at 15% 20%, rgba(144,209,241,0.07), transparent 60%)",
                "radial-gradient(500px 360px at 85% 80%, rgba(200,248,169,0.05), transparent 60%)",
                "radial-gradient(700px 500px at 75% 15%, rgba(184,217,240,0.04), transparent 60%)",
              ]
          ).join(", "),
        }}
      />

      {/* Galaxy starfield — sparse */}
      <Starfield />

      {/* Background concentric rings — depth layers */}
      <BackgroundRings stageR={stageSize.r} />

      {/* Ambient pulsating scanlines — random */}
      <AmbientLines />

      {/* Floating metric chips in empty quadrants */}
      <DataChips />

      {/* Grain */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] opacity-[0.05] mix-blend-overlay"
        aria-hidden="true"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='320' height='320'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/></svg>\")",
        }}
      />

      {/* Vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        aria-hidden="true"
        style={{
          background: orbitIsLight
            ? "radial-gradient(ellipse at center, transparent 55%, rgba(233,238,245,0.85) 100%)"
            : "radial-gradient(ellipse at center, transparent 55%, rgba(5,8,12,0.6) 100%)",
        }}
      />

      {/* Top-left eyebrow */}
      <div className="absolute left-[var(--spacing-gutter)] top-28 z-10">
        <div ref={eyebrowRef} className="flex items-center gap-3">
          <span
            className="inline-block h-1.5 w-1.5 animate-pulse rounded-full"
            style={{ background: "#C8F8A9", boxShadow: "0 0 12px rgba(200,248,169,0.75)" }}
          />
          <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.34em] text-[rgba(245,247,250,0.55)]">
            Gemba Connect &nbsp;/&nbsp; Product Constellation
          </span>
        </div>
      </div>

      {/* Orbital stage — dead center */}
      <div
        ref={stageRef}
        className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
        style={{ width: (stageSize.r + 120) * 2, height: (stageSize.r + 120) * 2 }}
      >
        {/* SVG overlay for lines, ring, pulses */}
        <svg
          className="absolute inset-0 h-full w-full overflow-visible"
          viewBox={`${-(stageSize.r + 120)} ${-(stageSize.r + 120)} ${(stageSize.r + 120) * 2} ${(stageSize.r + 120) * 2}`}
          fill="none"
        >
          <defs>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              {orbitIsLight ? (
                <>
                  <stop offset="0%" stopColor="rgba(14,127,184,0.12)" />
                  <stop offset="45%" stopColor="rgba(14,127,184,0.05)" />
                  <stop offset="100%" stopColor="rgba(14,127,184,0)" />
                </>
              ) : (
                <>
                  <stop offset="0%" stopColor="rgba(235,245,255,0.45)" />
                  <stop offset="45%" stopColor="rgba(200,220,245,0.15)" />
                  <stop offset="100%" stopColor="rgba(144,209,241,0)" />
                </>
              )}
            </radialGradient>
            {PRODUCTS.map((p, i) => {
              const { x, y } = positions[i];
              const len = Math.hypot(x, y) || 1;
              const sx = Math.round((x / len) * LINE_CORE_GAP);
              const sy = Math.round((y / len) * LINE_CORE_GAP);
              const ex = Math.round(x - (x / len) * LINE_PUCK_GAP);
              const ey = Math.round(y - (y / len) * LINE_PUCK_GAP);
              const gColor = orbitIsLight ? toLightAccent(p.color) : p.color;
              return (
                <linearGradient
                  key={p.id}
                  id={`grad-${p.id}`}
                  gradientUnits="userSpaceOnUse"
                  x1={sx}
                  y1={sy}
                  x2={ex}
                  y2={ey}
                >
                  <stop offset="0%" stopColor={gColor} stopOpacity={orbitIsLight ? "0.10" : "0.05"} />
                  <stop offset="35%" stopColor={gColor} stopOpacity={orbitIsLight ? "0.50" : "0.35"} />
                  <stop offset="100%" stopColor={gColor} stopOpacity={orbitIsLight ? "0.90" : "0.75"} />
                </linearGradient>
              );
            })}
          </defs>

          {/* Orbit ring — rotates slowly for ambient life */}
          <g ref={orbitRingRef}>
            {/* Outer soft ring */}
            <circle
              cx={0}
              cy={0}
              r={stageSize.r + 14}
              stroke={orbitIsLight ? "rgba(10,18,32,0.08)" : "rgba(144,209,241,0.05)"}
              strokeWidth="1"
            />
            {/* Main dashed orbit */}
            <circle
              cx={0}
              cy={0}
              r={stageSize.r}
              stroke={orbitIsLight ? "rgba(10,18,32,0.28)" : "rgba(200,222,245,0.22)"}
              strokeWidth="1"
              strokeDasharray="2 8"
            />
            {/* Tick marks at each product angle */}
            {PRODUCTS.map((p, i) => {
              const { a } = positions[i];
              const tickInner = stageSize.r - 6;
              const tickOuter = stageSize.r + 6;
              return (
                <line
                  key={`tick-${p.id}`}
                  x1={Math.round(Math.cos(a) * tickInner)}
                  y1={Math.round(Math.sin(a) * tickInner)}
                  x2={Math.round(Math.cos(a) * tickOuter)}
                  y2={Math.round(Math.sin(a) * tickOuter)}
                  stroke={orbitIsLight ? "rgba(10,18,32,0.40)" : "rgba(200,222,245,0.35)"}
                  strokeWidth="1"
                />
              );
            })}
          </g>

          {/* Sweeping radar beam — rotates around (0,0) so it passes every product evenly */}
          <g ref={radarRef}>
            <defs>
              <radialGradient id="radarFade" cx="0" cy="0" r={stageSize.r + 40} gradientUnits="userSpaceOnUse">
                {orbitIsLight ? (
                  <>
                    <stop offset="0%"  stopColor="rgba(14,127,184,0)" />
                    <stop offset="30%" stopColor="rgba(14,127,184,0.06)" />
                    <stop offset="75%" stopColor="rgba(14,127,184,0.16)" />
                    <stop offset="100%" stopColor="rgba(74,138,58,0.26)" />
                  </>
                ) : (
                  <>
                    <stop offset="0%"  stopColor="rgba(200,222,245,0)" />
                    <stop offset="30%" stopColor="rgba(144,209,241,0.06)" />
                    <stop offset="75%" stopColor="rgba(144,209,241,0.18)" />
                    <stop offset="100%" stopColor="rgba(200,248,169,0.28)" />
                  </>
                )}
              </radialGradient>
            </defs>
            {(() => {
              const R = stageSize.r + 40;
              const wedgeRad = Math.PI / 3; // 60° wedge
              const x2 = Math.round(R * Math.cos(wedgeRad));
              const y2 = Math.round(R * Math.sin(wedgeRad));
              return (
                <>
                  <path
                    d={`M 0 0 L ${R} 0 A ${R} ${R} 0 0 1 ${x2} ${y2} Z`}
                    fill="url(#radarFade)"
                    opacity={0.9}
                  />
                  {/* Leading edge — the bright sweep line */}
                  <line
                    x1={0}
                    y1={0}
                    x2={R}
                    y2={0}
                    stroke={orbitIsLight ? "rgba(14,127,184,0.55)" : "rgba(200,222,245,0.55)"}
                    strokeWidth={1.25}
                    strokeLinecap="round"
                  />
                </>
              );
            })()}
          </g>

          {/* Connection lines — start OUTSIDE the core glow, end just shy of puck */}
          {PRODUCTS.map((p, i) => {
            const { x, y } = positions[i];
            const len = Math.hypot(x, y) || 1;
            const sx = Math.round((x / len) * LINE_CORE_GAP);
            const sy = Math.round((y / len) * LINE_CORE_GAP);
            const ex = Math.round(x - (x / len) * LINE_PUCK_GAP);
            const ey = Math.round(y - (y / len) * LINE_PUCK_GAP);
            return (
              <line
                key={`line-${p.id}`}
                ref={(el) => {
                  lineRefs.current[i] = el;
                }}
                x1={sx}
                y1={sy}
                x2={ex}
                y2={ey}
                stroke={`url(#grad-${p.id})`}
                strokeWidth="1.25"
                strokeLinecap="round"
                opacity={0}
              />
            );
          })}

          {/* Pulses — travel from core-edge to puck-edge along the line */}
          {PRODUCTS.map((p, i) => {
            const { x, y } = positions[i];
            const len = Math.hypot(x, y) || 1;
            const sx = Math.round((x / len) * LINE_CORE_GAP);
            const sy = Math.round((y / len) * LINE_CORE_GAP);
            return (
              <circle
                key={`pulse-${p.id}`}
                ref={(el) => {
                  pulseRefs.current[i] = el;
                }}
                cx={sx}
                cy={sy}
                r={3}
                fill={p.color}
                opacity={0}
                style={{ filter: `drop-shadow(0 0 6px ${p.color})` }}
              />
            );
          })}

          {/* Core glow */}
          <circle cx={0} cy={0} r={110} fill="url(#coreGlow)" />
        </svg>

        {/* Core — HTML for crisper logo */}
        <div
          ref={coreRef}
          className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center"
        >
          {/* Distant-torch glow — wide, soft, cool-white falloff */}
          <div className="relative flex h-40 w-40 items-center justify-center">
            {/* Outer atmospheric haze */}
            <span
              className="absolute inset-[-40%] rounded-full"
              style={{
                background: orbitIsLight
                  ? "radial-gradient(circle, rgba(14,127,184,0.10) 0%, rgba(14,127,184,0.05) 28%, rgba(14,127,184,0.02) 55%, rgba(0,0,0,0) 75%)"
                  : "radial-gradient(circle, rgba(220,235,255,0.18) 0%, rgba(200,220,255,0.08) 28%, rgba(144,209,241,0.03) 55%, rgba(0,0,0,0) 75%)",
                filter: "blur(6px)",
              }}
            />
            {/* Mid cool-white halo */}
            <span
              className="absolute inset-[-10%] animate-pulse rounded-full"
              style={{
                background: orbitIsLight
                  ? "radial-gradient(circle, rgba(14,127,184,0.14) 0%, rgba(14,127,184,0.06) 35%, rgba(74,138,58,0.03) 65%, rgba(0,0,0,0) 85%)"
                  : "radial-gradient(circle, rgba(235,245,255,0.38) 0%, rgba(210,228,245,0.18) 35%, rgba(144,209,241,0.05) 65%, rgba(0,0,0,0) 85%)",
                animationDuration: "4s",
              }}
            />
            {/* Inner hotspot — the torch filament */}
            <span
              className="absolute inset-[20%] rounded-full"
              style={{
                background: orbitIsLight
                  ? "radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(247,250,253,0.65) 45%, rgba(14,127,184,0.04) 80%, rgba(0,0,0,0) 100%)"
                  : "radial-gradient(circle, rgba(255,255,255,0.55) 0%, rgba(232,243,255,0.28) 40%, rgba(180,210,240,0.08) 70%, rgba(0,0,0,0) 100%)",
                filter: "blur(1px)",
              }}
            />
            {/* Gemba logo */}
            <Image
              src={orbitIsLight ? "/logo.svg" : "/logo-white.svg"}
              alt="Gemba Connect"
              width={112}
              height={112}
              priority
              className="relative z-10 h-24 w-24 object-contain"
              style={{
                filter: orbitIsLight
                  ? "drop-shadow(0 0 12px rgba(14,127,184,0.30)) drop-shadow(0 0 28px rgba(14,127,184,0.15))"
                  : "drop-shadow(0 0 12px rgba(220,235,255,0.7)) drop-shadow(0 0 28px rgba(200,222,245,0.35))",
              }}
            />
          </div>
          <span
            className="mt-2 font-[var(--font-mono)] text-[9px] font-semibold uppercase tracking-[0.34em]"
            style={{ color: orbitIsLight ? "rgba(10,18,32,0.62)" : "rgba(210,228,245,0.65)" }}
          >
            AI Core
          </span>
        </div>

        {/* Products — each wrapper is exactly PUCK_SIZE² with its center pinned
            to (left-1/2, top-1/2). GSAP x/y then moves the center to positions[i]. */}
        {PRODUCTS.map((p, i) => {
          const Icon = p.Icon;
          const active = hovered === i;
          // In light mode, pale pastel accents disappear on white — map to saturated siblings.
          const pColor = orbitIsLight ? toLightAccent(p.color) : p.color;
          return (
            <div
              key={p.id}
              ref={(el) => {
                productRefs.current[i] = el;
              }}
              className="absolute left-1/2 top-1/2 cursor-pointer"
              style={{
                width: PUCK_SIZE,
                height: PUCK_SIZE,
                marginLeft: -PUCK_SIZE / 2,
                marginTop: -PUCK_SIZE / 2,
                willChange: "transform",
              }}
              onMouseEnter={() => handleEnter(i)}
              onMouseLeave={() => handleLeave(i)}
            >
              {/* Icon puck — unified neutral shell, accent is in the icon + glow */}
              <div
                ref={(el) => {
                  iconWrapRefs.current[i] = el;
                }}
                className="relative flex h-full w-full items-center justify-center rounded-full border transition-all duration-300"
                style={{
                  borderColor: active
                    ? `${pColor}A0`
                    : orbitIsLight
                      ? "rgba(10,18,32,0.28)"
                      : "rgba(200,222,245,0.18)",
                  background: active
                    ? orbitIsLight
                      ? `radial-gradient(circle, ${pColor}33 0%, rgba(255,255,255,0.88) 70%)`
                      : `radial-gradient(circle, ${p.color}22 0%, rgba(10,14,22,0.6) 70%)`
                    : orbitIsLight
                      ? "radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(228,235,244,0.95) 100%)"
                      : "radial-gradient(circle, rgba(20,28,42,0.75) 0%, rgba(8,12,20,0.85) 100%)",
                  backdropFilter: "blur(6px)",
                  WebkitBackdropFilter: "blur(6px)",
                  boxShadow: active
                    ? orbitIsLight
                      ? `0 0 32px ${pColor}80, 0 0 0 1px ${pColor}40, inset 0 0 14px ${pColor}22`
                      : `0 0 28px ${p.color}55, inset 0 0 14px ${p.color}18`
                    : orbitIsLight
                      ? `0 6px 22px rgba(10,18,32,0.18), 0 0 0 1px rgba(10,18,32,0.06), inset 0 0 0 1px rgba(255,255,255,0.8)`
                      : `0 4px 18px rgba(0,0,0,0.45), inset 0 0 0 1px rgba(255,255,255,0.02)`,
                }}
              >
                <Icon size={24} strokeWidth={1.5} color={active ? pColor : (orbitIsLight ? "#0A1220" : p.color)} />
                {/* outer ring on hover */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -inset-[6px] rounded-full transition-opacity duration-300"
                  style={{
                    border: `1px solid ${pColor}60`,
                    opacity: active ? 1 : 0,
                  }}
                />
              </div>

              {/* Short code — absolute so it doesn't shift the puck's center */}
              <div className="pointer-events-none absolute left-1/2 top-full mt-3 -translate-x-1/2 text-center">
                <span
                  className="relative z-10 inline-block rounded-sm px-2 py-0.5 font-[var(--font-mono)] font-bold uppercase tracking-[0.28em] transition-colors [font-size:clamp(10px,1vw,14px)]"
                  style={{
                    color: active
                      ? pColor
                      : orbitIsLight
                        ? "rgba(10,18,32,0.92)"
                        : "rgba(210,228,245,0.65)",
                    background: orbitIsLight
                      ? "rgba(247,249,252,0.85)"
                      : "rgba(5,8,12,0.85)",
                    boxShadow: orbitIsLight
                      ? "0 0 12px 6px rgba(247,249,252,0.85)"
                      : "0 0 12px 6px rgba(5,8,12,0.85)",
                  }}
                >
                  {p.short}
                </span>
              </div>

              {/* Full name — only on hover */}
              <div
                className={`pointer-events-none absolute left-1/2 top-full mt-9 -translate-x-1/2 whitespace-nowrap transition-all duration-300 ${
                  active ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
                }`}
              >
                <div
                  className="rounded-full border px-3 py-1.5 backdrop-blur-md"
                  style={{
                    borderColor: orbitIsLight ? "rgba(10,18,32,0.10)" : "rgba(255,255,255,0.10)",
                    background: orbitIsLight ? "rgba(255,255,255,0.92)" : "rgba(8,12,20,0.9)",
                    boxShadow: orbitIsLight
                      ? `0 6px 24px rgba(10,18,32,0.12), 0 0 18px ${pColor}40`
                      : `0 6px 24px rgba(0,0,0,0.5), 0 0 18px ${p.color}30`,
                  }}
                >
                  <span
                    className="font-[var(--font-mono)] font-medium uppercase tracking-[0.18em] [font-size:clamp(9px,0.8vw,12px)]"
                    style={{ color: orbitIsLight ? "rgba(10,18,32,0.88)" : "rgba(245,247,250,0.9)" }}
                  >
                    {p.full}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ── Background concentric rings — depth layers ───────── */
function BackgroundRings({ stageR }: { stageR: number }) {
  const reduced = usePrefersReducedMotion();
  const theme = useTheme();
  const ringRgb = theme === "light" ? "10,18,32" : "200,222,245";
  const groupRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (reduced || !groupRef.current) return;
    const tw = gsap.to(groupRef.current, {
      rotate: -360,
      duration: 240,
      repeat: -1,
      ease: "none",
      transformOrigin: "50% 50%",
    });
    return () => {
      tw.kill();
    };
  }, [reduced]);

  const multipliers = [1.35, 1.7, 2.1, 2.6];

  return (
    <div
      className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2"
      aria-hidden="true"
    >
      <svg
        width={stageR * 6}
        height={stageR * 6}
        viewBox={`${-stageR * 3} ${-stageR * 3} ${stageR * 6} ${stageR * 6}`}
        className="overflow-visible"
      >
        <g ref={groupRef}>
          {multipliers.map((m, i) => {
            const r = Math.round(stageR * m);
            const alpha = 0.12 - i * 0.025;
            const dash = i % 2 === 0 ? "1 14" : "2 22";
            return (
              <circle
                key={i}
                cx={0}
                cy={0}
                r={r}
                stroke={`rgba(${ringRgb},${alpha})`}
                strokeWidth={1}
                strokeDasharray={dash}
                fill="none"
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
}

/* ── Floating metric chips in the empty quadrants ──────── */
function DataChips() {
  const reduced = usePrefersReducedMotion();
  const theme = useTheme();
  const isLight = theme === "light";
  const refs = useRef<Array<HTMLDivElement | null>>([]);

  const chips = [
    { label: "UPTIME",    value: "99.97%", accent: "#C8F8A9", accentLight: "#4A8A3A", pos: "left-[8%] top-[28%]" },
    { label: "NODES",     value: "7/7",    accent: "#90D1F1", accentLight: "#0E7FB8", pos: "right-[9%] top-[22%]" },
    { label: "LATENCY",   value: "42 ms",  accent: "#B8D9F0", accentLight: "#1E6FA8", pos: "left-[10%] bottom-[32%]" },
    { label: "THROUGHPUT",value: "1.8M/s", accent: "#C8F8A9", accentLight: "#4A8A3A", pos: "right-[8%] bottom-[30%]" },
  ];

  useEffect(() => {
    if (reduced) return;
    const tweens: gsap.core.Tween[] = [];
    refs.current.forEach((el, i) => {
      if (!el) return;
      gsap.set(el, { opacity: 0, y: 12 });
      const intro = gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: 1.8 + i * 0.15,
        ease: "power2.out",
      });
      const float = gsap.to(el, {
        y: (i % 2 === 0 ? -6 : 6),
        duration: 3.5 + Math.random(),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2.5 + i * 0.2,
      });
      tweens.push(intro, float);
    });
    return () => {
      tweens.forEach((t) => t.kill());
    };
  }, [reduced]);

  return (
    <div className="pointer-events-none absolute inset-0 z-[3] hidden md:block" aria-hidden="true">
      {chips.map((c, i) => (
        <div
          key={c.label}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className={`absolute ${c.pos}`}
        >
          <div
            className="flex items-center gap-3 rounded-md border px-3 py-2 backdrop-blur-md"
            style={{
              borderColor: isLight ? "rgba(10,18,32,0.18)" : "rgba(255,255,255,0.10)",
              background: isLight ? "rgba(255,255,255,0.95)" : "rgba(10,14,22,0.55)",
              boxShadow: isLight
                ? `0 6px 22px rgba(10,18,32,0.14), inset 0 0 0 1px rgba(255,255,255,0.9)`
                : `0 6px 22px rgba(0,0,0,0.35), inset 0 0 0 1px rgba(255,255,255,0.02)`,
            }}
          >
            <span
              className="h-4 w-[2px] rounded-full"
              style={{
                background: isLight ? c.accentLight : c.accent,
                boxShadow: `0 0 8px ${isLight ? c.accentLight : c.accent}`,
              }}
            />
            <div className="flex flex-col">
              <span
                className="font-[var(--font-mono)] text-[8px] uppercase tracking-[0.26em]"
                style={{ color: isLight ? "rgba(10,18,32,0.70)" : "rgba(210,228,245,0.5)" }}
              >
                {c.label}
              </span>
              <span
                className="font-[var(--font-mono)] text-[12px] font-semibold tracking-[0.04em]"
                style={{ color: isLight ? "rgba(10,18,32,0.92)" : c.accent }}
              >
                {c.value}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Ambient random pulsating scanlines ────────────────── */
function AmbientLines() {
  const refs = useRef<Array<SVGLineElement | null>>([]);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const tweens: gsap.core.Tween[] = [];
    refs.current.forEach((el, i) => {
      if (!el) return;
      gsap.set(el, { opacity: 0 });
      const tw = gsap.to(el, {
        opacity: 0.12 + Math.random() * 0.15,
        duration: 1.2 + Math.random() * 1.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.3 + Math.random() * 1.2,
      });
      tweens.push(tw);
    });
    return () => {
      tweens.forEach((t) => t.kill());
    };
  }, [reduced]);

  // deterministic-ish placement so hydration is stable
  const lines = Array.from({ length: 14 }).map((_, i) => {
    const seed = (i + 1) * 97.31;
    const x1 = (Math.sin(seed) * 0.5 + 0.5) * 100;
    const y = (Math.cos(seed * 0.8) * 0.5 + 0.5) * 100;
    const len = 10 + ((i * 13) % 25);
    return { x1, y, x2: x1 + len };
  });

  return (
    <svg
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {lines.map((l, i) => (
        <line
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          x1={l.x1}
          y1={l.y}
          x2={l.x2}
          y2={l.y}
          stroke="rgba(144,209,241,0.6)"
          strokeWidth="0.06"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

/* ── Sparse galaxy starfield ──────────────────────────────
   Canvas-based, low density, light parallax drift + twinkle.
   Deterministic seed so SSR render stays stable. */
function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef(0);
  const reduced = usePrefersReducedMotion();
  const theme = useTheme();

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const g = c.getContext("2d");
    if (!g) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    type Star = { x: number; y: number; r: number; baseA: number; twk: number; layer: number };
    let stars: Star[] = [];
    let w = 0, h = 0;

    const rand = (seed: number) => {
      const s = Math.sin(seed) * 43758.5453;
      return s - Math.floor(s);
    };

    const build = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      c.width = Math.floor(w * dpr);
      c.height = Math.floor(h * dpr);
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;

      // Sparse — roughly 1 star per 8000 px² (was ~2400)
      const count = Math.round((w * h) / 8000);
      stars = Array.from({ length: count }).map((_, i) => {
        const layer = i % 3;
        return {
          x: rand(i * 12.9898) * w,
          y: rand(i * 78.233) * h,
          r: (layer === 2 ? 0.85 : layer === 1 ? 0.55 : 0.35) + rand(i * 3.17) * 0.5,
          baseA: 0.22 + rand(i * 5.1) * 0.5,
          twk: rand(i * 7.91) * Math.PI * 2,
          layer,
        };
      });
    };
    build();
    window.addEventListener("resize", build);

    const start = performance.now();
    // Star rgb depends on theme: near-white on dark bg, ink on light bg.
    const starRgb = theme === "light" ? "10,18,32" : "244,246,249";
    const tick = () => {
      const t = (performance.now() - start) / 1000;
      g.clearRect(0, 0, c.width, c.height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const drift = reduced ? 0 : (s.layer + 1) * t * 0.4;
        const x = (s.x + drift) % w;
        const y = s.y;
        const tw = reduced ? 0 : Math.sin(t * 1.4 + s.twk) * 0.3;
        const a = Math.max(0, Math.min(1, s.baseA + tw * 0.45));
        const rr = s.r * dpr;

        if (s.layer === 2) {
          const grd = g.createRadialGradient(x * dpr, y * dpr, 0, x * dpr, y * dpr, rr * 3.5);
          grd.addColorStop(0, `rgba(${starRgb},${a * 0.65})`);
          grd.addColorStop(1, `rgba(${starRgb},0)`);
          g.fillStyle = grd;
          g.beginPath();
          g.arc(x * dpr, y * dpr, rr * 3.5, 0, Math.PI * 2);
          g.fill();
        }

        g.fillStyle = `rgba(${starRgb},${a})`;
        g.beginPath();
        g.arc(x * dpr, y * dpr, rr, 0, Math.PI * 2);
        g.fill();
      }

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", build);
    };
  }, [reduced, theme]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-[1]"
      aria-hidden="true"
    />
  );
}

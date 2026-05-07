"use client";

/* ════════════════════════════════════════════════════════════════════
   PROBLEM SCROLL — 4-slide scroll-pinned manifesto

   Slide 1: "This is where we take over."
   Slide 2: "Operate. Accelerate. Dominate."
   Slide 3: Built by Gemba Concepts...
   Slide 4: AI-powered platform + metrics

   Background: pulsating square grid that runs continuously.
   ════════════════════════════════════════════════════════════════════ */

import { useRef, useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import { useTheme } from "@/app/hooks/useTheme";

const TOTAL = 4;

export default function ProblemScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef(0);
  const [active, setActive] = useState(0);
  const theme = useTheme();
  const isLight = theme === "light";
  const gridRgb = isLight ? "14,127,184" : "144,209,241"; // --accent-1

  /* ── Pulsating square grid background ── */
  const seedsRef = useRef<number[]>([]);

  const drawGrid = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    ctx.clearRect(0, 0, w, h);
    const size = 80;
    const cols = Math.ceil(w / size) + 1;
    const rows = Math.ceil(h / size) + 1;
    const total = cols * rows;
    // On light backgrounds, thick tinted fills read as a heavy checker.
    // Scale every alpha down so the grid stays a subtle watermark.
    const aScale = isLight ? 0.45 : 1;

    // Generate stable random seeds once
    if (seedsRef.current.length !== total) {
      seedsRef.current = Array.from({ length: total }, () => Math.random());
    }
    const seeds = seedsRef.current;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * size;
        const y = r * size;
        const idx = r * cols + c;
        const seed = seeds[idx];

        // Square outline — subtle base
        ctx.strokeStyle = `rgba(${gridRgb}, ${0.07 * aScale})`;
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 0.5, y + 0.5, size - 1, size - 1);

        // Random pulsating fill — each square pulses at its own phase & speed
        const speed = 0.0008 + seed * 0.0012;          // random speed per cell
        const phase = seed * Math.PI * 2;               // random phase offset
        const glow = Math.sin(t * speed + phase);       // -1..1
        const glowNorm = glow * 0.5 + 0.5;              // 0..1

        // Only ~30% of squares pulse at any time (staggered by seed)
        const threshold = Math.sin(t * 0.0003 + seed * 20) * 0.5 + 0.5;
        if (threshold > 0.55) {
          const fillAlpha = (0.02 + glowNorm * 0.08) * aScale;
          ctx.fillStyle = `rgba(${gridRgb}, ${fillAlpha})`;
          ctx.fillRect(x + 1, y + 1, size - 2, size - 2);

          // Brighter outline on glowing squares
          const edgeAlpha = (0.1 + glowNorm * 0.15) * aScale;
          ctx.strokeStyle = `rgba(${gridRgb}, ${edgeAlpha})`;
          ctx.lineWidth = 1;
          ctx.strokeRect(x + 0.5, y + 0.5, size - 1, size - 1);
        }

        // Corner dots
        if ((r + c) % 3 === 0) {
          ctx.fillStyle = `rgba(${gridRgb}, ${0.06 * aScale})`;
          ctx.fillRect(x, y, 2, 2);
        }
      }
    }

    // Radial glow at center
    const grd = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.45);
    grd.addColorStop(0, `rgba(${gridRgb}, ${0.03 * aScale})`);
    grd.addColorStop(0.5, `rgba(${gridRgb}, ${0.01 * aScale})`);
    grd.addColorStop(1, `rgba(${gridRgb}, 0)`);
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, w, h);
  }, [gridRgb, isLight]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const loop = (t: number) => {
      drawGrid(ctx, window.innerWidth, window.innerHeight, t);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [drawGrid]);

  /* ── ScrollTrigger ── */
  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        onUpdate: (self) => {
          setActive(Math.min(Math.floor(self.progress * TOTAL), TOTAL - 1));
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-bg"
      style={{ height: `${TOTAL * 100}vh` }}
    >
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">

        {/* ── Pulsating grid canvas (fades out on slide 4) ── */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 pointer-events-none"
          style={{ opacity: active === 3 ? 0 : 1, transition: "opacity 0.8s ease" }}
        />

        {/* ── Vignettes (fade out on slide 4) ── */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{ opacity: active === 3 ? 0 : 1, transition: "opacity 0.8s ease" }}
        >
          <div className="absolute inset-x-0 top-0 h-[30%] bg-gradient-to-b from-bg to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-bg to-transparent" />
          <div className="absolute inset-y-0 left-0 w-[12%] bg-gradient-to-r from-bg to-transparent" />
          <div className="absolute inset-y-0 right-0 w-[12%] bg-gradient-to-l from-bg to-transparent" />
        </div>

        {/* ── SLIDE 1: This is where we take over ── */}
        <SlideFrame active={active} index={0}>
          <div className="flex flex-col items-center text-center">
            <span className="mb-8 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em] text-[rgba(245,247,250,0.2)]">
              01 / 04
            </span>
            <h2 className="font-black leading-[1.0] tracking-[-0.045em] text-[clamp(44px,8vw,120px)] text-primary">
              This is where
            </h2>
            <h2 className="font-black leading-[1.0] tracking-[-0.045em] text-[clamp(44px,8vw,120px)] text-[#90D1F1]">
              we take over<span className="text-[#C8F8A9]">.</span>
            </h2>
          </div>
        </SlideFrame>

        {/* ── SLIDE 2: Operate. Accelerate. Dominate. ── */}
        <SlideFrame active={active} index={1}>
          <div className="flex flex-col items-center text-center">
            <span className="mb-8 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em] text-[rgba(245,247,250,0.2)]">
              02 / 04
            </span>
            <div className="flex flex-col items-center gap-1">
              <span className="block font-black leading-[0.95] tracking-[-0.04em] text-[clamp(48px,9vw,130px)] text-primary">
                Operate.
              </span>
              <span className="block font-black leading-[0.95] tracking-[-0.04em] text-[clamp(48px,9vw,130px)] text-[#90D1F1]">
                Accelerate.
              </span>
              <span className="block font-black leading-[0.95] tracking-[-0.04em] text-[clamp(48px,9vw,130px)] text-[#C8F8A9]">
                Dominate.
              </span>
            </div>
          </div>
        </SlideFrame>

        {/* ── SLIDE 3: Built by Gemba Concepts ── */}
        <SlideFrame active={active} index={2}>
          <div className="flex flex-col items-center text-center max-w-[800px]">
            <span className="mb-8 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em] text-[rgba(245,247,250,0.2)]">
              03 / 04
            </span>

            <h2 className="font-black leading-[1.05] tracking-[-0.035em] text-[clamp(32px,5vw,64px)] text-primary mb-10">
              Built by <span className="text-[#90D1F1]">Gemba Concepts</span>
            </h2>

            {/* Logo card — white frosted pill so the full-color logo reads on dark bg */}
            <div className="relative flex items-center justify-center mb-10">
              {/* Ambient glow behind the card */}
              <div className="absolute w-[360px] h-[200px] rounded-full blur-[80px] opacity-20 bg-white pointer-events-none" />
              <div className="relative z-10 bg-white/95 rounded-2xl px-10 py-6 shadow-[0_8px_40px_rgba(0,0,0,0.35)]">
                <Image
                  src="/GembaConcepts-log.png"
                  alt="Gemba Concepts"
                  width={395}
                  height={286}
                  className="w-[160px] sm:w-[200px] lg:w-[220px] h-auto"
                  priority
                />
              </div>
            </div>

            <p className="max-w-xl text-[clamp(15px,1.2vw,20px)] leading-[1.75] text-[rgba(245,247,250,0.45)]">
              Consultants who&rsquo;ve spent years fixing real factory problems, from shop floor chaos to boardroom clarity.
            </p>
            <div className="mt-10 h-px w-20 bg-gradient-to-r from-transparent via-[rgba(144,209,241,0.4)] to-transparent" />
          </div>
        </SlideFrame>

        {/* ── SLIDE 4: AI-powered platform + metrics ── */}
        <SlideFrame active={active} index={3}>
          {/* Full-bleed product collage background */}
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute inset-0 grid grid-cols-3 grid-rows-3"
              style={{
                opacity: isLight ? 0.35 : 0.18,
                filter: isLight ? "blur(1.5px) saturate(0.5)" : "blur(1.5px) saturate(0.35)",
              }}
            >
              {[
                "/WMS-images/01 Inbound that actually closes the loop.png",
                "/CRM-images/01 Intelligent Ticket Management.png",
                "/FTS-images/03 Multi-branch visibility, one control tower.png",
                "/QCS-images/07 Live dashboards that enable real-time decisions.png",
                "/mts-images/02 Breakdowns Converted Into Structured Workflows.png",
                "/3-PL-solution-images/01 ASN-Driven Inbound Control.png",
                "/WMS-images/05 Live dashboards — no more stale reports.png",
                "/FTS-images/01 Real-time tracking that removes guesswork.png",
                "/CRM-images/04 Performance Dashboards Leadership Actually Wants.png",
              ].map((src, i) => (
                <div key={i} className="relative overflow-hidden">
                  <Image
                    src={src}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="34vw"
                  />
                </div>
              ))}
            </div>
            {/* Darken overlay for readability */}
            <div
              className="absolute inset-0"
              style={{
                background: isLight
                  ? "radial-gradient(ellipse at center, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.7) 70%)"
                  : "radial-gradient(ellipse at center, rgba(10,14,20,0.4) 0%, rgba(10,14,20,0.85) 70%)",
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center max-w-[960px] px-6">
            <span className="mb-6 font-[var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.35em]" style={{ color: isLight ? "#4A8A3A" : "#C8F8A9" }}>
              04 / 04
            </span>
            <h2 className="font-black leading-[1.05] tracking-[-0.035em] text-[clamp(30px,5vw,64px)] text-primary mb-5">
              An AI-powered platform that runs
              <br />
              your operations <span style={{ color: isLight ? "#4A8A3A" : "#C8F8A9" }}>smarter</span>.
            </h2>
            <p className="max-w-xl text-[clamp(15px,1.2vw,18px)] leading-[1.7] mb-14" style={{ color: isLight ? "rgba(0,0,0,0.5)" : "rgba(245,247,250,0.45)" }}>
              Gemba Connect brings decades of consulting expertise into software so you outperform every operation, every day.
            </p>

            {/* Metrics row — bigger cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 w-full max-w-[840px]">
              {[
                { label: "Downtime", value: "3.2%", sub: "from 18%", color: "var(--accent-2)" },
                { label: "OEE", value: "87%", sub: "from 52%", color: "var(--accent-1)" },
                { label: "Accuracy", value: "99.6%", sub: "from 89%", color: "var(--text-primary)" },
                { label: "Response", value: "12 min", sub: "from 4.2 hrs", color: "var(--accent-1)" },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl p-5 sm:p-6 backdrop-blur-md"
                  style={{ 
                    background: isLight ? "rgba(255,255,255,0.65)" : "rgba(12,16,24,0.6)",
                    border: isLight ? "1px solid rgba(0,0,0,0.08)" : "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <p className="font-[var(--font-mono)] text-[10px] sm:text-[11px] uppercase tracking-[0.2em] mb-3" style={{ color: isLight ? "rgba(0,0,0,0.35)" : "rgba(245,247,250,0.35)" }}>{m.label}</p>
                  <p className="text-[28px] sm:text-[36px] font-bold tracking-tight leading-none" style={{ color: m.color }}>{m.value}</p>
                  <p className="text-[11px] sm:text-[12px] mt-2 line-through" style={{ color: isLight ? "rgba(0,0,0,0.2)" : "rgba(245,247,250,0.22)" }}>{m.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </SlideFrame>

        {/* ── Progress bar ── */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
          {Array.from({ length: TOTAL }).map((_, i) => (
            <div
              key={i}
              className="relative h-1 rounded-full overflow-hidden"
              style={{
                width: active === i ? 32 : 8,
                transition: "width 0.5s cubic-bezier(0.22,1,0.36,1)",
              }}
            >
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: active >= i
                    ? i === TOTAL - 1
                      ? "var(--accent-2)"
                      : "color-mix(in srgb, var(--text-primary) 45%, transparent)"
                    : "color-mix(in srgb, var(--text-primary) 10%, transparent)",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Slide wrapper with smooth transitions ── */
function SlideFrame({
  active,
  index,
  children,
}: {
  active: number;
  index: number;
  children: React.ReactNode;
}) {
  const isCurrent = active === index;
  const isPast = active > index;

  return (
    <div
      className="absolute inset-0 flex items-center justify-center z-10 px-[var(--spacing-gutter)]"
      style={{
        opacity: isCurrent ? 1 : 0,
        transform: isCurrent
          ? "translateY(0) scale(1)"
          : isPast
          ? "translateY(-90px) scale(0.95)"
          : "translateY(90px) scale(0.95)",
        filter: isCurrent ? "blur(0px)" : "blur(8px)",
        transition: "all 0.9s cubic-bezier(0.22, 1, 0.36, 1)",
        pointerEvents: isCurrent ? "auto" : "none",
      }}
    >
      {children}
    </div>
  );
}

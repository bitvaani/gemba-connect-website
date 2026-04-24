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
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTheme } from "@/app/hooks/useTheme";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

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

        {/* ── Pulsating grid canvas ── */}
        <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

        {/* ── Vignettes ── */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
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
            <h2 className="font-black leading-[1.05] tracking-[-0.035em] text-[clamp(32px,5vw,64px)] text-primary mb-8">
              Built by <span className="text-[#90D1F1]">Gemba Concepts</span>
            </h2>
            <p className="max-w-xl text-[clamp(15px,1.2vw,20px)] leading-[1.75] text-[rgba(245,247,250,0.45)]">
              Consultants who&rsquo;ve spent years fixing real factory problems, from shop floor chaos to boardroom clarity.
            </p>
            <div className="mt-10 h-px w-20 bg-gradient-to-r from-transparent via-[rgba(144,209,241,0.4)] to-transparent" />
          </div>
        </SlideFrame>

        {/* ── SLIDE 4: AI-powered platform + metrics ── */}
        <SlideFrame active={active} index={3}>
          <div className="flex flex-col items-center text-center max-w-[900px]">
            <span className="mb-8 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em] text-[#C8F8A9]">
              04 / 04
            </span>
            <h2 className="font-black leading-[1.05] tracking-[-0.035em] text-[clamp(28px,4.5vw,56px)] text-primary mb-6">
              An AI-powered platform that runs
              <br />
              your operations <span className="text-[#C8F8A9]">smarter</span>.
            </h2>
            <p className="max-w-lg text-[clamp(14px,1.1vw,17px)] leading-[1.7] text-[rgba(245,247,250,0.4)] mb-12">
              Gemba Connect brings decades of consulting expertise into software so you outperform every operation, every day.
            </p>

            {/* Metrics row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-[720px]">
              {[
                { label: "Downtime", value: "3.2%", sub: "from 18%", color: "var(--accent-2)" },
                { label: "OEE", value: "87%", sub: "from 52%", color: "var(--accent-1)" },
                { label: "Accuracy", value: "99.6%", sub: "from 89%", color: "var(--text-primary)" },
                { label: "Response", value: "12 min", sub: "from 4.2 hrs", color: "var(--accent-1)" },
              ].map((m) => (
                <div key={m.label} className="rounded-xl border border-white/[0.06] p-4 sm:p-5" style={{ background: isLight ? "rgba(255,255,255,0.7)" : "rgba(12,16,24,0.7)" }}>
                  <p className="font-[var(--font-mono)] text-[8px] sm:text-[9px] uppercase tracking-[0.2em] text-[rgba(245,247,250,0.3)] mb-2">{m.label}</p>
                  <p className="text-[22px] sm:text-[28px] font-bold tracking-tight" style={{ color: m.color }}>{m.value}</p>
                  <p className="text-[10px] text-[rgba(245,247,250,0.2)] mt-1 line-through">{m.sub}</p>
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

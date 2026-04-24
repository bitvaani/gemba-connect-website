"use client";

/* ════════════════════════════════════════════════════════════════════
   HERO · LIVE CARD
   A single, calm, always-moving anchor for the hero. One big KPI
   that ticks gently, a live waveform underneath, a status footer.
   No crossfades, no product switching — just one confident signal.

   Theme-aware via CSS vars. Honors prefers-reduced-motion.
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import { gsap } from "@/app/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/app/hooks/useIsomorphicLayoutEffect";

/* Waveform geometry */
const WAVE_X    = 0;
const WAVE_W    = 220;
const WAVE_CY   = 22;
const WAVE_AMP  = 6;
const SAMPLES   = 60;

export default function HeroLiveCard({
  isLight,
  accentRgb,
  reduced,
}: {
  isLight: boolean;
  accentRgb: string;
  reduced: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const kpiRef = useRef<HTMLSpanElement>(null);
  const waveRef = useRef<SVGPathElement>(null);
  const dotRef  = useRef<SVGCircleElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!root.current || reduced) return;

    const ctx = gsap.context(() => {
      // ── Waveform: continuous phase + gentle amplitude breath ──
      const state = { phase: 0, amp: 1, kpi: 0 };

      const buildPath = () => {
        let d = "";
        for (let i = 0; i <= SAMPLES; i++) {
          const frac = i / SAMPLES;
          const x = WAVE_X + frac * WAVE_W;
          const t = frac * Math.PI * 5 + state.phase;
          // Dual harmonic for organic feel
          const y =
            WAVE_CY +
            Math.sin(t) * WAVE_AMP * state.amp +
            Math.sin(t * 1.7) * (WAVE_AMP * 0.35) * state.amp;
          d += (i === 0 ? "M " : " L ") + `${x.toFixed(1)} ${y.toFixed(1)}`;
        }
        return d;
      };

      const ticker = () => {
        state.phase -= 0.04;
        if (waveRef.current) waveRef.current.setAttribute("d", buildPath());
        // Trailing dot rides the rightmost sample
        if (dotRef.current) {
          const frac = 1;
          const t = frac * Math.PI * 5 + state.phase;
          const y =
            WAVE_CY +
            Math.sin(t) * WAVE_AMP * state.amp +
            Math.sin(t * 1.7) * (WAVE_AMP * 0.35) * state.amp;
          dotRef.current.setAttribute("cx", String(WAVE_W));
          dotRef.current.setAttribute("cy", String(y));
        }
      };
      gsap.ticker.add(ticker);

      // Breath — gently vary the amplitude so the wave feels alive
      gsap.to(state, {
        amp: 1.4,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // KPI odometer — 0 → 87.3, then drifts ±0.4 forever
      const tl = gsap.timeline();
      tl.to(state, {
        kpi: 87.3,
        duration: 1.8,
        delay: 0.4,
        ease: "power2.out",
        onUpdate: () => {
          if (kpiRef.current) kpiRef.current.textContent = state.kpi.toFixed(1);
        },
      });
      tl.to(state, {
        kpi: 87.7,
        duration: 2.4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        onUpdate: () => {
          if (kpiRef.current) kpiRef.current.textContent = state.kpi.toFixed(1);
        },
      });

      return () => {
        gsap.ticker.remove(ticker);
      };
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <div ref={root}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span
              className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
              style={{ background: `rgba(${accentRgb}, 0.9)` }}
            />
            <span
              className="relative inline-flex h-2 w-2 rounded-full"
              style={{ background: `rgba(${accentRgb}, 1)` }}
            />
          </span>
          <span
            className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.28em]"
            style={{ color: `rgba(${accentRgb}, ${isLight ? 1 : 0.95})` }}
          >
            Live · Operations
          </span>
        </div>
        <span className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.22em] text-muted">
          now
        </span>
      </div>

      {/* KPI */}
      <div className="mt-4">
        <div className="flex items-baseline gap-1 text-primary">
          <span
            ref={kpiRef}
            className="text-[38px] font-bold leading-none tracking-[-0.02em] tabular-nums"
          >
            0.0
          </span>
          <span className="text-[20px] font-bold leading-none tracking-[-0.02em]">
            %
          </span>
        </div>
        <div className="mt-1 text-[11px] text-secondary">
          OEE · live across 4 plants
        </div>
      </div>

      {/* Live waveform */}
      <div className="mt-4">
        <svg viewBox="0 0 220 44" className="h-11 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="hero-live-fade" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%"  stopColor="var(--accent-1)" stopOpacity="0" />
              <stop offset="20%" stopColor="var(--accent-1)" stopOpacity="0.9" />
              <stop offset="100%" stopColor="var(--accent-1)" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path
            ref={waveRef}
            d=""
            fill="none"
            stroke="url(#hero-live-fade)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle ref={dotRef} cx="220" cy={WAVE_CY} r="2.8" fill="var(--accent-1)" />
        </svg>
      </div>

      {/* Meta */}
      <div
        className="mt-3 flex items-center justify-between pt-3 border-t"
        style={{ borderColor: `rgba(${accentRgb}, ${isLight ? 0.12 : 0.1})` }}
      >
        <span className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.22em] text-muted">
          Plant 04 · line-07
        </span>
        <span
          className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.2em]"
          style={{ color: `rgba(${accentRgb}, 1)` }}
        >
          ok
        </span>
      </div>
    </div>
  );
}

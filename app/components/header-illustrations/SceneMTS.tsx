"use client";

/* ════════════════════════════════════════════════════════════════════
   SCENE · MTS (Maintenance Tracking System)
   A motor/machine unit with a live heartbeat waveform. Pulse runs
   steady, then spikes into anomaly territory. A wrench flies in,
   the spike smooths, a "PM-2041 · closed" chip stamps the fix, and
   the health ring on the machine flips green. ~5.8s loop.

   Theme-aware via CSS vars. Honors prefers-reduced-motion.
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import { gsap } from "@/app/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/app/hooks/useIsomorphicLayoutEffect";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

/* Waveform — 3 rolling lines. Each is a <path> whose `d` we drive
   directly on every tick, sharing a single phase variable. The
   "anomaly" window replaces a short segment with a taller spike. */

const WAVE_X      = 24;
const WAVE_W      = 216;
const WAVE_CY     = 82;
const WAVE_AMP    = 10;      // normal amplitude
const WAVE_SPIKE  = 22;      // spike amplitude
const SAMPLES     = 60;

export default function SceneMTS() {
  const root = useRef<SVGSVGElement>(null);
  const reduced = usePrefersReducedMotion();

  useIsomorphicLayoutEffect(() => {
    if (!root.current || reduced) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);

      const waveMain    = q("[data-el='wave-main']");
      const waveGlow    = q("[data-el='wave-glow']");
      const anomalyDot  = q("[data-el='anomaly-dot']");
      const anomalyRing = q("[data-el='anomaly-ring']");
      const wrench      = q("[data-el='wrench']");
      const pmChip      = q("[data-el='pm-chip']");
      const healthRing  = q("[data-el='health-ring']");
      const healthDot   = q("[data-el='health-dot']");

      // State driven by GSAP
      const state = {
        phase: 0,        // scrolls the wave
        anomaly: 0,      // 0 → 1 raises spike amplitude
        healthHue: 0,    // 0 = red/amber, 1 = green
      };

      // Initial positions
      const WRENCH_REST_X = 132;   // offscreen-right of anomaly
      const WRENCH_REST_Y = 44;
      const PM_REST_X = 160;
      const PM_REST_Y = 240;
      gsap.set(wrench, {
        x: WRENCH_REST_X + 80, y: WRENCH_REST_Y - 20,
        opacity: 0, rotation: 0, transformOrigin: "50% 50%",
      });
      gsap.set(pmChip, { x: PM_REST_X, y: PM_REST_Y + 10, opacity: 0 });
      gsap.set(anomalyDot,  { opacity: 0, scale: 0.3, transformOrigin: "50% 50%" });
      gsap.set(anomalyRing, { opacity: 0, scale: 0.3, transformOrigin: "50% 50%" });

      // Continuous wave redraw — one ticker for both lines
      const mainEl = waveMain[0] as unknown as SVGPathElement;
      const glowEl = waveGlow[0] as unknown as SVGPathElement;

      const buildPath = () => {
        // Spike window, expressed in sample indices (roughly middle-right)
        const SPIKE_START = 30;
        const SPIKE_END   = 42;
        let d = "";
        for (let i = 0; i <= SAMPLES; i++) {
          const frac = i / SAMPLES;
          const x = WAVE_X + frac * WAVE_W;
          const t = frac * Math.PI * 6 + state.phase;

          // base ekg-ish combo
          let y =
            Math.sin(t) * WAVE_AMP * 0.55 +
            Math.sin(t * 2.1 + 1.3) * WAVE_AMP * 0.35;

          // add spike inside the anomaly window, scaled by state.anomaly
          if (i >= SPIKE_START && i <= SPIKE_END) {
            const mid = (SPIKE_START + SPIKE_END) / 2;
            const localFrac = 1 - Math.abs(i - mid) / ((SPIKE_END - SPIKE_START) / 2);
            // Sharper "hiccup" profile
            const spike = Math.pow(Math.max(localFrac, 0), 1.6);
            y += -WAVE_SPIKE * spike * state.anomaly;
          }

          d += (i === 0 ? "M " : " L ") + x.toFixed(2) + " " + (WAVE_CY + y).toFixed(2);
        }
        return d;
      };

      const tick = () => {
        const d = buildPath();
        mainEl.setAttribute("d", d);
        glowEl.setAttribute("d", d);
      };

      // Drive phase continuously (fast baseline scroll)
      const phaseTween = gsap.to(state, {
        phase: "+=100",
        duration: 80,
        ease: "none",
        repeat: -1,
        onUpdate: tick,
      });

      // Health ring: green = accent, red-ish on fault. We reuse --accent-1
      // and overlay a red arc via opacity so theme stays consistent.
      const healthEl = healthRing[0] as unknown as SVGCircleElement;
      const healthDotEl = healthDot[0] as unknown as SVGCircleElement;
      const setHealth = (hue: number) => {
        // hue 0 = fault (#ef4444), 1 = healthy (accent)
        const color = hue < 0.5 ? "#ef4444" : "var(--accent-1)";
        healthEl.setAttribute("stroke", color);
        healthDotEl.setAttribute("fill", color);
      };
      setHealth(1);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.5,
        defaults: { ease: "power2.inOut" },
      });

      // ── Steady state ─────────────────────────────────────
      // (wave rolls; nothing else happens for 0.9s)
      tl.to({}, { duration: 0.9 }, 0);

      // ── Anomaly builds ───────────────────────────────────
      tl.to(state, {
        anomaly: 1,
        duration: 0.6,
        ease: "power3.in",
      }, 0.9);
      // Health flips to fault color when anomaly peaks
      tl.call(() => setHealth(0), [], 1.35);
      // Anomaly marker: dot + pulsing ring at the spike location
      tl.to(anomalyDot,  { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2.2)" }, 1.3);
      tl.to(anomalyRing, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2.2)" }, 1.3);
      tl.to(anomalyRing, { scale: 1.8, opacity: 0, duration: 0.9, ease: "power2.out", repeat: 1 }, 1.5);

      // ── Wrench intervention ─────────────────────────────
      tl.to(wrench, {
        x: WRENCH_REST_X, y: WRENCH_REST_Y,
        opacity: 1, rotation: -18,
        duration: 0.55, ease: "power3.out",
      }, 2.2);
      tl.to(wrench, { rotation: 18, duration: 0.2, ease: "sine.inOut", yoyo: true, repeat: 3 }, 2.8);

      // ── Fix: anomaly smooths, health goes green ─────────
      tl.to(state, { anomaly: 0, duration: 0.5, ease: "power2.inOut" }, 3.3);
      tl.to(anomalyDot,  { opacity: 0, duration: 0.3 }, 3.4);
      tl.call(() => setHealth(1), [], 3.7);

      // PM chip stamps the close-out
      tl.to(pmChip, { x: PM_REST_X, y: PM_REST_Y, opacity: 1, duration: 0.35, ease: "back.out(2)" }, 3.8);

      // ── Reset ───────────────────────────────────────────
      tl.to(wrench, {
        x: WRENCH_REST_X + 80, y: WRENCH_REST_Y - 20,
        opacity: 0, rotation: 0, duration: 0.4,
      }, 4.3);
      tl.to(pmChip, { opacity: 0, duration: 0.4 }, 4.8);
      tl.set(pmChip, { y: PM_REST_Y + 10 }, 5.2);

      // Keep phaseTween alive for the whole lifecycle
      return () => {
        phaseTween.kill();
      };

    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <svg
      ref={root}
      viewBox="0 0 320 260"
      className="w-full h-full"
      role="img"
      aria-label="Maintenance tracking: motor heartbeat with predicted fault auto-resolved by a work order"
    >
      <defs>
        <linearGradient id="mts-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"  stopColor="var(--accent-1)" stopOpacity="0.14" />
          <stop offset="100%" stopColor="var(--accent-1)" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      {/* Tinted surface */}
      <rect x="0" y="0" width="320" height="260" rx="20" fill="url(#mts-bg)" />

      {/* ── Waveform card (top) ─────────────────────────────── */}
      <g>
        <rect x={WAVE_X - 8} y={WAVE_CY - 38} width={WAVE_W + 26} height="76" rx="10"
              fill="var(--surface, #ffffff)" fillOpacity="0.05"
              stroke="var(--text-primary)" strokeOpacity="0.22" strokeWidth="1.1" />

        {/* caption */}
        <text x={WAVE_X - 2} y={WAVE_CY - 22}
              fontFamily="ui-sans-serif, system-ui, sans-serif"
              fontSize="9" fontWeight="700"
              fill="var(--text-primary)" fillOpacity="0.7"
              letterSpacing="0.12em">
          VIBRATION · MOTOR-07
        </text>

        {/* center baseline */}
        <line x1={WAVE_X} y1={WAVE_CY} x2={WAVE_X + WAVE_W} y2={WAVE_CY}
              stroke="var(--text-primary)" strokeOpacity="0.12" strokeWidth="1"
              strokeDasharray="2 4" />

        {/* glow underlay */}
        <path data-el="wave-glow"
              fill="none"
              stroke="var(--accent-1)" strokeOpacity="0.25" strokeWidth="4"
              strokeLinecap="round" strokeLinejoin="round" />
        {/* main line */}
        <path data-el="wave-main"
              fill="none"
              stroke="var(--accent-1)" strokeOpacity="0.95" strokeWidth="1.5"
              strokeLinecap="round" strokeLinejoin="round" />

        {/* Anomaly marker — positioned over the spike window (~60% across) */}
        <g transform={`translate(${WAVE_X + WAVE_W * 0.6} ${WAVE_CY - 8})`}>
          <circle data-el="anomaly-ring" r="9" fill="none"
                  stroke="#ef4444" strokeWidth="1.6" />
          <circle data-el="anomaly-dot"  r="3.2" fill="#ef4444" />
        </g>
      </g>

      {/* ── Machine unit (bottom, centered) ─────────────────── */}
      <g transform="translate(160 168)">
        {/* base pad */}
        <ellipse cx="0" cy="42" rx="80" ry="6" fill="var(--text-primary)" fillOpacity="0.08" />

        {/* motor body */}
        <g>
          {/* main block */}
          <rect x="-48" y="-18" width="96" height="48" rx="8"
                fill="var(--text-primary)" fillOpacity="0.75" />
          {/* cap ring (left) */}
          <rect x="-58" y="-14" width="10" height="40" rx="3"
                fill="var(--text-primary)" fillOpacity="0.85" />
          {/* shaft (right) */}
          <rect x="48" y="-4" width="16" height="16" rx="2"
                fill="var(--text-primary)" fillOpacity="0.85" />
          {/* cooling fins */}
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={i}
                  x1={-30 + i * 14} y1="-18"
                  x2={-30 + i * 14} y2="30"
                  stroke="var(--surface, #fff)" strokeOpacity="0.15" strokeWidth="1.2" />
          ))}
          {/* health ring on the motor face */}
          <circle cx="0" cy="6" r="8"
                  fill="var(--surface, #fff)" fillOpacity="0.1" />
          <circle data-el="health-ring"
                  cx="0" cy="6" r="8" fill="none"
                  stroke="var(--accent-1)" strokeWidth="2" />
          <circle data-el="health-dot" cx="0" cy="6" r="2.8"
                  fill="var(--accent-1)" />
        </g>
      </g>

      {/* ── Wrench (intervention) ───────────────────────────── */}
      <g data-el="wrench">
        {/* handle */}
        <rect x="-14" y="-3" width="28" height="6" rx="2"
              fill="var(--accent-1)" fillOpacity="0.95" />
        {/* head: two semicircles forming a crescent */}
        <path d="M 14 -7 a 7 7 0 0 1 0 14 l -4 0 a 5 5 0 0 0 0 -14 Z"
              fill="var(--accent-1)" fillOpacity="0.95" />
        {/* grip nubs */}
        <line x1="-10" y1="-3" x2="-10" y2="3"
              stroke="var(--surface, #fff)" strokeOpacity="0.4" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="-4"  y1="-3" x2="-4"  y2="3"
              stroke="var(--surface, #fff)" strokeOpacity="0.4" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      {/* ── PM close-out chip ───────────────────────────────── */}
      <g data-el="pm-chip">
        <rect x="-56" y="-10" width="112" height="20" rx="10"
              fill="var(--surface, #ffffff)"
              stroke="var(--accent-1)" strokeOpacity="0.7" strokeWidth="1" />
        <circle cx="-44" cy="0" r="3" fill="#22c55e" />
        <text x="-36" y="3.4"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              fontSize="9" fontWeight="700"
              fill="var(--text-primary)" fillOpacity="0.9">
          PM-2041 · CLOSED
        </text>
      </g>
    </svg>
  );
}

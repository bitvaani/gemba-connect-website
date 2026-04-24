"use client";

/* ════════════════════════════════════════════════════════════════════
   SCENE · QCS
   A digital inspection checklist. A horizontal scan beam sweeps down
   the list; as it passes each row, the checkbox ticks ✓. One row
   flags a non-conformance (red pulse), a CAPA chip arrives, and the
   row resolves to ✓. Pass-rate ring fills to 100%. ~5.4s loop.

   Theme-aware via CSS vars. Honors prefers-reduced-motion.
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import { gsap } from "@/app/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/app/hooks/useIsomorphicLayoutEffect";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

/* Checklist geometry */
const ROWS = [
  { label: "Dimensional" },
  { label: "Surface finish" },
  { label: "Torque check" },
  { label: "Label placement" },
];
const LIST_X      = 22;
const LIST_Y      = 60;
const ROW_H       = 30;
const LIST_W      = 196;
const NC_ROW_IDX  = 2;        // "Torque check" flags an NC, then resolves

// Ring geometry (bottom-right)
const RING_CX = 274;
const RING_CY = 170;
const RING_R  = 22;
const RING_C  = 2 * Math.PI * RING_R;

export default function SceneQCS() {
  const root = useRef<SVGSVGElement>(null);
  const reduced = usePrefersReducedMotion();

  useIsomorphicLayoutEffect(() => {
    if (!root.current || reduced) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);

      const beam     = q("[data-el='beam']");
      const ticks    = ROWS.map((_, i) => q(`[data-el='tick-${i}']`));
      const ncRing   = q("[data-el='nc-ring']");
      const capaChip = q("[data-el='capa-chip']");
      const rowHighlight = q("[data-el='row-highlight']");
      const ringProgress = q("[data-el='ring-progress']");
      const ringLabel    = q("[data-el='ring-label']");

      // Baselines
      gsap.set(beam, { y: LIST_Y - 6, opacity: 0 });
      ticks.forEach(t => gsap.set(t, { opacity: 0, scale: 0.5, transformOrigin: "50% 50%" }));
      gsap.set(ncRing, { opacity: 0, scale: 0.8, transformOrigin: "50% 50%" });
      // CAPA chip: own the transform via GSAP so the SVG transform attr isn't wiped.
      const CAPA_X = RING_CX - 28;
      const CAPA_Y = RING_CY + RING_R + 32;
      gsap.set(capaChip, { x: CAPA_X, y: CAPA_Y + 8, opacity: 0 });
      gsap.set(rowHighlight, { opacity: 0, y: LIST_Y });
      gsap.set(ringProgress, { strokeDasharray: `0 ${RING_C}` });
      const labelEl = ringLabel[0] as unknown as SVGTextElement;
      labelEl.textContent = "0%";

      const ROW_CY = (i: number) => LIST_Y + i * ROW_H + ROW_H / 2;

      // Animated percentage — single source of truth
      const state = { pct: 0 };
      const setRing = (pct: number) => {
        gsap.to(state, {
          pct,
          duration: 0.45,
          ease: "power2.out",
          onUpdate: () => {
            const frac = state.pct / 100;
            gsap.set(ringProgress, { strokeDasharray: `${frac * RING_C} ${RING_C}` });
            labelEl.textContent = `${Math.round(state.pct)}%`;
          },
        });
      };

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.6,
        defaults: { ease: "power2.inOut" },
      });

      // Beam fades in, sweeps down the list
      tl.to(beam, { opacity: 1, duration: 0.25 }, 0);

      let cursor = 0.3;          // time cursor — advances strictly forward
      const NORMAL_ROW = 0.75;   // time a clean row consumes
      const NC_ROW     = 1.7;    // time the NC row consumes (detour + CAPA)

      ROWS.forEach((_, i) => {
        const t = cursor;
        // beam moves to this row
        tl.to(beam, { y: ROW_CY(i) - 2, duration: 0.4 }, t);
        // row highlight follows
        tl.to(rowHighlight, { opacity: 1, y: LIST_Y + i * ROW_H, duration: 0.25 }, t);

        if (i === NC_ROW_IDX) {
          // NC path: red flag appears, pulses, CAPA chip arrives, then tick
          tl.to(ncRing, { opacity: 1, scale: 1, duration: 0.2, ease: "back.out(2)" }, t + 0.25);
          tl.to(ncRing, { scale: 1.15, duration: 0.3, yoyo: true, repeat: 1, ease: "sine.inOut" }, t + 0.5);
          tl.fromTo(capaChip,
            { opacity: 0, y: CAPA_Y + 8 },
            { opacity: 1, y: CAPA_Y, duration: 0.3 }, t + 0.55);
          tl.to(capaChip, { opacity: 0, duration: 0.25 }, t + 1.25);
          tl.to(ncRing,   { opacity: 0, duration: 0.25 }, t + 1.25);
          tl.to(ticks[i], { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2.2)" }, t + 1.4);
          tl.call(() => setRing(((i + 1) / ROWS.length) * 100), [], t + 1.5);
          cursor += NC_ROW;
        } else {
          tl.to(ticks[i], { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2.2)" }, t + 0.3);
          tl.call(() => setRing(((i + 1) / ROWS.length) * 100), [], t + 0.4);
          cursor += NORMAL_ROW;
        }
      });

      // Beam fades out, small hold
      tl.to(rowHighlight, { opacity: 0, duration: 0.3 }, "+=0.1");
      tl.to(beam, { opacity: 0, duration: 0.25 }, "<");

      // Reset for next loop
      tl.to(ticks, { opacity: 0, scale: 0.5, duration: 0.3, stagger: 0.03 }, "+=0.6");
      tl.call(() => {
        state.pct = 0;
        gsap.set(ringProgress, { strokeDasharray: `0 ${RING_C}` });
        labelEl.textContent = "0%";
      }, [], "<");
      tl.set(beam, { y: LIST_Y - 6 });

    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <svg
      ref={root}
      viewBox="0 0 320 260"
      className="w-full h-full"
      role="img"
      aria-label="Quality control: inspection checklist with scan beam and CAPA resolution"
    >
      <defs>
        <linearGradient id="qcs-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"  stopColor="var(--accent-1)" stopOpacity="0.14" />
          <stop offset="100%" stopColor="var(--accent-1)" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id="qcs-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%"   stopColor="var(--accent-1)" stopOpacity="0" />
          <stop offset="50%"  stopColor="var(--accent-1)" stopOpacity="0.75" />
          <stop offset="100%" stopColor="var(--accent-1)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Tinted surface */}
      <rect x="0" y="0" width="320" height="260" rx="20" fill="url(#qcs-bg)" />

      {/* ── Clipboard / checklist card ──────────────────────── */}
      <g>
        {/* card */}
        <rect x={LIST_X - 6} y={LIST_Y - 24} width={LIST_W + 12} height={ROWS.length * ROW_H + 44} rx="10"
              fill="var(--surface, #ffffff)" fillOpacity="0.06"
              stroke="var(--text-primary)" strokeOpacity="0.25" strokeWidth="1.2" />
        {/* clip at top */}
        <rect x={LIST_X + LIST_W / 2 - 16} y={LIST_Y - 30} width="32" height="10" rx="3"
              fill="var(--text-primary)" fillOpacity="0.55" />
        {/* card title */}
        <text x={LIST_X + 4} y={LIST_Y - 8}
              fontFamily="ui-sans-serif, system-ui, sans-serif"
              fontSize="9" fontWeight="700"
              fill="var(--text-primary)" fillOpacity="0.7"
              letterSpacing="0.12em">
          INSPECTION · LOT-2041
        </text>

        {/* row highlight (follows beam) */}
        <rect data-el="row-highlight"
              x={LIST_X - 2} y={LIST_Y} width={LIST_W + 4} height={ROW_H} rx="6"
              fill="var(--accent-1)" fillOpacity="0.1" />

        {/* rows */}
        {ROWS.map((r, i) => {
          const cy = LIST_Y + i * ROW_H + ROW_H / 2;
          return (
            <g key={r.label}>
              {/* row divider */}
              {i > 0 && (
                <line x1={LIST_X} y1={LIST_Y + i * ROW_H}
                      x2={LIST_X + LIST_W} y2={LIST_Y + i * ROW_H}
                      stroke="var(--text-primary)" strokeOpacity="0.12" strokeWidth="1" />
              )}
              {/* checkbox frame */}
              <rect x={LIST_X + 6} y={cy - 7} width="14" height="14" rx="3"
                    fill="none"
                    stroke="var(--text-primary)" strokeOpacity="0.45" strokeWidth="1.3" />
              {/* tick (animated in) */}
              <g data-el={`tick-${i}`} transform={`translate(${LIST_X + 13} ${cy})`}>
                <circle r="8" fill="var(--accent-1)" fillOpacity="0.18" />
                <path d="M -4 0 L -1 3 L 4 -3"
                      fill="none" stroke="var(--accent-1)" strokeWidth="2"
                      strokeLinecap="round" strokeLinejoin="round" />
              </g>
              {/* label */}
              <text x={LIST_X + 30} y={cy + 3.2}
                    fontFamily="ui-sans-serif, system-ui, sans-serif"
                    fontSize="11" fontWeight="500"
                    fill="var(--text-primary)" fillOpacity="0.85">
                {r.label}
              </text>
              {/* spec chip */}
              <rect x={LIST_X + LIST_W - 44} y={cy - 7} width="38" height="14" rx="7"
                    fill="var(--text-primary)" fillOpacity="0.08" />
              <text x={LIST_X + LIST_W - 25} y={cy + 3}
                    textAnchor="middle"
                    fontFamily="ui-monospace, SFMono-Regular, monospace"
                    fontSize="7.5" fontWeight="600"
                    fill="var(--text-primary)" fillOpacity="0.65">
                {i === 0 ? "± 0.05" : i === 1 ? "Ra 1.6" : i === 2 ? "18 Nm" : "OK"}
              </text>
            </g>
          );
        })}

        {/* scan beam — a thin horizontal gradient bar */}
        <g data-el="beam">
          <rect x={LIST_X - 4} y="0" width={LIST_W + 8} height="2"
                fill="url(#qcs-beam)" />
          {/* glow */}
          <rect x={LIST_X - 4} y="-6" width={LIST_W + 8} height="14"
                fill="url(#qcs-beam)" opacity="0.25" />
        </g>

        {/* NC flag (appears on NC row) */}
        <g data-el="nc-ring"
           transform={`translate(${LIST_X + LIST_W - 25} ${LIST_Y + NC_ROW_IDX * ROW_H + ROW_H / 2})`}>
          <circle r="9" fill="#ef4444" fillOpacity="0.2" />
          <circle r="5" fill="#ef4444" />
          <path d="M -1.5 -2 L -1.5 1 M -1.5 2 L -1.5 3"
                stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* CAPA chip — position owned by GSAP (see CAPA_X / CAPA_Y above) */}
        <g data-el="capa-chip">
          <rect x="0" y="-9" width="56" height="18" rx="9"
                fill="var(--surface, #ffffff)"
                stroke="var(--accent-1)" strokeOpacity="0.7" strokeWidth="1" />
          <circle cx="9" cy="0" r="2.6" fill="var(--accent-1)" />
          <text x="16" y="3.2"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                fontSize="8.5" fontWeight="700"
                fill="var(--text-primary)" fillOpacity="0.9">
            CAPA·OK
          </text>
        </g>
      </g>

      {/* ── Pass-rate ring (bottom-right) ───────────────────── */}
      <g transform={`translate(${RING_CX} ${RING_CY})`}>
        {/* track */}
        <circle r={RING_R} fill="none"
                stroke="var(--text-primary)" strokeOpacity="0.15" strokeWidth="5" />
        {/* progress */}
        <circle
          data-el="ring-progress"
          r={RING_R} fill="none"
          stroke="var(--accent-1)" strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={`0 ${RING_C}`}
          transform="rotate(-90)"
        />
        {/* percent label */}
        <text data-el="ring-label"
              x="0" y="3" textAnchor="middle"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
              fontSize="12" fontWeight="700"
              fill="var(--text-primary)" fillOpacity="0.9">
          0%
        </text>
      </g>
      {/* Pass-rate caption (below ring, clear of the circle) */}
      <text x={RING_CX} y={RING_CY + RING_R + 16}
            textAnchor="middle"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
            fontSize="7" fontWeight="700"
            fill="var(--text-primary)" fillOpacity="0.6"
            letterSpacing="0.16em">
        PASS RATE
      </text>
    </svg>
  );
}

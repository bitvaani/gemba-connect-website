"use client";

/* ════════════════════════════════════════════════════════════════════
   SCENE · PTS (Price Tracking System)
   A live price-intelligence terminal. A trend chart draws left-to-
   right with an area fade, a tracing dot rides the latest point,
   and the SKU price ticks upward. Two competitor chips slide in for
   context — one higher, one nearby. A green "BEST PRICE" stamp
   confirms the margin position. ~6.2s loop.

   Theme-aware via CSS vars. Honors prefers-reduced-motion.
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import { gsap } from "@/app/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/app/hooks/useIsomorphicLayoutEffect";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

/* ── Chart geometry ─────────────────────────────────────────── */

const CARD_X = 16;
const CARD_Y = 16;
const CARD_W = 288;
const CARD_H = 116;

const CHART_X0 = 28;
const CHART_X1 = 292;
const CHART_Y_TOP = 48;
const CHART_Y_BOT = 116;

// 9 points — upward trending with realistic dips
const POINTS: Array<[number, number]> = [
  [CHART_X0,        102],
  [CHART_X0 + 33,    94],
  [CHART_X0 + 66,    98],
  [CHART_X0 + 99,    82],
  [CHART_X0 + 132,   88],
  [CHART_X0 + 165,   70],
  [CHART_X0 + 198,   74],
  [CHART_X0 + 231,   58],
  [CHART_X1,         52],
];

const LINE_D =
  "M " + POINTS.map(([x, y]) => `${x} ${y}`).join(" L ");
const AREA_D =
  LINE_D + ` L ${CHART_X1} ${CHART_Y_BOT} L ${CHART_X0} ${CHART_Y_BOT} Z`;

export default function ScenePTS() {
  const root = useRef<SVGSVGElement>(null);
  const reduced = usePrefersReducedMotion();

  useIsomorphicLayoutEffect(() => {
    if (!root.current || reduced) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);

      const chartMask   = q("[data-el='chart-mask']")[0] as unknown as SVGRectElement;
      const tracerDot   = q("[data-el='tracer-dot']");
      const tracerRing  = q("[data-el='tracer-ring']");
      const priceText   = q("[data-el='price-text']")[0] as unknown as SVGTextElement;
      const trendBadge  = q("[data-el='trend-badge']");
      const compA       = q("[data-el='comp-a']");
      const compB       = q("[data-el='comp-b']");
      const bestChip    = q("[data-el='best-chip']");

      // State driven by GSAP for smooth number tick
      const state = { price: 1240 };

      // ── Initial positions ─────────────────────────────────
      gsap.set(chartMask, { attr: { width: 0 } });
      gsap.set(tracerDot,  { opacity: 0, scale: 0, transformOrigin: "50% 50%" });
      gsap.set(tracerRing, { opacity: 0, scale: 0, transformOrigin: "50% 50%" });
      gsap.set(trendBadge, { opacity: 0, y: -4 });
      gsap.set(compA,      { opacity: 0, x: -20 });
      gsap.set(compB,      { opacity: 0, x: -20 });
      gsap.set(bestChip,   { opacity: 0, scale: 0.7, transformOrigin: "50% 50%" });

      const lastX = POINTS[POINTS.length - 1][0];
      const lastY = POINTS[POINTS.length - 1][1];

      // ── Timeline ──────────────────────────────────────────
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.8 });

      // 1. Chart draws in
      tl.to(chartMask, {
        attr: { width: CARD_W - 4 },
        duration: 1.6,
        ease: "power2.out",
      }, 0.15);

      // 2. Price ticks up during the draw
      tl.to(state, {
        price: 1285,
        duration: 1.6,
        ease: "power2.out",
        onUpdate: () => {
          if (priceText) priceText.textContent = `₹ ${Math.round(state.price).toLocaleString("en-IN")}`;
        },
      }, 0.15);

      // 3. Trend badge fades in
      tl.to(trendBadge, {
        opacity: 1, y: 0,
        duration: 0.35, ease: "power2.out",
      }, 1.4);

      // 4. Tracer dot lands at the latest point
      tl.set([tracerDot, tracerRing], { x: lastX, y: lastY });
      tl.to(tracerDot, {
        opacity: 1, scale: 1,
        duration: 0.3, ease: "back.out(2)",
      }, 1.55);
      tl.to(tracerRing, {
        opacity: 0.5, scale: 1,
        duration: 0.3, ease: "power2.out",
      }, 1.55);

      // Tracer ring pulse
      tl.to(tracerRing, {
        scale: 2.2, opacity: 0,
        duration: 1.1, ease: "power2.out",
        repeat: 2,
      }, 1.9);

      // 5. Competitor rows slide in
      tl.to(compA, {
        opacity: 1, x: 0,
        duration: 0.45, ease: "power3.out",
      }, 2.1);
      tl.to(compB, {
        opacity: 1, x: 0,
        duration: 0.45, ease: "power3.out",
      }, 2.35);

      // 6. BEST PRICE chip stamps in
      tl.to(bestChip, {
        opacity: 1, scale: 1,
        duration: 0.4, ease: "back.out(2.2)",
      }, 3.05);

      // Hold the state, then gracefully reset for next loop
      tl.to({}, { duration: 1.4 }); // dwell

      tl.to([tracerDot, compA, compB, bestChip, trendBadge], {
        opacity: 0,
        duration: 0.4, ease: "power2.in",
      }, "+=0.0");
      tl.set(chartMask, { attr: { width: 0 } });
      tl.set(state, { price: 1240, onComplete: () => {
        if (priceText) priceText.textContent = `₹ ${(1240).toLocaleString("en-IN")}`;
      }});
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <svg
      ref={root}
      viewBox="0 0 320 260"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Price tracking dashboard animation"
      style={{ display: "block" }}
    >
      <defs>
        {/* Tinted card background */}
        <linearGradient id="pts-card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="var(--accent-1)" stopOpacity="0.10" />
          <stop offset="100%" stopColor="var(--accent-1)" stopOpacity="0.04" />
        </linearGradient>

        {/* Area fill beneath the line */}
        <linearGradient id="pts-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="var(--accent-1)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--accent-1)" stopOpacity="0.02" />
        </linearGradient>

        <clipPath id="pts-chart-clip">
          <rect data-el="chart-mask" x={CARD_X + 2} y={CHART_Y_TOP - 6} width={0} height={CHART_Y_BOT - CHART_Y_TOP + 10} />
        </clipPath>
      </defs>

      {/* ═══ Chart card ═══════════════════════════════════════ */}
      <g>
        <rect
          x={CARD_X} y={CARD_Y} width={CARD_W} height={CARD_H} rx="14"
          fill="url(#pts-card)"
          stroke="var(--accent-1)" strokeOpacity="0.18" strokeWidth="1"
        />

        {/* Header row: SKU label + trend badge */}
        <text
          x={CARD_X + 14} y={CARD_Y + 20}
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          fontSize="9" letterSpacing="1.2"
          fill="var(--text-primary)" fillOpacity="0.55"
        >
          SKU-A21 · MARKET PRICE
        </text>

        {/* Price number — lives inside the card, right-aligned */}
        <text
          data-el="price-text"
          x={CARD_X + CARD_W - 14} y={CARD_Y + 22}
          textAnchor="end"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          fontSize="13" fontWeight="700"
          fill="var(--text-primary)" fillOpacity="0.92"
        >
          ₹ 1,240
        </text>

        {/* Baseline gridline */}
        <line
          x1={CHART_X0} x2={CHART_X1}
          y1={CHART_Y_BOT - 2} y2={CHART_Y_BOT - 2}
          stroke="var(--text-primary)" strokeOpacity="0.06" strokeWidth="1"
        />

        {/* Chart (area + line), clipped by the mask rect */}
        <g clipPath="url(#pts-chart-clip)">
          <path d={AREA_D} fill="url(#pts-area)" />
          <path
            d={LINE_D}
            fill="none"
            stroke="var(--accent-1)" strokeOpacity="0.95"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Tracer dot + pulse ring — sits on the last data point */}
        <g>
          <circle data-el="tracer-ring" r="7" fill="none"
                  stroke="var(--accent-1)" strokeWidth="1.4" />
          <circle data-el="tracer-dot" r="3.4" fill="var(--accent-1)" />
        </g>

        {/* Trend ↑ badge (top-right above price band area) */}
        <g data-el="trend-badge" transform={`translate(${CARD_X + CARD_W - 90} ${CARD_Y + 38})`}>
          <rect x="0" y="0" width="42" height="14" rx="7"
                fill="#22c55e" fillOpacity="0.14"
                stroke="#22c55e" strokeOpacity="0.55" strokeWidth="1" />
          <path d="M 7 9 L 10 5 L 13 9" fill="none"
                stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="17" y="10.5"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                fontSize="8" fontWeight="700"
                fill="#22c55e">
            +3.6%
          </text>
        </g>
      </g>

      {/* ═══ Competitor rows ═════════════════════════════════ */}
      <g data-el="comp-a" transform="translate(16 152)">
        <rect x="0" y="0" width="140" height="26" rx="13"
              fill="var(--surface, #ffffff)"
              stroke="var(--accent-1)" strokeOpacity="0.25" strokeWidth="1" />
        <circle cx="14" cy="13" r="4" fill="var(--accent-1)" fillOpacity="0.25" />
        <text x="14" y="16" textAnchor="middle"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              fontSize="7" fontWeight="700"
              fill="var(--accent-1)">A</text>
        <text x="26" y="16.5"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              fontSize="9"
              fill="var(--text-primary)" fillOpacity="0.65">
          COMP-A
        </text>
        <text x="128" y="16.5" textAnchor="end"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              fontSize="9.5" fontWeight="700"
              fill="var(--text-primary)" fillOpacity="0.88">
          ₹ 1,320
        </text>
        {/* ↑ arrow */}
        <path d="M 132 12 L 135 8 L 138 12" fill="none"
              stroke="#ef4444" strokeOpacity="0.8" strokeWidth="1.2"
              strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <g data-el="comp-b" transform="translate(164 152)">
        <rect x="0" y="0" width="140" height="26" rx="13"
              fill="var(--surface, #ffffff)"
              stroke="var(--accent-1)" strokeOpacity="0.25" strokeWidth="1" />
        <circle cx="14" cy="13" r="4" fill="var(--accent-1)" fillOpacity="0.25" />
        <text x="14" y="16" textAnchor="middle"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              fontSize="7" fontWeight="700"
              fill="var(--accent-1)">B</text>
        <text x="26" y="16.5"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              fontSize="9"
              fill="var(--text-primary)" fillOpacity="0.65">
          COMP-B
        </text>
        <text x="128" y="16.5" textAnchor="end"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              fontSize="9.5" fontWeight="700"
              fill="var(--text-primary)" fillOpacity="0.88">
          ₹ 1,260
        </text>
        {/* ≈ near */}
        <path d="M 132 12 L 138 12" fill="none"
              stroke="var(--text-primary)" strokeOpacity="0.4" strokeWidth="1.2"
              strokeLinecap="round" />
      </g>

      {/* ═══ BEST PRICE stamp (bottom) ═══════════════════════ */}
      <g data-el="best-chip" transform="translate(160 218)">
        <rect x="-86" y="-12" width="172" height="24" rx="12"
              fill="var(--surface, #ffffff)"
              stroke="#22c55e" strokeOpacity="0.6" strokeWidth="1.2" />
        <circle cx="-72" cy="0" r="3.2" fill="#22c55e" />
        <path d="M -73.5 0 L -72.5 1 L -70.5 -1.2"
              fill="none" stroke="var(--surface, #ffffff)"
              strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="-64" y="3.6"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              fontSize="9" fontWeight="700"
              fill="var(--text-primary)" fillOpacity="0.92">
          BEST PRICE · MARGIN +12%
        </text>
      </g>
    </svg>
  );
}

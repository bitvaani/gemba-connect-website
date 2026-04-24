"use client";

/* ════════════════════════════════════════════════════════════════════
   SCENE · FTS (Fleet Tracking System)
   A live map-terminal view. A dashed route draws from origin to
   destination, a truck glides along it leaving a trail, the GPS pin
   drops at the destination with a radar ping, and an ETA chip ticks
   down. A speed/driver telemetry strip underlines the card.
   ~6.2s loop.

   Theme-aware via CSS vars. Honors prefers-reduced-motion.
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import { gsap } from "@/app/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/app/hooks/useIsomorphicLayoutEffect";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

/* Map card geometry */
const CARD_X = 16;
const CARD_Y = 16;
const CARD_W = 288;
const CARD_H = 150;

// Route: origin (left) → waypoint → destination (right). Gentle curves.
const ROUTE_D =
  "M 40 130 Q 90 60 150 78 T 280 46";

// Start & end anchors (must match the path endpoints for the pins)
const ORIGIN = { x: 40, y: 130 };
const DEST   = { x: 280, y: 46 };

export default function SceneFTS() {
  const root = useRef<SVGSVGElement>(null);
  const reduced = usePrefersReducedMotion();

  useIsomorphicLayoutEffect(() => {
    if (!root.current || reduced) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);

      const route     = q("[data-el='route']")[0] as unknown as SVGPathElement;
      const trail     = q("[data-el='trail']")[0] as unknown as SVGPathElement;
      const truck     = q("[data-el='truck']");
      const destPin   = q("[data-el='dest-pin']");
      const destRing  = q("[data-el='dest-ring']");
      const destDot   = q("[data-el='dest-dot']");
      const etaChip   = q("[data-el='eta-chip']");
      const etaText   = q("[data-el='eta-text']")[0] as unknown as SVGTextElement;
      const speedText = q("[data-el='speed-text']")[0] as unknown as SVGTextElement;
      const distBar   = q("[data-el='dist-bar']")[0] as unknown as SVGRectElement;
      const distPct   = q("[data-el='dist-pct']")[0] as unknown as SVGTextElement;

      const routeLen = route.getTotalLength();

      // ── Initial state ─────────────────────────────────────
      // Route drawn dashed; trail fills in as truck advances.
      gsap.set(route, {
        strokeDasharray: "4 6",
        strokeDashoffset: 0,
        opacity: 0.55,
      });
      gsap.set(trail, {
        strokeDasharray: `0 ${routeLen}`,
      });
      // Place truck at origin
      const p0 = route.getPointAtLength(0);
      gsap.set(truck, { x: p0.x, y: p0.y, rotation: 0, transformOrigin: "50% 50%" });

      gsap.set(destPin,  { opacity: 0, y: -14 });
      gsap.set(destRing, { opacity: 0, scale: 0.2, transformOrigin: "50% 50%" });
      gsap.set(destDot,  { scale: 0, transformOrigin: "50% 50%" });
      gsap.set(etaChip,  { opacity: 0, y: 6 });
      gsap.set(distBar,  { attr: { width: 0 } });

      const state = { progress: 0, eta: 42, speed: 0 };

      // ── Timeline ──────────────────────────────────────────
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.8 });

      // 1. ETA chip & speed come alive
      tl.to(etaChip, {
        opacity: 1, y: 0,
        duration: 0.35, ease: "power2.out",
      }, 0.1);

      tl.to(state, {
        speed: 62,
        duration: 0.5, ease: "power2.out",
        onUpdate: () => {
          if (speedText) speedText.textContent = `${Math.round(state.speed)} km/h`;
        },
      }, 0.2);

      // 2. Truck traverses the route; trail fills in; distance bar grows
      tl.to(state, {
        progress: 1,
        duration: 3.4,
        ease: "none",
        onUpdate: () => {
          const len = state.progress * routeLen;
          const pt = route.getPointAtLength(len);
          const ahead = route.getPointAtLength(Math.min(len + 1, routeLen));
          const angle = Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * (180 / Math.PI);
          gsap.set(truck, { x: pt.x, y: pt.y, rotation: angle });
          gsap.set(trail, { strokeDasharray: `${len} ${routeLen}` });

          // distance bar 0 → 76 px
          if (distBar) distBar.setAttribute("width", String(state.progress * 76));
          if (distPct) distPct.textContent = `${Math.round(state.progress * 100)}%`;
        },
      }, 0.4);

      // 3. ETA counts down in parallel with the drive
      tl.to(state, {
        eta: 4,
        duration: 3.4,
        ease: "none",
        onUpdate: () => {
          if (etaText) etaText.textContent = `ETA ${Math.max(0, Math.round(state.eta))} min`;
        },
      }, 0.4);

      // 4. Destination pin drops + radar ring pings
      tl.to(destPin, {
        opacity: 1, y: 0,
        duration: 0.4, ease: "back.out(2.4)",
      }, 3.4);
      tl.to(destDot, {
        scale: 1,
        duration: 0.3, ease: "back.out(2.2)",
      }, 3.55);
      tl.to(destRing, {
        opacity: 0.55, scale: 1,
        duration: 0.3, ease: "power2.out",
      }, 3.55);
      tl.to(destRing, {
        scale: 2.6, opacity: 0,
        duration: 1.2, ease: "power2.out",
        repeat: 1,
      }, 3.8);

      // 5. ETA flips to ARRIVED
      tl.call(() => {
        if (etaText) etaText.textContent = "ARRIVED";
      }, [], 3.9);

      // Dwell, then reset for next loop
      tl.to({}, { duration: 1.4 });
      tl.to([etaChip, destPin, destRing], {
        opacity: 0,
        duration: 0.4, ease: "power2.in",
      });
      tl.set(trail, { strokeDasharray: `0 ${routeLen}` });
      tl.set(truck, { x: p0.x, y: p0.y, rotation: 0 });
      tl.set(state, {
        progress: 0, eta: 42, speed: 0,
        onComplete: () => {
          if (etaText) etaText.textContent = "ETA 42 min";
          if (speedText) speedText.textContent = "0 km/h";
          if (distBar) distBar.setAttribute("width", "0");
          if (distPct) distPct.textContent = "0%";
        },
      });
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
      aria-label="Fleet tracking dashboard animation"
      style={{ display: "block" }}
    >
      <defs>
        <linearGradient id="fts-card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="var(--accent-1)" stopOpacity="0.10" />
          <stop offset="100%" stopColor="var(--accent-1)" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      {/* ═══ Map card ═════════════════════════════════════════ */}
      <g>
        <rect
          x={CARD_X} y={CARD_Y} width={CARD_W} height={CARD_H} rx="14"
          fill="url(#fts-card)"
          stroke="var(--accent-1)" strokeOpacity="0.18" strokeWidth="1"
        />

        {/* Subtle map grid */}
        <g opacity="0.08" stroke="var(--text-primary)" strokeWidth="1">
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={`h${i}`}
                  x1={CARD_X + 4} y1={CARD_Y + 26 + i * 26}
                  x2={CARD_X + CARD_W - 4} y2={CARD_Y + 26 + i * 26} />
          ))}
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={`v${i}`}
                  x1={CARD_X + 36 + i * 38} y1={CARD_Y + 6}
                  x2={CARD_X + 36 + i * 38} y2={CARD_Y + CARD_H - 6} />
          ))}
        </g>

        {/* Top-left label */}
        <text
          x={CARD_X + 14} y={CARD_Y + 20}
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          fontSize="9" letterSpacing="1.2"
          fill="var(--text-primary)" fillOpacity="0.55"
        >
          TRK-17 · LIVE
        </text>
        <circle cx={CARD_X + CARD_W - 18} cy={CARD_Y + 17} r="3" fill="#22c55e">
          <animate attributeName="opacity" values="1;0.3;1" dur="1.4s" repeatCount="indefinite" />
        </circle>

        {/* Origin pin */}
        <g transform={`translate(${ORIGIN.x} ${ORIGIN.y})`}>
          <circle r="5" fill="var(--surface, #ffffff)"
                  stroke="var(--accent-1)" strokeWidth="1.6" />
          <circle r="2" fill="var(--accent-1)" />
        </g>

        {/* Route (dashed guide) */}
        <path data-el="route"
              d={ROUTE_D}
              fill="none"
              stroke="var(--accent-1)" strokeOpacity="0.5"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round" />

        {/* Trail (solid, fills in as truck advances) */}
        <path data-el="trail"
              d={ROUTE_D}
              fill="none"
              stroke="var(--accent-1)"
              strokeOpacity="0.95"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round" />

        {/* Destination pin */}
        <g data-el="dest-pin" transform={`translate(${DEST.x} ${DEST.y})`}>
          <circle data-el="dest-ring" r="8" fill="none"
                  stroke="#22c55e" strokeWidth="1.6" />
          <path d="M 0 -10 C -6 -10 -6 -2 0 4 C 6 -2 6 -10 0 -10 Z"
                fill="#22c55e" />
          <circle data-el="dest-dot" cx="0" cy="-6" r="2.2" fill="var(--surface, #ffffff)" />
        </g>

        {/* Truck — flat SVG glyph, rotated along the path */}
        <g data-el="truck">
          <g transform="translate(-10 -6)">
            {/* cargo box */}
            <rect x="0" y="0" width="14" height="10" rx="1.5"
                  fill="var(--text-primary)" fillOpacity="0.85" />
            {/* cab */}
            <rect x="14" y="2" width="6" height="8" rx="1.2"
                  fill="var(--accent-1)" fillOpacity="0.95" />
            {/* window */}
            <rect x="15" y="3.2" width="3" height="3" rx="0.6"
                  fill="var(--surface, #ffffff)" fillOpacity="0.55" />
            {/* wheels */}
            <circle cx="3.5"  cy="10.5" r="1.6" fill="var(--text-primary)" />
            <circle cx="10.5" cy="10.5" r="1.6" fill="var(--text-primary)" />
            <circle cx="17"   cy="10.5" r="1.6" fill="var(--text-primary)" />
          </g>
        </g>

        {/* ETA chip (floating inside card, top-right) */}
        <g data-el="eta-chip" transform={`translate(${CARD_X + CARD_W - 78} ${CARD_Y + 36})`}>
          <rect x="0" y="0" width="68" height="20" rx="10"
                fill="var(--surface, #ffffff)"
                stroke="var(--accent-1)" strokeOpacity="0.45" strokeWidth="1" />
          <circle cx="10" cy="10" r="2.6" fill="#22c55e" />
          <text data-el="eta-text"
                x="18" y="13.5"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                fontSize="9" fontWeight="700"
                fill="var(--text-primary)" fillOpacity="0.9">
            ETA 42 min
          </text>
        </g>
      </g>

      {/* ═══ Telemetry strip ═════════════════════════════════ */}
      <g transform="translate(16 180)">
        <rect x="0" y="0" width={CARD_W} height="60" rx="12"
              fill="var(--surface, #ffffff)"
              stroke="var(--accent-1)" strokeOpacity="0.22" strokeWidth="1" />

        {/* Speed */}
        <text x="16" y="18"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              fontSize="8" letterSpacing="1"
              fill="var(--text-primary)" fillOpacity="0.5">
          SPEED
        </text>
        <text data-el="speed-text"
              x="16" y="36"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              fontSize="13" fontWeight="700"
              fill="var(--text-primary)" fillOpacity="0.92">
          0 km/h
        </text>

        {/* Driver */}
        <text x="96" y="18"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              fontSize="8" letterSpacing="1"
              fill="var(--text-primary)" fillOpacity="0.5">
          DRIVER
        </text>
        <circle cx="102" cy="34" r="5"
                fill="var(--accent-1)" fillOpacity="0.2" />
        <text x="102" y="37" textAnchor="middle"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              fontSize="7" fontWeight="700"
              fill="var(--accent-1)">RK</text>
        <text x="112" y="37"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              fontSize="10"
              fill="var(--text-primary)" fillOpacity="0.85">
          Rohit K.
        </text>

        {/* Distance progress */}
        <text x="196" y="18"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              fontSize="8" letterSpacing="1"
              fill="var(--text-primary)" fillOpacity="0.5">
          ROUTE
        </text>
        <rect x="196" y="30" width="76" height="6" rx="3"
              fill="var(--text-primary)" fillOpacity="0.08" />
        <rect data-el="dist-bar"
              x="196" y="30" width="0" height="6" rx="3"
              fill="var(--accent-1)" />
        {/* Percentage label tucked above the bar, right-aligned */}
        <text data-el="dist-pct"
              x="272" y="18" textAnchor="end"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
              fontSize="9" fontWeight="700"
              fill="var(--accent-1)">
          0%
        </text>
      </g>
    </svg>
  );
}

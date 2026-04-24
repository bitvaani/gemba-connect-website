"use client";

/* ════════════════════════════════════════════════════════════════════
   SCENE · CRM
   A three-stage pipeline (Lead → Quote → Won). A deal card advances
   across the board: fades into "Lead", slides to "Quote", slides to
   "Won" where a ₹ badge pops. Meanwhile a fresh Lead card fades in
   behind so the pipeline never empties. ~5.4s loop.

   Theme-aware via CSS vars. Honors prefers-reduced-motion.
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import { gsap } from "@/app/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/app/hooks/useIsomorphicLayoutEffect";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

/* Column X-centers in the 320-wide canvas.
   Columns are 86 wide, cards 72 wide (7 px gutter inside each col). */
const COL_X = [60, 160, 260];
const CARD_Y = 118;       // resting Y of the hero card
const CARD_W = 72;
const CARD_H = 54;

export default function SceneCRM() {
  const root = useRef<SVGSVGElement>(null);
  const reduced = usePrefersReducedMotion();

  useIsomorphicLayoutEffect(() => {
    if (!root.current || reduced) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);

      const hero      = q("[data-el='card-hero']");        // the advancing card
      const followup  = q("[data-el='card-followup']");    // next card, fades in behind
      const won       = q("[data-el='won-badge']");        // ₹ pop on arrival
      const colPulse  = q("[data-el='col-pulse']");        // active-column tint
      const progress  = q("[data-el='progress']");         // bottom progress bar

      // Baselines
      gsap.set(hero,     { x: COL_X[0], y: CARD_Y });
      gsap.set(followup, { x: COL_X[0], y: CARD_Y, opacity: 0 });
      gsap.set(won,      { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" });
      gsap.set(colPulse, { x: COL_X[0], opacity: 0.0 });
      gsap.set(progress, { scaleX: 0, transformOrigin: "0% 50%" });

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.5,
        defaults: { ease: "power2.inOut" },
      });

      // ── Stage 1 · Lead settles ────────────────────────────
      tl.fromTo(hero,
          { opacity: 0, y: CARD_Y - 14 },
          { opacity: 1, y: CARD_Y, duration: 0.5 }, 0)
        .to(colPulse, { x: COL_X[0], opacity: 0.5, duration: 0.3 }, 0)
        .to(progress, { scaleX: 0.33, duration: 0.5 }, 0)

        // ── Stage 2 · Lead → Quote ──────────────────────────
        .to(colPulse, { opacity: 0, duration: 0.2 }, 1.0)
        .to(hero,     { x: COL_X[1], duration: 0.7, ease: "power2.inOut" }, 1.1)
        .to(colPulse, { x: COL_X[1], opacity: 0.5, duration: 0.3 }, 1.5)
        .to(progress, { scaleX: 0.66, duration: 0.6 }, 1.2)
        // follow-up lead fades in behind
        .fromTo(followup,
          { opacity: 0, y: CARD_Y - 14 },
          { opacity: 1, y: CARD_Y, duration: 0.5 }, 1.4)

        // ── Stage 3 · Quote → Won ───────────────────────────
        .to(colPulse, { opacity: 0, duration: 0.2 }, 2.3)
        .to(hero,     { x: COL_X[2], duration: 0.7, ease: "power2.inOut" }, 2.4)
        .to(colPulse, { x: COL_X[2], opacity: 0.55, duration: 0.3 }, 2.8)
        .to(progress, { scaleX: 1.0, duration: 0.6 }, 2.5)

        // ── Won pop ─────────────────────────────────────────
        .to(won, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2.2)" }, 3.0)
        .to(hero, { y: CARD_Y - 4, duration: 0.2, yoyo: true, repeat: 1, ease: "sine.inOut" }, 3.05)
        .to(won, { opacity: 0, duration: 0.3 }, 3.9)

        // ── Reset ───────────────────────────────────────────
        .to(hero, { opacity: 0, duration: 0.35 }, 4.1)
        .to(colPulse, { opacity: 0, duration: 0.3 }, 4.1)
        .to(progress, { scaleX: 0, duration: 0.4 }, 4.3)
        // promote the follow-up into the hero slot
        .set(hero, { x: COL_X[0], y: CARD_Y, opacity: 0 }, 4.55)
        .set(followup, { opacity: 0 }, 4.55);

    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <svg
      ref={root}
      viewBox="0 0 320 260"
      className="w-full h-full"
      role="img"
      aria-label="CRM pipeline: deal card advancing from lead to quote to won"
    >
      <defs>
        <linearGradient id="crm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"  stopColor="var(--accent-1)" stopOpacity="0.14" />
          <stop offset="100%" stopColor="var(--accent-1)" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id="crm-card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="var(--accent-1)" stopOpacity="1" />
          <stop offset="100%" stopColor="var(--accent-1)" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id="crm-card-ghost" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="var(--accent-1)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--accent-1)" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* Tinted surface */}
      <rect x="0" y="0" width="320" height="260" rx="20" fill="url(#crm-bg)" />

      {/* ── Board frame ────────────────────────────────────── */}
      <rect x="18" y="46" width="284" height="176" rx="10"
            fill="none"
            stroke="var(--text-primary)" strokeOpacity="0.28" strokeWidth="1.2" />

      {/* Column dividers */}
      <line x1="112" y1="56"  x2="112" y2="212"
            stroke="var(--text-primary)" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="208" y1="56"  x2="208" y2="212"
            stroke="var(--text-primary)" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 3" />

      {/* Active-column pulse (underlay, centered on card) */}
      <rect data-el="col-pulse"
            x={-45} y="58" width="90" height="152" rx="8"
            fill="var(--accent-1)" fillOpacity="0.18" />

      {/* Column headers */}
      <g fontFamily="ui-sans-serif, system-ui, sans-serif"
         fontSize="10" fontWeight="600"
         fill="var(--text-primary)" fillOpacity="0.7"
         textAnchor="middle">
        <text x={COL_X[0]} y="72">LEAD</text>
        <text x={COL_X[1]} y="72">QUOTE</text>
        <text x={COL_X[2]} y="72">WON</text>
      </g>

      {/* Header rules */}
      <g stroke="var(--accent-1)" strokeOpacity="0.5" strokeWidth="1.4" strokeLinecap="round">
        <line x1={COL_X[0] - 14} y1="80" x2={COL_X[0] + 14} y2="80" />
        <line x1={COL_X[1] - 14} y1="80" x2={COL_X[1] + 14} y2="80" />
        <line x1={COL_X[2] - 14} y1="80" x2={COL_X[2] + 14} y2="80" />
      </g>

      {/* Background "ghost" cards (existing pipeline depth) */}
      <g>
        {/* LEAD column: one ghost below hero */}
        <GhostCard cx={COL_X[0]} cy={CARD_Y + 66} />
        {/* QUOTE column: one ghost below */}
        <GhostCard cx={COL_X[1]} cy={CARD_Y + 66} />
        {/* WON column: one past win below */}
        <GhostCard cx={COL_X[2]} cy={CARD_Y + 66} />
      </g>

      {/* Follow-up card (fades in while hero moves) */}
      <g data-el="card-followup">
        <DealCard ghost />
      </g>

      {/* Hero card (the one advancing) */}
      <g data-el="card-hero">
        <DealCard />
        {/* Won badge — pops when hero reaches WON column */}
        <g data-el="won-badge" transform={`translate(${CARD_W / 2 - 2} ${-CARD_H / 2 + 10})`}>
          <circle r="11"
                  fill="var(--surface, #ffffff)"
                  stroke="var(--accent-1)" strokeOpacity="0.9" strokeWidth="1.4" />
          <text x="0" y="3.6" textAnchor="middle"
                fontSize="11" fontWeight="700"
                fill="var(--accent-1)"
                fontFamily="ui-sans-serif, system-ui, sans-serif">₹</text>
        </g>
      </g>

      {/* Bottom progress strip */}
      <g>
        <rect x="40" y="232" width="240" height="4" rx="2"
              fill="var(--text-primary)" fillOpacity="0.1" />
        <rect data-el="progress"
              x="40" y="232" width="240" height="4" rx="2"
              fill="var(--accent-1)" fillOpacity="0.9" />
      </g>
    </svg>
  );
}

/* ── Card building blocks ─────────────────────────────── */

function DealCard({ ghost = false }: { ghost?: boolean }) {
  // Centered at (0,0); the group's transform moves it into a column.
  const half = CARD_W / 2;
  const topY = -CARD_H / 2;
  return (
    <g>
      {/* card body */}
      <rect x={-half} y={topY} width={CARD_W} height={CARD_H} rx="6"
            fill={ghost ? "url(#crm-card-ghost)" : "url(#crm-card)"} />
      {/* avatar circle */}
      <circle cx={-half + 12} cy={topY + 14} r="5"
              fill="white" fillOpacity="0.85" />
      {/* text bars */}
      <rect x={-half + 22} y={topY + 10} width="36" height="4" rx="2"
            fill="white" fillOpacity="0.85" />
      <rect x={-half + 22} y={topY + 18} width="24" height="3" rx="1.5"
            fill="white" fillOpacity="0.55" />
      {/* amount */}
      <rect x={-half + 10} y={topY + 32} width="30" height="5" rx="2"
            fill="white" fillOpacity="0.9" />
      {/* status dot */}
      <circle cx={half - 10} cy={topY + 36} r="3" fill="white" fillOpacity="0.85" />
    </g>
  );
}

function GhostCard({ cx, cy }: { cx: number; cy: number }) {
  const half = CARD_W / 2;
  const topY = cy - CARD_H / 2;
  return (
    <g opacity="0.28">
      <rect x={cx - half} y={topY} width={CARD_W} height={CARD_H} rx="6"
            fill="var(--text-primary)" fillOpacity="0.2" />
      <rect x={cx - half + 10} y={topY + 10} width="36" height="4" rx="2"
            fill="var(--text-primary)" fillOpacity="0.4" />
      <rect x={cx - half + 10} y={topY + 20} width="24" height="3" rx="1.5"
            fill="var(--text-primary)" fillOpacity="0.3" />
    </g>
  );
}

                                   "use client";

/* ════════════════════════════════════════════════════════════════════
   SCENE · 3PL
   A multi-tenant sort hub. Parcels enter from the left on a conveyor,
   each carries a client-colored tag. A sorter diverts them up, left or
   down into one of three branded lanes. Client totals tick up as each
   parcel lands. ~5.6s loop.

   Theme-aware via CSS vars. Honors prefers-reduced-motion.
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import { gsap } from "@/app/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/app/hooks/useIsomorphicLayoutEffect";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

/* Three client lanes — color-coded, named A/B/C.
   Colors are fixed chips so the scene reads as "multi-tenant" even
   when --accent-1 changes across themes. */
const CLIENTS = [
  { id: "A", color: "#f59e0b", label: "CLIENT A", y: 78  }, // top lane
  { id: "B", color: "#22c55e", label: "CLIENT B", y: 130 }, // mid lane (inline)
  { id: "C", color: "#6366f1", label: "CLIENT C", y: 182 }, // bottom lane
];

// Conveyor geometry
const BELT_Y      = 130;          // main belt Y (aligns with CLIENT B)
const SORTER_X    = 168;          // decision point
const LANE_END_X  = 228;          // where parcels finally rest on each lane
const SPAWN_X     = 46;           // just inside the left roller

export default function Scene3PL() {
  const root = useRef<SVGSVGElement>(null);
  const reduced = usePrefersReducedMotion();

  useIsomorphicLayoutEffect(() => {
    if (!root.current || reduced) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);

      const parcel      = q("[data-el='parcel']");
      const parcelTag   = q("[data-el='parcel-tag']");
      const sorterArm   = q("[data-el='sorter-arm']");
      const beltDashes  = q("[data-el='belt-dashes']");
      const countA      = q("[data-el='count-A']");
      const countB      = q("[data-el='count-B']");
      const countC      = q("[data-el='count-C']");
      const landings = {
        A: q("[data-el='landing-A']"),
        B: q("[data-el='landing-B']"),
        C: q("[data-el='landing-C']"),
      };

      // Belt scroll — ambient
      gsap.to(beltDashes, {
        x: -14, duration: 1.1, repeat: -1, ease: "none",
      });

      // Initial
      gsap.set(parcel, { x: SPAWN_X, y: BELT_Y });
      gsap.set(sorterArm, { rotation: 0, transformOrigin: "50% 0%" });
      gsap.set(landings.A, { opacity: 0, scale: 0.5, transformOrigin: "50% 50%" });
      gsap.set(landings.B, { opacity: 0, scale: 0.5, transformOrigin: "50% 50%" });
      gsap.set(landings.C, { opacity: 0, scale: 0.5, transformOrigin: "50% 50%" });

      // Running totals
      const totals = { A: 12, B: 18, C: 9 };
      const bump = (k: "A" | "B" | "C") => {
        totals[k] += 1;
        const el = k === "A" ? countA : k === "B" ? countB : countC;
        (el[0] as unknown as SVGTextElement).textContent = String(totals[k]);
      };

      // Sort cycle: A → B → C → repeat
      const order: Array<"A" | "B" | "C"> = ["A", "B", "C"];
      let idx = 0;

      const runCycle = (): gsap.core.Timeline => {
        const key = order[idx % order.length];
        idx += 1;
        const client = CLIENTS.find(c => c.id === key)!;
        const landing = landings[key];

        const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });

        // Paint parcel tag with client color
        (parcelTag[0] as unknown as SVGRectElement).setAttribute("fill", client.color);

        // 1. Travel to sorter
        tl.fromTo(parcel,
          { x: SPAWN_X, y: BELT_Y, opacity: 1 },
          { x: SORTER_X, duration: 0.9, ease: "none" }, 0);

        // 2. Sorter arm flicks in the right direction
        //    A = up (negative rotation), B = straight (no rotation), C = down (positive)
        const arm = key === "A" ? -38 : key === "C" ? 38 : 0;
        tl.to(sorterArm, { rotation: arm, duration: 0.25, ease: "back.out(2)" }, 0.75);

        // 3. Parcel diverts to lane Y
        tl.to(parcel, { y: client.y, duration: 0.4, ease: "power2.out" }, 0.9);

        // 4. Continue to lane end
        tl.to(parcel, { x: LANE_END_X, duration: 0.55, ease: "none" }, 1.3);

        // 5. Arm resets
        tl.to(sorterArm, { rotation: 0, duration: 0.3 }, 1.4);

        // 6. Landing pop + count bump
        tl.to(parcel, { opacity: 0, duration: 0.15 }, 1.85);
        tl.fromTo(landing,
          { opacity: 0, scale: 0.5 },
          { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2.2)",
            onStart: () => bump(key) }, 1.85);
        tl.to(landing, { opacity: 0, duration: 0.35 }, 2.6);

        // 7. Reset parcel to spawn
        tl.set(parcel, { x: SPAWN_X, y: BELT_Y, opacity: 1 }, 2.95);

        return tl;
      };

      // Master loop — three passes then repeat forever
      const master = gsap.timeline({ repeat: -1, repeatDelay: 0.3 });
      master.add(runCycle());
      master.add(runCycle());
      master.add(runCycle());

    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <svg
      ref={root}
      viewBox="0 0 320 260"
      className="w-full h-full"
      role="img"
      aria-label="3PL sort hub: parcels sorted into three client lanes"
    >
      <defs>
        <linearGradient id="pl3-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"  stopColor="var(--accent-1)" stopOpacity="0.14" />
          <stop offset="100%" stopColor="var(--accent-1)" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      {/* Tinted surface */}
      <rect x="0" y="0" width="320" height="260" rx="20" fill="url(#pl3-bg)" />

      {/* ── Belt (left trunk, feeds sorter) ─────────────────── */}
      <g>
        <rect x="30" y={BELT_Y - 12} width="140" height="24" rx="3"
              fill="var(--text-primary)" fillOpacity="0.1" />
        <line x1="30"  y1={BELT_Y - 12} x2="170" y2={BELT_Y - 12}
              stroke="var(--text-primary)" strokeOpacity="0.4" strokeWidth="1.2" />
        <line x1="30"  y1={BELT_Y + 12} x2="170" y2={BELT_Y + 12}
              stroke="var(--text-primary)" strokeOpacity="0.4" strokeWidth="1.2" />

        <g data-el="belt-dashes">
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={i}
                  x1={36 + i * 14} y1={BELT_Y}
                  x2={44 + i * 14} y2={BELT_Y}
                  stroke="var(--text-primary)" strokeOpacity="0.3" strokeWidth="1.3" strokeLinecap="round" />
          ))}
        </g>

        <circle cx="32"  cy={BELT_Y} r="8" fill="var(--text-primary)" fillOpacity="0.3" />
        <circle cx="170" cy={BELT_Y} r="8" fill="var(--text-primary)" fillOpacity="0.3" />
      </g>

      {/* ── Lane rails (top + bottom spurs + center inline) ─── */}
      {CLIENTS.map(c => (
        <g key={c.id}>
          {/* rail line */}
          <line x1={SORTER_X + 2} y1={c.y} x2={LANE_END_X - 10} y2={c.y}
                stroke="var(--text-primary)" strokeOpacity="0.28" strokeWidth="1.3"
                strokeDasharray="3 4" strokeLinecap="round" />
          {/* lane end — client bay */}
          <rect x={LANE_END_X - 10} y={c.y - 14} width="36" height="28" rx="5"
                fill={c.color} fillOpacity="0.14"
                stroke={c.color} strokeOpacity="0.55" strokeWidth="1.2" />
          {/* tenant dot inside bay */}
          <circle cx={LANE_END_X + 2} cy={c.y} r="3" fill={c.color} />
          {/* label + count beside the bay */}
          <text x={LANE_END_X + 32} y={c.y - 2}
                fontFamily="ui-sans-serif, system-ui, sans-serif"
                fontSize="7.5" fontWeight="700"
                fill="var(--text-primary)" fillOpacity="0.8">
            {c.label}
          </text>
          <text x={LANE_END_X + 32} y={c.y + 7}
                fontFamily="ui-monospace, SFMono-Regular, monospace"
                fontSize="8.5" fontWeight="600"
                fill={c.color}>
            <tspan data-el={`count-${c.id}`}>{c.id === "A" ? 12 : c.id === "B" ? 18 : 9}</tspan>
            <tspan fill="var(--text-primary)" fillOpacity="0.5"> pkg</tspan>
          </text>
        </g>
      ))}

      {/* Landing pop circles (one per lane, centered on bay) */}
      {CLIENTS.map(c => (
        <g key={c.id} data-el={`landing-${c.id}`}
           transform={`translate(${LANE_END_X + 2} ${c.y})`}>
          <circle r="12" fill={c.color} fillOpacity="0.3" />
          <circle r="6"  fill={c.color} />
        </g>
      ))}

      {/* ── Sorter arm (pivots at SORTER_X, BELT_Y) ─────────── */}
      <g transform={`translate(${SORTER_X} ${BELT_Y})`}>
        {/* pivot cap */}
        <circle r="5" fill="var(--text-primary)" fillOpacity="0.85" />
        {/* swinging arm */}
        <g data-el="sorter-arm">
          <rect x="-3" y="0" width="6" height="26" rx="2"
                fill="var(--accent-1)" fillOpacity="0.9" />
          <circle cx="0" cy="26" r="3.5" fill="var(--accent-1)" />
        </g>
      </g>

      {/* ── Parcel (animated) ───────────────────────────────── */}
      <g data-el="parcel">
        <rect x="-11" y="-8" width="22" height="16" rx="2.5"
              fill="var(--text-primary)" fillOpacity="0.9" />
        {/* strapping tape */}
        <line x1="-11" y1="0" x2="11" y2="0"
              stroke="var(--surface, #fff)" strokeOpacity="0.35" strokeWidth="1" />
        {/* client tag chip — recolored per cycle */}
        <rect data-el="parcel-tag"
              x="-6" y="-13" width="12" height="4" rx="1"
              fill="#f59e0b" />
      </g>
    </svg>
  );
}

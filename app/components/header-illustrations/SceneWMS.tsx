"use client";

/* ════════════════════════════════════════════════════════════════════
   SCENE · WMS
   A gantry robot on a rail picks a box from the inbound conveyor and
   places it into the correct shelf bin. A short "SKU · OK" chip
   pulses on placement. 4.8s loop, sine easing, ~14 KB.

   Theme-aware: uses CSS vars (--accent-1 / --surface / --text-primary).
   Honors prefers-reduced-motion (renders the final frame, no timeline).
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import { gsap } from "@/app/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/app/hooks/useIsomorphicLayoutEffect";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

export default function SceneWMS() {
  const root = useRef<SVGSVGElement>(null);
  const reduced = usePrefersReducedMotion();

  useIsomorphicLayoutEffect(() => {
    if (!root.current || reduced) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);

      // Rail-travel carriage (X)
      const carriage = q("[data-el='carriage']");
      // Cable + gripper group (Y)
      const lift = q("[data-el='lift']");
      // Cable rect — stays anchored to the rail, stretches as lift descends
      const cable = q("[data-el='cable']");
      // Box being carried (parented to lift while held)
      const box = q("[data-el='box']");
      const boxOnConveyor = q("[data-el='box-conveyor']");
      const boxInBin = q("[data-el='box-placed']");
      const skuChip = q("[data-el='sku-chip']");
      const conveyorDashes = q("[data-el='conveyor-dashes']");
      const queueA = q("[data-el='queue-box-a']");
      const queueB = q("[data-el='queue-box-b']");

      // Initial state
      gsap.set(box, { opacity: 0 });
      gsap.set(boxInBin, { opacity: 0, scale: 0.6, transformOrigin: "50% 100%" });
      gsap.set(skuChip, { opacity: 0, y: 4 });
      gsap.set([queueA, queueB], { x: 0, opacity: 1 });
      // Carriage + box start at the left of the belt (scene-x = 70).
      // Set via GSAP so it owns the transform matrix; the inline
      // transform="translate(70 0)" is only a visual fallback for
      // the first paint before JS hydrates.
      gsap.set(carriage,      { x: 70 });
      gsap.set(boxOnConveyor, { x: 70 });

      // Conveyor belt motion — ambient scroll only
      gsap.to(conveyorDashes, {
        x: -16,
        duration: 1.2,
        repeat: -1,
        ease: "none",
      });

      // Cable base geometry: y=54 → y=96 at rest (42 tall)
      // When lift descends by Δy, cable must extend to 42 + Δy to stay connected.
      const CABLE_REST = 42;

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.4,
        defaults: { ease: "power2.inOut" },
      });

      // ── Pick (carriage + box already at the left) ────────
      tl.to(lift,  { y: 58, duration: 0.55 }, 0)                         // descend
        .to(cable, { attr: { height: CABLE_REST + 58 }, duration: 0.55 }, 0)
        .to(boxOnConveyor, { opacity: 0, duration: 0.01 }, 0.55)
        .to(box,   { opacity: 1, duration: 0.01 }, 0.55)                 // grab
        .to(lift,  { y: 0, duration: 0.5 }, 0.6)                         // raise
        .to(cable, { attr: { height: CABLE_REST }, duration: 0.5 }, 0.6)

        // ── Queue advances one slot (belt flows right→left) ──
        // Both boxes shift by the SAME amount (−34 px pitch) so they
        // travel in lockstep — uniform speed, no visual slip.
        .to([queueA, queueB], { x: -34, duration: 0.4, ease: "power2.out" }, 0.55)
        // Hide the queue briefly, take over the pick-zone slot with
        // boxOnConveyor, then teleport the queue back to home and fade
        // both in — representing a fresh queue entering from upstream.
        .to([queueA, queueB], { opacity: 0, duration: 0.08 }, 0.92)
        .set(boxOnConveyor, { opacity: 1 }, 0.96)
        .set([queueA, queueB], { x: 0 }, 1.0)
        .to([queueA, queueB], { opacity: 1, duration: 0.2 }, 1.02)

        // ── Travel right ──────────────────────────────────
        .to(carriage, { x: 226, duration: 0.9 }, 1.3)

        // ── Place into bin ────────────────────────────────
        .to(lift,  { y: 30, duration: 0.45 }, 2.2)
        .to(cable, { attr: { height: CABLE_REST + 30 }, duration: 0.45 }, 2.2)
        .to(box,   { opacity: 0, duration: 0.01 }, 2.63)
        .to(boxInBin, { opacity: 1, scale: 1, duration: 0.3, ease: "bounce-out" }, 2.63)

        // ── Retract + return to pickup ────────────────────
        .to(lift,  { y: 0, duration: 0.4 }, 3.1)
        .to(cable, { attr: { height: CABLE_REST }, duration: 0.4 }, 3.1)

        // ── SKU stamp (after gripper has cleared the bin) ─
        .to(skuChip, { opacity: 1, y: 0, duration: 0.25 }, 3.55)
        .to(skuChip, { opacity: 0, duration: 0.3 }, 4.35)

        .to(carriage, { x: 70, duration: 0.8 }, 3.55)
        .to(boxInBin, { opacity: 0, duration: 0.3 }, 4.55);

    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <svg
      ref={root}
      viewBox="0 0 320 260"
      className="w-full h-full"
      role="img"
      aria-label="Warehouse management system: robot picking and placing a box into a shelf bin"
    >
      <defs>
        <linearGradient id="wms-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"  stopColor="var(--accent-1)" stopOpacity="0.14" />
          <stop offset="100%" stopColor="var(--accent-1)" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id="wms-box" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"  stopColor="var(--accent-1)" stopOpacity="1" />
          <stop offset="100%" stopColor="var(--accent-1)" stopOpacity="0.75" />
        </linearGradient>
      </defs>

      {/* Tinted surface */}
      <rect x="0" y="0" width="320" height="260" rx="20" fill="url(#wms-bg)" />

      {/* Floor shadow */}
      <ellipse cx="160" cy="240" rx="120" ry="5" fill="var(--text-primary)" opacity="0.06" />

      {/* ── Shelf (right side) — clean rectangular rack ────── */}
      <g stroke="var(--text-primary)" strokeOpacity="0.7" strokeWidth="1.5" fill="none">
        {/* outer frame */}
        <rect x="200" y="70" width="96" height="150" />
        {/* inner shelves */}
        <line x1="200" y1="125" x2="296" y2="125" />
        <line x1="200" y1="180" x2="296" y2="180" />
        {/* feet */}
        <line x1="200" y1="220" x2="196" y2="225" strokeLinecap="round" />
        <line x1="296" y1="220" x2="300" y2="225" strokeLinecap="round" />
      </g>

      {/* Pre-filled bins (static decoration) */}
      <g>
        {/* top-left bin */}
        <rect x="208" y="82"  width="36" height="36" rx="3"
              fill="var(--accent-1)" fillOpacity="0.55" />
        {/* bottom-right bin */}
        <rect x="254" y="192" width="36" height="22" rx="3"
              fill="var(--accent-1)" fillOpacity="0.35" />
        {/* middle-right bin */}
        <rect x="254" y="137" width="36" height="36" rx="3"
              fill="var(--accent-1)" fillOpacity="0.7" />
      </g>

      {/* Placed box target (centered inside the middle-left bin) */}
      <g data-el="box-placed">
        <rect x="212" y="143" width="28" height="24" rx="2.5"
              fill="var(--accent-1)" fillOpacity="0.95" />
        <line x1="212" y1="155" x2="240" y2="155"
              stroke="white" strokeOpacity="0.5" strokeWidth="1" />
      </g>

      {/* SKU chip (floats above the placed bin) */}
      <g data-el="sku-chip">
        <rect x="196" y="119" width="60" height="16" rx="8"
              fill="var(--surface, #fff)"
              stroke="var(--accent-1)" strokeOpacity="0.6" strokeWidth="1" />
        <circle cx="204" cy="127" r="2.2" fill="#22c55e" />
        <text x="210" y="130.5" fontSize="8.5" fontWeight="600"
              fill="var(--text-primary)" fillOpacity="0.85"
              fontFamily="ui-monospace, SFMono-Regular, monospace">
          SKU·04721 OK
        </text>
      </g>

      {/* ── Gantry rail (top) ──────────────────────────────── */}
      <line x1="28" y1="46" x2="282" y2="46"
            stroke="var(--text-primary)" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />
      {/* rail end caps */}
      <circle cx="28"  cy="46" r="3" fill="var(--text-primary)" fillOpacity="0.5" />
      <circle cx="282" cy="46" r="3" fill="var(--text-primary)" fillOpacity="0.5" />

      {/* ── Carriage + lift + gripper ──────────────────────── */}
      <g data-el="carriage" transform="translate(70 0)">
        {/* carriage block on rail */}
        <rect x="-14" y="38" width="28" height="16" rx="3"
              fill="var(--text-primary)" fillOpacity="0.82" />
        <circle cx="-8" cy="46" r="2" fill="var(--surface, #fff)" fillOpacity="0.9" />
        <circle cx="8"  cy="46" r="2" fill="var(--surface, #fff)" fillOpacity="0.9" />

        {/* Cable — lives on the carriage (anchored at y=54), stretches
            to follow the gripper as it descends. Kept OUTSIDE <g data-el="lift">
            so the top always stays bolted to the carriage. */}
        <rect
          data-el="cable"
          x="-0.9" y="54" width="1.8" height="42"
          fill="var(--text-primary)" fillOpacity="0.6"
        />

        {/* lift: gripper only (translates Y) */}
        <g data-el="lift">
          {/* gripper body */}
          <rect x="-10" y="96" width="20" height="10" rx="2"
                fill="var(--text-primary)" fillOpacity="0.82" />
          {/* small cable-anchor nub on top of the gripper */}
          <rect x="-2" y="93" width="4" height="4" rx="1"
                fill="var(--text-primary)" fillOpacity="0.82" />
          {/* claws */}
          <path d="M -9 106 L -9 112 M -4 106 L -4 114"
                stroke="var(--text-primary)" strokeOpacity="0.82" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M  9 106 L  9 112 M  4 106 L  4 114"
                stroke="var(--text-primary)" strokeOpacity="0.82" strokeWidth="1.5" strokeLinecap="round" />

          {/* carried box (hidden until pick) */}
          <g data-el="box">
            <rect x="-14" y="113" width="28" height="24" rx="2.5"
                  fill="var(--accent-1)" fillOpacity="0.95" />
            <line x1="-14" y1="125" x2="14" y2="125"
                  stroke="white" strokeOpacity="0.5" strokeWidth="1" />
          </g>
        </g>
      </g>

      {/* ── Conveyor (bottom-left) ─────────────────────────── */}
      <defs>
        <clipPath id="wms-belt-clip">
          <rect x="30" y="196" width="130" height="18" />
        </clipPath>
      </defs>
      <g>
        {/* belt body */}
        <rect x="20" y="196" width="150" height="18" rx="3"
              fill="var(--text-primary)" fillOpacity="0.1" />
        {/* belt edges */}
        <line x1="20"  y1="196" x2="170" y2="196"
              stroke="var(--text-primary)" strokeOpacity="0.45" strokeWidth="1.3" />
        <line x1="20"  y1="214" x2="170" y2="214"
              stroke="var(--text-primary)" strokeOpacity="0.45" strokeWidth="1.3" />

        {/* scrolling dashes — clipped to the belt interior so they
            never spill past the end rollers */}
        <g clipPath="url(#wms-belt-clip)">
          <g data-el="conveyor-dashes">
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={i}
                    x1={32 + i * 16} y1="205"
                    x2={40 + i * 16} y2="205"
                    stroke="var(--text-primary)" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" />
            ))}
          </g>
        </g>

        {/* rollers */}
        <circle cx="22"  cy="205" r="7" fill="var(--text-primary)" fillOpacity="0.35" />
        <circle cx="168" cy="205" r="7" fill="var(--text-primary)" fillOpacity="0.35" />
      </g>

      {/* Queue of 2 boxes upstream of the pick point (belt flows right→left).
          Pitch = 34 (box 26 + 8 gap). On each pick the whole group slides
          left by exactly one pitch so motion is perfectly uniform. */}
      <g data-el="queue">
        <g data-el="queue-box-a">
          <rect x="104" y="173" width="26" height="24" rx="2.5"
                fill="var(--accent-1)" fillOpacity="0.9" />
          <line x1="104" y1="185" x2="130" y2="185"
                stroke="white" strokeOpacity="0.55" strokeWidth="1" />
        </g>
        <g data-el="queue-box-b">
          <rect x="138" y="173" width="26" height="24" rx="2.5"
                fill="var(--accent-1)" fillOpacity="0.85" />
          <line x1="138" y1="185" x2="164" y2="185"
                stroke="white" strokeOpacity="0.5" strokeWidth="1" />
        </g>
      </g>

      {/* Box waiting on conveyor at x=70 (matches carriage start) */}
      <g data-el="box-conveyor" transform="translate(70 0)">
        <rect x="-14" y="173" width="28" height="24" rx="2.5"
              fill="var(--accent-1)" fillOpacity="0.95" />
        <line x1="-14" y1="185" x2="14" y2="185"
              stroke="white" strokeOpacity="0.5" strokeWidth="1" />
      </g>
    </svg>
  );
}

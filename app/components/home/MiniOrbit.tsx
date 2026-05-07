"use client";

/* ════════════════════════════════════════════════════════════════════
   MINI ORBIT — compact constellation used inside HeroA beside "AI".

   Same geometry rules as HeroOrbital (integer-rounded positions,
   svgOrigin-anchored rotation) but stripped of HUD / starfield /
   nebula / pulses — just ring + ticks + 7 icon pucks + center logo.
   ════════════════════════════════════════════════════════════════════ */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import {
  Warehouse,
  Users,
  Truck,
  ShieldCheck,
  Wrench,
  Tag,
  Navigation,
} from "lucide-react";
import { gsap } from "@/app/lib/gsap";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";
import { useTheme } from "@/app/hooks/useTheme";

type Product = {
  id: string;
  short: string;
  color: string;
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number; color?: string }>;
};

const PRODUCTS: Product[] = [
  { id: "wms", short: "WMS", color: "#B8D9F0", Icon: Warehouse   },
  { id: "crm", short: "CRM", color: "#90D1F1", Icon: Users       },
  { id: "3pl", short: "3PL", color: "#B8D9F0", Icon: Truck       },
  { id: "qcs", short: "QCS", color: "#C8F8A9", Icon: ShieldCheck },
  { id: "mts", short: "MTS", color: "#90D1F1", Icon: Wrench      },
  { id: "fts", short: "FTS", color: "#B8D9F0", Icon: Navigation  },
];

export default function MiniOrbit({
  size = 280,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGGElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const puckRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [hovered, setHovered] = useState<number | null>(null);
  const reduced = usePrefersReducedMotion();
  const theme = useTheme();
  const isLight = theme === "light";

  const PUCK = 34;
  const R = Math.round(size / 2 - PUCK / 2 - 6);
  const LINE_CORE_GAP = Math.round(R * 0.32);
  const LINE_PUCK_GAP = PUCK / 2 + 4;

  const positions = PRODUCTS.map((_, i) => {
    const a = (i / PRODUCTS.length) * Math.PI * 2 - Math.PI / 2;
    return {
      x: Math.round(Math.cos(a) * R),
      y: Math.round(Math.sin(a) * R),
      a,
    };
  });

  useGSAP(
    () => {
      // Burst in from the center
      PRODUCTS.forEach((_, i) => {
        const el = puckRefs.current[i];
        if (!el) return;
        gsap.set(el, { x: 0, y: 0, scale: 0, opacity: 0 });
      });

      const tl = gsap.timeline({ delay: 0.2 });
      if (coreRef.current) {
        gsap.set(coreRef.current, { scale: 0.3, opacity: 0 });
        tl.to(coreRef.current, { scale: 1, opacity: 1, duration: 0.7, ease: "power3.out" }, 0);
      }
      tl.to(
        puckRefs.current.filter(Boolean),
        {
          x: (i) => positions[i].x,
          y: (i) => positions[i].y,
          scale: 1,
          opacity: 1,
          duration: 1.1,
          ease: "bounce-out",
          stagger: { each: 0.03, from: "random" },
        },
        0.3,
      );

      if (ringRef.current && !reduced) {
        gsap.set(ringRef.current, { svgOrigin: "0 0" });
        gsap.to(ringRef.current, {
          rotation: 360,
          duration: 80,
          repeat: -1,
          ease: "none",
        });
      }
    },
    { scope: rootRef, dependencies: [reduced, R] },
  );

  return (
    <div
      ref={rootRef}
      className={`relative ${className}`}
      style={{ width: size, height: size }}
    >
      {/* SVG — ring, ticks, lines */}
      <svg
        className="absolute inset-0 h-full w-full overflow-visible"
        viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`}
        fill="none"
      >
        <defs>
          <radialGradient id="miniCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(235,245,255,0.5)" />
            <stop offset="45%" stopColor="rgba(200,220,245,0.18)" />
            <stop offset="100%" stopColor="rgba(144,209,241,0)" />
          </radialGradient>
          {PRODUCTS.map((p, i) => {
            const { x, y } = positions[i];
            const len = Math.hypot(x, y) || 1;
            const sx = Math.round((x / len) * LINE_CORE_GAP);
            const sy = Math.round((y / len) * LINE_CORE_GAP);
            const ex = Math.round(x - (x / len) * LINE_PUCK_GAP);
            const ey = Math.round(y - (y / len) * LINE_PUCK_GAP);
            return (
              <linearGradient
                key={p.id}
                id={`mgrad-${p.id}`}
                gradientUnits="userSpaceOnUse"
                x1={sx}
                y1={sy}
                x2={ex}
                y2={ey}
              >
                <stop offset="0%" stopColor={p.color} stopOpacity="0.05" />
                <stop offset="100%" stopColor={p.color} stopOpacity="0.55" />
              </linearGradient>
            );
          })}
        </defs>

        {/* Ring + ticks — rotates slowly */}
        <g ref={ringRef}>
          <circle
            cx={0}
            cy={0}
            r={R}
            stroke="rgba(200,222,245,0.2)"
            strokeWidth={0.8}
            strokeDasharray="2 6"
          />
          {PRODUCTS.map((p, i) => {
            const { a } = positions[i];
            const ti = R - 4;
            const to = R + 4;
            return (
              <line
                key={`mtick-${p.id}`}
                x1={Math.round(Math.cos(a) * ti)}
                y1={Math.round(Math.sin(a) * ti)}
                x2={Math.round(Math.cos(a) * to)}
                y2={Math.round(Math.sin(a) * to)}
                stroke="rgba(200,222,245,0.32)"
                strokeWidth={0.8}
              />
            );
          })}
        </g>

        {/* Connection lines */}
        {PRODUCTS.map((p, i) => {
          const { x, y } = positions[i];
          const len = Math.hypot(x, y) || 1;
          const sx = Math.round((x / len) * LINE_CORE_GAP);
          const sy = Math.round((y / len) * LINE_CORE_GAP);
          const ex = Math.round(x - (x / len) * LINE_PUCK_GAP);
          const ey = Math.round(y - (y / len) * LINE_PUCK_GAP);
          return (
            <line
              key={`mline-${p.id}`}
              x1={sx}
              y1={sy}
              x2={ex}
              y2={ey}
              stroke={`url(#mgrad-${p.id})`}
              strokeWidth={0.9}
              strokeLinecap="round"
            />
          );
        })}

        {/* Core glow */}
        <circle cx={0} cy={0} r={Math.round(R * 0.38)} fill="url(#miniCoreGlow)" />
      </svg>

      {/* Core logo */}
      <div
        ref={coreRef}
        className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
      >
        <div className="relative flex items-center justify-center" style={{ width: size * 0.28, height: size * 0.28 }}>
          <span
            className="absolute inset-[-20%] rounded-full"
            style={{
              background: isLight
                ? "radial-gradient(circle, rgba(14,127,184,0.12) 0%, rgba(14,127,184,0.05) 40%, rgba(0,0,0,0) 75%)"
                : "radial-gradient(circle, rgba(235,245,255,0.35) 0%, rgba(200,220,245,0.12) 40%, rgba(0,0,0,0) 75%)",
              filter: "blur(3px)",
            }}
          />
          <Image
            src="/logo.svg"
            alt="Gemba Connect"
            width={40}
            height={40}
            className="relative z-10 h-8 w-8 object-contain"
            style={{
              filter: isLight
                ? "drop-shadow(0 0 8px rgba(14,127,184,0.30)) drop-shadow(0 0 16px rgba(14,127,184,0.15))"
                : "drop-shadow(0 0 8px rgba(220,235,255,0.65)) drop-shadow(0 0 16px rgba(200,222,245,0.3))",
            }}
          />
        </div>
      </div>

      {/* Product pucks */}
      {PRODUCTS.map((p, i) => {
        const Icon = p.Icon;
        const active = hovered === i;
        return (
          <div
            key={p.id}
            ref={(el) => {
              puckRefs.current[i] = el;
            }}
            className="absolute left-1/2 top-1/2 cursor-pointer"
            style={{
              width: PUCK,
              height: PUCK,
              marginLeft: -PUCK / 2,
              marginTop: -PUCK / 2,
              willChange: "transform",
            }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <div
              className="flex h-full w-full items-center justify-center rounded-full border transition-all duration-300"
              style={{
                borderColor: active ? `${p.color}A0` : "rgba(200,222,245,0.22)",
                background: active
                  ? `radial-gradient(circle, ${p.color}22 0%, rgba(10,14,22,0.7) 70%)`
                  : "radial-gradient(circle, rgba(20,28,42,0.8) 0%, rgba(8,12,20,0.9) 100%)",
                backdropFilter: "blur(4px)",
                WebkitBackdropFilter: "blur(4px)",
                boxShadow: active
                  ? `0 0 18px ${p.color}55`
                  : "0 2px 10px rgba(0,0,0,0.4)",
              }}
            >
              <Icon size={14} strokeWidth={1.6} color={p.color} />
            </div>
            {/* Tiny code label on hover */}
            <div
              className={`pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap transition-opacity duration-200 ${active ? "opacity-100" : "opacity-0"}`}
            >
              <span
                className="font-[var(--font-mono)] text-[8px] font-semibold uppercase tracking-[0.24em]"
                style={{ color: p.color }}
              >
                {p.short}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

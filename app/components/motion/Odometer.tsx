"use client";

/* ════════════════════════════════════════════════════════════════════
   Odometer — scroll-triggered digit counter.

   Each digit column is a vertical strip of 0–9; we translate the strip
   up by (target * 10%) to land on the right digit. Uses tabular-nums
   + font-mono for equal column widths.
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/app/lib/gsap";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

type Props = {
  value: number;
  digits?: number;
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
  start?: string;
};

export default function Odometer({
  value,
  digits = 2,
  duration = 1.6,
  className = "",
  prefix,
  suffix,
  start = "top 80%",
}: Props) {
  const wrap = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();
  const padded = String(Math.abs(Math.trunc(value))).padStart(digits, "0").split("");

  useGSAP(
    () => {
      if (!wrap.current) return;
      const strips = wrap.current.querySelectorAll<HTMLDivElement>("[data-strip]");

      strips.forEach((strip, i) => {
        const target = Number(padded[i] ?? 0);
        if (reduced) {
          gsap.set(strip, { yPercent: -10 * target });
          return;
        }
        gsap.fromTo(
          strip,
          { yPercent: 0 },
          {
            yPercent: -10 * target,
            duration,
            ease: "brand",
            scrollTrigger: {
              trigger: wrap.current!,
              start,
              once: true,
            },
          },
        );
      });
    },
    { scope: wrap, dependencies: [value, digits, reduced] },
  );

  return (
    <span
      ref={wrap}
      className={`inline-flex items-baseline font-[var(--font-mono)] tabular-nums leading-none ${className}`}
      aria-label={`${prefix ?? ""}${value}${suffix ?? ""}`}
    >
      {prefix && <span className="mr-1">{prefix}</span>}
      <span className="inline-flex" style={{ height: "1em" }}>
        {padded.map((_, i) => (
          <span
            key={i}
            className="relative inline-block overflow-hidden"
            style={{ height: "1em" }}
            aria-hidden="true"
          >
            <span data-strip className="block will-change-transform">
              {Array.from({ length: 10 }, (_, n) => (
                <span key={n} className="block" style={{ height: "1em", lineHeight: "1em" }}>
                  {n}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
      {suffix && <span className="ml-1">{suffix}</span>}
    </span>
  );
}

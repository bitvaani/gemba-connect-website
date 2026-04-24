"use client";

/* ════════════════════════════════════════════════════════════════════
   TAKEOVER — "This is where we take over"

   Split layout: left = bold typography, right = performance story
   cards showing before → after transformation.
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/app/lib/gsap";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";

const metrics = [
  { label: "Downtime Reduced", before: "18%", after: "3.2%", color: "#C8F8A9", badge: "↓ 82%" },
  { label: "OEE Improvement", before: "52%", after: "87%", color: "#90D1F1", badge: "↑ 67%" },
  { label: "Order Accuracy", before: "89%", after: "99.6%", color: "#F4F6F9", badge: "↑ 12%" },
  { label: "Response Time", before: "4.2 hrs", after: "12 min", color: "#90D1F1", badge: "↓ 95%" },
];

export default function Takeover() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;

      /* Left side — scrubbed parallax entrance */
      const leftEls = leftRef.current?.querySelectorAll("[data-reveal]");
      if (leftEls) {
        leftEls.forEach((el, i) => {
          gsap.fromTo(el,
            { opacity: 0, y: 50 + i * 10 },
            {
              opacity: 1, y: 0,
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                end: "top 55%",
                scrub: 0.8,
              },
            }
          );
        });
      }

      /* Cards — scrubbed stagger */
      const cards = cardsRef.current?.querySelectorAll("[data-card]");
      if (cards) {
        cards.forEach((card, i) => {
          gsap.fromTo(card,
            { opacity: 0, y: 60, scale: 0.94 },
            {
              opacity: 1, y: 0, scale: 1,
              scrollTrigger: {
                trigger: card,
                start: `top ${90 - i * 3}%`,
                end: `top ${60 - i * 3}%`,
                scrub: 0.6,
              },
            }
          );
        });
      }

      if (typeof document !== "undefined" && "fonts" in document) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      }
    },
    { scope: sectionRef, dependencies: [reduced] },
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-bg py-32 md:py-44"
    >
      {/* Atmosphere */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 55% 50% at 30% 50%, rgba(144,209,241,0.025) 0%, transparent 70%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 40% 40% at 75% 45%, rgba(200,248,169,0.02) 0%, transparent 70%)" }} />
      </div>

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025] mix-blend-overlay"
        aria-hidden="true"
        style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='320' height='320'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='3'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/></svg>\")" }}
      />

      {/* Content */}
      <div className="relative z-10 w-full px-[var(--spacing-gutter)]">
        <div className="mx-auto max-w-[1300px]">
          <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2 lg:gap-24">

            {/* LEFT: Typography */}
            <div ref={leftRef} className="lg:sticky lg:top-32">
              <div data-reveal className="mb-6 flex items-center gap-3">
                <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: "#C8F8A9", boxShadow: "0 0 10px rgba(200,248,169,0.6)" }} />
                <span className="font-[var(--font-mono)] text-[11px] font-semibold uppercase tracking-[0.35em] text-[#C8F8A9]">
                  The Gemba Difference
                </span>
              </div>

              <h2 data-reveal className="mb-10 font-black leading-[1.0] tracking-[-0.04em] text-[clamp(44px,6.5vw,88px)] text-primary md:mb-14">
                This is where
                <br />
                we take over<span className="text-[#C8F8A9]">.</span>
              </h2>

              <div data-reveal className="mb-10 flex flex-col gap-1 md:mb-14">
                <span className="block font-black leading-[0.95] tracking-[-0.04em] text-[clamp(40px,5.5vw,76px)] text-primary">Operate.</span>
                <span className="block font-black leading-[0.95] tracking-[-0.04em] text-[clamp(40px,5.5vw,76px)] text-[#90D1F1]">Accelerate.</span>
                <span className="block font-black leading-[0.95] tracking-[-0.04em] text-[clamp(40px,5.5vw,76px)] text-[#C8F8A9]">Dominate.</span>
              </div>

              <div data-reveal className="h-px w-20 bg-gradient-to-r from-[rgba(144,209,241,0.5)] to-transparent" />

              <p data-reveal className="mt-6 max-w-md text-[clamp(14px,1.05vw,16px)] leading-[1.75] text-[rgba(245,247,250,0.48)]">
                Built by{" "}
                <span className="font-semibold text-[rgba(245,247,250,0.8)]">Gemba Concepts</span>{" "}
                Consultants who&rsquo;ve spent years fixing real factory problems.
                Gemba Connect brings that expertise into an AI-powered platform
                that runs your operations smarter.
              </p>
            </div>

            {/* RIGHT: Performance cards */}
            <div ref={cardsRef} className="flex flex-col gap-5">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  data-card
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] p-6 transition-all duration-300 hover:border-white/[0.15] md:p-8"
                  style={{ background: "linear-gradient(135deg, rgba(16,22,32,0.9) 0%, rgba(10,14,22,0.95) 100%)" }}
                >
                  {/* Corner glow */}
                  <div
                    className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-15 blur-3xl transition-opacity duration-500 group-hover:opacity-30"
                    style={{ background: m.color }}
                  />

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="mb-1 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-[rgba(245,247,250,0.45)]">
                        {m.label}
                      </p>
                      <div className="flex items-baseline gap-3 mt-3">
                        <span className="text-[15px] font-medium text-[rgba(245,247,250,0.3)] line-through decoration-[rgba(245,247,250,0.15)]">
                          {m.before}
                        </span>
                        <svg className="h-4 w-4 text-[rgba(245,247,250,0.2)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                        <span className="text-[32px] font-bold tracking-[-0.03em] md:text-[38px]" style={{ color: m.color }}>
                          {m.after}
                        </span>
                      </div>
                    </div>
                    <div
                      className="flex h-10 items-center rounded-full px-4 font-[var(--font-mono)] text-[12px] font-bold tracking-wide"
                      style={{ background: `${m.color}15`, color: m.color }}
                    >
                      {m.badge}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

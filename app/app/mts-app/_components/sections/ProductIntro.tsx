"use client";

import { useRef, useEffect } from "react";
import { gsap } from "@/app/lib/gsap";
import Container from "../ui/Container";
import Heading from "../ui/Heading";

const pillars = [
  { icon: "🔧", title: "Asset Management", desc: "Complete lifecycle tracking from acquisition to disposal", color: "from-teal-500/20 to-cyan-500/20" },
  { icon: "🤖", title: "Predictive AI", desc: "48-hour failure predictions with confidence scoring", color: "from-violet-500/20 to-purple-500/20" },
  { icon: "📅", title: "PM Scheduling", desc: "Automated preventive maintenance calendar and tickets", color: "from-amber-500/20 to-orange-500/20" },
];

export default function ProductIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = textRef.current?.querySelectorAll(".word");
      if (words) {
        gsap.fromTo(words, { opacity: 0.08, y: 4 }, {
          opacity: 1, y: 0, stagger: 0.03,
          scrollTrigger: { trigger: sectionRef.current, start: "top 50%", end: "center center", scrub: 0.8 },
        });
      }
      const pillarEls = pillarsRef.current?.querySelectorAll(".pillar-card");
      if (pillarEls) {
        gsap.fromTo(pillarEls,
          { opacity: 0, y: 60, scale: 0.9, rotateX: 15 },
          { opacity: 1, y: 0, scale: 1, rotateX: 0, stagger: 0.15, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: pillarsRef.current, start: "top 80%" } });
      }
      gsap.fromTo(".intro-label",
        { opacity: 0, width: 0 },
        { opacity: 1, width: "auto", duration: 0.8, ease: "power3.inOut",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" } });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const text = "MTS is a digital-first solution for managing your entire asset lifecycle. Schedule preventive maintenance, track repair tasks in real time, predict failures before they happen, and drive operational excellence across every facility.";

  return (
    <section ref={sectionRef} id="mts-product" className="relative py-32 sm:py-44 bg-mts-background overflow-hidden">
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-mts-accent/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-mts-accent-light/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="flex flex-col items-center">
          <div className="intro-label overflow-hidden">
            <span className="inline-block text-sm text-mts-accent-light font-medium tracking-widest uppercase mb-8 px-4 py-1.5 rounded-full border border-mts-accent/20 bg-mts-accent/5">
              About MTS
            </span>
          </div>

          <div ref={textRef} className="max-w-5xl text-center mb-20" style={{ perspective: "1000px" }}>
            <Heading variant="h1" as="h2" className="leading-[1.25]" style={{ color: "color-mix(in srgb, var(--mts-text-primary) 90%, transparent)" }}>
              {text.split(" ").map((word, i) => (
                <span key={i} className="word inline-block mr-[0.3em] transition-transform duration-300">
                  {word}
                </span>
              ))}
            </Heading>
          </div>

          <div ref={pillarsRef} className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-4xl" style={{ perspective: "800px" }}>
            {pillars.map((item) => (
              <div
                key={item.title}
                className="pillar-card group text-center p-8 rounded-2xl border border-mts-border bg-mts-surface/50 hover:border-mts-accent/30 transition-all duration-500 relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                <div className="relative z-10">
                  <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-500">{item.icon}</div>
                  <h3 className="text-mts-text-primary font-semibold mb-2 text-lg">{item.title}</h3>
                  <p className="text-sm text-mts-text-secondary leading-relaxed">{item.desc}</p>
                </div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-1/2 h-0.5 bg-gradient-to-r from-transparent via-mts-accent to-transparent transition-all duration-700" />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

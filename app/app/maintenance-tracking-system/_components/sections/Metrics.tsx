"use client";

import dynamic from "next/dynamic";
import { useRef, useEffect } from "react";
import { gsap } from "@/app/lib/gsap";
import Container from "../ui/Container";
import Heading from "../ui/Heading";

const ParticleField = dynamic(() => import("../ParticleField"), { ssr: false });

const metrics = [
  { value: 50, suffix: "%", label: "Reduction in Downtime", description: "AI predictions and PM scheduling cut unplanned downtime in half." },
  { value: 1043, suffix: "+", label: "Memos Tracked", description: "Real-time tracking of maintenance memos from creation to completion." },
  { value: 48, suffix: "hr", label: "Prediction Window", description: "AI engine predicts failures 48 hours before they happen." },
  { value: 93, suffix: "%", label: "AI Confidence", description: "Industry-leading prediction accuracy for high-risk machines." },
];

export default function Metrics() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counters = gsap.utils.toArray<HTMLElement>(".metric-value");
      counters.forEach((counter) => {
        const endValue = parseFloat(counter.dataset.value || "0");
        const suffix = counter.dataset.suffix || "";
        const obj = { value: 0 };
        gsap.to(obj, {
          value: endValue, duration: 2, ease: "power2.out",
          scrollTrigger: { trigger: counter, start: "top 85%", toggleActions: "play none none none" },
          onUpdate: () => { counter.textContent = `${Math.round(obj.value)}${suffix}`; },
        });
      });
      gsap.fromTo(".metric-card", { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, stagger: 0.12, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".metrics-grid", start: "top 80%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="mts-metrics" className="relative py-20 sm:py-28 bg-mts-background overflow-hidden">
      <ParticleField />
      <Container className="relative z-10">
        <div className="text-center mb-16">
          <span className="text-sm text-mts-accent-light font-medium tracking-widest uppercase mb-4 block">Impact</span>
          <Heading variant="h1" as="h2" className="max-w-3xl mx-auto">
            Numbers that drive <span className="mts-gradient-text">results</span>
          </Heading>
        </div>
        <div className="metrics-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
          {metrics.map((metric) => (
            <div key={metric.label} className="metric-card p-7 rounded-2xl border border-mts-border bg-mts-surface/50 text-center hover:border-mts-accent/30 transition-all duration-500">
              <div
                className="metric-value text-5xl sm:text-6xl font-bold mts-gradient-text font-mono mts-font-tabular mb-3"
                data-value={metric.value}
                data-suffix={metric.suffix}
              >
                0{metric.suffix}
              </div>
              <h3 className="text-base font-semibold text-mts-text-primary mb-2">{metric.label}</h3>
              <p className="text-sm text-mts-text-secondary leading-relaxed">{metric.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

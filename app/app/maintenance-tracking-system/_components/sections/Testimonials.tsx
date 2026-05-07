"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "@/app/lib/gsap";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import { cn } from "../../_lib/cn";

const testimonials = [
  { quote: "MTS completely transformed how we manage our factory floor maintenance. The AI predictions caught a critical motor failure 20 hours before it happened, saving us lakhs in downtime.", author: "Rajesh Kumar", role: "Plant Manager", company: "AutoParts Manufacturing" },
  { quote: "The escalation center alone is worth the investment. We went from 45+ unattended tickets to zero within the first month. Our MTTR dropped by 40%.", author: "Priya Sharma", role: "Operations Head", company: "Precision Engineering Ltd." },
  { quote: "Bulk upload saved us weeks of data entry. We imported 500+ assets and 2000 spare parts in a single afternoon. The PM calendar keeps everything on track.", author: "Amit Patel", role: "Maintenance Director", company: "GMP Technical Pvt. Ltd." },
];

const industries = ["Manufacturing", "Automotive", "Pharma", "FMCG", "Energy", "Textiles", "Packaging", "Steel"];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".testimonial-heading", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const id = setInterval(() => setActiveIndex((prev) => (prev + 1) % testimonials.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section ref={sectionRef} className="relative py-20 sm:py-28 bg-mts-surface">
      <Container>
        <div className="testimonial-heading text-center mb-16">
          <span className="text-sm text-mts-accent-light font-medium tracking-widest uppercase mb-4 block">Trusted by Industry</span>
          <Heading variant="h1" as="h2">What operators say</Heading>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <div className="relative min-h-[220px]">
            {testimonials.map((t, index) => (
              <div key={index} className={cn("absolute inset-0 transition-all duration-700 text-center",
                activeIndex === index ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none")}>
                <blockquote className="text-xl sm:text-2xl text-mts-text-primary leading-relaxed font-light mb-8">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div>
                  <p className="text-mts-text-primary font-semibold">{t.author}</p>
                  <p className="text-mts-text-secondary text-sm">{t.role}, {t.company}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={cn("w-2 h-2 rounded-full transition-all duration-300",
                  activeIndex === index ? "w-8 bg-mts-accent" : "bg-mts-border-light hover:bg-mts-text-muted")}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-mts-surface to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-mts-surface to-transparent z-10" />
          <div className="flex mts-animate-marquee gap-8 items-center">
            {[...industries, ...industries].map((name, index) => (
              <div key={index} className="shrink-0 px-6 py-3 rounded-lg border border-mts-border bg-mts-background/30 text-mts-text-muted font-semibold text-base tracking-wide whitespace-nowrap">
                {name}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

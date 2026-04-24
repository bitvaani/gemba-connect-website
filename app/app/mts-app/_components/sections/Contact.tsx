"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "@/app/lib/gsap";
import Container from "../ui/Container";
import Heading from "../ui/Heading";
import Button from "../ui/Button";
import { cn } from "../../_lib/cn";

const contactOptions = [
  { number: "01", label: "Schedule a product demo" },
  { number: "02", label: "Request a free trial" },
  { number: "03", label: "Get pricing for your facility" },
  { number: "04", label: "Talk to our maintenance experts" },
  { number: "05", label: "Something else" },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedOption, setSelectedOption] = useState(0);
  const [formData, setFormData] = useState({ name: "", email: "", company: "", phone: "", message: "" });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".contact-content > *", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-mts-border bg-mts-surface text-mts-text-primary placeholder:text-mts-text-muted focus:outline-none focus:border-mts-accent/50 transition-colors";

  return (
    <section ref={sectionRef} id="mts-contact" className="relative py-32 sm:py-44 bg-mts-background">
      <Container>
        <div className="contact-content max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm text-mts-accent-light font-medium tracking-widest uppercase mb-4 block">Contact Us</span>
            <Heading variant="h1" as="h2">
              Ready to modernize your<br />
              <span className="mts-gradient-text">maintenance?</span>
            </Heading>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div className="flex flex-col gap-3">
              {contactOptions.map((option, index) => (
                <button
                  key={option.number}
                  className={cn("flex items-center gap-4 p-4 rounded-xl border text-left transition-all duration-300",
                    selectedOption === index ? "border-mts-accent/50 bg-mts-accent/5" : "border-mts-border hover:border-mts-border-light")}
                  onClick={() => setSelectedOption(index)}
                >
                  <span className={cn("font-mono text-sm font-bold mts-font-tabular", selectedOption === index ? "text-mts-accent-light" : "text-mts-text-muted")}>{option.number}</span>
                  <span className={cn("text-sm font-medium transition-colors", selectedOption === index ? "text-mts-text-primary" : "text-mts-text-secondary")}>{option.label}</span>
                </button>
              ))}

              <div className="mt-6 p-5 rounded-xl border border-mts-border bg-mts-surface/50">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-mts-accent to-mts-accent-light flex items-center justify-center">
                    <span className="text-white font-bold text-xs">G</span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-mts-text-primary">Gemba Concepts</div>
                    <div className="text-xs text-mts-text-muted">Digitization & Operational Excellence</div>
                  </div>
                </div>
                <p className="text-xs text-mts-text-secondary leading-relaxed">
                  Driving operational excellence through digital-first maintenance solutions. MTS is part of the Gemba Concepts digitization platform.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="mts-name" className="block text-sm text-mts-text-secondary mb-1.5">Full Name *</label>
                  <input id="mts-name" type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputClass} placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="mts-phone" className="block text-sm text-mts-text-secondary mb-1.5">Phone</label>
                  <input id="mts-phone" type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={inputClass} placeholder="+91" />
                </div>
              </div>
              <div>
                <label htmlFor="mts-email" className="block text-sm text-mts-text-secondary mb-1.5">Email *</label>
                <input id="mts-email" type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputClass} placeholder="you@company.com" />
              </div>
              <div>
                <label htmlFor="mts-company" className="block text-sm text-mts-text-secondary mb-1.5">Company / Facility</label>
                <input id="mts-company" type="text" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className={inputClass} placeholder="Company name" />
              </div>
              <div>
                <label htmlFor="mts-message" className="block text-sm text-mts-text-secondary mb-1.5">Message *</label>
                <textarea id="mts-message" rows={4} required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className={cn(inputClass, "resize-none")} placeholder="Tell us about your facility and maintenance needs..." />
              </div>
              <Button type="submit" variant="primary" className="w-full py-4 text-base">Submit Request</Button>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}

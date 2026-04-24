"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) { setStatus("sent"); setEmail(""); setTimeout(() => setStatus("idle"), 4000); }
      else { setStatus("error"); setTimeout(() => setStatus("idle"), 3000); }
    } catch { setStatus("error"); setTimeout(() => setStatus("idle"), 3000); }
  }

  return (
    <footer className="relative bg-surface overflow-hidden" style={{ borderTop: "1px solid var(--border)" }}>
      {/* Ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: "color-mix(in srgb, var(--accent-1) 6%, transparent)" }}
      />

      {/* Top accent */}
      <div
        className="h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, color-mix(in srgb, var(--accent-1) 35%, transparent), transparent)",
        }}
      />

      {/* ── NEWSLETTER — full-width band ── */}
      <div style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="mx-auto max-w-[1100px] px-6 lg:px-8 py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h3 className="text-[clamp(17px,1.8vw,20px)] font-semibold text-primary mb-1">
              Subscribe to our newsletter
            </h3>
            <p className="text-[13px] text-muted">
              Operational insights &amp; product updates. Delivered monthly.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="flex w-full md:w-auto md:min-w-[380px]">
            <input
              type="email"
              required
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 min-w-0 rounded-l-lg border border-r-0 px-4 py-3 text-[13px] text-primary outline-none transition-colors"
              style={{
                background: "var(--bg)",
                borderColor: "var(--border)",
              }}
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="shrink-0 rounded-r-lg px-6 py-3 text-[11px] font-bold uppercase tracking-[0.1em] transition-colors disabled:opacity-50"
              style={{
                background: "var(--accent-1)",
                color: "var(--bg)",
              }}
            >
              {status === "sending" ? "Sending…" : status === "sent" ? "Subscribed ✓" : status === "error" ? "Retry" : "Subscribe"}
            </button>
          </form>
        </div>
      </div>

      {/* ── MAIN FOOTER ── */}
      <div className="relative mx-auto max-w-[1100px] px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-14 lg:gap-20">

          {/* Left: Logo + tagline + socials */}
          <div className="lg:w-[280px] shrink-0">
            <Link href="/" className="inline-block mb-5">
              <Image src="/logo.png" alt="Gemba Connect" width={180} height={48} className="h-11 w-auto" />
            </Link>
            <p className="text-[12.5px] leading-[1.7] text-muted mb-6">
              One platform to digitize execution, connect systems, and drive continuous operational improvement.
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                className="w-8 h-8 rounded-lg border flex items-center justify-center transition-all duration-300 group"
                style={{ background: "var(--bg)", borderColor: "var(--border)" }}
              >
                <svg className="w-3.5 h-3.5 text-secondary group-hover:text-[color:var(--accent-1)] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z" />
                </svg>
              </a>
              <a
                href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"
                className="w-8 h-8 rounded-lg border flex items-center justify-center transition-all duration-300 group"
                style={{ background: "var(--bg)", borderColor: "var(--border)" }}
              >
                <svg className="w-3.5 h-3.5 text-secondary group-hover:text-[color:var(--accent-1)] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right: 3 link columns */}
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-y-10 gap-x-8">

            {/* Products */}
            <div>
              <h5
                className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-5"
                style={{ color: "color-mix(in srgb, var(--accent-1) 75%, transparent)" }}
              >
                Products
              </h5>
              <ul className="space-y-3">
                {[
                  ["WMS", "Warehouse Management", "/erp-solutions/wms"],
                  ["CRM", "Customer Relationship", "/erp-solutions/crm"],
                  ["3PL", "Third-Party Logistics", "/erp-solutions/3pl-solutions"],
                  ["QCS", "Quality Control", "/erp-solutions/qcs"],
                  ["MTS", "Maintenance Tracking", "/erp-solutions/mts"],
                  ["PTS", "Production Tracking", "/erp-solutions/pts"],
                  ["FTS", "Field Tracking", "/erp-solutions/fts"],
                ].map(([abbr, name, href]) => (
                  <li key={abbr}>
                    <Link href={href} className="group flex items-center gap-2 text-[12.5px]">
                      <span className="font-semibold text-secondary group-hover:text-[color:var(--accent-1)] transition-colors duration-200">{abbr}</span>
                      <span className="text-muted">·</span>
                      <span className="text-muted group-hover:text-primary transition-colors duration-200">{name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* App + Mobile download hint */}
            <div>
              <h5
                className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-5"
                style={{ color: "color-mix(in srgb, var(--accent-1) 75%, transparent)" }}
              >
                App
              </h5>
              <ul className="space-y-3">
                <li>
                  <Link href="/app/mts-app" className="group flex items-center gap-2.5 text-[12.5px] text-muted hover:text-primary transition-colors duration-200">
                    <span
                      className="w-7 h-7 rounded-md border flex items-center justify-center shrink-0 transition-colors duration-200"
                      style={{ background: "var(--bg)", borderColor: "var(--border)" }}
                    >
                      <svg className="w-3.5 h-3.5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                      </svg>
                    </span>
                    MTS Mobile App
                  </Link>
                </li>
              </ul>
              <p className="text-[10.5px] text-muted mt-3 leading-relaxed">
                Available on iOS &amp; Android
              </p>
            </div>

            {/* Resources & Company */}
            <div className="space-y-8">
              <div>
                <h5
                  className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-5"
                  style={{ color: "color-mix(in srgb, var(--accent-1) 75%, transparent)" }}
                >
                  Resources
                </h5>
                <ul className="space-y-3">
                  <li><Link href="/resources/blogs" className="text-[12.5px] text-muted hover:text-primary transition-colors duration-200">Blogs</Link></li>
                  <li><Link href="/resources/case-studies" className="text-[12.5px] text-muted hover:text-primary transition-colors duration-200">Case Studies</Link></li>
                </ul>
              </div>
              <div>
                <h5
                  className="text-[11px] font-semibold uppercase tracking-[0.15em] mb-5"
                  style={{ color: "color-mix(in srgb, var(--accent-1) 75%, transparent)" }}
                >
                  Company
                </h5>
                <ul className="space-y-3">
                  <li><Link href="/pricing" className="text-[12.5px] text-muted hover:text-primary transition-colors duration-200">Pricing</Link></li>
                  <li><Link href="/contact" className="text-[12.5px] text-muted hover:text-primary transition-colors duration-200">Contact Us</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── COPYRIGHT BAR ── */}
      <div style={{ borderTop: "1px solid var(--border)" }}>
        <div className="mx-auto max-w-[1100px] px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-[11px] text-muted">© {new Date().getFullYear()} Gemba Connect. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="text-[11px] text-muted hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="text-[11px] text-muted hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

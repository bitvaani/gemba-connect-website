"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "@/app/hooks/useTheme";
import { useTranslation } from "@/app/hooks/useTranslation";
import { countryDropdownList } from "@/app/data/countryDropdown";

const AuroraGradient = dynamic(() => import("./home/AuroraGradient"), { ssr: false });

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("English");
  const langRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";
  const { translatePage, isTranslating, currentLang } = useTranslation();

  const selectLanguage = (nativeLabel: string, langCode: string) => {
    setSelectedLang(nativeLabel);
    setLangOpen(false);
    translatePage(langCode, true);
  };

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    if (langOpen) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [langOpen]);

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
    <footer
      className="relative overflow-hidden"
      style={{
        borderTop: "1px solid var(--border)",
        background: isLight
          ? "linear-gradient(135deg, #6DBF47 0%, #5BB83A 25%, #4AB88A 55%, #58C9A0 80%, #72D4A8 100%)"
          : "var(--surface)",
        ...(isLight ? { "--primary": "#fff", "--secondary": "rgba(255,255,255,0.85)", "--muted": "rgba(255,255,255,0.65)", "--border": "rgba(255,255,255,0.18)" } as React.CSSProperties : {}),
      }}
    >
      {/* Aurora gradient backdrop */}
      <AuroraGradient isLight={isLight} />

      {/* Top accent line */}
      <div
        className="h-px"
        style={{
          background: isLight
            ? "linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)"
            : "linear-gradient(90deg, transparent, color-mix(in srgb, var(--accent-1) 35%, transparent), transparent)",
        }}
      />

      {/* ── NEWSLETTER — full-width band ── */}
      <div style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8 py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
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
              className="flex-1 min-w-0 rounded-l-lg border border-r-0 px-4 py-3 text-[13px] text-primary outline-none transition-colors placeholder:text-muted"
              style={{
                background: isLight ? "rgba(255,255,255,0.2)" : "var(--bg)",
                borderColor: isLight ? "rgba(255,255,255,0.3)" : "var(--border)",
              }}
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="shrink-0 rounded-r-lg px-6 py-3 text-[11px] font-bold uppercase tracking-[0.1em] transition-colors disabled:opacity-50"
              style={{
                background: isLight ? "#fff" : "var(--accent-1)",
                color: isLight ? "#3a8f2c" : "var(--bg)",
              }}
            >
              {status === "sending" ? "Sending…" : status === "sent" ? "Subscribed ✓" : status === "error" ? "Retry" : "Subscribe"}
            </button>
          </form>
        </div>
      </div>

      {/* ── MAIN FOOTER — 4 column grid like switchon.io ── */}
      <div className="relative mx-auto max-w-[1200px] px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8 lg:gap-x-12">

          {/* Column 1: Products */}
          <div>
            <h5 className="text-[11px] font-bold uppercase tracking-[0.15em] mb-6 text-primary">
              Products
            </h5>
            <ul className="space-y-3.5">
              {[
                ["WMS", "Warehouse Management", "/products/warehouse-management"],
                ["CRM", "Customer Relationship", "/products/customer-relationship-management"],
                ["3PL", "Third-Party Logistics", "/products/third-party-logistics"],
                ["QCS", "Quality Control", "/products/quality-control"],
                ["MTS", "Maintenance Tracking", "/products/maintenance-tracking"],
                ["FTS", "Fleet Tracking", "/products/fleet-tracking"],
              ].map(([abbr, name, href]) => (
                <li key={abbr}>
                  <Link href={href} className="text-[13px] text-muted hover:text-primary transition-colors duration-200">
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Platform */}
          <div>
            <h5 className="text-[11px] font-bold uppercase tracking-[0.15em] mb-6 text-primary">
              Platform
            </h5>
            <ul className="space-y-3.5">
              <li>
                <Link href="/app/maintenance-tracking-system" className="text-[13px] text-muted hover:text-primary transition-colors duration-200">
                  MTS Mobile App
                </Link>
              </li>
              <li>
                <Link href="/resources/blogs" className="text-[13px] text-muted hover:text-primary transition-colors duration-200">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href="/resources/case-studies" className="text-[13px] text-muted hover:text-primary transition-colors duration-200">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[13px] text-muted hover:text-primary transition-colors duration-200">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Reach out to us */}
          <div>
            <h5 className="text-[11px] font-bold uppercase tracking-[0.15em] mb-6 text-primary">
              Reach out to us
            </h5>
            <ul className="space-y-3.5">
              <li>
                <a href="mailto:sales@gembaconnect.in" className="text-[13px] text-muted hover:text-primary transition-colors duration-200">
                  sales@gembaconnect.in
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Our Locations */}
          <div>
            <h5 className="text-[11px] font-bold uppercase tracking-[0.15em] mb-6 text-primary">
              Our Locations
            </h5>
            <div className="space-y-5">
              <div>
                <p className="text-[13px] font-semibold text-primary mb-0.5">India</p>
                <p className="text-[12px] leading-[1.7] text-muted">Headquarters</p>
              </div>
              <div>
                <p className="text-[13px] font-semibold text-primary mb-0.5">UAE</p>
                <p className="text-[12px] leading-[1.7] text-muted">Middle East Operations</p>
              </div>
              <div>
                <p className="text-[13px] font-semibold text-primary mb-0.5">Africa</p>
                <p className="text-[12px] leading-[1.7] text-muted">Africa Operations</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── BOTTOM BAR — logo center, socials right ── */}
      <div style={{ borderTop: "1px solid var(--border)" }}>
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left: location badges */}
          <div className="flex items-center gap-2 text-[12px] text-muted">
            <span>India</span>
            <span className="opacity-40">|</span>
            <span>UAE</span>
            <span className="opacity-40">|</span>
            <span>Africa</span>
          </div>

          {/* Center: Logo */}
          <Link href="/" className="inline-block">
            <Image src="/logo-dark.svg" alt="Gemba Connect" width={220} height={56} className={`h-14 w-auto ${isLight ? "" : "logo-for-dark"}`} />
            <Image src="/logo.svg" alt="Gemba Connect" width={220} height={56} className={`h-14 w-auto ${isLight ? "hidden" : "logo-for-light"}`} />
          </Link>

          {/* Right: Language + Social icons */}
          <div className="flex items-center gap-4">
            {/* Language selector */}
            <div ref={langRef} className="relative notranslate">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full border text-[12px] transition-all duration-300"
                style={{
                  borderColor: isLight ? "rgba(255,255,255,0.3)" : "var(--border)",
                  color: isLight ? "rgba(255,255,255,0.85)" : "var(--text-secondary)",
                }}
                aria-label="Select language"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-2.247m0 0A8.966 8.966 0 013 12c0-1.97.633-3.794 1.706-5.276" />
                </svg>
                <span className="max-w-[80px] truncate font-medium">{isTranslating ? "…" : selectedLang}</span>
                <svg className={`w-2.5 h-2.5 opacity-50 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {langOpen && (
                <div
                  className="absolute bottom-full mb-2 right-0 w-[220px] max-h-[320px] overflow-y-auto rounded-xl border shadow-xl z-50"
                  style={{
                    borderColor: isLight ? "rgba(255,255,255,0.2)" : "var(--border)",
                    background: isLight ? "rgba(60,140,70,0.95)" : "var(--surface)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <div className="p-1.5">
                    {countryDropdownList.languages.map((lang: { label: string; nativeLabel: string; lang: string }) => (
                      <button
                        key={lang.lang}
                        onClick={() => selectLanguage(lang.nativeLabel, lang.lang)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-[13px] transition-colors ${
                          selectedLang === lang.nativeLabel
                            ? "font-medium"
                            : "opacity-75 hover:opacity-100"
                        }`}
                        style={{ color: isLight ? "#fff" : "var(--text-secondary)" }}
                      >
                        <span className="flex items-center justify-between">
                          <span>{lang.nativeLabel}</span>
                          <span className="text-[11px] opacity-60 ml-2">{lang.label}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a
              href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
              className="w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 group"
              style={{ borderColor: isLight ? "rgba(255,255,255,0.3)" : "var(--border)" }}
            >
              <svg className="w-4 h-4 text-muted group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z" />
              </svg>
            </a>
            <a
              href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter / X"
              className="w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 group"
              style={{ borderColor: isLight ? "rgba(255,255,255,0.3)" : "var(--border)" }}
            >
              <svg className="w-4 h-4 text-muted group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* ── COPYRIGHT ── */}
      <div style={{ borderTop: "1px solid var(--border)" }}>
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          <span className="text-[11px] text-muted">
            © {new Date().getFullYear()} Gemba Connect. All rights reserved.
          </span>
          <span className="text-muted opacity-40 hidden sm:inline">·</span>
          <Link href="/privacy-policy" className="text-[11px] text-muted hover:text-primary transition-colors">Privacy Policy</Link>
          <span className="text-muted opacity-40 hidden sm:inline">·</span>
          <Link href="/terms-of-service" className="text-[11px] text-muted hover:text-primary transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}

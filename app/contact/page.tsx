"use client";

/* ════════════════════════════════════════════════════════════════════
   CONTACT PAGE — Get in Touch

   Two-column layout: left info panel (locations, email, response time)
   + right form card. Fully theme-aware using global design tokens.
   Matches homepage cinematic design language.
   ════════════════════════════════════════════════════════════════════ */

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "@/app/hooks/useTheme";
import {
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Globe,
  ArrowRight,
} from "lucide-react";

const COMPANY_SIZES = [
  "Select company size",
  "Under 50 cr",
  "50 cr – 200 cr",
  "200 cr – 500 cr",
  "500 cr – 1000 cr",
  "1000 cr+",
];

const LOCATIONS = [
  { region: "India", detail: "Headquarters", flag: "🇮🇳" },
  { region: "UAE", detail: "Middle East Operations", flag: "🇦🇪" },
  { region: "Africa", detail: "Africa Operations", flag: "🇿🇦" },
];

type FormStatus = "idle" | "sending" | "sent" | "error";

export default function ContactPage() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-5%" });
  const theme = useTheme();
  const isLight = theme === "light";

  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    companyName: "",
    jobTitle: "",
    companySize: "",
    message: "",
  });

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("sent");
        setForm({ fullName: "", email: "", phone: "", location: "", companyName: "", jobTitle: "", companySize: "", message: "" });
      } else {
        const data = await res.json();
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  const accentColor = isLight ? "#0E7FB8" : "#90D1F1";

  const inputClass =
    "w-full px-4 py-3.5 rounded-xl border text-[15px] outline-none transition-all duration-300 placeholder:text-muted focus:ring-2";

  const focusRing = isLight
    ? "focus:ring-[rgba(14,127,184,0.25)] focus:border-[rgba(14,127,184,0.5)]"
    : "focus:ring-[rgba(144,209,241,0.15)] focus:border-[rgba(144,209,241,0.3)]";

  const inputStyles: React.CSSProperties = {
    background: isLight ? "var(--surface-2)" : "rgba(255,255,255,0.04)",
    borderColor: "var(--border-strong)",
    color: "var(--text-primary)",
  };

  const labelClass = "block text-[13px] font-semibold mb-2";

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden py-[clamp(120px,14vh,180px)]"
      style={{ background: "var(--bg)" }}
    >
      {/* ── Background ── */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 70% 40% at 50% 0%, var(--glow), transparent)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(var(--border-strong) 1px, transparent 1px), linear-gradient(90deg, var(--border-strong) 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />
        <div
          className="absolute top-[10%] right-[5%] w-[500px] h-[500px] rounded-full blur-[120px]"
          style={{ background: isLight ? "rgba(14,127,184,0.05)" : "rgba(144,209,241,0.03)" }}
        />
        <div
          className="absolute bottom-[15%] left-[8%] w-[400px] h-[400px] rounded-full blur-[100px]"
          style={{ background: isLight ? "rgba(92,166,54,0.04)" : "rgba(200,248,169,0.02)" }}
        />
      </div>

      {/* Top gradient line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-[10%] right-[10%] h-px origin-center"
        style={{
          background: isLight
            ? "linear-gradient(90deg, transparent, rgba(14,127,184,0.15), transparent)"
            : "linear-gradient(90deg, transparent, rgba(144,209,241,0.2), transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-[var(--spacing-gutter)]">
        {/* ── Page header ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-[clamp(48px,6vw,80px)]"
        >
          <span
            className="block mb-6 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em]"
            style={{ color: `${accentColor}66` }}
          >
            Get in touch
          </span>
          <h1 className="font-black leading-[1.05] tracking-[-0.04em] text-[clamp(32px,5vw,64px)] text-primary mb-5">
            Let&apos;s Build Your{" "}
            <span style={{ color: "var(--accent-1)" }}>Operations Platform</span>
          </h1>
          <p className="text-[clamp(15px,1.2vw,18px)] leading-[1.7] text-secondary max-w-[560px] mx-auto">
            Whether you need a warehouse system, fleet tracker, or full digitization — we&apos;ll scope the right solution in a free consultation.
          </p>
        </motion.div>

        {/* ── Two-column layout: Info + Form ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8 lg:gap-12 items-start">

          {/* ── LEFT: Info panel ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {/* Contact details card */}
            <div
              className="rounded-2xl border p-7 space-y-6"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
                boxShadow: isLight ? "0 4px 20px rgba(10,18,32,0.05)" : "0 4px 20px rgba(0,0,0,0.25)",
              }}
            >
              {/* Email */}
              <a
                href="mailto:sales@gembaconnect.in"
                className="flex items-start gap-4 group"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    background: isLight ? "rgba(14,127,184,0.08)" : "rgba(144,209,241,0.06)",
                    border: `1px solid ${isLight ? "rgba(14,127,184,0.15)" : "rgba(144,209,241,0.10)"}`,
                  }}
                >
                  <Mail size={18} strokeWidth={1.5} style={{ color: accentColor }} />
                </div>
                <div>
                  <p className="text-[12px] font-medium text-muted uppercase tracking-[0.1em] mb-1">Email us</p>
                  <p className="text-[15px] font-semibold text-primary group-hover:text-[var(--accent-1)] transition-colors duration-200">
                    sales@gembaconnect.in
                  </p>
                </div>
              </a>

              {/* Divider */}
              <div className="h-px" style={{ background: "var(--border)" }} />

              {/* Response time */}
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    background: isLight ? "rgba(92,166,54,0.08)" : "rgba(200,248,169,0.06)",
                    border: `1px solid ${isLight ? "rgba(92,166,54,0.15)" : "rgba(200,248,169,0.10)"}`,
                  }}
                >
                  <Clock size={18} strokeWidth={1.5} style={{ color: "var(--accent-2)" }} />
                </div>
                <div>
                  <p className="text-[12px] font-medium text-muted uppercase tracking-[0.1em] mb-1">Response time</p>
                  <p className="text-[15px] font-semibold text-primary">Within 24 hours</p>
                  <p className="text-[13px] text-muted mt-0.5">Mon – Sat, 9 AM – 6 PM IST</p>
                </div>
              </div>
            </div>

            {/* Locations we serve */}
            <div
              className="rounded-2xl border p-7"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
                boxShadow: isLight ? "0 4px 20px rgba(10,18,32,0.05)" : "0 4px 20px rgba(0,0,0,0.25)",
              }}
            >
              <div className="flex items-center gap-2.5 mb-5">
                <Globe size={16} strokeWidth={1.5} style={{ color: accentColor, opacity: 0.7 }} />
                <p className="text-[12px] font-bold text-muted uppercase tracking-[0.12em]">
                  Locations we serve
                </p>
              </div>
              <div className="space-y-4">
                {LOCATIONS.map((loc) => (
                  <div
                    key={loc.region}
                    className="flex items-center gap-3.5 p-3 rounded-xl transition-colors duration-200"
                    style={{
                      background: isLight ? "rgba(14,127,184,0.03)" : "rgba(144,209,241,0.02)",
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 text-[18px]"
                      style={{
                        background: isLight ? "rgba(14,127,184,0.06)" : "rgba(144,209,241,0.05)",
                      }}
                    >
                      {loc.flag}
                    </div>
                    <div>
                      <p className="text-[14px] font-semibold text-primary leading-tight">{loc.region}</p>
                      <p className="text-[12px] text-muted">{loc.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust line */}
            <div className="flex items-center gap-3 px-2">
              <MapPin size={14} strokeWidth={1.5} className="text-muted flex-shrink-0" />
              <p className="text-[12px] text-muted leading-[1.6]">
                Serving manufacturing, logistics, and distribution companies across <strong className="text-secondary font-medium">India, Middle East &amp; Africa</strong>.
              </p>
            </div>
          </motion.div>

          {/* ── RIGHT: Form card ── */}
          {status === "sent" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl border text-center py-20 px-8"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
                boxShadow: isLight ? "0 8px 32px rgba(10,18,32,0.06)" : "0 8px 32px rgba(0,0,0,0.3)",
              }}
            >
              <div
                className="mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-6"
                style={{ background: isLight ? "rgba(92,166,54,0.10)" : "rgba(200,248,169,0.08)" }}
              >
                <CheckCircle2 size={32} style={{ color: "var(--accent-2)" }} />
              </div>
              <h2 className="text-[24px] font-bold text-primary mb-3">
                Thank you for reaching out!
              </h2>
              <p className="text-[15px] text-secondary max-w-[400px] mx-auto mb-8">
                We&apos;ve received your message and will get back to you within 24 hours.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="text-[14px] font-semibold px-6 py-3 rounded-full border transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                style={{
                  borderColor: isLight ? "rgba(14,127,184,0.30)" : "rgba(144,209,241,0.20)",
                  color: "var(--accent-1)",
                  background: isLight ? "rgba(14,127,184,0.06)" : "rgba(144,209,241,0.06)",
                }}
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border p-[clamp(24px,4vw,40px)] space-y-5"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
                boxShadow: isLight ? "0 8px 32px rgba(10,18,32,0.06)" : "0 8px 32px rgba(0,0,0,0.3)",
              }}
            >
              {/* Form heading */}
              <div className="mb-2">
                <h2 className="text-[20px] font-bold text-primary tracking-[-0.02em]">
                  Schedule a Free Consultation
                </h2>
                <p className="text-[13px] text-muted mt-1">
                  Fill in your details and we&apos;ll reach out to you.
                </p>
              </div>

              {/* Row 1: Full name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className={labelClass} style={{ color: "var(--text-primary)" }}>
                    Full name <span className="text-[var(--accent-1)]">*</span>
                  </label>
                  <input
                    id="contact-name" type="text" required
                    value={form.fullName} onChange={(e) => update("fullName", e.target.value)}
                    className={`${inputClass} ${focusRing}`} style={inputStyles}
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className={labelClass} style={{ color: "var(--text-primary)" }}>
                    Email <span className="text-[var(--accent-1)]">*</span>
                  </label>
                  <input
                    id="contact-email" type="email" required
                    value={form.email} onChange={(e) => update("email", e.target.value)}
                    className={`${inputClass} ${focusRing}`} style={inputStyles}
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              {/* Row 2: Phone + Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-phone" className={labelClass} style={{ color: "var(--text-primary)" }}>
                    Phone
                  </label>
                  <input
                    id="contact-phone" type="tel"
                    value={form.phone} onChange={(e) => update("phone", e.target.value)}
                    className={`${inputClass} ${focusRing}`} style={inputStyles}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label htmlFor="contact-location" className={labelClass} style={{ color: "var(--text-primary)" }}>
                    Location
                  </label>
                  <input
                    id="contact-location" type="text"
                    value={form.location} onChange={(e) => update("location", e.target.value)}
                    className={`${inputClass} ${focusRing}`} style={inputStyles}
                    placeholder="City, Country"
                  />
                </div>
              </div>

              {/* Row 3: Company Name + Job Title */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-company" className={labelClass} style={{ color: "var(--text-primary)" }}>
                    Company Name
                  </label>
                  <input
                    id="contact-company" type="text"
                    value={form.companyName} onChange={(e) => update("companyName", e.target.value)}
                    className={`${inputClass} ${focusRing}`} style={inputStyles}
                    placeholder="Your company"
                  />
                </div>
                <div>
                  <label htmlFor="contact-title" className={labelClass} style={{ color: "var(--text-primary)" }}>
                    Job Title
                  </label>
                  <input
                    id="contact-title" type="text"
                    value={form.jobTitle} onChange={(e) => update("jobTitle", e.target.value)}
                    className={`${inputClass} ${focusRing}`} style={inputStyles}
                    placeholder="e.g. Operations Head"
                  />
                </div>
              </div>

              {/* Company Size */}
              <div>
                <label htmlFor="contact-size" className={labelClass} style={{ color: "var(--text-primary)" }}>
                  Company Size
                </label>
                <select
                  id="contact-size"
                  value={form.companySize}
                  onChange={(e) => update("companySize", e.target.value)}
                  className={`${inputClass} ${focusRing} appearance-none cursor-pointer`}
                  style={{
                    backgroundColor: isLight ? "var(--surface-2)" : "rgba(255,255,255,0.04)",
                    borderColor: "var(--border-strong)",
                    color: "var(--text-primary)",
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='${isLight ? "%230A1220" : "%23F5F7FA"}' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 16px center",
                    paddingRight: "44px",
                  }}
                >
                  {COMPANY_SIZES.map((size) => (
                    <option key={size} value={size === "Select company size" ? "" : size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className={labelClass} style={{ color: "var(--text-primary)" }}>
                  Message
                </label>
                <textarea
                  id="contact-message" rows={4}
                  value={form.message} onChange={(e) => update("message", e.target.value)}
                  className={`${inputClass} ${focusRing} resize-y min-h-[120px]`}
                  style={inputStyles}
                  placeholder="To better assist you, please describe how we can help..."
                />
              </div>

              {/* Error */}
              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-[14px]"
                  style={{
                    background: isLight ? "rgba(220,38,38,0.06)" : "rgba(252,129,129,0.08)",
                    color: isLight ? "#DC2626" : "#FC8181",
                    border: `1px solid ${isLight ? "rgba(220,38,38,0.15)" : "rgba(252,129,129,0.15)"}`,
                  }}
                >
                  <AlertCircle size={16} className="flex-shrink-0" />
                  {errorMsg}
                </motion.div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 font-semibold text-[14px] px-9 py-4 rounded-full transition-all duration-500 hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0 cursor-pointer"
                style={{
                  background: isLight ? "#0E7FB8" : "#90D1F1",
                  color: isLight ? "#fff" : "#0A1220",
                  boxShadow: isLight
                    ? "0 6px 24px rgba(14,127,184,0.25)"
                    : "0 6px 24px rgba(144,209,241,0.15)",
                }}
              >
                {status === "sending" ? "Sending..." : "Submit Request"}
                <ArrowRight size={16} strokeWidth={2} className="group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </motion.form>
          )}
        </div>
      </div>
    </section>
  );
}

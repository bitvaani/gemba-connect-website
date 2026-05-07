/* ════════════════════════════════════════════════════════════════════
   WMS FAQ — Server component with native <details>/<summary>

   Two-column layout: Left info panel + Right accordion.
   SEO/AEO: FAQPage JSON-LD + semantic HTML. All answers always in DOM.
   ════════════════════════════════════════════════════════════════════ */

import Link from "next/link";

const FAQS = [
  {
    q: "What is a Warehouse Management System (WMS)?",
    a: "A WMS is software that manages and optimizes warehouse operations, including real-time inventory tracking, storage, picking, and dispatch.",
  },
  {
    q: "How is WMS different from ERP?",
    a: "ERP systems manage business data, while WMS focuses on real-time warehouse execution. A WMS extends ERP capabilities into operational control.",
  },
  {
    q: "Can this WMS integrate with my existing ERP?",
    a: "Yes, it integrates with systems like SAP, Tally, and others without requiring replacement.",
  },
  {
    q: "How long does implementation take?",
    a: "Most warehouses go live within 4–6 weeks.",
  },
  {
    q: "Does it require barcode systems?",
    a: "Yes, barcode-based tracking ensures high accuracy and real-time validation.",
  },
  {
    q: "What ROI can I expect?",
    a: "Typical results include improved accuracy, reduced costs, faster operations, and better inventory control.",
  },
  {
    q: "Can it handle multiple warehouses?",
    a: "Yes, it provides unified visibility and control across all locations.",
  },
];

export default function WmsFAQ() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section
      id="wms-faq"
      aria-labelledby="wms-faq-heading"
      className="relative mx-auto py-[clamp(80px,10vw,140px)] max-w-[1240px] px-[var(--spacing-gutter)]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ── Two-column layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-10 lg:gap-16 items-start">

        {/* LEFT: Info panel */}
        <div className="lg:sticky lg:top-32">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.15em] mb-6"
            style={{
              color: "var(--accent-1)",
              background: "color-mix(in srgb, var(--accent-1) 8%, transparent)",
              border: "1px solid color-mix(in srgb, var(--accent-1) 15%, transparent)",
            }}
          >
            FAQs
          </span>

          <h2
            id="wms-faq-heading"
            className="font-black leading-[1.08] tracking-[-0.035em] text-[clamp(26px,3.5vw,48px)] text-primary mb-5"
          >
            Frequently asked <span style={{ color: "var(--accent-1)" }}>questions</span>
          </h2>

          <p className="text-[15px] leading-[1.7] text-secondary mb-8 max-w-[340px]">
            Everything you need to know about our Warehouse Management System: features, integrations, deployment, and support.
          </p>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center font-semibold text-[14px] px-7 py-3.5 rounded-full transition-all duration-500 hover:-translate-y-0.5"
            style={{
              background: "var(--accent-1)",
              color: "var(--bg)",
              boxShadow: "0 4px 16px color-mix(in srgb, var(--accent-1) 25%, transparent)",
            }}
          >
            Have more questions?
          </Link>
        </div>

        {/* RIGHT: Accordion */}
        <div className="border-t" style={{ borderColor: "var(--border)" }}>
          {FAQS.map((f) => (
            <details
              key={f.q}
              className="group border-b"
              style={{ borderColor: "var(--border)" }}
            >
              <summary
                className="
                  flex cursor-pointer list-none items-center justify-between
                  gap-6 py-5 text-left
                  [&::-webkit-details-marker]:hidden
                "
              >
                <h3 className="text-[15px] font-semibold leading-[1.45] tracking-[-0.01em] text-primary transition-colors duration-200 group-open:text-[var(--accent-1)] group-hover:text-[var(--accent-1)]">
                  {f.q}
                </h3>
                {/* Chevron icon — rotates on open */}
                <svg
                  aria-hidden="true"
                  className="w-5 h-5 shrink-0 text-muted transition-transform duration-300 group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </summary>

              <div className="grid transition-all duration-300 ease-in-out grid-rows-[0fr] group-open:grid-rows-[1fr]">
                <div className="overflow-hidden">
                  <p className="pb-5 text-[14px] leading-[1.75] text-secondary pr-10">
                    {f.a}
                  </p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

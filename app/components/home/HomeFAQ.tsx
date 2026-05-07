/* ════════════════════════════════════════════════════════════════════
   FAQ SECTION — Home Page

   Two-column layout: Left info panel + Right accordion.
   WHY <details>/<summary> over JS-state accordion:
   ● All answer text is always in the DOM → every word is indexed by
     Google, Perplexity, ChatGPT and other crawlers regardless of
     open/closed state.
   ● FAQPage JSON-LD below handles Google rich-results + AEO extraction.
   ● No "use client", no hydration cost — renders as a server component.
   ● Keyboard navigation, focus management, and ARIA handled natively
     by the browser (no manual aria-expanded / aria-controls wiring).
   ● Smooth expand/collapse via CSS-only without any JS.

   SEO/AEO/GEO: FAQPage JSON-LD + semantic HTML <h2>/<dl>/<details>
   + named entities (ERP, OEE, OPC-UA, SAP, MTBF…) in answer text.
   ════════════════════════════════════════════════════════════════════ */

import Link from "next/link";

const FAQS = [
  {
    q: "What is Gemba Connect?",
    a: "Gemba Connect is a connected-operations platform that unifies people, machines, and management systems into a single digital thread for industrial teams. It digitizes workflows, automates data capture, and synchronizes shop-floor execution with ERP, MES, and IoT systems in real time.",
  },
  {
    q: "How does Gemba Connect improve factory productivity?",
    a: "By digitizing human touchpoints, capturing machine signals (OEE, takt, MTBF) automatically, and connecting management systems, Gemba Connect helps teams achieve 25–40% productivity gains and 60% faster decision cycles within the first two quarters of deployment.",
  },
  {
    q: "Is Gemba Connect compatible with my existing ERP or MES?",
    a: "Yes. Gemba Connect ships with pre-built, bi-directional connectors for SAP, Oracle, Microsoft Dynamics, NetSuite, and Infor. Custom integrations are available via REST APIs and standard industrial protocols (OPC-UA, MQTT, Modbus).",
  },
  {
    q: "What data does the platform collect from the shop floor?",
    a: "Gemba Connect collects operator checklists, shift handovers, machine signals (OEE, downtime, cycle time), maintenance events, and management KPIs, each enriched with production context such as SKU, batch, shift, and operator identity.",
  },
  {
    q: "How is our data secured on Gemba Connect?",
    a: "Gemba Connect uses enterprise-grade AES-256 encryption at rest and in transit, role-based access controls, MFA, and immutable audit logs. The platform is SOC 2 Type II compliant and supports customer-managed encryption keys.",
  },
  {
    q: "Can Gemba Connect be deployed on-premises or in the cloud?",
    a: "Both. Gemba Connect supports SaaS (cloud-hosted), private cloud, and on-premises deployments. Hybrid models are also supported for organizations with specific data-residency or air-gap requirements.",
  },
  {
    q: "How long does implementation take?",
    a: "Most teams achieve a full go-live within 8–12 weeks. Modular onboarding means individual layers (People, Machines, Management systems) can be activated incrementally, allowing teams to capture value from week one.",
  },
  {
    q: "What ongoing support does Gemba Connect provide?",
    a: "Every customer receives a dedicated Customer Success Manager, 24/7 technical support, and access to continuous product updates. We also provide change management playbooks, training, and quarterly business reviews to drive long-term value.",
  },
];

export default function HomeFAQ() {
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
      id="faq"
      aria-labelledby="faq-heading"
      className="relative mx-auto py-[clamp(80px,10vw,140px)] max-w-[1240px] px-[var(--spacing-gutter)]"
    >
      {/* FAQPage JSON-LD — primary AEO/GEO signal */}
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
            id="faq-heading"
            className="font-black leading-[1.08] tracking-[-0.035em] text-[clamp(26px,3.5vw,48px)] text-primary mb-5"
          >
            Frequently asked <span style={{ color: "var(--accent-1)" }}>questions</span>
          </h2>

          <p className="text-[15px] leading-[1.7] text-secondary mb-8 max-w-[340px]">
            Find quick answers to common questions about Gemba Connect&apos;s platform, deployment, integrations, and support.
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

              {/* Answer — always in DOM; height animated via grid trick */}
              <div
                className="
                  grid transition-all duration-300 ease-in-out
                  grid-rows-[0fr] group-open:grid-rows-[1fr]
                "
              >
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

"use client";

/* ════════════════════════════════════════════════════════════════════
   SECTION · PLATFORM OVERVIEW — Product Showcase Grid (2026)

   Modern staggered card grid. Each product gets a generous card
   with its animated SVG illustration front-and-center. Desktop
   uses a 2-column layout with alternating illustration/content
   positioning creating a zig-zag rhythm. Cards reveal on scroll.
   ════════════════════════════════════════════════════════════════════ */

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useTheme } from "@/app/hooks/useTheme";

import SceneWMS from "@/app/components/header-illustrations/SceneWMS";
import SceneCRM from "@/app/components/header-illustrations/SceneCRM";
import Scene3PL from "@/app/components/header-illustrations/Scene3PL";
import SceneQCS from "@/app/components/header-illustrations/SceneQCS";
import SceneMTS from "@/app/components/header-illustrations/SceneMTS";
import SceneFTS from "@/app/components/header-illustrations/SceneFTS";

type Product = {
  key: string;
  tag: string;
  title: string;
  description: string;
  href: string;
  accent: string;
  accentLight: string;
  Scene: () => React.JSX.Element;
};

const PRODUCTS: Product[] = [
  {
    key: "wms",
    tag: "Warehouse",
    title: "Warehouse Management",
    description:
      "Inventory, picking, put-away and cycle counts across every site, bin and SKU — live.",
    href: "/products/warehouse-management",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    Scene: SceneWMS,
  },
  {
    key: "crm",
    tag: "CRM",
    title: "Customer Relationships",
    description:
      "Pipeline, quoting and the full order lifecycle, connected to factory execution.",
    href: "/products/customer-relationship-management",
    accent: "#C8F8A9",
    accentLight: "#4A8A3A",
    Scene: SceneCRM,
  },
  {
    key: "3pl",
    tag: "Logistics",
    title: "3PL Solutions",
    description:
      "Multi-tenant billing, SLA monitoring and shipment visibility across every client.",
    href: "/products/third-party-logistics",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    Scene: Scene3PL,
  },
  {
    key: "qcs",
    tag: "Quality",
    title: "Quality Control",
    description:
      "Inspection checklists, NC tracking, CAPA workflows and ISO 9001 readiness.",
    href: "/products/quality-control",
    accent: "#C8F8A9",
    accentLight: "#4A8A3A",
    Scene: SceneQCS,
  },
  {
    key: "mts",
    tag: "Maintenance",
    title: "Maintenance Tracking",
    description:
      "Preventive and predictive CMMS with work orders, asset histories and IoT condition monitoring.",
    href: "/products/maintenance-tracking",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    Scene: SceneMTS,
  },
  {
    key: "fts",
    tag: "Fleet",
    title: "Fleet Tracking",
    description:
      "Live GPS tracking, geofencing, driver behaviour, fuel analytics and real-time ETAs.",
    href: "/products/fleet-tracking",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    Scene: SceneFTS,
  },
];

/* ── Individual Product Card ── */
function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-8%" });
  const theme = useTheme();
  const isLight = theme === "light";
  const accent = isLight ? product.accentLight : product.accent;
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-2xl border overflow-hidden"
      style={{
        borderColor: isLight ? "rgba(10,18,32,0.08)" : "rgba(255,255,255,0.06)",
        background: isLight ? "#FFFFFF" : "rgba(11,17,23,0.6)",
        boxShadow: isLight
          ? "0 1px 3px rgba(10,18,32,0.04)"
          : "none",
      }}
    >
      {/* Illustration side */}
      <div
        className={`relative overflow-hidden ${
          isEven ? "lg:order-1" : "lg:order-2"
        }`}
        style={{
          background: isLight
            ? `linear-gradient(135deg, rgba(${product.accent === "#90D1F1" ? "14,127,184" : "92,166,54"},0.04) 0%, rgba(${product.accent === "#90D1F1" ? "14,127,184" : "92,166,54"},0.01) 100%)`
            : `linear-gradient(135deg, ${product.accent}08 0%, ${product.accent}02 100%)`,
        }}
      >
        {/* Hover glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at ${isEven ? "70% 50%" : "30% 50%"}, ${accent}10, transparent 70%)`,
          }}
          aria-hidden="true"
        />

        <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[260px] lg:min-h-[340px] flex items-center justify-center p-6 lg:p-10">
          <div
            className="w-full h-full max-w-[420px] max-h-[320px] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          >
            <product.Scene />
          </div>
        </div>

        {/* Number badge */}
        <div
          className="absolute top-5 left-5 flex items-center justify-center w-9 h-9 rounded-full"
          style={{
            background: `${accent}14`,
            border: `1px solid ${accent}20`,
          }}
        >
          <span
            className="font-[var(--font-mono)] text-[11px] font-bold"
            style={{ color: accent }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Content side */}
      <div
        className={`relative flex flex-col justify-center p-[clamp(24px,3vw,48px)] ${
          isEven ? "lg:order-2" : "lg:order-1"
        }`}
      >
        {/* Top accent line on mobile */}
        <div
          className="absolute top-0 left-[10%] right-[10%] h-px lg:hidden"
          style={{
            background: `linear-gradient(90deg, transparent, ${accent}30, transparent)`,
          }}
        />

        {/* Vertical accent line on the joining edge (desktop) */}
        <div
          className={`hidden lg:block absolute top-[10%] bottom-[10%] w-px ${
            isEven ? "left-0" : "right-0"
          }`}
          style={{
            background: `linear-gradient(180deg, transparent, ${accent}25, transparent)`,
          }}
        />

        <span
          className="inline-block mb-4 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em]"
          style={{ color: accent }}
        >
          {product.tag}
        </span>

        <h3 className="text-[clamp(22px,2.2vw,32px)] font-black tracking-[-0.03em] leading-[1.1] text-primary mb-4">
          {product.title}
        </h3>

        <p className="text-[clamp(14px,1.1vw,16px)] leading-[1.75] text-secondary mb-8 max-w-[440px]">
          {product.description}
        </p>

        <Link
          href={product.href}
          className="group/btn inline-flex w-fit items-center gap-2.5 rounded-full border px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.15em] transition-all duration-300"
          style={{
            color: accent,
            borderColor: `${accent}40`,
            background: `${accent}08`,
          }}
          onMouseEnter={(e) => {
            const t = e.currentTarget;
            t.style.background = accent;
            t.style.color = isLight ? "#FFFFFF" : "var(--bg)";
            t.style.borderColor = accent;
          }}
          onMouseLeave={(e) => {
            const t = e.currentTarget;
            t.style.background = `${accent}08`;
            t.style.color = accent;
            t.style.borderColor = `${accent}40`;
          }}
        >
          <span>Explore {product.tag}</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </Link>
      </div>
    </motion.div>
  );
}

/* ── Main Section ── */
export default function PlatformOverview() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerInView = useInView(sectionRef, { once: true, margin: "-5%" });

  return (
    <section
      ref={sectionRef}
      id="platform"
      className="relative w-full overflow-hidden py-[clamp(80px,12vw,160px)]"
      style={{ background: "var(--bg)" }}
    >
      <div className="mx-auto max-w-[1200px] px-[var(--spacing-gutter)]">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-[clamp(48px,6vw,80px)] max-w-[680px]"
        >
          <div className="mb-5 flex items-center gap-3">
            <span
              aria-hidden
              className="h-px w-10 bg-[var(--border-strong)]"
            />
            <span className="font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.4em] text-muted">
              Platform
            </span>
          </div>
          <h2 className="font-black leading-[1.05] tracking-[-0.035em] text-[clamp(30px,4.2vw,52px)] text-primary">
            One platform.{" "}
            <span style={{ color: "var(--accent-1)" }}>Seven systems.</span>
          </h2>
          <p className="mt-4 max-w-[520px] text-[clamp(14px,1.1vw,17px)] leading-[1.7] text-secondary">
            Each system is live, connected and purpose-built for industrial
            teams. Click any product to explore its full capabilities.
          </p>
        </motion.div>

        {/* ── Product Grid — staggered zig-zag ── */}
        <div className="flex flex-col gap-5 lg:gap-6">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.key} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

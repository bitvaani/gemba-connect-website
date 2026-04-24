"use client";

/* ════════════════════════════════════════════════════════════════════
   SECTION · PLATFORM OVERVIEW
   3×3 grid: intro tile + 7 product tiles + see-all CTA tile.
   Each tile is compact with scene strip on top and copy below.
   ════════════════════════════════════════════════════════════════════ */

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";

import SceneWMS from "@/app/components/header-illustrations/SceneWMS";
import SceneCRM from "@/app/components/header-illustrations/SceneCRM";
import Scene3PL from "@/app/components/header-illustrations/Scene3PL";
import SceneQCS from "@/app/components/header-illustrations/SceneQCS";
import SceneMTS from "@/app/components/header-illustrations/SceneMTS";
import ScenePTS from "@/app/components/header-illustrations/ScenePTS";
import SceneFTS from "@/app/components/header-illustrations/SceneFTS";

type ProductCard = {
  key: string;
  tag: string;
  title: string;
  description: string;
  href: string;
  Scene: () => React.JSX.Element;
};

const PRODUCTS: ProductCard[] = [
  {
    key: "wms",
    tag: "Warehouse",
    title: "Warehouse Management",
    description: "Inventory, picking, put-away and cycle counts in real time.",
    href: "/erp-solutions/wms",
    Scene: SceneWMS,
  },
  {
    key: "crm",
    tag: "CRM",
    title: "Customer Relationships",
    description: "Pipeline, quoting, and orders connected to factory execution.",
    href: "/erp-solutions/crm",
    Scene: SceneCRM,
  },
  {
    key: "3pl",
    tag: "Logistics",
    title: "3PL Solutions",
    description: "Multi-tenant billing, SLA monitoring, and shipment visibility.",
    href: "/erp-solutions/3pl-solutions",
    Scene: Scene3PL,
  },
  {
    key: "qcs",
    tag: "Quality",
    title: "Quality Control",
    description: "Inspection checklists, NC tracking, CAPA, ISO 9001 ready.",
    href: "/erp-solutions/qcs",
    Scene: SceneQCS,
  },
  {
    key: "mts",
    tag: "Maintenance",
    title: "Maintenance Tracking",
    description: "Preventive and predictive CMMS with IoT condition monitoring.",
    href: "/erp-solutions/mts",
    Scene: SceneMTS,
  },
  {
    key: "pts",
    tag: "Pricing",
    title: "Price Tracking",
    description: "Competitor rates, market trends, and dynamic pricing alerts.",
    href: "/erp-solutions/pts",
    Scene: ScenePTS,
  },
  {
    key: "fts",
    tag: "Fleet",
    title: "Fleet Tracking",
    description: "GPS, geofencing, driver behaviour, and real-time ETAs.",
    href: "/erp-solutions/fts",
    Scene: SceneFTS,
  },
];

export default function PlatformOverview() {
  return (
    <section
      id="platform"
      className="relative w-full py-16 sm:py-20 lg:py-24"
      style={{ background: "var(--bg)" }}
    >
      <div className="mx-auto max-w-[1280px] px-[var(--spacing-gutter)]">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <IntroTile />
          {PRODUCTS.map((p, i) => (
            <ProductTile key={p.key} product={p} index={i} />
          ))}
          <SeeAllTile />
        </div>
      </div>
    </section>
  );
}

/* ── Intro tile (cell 1) ──────────────────────────────────── */

function IntroTile() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
      className="relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6"
      style={{
        background:
          "linear-gradient(145deg, rgba(var(--accent-1-rgb, 14,127,184), 0.08) 0%, rgba(var(--accent-1-rgb, 14,127,184), 0.02) 100%)",
        borderColor: "var(--border)",
        minHeight: "260px",
      }}
    >
      <div>
        <div className="mb-3 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent-1)" }} />
          <span className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.32em] text-muted">
            Platform Overview
          </span>
        </div>
        <h2 className="text-[22px] font-bold leading-[1.15] tracking-[-0.02em] text-primary sm:text-[24px]">
          One platform. <br />Seven systems.
        </h2>
      </div>
      <p className="mt-4 text-[12.5px] leading-[1.55] text-secondary">
        Every system is purpose-built for industrial teams, connected by the
        same data layer, and live across every site you run.
      </p>
    </motion.div>
  );
}

/* ── See-all CTA tile (cell 9) ────────────────────────────── */

function SeeAllTile() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.55, delay: 0.1, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <Link
        href="/erp-solutions"
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1"
        style={{
          background: "var(--text-primary)",
          color: "var(--bg)",
          borderColor: "var(--text-primary)",
          minHeight: "260px",
        }}
      >
        <div>
          <span
            className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.32em]"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            Full catalog
          </span>
          <h3 className="mt-3 text-[22px] font-bold leading-[1.15] tracking-[-0.02em]">
            Explore every system.
          </h3>
        </div>
        <div className="mt-4 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em]">
          <span>See all products</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </Link>
    </motion.div>
  );
}

/* ── Product tile ─────────────────────────────────────────── */

function ProductTile({ product, index }: { product: ProductCard; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (inView && !mounted) setMounted(true);
  }, [inView, mounted]);

  const Scene = product.Scene;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.05, 0.3),
        ease: [0.2, 0.7, 0.2, 1],
      }}
    >
      <Link
        href={product.href}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1"
        style={{
          background: "var(--surface, rgba(255,255,255,0.02))",
          borderColor: "var(--border)",
          minHeight: "260px",
        }}
      >
        {/* Scene strip */}
        <div
          className="relative w-full overflow-hidden"
          style={{
            aspectRatio: "5 / 3",
            background:
              "linear-gradient(180deg, rgba(var(--accent-1-rgb, 14,127,184), 0.06) 0%, rgba(var(--accent-1-rgb, 14,127,184), 0.015) 100%)",
          }}
        >
          {mounted ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <Scene />
            </div>
          ) : null}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(var(--accent-1-rgb, 14,127,184), 0.12) 0%, transparent 70%)",
            }}
          />
          <span
            className="pointer-events-none absolute right-3 top-3 font-[var(--font-mono)] text-[9px] uppercase tracking-[0.22em] text-muted"
          >
            0{index + 1}
          </span>
        </div>

        {/* Copy block */}
        <div className="flex flex-1 flex-col gap-1.5 p-5">
          <span
            className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.28em]"
            style={{ color: "var(--accent-1)" }}
          >
            {product.tag}
          </span>
          <h3 className="text-[15px] font-semibold leading-tight tracking-[-0.01em] text-primary">
            {product.title}
          </h3>
          <p className="text-[12px] leading-[1.55] text-secondary">
            {product.description}
          </p>

          <div
            className="mt-auto flex items-center gap-1.5 pt-3 text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300"
            style={{ color: "var(--accent-1)" }}
          >
            <span>Explore</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

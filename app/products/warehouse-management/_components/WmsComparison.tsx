"use client";

/* ════════════════════════════════════════════════════════════════════
   WMS COMPARISON — WMS vs Traditional Systems table
   ════════════════════════════════════════════════════════════════════ */

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTheme } from "@/app/hooks/useTheme";
import { X, Minus, Check } from "lucide-react";

const ROWS = [
  { capability: "Real-time inventory visibility", manual: false, erp: "partial", wms: true },
  { capability: "Barcode-based tracking", manual: false, erp: false, wms: true },
  { capability: "Automated putaway logic", manual: false, erp: false, wms: true },
  { capability: "Guided picking & validation", manual: false, erp: false, wms: true },
  { capability: "FIFO / FEFO enforcement", manual: false, erp: "partial", wms: true },
  { capability: "Multi-warehouse control", manual: false, erp: "partial", wms: true },
  { capability: "Live dashboards & analytics", manual: false, erp: "partial", wms: true },
  { capability: "Cycle count automation", manual: false, erp: false, wms: true },
  { capability: "Stockout early warnings", manual: false, erp: false, wms: true },
  { capability: "Audit-ready traceability", manual: false, erp: "partial", wms: true },
  { capability: "ERP integration", manual: false, erp: true, wms: true },
  { capability: "Go live in 4–6 weeks", manual: true, erp: false, wms: true },
];

function CellIcon({ value }: { value: boolean | string }) {
  if (value === true) return <Check size={18} strokeWidth={3} className="text-emerald-600 dark:text-emerald-400" />;
  if (value === "partial") return <Minus size={18} strokeWidth={3} className="text-amber-500 dark:text-amber-400" />;
  return <X size={18} strokeWidth={3} className="text-red-500 dark:text-red-400" />;
}

export default function WmsComparison() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-8%" });
  const theme = useTheme();
  const isLight = theme === "light";
  const accentColor = isLight ? "#0E7FB8" : "#90D1F1";

  return (
    <section
      ref={sectionRef}
      className="relative py-[clamp(80px,12vw,160px)] overflow-hidden"
      style={{ background: "var(--surface)" }}
    >
      <div className="relative z-10 mx-auto max-w-[900px] px-[var(--spacing-gutter)]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-[clamp(48px,6vw,80px)]"
        >
          <span className="block mb-6 font-[var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.35em] text-[rgba(144,209,241,0.4)]">
            Comparison
          </span>
          <h2 className="font-black leading-[1.05] tracking-[-0.04em] text-[clamp(28px,4.5vw,56px)] text-primary max-w-[700px] mx-auto">
            WMS vs{" "}
            <span style={{ color: "var(--accent-1)" }}>Traditional Systems</span>
          </h2>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-x-auto rounded-xl border"
          style={{
            borderColor: isLight ? "rgba(10,18,32,0.08)" : "rgba(255,255,255,0.06)",
          }}
        >
          <table className="w-full text-left">
            <thead>
              <tr
                style={{
                  background: isLight ? "rgba(14,127,184,0.04)" : "rgba(144,209,241,0.04)",
                }}
              >
                <th className="px-5 py-4 text-[13px] font-bold text-primary tracking-[-0.01em]">
                  Capability
                </th>
                <th className="px-5 py-4 text-[12px] font-semibold text-muted text-center whitespace-nowrap">
                  Manual Systems
                </th>
                <th className="px-5 py-4 text-[12px] font-semibold text-muted text-center whitespace-nowrap">
                  ERP Only
                </th>
                <th
                  className="px-5 py-4 text-[12px] font-bold text-center whitespace-nowrap"
                  style={{ color: accentColor }}
                >
                  This WMS
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr
                  key={row.capability}
                  className="border-t"
                  style={{
                    borderColor: isLight ? "rgba(10,18,32,0.06)" : "rgba(255,255,255,0.04)",
                    background: i % 2 === 0
                      ? "transparent"
                      : isLight ? "rgba(0,0,0,0.01)" : "rgba(255,255,255,0.01)",
                  }}
                >
                  <td className="px-5 py-3.5 text-[14px] text-secondary">{row.capability}</td>
                  <td className="px-5 py-3.5 text-center"><CellIcon value={row.manual} /></td>
                  <td className="px-5 py-3.5 text-center"><CellIcon value={row.erp} /></td>
                  <td className="px-5 py-3.5 text-center"><CellIcon value={row.wms} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}

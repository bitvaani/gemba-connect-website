"use client";

import CaseStudyTemplate from "../_components/CaseStudyTemplate";
import type { CaseStudyData } from "../_components/CaseStudyTemplate";

const data: CaseStudyData = {
  tag: "Warehouse & Order Digitization",
  title: "Warehouse Management & Order Automation",
  subtitle:
    "Digitizing sales order processing, warehouse operations, distributor inventory, and production workflows for MYBRA through a unified, scalable ERP-driven platform.",
  accent: "#90D1F1",
  accentLight: "#0E7FB8",
  image: "/Case-Study-Images/MyBra Case Study.jpg",
  stats: [
    { value: "80%", label: "Manual effort reduction" },
    { value: "100%", label: "Inventory visibility" },
    { value: "2 Days", label: "Order-to-dispatch" },
    { value: "Zero", label: "Stock blind spots" },
  ],
  blocks: [
    /* ── Objective ── */
    {
      type: "section",
      icon: "objective",
      heading: "Objective",
      content:
        "Digitize order capture and warehouse operations while enabling real-time distributor inventory tracking and data-driven decision-making.",
      bullets: [
        "Digitize order capture and eliminate informal communication",
        "Implement bin-level warehouse visibility for RM and FG stores",
        "Enable real-time distributor inventory tracking",
        "Auto-trigger production and procurement based on demand",
        "Introduce data-driven dashboards and performance analytics",
      ],
    },
    /* ── Business Problem ── */
    {
      type: "section",
      icon: "challenge",
      heading: "Business Problem",
      content:
        "MYBRA relied on WhatsApp, calls, and paper for order capture with no centralized inventory, no distributor visibility, and disconnected accounting systems.",
      bullets: [
        "Orders captured via WhatsApp, calls, and paper without audit trail",
        "No centralized inventory or bin-level warehouse tracking",
        "No distributor stock visibility or replenishment logic",
        "Manual production and procurement triggers",
        "No performance analytics or delay root-cause tracking",
        "Disconnected accounting (Tally-only) and operations",
      ],
    },
    /* ── Timeline ── */
    {
      type: "timeline",
      icon: "framework",
      heading: "Strategic Framework & Solution",
      content:
        "A phased DMAIC-based approach was used to map processes, validate requirements through AppSheet, and gradually transition to a full ERP without disrupting ongoing operations.",
      steps: [
        {
          title: "Discovery & Design",
          description:
            "As-is mapping across sales, distributors, warehouses, and production.",
        },
        {
          title: "Build & Integration",
          description:
            "AppSheet apps for RM, FG, order punching, and distributors.",
        },
        {
          title: "Pilot & Validation",
          description:
            "Controlled rollout and workflow validation.",
        },
        {
          title: "Scale & Optimization",
          description:
            "Full ERP rollout across sales, warehouse, production, and dispatch.",
        },
      ],
    },
    /* ── Solution Overview ── */
    {
      type: "section",
      icon: "solution",
      heading: "Solution Overview",
      content:
        "A combination of AppSheet-based interim digitalization and a fully integrated ERP was implemented to unify order management, warehouse operations, production, procurement, and distribution under a single system. The solution introduced barcode-based inventory, bin allocation, ABC analysis, distributor portals, auto-replenishment logic, GST-compliant dispatch, and real-time dashboards for all stakeholders.",
    },
    /* ── Key Features ── */
    {
      type: "features",
      icon: "features",
      heading: "Key Features Implemented",
      features: [
        "Sales & Order Management",
        "Warehouse & Inventory Management",
        "Production & Procurement",
        "Distribution & Dispatch",
        "Distributor Portal & Field Apps",
        "Dashboards & Analytics",
        "Billing & Integration",
      ],
    },
    /* ── Before vs After Comparison ── */
    {
      type: "comparison",
      heading: "Before vs After Comparison",
      rows: [
        {
          metric: "Order Capture",
          before: "WhatsApp, calls, paper",
          after: "Centralized app-based orders",
          improvement: "80% reduction",
        },
        {
          metric: "Inventory Visibility",
          before: "Physical checks only",
          after: "Real-time bin-level tracking",
          improvement: "100%",
        },
        {
          metric: "Distributor Stock",
          before: "Not visible",
          after: "Auto-synced live visibility",
          improvement: "100%",
        },
        {
          metric: "Order-to-Dispatch Time",
          before: "High",
          after: "2 days",
          improvement: "Significant",
        },
        {
          metric: "Manual Effort",
          before: "High coordination",
          after: "Automated workflows",
          improvement: "80% reduction",
        },
      ],
    },
    /* ── Deployment Impact ── */
    {
      type: "deployment",
      heading: "Deployment Impact & Business Value",
      metrics: [
        { value: "80%", description: "Manual effort reduction" },
        { value: "100%", description: "Inventory visibility" },
        { value: "2 Days", description: "Target order-to-dispatch lead time" },
        { value: "Zero", description: "Stock blind spots" },
      ],
    },
    /* ── Client ── */
    {
      type: "section",
      icon: "client",
      heading: "Client Portfolio",
      content: "Leading Apparel & Intimates Manufacturer",
      bullets: [
        "Industries: Apparel / Lingerie Manufacturing & Retail Distribution",
        "Operations: Factory with production, RM store, FG store; 8 distributor partners across regions; sales executive network",
        "Market: Domestic & International",
        "Business Model: Multi-tier distribution with in-house production and a network of regional distributors and retail partnerships",
      ],
    },
    /* ── Industry Use Cases ── */
    {
      type: "section",
      icon: "industry",
      heading: "Industry Use Cases",
      content:
        "Any fashion, apparel, or textile manufacturer with distributor networks and multiple warehouses can adopt a similar solution. Particularly suited for companies that have Tally for accounting but lack an integrated operational ERP. Highly relevant to businesses in India and South Asia with traditional distribution models transitioning to digital.",
      bullets: [
        "Unstructured order management from field sales through multiple channels",
        "Disconnected warehouse operations without digital ledgers, bin codes, or real-time visibility",
        "Reactive production and procurement due to lack of demand visibility and inventory transparency",
        "Distributor relationship gaps with no shared visibility into stock levels or order status",
        "Data silos between sales, warehouse, production, and accounting (Tally-only systems)",
        "Inability to analyze performance or identify bottlenecks and root causes of delays",
      ],
    },
  ],
  swot: {
    strengths: [
      "Unified order-to-dispatch digital workflow",
      "Bin-level inventory visibility with barcode tracking",
      "Real-time distributor synchronization",
      "ABC analysis and auto-replenishment logic",
    ],
    weaknesses: [
      "Initial digital literacy gap among warehouse staff",
      "Tally integration still in progress",
    ],
    opportunities: [
      "Expansion to additional distributor networks",
      "AI-driven demand forecasting",
      "E-commerce channel integration",
    ],
    threats: [
      "Seasonal demand fluctuations",
      "Distributor resistance to portal adoption",
    ],
  },
  conclusion: {
    heading: "Conclusion",
    content:
      "The Mybra Warehouse Management and Order Workflow Automation project successfully transformed a completely manual, fragmented operation into a structured, digitally driven ecosystem. By combining a phased approach (AppSheet-based interim solutions) with a comprehensive ERP design covering sales, inventory, production, distribution, and financial integration, the project addressed critical pain points including order tracking, warehouse visibility, distributor communication, and production planning. The implementation of ABC analysis, bin-level inventory control, automated order punching, and real-time distributor synchronization has laid a strong foundation for operational excellence.",
  },
};

export default function MybraWarehousePage() {
  return <CaseStudyTemplate data={data} />;
}

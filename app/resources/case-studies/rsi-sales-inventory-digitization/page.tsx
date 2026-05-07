"use client";

import CaseStudyTemplate from "../_components/CaseStudyTemplate";
import type { CaseStudyData } from "../_components/CaseStudyTemplate";

const data: CaseStudyData = {
  tag: "ERP & AI Transformation",
  title: "Sales & Inventory Digitization",
  subtitle:
    "End-to-end order-to-cash digitization for a multi-warehouse laminate trading enterprise through an AI-integrated, mobile-first ERP platform.",
  accent: "#90D1F1",
  accentLight: "#0E7FB8",
  image: "/Case-Study-Images/Radheshyam Laminate Transformation Case Study (WMS).jpg",
  stats: [
    { value: "75%", label: "Logistics cost reduction" },
    { value: "99%", label: "Faster purchase cycle" },
    { value: "100%", label: "Order visibility" },
    { value: "Near Zero", label: "Dispatch errors" },
  ],
  blocks: [
    /* ── Objective ── */
    {
      type: "section",
      icon: "objective",
      heading: "Objective",
      content:
        "Digitize the client's complete sales, inventory, purchase, and dispatch lifecycle by replacing manual, fragmented processes with a centralized, intelligent ERP system that enables real-time visibility, faster turnaround, and scalable growth.",
    },
    /* ── Business Problem ── */
    {
      type: "section",
      icon: "challenge",
      heading: "Business Problem",
      content:
        "The client relied on WhatsApp and paper-based order management with no real-time visibility, causing inefficiencies across their multi-warehouse operations.",
      bullets: [
        "Sales orders managed via WhatsApp and paper",
        "No real-time inventory or order status visibility",
        "High dependency on warehouse staff knowledge",
        "Unplanned dispatches and duplicate logistics trips",
        "Tally used only for accounting, not operations",
      ],
    },
    /* ── Timeline ── */
    {
      type: "timeline",
      icon: "framework",
      heading: "Strategic Framework & Solution",
      content:
        "Agile delivery model combined with MoSCoW prioritization was adopted to manage evolving requirements, ensure faster go-live of critical workflows, and maintain operational continuity during transition.",
      steps: [
        {
          title: "Setup",
          description: "Requirements gathering and data migration from legacy systems.",
        },
        {
          title: "Pilot",
          description: "Controlled testing with selected users and workflows.",
        },
        {
          title: "Rollout",
          description: "Gradual deployment across warehouses and sales teams.",
        },
        {
          title: "Optimization",
          description: "Monitoring, refinement, and continuous improvement.",
        },
      ],
    },
    /* ── Solution Overview ── */
    {
      type: "section",
      icon: "solution",
      heading: "Solution Overview",
      content:
        "RSI is a custom-built, AI-integrated ERP platform featuring a mobile-first sales app, web dashboards, Power BI analytics, and deep Tally integration for GST-compliant billing.",
    },
    /* ── Key Features ── */
    {
      type: "features",
      icon: "features",
      heading: "Key Features Implemented",
      features: [
        "Mobile Sales Order Capture",
        "Multi-level Approval Workflows",
        "AI-driven Demand Forecasting",
        "Automated Purchase Orders",
        "Power BI Dashboards",
      ],
    },
    /* ── Before vs After Comparison ── */
    {
      type: "comparison",
      heading: "Before vs After Comparison",
      rows: [
        {
          metric: "Order Capture",
          before: "WhatsApp / Paper",
          after: "Mobile App (Real-time)",
          improvement: "Digital",
        },
        {
          metric: "Inventory Search",
          before: "4–5 days",
          after: "Instant Bin Location",
          improvement: "99%+ faster",
        },
        {
          metric: "Purchase Cycle Time",
          before: "4–5 days",
          after: "2–3 minutes",
          improvement: "99%+ faster",
        },
        {
          metric: "Transparency",
          before: "None",
          after: "End-to-end Real-time",
          improvement: "100%",
        },
      ],
    },
    /* ── Deployment Impact ── */
    {
      type: "deployment",
      heading: "Deployment Impact & Business Value",
      metrics: [
        { value: "75%", description: "Logistics Cost Reduction" },
        { value: "99%", description: "Faster Purchase Cycle" },
        { value: "100%", description: "Order Visibility" },
        { value: "Near Zero", description: "Dispatch Errors" },
      ],
    },
    /* ── Client ── */
    {
      type: "section",
      icon: "client",
      heading: "Client Portfolio",
      content: "Leading Laminate Trading Enterprise",
      bullets: [
        "Industries: Laminate Trading",
        "Operations: 7 Warehouses, Multi-floor storage",
      ],
    },
    /* ── Industry Use Cases ── */
    {
      type: "section",
      icon: "industry",
      heading: "Industry Use Cases",
      content:
        "RSI is ideal for trading and distribution businesses managing multi-warehouse operations, field sales teams, and high-volume dispatches — especially organizations using Tally for accounting but lacking end-to-end operational visibility.",
    },
  ],
  swot: {
    strengths: [
      "End-to-end digitization",
      "AI-driven forecasting",
      "Real-time visibility",
    ],
    weaknesses: [
      "Initial training effort",
      "Digital adoption dependency",
    ],
    opportunities: [
      "Geographic expansion",
      "Advanced analytics",
    ],
    threats: [
      "Resistance to change",
      "System dependency",
    ],
  },
  conclusion: {
    heading: "Conclusion",
    content:
      "The solution transformed the client from a fragmented, manual operation into a digitally driven, intelligent enterprise platform, delivering dramatic cost reduction, faster execution, and a scalable foundation for future growth.",
  },
};

export default function RsiDigitizationPage() {
  return <CaseStudyTemplate data={data} />;
}

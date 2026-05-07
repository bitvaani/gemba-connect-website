"use client";

import CaseStudyTemplate from "../_components/CaseStudyTemplate";
import type { CaseStudyData } from "../_components/CaseStudyTemplate";

const data: CaseStudyData = {
  tag: "ERP & Warehouse Digitization",
  title: "ERP–WMS Transformation",
  subtitle:
    "End-to-end ERP and Warehouse Management System enabling real-time inventory, FIFO enforcement, QR traceability, dynamic pricing, and scalable warehouse operations from customer enquiry to dispatch.",
  accent: "#90D1F1",
  accentLight: "#0E7FB8",
  image: "/Case-Study-Images/Metalco-ERP.jpg",
  stats: [
    { value: "60%+", label: "Order effort reduction" },
    { value: "100%", label: "Inventory visibility" },
    { value: "90%+", label: "Picking accuracy" },
    { value: "50%+", label: "Fewer dispatch errors" },
  ],
  blocks: [
    /* ── Objective ── */
    {
      type: "section",
      icon: "objective",
      heading: "Objective",
      content:
        "Develop an ERP–WMS system to manage the complete order lifecycle from enquiry to dispatch, supporting warehouse expansion and scalable inventory controls.",
      bullets: [
        "Develop an ERP–WMS system to manage the complete order lifecycle from enquiry to dispatch",
        "Support warehouse expansion from 30,000 to 100,000 sq. ft. with scalable inventory controls",
        "Enforce FIFO picking and QR-based traceability for bundles, cuts, and end-pieces",
        "Enable partial bundle sales and custom dimension cutting workflows",
        "Integrate daily metal price masters (Hindalco, Nalco) for accurate quoting",
        "Provide real-time dashboards, alerts, and ABC analysis for decision-making",
      ],
    },
    /* ── Business Problem ── */
    {
      type: "section",
      icon: "challenge",
      heading: "Business Problem",
      content:
        "The client relied on phone-based enquiry handling, ad-hoc purchasing, and Tally-only billing with no operational visibility into warehouse movements or volatile metal pricing.",
      bullets: [
        "Customer enquiries handled via phone without real-time stock visibility",
        "Ad-hoc monthly purchasing with no safety stock or reorder logic",
        "Tally used only for billing with no operational visibility",
        "No tracking of putaway, picking, FIFO, or material movement",
        "Manual approval processes causing order delays",
        "High dispatch errors and returns during warehouse expansion",
        "No integration with volatile daily metal prices",
      ],
    },
    /* ── Timeline ── */
    {
      type: "timeline",
      icon: "framework",
      heading: "Strategic Framework & Solution",
      content:
        "MoSCoW Prioritization & DMAIC (Lean Six Sigma) methodology was adopted to prioritize features, define gaps, and implement structured ERP–WMS improvements.",
      steps: [
        {
          title: "Discovery & Design",
          description:
            "As-is process study across sales enquiries, purchasing, warehouse operations, production cutting, and dispatch. Identified gaps in stock visibility, FIFO, traceability, approvals, and pricing dependencies.",
        },
        {
          title: "Design & FRD Finalization",
          description:
            "Defined to-be ERP–WMS workflows covering enquiry-to-dispatch, purchase approvals, QR-based inward and putaway, FIFO picklists, production cutting, and end-piece handling using MoSCoW prioritization.",
        },
        {
          title: "Build & Integration",
          description:
            "Developed ERP modules for Sales, Purchase, Warehouse, Production, and Dispatch. Integrated QR scanners, weighbridge, daily metal price masters, and role-based dashboards with full audit logging.",
        },
        {
          title: "Pilot & Validation",
          description:
            "Pilot run in live warehouse with controlled users to validate GRN, QR bundling, FIFO picklists, cutting workflows, and dispatch accuracy. Exceptions and edge cases refined before scale-up.",
        },
        {
          title: "Scale & Optimization",
          description:
            "Organization-wide rollout supporting warehouse expansion from 30k to 100k sq. ft. Enabled KPI dashboards, exception alerts, ABC analysis, and continuous process optimization for scale and accuracy.",
        },
      ],
    },
    /* ── Solution Overview ── */
    {
      type: "section",
      icon: "solution",
      heading: "Solution Overview",
      content:
        "The ERP-WMS solution integrates Sales, Purchase, Warehouse, Production, and Dispatch modules. It supports enquiry-to-quotation, sales order creation with approval controls, purchase workflows with ABC analysis, QR-based inward and putaway, FIFO picklists, production cutting workflows, and dispatch with billing and audit logs. Role-based dashboards and alerts provide real-time visibility across all operations.",
    },
    /* ── Key Features ── */
    {
      type: "features",
      icon: "features",
      heading: "Key Features Implemented",
      features: [
        "QR-based material tracking",
        "FIFO enforcement",
        "Bundle, loose, and end-piece management",
        "Customer overdue auto-hold",
        "Dynamic pricing integration",
        "ABC inventory analysis",
        "Approval escalations",
        "Automated picklists",
        "Role-based dashboards",
      ],
    },
    /* ── Before vs After Comparison ── */
    {
      type: "comparison",
      heading: "Before vs After Comparison",
      rows: [
        {
          metric: "Order Processing Effort",
          before: "Manual phone/email",
          after: "Digital workflow + dashboards",
          improvement: "60% reduction",
        },
        {
          metric: "Inventory Visibility",
          before: "No real-time tracking",
          after: "Real-time rack-level accuracy",
          improvement: "100%",
        },
        {
          metric: "Picking Accuracy/FIFO",
          before: "Ad-hoc, error-prone",
          after: "QR/FIFO picklists",
          improvement: "90%",
        },
        {
          metric: "Dispatch Errors/Returns",
          before: "High during expansion",
          after: "Systematic exception alerts",
          improvement: "50% reduction",
        },
        {
          metric: "Warehouse Scale Readiness",
          before: "High return risk",
          after: "Scalable to 100k sq ft",
          improvement: "Scalable",
        },
      ],
    },
    /* ── Deployment Impact ── */
    {
      type: "deployment",
      heading: "Deployment Impact & Business Value",
      metrics: [
        { value: "60%+", description: "Reduction in manual order processing and warehouse coordination effort" },
        { value: "100%", description: "Real-time visibility of inventory, orders, and material movement" },
        { value: "90%+", description: "Improvement in picking accuracy and FIFO compliance" },
        { value: "50%+", description: "Reduction in dispatch errors, returns, and rework" },
      ],
    },
    /* ── Client ── */
    {
      type: "section",
      icon: "client",
      heading: "Client Portfolio",
      content: "Leading Metal Trading Enterprise",
      bullets: [
        "Industries: Metals trading with volatile pricing, custom dimensions, FIFO requirements, and compliance-driven traceability",
      ],
    },
    /* ── Industry Use Cases ── */
    {
      type: "section",
      icon: "industry",
      heading: "Industry Use Cases",
      content:
        "Metals trading involves volatile pricing, custom dimensions (cuts from bundles), FIFO for expiry-prone stock, and traceability for quality/compliance. ERP-WMS suits by auto-pricing (NALCO/Hindalco feeds), handling partials/end-waste, QR for audits, and scaling amid supply chain flux — common for aluminum extrusions/sheets where 10–30% material becomes end-pieces without tracking.",
    },
  ],
  swot: {
    strengths: [
      "End-to-end enquiry-to-dispatch digitization",
      "QR-based traceability and FIFO enforcement",
      "Dynamic pricing integration with daily metal rates",
      "Scalable architecture supporting 100k sq. ft. expansion",
    ],
    weaknesses: [
      "Complex onboarding for warehouse floor staff",
      "Dependency on QR scanner hardware reliability",
    ],
    opportunities: [
      "Predictive inventory and demand planning",
      "Multi-location expansion with unified dashboards",
      "Automated supplier integration",
    ],
    threats: [
      "Volatile metal pricing affecting margin calculations",
      "Supply chain disruptions impacting inventory planning",
    ],
  },
  conclusion: {
    heading: "Conclusion",
    content:
      "The ERP-WMS solution eliminates manual silos, enforces precision in high-volume trading, and positions the firm for sustained growth with zero-visibility risks resolved through automation and insights.",
  },
};

export default function MetalcoTransformationPage() {
  return <CaseStudyTemplate data={data} />;
}

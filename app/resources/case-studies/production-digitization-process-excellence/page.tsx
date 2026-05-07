"use client";

import CaseStudyTemplate from "../_components/CaseStudyTemplate";
import type { CaseStudyData } from "../_components/CaseStudyTemplate";

const data: CaseStudyData = {
  tag: "Manufacturing Transformation",
  title: "Production Digitization & Process Excellence",
  subtitle:
    "End-to-end operational transformation of a plastic manufacturing unit through Lean processes and phased digital enablement.",
  accent: "#90D1F1",
  accentLight: "#0E7FB8",
  image: "/Case-Study-Images/Production.jpg",
  stats: [
    { value: "20%", label: "Machine utilization" },
    { value: "25%", label: "Inventory cost reduction" },
    { value: "15%", label: "Lead time reduction" },
    { value: "15%", label: "Workforce productivity" },
  ],
  blocks: [
    /* ── Objective ── */
    {
      type: "section",
      icon: "objective",
      heading: "Objective",
      content:
        "Transform a manually driven plastic manufacturing operation into a structured, data-driven organization by improving productivity, reducing waste, optimizing manpower, strengthening planning accuracy, and laying the foundation for ERP-driven scalability.",
    },
    /* ── Business Problem ── */
    {
      type: "section",
      icon: "challenge",
      heading: "Business Problem",
      content:
        "The plastic manufacturing unit operated entirely on manual, paper-based processes with no real-time visibility or structured planning.",
      bullets: [
        "Fully manual and paper-based operations",
        "No real-time shopfloor or order visibility",
        "Reactive production planning",
        "No inventory classification or material traceability",
        "Unstructured procurement and dispatch processes",
      ],
    },
    /* ── Timeline ── */
    {
      type: "timeline",
      icon: "framework",
      heading: "Strategic Framework & Solution",
      content:
        "DMAIC framework used to stabilize processes, reduce waste, standardize workflows, and enable sustainable manufacturing excellence.",
      steps: [
        {
          title: "Discovery & Assessment",
          description:
            "As-is process mapping across shopfloor, production planning, procurement, and dispatch. Identified gaps in machine utilization, inventory control, and workforce productivity.",
        },
        {
          title: "Lean Process Design",
          description:
            "Standardized SOPs, preventive maintenance schedules, production planning frameworks, and inventory ABC classification with reorder logic.",
        },
        {
          title: "Digital Enablement",
          description:
            "Phased ERP implementation covering sales-to-production workflows, KPI governance dashboards, and data-driven planning tools.",
        },
        {
          title: "Scale & Optimization",
          description:
            "Organization-wide rollout with continuous monitoring of machine utilization, waste reduction, lead times, and workforce productivity KPIs.",
        },
      ],
    },
    /* ── Solution Overview ── */
    {
      type: "section",
      icon: "solution",
      heading: "Solution Overview",
      content:
        "A two-phase transformation approach combining Lean consulting, process standardization, KPI governance, and phased ERP enablement tailored for plastic molding operations.",
    },
    /* ── Key Features ── */
    {
      type: "features",
      icon: "features",
      heading: "Key Features Implemented",
      features: [
        "Standardized SOPs & Preventive Maintenance",
        "Production Planning & Control",
        "Inventory ABC & Reorder Logic",
        "Sales-to-Production ERP Workflow",
      ],
    },
    /* ── Before vs After Comparison ── */
    {
      type: "comparison",
      heading: "Before vs After Comparison",
      rows: [
        {
          metric: "Machine Utilization",
          before: "Low & Inconsistent",
          after: "15–20% Increase",
          improvement: "20%",
        },
        {
          metric: "Inventory Holding Cost",
          before: "High",
          after: "20–25% Reduction",
          improvement: "25%",
        },
        {
          metric: "Production Lead Time",
          before: "Long",
          after: "10–15% Faster",
          improvement: "15%",
        },
        {
          metric: "Production Schedule Adherence",
          before: "Poor",
          after: "10–15% Increase",
          improvement: "15%",
        },
        {
          metric: "Material Wastage",
          before: "Uncontrolled",
          after: "20–25% Reduction",
          improvement: "25%",
        },
        {
          metric: "Workforce Productivity",
          before: "Inconsistent",
          after: "12–15% Increase",
          improvement: "15%",
        },
        {
          metric: "Planning Accuracy",
          before: "Reactive",
          after: "Proactive & data-driven",
          improvement: "Transformed",
        },
      ],
    },
    /* ── Deployment Impact ── */
    {
      type: "deployment",
      heading: "Deployment Impact & Business Value",
      metrics: [
        { value: "20%", description: "Machine Utilization improvement" },
        { value: "25%", description: "Inventory Cost Reduction" },
        { value: "15%", description: "Lead Time Reduction" },
        { value: "15%", description: "Workforce Productivity improvement" },
      ],
    },
    /* ── Client ── */
    {
      type: "section",
      icon: "client",
      heading: "Client Portfolio",
      content: "Leading Plastic Manufacturing Enterprise",
      bullets: [
        "Industries: Plastic Manufacturing (Cans & Caps)",
        "Operations: Multiple injection molding machines",
        "Market: Domestic & International Packaging",
        "Business Model: B2B manufacturing and supply",
      ],
    },
    /* ── Industry Use Cases ── */
    {
      type: "section",
      icon: "industry",
      heading: "Industry Use Cases",
      content:
        "This transformation is a prime example for mid-sized plastic manufacturing companies in the packaging industry that face challenges with manual operations, lack of process standardization, and scalability issues. The solution implemented — combining Lean consulting with digital enablement — addresses common pain points such as inconsistent machine performance, inefficient inventory management, and reactive procurement.",
      bullets: [
        "Transition from manual, paper-based systems to structured, data-driven operations",
        "Improve production planning and control in an environment with variable demand and machine availability",
        "Reduce inventory holding costs and raw material wastage through systematic tracking and ABC classification",
        "Enhance traceability and accountability across sales, production, procurement, and dispatch",
        "Prepare for ERP-driven scalability while minimizing disruption through a phased, low-risk implementation",
      ],
    },
  ],
  swot: {
    strengths: [
      "Strong process discipline",
      "Data-driven decision making",
      "Improved productivity and cost control",
      "Scalable digital foundation",
    ],
    weaknesses: [
      "Initial resistance to change",
      "Training dependency",
    ],
    opportunities: [
      "Global expansion",
      "Predictive maintenance",
      "Further automation and AI-driven planning",
    ],
    threats: [
      "Market volatility",
      "Raw material price fluctuation",
      "Competitive pressure on pricing",
    ],
  },
  conclusion: {
    heading: "Conclusion",
    content:
      "This engagement transformed a traditional plastic manufacturing setup into a lean, efficient, and scalable operation by combining process excellence with smart digital enablement, delivering sustainable long-term value without heavy upfront technology risk.",
  },
};

export default function ProductionDigitizationPage() {
  return <CaseStudyTemplate data={data} />;
}

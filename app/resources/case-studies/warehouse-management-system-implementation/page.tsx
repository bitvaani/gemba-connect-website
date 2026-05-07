"use client";

import CaseStudyTemplate from "../_components/CaseStudyTemplate";
import type { CaseStudyData } from "../_components/CaseStudyTemplate";

const data: CaseStudyData = {
  tag: "Supply Chain Transformation",
  title: "Warehouse Management System (WMS) Implementation",
  subtitle:
    "Digitally transforming warehouse operations for real-time traceability, reduced labor dependency, and improved Turnaround Time.",
  accent: "#90D1F1",
  accentLight: "#0E7FB8",
  image: "/Case-Study-Images/WMS.jpg",
  stats: [
    { value: "80%", label: "Search time reduction" },
    { value: "60%", label: "TAT improvement" },
    { value: "35%", label: "Cost reduction" },
    { value: "20%", label: "Customer satisfaction" },
  ],
  blocks: [
    /* ── Objective ── */
    {
      type: "section",
      icon: "objective",
      heading: "Objective",
      content:
        "The objective was to digitally transform warehouse operations for a retail warehouse by enabling real-time material traceability, reducing dependency on manual labor, improving Turnaround Time (TAT), and gaining complete visibility into inventory ageing and movement.",
    },
    /* ── Business Problem ── */
    {
      type: "section",
      icon: "challenge",
      heading: "Business Problem",
      content:
        "The warehouse faced operational inefficiencies due to manual processes and limited system intelligence, resulting in delayed store replenishment.",
      bullets: [
        "Material traceability was a major issue",
        "Significant time wasted searching for material",
        "High manpower engagement for fetching",
        "Delivery to stores was impacted and delayed",
      ],
    },
    /* ── Timeline ── */
    {
      type: "timeline",
      icon: "framework",
      heading: "Strategic Framework & Solution",
      content:
        "RICE framework used to prioritize automation and traceability features.",
      steps: [
        {
          title: "Setup",
          description: "Requirements gathering and data migration.",
        },
        {
          title: "Pilot",
          description: "Controlled testing with selected warehouse zones.",
        },
        {
          title: "Rollout",
          description: "Gradual deployment across all warehouse areas.",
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
        "A requirement-based configuration utilizing QR-code enabled SKU-level tracking and rule-based automation across inbound, storage, and outbound processes.",
    },
    /* ── Key Features ── */
    {
      type: "features",
      icon: "features",
      heading: "Key Features Implemented",
      features: [
        "Inbound & Storage — QR Code traceability, visual rack management, criteria-based putaway",
        "Inventory Management — Real-time visibility, ageing tracking, cycle counting, bin consolidation",
        "Outbound & Picking — Auto picklist generation, optimized routes, single & bulk pickup",
        "Analytics — Power BI integration, REM lookup tools, live dashboards",
      ],
    },
    /* ── Before vs After Comparison ── */
    {
      type: "comparison",
      heading: "Before vs After Comparison",
      rows: [
        {
          metric: "Material Search Time",
          before: "High",
          after: "80% Reduction",
          improvement: "80%",
        },
        {
          metric: "Turnaround Time (TAT)",
          before: "Delayed",
          after: "60% Improvement",
          improvement: "60%",
        },
        {
          metric: "Inventory Visibility",
          before: "Manual / Partial",
          after: "100% Real-time",
          improvement: "100%",
        },
        {
          metric: "Manpower Dependency",
          before: "High",
          after: "Significantly Reduced",
          improvement: "Major",
        },
        {
          metric: "Inventory Accuracy",
          before: "Low",
          after: "High & Auditable",
          improvement: "Transformed",
        },
        {
          metric: "Space Utilization",
          before: "Inefficient",
          after: "Optimized & Visual",
          improvement: "Optimized",
        },
      ],
    },
    /* ── Deployment Impact ── */
    {
      type: "deployment",
      heading: "Deployment Impact & Business Value",
      metrics: [
        { value: "80%", description: "Reduction in Material Search Time" },
        { value: "60%", description: "Improvement in TAT" },
        { value: "35%", description: "Reduced Operational Costs" },
        { value: "20%", description: "Increase in Customer Satisfaction" },
      ],
    },
    /* ── Client ── */
    {
      type: "section",
      icon: "client",
      heading: "Client Portfolio",
      content: "Multi-Industry Retail & Logistics Portfolio",
      bullets: [
        "Industries: Manufacturing, Retail, Third Party Logistics (3PL)",
        "Scale: Multi-SKU, High Volume, Seasonal Demand",
      ],
    },
    /* ── Industry Use Cases ── */
    {
      type: "section",
      icon: "industry",
      heading: "Industry Use Cases",
      content:
        "The WMS solution is applicable across multiple industries requiring real-time traceability, compliance, and scalable warehouse operations.",
      bullets: [
        "Food & Beverage — Lot tracking, expiration date management, temperature control",
        "Pharma & Healthcare — Regulatory compliance, batch traceability, chain-of-custody",
        "Omni-channel — Seamless processing across online, in-store, and mobile",
      ],
    },
  ],
  swot: {
    strengths: [
      "Real-time material traceability and inventory visibility",
      "Reduced dependency on manual labor",
      "Scalable architecture supporting multi-warehouse expansion",
      "Seamless integration with ERP and analytics",
    ],
    weaknesses: [
      "Initial setup can be resource-intensive",
      "Requires staff training for new technology",
      "Potential resistance to change from employees",
    ],
    opportunities: [
      "Expansion to additional warehouse locations",
      "Integration with IoT and AI for further automation",
      "Enhanced customer satisfaction through faster fulfillment",
    ],
    threats: [
      "Cybersecurity risks and data management",
      "Potential for system downtime impacting operations",
      "Rapid regulatory or technology changes",
    ],
  },
  conclusion: {
    heading: "Conclusion",
    content:
      "The implementation of the Warehouse Management System, guided by the RICE prioritization framework, has delivered significant improvements in warehouse efficiency, traceability, and operational scalability. By focusing on automation and real-time visibility, the solution has reduced manual labor, accelerated order processing, and enhanced inventory accuracy. This case study demonstrates the value of a structured, scalable approach to digital transformation in warehouse operations, setting a strong foundation for future growth and innovation.",
  },
};

export default function WmsImplementationPage() {
  return <CaseStudyTemplate data={data} />;
}

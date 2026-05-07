"use client";

import CaseStudyTemplate from "../_components/CaseStudyTemplate";
import type { CaseStudyData } from "../_components/CaseStudyTemplate";

const data: CaseStudyData = {
  tag: "Specialty Chemicals | Finance Transformation",
  title: "Batch-wise & Product-wise Costing",
  subtitle:
    "Finance-grade batch costing and traceability solution built on SAP for a complex, multi-unit specialty chemical manufacturing environment.",
  accent: "#90D1F1",
  accentLight: "#0E7FB8",
  image: "/Case-Study-Images/Batch-wise & Product-wise  Costing.jpg",
  stats: [
    { value: "100%", label: "Costing acceptance" },
    { value: "70–80%", label: "Effort reduction" },
    { value: "95%+", label: "Accuracy" },
    { value: "100%", label: "Batch traceability" },
  ],
  blocks: [
    {
      type: "section",
      icon: "objective",
      heading: "Objective",
      content:
        "Achieve precise batch-wise costing for PDMB, NDMB, 2,5-DMA and other products while providing reliable monthly product-wise costing for pricing and margin decisions.",
      bullets: [
        "Achieve precise batch-wise costing for PDMB, NDMB, 2,5-DMA and other products",
        "Provide reliable monthly product-wise costing for pricing and margin decisions",
        "Enable full parent–child batch traceability including partial consumption and by-product reuse",
        "Eliminate dependence on Excel and Google Sheet formulas",
        "Standardize SAP data entry via SOPs",
      ],
    },
    {
      type: "section",
      icon: "challenge",
      heading: "Business Problem",
      content:
        "The warehouse faced operational inefficiencies due to manual processes and limited system intelligence, resulting in delayed store replenishment. Material traceability was a major issue across production units.",
      bullets: [
        "Material traceability was a major issue across multiple production units",
        "Significant time wasted searching for material and cross-referencing batches",
        "High manpower engagement for fetching cost data from SAP",
        "Delivery to stores was impacted and delayed due to costing bottlenecks",
      ],
    },
    {
      type: "timeline",
      heading: "Strategic Framework & Solution",
      content:
        "Agile delivery with MoSCoW prioritization was used due to evolving costing edge cases and the client's emphasis on precision over features.",
      steps: [
        {
          title: "Discovery & Design",
          description:
            "Requirement gathering, process mapping, SAP data understanding, and definition of ERP, logistics, and costing workflows.",
        },
        {
          title: "Build & Integration",
          description:
            "Development of core costing modules, Fleet Tracker integration, and automated SAP-to-system data pipelines.",
        },
        {
          title: "Pilot & Validation",
          description:
            "Controlled rollout, batch-wise costing validation, GPS tracking verification, and finance-led output sign-off.",
        },
        {
          title: "Scale & Optimization",
          description:
            "Full-scale rollout across warehouses and plants, SOP enforcement, monitoring, and continuous optimization.",
        },
      ],
    },
    {
      type: "section",
      icon: "solution",
      heading: "Solution Overview",
      content:
        "A comprehensive batch-wise and product-wise costing solution was implemented to address the complexity of multi-stage manufacturing and cross-unit material flows. The solution treats each production batch as a parent entity, linking all consumed raw materials and in-house intermediates as child batches. It supports partial batch consumption with accurate cost carry-forward, ensuring precise traceability across production stages.",
      bullets: [
        "Automated SAP-to-costing data pipeline — production, material movements, batch records, and cost data extracted nightly from SAP into the costing engine",
        "Completely eliminates manual query execution, Excel exports, and formula-based calculations",
        "Finance-friendly costing interface — select product code and date range to generate batch-wise cost and monthly product cost outputs",
        "Standardized SAP data entry SOP defined and enforced, eliminating duplicate postings and incorrect material issues",
      ],
    },
    {
      type: "features",
      heading: "Key Features Implemented",
      features: [
        "Batch-wise costing engine",
        "Product-wise monthly costing",
        "Parent–child batch mapping across units",
        "Mixed RM handling (vendor + in-house)",
        "Automated nightly data refresh",
        "Standardized SAP entry SOP",
      ],
    },
    {
      type: "comparison",
      heading: "Before vs After Comparison",
      rows: [
        {
          metric: "Trust in costing",
          before: "Low confidence",
          after: "Accepted by finance",
          improvement: "100%",
        },
        {
          metric: "Effort per cycle",
          before: "High manual effort",
          after: "Automated",
          improvement: "80% reduction",
        },
        {
          metric: "Costing Accuracy",
          before: "Inconsistent",
          after: "Reliable",
          improvement: "95%",
        },
        {
          metric: "Batch Traceability",
          before: "Limited",
          after: "Full parent-child",
          improvement: "100%",
        },
        {
          metric: "Scalability",
          before: "Complex formulas",
          after: "Stable model",
          improvement: "Scalable",
        },
      ],
    },
    {
      type: "deployment",
      heading: "Deployment Impact & Business Value",
      metrics: [
        {
          value: "100%",
          description: "Batch-wise costing acceptance by finance after SOP and validation",
        },
        {
          value: "70–80%",
          description: "Reduction in manual effort by eliminating SAP queries and Excel handling",
        },
        {
          value: "95%+",
          description: "Accuracy improvement in pricing and margin decisions using batch costs",
        },
        {
          value: "100%",
          description: "Parent–child batch traceability across stages, units, and by-products",
        },
      ],
    },
    {
      type: "section",
      icon: "client",
      heading: "Client Portfolio",
      content:
        "Leading Indian specialty chemical manufacturer (\"Crystal\") producing intermediates and specialty products such as 2,5-dimethylaniline. Operations span 4–5 production units across India.",
      bullets: [
        "Industry: Chemical manufacturer",
        "Operations: 4–5 production units across India",
        "Products: PDMB, NDMB, 2,5-DMA and other specialty intermediates",
      ],
    },
    {
      type: "section",
      icon: "industry",
      heading: "Industry Use Cases",
      content:
        "Specialty chemical and chemical intermediates manufacturers running SAP, with multi-stage manufacturing, multiple plants and cross-unit batch flows, and significant by-product reuse.",
      bullets: [
        "Plants requiring accurate batch-wise costing for margin and price setting",
        "Traceability for audits, quality investigations, and regulatory reporting",
        "Environments where SAP alone is not delivering the required granularity",
        "Organizations where spreadsheets have become too complex and fragile",
      ],
    },
  ],
  swot: {
    strengths: [
      "Finance-grade accuracy with SAP integration",
      "Full parent–child batch traceability",
      "Automated data pipeline eliminating manual effort",
      "Scalable framework for multi-product environments",
    ],
    weaknesses: [
      "Initial SAP configuration complexity",
      "Dependency on consistent master data quality",
    ],
    opportunities: [
      "Expansion to additional product lines and plants",
      "Predictive costing with AI/ML models",
      "Real-time cost dashboards for management",
    ],
    threats: [
      "Raw material price volatility affecting cost baselines",
      "Regulatory changes in chemical industry compliance",
    ],
  },
  conclusion: {
    heading: "Conclusion",
    content:
      "The batch-wise costing project for the specialty chemical manufacturer successfully bridged the gap between SAP's standard costing capabilities and the client's need for highly granular, traceable cost information in a complex, multi-stage environment. By combining an automated SAP data pipeline, a robust parent–child batch model, and a simple finance-friendly interface, the solution delivered precise batch-wise costing and laid the groundwork for reliable product-wise costing, while significantly reducing manual effort and spreadsheet dependency. The approach and framework used here provide a repeatable blueprint for similar chemical and process industries struggling with costing complexity and ERP limitations.",
  },
};

export default function BatchWiseCostingPage() {
  return <CaseStudyTemplate data={data} />;
}

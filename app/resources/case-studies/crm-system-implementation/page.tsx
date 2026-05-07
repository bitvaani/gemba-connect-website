"use client";

import CaseStudyTemplate from "../_components/CaseStudyTemplate";
import type { CaseStudyData } from "../_components/CaseStudyTemplate";

const data: CaseStudyData = {
  tag: "Sales & Customer Digitization",
  title: "CRM System Implementation",
  subtitle:
    "Digitizing pre-sales and sales operations for a chemical trading business through a customized, mobile-first CRM platform.",
  accent: "#90D1F1",
  accentLight: "#0E7FB8",
  image: "/Case-Study-Images/Customer Relationship Management (CRM).jpg",
  stats: [
    { value: "70%", label: "Admin effort reduction" },
    { value: "100%", label: "Customer data visibility" },
    { value: "90%+", label: "Follow-up efficiency" },
    { value: "100%", label: "Sample tracking" },
  ],
  blocks: [
    /* ── Objective ── */
    {
      type: "section",
      icon: "objective",
      heading: "Objective",
      content:
        "Digitize and centralize pre-sales and sales activities for field sales teams, enabling structured tracking and real-time pipeline visibility.",
      bullets: [
        "Digitize and centralize pre-sales and sales activities for field sales teams",
        "Enable structured tracking of customer inquiries, visits, and follow-ups",
        "Streamline sample request and sample inventory management",
        "Provide real-time visibility into sales pipeline and conversion stages",
        "Improve salesperson performance tracking and accountability",
        "Eliminate manual, paper-based records and fragmented data sources",
      ],
    },
    /* ── Business Problem ── */
    {
      type: "section",
      icon: "challenge",
      heading: "Business Problem",
      content:
        "The chemical trading business relied on manual, paper-based systems with no centralized visibility into sales performance, customer data, or inquiry conversion.",
      bullets: [
        "Manual tracking of salesperson activities",
        "No centralized customer data or visit history",
        "Poor visibility into inquiry-to-sales conversion",
        "Error-prone sample request management",
        "No structured POC and follow-up tracking",
      ],
    },
    /* ── Timeline ── */
    {
      type: "timeline",
      icon: "framework",
      heading: "Strategic Framework & Solution",
      content:
        "DMAIC framework was adopted to define sales process gaps, measure inefficiencies, analyze root causes, implement CRM-driven improvements, and control long-term adoption and performance.",
      steps: [
        {
          title: "Discovery & Design",
          description:
            "Sales process discovery, field visit analysis, sample handling review, and identification of gaps in customer and inquiry tracking.",
        },
        {
          title: "Build & Integration",
          description:
            "Development of a mobile-first CRM with inquiry management, pipeline stages, OCR-based customer capture, and sample tracking.",
        },
        {
          title: "Pilot & Validation",
          description:
            "Controlled rollout with selected sales users, validation of visit logging, follow-ups, sample requests, and management dashboards.",
        },
        {
          title: "Scale & Optimization",
          description:
            "Organization-wide rollout, user training, KPI monitoring, and continuous improvement of sales performance and adoption.",
        },
      ],
    },
    /* ── Solution Overview ── */
    {
      type: "section",
      icon: "solution",
      heading: "Solution Overview",
      content:
        "A fully customized, mobile-first CRM system was developed for a chemical manufacturing business to digitize and streamline pre-sales and sales operations. The solution replaces manual, paper-based tracking with a centralized digital platform tailored to field sales workflows.\n\nThe CRM provides structured pipeline management from inquiry to conversion, centralized customer data management, and real-time tracking of salesperson activities. OCR-based visiting card scanning enables rapid and accurate capture of customer details directly from field visits.\n\nAn integrated sample request and inventory management module ensures timely sample fulfillment, reduces manual coordination, and improves customer satisfaction, while management dashboards provide complete visibility into sales performance and follow-up efficiency.",
    },
    /* ── Key Features ── */
    {
      type: "features",
      icon: "features",
      heading: "Key Features Implemented",
      features: [
        "Mobile-first CRM Interface",
        "Sales & Pre-sales Pipeline Management",
        "OCR-based Visiting Card Capture",
        "Lead Follow-up & Distribution",
        "Dashboards, Reporting & Alerts",
      ],
    },
    /* ── Before vs After Comparison ── */
    {
      type: "comparison",
      heading: "Before vs After Comparison",
      rows: [
        {
          metric: "Salesperson Performance Tracking",
          before: "Manual, paper-based",
          after: "Real-time dashboard",
          improvement: "90%",
        },
        {
          metric: "Customer Data Management",
          before: "Lost / fragmented",
          after: "Centralized",
          improvement: "100%",
        },
        {
          metric: "Inquiry Conversion Visibility",
          before: "Poor",
          after: "Improved & Trackable",
          improvement: "90%",
        },
        {
          metric: "Sample Request Handling",
          before: "Manual & Error-prone",
          after: "Automated & Streamlined",
          improvement: "100%",
        },
        {
          metric: "Manual Sales Administration",
          before: "High effort",
          after: "Streamlined",
          improvement: "70% reduction",
        },
      ],
    },
    /* ── Deployment Impact ── */
    {
      type: "deployment",
      heading: "Deployment Impact & Business Value",
      metrics: [
        { value: "70%", description: "Reduction in manual sales administration effort" },
        { value: "100%", description: "Centralized visibility of customer data and visit history" },
        { value: "90%+", description: "Improvement in follow-up and inquiry tracking efficiency" },
        { value: "100%", description: "Structured tracking of sample requests and inventory" },
      ],
    },
    /* ── Client ── */
    {
      type: "section",
      icon: "client",
      heading: "Client Portfolio",
      content: "Leading Chemical Trading Enterprise (UAE)",
      bullets: [
        "Industries: Chemical manufacturer",
        "Operations: Chemical sales and distribution",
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
        "This CRM system is a prime example for mid-sized chemical manufacturing companies facing challenges with manual operations, lack of process standardization, and scalability issues. The solution implemented — combining mobile-first CRM with OCR-based data capture and streamlined workflows — addresses common pain points such as inconsistent sales tracking, inefficient customer data management, and manual sample request processes.",
      bullets: [
        "Transition from manual, paper-based systems to structured, data-driven operations",
        "Improve salesperson performance tracking and follow-up efficiency",
        "Enhance customer data management and visit history",
        "Streamline sample request and inventory management",
        "Prepare for digital enablement and scalability while minimizing disruption through a phased, low-risk implementation",
      ],
    },
  ],
  swot: {
    strengths: [
      "Mobile-first design for field sales adoption",
      "OCR-based visiting card capture for rapid data entry",
      "Centralized customer data and pipeline visibility",
    ],
    weaknesses: [
      "Initial user adoption and training effort",
      "Dependency on consistent data entry discipline",
    ],
    opportunities: [
      "AI-driven lead scoring and conversion prediction",
      "Integration with marketing automation tools",
      "Expansion to additional regional teams",
    ],
    threats: [
      "Resistance to change from paper-based habits",
      "Competitive CRM platforms in the market",
    ],
  },
  conclusion: {
    heading: "Conclusion",
    content:
      "The CRM implementation successfully transformed manual sales operations into a structured, data-driven system. By enabling real-time visibility, streamlined workflows, and mobile-first adoption, the solution significantly improved sales efficiency, customer engagement, and scalability.",
  },
};

export default function CrmImplementationPage() {
  return <CaseStudyTemplate data={data} />;
}

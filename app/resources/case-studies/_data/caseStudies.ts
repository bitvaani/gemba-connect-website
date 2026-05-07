export interface CaseStudyCard {
  slug: string;
  tag: string;
  title: string;
  image: string;
  description: string;
  accent: string;
  accentLight: string;
  stats: { value: string; label: string }[];
}

/**
 * Master list of case studies — sorted newest-first.
 * Both the listing page and header mega-menu read from this single source.
 * When you add a new case study, put it at the TOP of this array
 * and it will automatically appear as the "latest" in the header.
 */
export const CASE_STUDIES: CaseStudyCard[] = [
  {
    slug: "warehouse-management-system-implementation",
    tag: "Supply Chain Transformation",
    title: "Warehouse Management System (WMS) Implementation",
    image: "/Case-Study-Images/WMS.jpg",
    description:
      "Digitally transforming warehouse operations for real-time traceability, reduced labor dependency, and improved Turnaround Time — achieving 80% search time reduction and 60% TAT improvement.",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    stats: [
      { value: "80%", label: "Search reduction" },
      { value: "60%", label: "TAT improvement" },
      { value: "35%", label: "Cost reduction" },
    ],
  },
  {
    slug: "rsi-sales-inventory-digitization",
    tag: "ERP & AI Transformation",
    title: "Sales & Inventory Digitization",
    image: "/Case-Study-Images/Radheshyam Laminate Transformation Case Study (WMS).jpg",
    description:
      "End-to-end order-to-cash digitization for a multi-warehouse laminate trading enterprise through an AI-integrated, mobile-first ERP platform — achieving 75% logistics cost reduction and near-zero dispatch errors.",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    stats: [
      { value: "75%", label: "Cost reduction" },
      { value: "99%", label: "Faster cycles" },
      { value: "100%", label: "Order visibility" },
    ],
  },
  {
    slug: "production-digitization-process-excellence",
    tag: "Manufacturing Transformation",
    title: "Production Digitization & Process Excellence",
    image: "/Case-Study-Images/Production.jpg",
    description:
      "End-to-end operational transformation of a plastic manufacturing unit through Lean processes and phased digital enablement — achieving 20% machine utilization gains and 25% inventory cost reduction.",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    stats: [
      { value: "20%", label: "Machine utilization" },
      { value: "25%", label: "Cost reduction" },
      { value: "15%", label: "Lead time reduction" },
    ],
  },
  {
    slug: "mybra-warehouse-order-automation",
    tag: "Warehouse & Order Digitization",
    title: "Warehouse Management & Order Automation",
    image: "/Case-Study-Images/MyBra Case Study.jpg",
    description:
      "Digitized sales order processing, warehouse operations, distributor inventory, and production workflows through a unified, scalable ERP-driven platform — achieving 80% manual effort reduction and 100% inventory visibility.",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    stats: [
      { value: "80%", label: "Effort reduction" },
      { value: "100%", label: "Inventory visibility" },
      { value: "2 Days", label: "Order-to-dispatch" },
    ],
  },
  {
    slug: "metalco-erp-wms-transformation",
    tag: "Metals & ERP",
    title: "ERP–WMS Transformation",
    image: "/Case-Study-Images/Metalco-ERP.jpg",
    description:
      "End-to-end ERP and Warehouse Management System enabling real-time inventory, FIFO enforcement, QR traceability, dynamic pricing, and scalable warehouse operations from enquiry to dispatch.",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    stats: [
      { value: "60%+", label: "Order effort reduction" },
      { value: "100%", label: "Inventory visibility" },
      { value: "90%+", label: "Picking accuracy" },
    ],
  },
  {
    slug: "crm-system-implementation",
    tag: "Sales & CRM",
    title: "CRM System Implementation",
    image: "/Case-Study-Images/Customer Relationship Management (CRM).jpg",
    description:
      "Digitized pre-sales and sales operations for a chemical manufacturing business through a customized, mobile-first CRM platform — achieving 70% admin reduction and 100% customer data visibility.",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    stats: [
      { value: "70%", label: "Admin reduction" },
      { value: "100%", label: "Data visibility" },
      { value: "90%+", label: "Follow-up efficiency" },
    ],
  },
  {
    slug: "batch-wise-product-wise-costing",
    tag: "Chemical Manufacturing",
    title: "Batch-wise & Product-wise Costing",
    image: "/Case-Study-Images/Batch-wise & Product-wise  Costing.jpg",
    description:
      "A specialty chemicals producer had no reliable way to track costs across partial consumption and cross-unit flows. We built a structured costing engine achieving 95% cost accuracy and 100% batch visibility.",
    accent: "#90D1F1",
    accentLight: "#0E7FB8",
    stats: [
      { value: "95%", label: "Cost accuracy" },
      { value: "100%", label: "Batch visibility" },
      { value: "↑", label: "Margin control" },
    ],
  },
];

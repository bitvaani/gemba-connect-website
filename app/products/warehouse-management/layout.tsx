import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Warehouse Management System (WMS) | Inventory Tracking & Warehouse Automation Software",
  description:
    "Manage inventory, track warehouse operations, and optimize order fulfillment with a powerful Warehouse Management System. Get real-time visibility and automation for efficient warehouse operations.",
  openGraph: {
    title: "Warehouse Management System (WMS) | Inventory Tracking & Warehouse Automation Software",
    description:
      "Manage inventory, track warehouse operations, and optimize order fulfillment with a powerful Warehouse Management System. Get real-time visibility and automation for efficient warehouse operations.",
    type: "website",
  },
};

export default function WmsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

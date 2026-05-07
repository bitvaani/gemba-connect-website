import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Your ERP Isn't Broken. Your Execution Layer Is. | Gemba Connect Blog",
  description:
    "The Hidden Automation Gap Destroying Manufacturing Margins — discover the ₹47 Cr problem most manufacturers don't see and how execution systems close the gap.",
  openGraph: {
    title: "Your ERP Isn't Broken. Your Execution Layer Is.",
    description:
      "The Hidden Automation Gap Destroying Manufacturing Margins",
    type: "article",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

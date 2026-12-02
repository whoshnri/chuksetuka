import type { Metadata } from "next";
import { AccessibilityStatementPage } from "@/components/legal-pages";

export const metadata: Metadata = {
  title: "Accessibility statement | Chuks Etuka Consulting",
  description: "Our commitment to making the Chuks Etuka Consulting website accessible to everyone.",
};

export default function Page() {
  return <AccessibilityStatementPage />;
}

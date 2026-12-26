import type { Metadata } from "next"
import { ServicesPage } from "@/components/brand-pages"

export const metadata: Metadata = {
  title: "Inclusion Training, Strategy & Accessibility Services",
  description: "Inclusion training and strategy, accessibility audits and inclusive leadership support for UK organisations. Tailored to your context.",
  alternates: { canonical: "/services" },
}

export default function Page() {
  return <ServicesPage />
}

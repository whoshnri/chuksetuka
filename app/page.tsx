import type { Metadata } from "next"
import { HomePage } from "@/components/brand-pages"

export const metadata: Metadata = {
  title: "Decode inclusion. Build trust. Boost impact.",
  description: "Lived experience-led inclusion training, strategy and leadership support from Chuks Etuka Consulting. Practical inclusion for UK organisations.",
  alternates: { canonical: "/" },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Chuks Etuka Consulting",
  description: "Diversity, equity and inclusion strategy, training, accessibility audits and inclusive leadership support for UK organisations.",
  url: "https://www.chuksetukaconsulting.com",
  founder: {
    "@type": "Person",
    name: "Chuks Etuka",
    jobTitle: "Diversity, Equity, Inclusion and Belonging Leader, Speaker and Strategist",
    url: "https://www.chuksetukaconsulting.com/founder",
  },
  areaServed: { "@type": "Country", name: "United Kingdom" },
  serviceType: ["Diversity, Equity, Inclusion and Belonging Consultancy", "Inclusion Training", "Accessibility Audits", "Inclusive Leadership Coaching", "Anti-Racism Workshops"],
  knowsAbout: ["Diversity Equity Inclusion", "Workplace Accessibility", "Psychological Safety", "Inclusive Leadership", "Anti-Racism"],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomePage />
    </>
  )
}

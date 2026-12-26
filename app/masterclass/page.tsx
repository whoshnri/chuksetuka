import type { Metadata } from "next"
import { MasterclassPage } from "@/components/brand-pages"

export const metadata: Metadata = {
  title: "Inclusive Practice Masterclass — Inclusion Workshop for Leaders",
  description: "A practical, lived experience-led inclusion workshop for small and medium-sized business leaders, local authorities and teams who want to stop panicking and start building an inclusive culture.",
  alternates: { canonical: "/masterclass" },
}

export default function Page() {
  return <MasterclassPage />
}

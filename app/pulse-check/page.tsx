import type { Metadata } from "next"
import { SiteShell } from "@/components/site-shell"
import { PulseCheck } from "@/components/pulse-check"

export const metadata: Metadata = {
  title: "Free Inclusion Pulse Check — 10 Questions, Instant Result",
  description: "Take a five-minute inclusion pulse check. Answer 10 questions and get an instant result with practical next steps for your organisation.",
  alternates: { canonical: "/pulse-check" },
}

export default function Page() {
  return <SiteShell activePage="pulse"><PulseCheck /></SiteShell>
}

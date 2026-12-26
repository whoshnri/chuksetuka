import type { Metadata } from "next"
import FounderPage from "@/components/founder-page"

export const metadata: Metadata = {
  title: "About Chuks Etuka — Inclusion Leader, Speaker & Strategist",
  description: "Meet Chuks Etuka, a diversity, equity, inclusion and belonging leader, speaker and strategist with 20+ years of experience bringing lived experience and practical inclusion expertise to UK organisations.",
  alternates: { canonical: "/founder" },
}

export default function Page() {
  return <FounderPage />
}

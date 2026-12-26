"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, EnvelopeSimple as Mail } from "./phosphor-icons"
import { ContactForm } from "./contact-form"
import { SiteShell } from "./site-shell"
import { SocialLinks } from "./site-ui"

function CalendlyEmbed() {
  const [loaded, setLoaded] = useState(false);
  return (
    <section className="relative w-full overflow-hidden rounded-lg border border-[#d8dfde] bg-white" aria-label="Book a 30-minute call">
      {!loaded && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#f7f9f8]" aria-hidden="true">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="size-8 animate-spin rounded-full border-2 border-[#d8dfde] border-t-[#17686c]" />
            <p className="m-0 text-sm text-[#5b6264]">Loading booking calendar…</p>
          </div>
        </div>
      )}
      <iframe
        className="relative block h-[820px] w-full border-0 sm:h-[760px]"
        src="https://calendly.com/chuksetuka/30min"
        title="Schedule a 30-minute call with Chuks Etuka"
        onLoad={() => setLoaded(true)}
      />
    </section>
  );
}

export function BookCallPage() {
  return (
    <SiteShell activePage="book" className="booking-page bk-page">
      <div className="grid w-full items-start gap-8 lg:grid-cols-[minmax(230px,.42fr)_minmax(0,1fr)] lg:gap-10">
        <header className="flex flex-col items-start gap-4 text-left">
          <h1 className="m-0 font-[var(--font-heading)] text-4xl font-bold leading-[1.05] tracking-[-.04em] sm:text-5xl">Let’s start with a conversation.</h1>
          <p className="m-0 text-base leading-7 text-[#555d5c]">Book a free 30-minute discovery call to talk through your organisation’s needs and explore the right support.</p>
          <div className="mt-2 flex flex-col items-start gap-3">
            <a className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#0f6e73] underline decoration-2 underline-offset-4 hover:text-[#0b5d62]" href="mailto:info@chuksetukaconsulting.com"><Mail size={18} aria-hidden="true" />info@chuksetukaconsulting.com</a>
            <a className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#17686c] no-underline hover:text-[#e9611b]" href="https://www.linkedin.com/in/chuks-etuka-assoc-cipd-42591632" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </header>
        <CalendlyEmbed />
      </div>
    </SiteShell>
  )
}

export function ContactPage() {
  return (
    <SiteShell activePage="contact" className="contact-page cx-page">
      <header className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 text-center">
        <h1 className="m-0 max-w-[18ch] font-[var(--font-heading)] text-4xl font-bold leading-[1.05] tracking-[-.04em] sm:text-5xl lg:text-6xl">Tell me what you’re working on.</h1>
        <p className="m-0 max-w-2xl text-base leading-7 text-[#555d5c] sm:text-lg">Share a little about your organisation and the change you want to make. I’ll be in touch to talk through the next step.</p>
        <p className="m-0 text-sm leading-6 text-[#555d5c]">Prefer a conversation? <Link className="font-semibold text-[#0f6e73] underline decoration-2 underline-offset-4 hover:text-[#0b5d62]" href="/book-a-call">Book a free 30-minute discovery call</Link>.</p>
      </header>

      <section className="mx-auto w-full max-w-3xl border-y border-[#e0e4e3] py-6" aria-labelledby="contact-social-title">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <h2 id="contact-social-title" className="m-0 font-[var(--font-heading)] text-xl font-semibold tracking-[-.025em]">Connect with us</h2>
            <p className="m-0 text-sm leading-6 text-[#5b6264]">Follow Chuks Etuka on social media.</p>
          </div>
          <SocialLinks />
        </div>
      </section>


      <section id="contact-form" className="mx-auto w-full max-w-3xl scroll-mt-24" aria-labelledby="contact-form-title">
        <div className="mb-6 flex flex-col gap-2"><h2 id="contact-form-title" className="m-0 font-[var(--font-heading)] text-2xl font-semibold tracking-[-.025em] sm:text-3xl">Send me a message</h2><p className="m-0 text-[15px] leading-6 text-[#5b6264]">I’ll get back to you to talk through a useful next step.</p></div>
        <div className="cx-form-panel !rounded-lg !border-[#d8dfde] !p-5 sm:!p-8"><ContactForm /></div>
      </section>
    </SiteShell>
  )
}

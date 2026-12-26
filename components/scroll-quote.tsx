
import Link from 'next/link'
import { ArrowRight } from './phosphor-icons'

const quoteText = '“He doesn’t just talk about inclusion; he embodies it, and that presence gets people thinking differently.”'

export function ScrollQuote() {
  return (
    <section className="mx-auto w-full max-w-5xl rounded-lg bg-white px-6 py-12 sm:px-12 sm:py-16" aria-labelledby="partner-quote-title">
      <figure className="m-0">
        <h2 id="partner-quote-title" className="sr-only">A note from a partner</h2>
        <blockquote className="m-0 max-w-4xl font-[var(--font-body-serif)] text-3xl leading-tight tracking-[-.025em] text-[#171514] sm:text-4xl lg:text-5xl">
          {quoteText}
        </blockquote>
        <figcaption className="mt-8 flex flex-col gap-1 font-[var(--font-heading)] text-sm text-[#171514]">
          <strong>Runa Udin</strong>
          <span className="text-[#4e5756]">Director, Training and Consultancy</span>
        </figcaption>
        <Link href="/testimonials" className="mt-6 inline-flex min-h-11 items-center gap-2 font-[var(--font-heading)] text-sm font-semibold text-[#0f6e73] underline decoration-2 underline-offset-4 hover:text-[#0b5d62]">
          Read testimonials <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </figure>
    </section>
  )
}

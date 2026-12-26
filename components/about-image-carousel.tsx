"use client"

import Image from "next/image"
import { useState } from "react"
import { ArrowRight } from "./phosphor-icons"

type AboutImage = {
  src: string
  alt: string
}

export function AboutImageCarousel({ images }: { images: AboutImage[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const lastIndex = Math.max(images.length - 1, 0)

  const move = (direction: -1 | 1) => {
    setActiveIndex((index) => Math.min(Math.max(index + direction, 0), lastIndex))
  }

  return (
    <div className="min-w-0 max-[760px]:order-[-1]" role="group" aria-roledescription="carousel" aria-label="Photos of Chuks at work">
      <div className="aspect-[1.28] overflow-hidden rounded-[var(--radius-lg)] bg-[#e9e5e2] max-[760px]:aspect-[1.15]">
        <div className="flex h-full w-full" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
          {images.map((image, index) => (
            <figure className="relative m-0 min-w-0 shrink-0 basis-full" key={`${image.src}-${index}`} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${images.length}`} aria-hidden={index !== activeIndex}>
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 100vw, 58vw" priority={index === 0} className="object-cover" />
            </figure>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between gap-5 pt-4">
        <span className="font-[var(--font-heading),Arial,sans-serif] text-xs tabular-nums tracking-[0.08em] text-[#5c5c5c]" aria-live="polite" aria-atomic="true">
          Photo {String(images.length ? activeIndex + 1 : 0)} of {images.length}
        </span>
        <div className="flex gap-2">
          <button className="grid size-11 place-items-center rounded-full border border-[#d8d1ce] bg-transparent p-0 text-[var(--brand-teal-ink)] hover:border-[var(--brand-teal-ink)] hover:bg-[var(--brand-teal-ink)] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f6e73]" type="button" aria-label="Previous photo" onClick={() => move(-1)} disabled={activeIndex === 0}>
            <ArrowRight className="rotate-180" size={18} aria-hidden="true" />
          </button>
          <button className="grid size-11 place-items-center rounded-full border border-[#d8d1ce] bg-transparent p-0 text-[var(--brand-teal-ink)] hover:border-[var(--brand-teal-ink)] hover:bg-[var(--brand-teal-ink)] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f6e73]" type="button" aria-label="Next photo" onClick={() => move(1)} disabled={activeIndex >= lastIndex}>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}

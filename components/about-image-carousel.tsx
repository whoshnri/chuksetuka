"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { ArrowRight } from "./phosphor-icons"

type AboutImage = {
  src: string
  alt: string
}

export function AboutImageCarousel({ images }: { images: AboutImage[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const lastIndex = Math.max(images.length - 1, 0)

  useEffect(() => {
    if (paused || images.length < 2 || activeIndex >= lastIndex || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const interval = window.setInterval(() => {
      setActiveIndex((index) => Math.min(index + 1, lastIndex))
    }, 5000)

    return () => window.clearInterval(interval)
  }, [activeIndex, images.length, lastIndex, paused])

  const move = (direction: -1 | 1) => {
    setActiveIndex((index) => Math.min(Math.max(index + direction, 0), lastIndex))
  }

  return (
    <div
      className="min-w-0 max-[760px]:order-[-1]"
      aria-label="Photos of Chuks at work"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <div className="aspect-[1.28] overflow-hidden rounded-[var(--radius-lg)] bg-[#e9e5e2] max-[760px]:aspect-[1.15]">
        <div
          className="flex h-full w-full will-change-transform transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {images.map((image, index) => (
            <figure className="relative m-0 min-w-0 shrink-0 basis-full" key={`${image.src}-${index}`} aria-hidden={index !== activeIndex}>
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 100vw, 58vw" priority={index === 0} className="object-cover" />
            </figure>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between gap-5 pt-4">
        <span className="font-[var(--font-heading),Arial,sans-serif] text-xs tabular-nums tracking-[0.08em] text-[#5c5c5c]" aria-live="polite">
          {String(images.length ? activeIndex + 1 : 0).padStart(2, "0")}<span className="mx-[5px] text-[#aaa6a3]">/</span>{String(images.length).padStart(2, "0")}
        </span>
        <div className="flex gap-2">
          <button className="!grid !h-[42px] !w-[42px] !place-items-center !rounded-full !border !border-[#d8d1ce] !bg-transparent !p-0 !text-[var(--brand-teal-ink)] transition-[background-color,border-color,color] duration-[180ms] hover:!border-[var(--brand-teal-ink)] hover:!bg-[var(--brand-teal-ink)] hover:!text-white disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none" type="button" aria-label="Previous photo" onClick={() => move(-1)} disabled={activeIndex === 0}>
            <ArrowRight className="rotate-180" size={18} />
          </button>
          <button className="!grid !h-[42px] !w-[42px] !place-items-center !rounded-full !border !border-[#d8d1ce] !bg-transparent !p-0 !text-[var(--brand-teal-ink)] transition-[background-color,border-color,color] duration-[180ms] hover:!border-[var(--brand-teal-ink)] hover:!bg-[var(--brand-teal-ink)] hover:!text-white disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none" type="button" aria-label="Next photo" onClick={() => move(1)} disabled={activeIndex >= lastIndex}>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

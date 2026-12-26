'use client'

import Image from 'next/image'
import { useState } from 'react'

type GalleryCarouselProps = {
  images: { src: string; alt: string }[]
}

export function GalleryCarousel({ images }: GalleryCarouselProps) {
  const [current, setCurrent] = useState(0)
  const count = images.length

  if (count === 1) {
    return (
      <Image
        src={images[0].src}
        alt={images[0].alt}
        fill
        sizes="(max-width: 700px) 100vw, (max-width: 980px) 50vw, 500px"
        className="object-cover"
      />
    )
  }

  return (
    <div className="gallery-carousel">
      {images.map((img, i) => (
        <div
          key={img.src}
          aria-hidden={i !== current}
          className={`gallery-carousel__slide${i === current ? ' gallery-carousel__slide--active' : ''}`}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="(max-width: 700px) 100vw, (max-width: 980px) 50vw, 500px"
            className="object-cover"
          />
        </div>
      ))}
      <div className="gallery-carousel__dots" role="group" aria-label="Choose a gallery image">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-pressed={i === current}
            aria-label={`Show image ${i + 1} of ${count}`}
            className={`gallery-carousel__dot${i === current ? ' gallery-carousel__dot--active' : ''}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </div>
  )
}

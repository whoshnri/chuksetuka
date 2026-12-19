'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { ArrowRight as PhosphorArrowRight } from './phosphor-icons'
import type { InsightArticleCardData } from './insight-article-card'
import { InsightArticleCard } from './insight-article-card'

export function HomeArticles({ articles }: { articles: InsightArticleCardData[] | null }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const latestArticles = articles?.slice(0, 8) ?? []

  const updateArrows = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }, [])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    updateArrows()
    el.addEventListener('scroll', updateArrows, { passive: true })
    window.addEventListener('resize', updateArrows)
    return () => {
      el.removeEventListener('scroll', updateArrows)
      window.removeEventListener('resize', updateArrows)
    }
  }, [updateArrows, latestArticles.length])

  function scroll(direction: 'left' | 'right') {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('.home-article-card')
    const step = card ? card.offsetWidth + 20 : 320
    el.scrollBy({ left: direction === 'right' ? step : -step, behavior: 'smooth' })
  }

  return (
    <section className="home-articles" id="blogs">
      <div className="home-articles__header">
        <div className="section-heading"><h2>Latest blogs</h2></div>
        <div className="home-articles__nav" aria-label="Scroll articles">
          <button
            type="button"
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            className="home-articles__arrow"
            aria-label="Previous articles"
          >
            <PhosphorArrowRight size={20} style={{ transform: 'rotate(180deg)' }} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            className="home-articles__arrow"
            aria-label="Next articles"
          >
            <PhosphorArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      {latestArticles.length > 0 ? (
        <div className="home-articles__track" ref={trackRef}>
          {latestArticles.map((article) => (
            <InsightArticleCard article={article} className="home-article-card" key={article.slug} />
          ))}
        </div>
      ) : (
        <p className="home-articles__empty" role="status">
          {articles === null
            ? 'The latest articles are unavailable right now. Please try again later.'
            : 'There are no published articles yet.'}
        </p>
      )}
      <div className="home-articles__footer">
        <Link href="/blogs" className="text-link">
          View all blogs <PhosphorArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}

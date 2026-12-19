'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import type { InsightArticle } from './insights-data'
import { InsightArticleCard } from './insight-article-card'

const PAGE_SIZE = 10


export function InsightsGrid({ articles }: { articles: InsightArticle[] }) {
  const [page, setPage] = useState(1)
  const visible = articles.slice(0, page * PAGE_SIZE)
  const totalPages = Math.ceil(articles.length / PAGE_SIZE)
  const hasMore = page < totalPages

  return (
    <section className="flex flex-col gap-7">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <h2 className="m-0 font-[var(--font-heading)] text-3xl font-semibold leading-tight tracking-[-.03em] sm:text-4xl">
          Ideas for the work ahead.
        </h2>
      </div>
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((article) => (
          <InsightArticleCard article={article} key={article.slug} />
        ))}
      </div>
      {totalPages > 1 && (
        <nav
          className="flex items-center justify-center gap-3 text-[#5c5c5c]"
          aria-label="Pagination"
        >
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPage(p)}
              className={`inline-flex size-9 items-center justify-center rounded-sm border-0 text-sm cursor-pointer ${p === page ? 'bg-[#e8f5f6] font-semibold text-[#0a0a0a]' : 'bg-transparent text-inherit hover:text-[#0f6e73]'}`}
              aria-current={p === page ? 'page' : undefined}
            >
              {p}
            </button>
          ))}
          {hasMore && (
            <button
              type="button"
              onClick={() => setPage((prev) => prev + 1)}
              className="inline-flex items-center gap-1.5 border-0 bg-transparent pl-2 text-inherit cursor-pointer hover:text-[#0f6e73]"
            >
              Next <ArrowRight size={16} aria-hidden="true" />
            </button>
          )}
        </nav>
      )}
    </section>
  )
}

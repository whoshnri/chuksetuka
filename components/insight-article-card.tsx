import Image from "next/image"
import Link from "next/link"
import { ArrowRight as PhosphorArrowRight, Clock } from "./phosphor-icons"
import type { InsightArticle } from "./insights-data"

export type InsightArticleCardData = Pick<
  InsightArticle,
  "slug" | "title" | "date" | "minutes" | "excerpt" | "image" | "imageAlt"
>

export function InsightArticleCard({
  article,
  featured = false,
  className = "",
}: {
  article: InsightArticleCardData
  featured?: boolean
  className?: string
}) {
  return (
    <article
      className={`insight-fancy-card group flex h-full min-w-0 flex-col overflow-hidden bg-white text-[#0a0a0a] shadow-sm transition-shadow duration-200 hover:shadow-lg ${featured ? "lg:grid lg:grid-cols-[1.1fr_1fr]" : ""} ${className}`}
    >
      <Link
        href={`/blogs/${article.slug}`}
        className={`relative block aspect-[16/10] w-full overflow-hidden ${featured ? "lg:aspect-auto lg:min-h-[360px] lg:rounded-l-md lg:rounded-tr-none" : ""}`}
        aria-label={`Read ${article.title}`}
      >
        <Image
          className="object-cover"
          src={article.image}
          alt={article.imageAlt}
          fill
          sizes={
            featured
              ? "(max-width: 980px) 100vw, 520px"
              : "(max-width: 700px) 100vw, 320px"
          }
        />
      </Link>
      <div
        className={`flex flex-1 flex-col items-start gap-2.5 bg-[#dcefed] p-5 text-[#142827] sm:p-[22px] ${featured ? "lg:justify-center lg:p-8" : ""}`}
      >
        <h2
          className={`m-0 font-[var(--font-heading)] text-[21px] font-bold leading-[1.3] tracking-[-.01em] ${featured ? "lg:text-[28px] lg:leading-[1.2]" : ""}`}
        >
          <Link
            className="text-[#142827] no-underline transition hover:underline"
            href={`/blogs/${article.slug}`}
          >
            {article.title}
          </Link>
        </h2>
        <p className="insight-excerpt m-0 text-[17px] leading-7 text-[#142827]">
          {article.excerpt}
        </p>
        <p className="m-0 flex flex-wrap items-center gap-1.5 text-[15px] text-[#263b39]">
          <span>{article.date}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock size={14} aria-hidden="true" />
            {article.minutes} min read
          </span>
        </p>
        <Link
          href={`/blogs/${article.slug}`}
          className="text-link mt-auto inline-flex items-center gap-2 pt-1.5 font-semibold no-underline"
        >
          Read article <PhosphorArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}

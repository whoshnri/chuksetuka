import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteShell } from "./site-shell";
import { PageCta, PageIntro } from "./site-ui";
import { BounceSidebar } from "./bounce-sidebar";
import { ArticleEngagement } from "./article-engagement";
import { ArticleRichText, getArticleOutline, legacyParagraphsToArticleBody } from "./article-rich-text";
import { InsightArticleCard } from "./insight-article-card";
import {
  insightCategories,
  type InsightArticle,
} from "./insights-data";
import { getArticles, getCategories } from "@/lib/server/content";
import { InsightsGrid } from "./insights-grid";
import { ContentError } from "./content-error";


function InsightsHeader({
  activeCategory = "All",
  categories = insightCategories,
}: {
  activeCategory?: string;
  categories?: { label: string; slug: string }[];
}) {
  return (
    <PageIntro
      title="Blogs on inclusion, leadership and culture."
      description="Articles, talks and resources from Chuks."
    >
      <nav
        className="insight-filter flex flex-wrap gap-0"
        aria-label="Filter articles by category"
      >
        <Link
          href="/blogs"
          className={`inline-flex min-h-9 items-center rounded-l-md border border-r-0 px-3.5 text-[13px] no-underline transition ${activeCategory === "All" ? "border-[#17686c] bg-[#17686c] font-semibold text-white" : "border-[#d8dfde] text-[#3a3f40] hover:bg-[#e8f5f6]"}`}
        >
          All
        </Link>
        {categories.map((category, index) => (
          <Link
            href={`/blogs/category/${category.slug}`}
            className={`inline-flex min-h-9 items-center border border-r-0 px-3.5 text-[13px] no-underline transition ${index === categories.length - 1 ? "rounded-r-md border-r" : "rounded-none"} ${activeCategory === category.label ? "border-[#17686c] bg-[#17686c] font-semibold text-white" : "border-[#d8dfde] text-[#3a3f40] hover:bg-[#e8f5f6]"}`}
            key={category.slug}
          >
            {category.label}
          </Link>
        ))}
      </nav>
    </PageIntro>
  );
}

export async function InsightsPage() {
  const [articles, categories] = await Promise.all([getArticles(), getCategories()]);

  if (!articles || !categories) {
    return (
      <SiteShell activePage="insights">
        <ContentError
          title="Blogs unavailable"
          message="We couldn't load the articles right now. Please try again in a moment."
          returnHref="/"
          returnLabel="Return home"
        />
      </SiteShell>
    );
  }

  const featured = articles[0];
  const latest = featured ? articles.filter((a) => a.slug !== featured.slug) : articles;
  const mostRead = articles.slice(0, 4);

  return (
    <SiteShell activePage="insights">
      <header className="flex flex-col items-start gap-6">
        <h1 className="m-0 max-w-[14ch] font-[var(--font-heading)] text-5xl font-bold leading-[.99] tracking-[-.045em] sm:text-6xl lg:text-[clamp(48px,6vw,84px)]">
          Blogs on inclusion, leadership and culture.
        </h1>
        <p className="m-0 max-w-2xl text-lg leading-7 text-[#4a4542]">
          Articles, talks and resources from Chuks.
        </p>
        <nav
          className="insight-filter flex flex-wrap gap-0"
          aria-label="Filter articles by category"
        >
          <Link
            href="/blogs"
            className="inline-flex min-h-9 items-center rounded-l-md border border-r-0 border-[#17686c] bg-[#17686c] px-3.5 text-[13px] font-semibold text-white"
          >
            All
          </Link>
          {categories.map((category, index) => (
            <Link
              href={`/blogs/category/${category.slug}`}
              className={`inline-flex min-h-9 items-center border border-r-0 border-[#d8dfde] px-3.5 text-[13px] text-[#3a3f40] no-underline transition hover:bg-[#e8f5f6] ${index === categories.length - 1 ? "rounded-r-md border-r" : "rounded-none"}`}
              key={category.slug}
            >
              {category.label}
            </Link>
          ))}
        </nav>
      </header>
      {featured && (
        <section
          className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(260px,.8fr)]"
          aria-label="Featured article"
        >
          <InsightArticleCard article={featured} featured />
          <aside className="hidden flex-col gap-5 rounded-bl-[48px] bg-[#17686c] px-7 py-8 text-white sm:px-9 sm:py-10 lg:flex">
            <h2 className="m-0 !text-white text-2xl font-semibold">
              Most read
            </h2>
            <ol className="m-0 flex list-none flex-col gap-1 p-0">
              {mostRead.map((article) => (
                <li
                  className="border-t border-white/25 py-4 first:border-0 first:pt-0"
                  key={article.slug}
                >
                  <Link
                    className="text-base font-semibold leading-6 text-white hover:underline"
                    href={`/blogs/${article.slug}`}
                  >
                    {article.title}
                  </Link>
                  <p className="mb-0 mt-2 text-sm leading-5 text-white/75">
                    {article.category} · {article.minutes} min read
                  </p>
                </li>
              ))}
            </ol>
          </aside>
        </section>
      )}
      <InsightsGrid articles={latest} />
      <section
        className="flex flex-col items-start justify-between gap-8 rounded-lg bg-[#17686c] px-7 py-10 text-white sm:px-12 sm:py-14 lg:flex-row lg:items-center"
        aria-label="Next steps"
      >
        <div className="max-w-2xl">
          <h2 className="m-0  !text-white text-3xl font-semibold leading-tight sm:text-4xl">
            Is your culture inclusive… or just well-branded?
          </h2>
          <p className="mb-0 mt-4 text-base leading-7 text-white/85">
            Take the 5-minute Inclusion Pulse Check and discover practical next
            steps for your organisation.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            className="inline-flex min-h-15 items-center gap-2 fancy-button bg-[#e9611b] px-5 font-semibold text-white no-underline hover:bg-[#ca4d10]"
            href="/pulse-check"
          >
            Start the pulse check <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link
            className="inline-flex min-h-12 items-center gap-2 rounded-sm border border-white/60 px-5 font-semibold text-white no-underline hover:bg-white/10"
            href="/contact"
          >
            Send me a message <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}

export function InsightCategoryPage({
  category,
  articles: allArticles,
  categories,
}: {
  category: { label: string; slug: string };
  articles: InsightArticle[];
  categories: { label: string; slug: string }[];
}) {
  const articles = allArticles.filter(
    (article) => article.categorySlug === category.slug,
  );
  return (
    <SiteShell activePage="insights" className="insights-page">
      <InsightsHeader activeCategory={category.label} categories={categories} />
      <section className="category-archive">
        <div className="section-heading-row">
          <div>
            <h2>{category.label}</h2>
          </div>
          <p>{articles.length} articles</p>
        </div>
        {articles.length ? (
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <InsightArticleCard article={article} key={article.slug} />
            ))}
          </div>
        ) : (
          <p className="empty-category">
            More articles on this topic are being prepared. Browse all blogs
            for the latest resources.
          </p>
        )}
        <Link href="/blogs" className="text-link">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to all blogs
        </Link>
      </section>
    </SiteShell>
  );
}

export function InsightArticlePage({ article, relatedArticles = [] }: { article: InsightArticle; relatedArticles?: InsightArticle[] }) {
  const articleBody = article.body || legacyParagraphsToArticleBody(article.paragraphs);
  const sidebarItems = getArticleOutline(articleBody);
  const related = relatedArticles.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <SiteShell activePage="insights" className="insight-article-page">
      <div className="article-breadcrumb !justify-center text-center">
        <Link href="/blogs">Blogs</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/blogs/category/${article.categorySlug}`}>
          {article.category}
        </Link>
      </div>
      <header className="article-header !mx-auto !items-center !text-center">
        <h1 className="!w-full !text-center">{article.title}</h1>
        <p className="article-header__excerpt !w-full !text-center">{article.excerpt}</p>
        <p className="article-byline !justify-center">
          <span className="article-chip">Chuks Etuka</span>
          <span className="article-chip">{article.date}</span>
          <span className="article-chip">{article.minutes} min read</span>
          <Link
            className="article-chip article-chip--active"
            href={`/blogs/category/${article.categorySlug}`}
          >
            {article.category}
          </Link>
        </p>
      </header>
      <figure className="article-cover media-frame">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          priority
          sizes="(max-width: 980px) 100vw, 1016px"
        />
      </figure>
      <div className="article-layout">
        {sidebarItems.length > 0 ? <div className="hidden lg:block"><BounceSidebar items={sidebarItems} /></div> : null}
        <article className="article-body">
          <ArticleRichText body={articleBody} />
          <ArticleEngagement title={article.title} slug={article.slug} />
        </article>
      </div>
      {related.length > 0 && (
        <section className="related-insights">
          <div className="section-heading-row">
            <h2>Related blogs</h2>
            <Link href="/blogs" className="text-link">
              All blogs <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <InsightArticleCard article={item} key={item.slug} />
            ))}
          </div>
        </section>
      )}
      <PageCta
        className="page-cta--fancy-teal"
        title="Is your culture inclusive… or just well-branded?"
        description="Take the Inclusion Pulse Check to find practical steps you can take next."
        primaryLabel="Start the pulse check"
        primaryHref="/pulse-check"
      />
    </SiteShell>
  );
}

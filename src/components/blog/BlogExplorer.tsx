"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { IconLink } from "@/components/ui/IconLink";
import {
  ARTICLE_CATEGORIES,
  estimateReadTime,
  type ArticleCategory,
  type ArticleRecord,
  type PendingArticleRecord,
} from "@/content/articles";
import { cn } from "@/lib/utils";

interface BlogExplorerProps {
  articles: readonly ArticleRecord[];
  pendingArticles: readonly PendingArticleRecord[];
}

export function BlogExplorer({
  articles,
  pendingArticles,
}: BlogExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ArticleCategory
  >("All");
  const [query, setQuery] = useState("");

  const featured = articles[0];

  const filteredArticles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCat =
        selectedCategory === "All" || article.category === selectedCategory;
      if (!matchesCat) return false;
      if (!normalized) return true;

      const haystack = [
        article.title,
        article.excerpt,
        article.category,
        ...article.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [articles, selectedCategory, query]);

  const showFeaturedBanner =
    selectedCategory === "All" && query.trim() === "" && featured;

  return (
    <>
      {showFeaturedBanner ? (
        <Section tone="paper" bordered>
          <Container>
            <article
              data-cursor-effect="off"
              className="grid gap-8 rounded-[var(--radius-xl)] border border-[var(--color-forest)] bg-[var(--bg-dark)] p-7 text-[var(--text-on-dark)] sm:p-10 lg:grid-cols-12 lg:items-center"
            >
              <div className="space-y-5 lg:col-span-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="type-label rounded-[var(--radius-pill)] border border-[var(--color-orange)] px-3 py-1 text-[var(--text-on-dark-accent)]">
                    Featured · {featured.category}
                  </span>
                  <span className="font-mono text-xs text-[var(--illus-mint)]">
                    {featured.publishedAt} · {estimateReadTime(featured.sections)}
                  </span>
                </div>

                <h2 className="type-section text-[var(--color-cream)]">
                  {featured.title}
                </h2>

                <p className="type-body text-[var(--text-on-dark-muted)]">
                  {featured.excerpt}
                </p>

                <div className="pt-2">
                  <Button
                    href={`/blog/${featured.slug}`}
                    variant="on-dark"
                    size="lg"
                    withArrow
                  >
                    Read Full Article
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-on-dark)] bg-[#FAF6EE] p-3">
                  <Image
                    src={featured.image}
                    alt={featured.imageAlt}
                    width={featured.imageWidth}
                    height={featured.imageHeight}
                    priority
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="aspect-[3/2] w-full rounded-[var(--radius-md)] object-cover"
                  />
                </div>
              </div>
            </article>
          </Container>
        </Section>
      ) : null}

      <Section tone="cream" bordered>
        <Container>
          {/* Filter & Search Bar */}
          <div
            data-cursor-effect="off"
            className="flex flex-col gap-5 border-b border-[var(--border-subtle)] pb-8 lg:flex-row lg:items-center lg:justify-between"
          >
            <div
              role="group"
              aria-label="Filter articles by category"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                aria-pressed={selectedCategory === "All"}
                onClick={() => setSelectedCategory("All")}
                className={cn(
                  "cursor-pointer rounded-[var(--radius-pill)] border px-4 py-2 text-xs font-semibold transition-colors",
                  selectedCategory === "All"
                    ? "border-[var(--color-forest)] bg-[var(--bg-dark)] text-[var(--color-cream)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--color-forest)]",
                )}
              >
                All Articles ({articles.length})
              </button>

              {ARTICLE_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "cursor-pointer rounded-[var(--radius-pill)] border px-4 py-2 text-xs font-semibold transition-colors",
                      isSelected
                        ? "border-[var(--color-forest)] bg-[var(--bg-dark)] text-[var(--color-cream)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--color-forest)]",
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="w-full lg:w-72">
              <label htmlFor="blog-search" className="sr-only">
                Search articles
              </label>
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>
          </div>

          {/* Matching Complete Articles */}
          {filteredArticles.length === 0 ? (
            <div
              data-cursor-effect="off"
              className="mt-10 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-8 text-center"
            >
              <p className="type-subhead text-[var(--text-primary)]">
                No articles match your filter.
              </p>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Try clearing the search term or switching back to All Articles.
              </p>
              <div className="mt-5">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setSelectedCategory("All");
                    setQuery("");
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            </div>
          ) : (
            <div
              data-cursor-effect="off"
              className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredArticles.map((article, idx) => (
                <article
                  key={article.slug}
                  className={cn(
                    "group flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-6 transition-transform duration-300 motion-safe:hover:-translate-y-1",
                    idx === 0 && !showFeaturedBanner ? "md:col-span-2 lg:col-span-2" : "",
                  )}
                >
                  <div>
                    <Link
                      href={`/blog/${article.slug}`}
                      className="block overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[#FAF6EE]"
                    >
                      <Image
                        src={article.image}
                        alt={article.imageAlt}
                        width={article.imageWidth}
                        height={article.imageHeight}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="aspect-[3/2] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                      />
                    </Link>

                    <div className="mt-5 flex items-center justify-between gap-2">
                      <span className="type-label text-[var(--text-accent)]">
                        {article.category}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {article.publishedAt} · {estimateReadTime(article.sections)}
                      </span>
                    </div>

                    <h3 className="type-subhead mt-3 text-[var(--text-primary)]">
                      <Link
                        href={`/blog/${article.slug}`}
                        className="hover:text-[var(--color-forest)]"
                      >
                        {article.title}
                      </Link>
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                    <IconLink
                      href={`/blog/${article.slug}`}
                      label="Read article"
                    />
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Incomplete Source Entry Notice */}
          {pendingArticles.length > 0 && selectedCategory === "All" && query.trim() === "" ? (
            <div data-cursor-effect="off" className="mt-12">
              <p className="type-label text-[var(--text-steel)]">
                Pending Source Capture
              </p>
              <div className="mt-3 grid gap-6">
                {pendingArticles.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border-strong)] bg-[var(--bg-secondary)] p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="type-label text-[var(--text-steel)]">
                        {item.category} · {item.publishedAt}
                      </span>
                      <span className="rounded-[var(--radius-pill)] border border-[var(--border-subtle)] bg-[var(--bg-main)] px-3 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                        Awaiting complete source text
                      </span>
                    </div>
                    <h3 className="type-subhead mt-3 text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.excerpt}
                    </p>
                    <p className="mt-3 font-mono text-[11px] text-[var(--text-muted)]">
                      {item.sourceNote}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          ) : null}
        </Container>
      </Section>
    </>
  );
}

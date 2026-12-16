import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleTOC } from "@/components/blog/ArticleTOC";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { PageClosingCTA } from "@/components/pages/PageClosingCTA";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconLink } from "@/components/ui/IconLink";
import {
  ARTICLES,
  estimateReadTime,
  getArticleBySlug,
} from "@/content/articles";
import { siteConfig } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `${siteConfig.url}/blog/${article.slug}`,
    },
    openGraph: {
      type: "article",
      title: `${article.title} | Pinnacle BD`,
      description: article.excerpt,
      url: `${siteConfig.url}/blog/${article.slug}`,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const currentIdx = ARTICLES.findIndex((a) => a.slug === article.slug);
  const prevArticle = currentIdx > 0 ? ARTICLES[currentIdx - 1] : null;
  const nextArticle =
    currentIdx < ARTICLES.length - 1 ? ARTICLES[currentIdx + 1] : null;
  const relatedArticles = ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    3,
  );
  const readTime = estimateReadTime(article.sections);

  return (
    <>
      <ReadingProgress />

      <Section tone="cream" className="py-14 sm:py-20">
        <Container>
          <div className="mx-auto max-w-4xl space-y-6">
            <nav aria-label="Breadcrumb" className="font-mono text-xs text-[var(--text-muted)]">
              <Link href="/" className="hover:text-[var(--color-forest)]">
                Home
              </Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <Link href="/blog" className="hover:text-[var(--color-forest)]">
                Insights
              </Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-[var(--color-forest)]">
                {article.category}
              </span>
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <Eyebrow label={article.category} />
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {article.publishedAt} · {readTime}
              </span>
            </div>

            <h1 className="type-page text-[var(--text-primary)]">
              {article.title}
            </h1>

            <p className="type-body max-w-3xl text-[var(--text-muted)]">
              {article.excerpt}
            </p>

            <div
              data-cursor-effect="off"
              className="overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-strong)] bg-[#FAF6EE] p-3"
            >
              <Image
                src={article.image}
                alt={article.imageAlt}
                width={article.imageWidth}
                height={article.imageHeight}
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="aspect-[16/9] w-full rounded-[var(--radius-lg)] object-cover"
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="paper" bordered>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <ArticleTOC sections={article.sections} />

            <article
              data-cursor-effect="off"
              className="mx-auto w-full max-w-[68ch] space-y-10 lg:col-span-8"
            >
              {article.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 space-y-4"
                >
                  <h2 className="type-section text-[var(--text-primary)]">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="type-body leading-[1.75] text-[var(--text-muted)]"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.callout ? (
                    <aside className="rounded-[var(--radius-md)] border-l-4 border-[var(--color-orange)] bg-[var(--bg-main)] p-5 text-sm font-medium leading-relaxed text-[var(--text-primary)]">
                      {section.callout}
                    </aside>
                  ) : null}
                </section>
              ))}

              {/* Previous / Next Navigation */}
              <nav
                aria-label="Article navigation"
                className="grid gap-4 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-2"
              >
                {prevArticle ? (
                  <Link
                    href={`/blog/${prevArticle.slug}`}
                    className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-main)] p-5 transition-colors hover:border-[var(--color-forest)]"
                  >
                    <span className="type-label text-[var(--text-steel)]">
                      ← Previous Article
                    </span>
                    <span className="mt-2 block text-sm font-semibold text-[var(--text-primary)]">
                      {prevArticle.title}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}

                {nextArticle ? (
                  <Link
                    href={`/blog/${nextArticle.slug}`}
                    className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-main)] p-5 text-right transition-colors hover:border-[var(--color-forest)]"
                  >
                    <span className="type-label text-[var(--text-steel)]">
                      Next Article →
                    </span>
                    <span className="mt-2 block text-sm font-semibold text-[var(--text-primary)]">
                      {nextArticle.title}
                    </span>
                  </Link>
                ) : null}
              </nav>
            </article>
          </div>
        </Container>
      </Section>

      {/* Related Reading */}
      <Section tone="cream" bordered>
        <Container>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="type-label text-[var(--text-accent)]">
                More Reading
              </p>
              <h2 className="type-section mt-2 text-[var(--text-primary)]">
                Related articles.
              </h2>
            </div>
            <IconLink href="/blog" label="All articles" />
          </div>

          <div
            data-cursor-effect="off"
            className="mt-8 grid gap-6 md:grid-cols-3"
          >
            {relatedArticles.map((rel) => (
              <article
                key={rel.slug}
                className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-6"
              >
                <div>
                  <span className="type-label text-[var(--text-accent)]">
                    {rel.category} · {rel.publishedAt}
                  </span>
                  <h3 className="type-subhead mt-2 text-[var(--text-primary)]">
                    <Link
                      href={`/blog/${rel.slug}`}
                      className="hover:text-[var(--color-forest)]"
                    >
                      {rel.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {rel.excerpt}
                  </p>
                </div>
                <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                  <IconLink href={`/blog/${rel.slug}`} label="Read article" />
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <PageClosingCTA
        eyebrow="Talk To Us"
        headlineLines={[
          "Bring your own numbers",
          "to the call.",
        ]}
        description="A free thirty-minute session. We will tell you which marketplace fits your capital and your timeline, and we will say so plainly if the answer is none of them."
        secondaryCta={{ label: "See Partner Case Studies", href: "/case-studies" }}
      />
    </>
  );
}

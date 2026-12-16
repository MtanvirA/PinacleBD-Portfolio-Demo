import type { Metadata } from "next";
import Link from "next/link";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { PageClosingCTA } from "@/components/pages/PageClosingCTA";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ARTICLES, PENDING_ARTICLES } from "@/content/articles";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Notes from operating marketplace stores: product screening, monthly reporting structure, marketplace selection, and account health.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Insights | Pinnacle BD",
    description:
      "Notes from operating marketplace stores across Amazon, Walmart, eBay, and TikTok Shop.",
    url: "/blog",
  },
};

export default function BlogPage() {
  return (
    <>
      <Section tone="cream" className="py-14 sm:py-20">
        <Container>
          <div className="max-w-3xl space-y-6">
            <nav aria-label="Breadcrumb" className="font-mono text-xs text-[var(--text-muted)]">
              <Link href="/" className="hover:text-[var(--color-forest)]">
                Home
              </Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-[var(--color-forest)]">Insights</span>
            </nav>

            <MotionReveal direction="down">
              <Eyebrow index="01" label="Insights" />
            </MotionReveal>

            <TextReveal
              as="h1"
              lines={["How the work actually", "gets done."]}
              className="type-page text-[var(--text-primary)]"
            />

            <MotionReveal direction="up" delay={0.14}>
              <p className="type-body max-w-2xl text-[var(--text-muted)]">
                Notes from operating marketplace stores: what we screen for,
                what the reporting shows, and what goes wrong. Written for owners
                deciding whether this model fits them.
              </p>
            </MotionReveal>
          </div>
        </Container>
      </Section>

      <BlogExplorer articles={ARTICLES} pendingArticles={PENDING_ARTICLES} />

      <PageClosingCTA
        eyebrow="Questions?"
        headlineLines={[
          "Questions the articles",
          "did not answer?",
        ]}
        description="Bring them to a free thirty-minute call. We will answer them against your capital and your timeline rather than in general terms."
        secondaryCta={{ label: "Partner Case Studies", href: "/case-studies" }}
      />
    </>
  );
}

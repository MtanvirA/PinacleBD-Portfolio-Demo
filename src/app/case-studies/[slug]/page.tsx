import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { PageClosingCTA } from "@/components/pages/PageClosingCTA";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconLink } from "@/components/ui/IconLink";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/content/case-studies";
import { siteConfig } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: study.title,
    description: study.summary,
    alternates: {
      canonical: `${siteConfig.url}/case-studies/${study.slug}`,
    },
    openGraph: {
      title: `${study.title} | Pinnacle BD`,
      description: study.summary,
      url: `${siteConfig.url}/case-studies/${study.slug}`,
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    notFound();
  }

  const otherStudy = CASE_STUDIES.find((item) => item.slug !== study.slug);

  return (
    <>
      <Section tone="cream" className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-6 lg:col-span-7">
              <nav aria-label="Breadcrumb" className="font-mono text-xs text-[var(--text-muted)]">
                <Link href="/" className="hover:text-[var(--color-forest)]">
                  Home
                </Link>
                <span className="mx-2" aria-hidden="true">/</span>
                <Link
                  href="/case-studies"
                  className="hover:text-[var(--color-forest)]"
                >
                  Case Studies
                </Link>
                <span className="mx-2" aria-hidden="true">/</span>
                <span className="text-[var(--color-forest)]">
                  {study.reportedSalesDisplay}
                </span>
              </nav>

              <MotionReveal direction="down">
                <Eyebrow label={`${study.marketplace} · ${study.timeframe}`} />
              </MotionReveal>

              <TextReveal
                as="h1"
                lines={[study.title]}
                className="type-page text-[var(--text-primary)]"
              />

              <p className="type-body max-w-2xl text-[var(--text-muted)]">
                {study.summary}
              </p>
            </div>

            <div data-cursor-effect="off" className="lg:col-span-5">
              <div className="rounded-[var(--radius-xl)] border border-[var(--color-forest)] bg-[var(--illus-ink)] p-4 text-[var(--color-cream)]">
                <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-on-dark)]">
                  <Image
                    src={study.image}
                    alt={study.imageAlt}
                    width={study.imageWidth}
                    height={study.imageHeight}
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between px-1">
                  <div>
                    <p className="type-stat text-3xl text-[var(--color-cream)]">
                      {study.reportedSalesDisplay}
                    </p>
                    <p className="type-label mt-1 text-[var(--text-on-dark-accent)]">
                      Reported sales (not profit)
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[var(--illus-mint)]">
                    {study.timeframe}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Financial Summary & Capital-to-Sales Breakdown */}
      <Section tone="paper" bordered>
        <Container>
          <div data-cursor-effect="off" className="space-y-8">
            <div>
              <p className="type-label text-[var(--text-accent)]">
                Results at a Glance
              </p>
              <h2 className="type-section mt-2 text-[var(--text-primary)]">
                The numbers behind the record.
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-main)] p-5">
                <p className="type-label text-[var(--text-steel)]">
                  Initial Capital
                </p>
                <p className="type-stat mt-2 text-2xl text-[var(--color-forest)]">
                  {study.initialCapitalDisplay}
                </p>
              </div>
              <div className="rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-main)] p-5">
                <p className="type-label text-[var(--text-steel)]">
                  Cumulative Capital Deployed
                </p>
                <p className="type-stat mt-2 text-2xl text-[var(--color-forest)]">
                  {study.cumulativeDeployedDisplay}
                </p>
              </div>
              <div className="rounded-[var(--radius-md)] border border-[var(--color-forest)] bg-[var(--bg-dark)] p-5 text-[var(--text-on-dark)]">
                <p className="type-label text-[var(--text-on-dark-accent)]">
                  Reported Amazon Sales
                </p>
                <p className="type-stat mt-2 text-2xl text-[var(--color-cream)]">
                  {study.reportedSalesDisplay}
                </p>
              </div>
              <div className="rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-main)] p-5">
                <p className="type-label text-[var(--text-steel)]">
                  Operating Period
                </p>
                <p className="mt-2 font-mono text-lg font-semibold text-[var(--text-primary)]">
                  {study.timeframe}
                </p>
              </div>
            </div>

            <div className="grid gap-4 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-main)] p-6 sm:grid-cols-3">
              <div>
                <p className="type-label text-[var(--text-steel)]">
                  Stated Net Margin (Source)
                </p>
                <p className="mt-1 font-mono text-base font-semibold text-[var(--text-primary)]">
                  {study.statedNetMargin}
                </p>
              </div>
              <div>
                <p className="type-label text-[var(--text-steel)]">
                  Estimated Net Profit (Source)
                </p>
                <p className="mt-1 font-mono text-base font-semibold text-[var(--text-primary)]">
                  {study.estimatedNetProfit}
                </p>
              </div>
              <div>
                <p className="type-label text-[var(--text-steel)]">
                  Cumulative ROI on Deployed Capital
                </p>
                <p className="mt-1 font-mono text-base font-semibold text-[var(--text-primary)]">
                  {study.cumulativeRoi}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Narrative Sections & Qualifications */}
      <Section tone="cream" bordered>
        <Container>
          <div
            data-cursor-effect="off"
            className="mx-auto max-w-3xl space-y-10"
          >
            {study.sections.map((section) => (
              <section key={section.id} className="space-y-4">
                <h2 className="type-section text-[var(--text-primary)]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx} className="type-body text-[var(--text-muted)]">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}

            <div className="rounded-[var(--radius-lg)] border border-[var(--color-orange)] bg-[var(--bg-secondary)] p-6 sm:p-8">
              <p className="type-label text-[var(--text-accent)]">
                Important Qualifications
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]">
                {study.qualification}
              </p>
            </div>

            {otherStudy ? (
              <div className="border-t border-[var(--border-subtle)] pt-8">
                <p className="type-label text-[var(--text-steel)]">
                  Next Partner Record
                </p>
                <div className="mt-4 flex flex-col justify-between gap-4 rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-mono text-xs text-[var(--text-accent)]">
                      {otherStudy.reportedSalesDisplay} Reported Sales ·{" "}
                      {otherStudy.timeframe}
                    </p>
                    <h3 className="type-subhead mt-1 text-[var(--text-primary)]">
                      {otherStudy.title}
                    </h3>
                  </div>
                  <IconLink
                    href={`/case-studies/${otherStudy.slug}`}
                    label="View record"
                  />
                </div>
              </div>
            ) : null}
          </div>
        </Container>
      </Section>

      <PageClosingCTA
        eyebrow="Could This Fit Your Capital?"
        headlineLines={[
          "Discuss your timeline on a",
          "thirty-minute strategy call.",
        ]}
        description="We will walk through the store reporting format, capital commitments, and marketplace fit before anything is signed."
        secondaryCta={{ label: "All Case Studies", href: "/case-studies" }}
      />
    </>
  );
}

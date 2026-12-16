import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconLink } from "@/components/ui/IconLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CASE_STUDIES, type CaseStudyRecord } from "@/content/case-studies";

export function CaseStudiesHero() {
  return (
    <Section tone="cream" className="py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-6 lg:col-span-8">
            <nav aria-label="Breadcrumb" className="font-mono text-xs text-[var(--text-muted)]">
              <Link href="/" className="hover:text-[var(--color-forest)]">
                Home
              </Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-[var(--color-forest)]">Case Studies</span>
            </nav>

            <MotionReveal direction="down">
              <Eyebrow index="01" label="Case Studies" />
            </MotionReveal>

            <TextReveal
              as="h1"
              lines={["The public record."]}
              className="type-page text-[var(--text-primary)]"
            />

            <MotionReveal direction="up" delay={0.14}>
              <p className="type-body max-w-2xl text-[var(--text-muted)]">
                Two documented Amazon FBA operating records: the initial capital
                each store started from, how capital was progressively redeployed,
                and the reported sales behind it.
              </p>
            </MotionReveal>
          </div>

          <MotionReveal direction="right" delay={0.18} className="lg:col-span-4">
            <div
              data-cursor-effect="off"
              className="rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-5"
            >
              <p className="type-label text-[var(--color-orange)]">
                Financial Qualification
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                Figures represent reported gross sales/revenue, not net profit.
                Individual results vary and past operating periods do not
                guarantee future performance.
              </p>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </Section>
  );
}

export function FeaturedCaseStudy({ study }: { study: CaseStudyRecord }) {
  return (
    <Section tone="paper" bordered>
      <Container>
        <MotionReveal direction="up" clip>
          <article
            data-cursor-effect="off"
            className="grid gap-8 rounded-[var(--radius-xl)] border border-[var(--color-forest)] bg-[var(--bg-dark)] p-7 text-[var(--text-on-dark)] sm:p-10 lg:grid-cols-12 lg:items-center"
          >
            <div className="space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="type-label rounded-[var(--radius-pill)] border border-[var(--color-orange)] px-3 py-1 text-[var(--color-orange)]">
                  Featured Record · {study.marketplace}
                </span>
                <span className="font-mono text-xs text-[var(--illus-mint)]">
                  {study.timeframe}
                </span>
              </div>

              <div>
                <p className="type-stat text-5xl text-[var(--color-cream)] sm:text-6xl">
                  {study.reportedSalesDisplay}
                </p>
                <p className="type-label mt-2 text-[var(--color-orange)]">
                  Reported Amazon sales (not net profit)
                </p>
              </div>

              <h2 className="type-section text-[var(--color-cream)]">
                {study.title}
              </h2>

              <p className="type-body text-[var(--text-on-dark-muted)]">
                {study.summary}
              </p>

              <dl className="grid grid-cols-2 gap-4 border-y border-[var(--border-on-dark)] py-4 text-xs sm:grid-cols-3">
                <div>
                  <dt className="type-label text-[var(--illus-mint)]">
                    Initial Capital
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-[var(--color-cream)]">
                    {study.initialCapitalDisplay}
                  </dd>
                </div>
                <div>
                  <dt className="type-label text-[var(--illus-mint)]">
                    Cumulative Deployed
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-[var(--color-cream)]">
                    {study.cumulativeDeployedDisplay}
                  </dd>
                </div>
                <div>
                  <dt className="type-label text-[var(--illus-mint)]">
                    Operating Period
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-[var(--color-cream)]">
                    {study.timeframe}
                  </dd>
                </div>
              </dl>

              <div className="pt-1">
                <Button
                  href={`/case-studies/${study.slug}`}
                  variant="on-dark"
                  size="lg"
                  withArrow
                >
                  Read Full Case Study
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-on-dark)] bg-[var(--illus-ink)] p-3">
                <Image
                  src={study.image}
                  alt={study.imageAlt}
                  width={study.imageWidth}
                  height={study.imageHeight}
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="aspect-[3/2] w-full rounded-[var(--radius-md)] object-cover"
                />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--text-on-dark-muted)]">
                {study.qualification}
              </p>
            </div>
          </article>
        </MotionReveal>
      </Container>
    </Section>
  );
}

export function SecondaryCaseStudy({ study }: { study: CaseStudyRecord }) {
  return (
    <Section tone="cream" bordered>
      <Container>
        <MotionReveal direction="left">
          <article
            data-cursor-effect="off"
            className="grid gap-8 rounded-[var(--radius-xl)] border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-7 sm:p-10 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[#FAF6EE] p-3">
                <Image
                  src={study.image}
                  alt={study.imageAlt}
                  width={study.imageWidth}
                  height={study.imageHeight}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="aspect-[3/2] w-full rounded-[var(--radius-md)] object-cover"
                />
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="type-label rounded-[var(--radius-pill)] border border-[var(--border-subtle)] bg-[var(--bg-main)] px-3 py-1 text-[var(--color-steel)]">
                  Partner Record · {study.marketplace}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {study.timeframe}
                </span>
              </div>

              <div>
                <p className="type-stat text-5xl text-[var(--color-forest)]">
                  {study.reportedSalesDisplay}
                </p>
                <p className="type-label mt-2 text-[var(--color-orange)]">
                  Reported Amazon sales (not net profit)
                </p>
              </div>

              <h2 className="type-section text-[var(--text-primary)]">
                {study.title}
              </h2>

              <p className="type-body text-[var(--text-muted)]">
                {study.summary}
              </p>

              <dl className="grid grid-cols-2 gap-4 border-y border-[var(--border-subtle)] py-4 text-xs sm:grid-cols-3">
                <div>
                  <dt className="type-label text-[var(--color-steel)]">
                    Initial Capital
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">
                    {study.initialCapitalDisplay}
                  </dd>
                </div>
                <div>
                  <dt className="type-label text-[var(--color-steel)]">
                    Cumulative Deployed
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">
                    {study.cumulativeDeployedDisplay}
                  </dd>
                </div>
                <div>
                  <dt className="type-label text-[var(--color-steel)]">
                    Operating Period
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">
                    {study.timeframe}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <IconLink
                  href={`/case-studies/${study.slug}`}
                  label="Read Full Case Study"
                />
              </div>

              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                {study.qualification}
              </p>
            </div>
          </article>
        </MotionReveal>
      </Container>
    </Section>
  );
}

export function CaseStudyComparison() {
  const maxSales = 1200000;

  return (
    <Section tone="paper" bordered>
      <Container>
        <SectionHeading
          index="04"
          eyebrow="Side-by-Side Record"
          title="Documented operating figures."
          description="Both records show cumulative figures over multi-year operating periods with progressive capital reinvestment. They are not directly comparable in profitability."
        />

        <div
          data-cursor-effect="off"
          className="mt-10 grid gap-8 lg:grid-cols-12"
        >
          <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-main)] lg:col-span-7">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                <tr>
                  <th className="px-5 py-4 font-mono text-xs uppercase tracking-wider text-[var(--color-steel)]">
                    Metric
                  </th>
                  <th className="px-5 py-4 font-semibold text-[var(--color-forest)]">
                    Case Study A ($1.2M)
                  </th>
                  <th className="px-5 py-4 font-semibold text-[var(--color-forest)]">
                    Case Study B ($717K)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                <tr>
                  <td className="px-5 py-3.5 font-medium text-[var(--text-muted)]">
                    Marketplace
                  </td>
                  <td className="px-5 py-3.5">{CASE_STUDIES[0].marketplace}</td>
                  <td className="px-5 py-3.5">{CASE_STUDIES[1].marketplace}</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-[var(--text-muted)]">
                    Initial Capital
                  </td>
                  <td className="px-5 py-3.5 font-mono font-semibold">
                    {CASE_STUDIES[0].initialCapitalDisplay}
                  </td>
                  <td className="px-5 py-3.5 font-mono font-semibold">
                    {CASE_STUDIES[1].initialCapitalDisplay}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-[var(--text-muted)]">
                    Cumulative Capital Deployed
                  </td>
                  <td className="px-5 py-3.5 font-mono">
                    {CASE_STUDIES[0].cumulativeDeployedDisplay}
                  </td>
                  <td className="px-5 py-3.5 font-mono">
                    {CASE_STUDIES[1].cumulativeDeployedDisplay}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-[var(--text-muted)]">
                    Operating Timeframe
                  </td>
                  <td className="px-5 py-3.5">{CASE_STUDIES[0].timeframe}</td>
                  <td className="px-5 py-3.5">{CASE_STUDIES[1].timeframe}</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-[var(--text-muted)]">
                    Reported Sales (Gross)
                  </td>
                  <td className="px-5 py-3.5 font-mono font-semibold text-[var(--color-forest)]">
                    {CASE_STUDIES[0].reportedSalesDisplay}
                  </td>
                  <td className="px-5 py-3.5 font-mono font-semibold text-[var(--color-forest)]">
                    {CASE_STUDIES[1].reportedSalesDisplay}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Proportional Capital vs. Reported Sales Visual */}
          <div className="rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--bg-main)] p-6 lg:col-span-5">
            <p className="type-label text-[var(--color-orange)]">
              Capital vs. Reported Sales Scale
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Proportional cumulative bars (reported sales are gross revenue, not net profit).
            </p>

            <div className="mt-6 space-y-6">
              {CASE_STUDIES.map((study) => {
                const salesPct = Math.round(
                  (study.reportedSalesValue / maxSales) * 100,
                );
                const deployedPct = Math.max(
                  6,
                  Math.round((study.cumulativeDeployedValue / maxSales) * 100),
                );
                const initialPct = Math.max(
                  3,
                  Math.round((study.initialCapitalValue / maxSales) * 100),
                );

                return (
                  <div key={study.slug} className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span>{study.reportedSalesDisplay} Case Study</span>
                      <span className="font-mono text-[var(--text-muted)]">
                        {study.timeframe}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-[11px]">
                      <div className="flex items-center gap-2">
                        <span className="w-24 shrink-0 font-mono text-[var(--text-muted)]">
                          Initial
                        </span>
                        <div className="flex-1">
                          <div
                            className="h-3 rounded-[3px] bg-[var(--illus-ochre)]"
                            style={{ width: `${initialPct}%` }}
                          />
                        </div>
                        <span className="shrink-0 font-mono">{study.initialCapitalDisplay}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="w-24 shrink-0 font-mono text-[var(--text-muted)]">
                          Deployed
                        </span>
                        <div className="flex-1">
                          <div
                            className="h-3 rounded-[3px] bg-[var(--illus-teal)]"
                            style={{ width: `${deployedPct}%` }}
                          />
                        </div>
                        <span className="shrink-0 font-mono">{study.cumulativeDeployedDisplay}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="w-24 shrink-0 font-mono text-[var(--text-primary)]">
                          Reported Sales
                        </span>
                        <div className="flex-1">
                          <div
                            className="h-3.5 rounded-[3px] bg-[var(--color-forest)]"
                            style={{ width: `${salesPct}%` }}
                          />
                        </div>
                        <span className="shrink-0 font-mono font-semibold text-[var(--color-orange)]">
                          {study.reportedSalesDisplay}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

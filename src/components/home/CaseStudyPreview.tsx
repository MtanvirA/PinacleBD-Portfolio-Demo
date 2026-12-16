import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { IconLink } from "@/components/ui/IconLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CASE_STUDIES_PREVIEW } from "@/content/home";

function CaseStudyChart({ isLarge }: { isLarge: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 88"
      fill="none"
      className="h-20 w-full"
    >
      <line x1="8" y1="74" x2="232" y2="74" stroke="#6496AA" strokeOpacity="0.45" />
      <rect x="20" y="54" width="32" height="20" fill="#7A8768" />
      <rect x="64" y="42" width="32" height="32" fill="#6496AA" />
      <rect x="108" y={isLarge ? 26 : 34} width="32" height={isLarge ? 48 : 40} fill="#74B5C8" />
      <rect x="152" y={isLarge ? 14 : 22} width="56" height={isLarge ? 60 : 52} fill="#1C4834" />
      <rect x="152" y={isLarge ? 14 : 22} width="56" height="6" fill="#E98238" />
      <text x="20" y="84" fill="#5D6C75" fontSize="8" fontFamily="var(--font-mono), monospace">
        START
      </text>
      <text x="152" y="84" fill="#1C4834" fontSize="8" fontFamily="var(--font-mono), monospace">
        REPORTED SALES
      </text>
    </svg>
  );
}

export function CaseStudyPreview() {
  return (
    <Section tone="cream" bordered>
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              index="05"
              eyebrow="Partner Record"
              title="Different starting points, one operator."
              description="Two documented Amazon FBA partner journeys: the initial capital each started from, how capital was progressively redeployed, and the reported sales behind it."
            />
            <IconLink href="/case-studies" label="View all case studies" />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {CASE_STUDIES_PREVIEW.map((study, idx) => (
            <article
              key={study.id}
              className="flex flex-col justify-between border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-7 sm:p-9"
            >
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                  <span className="type-label text-[var(--color-steel)]">
                    {study.marketplace}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {study.timeframe}
                  </span>
                </div>

                <div className="mt-6 grid items-end gap-6 sm:grid-cols-12">
                  <div className="sm:col-span-6">
                    <p className="font-mono text-4xl font-semibold tracking-tight text-[var(--color-forest)] sm:text-5xl">
                      {study.reportedSales}
                    </p>
                    <p className="type-label mt-1 text-[var(--color-orange)]">
                      {study.reportedLabel}
                    </p>
                  </div>
                  <div className="sm:col-span-6">
                    <CaseStudyChart isLarge={idx === 0} />
                  </div>
                </div>

                <h3 className="type-subhead mt-6 text-[var(--text-primary)]">
                  {study.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {study.context}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[var(--border-subtle)] py-4 text-xs">
                  <div>
                    <dt className="type-label text-[var(--color-steel)]">
                      Initial Capital
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">
                      {study.initialCapital}
                    </dd>
                  </div>
                  <div>
                    <dt className="type-label text-[var(--color-steel)]">
                      Cumulative Deployed
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">
                      {study.totalDeployed}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 space-y-4">
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  {study.caveat}
                </p>
                <IconLink href={study.href} label="Read partner record" />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}

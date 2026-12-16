import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconLink } from "@/components/ui/IconLink";
import { CASE_STUDIES_PREVIEW } from "@/content/home";
import { cn } from "@/lib/utils";

function CaseStudyChart({ isPrimary }: { isPrimary: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 88"
      fill="none"
      className="h-20 w-full"
    >
      <line
        x1="8"
        y1="74"
        x2="232"
        y2="74"
        stroke={isPrimary ? "#F1E4CA" : "#6496AA"}
        strokeOpacity="0.4"
      />
      <rect x="20" y="54" width="32" height="20" rx="3" fill="#7A8768" />
      <rect x="64" y="42" width="32" height="32" rx="3" fill="#6496AA" />
      <rect
        x="108"
        y={isPrimary ? 26 : 34}
        width="32"
        height={isPrimary ? 48 : 40}
        rx="3"
        fill="#74B5C8"
      />
      <rect
        x="152"
        y={isPrimary ? 14 : 22}
        width="56"
        height={isPrimary ? 60 : 52}
        rx="4"
        fill={isPrimary ? "#F1E4CA" : "#1C4834"}
      />
      <rect
        x="152"
        y={isPrimary ? 14 : 22}
        width="56"
        height="7"
        rx="2"
        fill="#E98238"
      />
      <text
        x="20"
        y="84"
        fill={isPrimary ? "#C7D1C8" : "#5D6C75"}
        fontSize="8"
        fontFamily="var(--font-mono), monospace"
      >
        START
      </text>
      <text
        x="152"
        y="84"
        fill={isPrimary ? "#F1E4CA" : "#1C4834"}
        fontSize="8"
        fontFamily="var(--font-mono), monospace"
      >
        REPORTED SALES
      </text>
    </svg>
  );
}

export function CaseStudyPreview() {
  return (
    <Section tone="cream" bordered>
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <MotionReveal direction="down">
              <Eyebrow index="05" label="Partner Record" />
            </MotionReveal>
            <TextReveal
              as="h2"
              lines={["Different starting points,", "one operator."]}
              className="type-section text-[var(--text-primary)]"
            />
            <MotionReveal direction="up" delay={0.1}>
              <p className="type-body max-w-2xl text-[var(--text-muted)]">
                Two documented Amazon FBA partner journeys: the initial capital
                each started from, how capital was progressively redeployed, and
                the reported sales behind it.
              </p>
            </MotionReveal>
          </div>
          <IconLink href="/case-studies" label="View all case studies" />
        </div>

        {/* Asymmetrical 7/5 Feature + Complementary Composition */}
        <div data-cursor-effect="off" className="mt-12 grid gap-6 lg:grid-cols-12">
          {CASE_STUDIES_PREVIEW.map((study, idx) => {
            const isPrimary = idx === 0;
            return (
              <MotionReveal
                key={study.id}
                direction={isPrimary ? "left" : "right"}
                delay={idx * 0.1}
                className={isPrimary ? "lg:col-span-7" : "lg:col-span-5"}
              >
                <article
                  className={cn(
                    "group flex h-full flex-col justify-between rounded-[var(--radius-lg)] border p-7 transition-transform duration-300 sm:p-9 motion-safe:hover:-translate-y-1",
                    isPrimary
                      ? "border-[var(--color-forest)] bg-[var(--bg-dark)] text-[var(--text-on-dark)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-primary)]",
                  )}
                >
                  <div>
                    <div
                      className={cn(
                        "flex items-center justify-between gap-4 border-b pb-4",
                        isPrimary
                          ? "border-[var(--border-on-dark)]"
                          : "border-[var(--border-subtle)]",
                      )}
                    >
                      <span
                        className={cn(
                          "type-label whitespace-nowrap rounded-[var(--radius-pill)] border px-3 py-1",
                          isPrimary
                            ? "border-[var(--border-on-dark)] text-[var(--color-cream)]"
                            : "border-[var(--border-subtle)] text-[var(--text-steel)]",
                        )}
                      >
                        {study.marketplace}
                      </span>
                      <span
                        className={cn(
                          "font-mono text-xs",
                          isPrimary
                            ? "text-[var(--text-on-dark-muted)]"
                            : "text-[var(--text-muted)]",
                        )}
                      >
                        {study.timeframe}
                      </span>
                    </div>

                    {isPrimary ? (
                      <div className="mt-6 overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-on-dark)] bg-[var(--bg-dark)]">
                        <Image
                          src="/images/editorial/case-studies/amazon-scale-operations.webp"
                          alt="Illustrative isometric multi-tier warehouse pallets and logistics lanes showing progressive operational scale"
                          width={960}
                          height={640}
                          sizes="(max-width: 1024px) 100vw, 55vw"
                          className="aspect-[16/9] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : null}

                    <div className="mt-6 grid items-end gap-6 sm:grid-cols-12">
                      <div className="sm:col-span-6">
                        <p
                          className={cn(
                            "type-stat text-4xl sm:text-5xl",
                            isPrimary
                              ? "text-[var(--color-cream)]"
                              : "text-[var(--color-forest)]",
                          )}
                        >
                          {study.reportedSales}
                        </p>
                        <p
                          className={cn(
                            "type-label mt-2",
                            isPrimary
                              ? "text-[var(--text-on-dark-accent)]"
                              : "text-[var(--text-accent)]",
                          )}
                        >
                          {study.reportedLabel}
                        </p>
                      </div>
                      <div className="sm:col-span-6">
                        <CaseStudyChart isPrimary={isPrimary} />
                      </div>
                    </div>

                    <h3 className="type-subhead mt-6">{study.title}</h3>

                    <p
                      className={cn(
                        "mt-3 text-sm leading-relaxed",
                        isPrimary
                          ? "text-[var(--text-on-dark-muted)]"
                          : "text-[var(--text-muted)]",
                      )}
                    >
                      {study.context}
                    </p>

                    <dl
                      className={cn(
                        "mt-6 grid grid-cols-2 gap-4 border-y py-4 text-xs",
                        isPrimary
                          ? "border-[var(--border-on-dark)]"
                          : "border-[var(--border-subtle)]",
                      )}
                    >
                      <div>
                        <dt
                          className={cn(
                            "type-label",
                            isPrimary
                              ? "text-[var(--text-on-dark-muted)]"
                              : "text-[var(--text-steel)]",
                          )}
                        >
                          Initial Capital
                        </dt>
                        <dd className="mt-1 font-mono text-sm font-semibold">
                          {study.initialCapital}
                        </dd>
                      </div>
                      <div>
                        <dt
                          className={cn(
                            "type-label",
                            isPrimary
                              ? "text-[var(--text-on-dark-muted)]"
                              : "text-[var(--text-steel)]",
                          )}
                        >
                          Cumulative Deployed
                        </dt>
                        <dd className="mt-1 font-mono text-sm font-semibold">
                          {study.totalDeployed}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 space-y-4">
                    <p
                      className={cn(
                        "text-xs leading-relaxed",
                        isPrimary
                          ? "text-[var(--text-on-dark-muted)]"
                          : "text-[var(--text-muted)]",
                      )}
                    >
                      {study.caveat}
                    </p>
                    <IconLink
                      href={study.href}
                      label="Read partner record"
                      tone={isPrimary ? "dark" : "light"}
                    />
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
